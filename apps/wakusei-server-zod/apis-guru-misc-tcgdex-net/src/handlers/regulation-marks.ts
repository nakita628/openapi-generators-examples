import { os } from '@orpc/server'
import * as z from 'zod'
import { CardResumeSchema } from '../components'

export const getRegulationMarks = os
  .route({
    method: 'GET',
    path: '/regulation-marks',
    tags: ['filters'],
    successDescription: 'List the current regulation marks',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegulationMarksRegulationMark = os
  .route({
    method: 'GET',
    path: '/regulation-marks/{regulation-mark}',
    tags: ['filters'],
    successDescription: 'Get every cards respecting the specified regulation-mark',
  })
  .input(z.object({ 'regulation-mark': z.string() }))
  .output(z.array(CardResumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
