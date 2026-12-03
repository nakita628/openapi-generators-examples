import { os } from '@orpc/server'
import * as v from 'valibot'
import { SeldonMessageSchema } from '../components'

export const getRoute = os
  .route({
    method: 'GET',
    path: '/route',
    tags: ['Internal'],
    successDescription: 'A successful response.',
  })
  .input(v.object({ json: SeldonMessageSchema }))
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
