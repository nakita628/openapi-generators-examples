import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AnswerRequestSchema, AnswerResponseSchema } from '../components'

const t = initTRPC.create()

export const answerRouter = t.router({
  postAnswer: t.procedure
    .input(Schema.toStandardSchemaV1(AnswerRequestSchema))
    .output(Schema.toStandardSchemaV1(AnswerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
