import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSetHTML = os
  .route({
    method: 'GET',
    path: '/setHTML',
    tags: ['pad'],
    summary: 'sets the text of a pad with HTML',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string'), 'html?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetHTML = os
  .route({
    method: 'POST',
    path: '/setHTML',
    tags: ['pad'],
    summary: 'sets the text of a pad with HTML',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string'), 'html?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
