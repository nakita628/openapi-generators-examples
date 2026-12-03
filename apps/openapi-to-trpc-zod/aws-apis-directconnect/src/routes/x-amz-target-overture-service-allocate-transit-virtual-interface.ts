import { initTRPC, TRPCError } from '@trpc/server'
import {
  AllocateTransitVirtualInterfaceRequestSchema,
  AllocateTransitVirtualInterfaceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceAllocateTransitVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceAllocateTransitVirtualInterface: t.procedure
    .input(AllocateTransitVirtualInterfaceRequestSchema)
    .output(AllocateTransitVirtualInterfaceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
