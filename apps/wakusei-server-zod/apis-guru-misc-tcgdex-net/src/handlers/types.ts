import { os } from '@orpc/server'
import * as z from 'zod'
import { CardResumeSchema } from '../components'

export const getTypes = os
  .route({
    method: 'GET',
    path: '/types',
    tags: ['filters'],
    successDescription: 'List all possible cards types',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTypesType = os
  .route({
    method: 'GET',
    path: '/types/{type}',
    tags: ['filters'],
    successDescription: 'Get the cards containing the specified type',
  })
  .input(z.object({ type: z.string() }))
  .output(z.array(CardResumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
