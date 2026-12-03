import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetPublicStatus = os
  .route({
    method: 'GET',
    path: '/getPublicStatus',
    tags: ['pad'],
    summary: 'return true of false',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'publicStatus?': 'boolean' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetPublicStatus = os
  .route({
    method: 'POST',
    path: '/getPublicStatus',
    tags: ['pad'],
    summary: 'return true of false',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'publicStatus?': 'boolean' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
