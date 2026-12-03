import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteLanguageModelRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeDeleteLanguageModelRouter = t.router({
  postXAmzTargetTranscribeDeleteLanguageModel: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLanguageModelRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
