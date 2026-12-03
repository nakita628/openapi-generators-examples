import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCreateDiffHTML = os
  .route({
    method: 'GET',
    path: '/createDiffHTML',
    tags: ['pad'],
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string'), 'startRev?': type('string'), 'endRev?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreateDiffHTML = os
  .route({
    method: 'POST',
    path: '/createDiffHTML',
    tags: ['pad'],
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string'), 'startRev?': type('string'), 'endRev?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
