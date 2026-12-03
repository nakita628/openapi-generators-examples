import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getDndInfo = os
  .route({
    method: 'GET',
    path: '/dnd.info',
    tags: ['dnd'],
    description: "Retrieves a user's current Do Not Disturb status.",
    successDescription: 'Typical success response',
  })
  .input(z.object({ token: z.string().exactOptional(), user: z.string().exactOptional() }))
  .output(
    z
      .strictObject({
        dnd_enabled: z.boolean(),
        next_dnd_end_ts: z.int(),
        next_dnd_start_ts: z.int(),
        ok: DefsOkTrueSchema,
        snooze_enabled: z.boolean().exactOptional(),
        snooze_endtime: z.int().exactOptional(),
        snooze_remaining: z.int().exactOptional(),
      })
      .meta({ description: 'Schema for successful response from dnd.info method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
