import { os } from '@orpc/server'
import * as v from 'valibot'
import { CardResumeSchema } from '../components'

export const getVariants = os
  .route({
    method: 'GET',
    path: '/variants',
    tags: ['filters'],
    successDescription: 'Get the different variants available',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVariantsVariant = os
  .route({
    method: 'GET',
    path: '/variants/{variant}',
    tags: ['filters'],
    successDescription: 'Get the cards available in the specified variant',
  })
  .input(v.object({ variant: v.string() }))
  .output(v.array(CardResumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
