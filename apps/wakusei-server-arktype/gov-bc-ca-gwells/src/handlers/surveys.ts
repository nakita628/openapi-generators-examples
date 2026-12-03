import { os } from '@orpc/server'
import { type } from 'arktype'
import { SurveySchema } from '../components'

export const getSurveys = os
  .route({
    method: 'GET',
    path: '/surveys/',
    tags: ['surveys'],
    description: 'returns a list of active surveys',
  })
  .output(type(SurveySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
