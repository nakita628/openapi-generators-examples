import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetServiceEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const serviceEndpointRouter = t.router({
  getServiceEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceType: Schema.optionalKey(Schema.Literals(['CUPS', 'LNS'])) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetServiceEndpointResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
