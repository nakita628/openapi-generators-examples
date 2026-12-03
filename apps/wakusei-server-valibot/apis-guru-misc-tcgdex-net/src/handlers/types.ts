import { os } from '@orpc/server'
import * as v from 'valibot'
import { CardResumeSchema } from '../components'

export const getTypes = os
  .route({
    method: 'GET',
    path: '/types',
    tags: ['filters'],
    successDescription: 'List all possible cards types',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTypesType = os
  .route({
    method: 'GET',
    path: '/types/{type}',
    tags: ['filters'],
    successDescription: 'Get the cards containing the specified type',
  })
  .input(v.object({ type: v.string() }))
  .output(v.array(CardResumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
