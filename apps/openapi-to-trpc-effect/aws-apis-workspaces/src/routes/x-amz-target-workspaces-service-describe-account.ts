import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAccountRequestSchema, DescribeAccountResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeAccountRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeAccount: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAccountRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAccountResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
