import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from reactions.remove method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
