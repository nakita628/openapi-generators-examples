import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GoogleMapsPlayablelocationsV3SampleAreaFilterSchema,
  GoogleMapsPlayablelocationsV3SampleCriterionSchema,
  GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v3SamplePlayableLocationsRouter = t.router({
  postV3SamplePlayableLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          areaFilter: Schema.optionalKey(
            GoogleMapsPlayablelocationsV3SampleAreaFilterSchema.annotate({
              description: 'Required. Specifies the area to search within for playable locations.',
            }),
          ),
          criteria: Schema.optionalKey(
            Schema.Array(GoogleMapsPlayablelocationsV3SampleCriterionSchema).annotate({
              description:
                'Required. Specifies one or more (up to 5) criteria for filtering the returned playable locations.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
