import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        app: z.string().meta({ description: 'ID of the app' }),
        formId: z.string().meta({ description: 'ID of the form' }),
        fieldId: z.string().meta({ description: 'ID of the field' }),
        value: z.object({}).meta({ description: 'Value to be saved' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) })),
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
      z.object({
        app: z.string().meta({ description: 'ID of the app' }),
        formId: z.string().meta({ description: 'ID of the form' }),
        fieldId: z.string().meta({ description: 'ID of the field' }),
        value: z.object({}).meta({ description: 'Value to be saved' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) })),
  getOcsV2PhpSettingsApiDeclarativeForms: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/settings/api/declarative/forms',
      tags: ['declarative_settings'],
      summary: 'Gets all declarative forms with the values prefilled.',
      successDescription: 'Forms returned',
    })
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(DeclarativeFormSchema) }) }),
    ),
}
