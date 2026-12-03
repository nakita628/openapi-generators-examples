import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response from pins.remove method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
