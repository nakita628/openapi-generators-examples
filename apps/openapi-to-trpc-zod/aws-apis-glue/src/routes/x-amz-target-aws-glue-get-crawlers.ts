import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetCrawlersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetCrawlersRouter = t.router({
  postXAmzTargetAWSGlueGetCrawlers: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(GetCrawlersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
