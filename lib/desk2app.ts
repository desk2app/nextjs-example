import { Desk2App } from '@desk2app/sdk';

// Server-only. Reads DESK2APP_API_KEY from the environment.
export const desk2app = () => new Desk2App();
