import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetLastEdited = os
  .route({
    method: 'GET',
    path: '/getLastEdited',
    tags: ['pad'],
    summary: 'returns the timestamp of the last revision of the pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'lastEdited?': 'number.integer' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetLastEdited = os
  .route({
    method: 'POST',
    path: '/getLastEdited',
    tags: ['pad'],
    summary: 'returns the timestamp of the last revision of the pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'lastEdited?': 'number.integer' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
