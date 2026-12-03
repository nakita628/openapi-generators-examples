import { os } from '@orpc/server'
import { type } from 'arktype'

export const getListPads = os
  .route({
    method: 'GET',
    path: '/listPads',
    tags: ['group'],
    summary: 'returns all pads of this group',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'groupID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'padIDs?': 'string[]' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListPads = os
  .route({
    method: 'POST',
    path: '/listPads',
    tags: ['group'],
    summary: 'returns all pads of this group',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'groupID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'padIDs?': 'string[]' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
