import { os } from '@orpc/server'
import * as v from 'valibot'
import { InterviewSchema, SurveyDetailSchema, SurveyMetadataSchema } from '../components'

export const getSurveys = os
  .route({
    method: 'GET',
    path: '/Surveys',
    tags: ['Surveys'],
    summary: 'Returns a list of available Surveys',
    successDescription: 'Success',
  })
  .output(v.array(SurveyDetailSchema))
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
    v.object({
      surveyId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      maxLength: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(InterviewSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSurveysSurveyIdMetadata = os
  .route({
    method: 'GET',
    path: '/Surveys/{surveyId}/Metadata',
    tags: ['Surveys'],
    summary: 'Fetches the metadata for a specific survey',
    successDescription: 'Success',
  })
  .input(
    v.object({
      surveyId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(SurveyMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
