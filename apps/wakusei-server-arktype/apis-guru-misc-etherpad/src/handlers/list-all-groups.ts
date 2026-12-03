import { os } from '@orpc/server'
import { type } from 'arktype'

export const getListAllGroups = os
  .route({
    method: 'GET',
    path: '/listAllGroups',
    tags: ['group'],
    successDescription: 'ok (code 0)',
  })
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'groupIDs?': 'string[]' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListAllGroups = os
  .route({
    method: 'POST',
    path: '/listAllGroups',
    tags: ['group'],
    successDescription: 'ok (code 0)',
  })
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'groupIDs?': 'string[]' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
