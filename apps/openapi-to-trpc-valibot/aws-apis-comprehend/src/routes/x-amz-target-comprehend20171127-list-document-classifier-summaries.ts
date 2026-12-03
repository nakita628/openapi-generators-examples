import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListDocumentClassifierSummariesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListDocumentClassifierSummariesRouter = t.router({
  postXAmzTargetComprehend20171127ListDocumentClassifierSummaries: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListDocumentClassifierSummariesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
