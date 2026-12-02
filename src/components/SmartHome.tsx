import EmailAddress from './EmailAddress';
import {useState, type CSSProperties} from 'react';
import content from '../content';

export default function SmartHome() {
  const home = content.smartHome;
  const [selected, setSelected] = useState(0);
  const scene = home.demo.scenes[selected];
  return <section id="smart-home" className="smart-home section-pad" aria-labelledby="smart-home-title">
    <div className="smart-home-copy reveal">
      <p className="eyebrow">{home.eyebrow}</p>
      <h2 id="smart-home-title" className="preserve-lines">{home.title}</h2>
      <p className="smart-home-intro">{home.intro}</p><p>{home.body}</p>
      <a className="home-project-link" href={home.project.url} target="_blank" rel="noreferrer"><strong>{home.project.label}<span aria-hidden="true">↗</span></strong><span>{home.project.description}</span></a>
      <a className="text-link" href={`mailto:${content.profile.email}?subject=${encodeURIComponent(home.subject)}`}>{home.cta}<span aria-hidden="true">↗</span></a><EmailAddress />
    </div>
    <div className="home-demo reveal" data-tv={scene.tv} data-blinds={scene.blinds} style={{'--room-light':Number(scene.light)/100} as CSSProperties}>
      <p className="eyebrow">{home.demo.eyebrow}</p><h3>{home.demo.title}</h3>
      <div className="home-room" aria-hidden="true"><div className="room-window"><div className="room-blinds"/></div><div className="room-tv"><div className="tv-picture"><i/><i/><i/></div><span/></div><div className="room-lamp"><i/></div><div className="room-sofa"><i/><i/></div><div className="room-floor"/><div className="room-light"/></div>
      <div className="home-scene-buttons" role="group" aria-label={home.demo.eyebrow}>{home.demo.scenes.map((item,index)=><button key={item.name} aria-pressed={selected===index} onClick={()=>setSelected(index)}>{item.name}</button>)}</div>
      <div className="home-scene-status" aria-live="polite"><p>{scene.description}</p><div><span>{home.demo.lightsLabel}<strong>{scene.light}%</strong></span><span>{home.demo.climateLabel}<strong>{scene.temperature}°F</strong></span></div></div>
      <p className="home-demo-note">{home.demo.note}</p>
    </div>
    <div className="home-services">{home.services.map((service,index)=><article key={service.title} className="reveal"><span className="eyebrow">0{index+1}</span><h3>{service.title}</h3><p>{service.body}</p></article>)}</div>
  </section>;
}
