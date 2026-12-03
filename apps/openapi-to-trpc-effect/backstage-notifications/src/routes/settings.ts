import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NotificationSettingsSchema } from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettings: t.procedure
    .output(Schema.toStandardSchemaV1(NotificationSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettings: t.procedure
    .input(Schema.toStandardSchemaV1(NotificationSettingsSchema))
    .output(Schema.toStandardSchemaV1(NotificationSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
