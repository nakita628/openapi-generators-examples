import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postReactionsRemove = os
  .route({
    method: 'POST',
    path: '/reactions.remove',
    tags: ['reactions'],
    description: 'Removes a reaction from an item.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from reactions.remove method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
