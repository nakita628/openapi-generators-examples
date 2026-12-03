import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TranslateTextRequestSchema, TranslateTextResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701TranslateTextRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701TranslateText: t.procedure
    .input(Schema.toStandardSchemaV1(TranslateTextRequestSchema))
    .output(Schema.toStandardSchemaV1(TranslateTextResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
