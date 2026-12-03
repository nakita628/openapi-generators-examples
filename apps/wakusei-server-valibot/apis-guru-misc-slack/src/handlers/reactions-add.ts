import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from reactions.add method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
