import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopTrainingDocumentClassifierRequestSchema,
  StopTrainingDocumentClassifierResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StopTrainingDocumentClassifierRouter = t.router({
  postXAmzTargetComprehend20171127StopTrainingDocumentClassifier: t.procedure
    .input(Schema.toStandardSchemaV1(StopTrainingDocumentClassifierRequestSchema))
    .output(Schema.toStandardSchemaV1(StopTrainingDocumentClassifierResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
