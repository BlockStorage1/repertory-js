const { v4: uuidv4 } = require('uuid');
import _package_json from '../../package.json';

export const instance_id = uuidv4();
export const package_json = _package_json;
export const get_version = () =>
  process.env.REPERTORY_JS_FORCE_VERSION || _package_json.version;
