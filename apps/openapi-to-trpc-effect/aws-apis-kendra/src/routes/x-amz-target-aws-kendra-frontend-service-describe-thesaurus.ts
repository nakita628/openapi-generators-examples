import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeThesaurusRequestSchema, DescribeThesaurusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDescribeThesaurusRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDescribeThesaurus: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeThesaurusRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeThesaurusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
