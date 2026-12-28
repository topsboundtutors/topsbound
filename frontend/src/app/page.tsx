import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight, ArrowUpRight, BookOpen, GraduationCap, Laptop, Users,
  ShieldCheck, Target, Lightbulb, HeartHandshake, CheckCircle2,
  CalendarDays, ChevronRight, Sparkles, BookMarked, ClipboardCheck,
} from 'lucide-react';
import FloatingNav from '@/components/public/FloatingNav';
import SubjectMarquee from '@/components/public/SubjectMarquee';
import AnimatedFormulasBackground from '@/components/public/AnimatedFormulasBackground';
import HomeRedirect from './home-redirect';

const programmes = [
  { title: 'JAMB / UTME Preparation', detail: 'Build subject mastery, practise with timed CBTs and prepare confidently for admission.', icon: GraduationCap, tag: 'University admission' },
  { title: 'WAEC & NECO', detail: 'Structured support across core subjects, revision and examination practice.', icon: BookOpen, tag: 'Senior secondary' },
  { title: 'Post-UTME', detail: 'Focused preparation for university screening examinations and aptitude tests.', icon: Target, tag: 'Post-secondary' },
  { title: 'IJMB & A-Level', detail: 'Guided learning for students pursuing alternative routes to university admission.', icon: ClipboardCheck, tag: 'Advanced studies' },
  { title: 'NABTEB & BECE', detail: 'Relevant subject support and practice for technical and basic education examinations.', icon: BookMarked, tag: 'Examination support' },
  { title: 'International Exams', detail: 'Academic preparation pathways for selected international examinations.', icon: Laptop, tag: 'Global opportunities' },
];

const pillars = [
  { title: 'Guided teaching', text: 'Clear instruction and structured lessons that help learners build understanding step by step.', icon: Users },
  { title: 'Purposeful practice', text: 'Practice activities and CBT experiences that help students become familiar with examination demands.', icon: ClipboardCheck },
  { title: 'Progress that matters', text: 'Feedback and performance insights that help learners recognise strengths and areas to improve.', icon: Target },
];

const values = [
  { title: 'Excellence', text: 'We pursue high academic standards and meaningful learning outcomes.', icon: Sparkles },
  { title: 'Integrity', text: 'We act with honesty, fairness and responsibility.', icon: ShieldCheck },
  { title: 'Innovation', text: 'We use effective teaching methods and educational technology.', icon: Lightbulb },
  { title: 'Care & inclusion', text: 'We respect every learner and create room for individual growth.', icon: HeartHandshake },
];

