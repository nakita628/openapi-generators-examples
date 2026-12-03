import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SMTPTestSchema, SettingsSchema } from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettings: t.procedure.output(z.object({ data: SettingsSchema.exactOptional() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSettings: t.procedure
    .input(SettingsSchema)
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsSmtpTest: t.procedure
    .input(SMTPTestSchema)
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
