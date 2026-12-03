import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema,
  GoogleMapsPlayablelocationsV3PlayerReportSchema,
  GoogleMapsUnityClientInfoSchema,
} from '../components'

export const postV3LogPlayerReports = os
  .route({
    method: 'POST',
    path: '/v3:logPlayerReports',
    tags: ['v3'],
    description:
      'Logs bad playable location reports submitted by players. Reports are not partially saved; either all reports are saved and this request succeeds, or no reports are saved, and this request fails.',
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
      playerReports: z
        .array(GoogleMapsPlayablelocationsV3PlayerReportSchema)
        .meta({
          description:
            'Required. Player reports. The maximum number of player reports that you can log at once is 50.',
        })
        .exactOptional(),
      requestId: z
        .string()
        .meta({
          description:
            'Required. A string that uniquely identifies the log player reports request. This allows you to detect duplicate requests. We recommend that you use UUIDs for this value. The value must not exceed 50 characters. You should reuse the `request_id` only when retrying a request in the case of a failure. In that case, the request must be identical to the one that failed.',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
