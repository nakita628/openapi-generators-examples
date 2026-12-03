import { os } from '@orpc/server'
import * as v from 'valibot'
import { CardResumeSchema } from '../components'

export const getRegulationMarks = os
  .route({
    method: 'GET',
    path: '/regulation-marks',
    tags: ['filters'],
    successDescription: 'List the current regulation marks',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegulationMarksRegulationMark = os
  .route({
    method: 'GET',
    path: '/regulation-marks/{regulation-mark}',
    tags: ['filters'],
    successDescription: 'Get every cards respecting the specified regulation-mark',
  })
  .input(v.object({ 'regulation-mark': v.string() }))
  .output(v.array(CardResumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
