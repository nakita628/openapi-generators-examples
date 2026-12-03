import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAnswerRequestSchema, CreateAnswerResponseSchema } from '../components'

const t = initTRPC.create()

export const answersRouter = t.router({
  postAnswers: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAnswerRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAnswerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
