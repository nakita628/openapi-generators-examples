import { os } from '@orpc/server'
import { type } from 'arktype'
import { CardResumeSchema } from '../components'

export const getSuffixes = os
  .route({
    method: 'GET',
    path: '/suffixes',
    tags: ['filters'],
    successDescription: 'Get all the cards having the specified suffix',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuffixesSuffix = os
  .route({
    method: 'GET',
    path: '/suffixes/{suffix}',
    tags: ['filters'],
    successDescription: 'Get all the cards having the specified stage suffix',
  })
  .input(type({ suffix: type('string') }))
  .output(type(CardResumeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
