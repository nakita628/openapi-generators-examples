import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListVirtualInterfaceTestHistoryRequestSchema,
  ListVirtualInterfaceTestHistoryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceListVirtualInterfaceTestHistoryRouter = t.router({
  postXAmzTargetOvertureServiceListVirtualInterfaceTestHistory: t.procedure
    .input(Schema.toStandardSchemaV1(ListVirtualInterfaceTestHistoryRequestSchema))
    .output(Schema.toStandardSchemaV1(ListVirtualInterfaceTestHistoryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
