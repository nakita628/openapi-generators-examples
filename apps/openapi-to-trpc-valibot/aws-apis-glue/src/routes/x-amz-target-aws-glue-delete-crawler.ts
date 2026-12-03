import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteCrawlerRequestSchema, DeleteCrawlerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteCrawlerRouter = t.router({
  postXAmzTargetAWSGlueDeleteCrawler: t.procedure
    .input(DeleteCrawlerRequestSchema)
    .output(DeleteCrawlerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
