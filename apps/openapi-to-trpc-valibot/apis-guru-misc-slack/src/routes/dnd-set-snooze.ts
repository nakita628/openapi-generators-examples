import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const dndSetSnoozeRouter = t.router({
  postDndSetSnooze: t.procedure
    .output(
      v.pipe(
        v.strictObject({
          ok: DefsOkTrueSchema,
          snooze_enabled: v.boolean(),
          snooze_endtime: v.pipe(v.number(), v.integer()),
          snooze_remaining: v.pipe(v.number(), v.integer()),
        }),
        v.description('Schema for successful response from dnd.setSnooze method'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
