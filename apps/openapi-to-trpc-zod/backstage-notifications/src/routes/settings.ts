import { initTRPC, TRPCError } from '@trpc/server'
import { NotificationSettingsSchema } from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettings: t.procedure.output(NotificationSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettings: t.procedure
    .input(NotificationSettingsSchema)
    .output(NotificationSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
