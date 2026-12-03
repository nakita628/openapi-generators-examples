import { os } from '@orpc/server'
import * as v from 'valibot'

export const postChannelsStop = os
  .route({
    method: 'POST',
    path: '/channels/stop',
    tags: ['channels'],
    description: 'Stops watching resources through this channel.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      address: v.optional(
        v.pipe(
          v.string(),
          v.description('The address where notifications are delivered for this channel.'),
        ),
      ),
      expiration: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
          ),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description('A UUID or similar unique string that identifies this channel.'),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'api#channel'),
          v.description(
            'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
          ),
        ),
      ),
      params: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Additional parameters controlling delivery channel behavior. Optional.'),
        ),
      ),
      payload: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A Boolean value to indicate whether payload is wanted. Optional.'),
        ),
      ),
      resourceId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
          ),
        ),
      ),
      resourceUri: v.optional(
        v.pipe(
          v.string(),
          v.description('A version-specific identifier for the watched resource.'),
        ),
      ),
      token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
          ),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The type of delivery mechanism used for this channel. Valid values are "web_hook" or "webhook".',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
