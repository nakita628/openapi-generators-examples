import { os } from '@orpc/server'
import { type } from 'arktype'
import { InterviewSchema, SurveyDetailSchema, SurveyMetadataSchema } from '../components'

export const getSurveys = os
  .route({
    method: 'GET',
    path: '/Surveys',
    tags: ['Surveys'],
    summary: 'Returns a list of available Surveys',
    successDescription: 'Success',
  })
  .output(type(SurveyDetailSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSurveysSurveyIdInterviews = os
  .route({
    method: 'GET',
    path: '/Surveys/{surveyId}/Interviews',
    tags: ['Surveys'],
    summary: 'Fetches some interview records for a specific survey',
    successDescription: 'Success',
  })
  .input(
    type({
      surveyId: type('string.uuid'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(InterviewSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSurveysSurveyIdMetadata = os
  .route({
    method: 'GET',
    path: '/Surveys/{surveyId}/Metadata',
    tags: ['Surveys'],
    summary: 'Fetches the metadata for a specific survey',
    successDescription: 'Success',
  })
  .input(type({ surveyId: type('string.uuid') }))
  .output(SurveyMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
