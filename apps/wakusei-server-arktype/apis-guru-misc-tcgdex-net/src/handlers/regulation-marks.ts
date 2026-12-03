import { os } from '@orpc/server'
import { type } from 'arktype'
import { CardResumeSchema } from '../components'

export const getRegulationMarks = os
  .route({
    method: 'GET',
    path: '/regulation-marks',
    tags: ['filters'],
    successDescription: 'List the current regulation marks',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegulationMarksRegulationMark = os
  .route({
    method: 'GET',
    path: '/regulation-marks/{regulation-mark}',
    tags: ['filters'],
    successDescription: 'Get every cards respecting the specified regulation-mark',
  })
  .input(type({ 'regulation-mark': type('string') }))
  .output(type(CardResumeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
