import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteEntityRecognizerRequestSchema,
  DeleteEntityRecognizerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DeleteEntityRecognizerRouter = t.router({
  postXAmzTargetComprehend20171127DeleteEntityRecognizer: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEntityRecognizerRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteEntityRecognizerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
