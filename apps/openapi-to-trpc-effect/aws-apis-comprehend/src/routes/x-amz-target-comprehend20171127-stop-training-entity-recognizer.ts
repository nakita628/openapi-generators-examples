import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopTrainingEntityRecognizerRequestSchema,
  StopTrainingEntityRecognizerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StopTrainingEntityRecognizerRouter = t.router({
  postXAmzTargetComprehend20171127StopTrainingEntityRecognizer: t.procedure
    .input(Schema.toStandardSchemaV1(StopTrainingEntityRecognizerRequestSchema))
    .output(Schema.toStandardSchemaV1(StopTrainingEntityRecognizerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
