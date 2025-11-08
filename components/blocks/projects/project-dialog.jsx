import React, { useEffect } from 'react';
import styles from '../../../styles/blocks/projects/project-dialog.module.scss';

export default function ProjectDialog({ project, isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !project) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div
      className={`${styles.overlay} ${isOpen ? styles.open : ''}`}
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-title"
    >
      <div className={styles.dialog}>
        <button
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Close dialog"
        >
          ×
        </button>
        <div className={styles.content}>
          <div className={styles.imageContainer}>
            <img
              src={project.image}
              alt={project.title}
              className={styles.image}
            />
          </div>
          <div className={styles.details}>
            <h2 id="project-title" className={styles.title}>
              {project.title}
            </h2>
            <div className={styles.description}>
              {project.description.split('\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph.trim()}</p>
              ))}
            </div>
            {project.features && project.features.length > 0 && (
              <div className={styles.features}>
                <h3>Key Features:</h3>
                <ul>
                  {project.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}
            {project.link && (
              <div className={styles.linkContainer}>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  View Project →
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

