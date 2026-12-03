import { os } from '@orpc/server'
import { type } from 'arktype'
import { SeldonMessageSchema } from '../components'

export const getRoute = os
  .route({
    method: 'GET',
    path: '/route',
    tags: ['Internal'],
    successDescription: 'A successful response.',
  })
  .input(type({ json: SeldonMessageSchema }))
  .output(SeldonMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoute = os
  .route({
    method: 'POST',
    path: '/route',
    tags: ['Internal'],
    successDescription: 'A successful response.',
  })
  .output(SeldonMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
