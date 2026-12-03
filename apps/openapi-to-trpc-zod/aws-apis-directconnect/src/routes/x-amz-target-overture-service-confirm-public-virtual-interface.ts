import { initTRPC, TRPCError } from '@trpc/server'
import {
  ConfirmPublicVirtualInterfaceRequestSchema,
  ConfirmPublicVirtualInterfaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceConfirmPublicVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceConfirmPublicVirtualInterface: t.procedure
    .input(ConfirmPublicVirtualInterfaceRequestSchema)
    .output(ConfirmPublicVirtualInterfaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
