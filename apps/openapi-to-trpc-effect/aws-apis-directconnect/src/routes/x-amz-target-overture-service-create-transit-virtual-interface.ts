import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateTransitVirtualInterfaceRequestSchema,
  CreateTransitVirtualInterfaceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceCreateTransitVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceCreateTransitVirtualInterface: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTransitVirtualInterfaceRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateTransitVirtualInterfaceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
