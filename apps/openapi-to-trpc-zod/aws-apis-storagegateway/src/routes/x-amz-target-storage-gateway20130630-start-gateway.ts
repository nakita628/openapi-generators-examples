import { initTRPC, TRPCError } from '@trpc/server'
import { StartGatewayInputSchema, StartGatewayOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630StartGatewayRouter = t.router({
  postXAmzTargetStorageGateway20130630StartGateway: t.procedure
    .input(StartGatewayInputSchema)
    .output(StartGatewayOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
