import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDeletePad = os
  .route({
    method: 'GET',
    path: '/deletePad',
    tags: ['pad'],
    summary: 'deletes a pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeletePad = os
  .route({
    method: 'POST',
    path: '/deletePad',
    tags: ['pad'],
    summary: 'deletes a pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
