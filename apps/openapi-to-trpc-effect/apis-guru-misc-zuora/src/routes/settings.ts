import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListAllSettingsResponseSchema,
  SettingsBatchRequestSchema,
  SettingsBatchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  postSettingsBatchRequests: t.procedure
    .input(Schema.toStandardSchemaV1(SettingsBatchRequestSchema))
    .output(Schema.toStandardSchemaV1(SettingsBatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsListing: t.procedure
    .output(Schema.toStandardSchemaV1(ListAllSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
