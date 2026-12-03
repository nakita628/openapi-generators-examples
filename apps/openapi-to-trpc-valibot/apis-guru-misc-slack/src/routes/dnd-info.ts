import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const dndInfoRouter = t.router({
  getDndInfo: t.procedure
    .input(v.partial(v.object({ token: v.string(), user: v.string() })))
    .output(
      v.pipe(
        v.strictObject({
          dnd_enabled: v.boolean(),
          next_dnd_end_ts: v.pipe(v.number(), v.integer()),
          next_dnd_start_ts: v.pipe(v.number(), v.integer()),
          ok: DefsOkTrueSchema,
          snooze_enabled: v.optional(v.boolean()),
          snooze_endtime: v.optional(v.pipe(v.number(), v.integer())),
          snooze_remaining: v.optional(v.pipe(v.number(), v.integer())),
        }),
        v.description('Schema for successful response from dnd.info method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
