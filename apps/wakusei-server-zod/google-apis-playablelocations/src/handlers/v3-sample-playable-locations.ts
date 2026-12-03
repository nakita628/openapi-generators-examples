import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
