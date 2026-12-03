import { os } from '@orpc/server'
import * as z from 'zod'
import { CardResumeSchema } from '../components'

export const getSuffixes = os
  .route({
    method: 'GET',
    path: '/suffixes',
    tags: ['filters'],
    successDescription: 'Get all the cards having the specified suffix',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuffixesSuffix = os
  .route({
    method: 'GET',
    path: '/suffixes/{suffix}',
    tags: ['filters'],
    successDescription: 'Get all the cards having the specified stage suffix',
  })
  .input(z.object({ suffix: z.string() }))
  .output(z.array(CardResumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
