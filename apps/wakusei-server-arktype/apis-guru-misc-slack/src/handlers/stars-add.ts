import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postStarsAdd = os
  .route({
    method: 'POST',
    path: '/stars.add',
    tags: ['stars'],
    description: 'Adds a star to an item.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from stars.add method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
