import { os } from '@orpc/server'
import { type } from 'arktype'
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
      'areaFilter?': GoogleMapsPlayablelocationsV3SampleAreaFilterSchema,
      'criteria?': type(GoogleMapsPlayablelocationsV3SampleCriterionSchema)
        .array()
        .describe(
          'Required. Specifies one or more (up to 5) criteria for filtering the returned playable locations.',
        ),
    }),
  )
  .output(GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
