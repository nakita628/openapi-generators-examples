import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDeleteGroup = os
  .route({
    method: 'GET',
    path: '/deleteGroup',
    tags: ['group'],
    summary: 'deletes a group',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'groupID?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeleteGroup = os
  .route({
    method: 'POST',
    path: '/deleteGroup',
    tags: ['group'],
    summary: 'deletes a group',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'groupID?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
