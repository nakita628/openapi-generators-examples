import { os } from '@orpc/server'
import * as z from 'zod'
import { SurveySchema } from '../components'

export const getSurveys = os
  .route({
    method: 'GET',
    path: '/surveys/',
    tags: ['surveys'],
    description: 'returns a list of active surveys',
  })
  .output(z.array(SurveySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
