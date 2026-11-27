import { useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Atom, BrainCircuit, Code2, Download, FileCode2, Github, Mail, MoveRight, Network, Paintbrush } from 'lucide-react';
import { Button } from '../components/Button.jsx';
import { Card } from '../components/Card.jsx';
import { ProjectCard } from '../components/ProjectCard.jsx';
import { AchievementCard } from '../components/AchievementCard.jsx';
import { ContactSection } from '../components/ContactSection.jsx';
import { SectionLabel } from '../components/SectionLabel.jsx';
import { portfolio } from '../data/portfolio.js';
import { projects } from '../data/projects.js';
import { achievements } from '../data/achievements.js';
import { profileLinks } from '../data/profile.js';
import { isHttpUrl, isSafeFileLink } from '../utils/links.js';

const skillIcons = { HTML: Code2, CSS: Paintbrush, JavaScript: FileCode2, 'React.js': Atom, 'Artificial Intelligence': BrainCircuit, 'Machine Learning': Network };

function SkillCard({ skill, index }) {
  const Icon = skillIcons[skill.name] || Code2;
  return <Card className="skill-card" style={{ '--card-index': index }}>
    <div className="skill-card-top"><span className="skill-icon"><Icon size={20} strokeWidth={1.7} /></span><span className="skill-card-number">0{index + 1}</span></div>
    <h3>{skill.name}</h3><p>{skill.description}</p>
    {skill.level && <span className="skill-level">{skill.level}</span>}
  </Card>;
}

export default function HomePage() {
  const [technologyFilter, setTechnologyFilter] = useState('All');
  const technologies = useMemo(() => ['All', ...new Set(projects.flatMap((project) => project.technologies))], []);
  const visibleProjects = technologyFilter === 'All'
    ? projects
    : projects.filter((project) => project.technologies.includes(technologyFilter));
  const hasGitHubProfile = isHttpUrl(profileLinks.github);
  const hasResume = isSafeFileLink(portfolio.resumeUrl);
  const achievementCards = achievements.flatMap((organization) => organization.items.map((item) => ({ ...item, organization: organization.organization, organizationUrl: organization.organizationUrl })));

  return <main>
    <section className="home-hero" id="home" aria-labelledby="hero-title">
      <div className="hero-content">
        <SectionLabel>HELLO, I’M</SectionLabel>
        <h1 id="hero-title">{portfolio.name}<span className="hero-period">.</span></h1>
        <p className="hero-title">{portfolio.title}</p>
        <p className="hero-intro">{portfolio.introduction}</p>
        <div className="hero-buttons">
          <Button href={hasResume ? portfolio.resumeUrl : undefined} disabled={!hasResume} download="Vasadi-Sivaparvathi-Resume.pdf" variant="primary"><Download size={16} /> Download Resume</Button>
          <Button href={portfolio.links.projects} variant="secondary">View Projects <ArrowUpRight size={16} /></Button>
          <Button href={portfolio.links.contact} variant="quiet">Contact Me <ArrowRight size={15} /></Button>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO DISCOVER</span><ArrowDown size={14} /></a>
      </div>
      <div className="hero-portrait-wrap">
        <div className="portrait-backdrop" />
        <div className="portrait-frame"><img src={portfolio.profileImage} alt="Professional portrait of Vasadi Sivaparvathi." fetchPriority="high" decoding="async" /></div>
        <div className="portrait-orbit orbit-one" /><div className="portrait-orbit orbit-two" />
        <div className="portrait-caption"><span className="caption-dot" /><span>CURIOUS BY NATURE<br /><strong>BUILDING WITH PURPOSE</strong></span></div>
        <span className="portrait-index">01 <i /> 02</span>
      </div>
    </section>

    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-aside"><SectionLabel>A LITTLE ABOUT ME</SectionLabel><div className="about-number">01<span> / ABOUT</span></div></div>
      <div className="about-copy"><h2 id="about-title">Curiosity leads.<br /><span>Code makes it real.</span></h2><p>{portfolio.about}</p><div className="about-bottom"><a className="about-link" href="#skills">More about my journey <MoveRight size={16} /></a><span className="about-note"><Mail size={14} /> OPEN TO NEW IDEAS</span></div></div>
      <div className="about-decoration" aria-hidden="true"><span>VS</span><i /><i /><i /></div>
    </section>

    <section className="skills-section" id="skills" aria-labelledby="skills-title">
      <div className="section-intro"><div><SectionLabel>TOOLS & TECHNOLOGIES</SectionLabel><h2 id="skills-title">Skills I’m <span>building with.</span></h2></div><p>A growing toolkit across web development and intelligent systems.</p></div>
      <div className="skills-grid">{portfolio.skills.map((skill, index) => <SkillCard key={skill.name} skill={skill} index={index} />)}</div>
    </section>

    <section className="projects-section" id="projects" aria-labelledby="projects-title">
      <div className="projects-heading"><div><SectionLabel>SELECTED WORK</SectionLabel><h2 id="projects-title">Projects with <span>purpose.</span></h2></div><div className="projects-heading-aside"><p>A selection of work, ideas, and experiments in progress.</p><Button href={hasGitHubProfile ? profileLinks.github : undefined} disabled={!hasGitHubProfile} variant="secondary" target="_blank" rel="noopener noreferrer"><Github size={15} /> GitHub profile <ArrowUpRight size={14} /></Button></div></div>
      <div className="project-filters" role="group" aria-label="Filter projects by technology">
        <span className="filter-label">FILTER BY TECH</span>
        {technologies.map((technology) => <button key={technology} className={`filter-chip${technologyFilter === technology ? ' is-selected' : ''}`} type="button" aria-pressed={technologyFilter === technology} onClick={() => setTechnologyFilter(technology)}>{technology}</button>)}
      </div>
      <div className="projects-grid" aria-live="polite">{visibleProjects.length ? visibleProjects.map((project) => <ProjectCard key={project.id} project={project} index={projects.indexOf(project)} />) : <p className="no-projects">No projects are tagged with this technology yet.</p>}</div>
      <p className="projects-note">More projects can be added to the <code>projects</code> data list at any time.</p>
    </section>

    <section className="achievements-section" id="achievements" aria-labelledby="achievements-title">
      <div className="achievements-heading"><div><SectionLabel>RECOGNITION & LEARNING</SectionLabel><h2 id="achievements-title">Milestones along<br /><span>the way.</span></h2></div><p>Fellowships, certifications, and experiences from the organizations I’ve learned with.</p></div>
      <div className="achievements-grid">{achievementCards.map((achievement, index) => <AchievementCard key={achievement.id} achievement={achievement} organization={achievement.organization} organizationUrl={achievement.organizationUrl} index={index} />)}</div>
      <p className="achievements-note">Add verified titles, participation periods, and certificate files in <code>src/data/achievements.js</code>.</p>
    </section>

    <ContactSection />
  </main>;
}
