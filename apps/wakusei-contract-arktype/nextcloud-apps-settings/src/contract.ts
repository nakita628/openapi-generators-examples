import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { DeclarativeFormSchema, OCSMetaSchema } from './components'

export const contract = {
  getIndexPhpSettingsAdminLogDownload: oc.route({
    method: 'GET',
    path: '/index.php/settings/admin/log/download',
    tags: ['log_settings'],
    summary: 'download logfile',
    description: 'This endpoint requires admin access',
    successDescription: 'Logfile returned',
  }),
  postOcsV2PhpSettingsApiDeclarativeValue: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/settings/api/declarative/value',
      tags: ['declarative_settings'],
      summary: 'Sets a declarative settings value',
      successDescription: 'Value set successfully',
    })
    .input(
      type({
        app: type('string').describe('ID of the app'),
        formId: type('string').describe('ID of the form'),
        fieldId: type('string').describe('ID of the field'),
        value: type({}).describe('Value to be saved'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })),
  postOcsV2PhpSettingsApiDeclarativeValueSensitive: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/settings/api/declarative/value-sensitive',
      tags: ['declarative_settings'],
      summary:
        'Sets a declarative settings value. Password confirmation is required for sensitive values.',
      description: 'This endpoint requires password confirmation',
      successDescription: 'Value set successfully',
    })
    .input(
      type({
        app: type('string').describe('ID of the app'),
        formId: type('string').describe('ID of the form'),
        fieldId: type('string').describe('ID of the field'),
        value: type({}).describe('Value to be saved'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })),
  getOcsV2PhpSettingsApiDeclarativeForms: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/settings/api/declarative/forms',
      tags: ['declarative_settings'],
      summary: 'Gets all declarative forms with the values prefilled.',
      successDescription: 'Forms returned',
    })
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type(DeclarativeFormSchema).array() }) }),
    ),
}
