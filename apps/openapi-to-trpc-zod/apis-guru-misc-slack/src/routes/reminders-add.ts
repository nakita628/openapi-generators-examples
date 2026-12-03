import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsReminderSchema } from '../components'

const t = initTRPC.create()

export const remindersAddRouter = t.router({
  postRemindersAdd: t.procedure
    .output(
      z
        .strictObject({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema })
        .meta({ description: 'Schema for successful response from reminders.add method' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
