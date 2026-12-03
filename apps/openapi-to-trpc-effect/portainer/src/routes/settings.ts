import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PortainerSettingsSchema,
  SettingsPublicSettingsResponseSchema,
  SettingsSettingsUpdatePayloadSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettings: t.procedure.output(Schema.toStandardSchemaV1(PortainerSettingsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSettings: t.procedure
    .input(Schema.toStandardSchemaV1(SettingsSettingsUpdatePayloadSchema))
    .output(Schema.toStandardSchemaV1(PortainerSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPublic: t.procedure
    .output(Schema.toStandardSchemaV1(SettingsPublicSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
