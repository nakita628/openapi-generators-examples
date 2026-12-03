import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListAllSettingsResponseSchema,
  SettingsBatchRequestSchema,
  SettingsBatchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  postSettingsBatchRequests: t.procedure
    .input(SettingsBatchRequestSchema)
    .output(SettingsBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsListing: t.procedure.output(ListAllSettingsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
