import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateCrawlerRequestSchema, UpdateCrawlerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateCrawlerRouter = t.router({
  postXAmzTargetAWSGlueUpdateCrawler: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateCrawlerRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateCrawlerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
