import { initTRPC, TRPCError } from '@trpc/server'
import { DisableGatewayInputSchema, DisableGatewayOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DisableGatewayRouter = t.router({
  postXAmzTargetStorageGateway20130630DisableGateway: t.procedure
    .input(DisableGatewayInputSchema)
    .output(DisableGatewayOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
