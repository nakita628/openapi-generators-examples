import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GoogleMapsPlayablelocationsV3SampleAreaFilterSchema,
  GoogleMapsPlayablelocationsV3SampleCriterionSchema,
  GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v3SamplePlayableLocationsRouter = t.router({
  postV3SamplePlayableLocations: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          areaFilter: v.pipe(
            GoogleMapsPlayablelocationsV3SampleAreaFilterSchema,
            v.description('Required. Specifies the area to search within for playable locations.'),
          ),
          criteria: v.pipe(
            v.array(GoogleMapsPlayablelocationsV3SampleCriterionSchema),
            v.description(
              'Required. Specifies one or more (up to 5) criteria for filtering the returned playable locations.',
            ),
          ),
        }),
      ),
    )
    .output(GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
