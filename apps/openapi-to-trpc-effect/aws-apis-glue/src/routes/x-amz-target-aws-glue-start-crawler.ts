import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartCrawlerRequestSchema, StartCrawlerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartCrawlerRouter = t.router({
  postXAmzTargetAWSGlueStartCrawler: t.procedure
    .input(Schema.toStandardSchemaV1(StartCrawlerRequestSchema))
    .output(Schema.toStandardSchemaV1(StartCrawlerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
