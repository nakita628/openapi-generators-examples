import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateGatewayInformationInputSchema,
  UpdateGatewayInformationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateGatewayInformationRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateGatewayInformation: t.procedure
    .input(UpdateGatewayInformationInputSchema)
    .output(UpdateGatewayInformationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
