import { os } from '@orpc/server'
import { type } from 'arktype'

export const getReactionsGet = os
  .route({
    method: 'GET',
    path: '/reactions.get',
    tags: ['reactions'],
    description: 'Gets reactions for an item.',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      token: type('string'),
      'channel?': type('string'),
      'file?': type('string'),
      'file_comment?': type('string'),
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'timestamp?': type('string'),
    }),
  )
  .output(type({}).describe('Schema for successful response from reactions.get method'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
