import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
        playerReports: v.optional(
          v.pipe(
            v.array(GoogleMapsPlayablelocationsV3PlayerReportSchema),
            v.description(
              'Required. Player reports. The maximum number of player reports that you can log at once is 50.',
            ),
          ),
        ),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. A string that uniquely identifies the log player reports request. This allows you to detect duplicate requests. We recommend that you use UUIDs for this value. The value must not exceed 50 characters. You should reuse the `request_id` only when retrying a request in the case of a failure. In that case, the request must be identical to the one that failed.',
            ),
          ),
        ),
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
        areaFilter: v.optional(GoogleMapsPlayablelocationsV3SampleAreaFilterSchema),
        criteria: v.optional(
          v.pipe(
            v.array(GoogleMapsPlayablelocationsV3SampleCriterionSchema),
            v.description(
              'Required. Specifies one or more (up to 5) criteria for filtering the returned playable locations.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema),
}
