import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NetworkStatusGetRequestSchema, NetworkStatusGetResponseSchema } from '../components'

const t = initTRPC.create()

export const networkRouter = t.router({
  postNetworkStatusGet: t.procedure
    .input(Schema.toStandardSchemaV1(NetworkStatusGetRequestSchema))
    .output(Schema.toStandardSchemaV1(NetworkStatusGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
