import { os } from '@orpc/server'
import * as v from 'valibot'
import { CardResumeSchema } from '../components'

export const getSuffixes = os
  .route({
    method: 'GET',
    path: '/suffixes',
    tags: ['filters'],
    successDescription: 'Get all the cards having the specified suffix',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuffixesSuffix = os
  .route({
    method: 'GET',
    path: '/suffixes/{suffix}',
    tags: ['filters'],
    successDescription: 'Get all the cards having the specified stage suffix',
  })
  .input(v.object({ suffix: v.string() }))
  .output(v.array(CardResumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
