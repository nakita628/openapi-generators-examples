import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateCrawlerRequestSchema, CreateCrawlerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateCrawlerRouter = t.router({
  postXAmzTargetAWSGlueCreateCrawler: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCrawlerRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCrawlerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
