import { os } from '@orpc/server'
import { type } from 'arktype'
import { MicrosoftGraphOAuth2PermissionGrantSchema } from '../components'

export const getOauth2PermissionGrants = os
  .route({
    method: 'GET',
    path: '/oauth2PermissionGrants',
    tags: ['oauth2PermissionGrants.oAuth2PermissionGrant'],
    summary: 'List oauth2PermissionGrants (delegated permission grants)',
    description:
      'Retrieve a list of oAuth2PermissionGrant objects, representing delegated permissions which have been granted for client applications to access APIs on behalf of signed-in users.',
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
            "'id' | 'id desc' | 'clientId' | 'clientId desc' | 'consentType' | 'consentType desc' | 'principalId' | 'principalId desc' | 'resourceId' | 'resourceId desc' | 'scope' | 'scope desc'",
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
          type("'id' | 'clientId' | 'consentType' | 'principalId' | 'resourceId' | 'scope'")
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

export const postOauth2PermissionGrants = os
  .route({
    method: 'POST',
    path: '/oauth2PermissionGrants',
    tags: ['oauth2PermissionGrants.oAuth2PermissionGrant'],
    summary: 'Create oAuth2PermissionGrant (a delegated permission grant)',
    description:
      'Create a delegated permission grant represented by an oAuth2PermissionGrant object. A delegated permission grant authorizes a client service principal (representing a client application) to access a resource service principal (representing an API), on behalf of a signed-in user, for the level of access limited by the delegated permissions which were granted.',
    successStatus: 201,
  })
  .input(MicrosoftGraphOAuth2PermissionGrantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2PermissionGrantsCount = os
  .route({
    method: 'GET',
    path: '/oauth2PermissionGrants/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2PermissionGrantsMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/oauth2PermissionGrants/microsoft.graph.delta()',
    tags: ['oauth2PermissionGrants.Functions'],
    summary: 'Invoke function delta',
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
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'clientId' | 'consentType' | 'principalId' | 'resourceId' | 'scope'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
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
            "'id' | 'id desc' | 'clientId' | 'clientId desc' | 'consentType' | 'consentType desc' | 'principalId' | 'principalId desc' | 'resourceId' | 'resourceId desc' | 'scope' | 'scope desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2PermissionGrantsOAuth2PermissionGrantId = os
  .route({
    method: 'GET',
    path: '/oauth2PermissionGrants/{oAuth2PermissionGrant-id}',
    tags: ['oauth2PermissionGrants.oAuth2PermissionGrant'],
    summary: 'Get oAuth2PermissionGrant (a delegated permission grant)',
    description:
      'Retrieve the properties of a single delegated permission grant represented by an oAuth2PermissionGrant object. An **oAuth2PermissionGrant** represents delegated permissions which have been granted for a client application to access an API on behalf of a signed-in user.',
  })
  .input(
    type({
      'oAuth2PermissionGrant-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'clientId' | 'consentType' | 'principalId' | 'resourceId' | 'scope'")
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

export const deleteOauth2PermissionGrantsOAuth2PermissionGrantId = os
  .route({
    method: 'DELETE',
    path: '/oauth2PermissionGrants/{oAuth2PermissionGrant-id}',
    tags: ['oauth2PermissionGrants.oAuth2PermissionGrant'],
    summary: 'Delete oAuth2PermissionGrant (a delegated permission grant)',
    description:
      'Delete a delegated permission grant, represented by an oAuth2PermissionGrant object. When a delegated permission grant is deleted, the access it granted is revoked. Existing access tokens will continue to be valid for their lifetime, but new access tokens will not be granted for the delegated permissions identified in the deleted **oAuth2PermissionGrant**.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'oAuth2PermissionGrant-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOauth2PermissionGrantsOAuth2PermissionGrantId = os
  .route({
    method: 'PATCH',
    path: '/oauth2PermissionGrants/{oAuth2PermissionGrant-id}',
    tags: ['oauth2PermissionGrants.oAuth2PermissionGrant'],
    summary: 'Update a delegated permission grant (oAuth2PermissionGrant)',
    description:
      'Update the properties of oAuth2PermissionGrant object, representing a delegated permission grant. An **oAuth2PermissionGrant** can be updated to change which delegated permissions are granted, by adding or removing items from the list in **scopes**.',
  })
  .input(type({ 'oAuth2PermissionGrant-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
