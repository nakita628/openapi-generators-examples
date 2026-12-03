import { initTRPC, TRPCError } from '@trpc/server'
import {
  ConfirmPrivateVirtualInterfaceRequestSchema,
  ConfirmPrivateVirtualInterfaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceConfirmPrivateVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceConfirmPrivateVirtualInterface: t.procedure
    .input(ConfirmPrivateVirtualInterfaceRequestSchema)
    .output(ConfirmPrivateVirtualInterfaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
