import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteGatewayInputSchema, DeleteGatewayOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DeleteGatewayRouter = t.router({
  postXAmzTargetStorageGateway20130630DeleteGateway: t.procedure
    .input(DeleteGatewayInputSchema)
    .output(DeleteGatewayOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
