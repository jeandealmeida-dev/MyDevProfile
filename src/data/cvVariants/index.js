import v1 from './ciandt-senior-android-t0of';
import v2 from './bairesdev-mobile-ai-azat';
import v3 from './petlove-especialista-flutter-tev9';

// Registry of job-specific CV variants, served at /cv/for/:slug (noindex).
// One file per job in this folder; copy _template.js to start a new one and
// register it here. Variants only select, reorder and reword content from
// ../cv.js (see ../cvResolve.js).

const variants = [v1, v2, v3];

export default variants;
