import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GeneralAPISettingsSchema,
  GeneralAttachmentSettingsSchema,
  GeneralRepoSettingsSchema,
  GeneralUISettingsSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettingsApi: t.procedure
    .output(Schema.toStandardSchemaV1(GeneralAPISettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsAttachment: t.procedure
    .output(Schema.toStandardSchemaV1(GeneralAttachmentSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsRepository: t.procedure
    .output(Schema.toStandardSchemaV1(GeneralRepoSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsUi: t.procedure
    .output(Schema.toStandardSchemaV1(GeneralUISettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
