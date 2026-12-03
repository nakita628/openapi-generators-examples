import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListEntityRecognizerSummariesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListEntityRecognizerSummariesRouter = t.router({
  postXAmzTargetComprehend20171127ListEntityRecognizerSummaries: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListEntityRecognizerSummariesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
