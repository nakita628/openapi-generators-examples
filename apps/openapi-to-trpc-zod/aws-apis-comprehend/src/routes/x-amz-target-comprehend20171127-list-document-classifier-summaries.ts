import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListDocumentClassifierSummariesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListDocumentClassifierSummariesRouter = t.router({
  postXAmzTargetComprehend20171127ListDocumentClassifierSummaries: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListDocumentClassifierSummariesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
