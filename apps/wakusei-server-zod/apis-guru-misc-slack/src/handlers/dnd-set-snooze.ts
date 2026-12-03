import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postDndSetSnooze = os
  .route({
    method: 'POST',
    path: '/dnd.setSnooze',
    tags: ['dnd'],
    description: 'Turns on Do Not Disturb mode for the current user, or changes its duration.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({
        ok: DefsOkTrueSchema,
        snooze_enabled: z.boolean(),
        snooze_endtime: z.int(),
        snooze_remaining: z.int(),
      })
      .meta({ description: 'Schema for successful response from dnd.setSnooze method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
