import { initTRPC, TRPCError } from '@trpc/server'
import {
  ConfirmTransitVirtualInterfaceRequestSchema,
  ConfirmTransitVirtualInterfaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceConfirmTransitVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceConfirmTransitVirtualInterface: t.procedure
    .input(ConfirmTransitVirtualInterfaceRequestSchema)
    .output(ConfirmTransitVirtualInterfaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
