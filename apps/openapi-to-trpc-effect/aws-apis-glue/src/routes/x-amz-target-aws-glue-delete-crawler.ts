import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteCrawlerRequestSchema, DeleteCrawlerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteCrawlerRouter = t.router({
  postXAmzTargetAWSGlueDeleteCrawler: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCrawlerRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteCrawlerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
