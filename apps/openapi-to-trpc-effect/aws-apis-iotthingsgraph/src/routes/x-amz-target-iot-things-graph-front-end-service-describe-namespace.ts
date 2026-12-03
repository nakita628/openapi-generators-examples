import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeNamespaceRequestSchema, DescribeNamespaceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceDescribeNamespaceRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceDescribeNamespace: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeNamespaceRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeNamespaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
