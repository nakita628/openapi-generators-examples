import { os } from '@orpc/server'
import * as v from 'valibot'
import { SeldonMessageSchema } from '../components'

export const getPredict = os
  .route({
    method: 'GET',
    path: '/predict',
    tags: ['Internal'],
    successDescription: 'A successful response.',
  })
  .input(v.object({ json: SeldonMessageSchema }))
  .output(SeldonMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPredict = os
  .route({
    method: 'POST',
    path: '/predict',
    tags: ['Internal'],
    successDescription: 'A successful response.',
  })
  .output(SeldonMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
