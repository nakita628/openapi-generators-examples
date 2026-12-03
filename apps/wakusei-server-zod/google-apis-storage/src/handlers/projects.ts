import { os } from '@orpc/server'
import * as z from 'zod'
import {
  HmacKeyMetadataSchema,
  HmacKeySchema,
  HmacKeysMetadataSchema,
  ServiceAccountSchema,
} from '../components'

export const getProjectsProjectIdHmacKeys = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/hmacKeys',
    tags: ['projects'],
    description: 'Retrieves a list of HMAC keys matching the criteria.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      serviceAccountEmail: z.string().exactOptional(),
      showDeletedKeys: z.stringbool().exactOptional(),
      userProject: z.string().exactOptional(),
    }),
  )
  .output(HmacKeysMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdHmacKeys = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/hmacKeys',
    tags: ['projects'],
    description: 'Creates a new HMAC key for the specified service account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      serviceAccountEmail: z.string(),
      userProject: z.string().exactOptional(),
    }),
  )
  .output(HmacKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdHmacKeysAccessId = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/hmacKeys/{accessId}',
    tags: ['projects'],
    description: "Retrieves an HMAC key's metadata",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      accessId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      userProject: z.string().exactOptional(),
    }),
  )
  .output(HmacKeyMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsProjectIdHmacKeysAccessId = os
  .route({
    method: 'PUT',
    path: '/projects/{projectId}/hmacKeys/{accessId}',
    tags: ['projects'],
    description:
      'Updates the state of an HMAC key. See the HMAC Key resource descriptor for valid states.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      accessId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      userProject: z.string().exactOptional(),
      etag: z
        .string()
        .meta({ description: 'HTTP 1.1 Entity tag for the HMAC key.' })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description: 'The ID of the HMAC key, including the Project ID and the Access ID.',
        })
        .exactOptional(),
      kind: z
        .string()
        .default('storage#hmacKeyMetadata')
        .meta({
          description:
            'The kind of item this is. For HMAC Key metadata, this is always storage#hmacKeyMetadata.',
        })
        .exactOptional(),
      selfLink: z.string().meta({ description: 'The link to this resource.' }).exactOptional(),
      serviceAccountEmail: z
        .string()
        .meta({ description: "The email address of the key's associated service account." })
        .exactOptional(),
      state: z
        .string()
        .meta({ description: 'The state of the key. Can be one of ACTIVE, INACTIVE, or DELETED.' })
        .exactOptional(),
      timeCreated: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The creation time of the HMAC key in RFC 3339 format.' })
        .exactOptional(),
      updated: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The last modification time of the HMAC key metadata in RFC 3339 format.',
        })
        .exactOptional(),
    }),
  )
  .output(HmacKeyMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdHmacKeysAccessId = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectId}/hmacKeys/{accessId}',
    tags: ['projects'],
    description: 'Deletes an HMAC key.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      accessId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      userProject: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdServiceAccount = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/serviceAccount',
    tags: ['projects'],
    description: "Get the email address of this project's Google Cloud Storage service account.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      userProject: z.string().exactOptional(),
    }),
  )
  .output(ServiceAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
