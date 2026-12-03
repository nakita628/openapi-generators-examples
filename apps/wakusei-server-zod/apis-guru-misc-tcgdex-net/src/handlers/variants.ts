import { os } from '@orpc/server'
import * as z from 'zod'
import { CardResumeSchema } from '../components'

export const getVariants = os
  .route({
    method: 'GET',
    path: '/variants',
    tags: ['filters'],
    successDescription: 'Get the different variants available',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVariantsVariant = os
  .route({
    method: 'GET',
    path: '/variants/{variant}',
    tags: ['filters'],
    successDescription: 'Get the cards available in the specified variant',
  })
  .input(z.object({ variant: z.string() }))
  .output(z.array(CardResumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
