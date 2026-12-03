import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postPinsAdd = os
  .route({
    method: 'POST',
    path: '/pins.add',
    tags: ['pins'],
    description: 'Pins an item to a channel.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from pins.add method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
