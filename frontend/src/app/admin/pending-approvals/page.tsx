'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, UserClock, Send, UserCheck, RefreshCw } from 'lucide-react';
import { api } from '@/lib/api';
import { showSuccess, showError } from '@/lib/toast';

interface PendingStudent {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  portalId: string;
  parentAccessCode: string;
  studentEmail: string | null;
  isActive: boolean;
  isApproved: boolean;
  createdAt: string;
  programme: string | null;
  classLevel: string | null;
  examTypes: string[] | null;
}

export default function AdminPendingApprovalsPage() {
  const [students, setStudents] = useState<PendingStudent[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [approving, setApproving] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  async function fetchStudents() {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getPendingStudents({ limit: '100' });
      setStudents(data.data || []);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch pending students');
    } finally {
      setLoading(false);
    }
  }

  const filteredStudents = students.filter((student) => {
    const matchesSearch = searchQuery === '' ||
      student.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.portalId?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  async function handleApprove(student: PendingStudent) {
    if (!confirm(`Approve account for ${student.fullName} and send login credentials?`)) return;
    setApproving(student.id);
    setError(null);
    try {
      await api.approveStudent(student.id);
      showSuccess(`${student.fullName} approved. Login credentials sent.`);
      await fetchStudents();
    } catch (err: any) {
      setError(err.message || 'Failed to approve student');
    } finally {
      setApproving(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pending Approvals</h1>
          <p className="text-gray-600 mt-1">
            Review and approve new student registrations. Approved students receive their login credentials by email.
          </p>
        </div>
        <Link href="/admin/students" className="px-4 py-2 text-sm text-gray-600 hover:text-primary-600 flex items-center gap-1 border border-gray-200 rounded-lg hover:border-primary-300">
          <UserCheck className="w-4 h-4" /> All Students
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-100 p-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search pending students..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="text-center py-16">
            <UserClock className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No pending student registrations</p>
            <p className="text-xs text-gray-400 mt-1">All accounts are up to date.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">Name</th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">Email</th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">Portal ID</th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">Programme</th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">Registered</th>
                  <th className="text-right px-4 py-3 text-sm font-semibold text-gray-600">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="border-b border-gray-50 hover:bg-yellow-50/50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold text-yellow-700">{student.fullName.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="font-medium text-sm">{student.fullName}</p>
                          <p className="text-xs text-gray-500">{student.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">{student.email}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{student.portalId}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {student.programme || '—'}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">
                      {new Date(student.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => handleApprove(student)}
                        disabled={approving === student.id}
                        className={`px-4 py-2 rounded-lg font-medium text-white transition-all disabled:opacity-50 ${
                          approving === student.id
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-primary-600 hover:bg-primary-700 shadow-sm'
                        }`}
                      >
                        {approving === student.id ? 'Approving...' : 'Approve & Send'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
