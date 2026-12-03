import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const remindersDeleteRouter = t.router({
  postRemindersDelete: t.procedure
    .output(
      z
        .strictObject({ ok: DefsOkTrueSchema })
        .meta({ description: 'Schema for successful response from reminders.delete method' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
