import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListVirtualInterfaceTestHistoryRequestSchema,
  ListVirtualInterfaceTestHistoryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceListVirtualInterfaceTestHistoryRouter = t.router({
  postXAmzTargetOvertureServiceListVirtualInterfaceTestHistory: t.procedure
    .input(ListVirtualInterfaceTestHistoryRequestSchema)
    .output(ListVirtualInterfaceTestHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
