import { os } from '@orpc/server'
import { type } from 'arktype'
import { CardResumeSchema } from '../components'

export const getTrainerTypes = os
  .route({
    method: 'GET',
    path: '/trainer-types',
    tags: ['filters'],
    successDescription: 'Get the different trainer-types',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrainerTypesTrainerType = os
  .route({
    method: 'GET',
    path: '/trainer-types/{trainer-type}',
    tags: ['filters'],
    successDescription: 'Get the cards containing with the specified trainer-type',
  })
  .input(type({ 'trainer-type': type('string') }))
  .output(type(CardResumeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
