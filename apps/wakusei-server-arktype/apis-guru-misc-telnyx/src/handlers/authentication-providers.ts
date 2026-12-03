import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ActiveSchema,
  AuthenticationProviderCreateSchema,
  AuthenticationProviderSchema,
  Name2Schema,
  PaginationMetaSchema,
  SettingsSchema,
  SettingsUrlSchema,
  ShortNameSchema,
} from '../components'

export const getAuthenticationProviders = os
  .route({
    method: 'GET',
    path: '/authentication_providers',
    tags: ['Authentication Providers'],
    summary: 'List all SSO authentication providers',
    description: 'Returns a list of your SSO authentication providers.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'sort?': type(
        "'name' | '-name' | 'short_name' | '-short_name' | 'active' | '-active' | 'created_at' | '-created_at' | 'updated_at' | '-updated_at'",
      ),
    }),
  )
  .output(
    type({ 'data?': type(AuthenticationProviderSchema).array(), 'meta?': PaginationMetaSchema }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthenticationProviders = os
  .route({
    method: 'POST',
    path: '/authentication_providers',
    tags: ['Authentication Providers'],
    summary: 'Creates an authentication provider',
    description: 'Creates an authentication provider.',
    successDescription: 'Successful response',
  })
  .input(AuthenticationProviderCreateSchema)
  .output(type({ 'data?': AuthenticationProviderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticationProvidersId = os
  .route({
    method: 'GET',
    path: '/authentication_providers/{id}',
    tags: ['Authentication Providers'],
    summary: 'Retrieve an authentication provider',
    description: 'Retrieves the details of an existing authentication provider.',
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': AuthenticationProviderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthenticationProvidersId = os
  .route({
    method: 'DELETE',
    path: '/authentication_providers/{id}',
    tags: ['Authentication Providers'],
    summary: 'Deletes an authentication provider',
    description: 'Deletes an existing authentication provider.',
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': AuthenticationProviderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuthenticationProvidersId = os
  .route({
    method: 'PATCH',
    path: '/authentication_providers/{id}',
    tags: ['Authentication Providers'],
    summary: 'Update a authentication provider',
    description: 'Updates settings of an existing authentication provider.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      id: type('string'),
      'active?': ActiveSchema,
      'name?': Name2Schema,
      'settings?': SettingsSchema,
      'settings_url?': SettingsUrlSchema,
      'short_name?': ShortNameSchema,
    }),
  )
  .output(type({ 'data?': AuthenticationProviderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
