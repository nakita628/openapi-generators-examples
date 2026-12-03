import { os } from '@orpc/server'
import { type } from 'arktype'

export const getListAllPads = os
  .route({
    method: 'GET',
    path: '/listAllPads',
    tags: ['pad'],
    summary: 'list all the pads',
    successDescription: 'ok (code 0)',
  })
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'padIDs?': 'string[]' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListAllPads = os
  .route({
    method: 'POST',
    path: '/listAllPads',
    tags: ['pad'],
    summary: 'list all the pads',
    successDescription: 'ok (code 0)',
  })
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'padIDs?': 'string[]' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
