import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SMTPTestSchema, SettingsSchema } from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettings: t.procedure.output(v.partial(v.object({ data: SettingsSchema }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSettings: t.procedure
    .input(SettingsSchema)
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsSmtpTest: t.procedure
    .input(SMTPTestSchema)
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
