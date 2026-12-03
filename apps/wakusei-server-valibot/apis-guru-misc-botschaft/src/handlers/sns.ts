import { os } from '@orpc/server'
import * as v from 'valibot'
import { SnsMessageRequestSchema } from '../components'

export const getSns = os
  .route({
    method: 'GET',
    path: '/sns',
    tags: ['sns'],
    summary: 'Sns Get',
    successDescription: 'Successful Response',
  })
  .input(v.object({ message: v.optional(v.string()), base64_message: v.optional(v.string()) }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSns = os
  .route({
    method: 'POST',
    path: '/sns',
    tags: ['sns'],
    summary: 'Sns Post',
    successDescription: 'Successful Response',
  })
  .input(SnsMessageRequestSchema)
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
