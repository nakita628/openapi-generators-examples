import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetAttributePool = os
  .route({ method: 'GET', path: '/getAttributePool', successDescription: 'ok (code 0)' })
  .input(type({ 'padID?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetAttributePool = os
  .route({ method: 'POST', path: '/getAttributePool', successDescription: 'ok (code 0)' })
  .input(type({ 'padID?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
