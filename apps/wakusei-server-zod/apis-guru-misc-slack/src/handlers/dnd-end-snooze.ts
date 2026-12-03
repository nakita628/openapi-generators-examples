import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postDndEndSnooze = os
  .route({
    method: 'POST',
    path: '/dnd.endSnooze',
    tags: ['dnd'],
    description: "Ends the current user's snooze mode immediately.",
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({
        dnd_enabled: z.boolean(),
        next_dnd_end_ts: z.int(),
        next_dnd_start_ts: z.int(),
        ok: DefsOkTrueSchema,
        snooze_enabled: z.boolean(),
      })
      .meta({ description: 'Schema for successful response from dnd.endSnooze method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
