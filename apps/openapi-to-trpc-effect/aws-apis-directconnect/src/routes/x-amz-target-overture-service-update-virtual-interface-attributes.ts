import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateVirtualInterfaceAttributesRequestSchema,
  VirtualInterfaceSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceUpdateVirtualInterfaceAttributesRouter = t.router({
  postXAmzTargetOvertureServiceUpdateVirtualInterfaceAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateVirtualInterfaceAttributesRequestSchema))
    .output(Schema.toStandardSchemaV1(VirtualInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
