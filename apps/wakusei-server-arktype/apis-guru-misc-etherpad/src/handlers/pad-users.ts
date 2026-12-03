import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPadUsers = os
  .route({
    method: 'GET',
    path: '/padUsers',
    tags: ['pad'],
    summary: 'returns the list of users that are currently editing this pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({
        'padUsers?': type(
          type({
            'colorId?': 'string',
            'id?': 'string',
            'name?': 'string',
            'timestamp?': 'number.integer',
          }),
        ).array(),
      }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPadUsers = os
  .route({
    method: 'POST',
    path: '/padUsers',
    tags: ['pad'],
    summary: 'returns the list of users that are currently editing this pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({
        'padUsers?': type(
          type({
            'colorId?': 'string',
            'id?': 'string',
            'name?': 'string',
            'timestamp?': 'number.integer',
          }),
        ).array(),
      }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
