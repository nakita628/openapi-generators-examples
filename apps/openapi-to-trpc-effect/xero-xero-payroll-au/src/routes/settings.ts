import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SettingsObjectSchema } from '../components'

const t = initTRPC.create()

export const SettingsRouter = t.router({
  getSettings: t.procedure.output(Schema.toStandardSchemaV1(SettingsObjectSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
