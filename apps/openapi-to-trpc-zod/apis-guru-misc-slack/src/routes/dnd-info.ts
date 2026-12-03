import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const dndInfoRouter = t.router({
  getDndInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
