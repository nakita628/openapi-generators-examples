import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAppendText = os
  .route({ method: 'GET', path: '/appendText', successDescription: 'ok (code 0)' })
  .input(type({ 'padID?': type('string'), 'text?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppendText = os
  .route({ method: 'POST', path: '/appendText', successDescription: 'ok (code 0)' })
  .input(type({ 'padID?': type('string'), 'text?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
