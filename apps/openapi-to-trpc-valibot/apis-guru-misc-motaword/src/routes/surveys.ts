import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OperationStatusSchema, SurveyAnswerSchema, SurveyQuestionsSchema } from '../components'

const t = initTRPC.create()

export const surveysRouter = t.router({
  getSurveysScopeType: t.procedure
    .input(
      v.object({
        scope: v.string(),
        type: v.string(),
        attach_answers_for_project: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(SurveyQuestionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSurveysScopeType: t.procedure
    .input(
      v.object({
        scope: v.string(),
        type: v.string(),
        answers: v.optional(v.array(SurveyAnswerSchema)),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
