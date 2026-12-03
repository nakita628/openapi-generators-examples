import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateDeviceWithNetworkProfileRequestSchema,
  AssociateDeviceWithNetworkProfileResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfileRouter = t.router({
  postXAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfile: t.procedure
    .input(AssociateDeviceWithNetworkProfileRequestSchema)
    .output(AssociateDeviceWithNetworkProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
