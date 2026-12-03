import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetPadID = os
  .route({ method: 'GET', path: '/getPadID', successDescription: 'ok (code 0)' })
  .input(type({ 'roID?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetPadID = os
  .route({ method: 'POST', path: '/getPadID', successDescription: 'ok (code 0)' })
  .input(type({ 'roID?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
