import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCrawlerRequestSchema, GetCrawlerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetCrawlerRouter = t.router({
  postXAmzTargetAWSGlueGetCrawler: t.procedure
    .input(Schema.toStandardSchemaV1(GetCrawlerRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCrawlerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
