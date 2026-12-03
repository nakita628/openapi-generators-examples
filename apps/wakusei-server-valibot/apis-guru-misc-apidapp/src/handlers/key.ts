import { os } from '@orpc/server'
import * as v from 'valibot'
import { EmptySchema } from '../components'

export const getKey = os
  .route({ method: 'GET', path: '/key', successDescription: '200 response' })
  .input(v.object({ token: v.optional(v.string()) }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKey = os
  .route({ method: 'POST', path: '/key', successDescription: '200 response' })
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKeyKey = os
  .route({ method: 'DELETE', path: '/key/{key}', successDescription: '200 response' })
  .input(v.object({ key: v.string() }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
