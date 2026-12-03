import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GoogleMapsPlayablelocationsV3SampleAreaFilterSchema,
  GoogleMapsPlayablelocationsV3SampleCriterionSchema,
  GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v3SamplePlayableLocationsRouter = t.router({
  postV3SamplePlayableLocations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        areaFilter: GoogleMapsPlayablelocationsV3SampleAreaFilterSchema.meta({
          description: 'Required. Specifies the area to search within for playable locations.',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
