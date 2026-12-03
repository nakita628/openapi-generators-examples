import { os } from '@orpc/server'
import { type } from 'arktype'
import { SeldonMessageSchema } from '../components'

export const getTransformInput = os
  .route({
    method: 'GET',
    path: '/transform-input',
    tags: ['Internal'],
    successDescription: 'A successful response.',
  })
  .input(type({ json: SeldonMessageSchema }))
  .output(SeldonMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransformInput = os
  .route({
    method: 'POST',
    path: '/transform-input',
    tags: ['Internal'],
    successDescription: 'A successful response.',
  })
  .output(SeldonMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
