import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeFindingsRequestSchema, DescribeFindingsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDescribeFindingsRouter = t.router({
  postXAmzTargetInspectorServiceDescribeFindings: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeFindingsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeFindingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
