import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeInterconnectsRequestSchema, InterconnectsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeInterconnectsRouter = t.router({
  postXAmzTargetOvertureServiceDescribeInterconnects: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeInterconnectsRequestSchema))
    .output(Schema.toStandardSchemaV1(InterconnectsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
