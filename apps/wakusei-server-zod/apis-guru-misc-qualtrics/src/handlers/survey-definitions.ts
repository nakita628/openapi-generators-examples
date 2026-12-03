import { os } from '@orpc/server'
import * as z from 'zod'
import { SurveyResponseSchema } from '../components'

export const getSurveyDefinitionsSurveyId = os
  .route({
    method: 'GET',
    path: '/survey-definitions/{SurveyId}',
    summary: 'Get survey',
    description: 'Gets a single Qualtrics survey speficied by its ID',
    successDescription: 'Survey data',
  })
  .input(z.object({ SurveyId: z.string() }))
  .output(SurveyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
