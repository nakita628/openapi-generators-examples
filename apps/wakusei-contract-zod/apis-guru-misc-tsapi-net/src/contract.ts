import { oc } from '@orpc/contract'
import * as z from 'zod'
import { InterviewSchema, SurveyDetailSchema, SurveyMetadataSchema } from './components'

export const contract = {
  getSurveys: oc
    .route({
      method: 'GET',
      path: '/Surveys',
      tags: ['Surveys'],
      summary: 'Returns a list of available Surveys',
      successDescription: 'Success',
    })
    .output(z.array(SurveyDetailSchema)),
  getSurveysSurveyIdInterviews: oc
    .route({
      method: 'GET',
      path: '/Surveys/{surveyId}/Interviews',
      tags: ['Surveys'],
      summary: 'Fetches some interview records for a specific survey',
      successDescription: 'Success',
    })
    .input(
      z.object({
        surveyId: z.uuid(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(InterviewSchema)),
  getSurveysSurveyIdMetadata: oc
    .route({
      method: 'GET',
      path: '/Surveys/{surveyId}/Metadata',
      tags: ['Surveys'],
      summary: 'Fetches the metadata for a specific survey',
      successDescription: 'Success',
    })
    .input(z.object({ surveyId: z.uuid() }))
    .output(SurveyMetadataSchema),
}
