import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum(['id', 'clientId', 'consentType', 'principalId', 'resourceId', 'scope']),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2PermissionGrantsMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/oauth2PermissionGrants/microsoft.graph.delta()',
    tags: ['oauth2PermissionGrants.Functions'],
    summary: 'Invoke function delta',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum(['id', 'clientId', 'consentType', 'principalId', 'resourceId', 'scope']),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
    z.object({
      'oAuth2PermissionGrant-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum(['id', 'clientId', 'consentType', 'principalId', 'resourceId', 'scope']),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ 'oAuth2PermissionGrant-id': z.string() }))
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
  .input(z.object({ 'oAuth2PermissionGrant-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
