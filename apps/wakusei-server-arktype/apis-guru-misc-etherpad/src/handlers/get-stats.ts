import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetStats = os
  .route({ method: 'GET', path: '/getStats', successDescription: 'ok (code 0)' })
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetStats = os
  .route({ method: 'POST', path: '/getStats', successDescription: 'ok (code 0)' })
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
