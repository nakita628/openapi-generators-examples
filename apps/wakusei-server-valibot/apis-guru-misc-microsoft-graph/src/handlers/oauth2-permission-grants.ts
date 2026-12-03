import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'clientId',
              'clientId desc',
              'consentType',
              'consentType desc',
              'principalId',
              'principalId desc',
              'resourceId',
              'resourceId desc',
              'scope',
              'scope desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['id', 'clientId', 'consentType', 'principalId', 'resourceId', 'scope']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2PermissionGrantsMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/oauth2PermissionGrants/microsoft.graph.delta()',
    tags: ['oauth2PermissionGrants.Functions'],
    summary: 'Invoke function delta',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['id', 'clientId', 'consentType', 'principalId', 'resourceId', 'scope']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'clientId',
              'clientId desc',
              'consentType',
              'consentType desc',
              'principalId',
              'principalId desc',
              'resourceId',
              'resourceId desc',
              'scope',
              'scope desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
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
    v.object({
      'oAuth2PermissionGrant-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['id', 'clientId', 'consentType', 'principalId', 'resourceId', 'scope']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ 'oAuth2PermissionGrant-id': v.string() }))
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
  .input(v.object({ 'oAuth2PermissionGrant-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
