import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeclarativeFormSchema, OCSMetaSchema } from '../components'

export const postOcsV2PhpSettingsApiDeclarativeValue = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/settings/api/declarative/value',
    tags: ['declarative_settings'],
    summary: 'Sets a declarative settings value',
    successDescription: 'Value set successfully',
  })
  .input(
    v.object({
      app: v.pipe(v.string(), v.description('ID of the app')),
      formId: v.pipe(v.string(), v.description('ID of the form')),
      fieldId: v.pipe(v.string(), v.description('ID of the field')),
      value: v.pipe(v.object({}), v.description('Value to be saved')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpSettingsApiDeclarativeValueSensitive = os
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
    v.object({
      app: v.pipe(v.string(), v.description('ID of the app')),
      formId: v.pipe(v.string(), v.description('ID of the form')),
      fieldId: v.pipe(v.string(), v.description('ID of the field')),
      value: v.pipe(v.object({}), v.description('Value to be saved')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpSettingsApiDeclarativeForms = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/settings/api/declarative/forms',
    tags: ['declarative_settings'],
    summary: 'Gets all declarative forms with the values prefilled.',
    successDescription: 'Forms returned',
  })
  .output(
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(DeclarativeFormSchema) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
