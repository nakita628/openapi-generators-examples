import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ComputeFlightEmissionsResponseSchema, FlightSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1FlightsComputeFlightEmissions: t.procedure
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
        flights: z
          .array(FlightSchema)
          .meta({ description: 'Required. Direct flights to return emission estimates for.' })
          .exactOptional(),
      }),
    )
    .output(ComputeFlightEmissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
