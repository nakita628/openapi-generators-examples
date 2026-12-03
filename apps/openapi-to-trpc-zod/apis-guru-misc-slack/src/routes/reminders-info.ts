import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsReminderSchema } from '../components'

const t = initTRPC.create()

export const remindersInfoRouter = t.router({
  getRemindersInfo: t.procedure
    .input(z.object({ token: z.string().exactOptional(), reminder: z.string().exactOptional() }))
    .output(
      z
        .strictObject({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema })
        .meta({ description: 'Schema for successful response from reminders.info method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
