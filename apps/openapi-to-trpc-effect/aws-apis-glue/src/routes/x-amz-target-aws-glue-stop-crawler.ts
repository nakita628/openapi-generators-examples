import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopCrawlerRequestSchema, StopCrawlerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStopCrawlerRouter = t.router({
  postXAmzTargetAWSGlueStopCrawler: t.procedure
    .input(Schema.toStandardSchemaV1(StopCrawlerRequestSchema))
    .output(Schema.toStandardSchemaV1(StopCrawlerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
