import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteVirtualInterfaceRequestSchema,
  DeleteVirtualInterfaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDeleteVirtualInterfaceRouter = t.router({
  postXAmzTargetOvertureServiceDeleteVirtualInterface: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteVirtualInterfaceRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteVirtualInterfaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
