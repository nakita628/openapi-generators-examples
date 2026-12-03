import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postPinsRemove = os
  .route({
    method: 'POST',
    path: '/pins.remove',
    tags: ['pins'],
    description: 'Un-pins an item from a channel.',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from pins.remove method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
