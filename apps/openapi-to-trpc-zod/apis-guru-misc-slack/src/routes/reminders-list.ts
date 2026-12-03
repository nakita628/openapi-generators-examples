import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsReminderSchema } from '../components'

const t = initTRPC.create()

export const remindersListRouter = t.router({
  getRemindersList: t.procedure
    .input(z.object({ token: z.string().exactOptional() }))
    .output(
      z
        .strictObject({ ok: DefsOkTrueSchema, reminders: z.array(ObjsReminderSchema) })
        .meta({ description: 'Schema for successful response from reminders.list method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
