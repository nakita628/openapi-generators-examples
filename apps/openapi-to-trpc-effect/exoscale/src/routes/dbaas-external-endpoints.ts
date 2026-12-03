import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DbaasExternalEndpointSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointsRouter = t.router({
  getDbaasExternalEndpoints: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'dbaas-endpoints': Schema.optionalKey(Schema.Array(DbaasExternalEndpointSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
