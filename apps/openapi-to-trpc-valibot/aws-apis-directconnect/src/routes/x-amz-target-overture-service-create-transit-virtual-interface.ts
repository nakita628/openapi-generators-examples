import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateTransitVirtualInterfaceRequestSchema,
  CreateTransitVirtualInterfaceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceCreateTransitVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceCreateTransitVirtualInterface: t.procedure
    .input(CreateTransitVirtualInterfaceRequestSchema)
    .output(CreateTransitVirtualInterfaceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
