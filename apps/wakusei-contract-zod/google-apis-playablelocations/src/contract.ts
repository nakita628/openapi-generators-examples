import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  GoogleMapsPlayablelocationsV3ImpressionSchema,
  GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema,
  GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema,
  GoogleMapsPlayablelocationsV3PlayerReportSchema,
  GoogleMapsPlayablelocationsV3SampleAreaFilterSchema,
  GoogleMapsPlayablelocationsV3SampleCriterionSchema,
  GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema,
  GoogleMapsUnityClientInfoSchema,
} from './components'

export const contract = {
  postV3LogImpressions: oc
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
    .output(GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema),
  postV3LogPlayerReports: oc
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
    .output(GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema),
  postV3SamplePlayableLocations: oc
    .route({
      method: 'POST',
      path: '/v3:samplePlayableLocations',
      tags: ['v3'],
      description:
        'Returns a set of playable locations that lie within a specified area, that satisfy optional filter criteria. Note: Identical `SamplePlayableLocations` requests can return different results as the state of the world changes over time.',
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
        areaFilter: GoogleMapsPlayablelocationsV3SampleAreaFilterSchema.exactOptional(),
        criteria: z
          .array(GoogleMapsPlayablelocationsV3SampleCriterionSchema)
          .meta({
            description:
              'Required. Specifies one or more (up to 5) criteria for filtering the returned playable locations.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema),
}
