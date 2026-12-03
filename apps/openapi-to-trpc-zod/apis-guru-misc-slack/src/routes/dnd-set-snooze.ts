import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const dndSetSnoozeRouter = t.router({
  postDndSetSnooze: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
