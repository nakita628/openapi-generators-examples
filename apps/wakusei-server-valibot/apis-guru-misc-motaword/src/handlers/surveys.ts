import { os } from '@orpc/server'
import * as v from 'valibot'
import { OperationStatusSchema, SurveyAnswerSchema, SurveyQuestionsSchema } from '../components'

export const getSurveysScopeType = os
  .route({
    method: 'GET',
    path: '/surveys/{scope}/{type}',
    tags: ['Surveys'],
    summary: 'Get survey questions in given scope and type',
    description: 'Get survey questions in given scope and type',
    successDescription: 'Survey Questions',
  })
  .input(
    v.object({
      scope: v.string(),
      type: v.string(),
      attach_answers_for_project: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(SurveyQuestionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSurveysScopeType = os
  .route({
    method: 'POST',
    path: '/surveys/{scope}/{type}',
    tags: ['Surveys'],
    summary: 'Post survey answers for scope and type',
    description: 'Post survey answers for scope and type',
    successDescription: 'Survey Answers',
  })
  .input(
    v.object({
      scope: v.string(),
      type: v.string(),
      answers: v.optional(v.array(SurveyAnswerSchema)),
    }),
  )
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
