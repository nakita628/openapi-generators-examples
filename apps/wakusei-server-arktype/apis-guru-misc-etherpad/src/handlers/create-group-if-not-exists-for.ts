import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCreateGroupIfNotExistsFor = os
  .route({
    method: 'GET',
    path: '/createGroupIfNotExistsFor',
    tags: ['group'],
    summary: 'this functions helps you to map your application group ids to Etherpad group ids',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'groupMapper?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'groupID?': 'string' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreateGroupIfNotExistsFor = os
  .route({
    method: 'POST',
    path: '/createGroupIfNotExistsFor',
    tags: ['group'],
    summary: 'this functions helps you to map your application group ids to Etherpad group ids',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'groupMapper?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'groupID?': 'string' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
