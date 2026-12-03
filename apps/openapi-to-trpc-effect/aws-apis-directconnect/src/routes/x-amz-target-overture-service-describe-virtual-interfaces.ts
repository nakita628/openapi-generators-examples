import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeVirtualInterfacesRequestSchema, VirtualInterfacesSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeVirtualInterfacesRouter = t.router({
  postXAmzTargetOvertureServiceDescribeVirtualInterfaces: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeVirtualInterfacesRequestSchema))
    .output(Schema.toStandardSchemaV1(VirtualInterfacesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
