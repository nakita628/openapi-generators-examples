import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GoogleMapsPlayablelocationsV3SampleAreaFilterSchema,
  GoogleMapsPlayablelocationsV3SampleCriterionSchema,
  GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema,
} from '../components'

export const postV3SamplePlayableLocations = os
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
  .output(GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
