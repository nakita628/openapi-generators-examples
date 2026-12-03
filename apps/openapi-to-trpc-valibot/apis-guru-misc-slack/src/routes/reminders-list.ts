import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsReminderSchema } from '../components'

const t = initTRPC.create()

export const remindersListRouter = t.router({
  getRemindersList: t.procedure
    .input(v.partial(v.object({ token: v.string() })))
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, reminders: v.array(ObjsReminderSchema) }),
        v.description('Schema for successful response from reminders.list method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
