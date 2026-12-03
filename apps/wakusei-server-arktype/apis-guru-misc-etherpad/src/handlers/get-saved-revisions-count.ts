import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetSavedRevisionsCount = os
  .route({ method: 'GET', path: '/getSavedRevisionsCount', successDescription: 'ok (code 0)' })
  .input(type({ 'padID?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetSavedRevisionsCount = os
  .route({ method: 'POST', path: '/getSavedRevisionsCount', successDescription: 'ok (code 0)' })
  .input(type({ 'padID?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
