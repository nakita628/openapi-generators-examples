import { os } from '@orpc/server'
import * as v from 'valibot'
import { CardResumeSchema } from '../components'

export const getStages = os
  .route({
    method: 'GET',
    path: '/stages',
    tags: ['filters'],
    successDescription: 'Get all the possible stages a Pokémon card can have',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesStage = os
  .route({
    method: 'GET',
    path: '/stages/{stage}',
    tags: ['filters'],
    successDescription: 'Get all the cards having the specified stage',
  })
  .input(v.object({ stage: v.string() }))
  .output(v.array(CardResumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
