import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      sort: z
        .enum([
          'name',
          '-name',
          'short_name',
          '-short_name',
          'active',
          '-active',
          'created_at',
          '-created_at',
          'updated_at',
          '-updated_at',
        ])
        .default('-created_at')
        .meta({ examples: ['name'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(AuthenticationProviderSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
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
  .output(z.object({ data: AuthenticationProviderSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: AuthenticationProviderSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: AuthenticationProviderSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      active: ActiveSchema.exactOptional(),
      name: Name2Schema.exactOptional(),
      settings: SettingsSchema.exactOptional(),
      settings_url: SettingsUrlSchema.exactOptional(),
      short_name: ShortNameSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: AuthenticationProviderSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
