import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAnswerRequestSchema, CreateAnswerResponseSchema } from '../components'

const t = initTRPC.create()

export const answersRouter = t.router({
  postAnswers: t.procedure
    .input(CreateAnswerRequestSchema)
    .output(CreateAnswerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
