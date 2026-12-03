import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response from pins.add method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
