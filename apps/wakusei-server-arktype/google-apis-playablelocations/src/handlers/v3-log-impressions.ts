import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GoogleMapsPlayablelocationsV3ImpressionSchema,
  GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema,
  GoogleMapsUnityClientInfoSchema,
} from '../components'

export const postV3LogImpressions = os
  .route({
    method: 'POST',
    path: '/v3:logImpressions',
    tags: ['v3'],
    description:
      'Logs new events when playable locations are displayed, and when they are interacted with. Impressions are not partially saved; either all impressions are saved and this request succeeds, or no impressions are saved, and this request fails.',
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
      'clientInfo?': GoogleMapsUnityClientInfoSchema,
      'impressions?': type(GoogleMapsPlayablelocationsV3ImpressionSchema)
        .array()
        .describe(
          'Required. Impression event details. The maximum number of impression reports that you can log at once is 50.',
        ),
      'requestId?': type('string').describe(
        'Required. A string that uniquely identifies the log impressions request. This allows you to detect duplicate requests. We recommend that you use UUIDs for this value. The value must not exceed 50 characters. You should reuse the `request_id` only when retrying a request in case of failure. In this case, the request must be identical to the one that failed.',
      ),
    }),
  )
  .output(GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
