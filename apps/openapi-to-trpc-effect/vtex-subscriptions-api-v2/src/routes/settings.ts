import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SettingsSchema } from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettings: t.procedure.output(Schema.toStandardSchemaV1(SettingsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettings: t.procedure
    .input(Schema.toStandardSchemaV1(SettingsSchema))
    .output(Schema.toStandardSchemaV1(SettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
