import { Composition, Folder, registerRoot } from 'remotion';
import { Consent } from './Consent';
import { Deck } from './Deck';
import { Lab } from './Lab';
import { Modules } from './Modules';
import { Money } from './Money';
import { Portfolio } from './Portfolio';
import { Profile } from './Profile';
import { ServerDriven } from './ServerDriven';

const size = { width: 600, height: 1300, fps: 30 };

registerRoot(() => (
  <Folder name="PhoneScreens">
    <Composition id="portfolio" component={Portfolio} durationInFrames={240} {...size} />
    <Composition id="modules" component={Modules} durationInFrames={240} {...size} />
    <Composition id="server-driven" component={ServerDriven} durationInFrames={204} {...size} />
    <Composition id="consent" component={Consent} durationInFrames={246} {...size} />
    <Composition id="lab" component={Lab} durationInFrames={234} {...size} />
    <Composition id="profile" component={Profile} durationInFrames={240} {...size} />
    <Composition id="deck" component={Deck} durationInFrames={240} {...size} />
    <Composition id="money" component={Money} durationInFrames={240} {...size} />
  </Folder>
));
