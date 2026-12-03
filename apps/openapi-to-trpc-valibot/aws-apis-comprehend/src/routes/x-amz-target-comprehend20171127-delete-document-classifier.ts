import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteDocumentClassifierRequestSchema,
  DeleteDocumentClassifierResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DeleteDocumentClassifierRouter = t.router({
  postXAmzTargetComprehend20171127DeleteDocumentClassifier: t.procedure
    .input(DeleteDocumentClassifierRequestSchema)
    .output(DeleteDocumentClassifierResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
