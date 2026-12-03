import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsReminderSchema } from '../components'

const t = initTRPC.create()

export const remindersAddRouter = t.router({
  postRemindersAdd: t.procedure
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema }),
        v.description('Schema for successful response from reminders.add method'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
