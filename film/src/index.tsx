import { Composition, Folder, registerRoot } from 'remotion';
import { Consent } from './Consent';
import { Lab } from './Lab';
import { Modules } from './Modules';
import { ServerDriven } from './ServerDriven';
import { Widgets } from './Widgets';

const size = { width: 600, height: 1300, fps: 30 };

registerRoot(() => (
  <Folder name="PhoneScreens">
    <Composition id="widgets" component={Widgets} durationInFrames={180} {...size} />
    <Composition id="modules" component={Modules} durationInFrames={216} {...size} />
    <Composition id="server-driven" component={ServerDriven} durationInFrames={186} {...size} />
    <Composition id="consent" component={Consent} durationInFrames={210} {...size} />
    <Composition id="lab" component={Lab} durationInFrames={210} {...size} />
  </Folder>
));
