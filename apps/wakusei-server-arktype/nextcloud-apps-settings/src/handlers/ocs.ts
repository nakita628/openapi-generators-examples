import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      app: type('string').describe('ID of the app'),
      formId: type('string').describe('ID of the form'),
      fieldId: type('string').describe('ID of the field'),
      value: type({}).describe('Value to be saved'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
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
    type({
      app: type('string').describe('ID of the app'),
      formId: type('string').describe('ID of the form'),
      fieldId: type('string').describe('ID of the field'),
      value: type({}).describe('Value to be saved'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpSettingsApiDeclarativeForms = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/settings/api/declarative/forms',
    tags: ['declarative_settings'],
    summary: 'Gets all declarative forms with the values prefilled.',
    successDescription: 'Forms returned',
  })
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(DeclarativeFormSchema).array() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
