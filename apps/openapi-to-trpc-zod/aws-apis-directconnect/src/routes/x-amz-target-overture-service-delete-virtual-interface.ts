import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteVirtualInterfaceRequestSchema,
  DeleteVirtualInterfaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDeleteVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceDeleteVirtualInterface: t.procedure
    .input(DeleteVirtualInterfaceRequestSchema)
    .output(DeleteVirtualInterfaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
