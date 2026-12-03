import { os } from '@orpc/server'
import * as v from 'valibot'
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
      clientInfo: v.optional(GoogleMapsUnityClientInfoSchema),
      impressions: v.optional(
        v.pipe(
          v.array(GoogleMapsPlayablelocationsV3ImpressionSchema),
          v.description(
            'Required. Impression event details. The maximum number of impression reports that you can log at once is 50.',
          ),
        ),
      ),
      requestId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. A string that uniquely identifies the log impressions request. This allows you to detect duplicate requests. We recommend that you use UUIDs for this value. The value must not exceed 50 characters. You should reuse the `request_id` only when retrying a request in case of failure. In this case, the request must be identical to the one that failed.',
          ),
        ),
      ),
    }),
  )
  .output(GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
