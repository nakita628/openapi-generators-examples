import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetCrawlersRequestSchema, BatchGetCrawlersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchGetCrawlersRouter = t.router({
  postXAmzTargetAWSGlueBatchGetCrawlers: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetCrawlersRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchGetCrawlersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
