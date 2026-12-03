import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OperationStatusSchema, SurveyAnswerSchema, SurveyQuestionsSchema } from '../components'

const t = initTRPC.create()

export const surveysRouter = t.router({
  getSurveysScopeType: t.procedure
    .input(
      z.object({
        scope: z.string(),
        type: z.string(),
        attach_answers_for_project: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(SurveyQuestionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSurveysScopeType: t.procedure
    .input(
      z.object({
        scope: z.string(),
        type: z.string(),
        answers: z.array(SurveyAnswerSchema).exactOptional(),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
