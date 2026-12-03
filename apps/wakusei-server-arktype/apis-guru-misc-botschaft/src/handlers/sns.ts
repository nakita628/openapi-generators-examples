import { os } from '@orpc/server'
import { type } from 'arktype'
import { SnsMessageRequestSchema } from '../components'

export const getSns = os
  .route({
    method: 'GET',
    path: '/sns',
    tags: ['sns'],
    summary: 'Sns Get',
    successDescription: 'Successful Response',
  })
  .input(type({ 'message?': type('string'), 'base64_message?': type('string') }))
  .output(type('unknown'))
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
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
