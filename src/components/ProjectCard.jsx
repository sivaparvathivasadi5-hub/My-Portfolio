import { ArrowUpRight, Github } from 'lucide-react';
import { Card } from './Card.jsx';
import { isHttpUrl } from '../utils/links.js';

function ProjectAction({ href, icon: Icon, children }) {
  const classes = 'project-action';
  if (!isHttpUrl(href)) return <button type="button" className={`${classes} is-unavailable`} disabled title="Replace the URL placeholder in src/data/projects.js"><Icon size={15} />{children}<span className="action-pending">Add link</span></button>;
  return <a className={classes} href={href} target="_blank" rel="noopener noreferrer"><Icon size={15} />{children}<ArrowUpRight className="action-arrow" size={13} /></a>;
}

export function ProjectCard({ project, index }) {
  return <Card className="project-card" style={{ '--project-index': index }}>
    <div className="project-image-wrap"><img className="project-image" src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />{project.isFork && <span className="project-fork-badge">GITHUB FORK</span>}<span className="project-image-index">PROJECT / {String(index + 1).padStart(2, '0')}</span></div>
    <div className="project-card-content">
      <span className="project-kicker">FEATURED WORK</span>
      <h3>{project.title}</h3>
      <p className="project-description">{project.description}</p>
      <div className="project-tech-block"><span className="project-tech-label">TECHNOLOGY</span>
        {project.technologies.length ? <ul className="project-tech-list">{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul> : <p className="project-tech-empty">Technology stack to be added</p>}
      </div>
      <div className="project-actions"><ProjectAction href={project.repositoryUrl} icon={Github}>GitHub</ProjectAction><ProjectAction href={project.liveDemoUrl} icon={ArrowUpRight}>Live Demo</ProjectAction></div>
    </div>
  </Card>;
}
