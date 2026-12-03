import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(
            v.picklist([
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
            ]),
            '-created_at',
          ),
          v.metadata({ examples: ['name'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ data: v.array(AuthenticationProviderSchema), meta: PaginationMetaSchema }),
    ),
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
  .output(v.partial(v.object({ data: AuthenticationProviderSchema })))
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: AuthenticationProviderSchema })))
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: AuthenticationProviderSchema })))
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
    v.object({
      id: v.string(),
      active: v.optional(ActiveSchema),
      name: v.optional(Name2Schema),
      settings: v.optional(SettingsSchema),
      settings_url: v.optional(SettingsUrlSchema),
      short_name: v.optional(ShortNameSchema),
    }),
  )
  .output(v.partial(v.object({ data: AuthenticationProviderSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
