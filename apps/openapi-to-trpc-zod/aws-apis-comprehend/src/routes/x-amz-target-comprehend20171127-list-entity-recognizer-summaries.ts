import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListEntityRecognizerSummariesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListEntityRecognizerSummariesRouter = t.router({
  postXAmzTargetComprehend20171127ListEntityRecognizerSummaries: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListEntityRecognizerSummariesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
