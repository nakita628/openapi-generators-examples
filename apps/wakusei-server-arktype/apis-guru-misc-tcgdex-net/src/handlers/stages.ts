import { os } from '@orpc/server'
import { type } from 'arktype'
import { CardResumeSchema } from '../components'

export const getStages = os
  .route({
    method: 'GET',
    path: '/stages',
    tags: ['filters'],
    successDescription: 'Get all the possible stages a Pokémon card can have',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesStage = os
  .route({
    method: 'GET',
    path: '/stages/{stage}',
    tags: ['filters'],
    successDescription: 'Get all the cards having the specified stage',
  })
  .input(type({ stage: type('string') }))
  .output(type(CardResumeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
