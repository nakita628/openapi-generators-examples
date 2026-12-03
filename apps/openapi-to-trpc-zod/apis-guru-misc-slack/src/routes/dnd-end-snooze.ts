import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const dndEndSnoozeRouter = t.router({
  postDndEndSnooze: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
