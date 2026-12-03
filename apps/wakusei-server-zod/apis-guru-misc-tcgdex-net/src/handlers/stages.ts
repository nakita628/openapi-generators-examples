import { os } from '@orpc/server'
import * as z from 'zod'
import { CardResumeSchema } from '../components'

export const getStages = os
  .route({
    method: 'GET',
    path: '/stages',
    tags: ['filters'],
    successDescription: 'Get all the possible stages a Pokémon card can have',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesStage = os
  .route({
    method: 'GET',
    path: '/stages/{stage}',
    tags: ['filters'],
    successDescription: 'Get all the cards having the specified stage',
  })
  .input(z.object({ stage: z.string() }))
  .output(z.array(CardResumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
