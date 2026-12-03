import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      scope: z.string(),
      type: z.string(),
      attach_answers_for_project: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
    z.object({
      scope: z.string(),
      type: z.string(),
      answers: z.array(SurveyAnswerSchema).exactOptional(),
    }),
  )
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
