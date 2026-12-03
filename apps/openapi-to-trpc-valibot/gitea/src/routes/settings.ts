import { initTRPC, TRPCError } from '@trpc/server'
import {
  GeneralAPISettingsSchema,
  GeneralAttachmentSettingsSchema,
  GeneralRepoSettingsSchema,
  GeneralUISettingsSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettingsApi: t.procedure.output(GeneralAPISettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsAttachment: t.procedure.output(GeneralAttachmentSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsRepository: t.procedure.output(GeneralRepoSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsUi: t.procedure.output(GeneralUISettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
