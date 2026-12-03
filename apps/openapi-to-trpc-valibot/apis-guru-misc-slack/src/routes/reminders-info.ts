import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsReminderSchema } from '../components'

const t = initTRPC.create()

export const remindersInfoRouter = t.router({
  getRemindersInfo: t.procedure
    .input(v.partial(v.object({ token: v.string(), reminder: v.string() })))
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema }),
        v.description('Schema for successful response from reminders.info method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
