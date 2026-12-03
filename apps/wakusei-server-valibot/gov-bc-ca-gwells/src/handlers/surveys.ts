import { os } from '@orpc/server'
import * as v from 'valibot'
import { SurveySchema } from '../components'

export const getSurveys = os
  .route({
    method: 'GET',
    path: '/surveys/',
    tags: ['surveys'],
    description: 'returns a list of active surveys',
  })
  .output(v.array(SurveySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
