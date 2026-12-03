import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const dndEndSnoozeRouter = t.router({
  postDndEndSnooze: t.procedure
    .output(
      v.pipe(
        v.strictObject({
          dnd_enabled: v.boolean(),
          next_dnd_end_ts: v.pipe(v.number(), v.integer()),
          next_dnd_start_ts: v.pipe(v.number(), v.integer()),
          ok: DefsOkTrueSchema,
          snooze_enabled: v.boolean(),
        }),
        v.description('Schema for successful response from dnd.endSnooze method'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
