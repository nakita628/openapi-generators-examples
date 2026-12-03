import { os } from '@orpc/server'
import { type } from 'arktype'
import { CardResumeSchema } from '../components'

export const getTypes = os
  .route({
    method: 'GET',
    path: '/types',
    tags: ['filters'],
    successDescription: 'List all possible cards types',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTypesType = os
  .route({
    method: 'GET',
    path: '/types/{type}',
    tags: ['filters'],
    successDescription: 'Get the cards containing the specified type',
  })
  .input(type({ type: type('string') }))
  .output(type(CardResumeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
