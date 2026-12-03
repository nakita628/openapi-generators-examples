import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateEntityRecognizerRequestSchema,
  CreateEntityRecognizerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127CreateEntityRecognizerRouter = t.router({
  postXAmzTargetComprehend20171127CreateEntityRecognizer: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEntityRecognizerRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateEntityRecognizerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