export default function HomePage() {
  return (
    <>
      <HomeRedirect />
      <FloatingNav />
      <main className="tb-site">
        <section className="tb-hero">
          <div className="tb-hero-grid" aria-hidden="true" />
          <AnimatedFormulasBackground />
          <div className="tb-hero-orb tb-orb-one" aria-hidden="true" />
          <div className="tb-hero-orb tb-orb-two" aria-hidden="true" />
          <div className="tb-container tb-hero-inner">
            <div className="tb-hero-copy">
              <div className="tb-eyebrow"><span className="tb-eyebrow-dot" /> A place to learn, prepare and rise</div>
              <h1>Education that moves you <em>forward.</em></h1>
              <p className="tb-hero-lead">At Tops Bound Elevation Tutors, we help learners build strong foundations, prepare with purpose and move confidently towards their academic goals.</p>
              <div className="tb-hero-actions">
                <Link href="/register" className="tb-button tb-button-green">Begin your journey <ArrowUpRight size={18} /></Link>
                <Link href="/programs" className="tb-button tb-button-ghost">Explore programmes <ArrowRight size={17} /></Link>
              </div>
              <div className="tb-hero-note"><span className="tb-note-line" /> Learning with direction. Progress with purpose.</div>
            </div>

            <div className="tb-hero-art" aria-label="Tops Bound Elevation Tutors academic identity">
              <div className="tb-art-topline"><span>THE TOPS BOUND APPROACH</span><span>01 / LEARN</span></div>
              <div className="tb-art-monogram">TB<span>.</span></div>
              <div className="tb-art-caption">
                <div><small>OUR COMMITMENT</small><strong>Raise your standard.<br />Expand your possibilities.</strong></div>
                <span className="tb-art-arrow"><ArrowUpRight size={23} /></span>
              </div>
              <div className="tb-art-green-bar" />
              <div className="tb-art-red-mark" />
            </div>
          </div>
          <div className="tb-hero-bottom">
            <SubjectMarquee />
          </div>
        </section>

        <section className="tb-intro-section tb-section-pad">
          <AnimatedFormulasBackground />
          <div className="tb-container tb-intro-grid">
            <div>
              <p className="tb-kicker">WELCOME TO TOPS BOUND</p>
              <h2>A stronger foundation for the future you <span>envision.</span></h2>
            </div>
            <div className="tb-intro-copy">
              <p>Tops Bound Elevation Tutors is an educational and tutorial organisation committed to helping students achieve their academic ambitions. We bring together structured teaching, examination preparation, computer-based testing and digital learning resources in one supportive learning environment.</p>
              <Link href="/about" className="tb-text-link">Discover who we are <ArrowUpRight size={17} /></Link>
            </div>
          </div>
        </section>

        <section className="tb-programmes-section tb-section-pad">
          <div className="tb-container">
            <div className="tb-section-heading">
              <div><p className="tb-kicker">LEARNING PATHWAYS</p><h2>Preparation for every <span>next step.</span></h2></div>
              <Link href="/programs" className="tb-text-link">View all programmes <ArrowUpRight size={17} /></Link>
            </div>
            <div className="tb-programme-grid">
              {programmes.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Link href="/programs" className="tb-programme-card" key={item.title}>
                    <div className="tb-programme-card-top"><span className="tb-programme-number">0{index + 1}</span><span className="tb-programme-icon"><Icon size={21} /></span></div>
                    <span className="tb-programme-tag">{item.tag}</span>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                    <span className="tb-card-link">Explore pathway <ArrowUpRight size={16} /></span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="tb-approach-section tb-section-pad">
          <div className="tb-container tb-approach-grid">
            <div className="tb-approach-heading">
              <p className="tb-kicker tb-kicker-light">THE WAY WE TEACH</p>
              <h2>Learning should be <span>intentional.</span></h2>
              <p>We combine personal guidance, consistent practice and useful feedback to make learning more focused and purposeful.</p>
              <Link href="/about" className="tb-button tb-button-white">Our learning approach <ArrowUpRight size={17} /></Link>
            </div>
            <div className="tb-pillar-list">
              {pillars.map((item, index) => {
                const Icon = item.icon;
                return <div className="tb-pillar" key={item.title}><span className="tb-pillar-index">0{index + 1}</span><span className="tb-pillar-icon"><Icon size={22} /></span><div><h3>{item.title}</h3><p>{item.text}</p></div><ChevronRight className="tb-pillar-chevron" size={19} /></div>;
              })}
            </div>
          </div>
        </section>

        <section className="tb-mission-section tb-section-pad">
          <div className="tb-container">
            <div className="tb-mission-heading"><p className="tb-kicker">OUR PURPOSE</p><h2>Rooted in purpose.<br /><span>Driven by possibility.</span></h2></div>
            <div className="tb-mission-grid">
              <article className="tb-purpose-card tb-purpose-vision"><span className="tb-purpose-label">01 / OUR VISION</span><h3>To become a leading centre of academic excellence.</h3><p>We aspire to empower students with the knowledge and confidence to achieve outstanding educational results and excel in life.</p></article>
              <article className="tb-purpose-card tb-purpose-mission"><span className="tb-purpose-label">02 / OUR MISSION</span><h3>To make quality, student-centred learning accessible.</h3><p>Through effective teaching, innovative technology, useful resources and continuous academic support, we help every learner reach their potential.</p></article>
            </div>
            <div className="tb-values-row">
              {values.map((item) => { const Icon = item.icon; return <div className="tb-value" key={item.title}><Icon size={20} /><h4>{item.title}</h4><p>{item.text}</p></div>; })}
            </div>
          </div>
        </section>

        <section className="tb-cbt-section tb-section-pad">
          <div className="tb-container tb-cbt-panel">
            <div className="tb-cbt-copy"><p className="tb-kicker tb-kicker-light">PRACTISE WITH PURPOSE</p><h2>Be ready for the exam room before you get there.</h2><p>Build familiarity with computer-based examinations through structured practice and a focused testing experience.</p><Link href="/jamb" className="tb-button tb-button-green">Explore CBT practice <ArrowUpRight size={17} /></Link></div>
            <div className="tb-cbt-visual" aria-hidden="true"><div className="tb-cbt-window"><div className="tb-cbt-window-top"><span /><span /><span /><small>EXAM PRACTICE</small></div><div className="tb-cbt-question"><b>01</b><span>Read carefully. Think clearly. Choose confidently.</span></div><div className="tb-cbt-option is-selected"><i /> Option A <CheckCircle2 size={16} /></div><div className="tb-cbt-option"><i /> Option B</div><div className="tb-cbt-option"><i /> Option C</div><div className="tb-cbt-option"><i /> Option D</div><div className="tb-cbt-progress"><span /></div></div><div className="tb-cbt-stamp"><BookOpen size={18} /><span>LEARN<br />PRACTISE<br />PROGRESS</span></div></div>
          </div>
        </section>

        <section className="tb-cta-section">
          <div className="tb-container tb-cta-inner"><div><p className="tb-kicker">YOUR NEXT CHAPTER STARTS HERE</p><h2>Take the next step<br /><span>towards your goals.</span></h2><p>Start your application or speak with our team to learn more about the available programmes.</p></div><div className="tb-cta-actions"><Link href="/register" className="tb-button tb-button-green">Apply to join <ArrowUpRight size={18} /></Link><Link href="/contact" className="tb-button tb-button-outline">Contact us <ArrowRight size={17} /></Link></div></div>
        </section>

        <footer className="tb-footer">
          <div className="tb-container">
            <div className="tb-footer-main"><div className="tb-footer-brand"><div className="tb-footer-logo"><Image src="/logo.png" alt="Tops Bound Elevation Tutors" width={54} height={54} /></div><div><strong>TOPS BOUND</strong><small>ELEVATION TUTORS</small></div><p>Raising excellence, inspiring success.</p></div><div className="tb-footer-links"><div><h4>Explore</h4><Link href="/about">About us</Link><Link href="/programs">Programmes</Link><Link href="/subjects">Subjects</Link></div><div><h4>Get started</h4><Link href="/jamb">CBT practice</Link><Link href="/register">Apply now</Link><Link href="/login">Student login</Link></div><div><h4>Information</h4><Link href="/news">News & updates</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link></div></div></div>
            <div className="tb-footer-bottom"><span>© {new Date().getFullYear()} Tops Bound Elevation Tutors. All rights reserved.</span><span>Learning with direction. Progress with purpose.</span></div>
          </div>
        </footer>
      </main>
    </>
  );
}
