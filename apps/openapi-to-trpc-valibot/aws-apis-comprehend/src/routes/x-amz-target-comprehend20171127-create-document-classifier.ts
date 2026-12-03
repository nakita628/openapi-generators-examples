import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateDocumentClassifierRequestSchema,
  CreateDocumentClassifierResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127CreateDocumentClassifierRouter = t.router({
  postXAmzTargetComprehend20171127CreateDocumentClassifier: t.procedure
    .input(CreateDocumentClassifierRequestSchema)
    .output(CreateDocumentClassifierResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
