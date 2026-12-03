import { os } from '@orpc/server'
import * as z from 'zod'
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
      clientInfo: GoogleMapsUnityClientInfoSchema.exactOptional(),
      impressions: z
        .array(GoogleMapsPlayablelocationsV3ImpressionSchema)
        .meta({
          description:
            'Required. Impression event details. The maximum number of impression reports that you can log at once is 50.',
        })
        .exactOptional(),
      requestId: z
        .string()
        .meta({
          description:
            'Required. A string that uniquely identifies the log impressions request. This allows you to detect duplicate requests. We recommend that you use UUIDs for this value. The value must not exceed 50 characters. You should reuse the `request_id` only when retrying a request in case of failure. In this case, the request must be identical to the one that failed.',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
