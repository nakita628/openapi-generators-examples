import { os } from '@orpc/server'
import * as z from 'zod'
import { SeldonMessageListSchema, SeldonMessageSchema } from '../components'

export const getAggregate = os
  .route({
    method: 'GET',
    path: '/aggregate',
    tags: ['Internal'],
    successDescription: 'A successful response.',
  })
  .input(z.object({ body: SeldonMessageListSchema }))
  .output(SeldonMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAggregate = os
  .route({
    method: 'POST',
    path: '/aggregate',
    tags: ['Internal'],
    successDescription: 'A successful response.',
  })
  .output(SeldonMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
