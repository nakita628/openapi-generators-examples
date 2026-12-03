import { os } from '@orpc/server'
import { type } from 'arktype'
import { EmptySchema } from '../components'

export const getKey = os
  .route({ method: 'GET', path: '/key', successDescription: '200 response' })
  .input(type({ 'token?': type('string') }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKey = os
  .route({ method: 'POST', path: '/key', successDescription: '200 response' })
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKeyKey = os
  .route({ method: 'DELETE', path: '/key/{key}', successDescription: '200 response' })
  .input(type({ key: type('string') }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
