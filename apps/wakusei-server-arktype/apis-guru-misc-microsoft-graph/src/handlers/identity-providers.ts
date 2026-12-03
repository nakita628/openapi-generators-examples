import { os } from '@orpc/server'
import { type } from 'arktype'
import { MicrosoftGraphIdentityProviderSchema } from '../components'

export const getIdentityProviders = os
  .route({
    method: 'GET',
    path: '/identityProviders',
    tags: ['identityProviders.identityProvider'],
    summary: 'List identityProviders (deprecated)',
    description: 'Retrieve all identityProviders in the directory.',
    deprecated: true,
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'id desc' | 'clientId' | 'clientId desc' | 'clientSecret' | 'clientSecret desc' | 'name' | 'name desc' | 'type' | 'type desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'clientId' | 'clientSecret' | 'name' | 'type'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityProviders = os
  .route({
    method: 'POST',
    path: '/identityProviders',
    tags: ['identityProviders.identityProvider'],
    summary: 'Add new entity to identityProviders',
    deprecated: true,
    successStatus: 201,
  })
  .input(MicrosoftGraphIdentityProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProvidersCount = os
  .route({
    method: 'GET',
    path: '/identityProviders/$count',
    summary: 'Get the number of the resource',
    deprecated: true,
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProvidersMicrosoftGraphAvailableProviderTypes = os
  .route({
    method: 'GET',
    path: '/identityProviders/microsoft.graph.availableProviderTypes()',
    tags: ['identityProviders.Functions'],
    summary: 'Invoke function availableProviderTypes',
    deprecated: true,
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProvidersIdentityProviderId = os
  .route({
    method: 'GET',
    path: '/identityProviders/{identityProvider-id}',
    tags: ['identityProviders.identityProvider'],
    summary: 'Get identityProvider (deprecated)',
    description: 'Retrieve the properties of an existing identityProvider.',
    deprecated: true,
  })
  .input(
    type({
      'identityProvider-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'clientId' | 'clientSecret' | 'name' | 'type'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityProvidersIdentityProviderId = os
  .route({
    method: 'DELETE',
    path: '/identityProviders/{identityProvider-id}',
    tags: ['identityProviders.identityProvider'],
    summary: 'Delete identityProvider (deprecated)',
    description: 'Delete an existing identityProvider.',
    deprecated: true,
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'identityProvider-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityProvidersIdentityProviderId = os
  .route({
    method: 'PATCH',
    path: '/identityProviders/{identityProvider-id}',
    tags: ['identityProviders.identityProvider'],
    summary: 'Update identityProvider (deprecated)',
    description: 'Update properties in an existing identityProvider.',
    deprecated: true,
  })
  .input(type({ 'identityProvider-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
