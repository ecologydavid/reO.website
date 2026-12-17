import React from 'react';
import { services } from './services.js';
import { small } from './responsive.js';
import { ArrowIcon } from './ui.jsx';
import './service-links.css';

export default function ServiceLinks({ onPick, current }) {
  return <div className="service-links">
    {Object.values(services).map(({label, note, href, photo}) =>
      <a key={href} href={href} onClick={onPick} aria-current={current === href ? 'page' : undefined}>
        <img src={photo} {...small({src: photo, width: 1440}, '64px')} alt="" width="64" height="64" loading="lazy" />
        <span><strong>{label}</strong><small>{note}</small></span>
        <span className="service-arrow"><ArrowIcon /></span>
      </a>
    )}
  </div>;
}
