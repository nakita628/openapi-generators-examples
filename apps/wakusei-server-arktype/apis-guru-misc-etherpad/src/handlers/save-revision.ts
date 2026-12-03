import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSaveRevision = os
  .route({ method: 'GET', path: '/saveRevision', successDescription: 'ok (code 0)' })
  .input(type({ 'padID?': type('string'), 'rev?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSaveRevision = os
  .route({ method: 'POST', path: '/saveRevision', successDescription: 'ok (code 0)' })
  .input(type({ 'padID?': type('string'), 'rev?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
