import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPadUsersCount = os
  .route({
    method: 'GET',
    path: '/padUsersCount',
    tags: ['pad'],
    summary: 'returns the number of user that are currently editing this pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'padUsersCount?': 'number.integer' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPadUsersCount = os
  .route({
    method: 'POST',
    path: '/padUsersCount',
    tags: ['pad'],
    summary: 'returns the number of user that are currently editing this pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'padUsersCount?': 'number.integer' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
