import { os } from '@orpc/server'
import * as z from 'zod'

export const postChannelsStop = os
  .route({
    method: 'POST',
    path: '/channels/stop',
    tags: ['channels'],
    description: 'Stops watching resources through this channel.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
