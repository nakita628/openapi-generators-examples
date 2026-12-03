import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AllocateTransitVirtualInterfaceRequestSchema,
  AllocateTransitVirtualInterfaceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceAllocateTransitVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceAllocateTransitVirtualInterface: t.procedure
    .input(Schema.toStandardSchemaV1(AllocateTransitVirtualInterfaceRequestSchema))
    .output(Schema.toStandardSchemaV1(AllocateTransitVirtualInterfaceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
