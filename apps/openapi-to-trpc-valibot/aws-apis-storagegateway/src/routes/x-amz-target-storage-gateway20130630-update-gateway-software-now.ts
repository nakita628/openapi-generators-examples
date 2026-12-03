import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateGatewaySoftwareNowInputSchema,
  UpdateGatewaySoftwareNowOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateGatewaySoftwareNowRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateGatewaySoftwareNow: t.procedure
    .input(UpdateGatewaySoftwareNowInputSchema)
    .output(UpdateGatewaySoftwareNowOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
