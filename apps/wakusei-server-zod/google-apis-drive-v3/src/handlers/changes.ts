import { os } from '@orpc/server'
import * as z from 'zod'
import { ChangeListSchema, ChannelSchema, StartPageTokenSchema } from '../components'

export const getChanges = os
  .route({
    method: 'GET',
    path: '/changes',
    tags: ['changes'],
    description: 'Lists the changes for a user or shared drive.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageToken: z.string(),
      driveId: z.string().exactOptional(),
      includeCorpusRemovals: z.stringbool().exactOptional(),
      includeItemsFromAllDrives: z.stringbool().exactOptional(),
      includeLabels: z.string().exactOptional(),
      includePermissionsForView: z.string().exactOptional(),
      includeRemoved: z.stringbool().exactOptional(),
      includeTeamDriveItems: z.stringbool().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      restrictToMyDrive: z.stringbool().exactOptional(),
      spaces: z.string().exactOptional(),
      supportsAllDrives: z.stringbool().exactOptional(),
      supportsTeamDrives: z.stringbool().exactOptional(),
      teamDriveId: z.string().exactOptional(),
    }),
  )
  .output(ChangeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChangesStartPageToken = os
  .route({
    method: 'GET',
    path: '/changes/startPageToken',
    tags: ['changes'],
    description: 'Gets the starting pageToken for listing future changes.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      driveId: z.string().exactOptional(),
      supportsAllDrives: z.stringbool().exactOptional(),
      supportsTeamDrives: z.stringbool().exactOptional(),
      teamDriveId: z.string().exactOptional(),
    }),
  )
  .output(StartPageTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChangesWatch = os
  .route({
    method: 'POST',
    path: '/changes/watch',
    tags: ['changes'],
    description: 'Subscribes to changes for a user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageToken: z.string(),
      driveId: z.string().exactOptional(),
      includeCorpusRemovals: z.stringbool().exactOptional(),
      includeItemsFromAllDrives: z.stringbool().exactOptional(),
      includeLabels: z.string().exactOptional(),
      includePermissionsForView: z.string().exactOptional(),
      includeRemoved: z.stringbool().exactOptional(),
      includeTeamDriveItems: z.stringbool().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      restrictToMyDrive: z.stringbool().exactOptional(),
      spaces: z.string().exactOptional(),
      supportsAllDrives: z.stringbool().exactOptional(),
      supportsTeamDrives: z.stringbool().exactOptional(),
      teamDriveId: z.string().exactOptional(),
      address: z
        .string()
        .meta({ description: 'The address where notifications are delivered for this channel.' })
        .exactOptional(),
      expiration: z
        .string()
        .meta({
          description:
            'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
        })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'A UUID or similar unique string that identifies this channel.' })
        .exactOptional(),
      kind: z
        .string()
        .default('api#channel')
        .meta({
          description:
            'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
        })
        .exactOptional(),
      params: z
        .record(z.string(), z.string())
        .meta({
          description: 'Additional parameters controlling delivery channel behavior. Optional.',
        })
        .exactOptional(),
      payload: z
        .boolean()
        .meta({ description: 'A Boolean value to indicate whether payload is wanted. Optional.' })
        .exactOptional(),
      resourceId: z
        .string()
        .meta({
          description:
            'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
        })
        .exactOptional(),
      resourceUri: z
        .string()
        .meta({ description: 'A version-specific identifier for the watched resource.' })
        .exactOptional(),
      token: z
        .string()
        .meta({
          description:
            'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
        })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description:
            'The type of delivery mechanism used for this channel. Valid values are "web_hook" or "webhook".',
        })
        .exactOptional(),
    }),
  )
  .output(ChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
