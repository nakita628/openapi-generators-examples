import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateVirtualInterfaceRequestSchema, VirtualInterfaceSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceAssociateVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceAssociateVirtualInterface: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateVirtualInterfaceRequestSchema))
    .output(Schema.toStandardSchemaV1(VirtualInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
