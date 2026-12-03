import { os } from '@orpc/server'
import { type } from 'arktype'

export const postChannelsStop = os
  .route({
    method: 'POST',
    path: '/channels/stop',
    tags: ['channels'],
    description: 'Stops watching resources through this channel.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'address?': type('string').describe(
        'The address where notifications are delivered for this channel.',
      ),
      'expiration?': type('string').describe(
        'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
      ),
      'id?': type('string').describe(
        'A UUID or similar unique string that identifies this channel.',
      ),
      'kind?': type('string').describe(
        'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
      ),
      'params?': type({ '[string]': 'string' }).describe(
        'Additional parameters controlling delivery channel behavior. Optional.',
      ),
      'payload?': type('boolean').describe(
        'A Boolean value to indicate whether payload is wanted. Optional.',
      ),
      'resourceId?': type('string').describe(
        'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
      ),
      'resourceUri?': type('string').describe(
        'A version-specific identifier for the watched resource.',
      ),
      'token?': type('string').describe(
        'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
      ),
      'type?': type('string').describe(
        'The type of delivery mechanism used for this channel. Valid values are "web_hook" or "webhook".',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
