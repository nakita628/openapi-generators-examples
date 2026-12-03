import { os } from '@orpc/server'
import * as v from 'valibot'
import { SeldonMessageSchema } from '../components'

export const getTransformOutput = os
  .route({
    method: 'GET',
    path: '/transform-output',
    tags: ['Internal'],
    successDescription: 'A successful response.',
  })
  .input(v.object({ json: SeldonMessageSchema }))
  .output(SeldonMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransformOutput = os
  .route({
    method: 'POST',
    path: '/transform-output',
    tags: ['Internal'],
    successDescription: 'A successful response.',
  })
  .output(SeldonMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
