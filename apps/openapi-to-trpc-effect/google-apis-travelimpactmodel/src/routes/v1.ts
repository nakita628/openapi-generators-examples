import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ComputeFlightEmissionsResponseSchema, FlightSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1FlightsComputeFlightEmissions: t.procedure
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
          flights: Schema.optionalKey(
            Schema.Array(FlightSchema).annotate({
              description: 'Required. Direct flights to return emission estimates for.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ComputeFlightEmissionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
