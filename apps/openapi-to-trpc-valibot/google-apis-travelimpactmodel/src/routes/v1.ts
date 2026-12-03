import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ComputeFlightEmissionsResponseSchema, FlightSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1FlightsComputeFlightEmissions: t.procedure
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
          flights: v.pipe(
            v.array(FlightSchema),
            v.description('Required. Direct flights to return emission estimates for.'),
          ),
        }),
      ),
    )
    .output(ComputeFlightEmissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
