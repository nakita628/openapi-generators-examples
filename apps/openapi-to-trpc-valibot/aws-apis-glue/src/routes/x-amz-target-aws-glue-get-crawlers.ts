import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetCrawlersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetCrawlersRouter = t.router({
  postXAmzTargetAWSGlueGetCrawlers: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(GetCrawlersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
