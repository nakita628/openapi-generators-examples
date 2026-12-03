import { initTRPC, TRPCError } from '@trpc/server'
import { StopCrawlerRequestSchema, StopCrawlerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStopCrawlerRouter = t.router({
  postXAmzTargetAWSGlueStopCrawler: t.procedure
    .input(StopCrawlerRequestSchema)
    .output(StopCrawlerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
