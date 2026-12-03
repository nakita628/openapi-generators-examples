import { initTRPC, TRPCError } from '@trpc/server'
import { GetNetworkProfileRequestSchema, GetNetworkProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetNetworkProfileRouter = t.router({
  postXAmzTargetAlexaForBusinessGetNetworkProfile: t.procedure
    .input(GetNetworkProfileRequestSchema)
    .output(GetNetworkProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
