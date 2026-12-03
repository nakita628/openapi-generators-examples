import { os } from '@orpc/server'
import { type } from 'arktype'
import { CardResumeSchema } from '../components'

export const getVariants = os
  .route({
    method: 'GET',
    path: '/variants',
    tags: ['filters'],
    successDescription: 'Get the different variants available',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVariantsVariant = os
  .route({
    method: 'GET',
    path: '/variants/{variant}',
    tags: ['filters'],
    successDescription: 'Get the cards available in the specified variant',
  })
  .input(type({ variant: type('string') }))
  .output(type(CardResumeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
