import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postStarsRemove = os
  .route({
    method: 'POST',
    path: '/stars.remove',
    tags: ['stars'],
    description: 'Removes a star from an item.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response from stars.remove method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
