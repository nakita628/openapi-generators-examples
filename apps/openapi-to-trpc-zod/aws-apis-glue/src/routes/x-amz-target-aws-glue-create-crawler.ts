import { initTRPC, TRPCError } from '@trpc/server'
import { CreateCrawlerRequestSchema, CreateCrawlerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateCrawlerRouter = t.router({
  postXAmzTargetAWSGlueCreateCrawler: t.procedure
    .input(CreateCrawlerRequestSchema)
    .output(CreateCrawlerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
