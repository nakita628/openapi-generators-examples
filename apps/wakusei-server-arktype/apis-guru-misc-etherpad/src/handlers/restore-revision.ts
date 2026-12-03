import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRestoreRevision = os
  .route({ method: 'GET', path: '/restoreRevision', successDescription: 'ok (code 0)' })
  .input(type({ 'padID?': type('string'), 'rev?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestoreRevision = os
  .route({ method: 'POST', path: '/restoreRevision', successDescription: 'ok (code 0)' })
  .input(type({ 'padID?': type('string'), 'rev?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
