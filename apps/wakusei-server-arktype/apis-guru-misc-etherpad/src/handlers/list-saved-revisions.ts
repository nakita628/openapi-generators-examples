import { os } from '@orpc/server'
import { type } from 'arktype'

export const getListSavedRevisions = os
  .route({ method: 'GET', path: '/listSavedRevisions', successDescription: 'ok (code 0)' })
  .input(type({ 'padID?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListSavedRevisions = os
  .route({ method: 'POST', path: '/listSavedRevisions', successDescription: 'ok (code 0)' })
  .input(type({ 'padID?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
