import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postReactionsAdd = os
  .route({
    method: 'POST',
    path: '/reactions.add',
    tags: ['reactions'],
    description: 'Adds a reaction to an item.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from reactions.add method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
