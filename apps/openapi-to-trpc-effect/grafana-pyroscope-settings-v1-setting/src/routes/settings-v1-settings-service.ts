import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SettingsV1DeleteSettingsRequestSchema,
  SettingsV1DeleteSettingsResponseSchema,
  SettingsV1GetSettingsRequestSchema,
  SettingsV1GetSettingsResponseSchema,
  SettingsV1SetSettingsRequestSchema,
  SettingsV1SetSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const settingsV1SettingsServiceRouter = t.router({
  postSettingsV1SettingsServiceDelete: t.procedure
    .input(Schema.toStandardSchemaV1(SettingsV1DeleteSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(SettingsV1DeleteSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsV1SettingsServiceGet: t.procedure
    .input(Schema.toStandardSchemaV1(SettingsV1GetSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(SettingsV1GetSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsV1SettingsServiceSet: t.procedure
    .input(Schema.toStandardSchemaV1(SettingsV1SetSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(SettingsV1SetSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
