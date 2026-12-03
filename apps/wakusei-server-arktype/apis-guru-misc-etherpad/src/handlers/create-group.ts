import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCreateGroup = os
  .route({
    method: 'GET',
    path: '/createGroup',
    tags: ['group'],
    summary: 'creates a new group',
    successDescription: 'ok (code 0)',
  })
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'groupID?': 'string' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreateGroup = os
  .route({
    method: 'POST',
    path: '/createGroup',
    tags: ['group'],
    summary: 'creates a new group',
    successDescription: 'ok (code 0)',
  })
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'groupID?': 'string' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
