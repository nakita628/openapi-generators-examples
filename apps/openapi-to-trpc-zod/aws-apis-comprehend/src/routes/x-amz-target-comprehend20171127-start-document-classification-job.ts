import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartDocumentClassificationJobRequestSchema,
  StartDocumentClassificationJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StartDocumentClassificationJobRouter = t.router({
  postXAmzTargetComprehend20171127StartDocumentClassificationJob: t.procedure
    .input(StartDocumentClassificationJobRequestSchema)
    .output(StartDocumentClassificationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
