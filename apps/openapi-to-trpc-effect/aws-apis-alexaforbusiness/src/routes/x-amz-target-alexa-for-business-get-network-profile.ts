import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetNetworkProfileRequestSchema, GetNetworkProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetNetworkProfileRouter = t.router({
  postXAmzTargetAlexaForBusinessGetNetworkProfile: t.procedure
    .input(Schema.toStandardSchemaV1(GetNetworkProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(GetNetworkProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
