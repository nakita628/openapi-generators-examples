import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      scope: type('string'),
      type: type('string'),
      'attach_answers_for_project?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
    type({
      scope: type('string'),
      type: type('string'),
      'answers?': type(SurveyAnswerSchema).array(),
    }),
  )
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
