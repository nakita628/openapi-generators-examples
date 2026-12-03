import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SettingsV1DeleteRecordingRuleRequestSchema,
  SettingsV1DeleteRecordingRuleResponseSchema,
  SettingsV1GetRecordingRuleRequestSchema,
  SettingsV1GetRecordingRuleResponseSchema,
  SettingsV1ListRecordingRulesRequestSchema,
  SettingsV1ListRecordingRulesResponseSchema,
  SettingsV1UpsertRecordingRuleRequestSchema,
  SettingsV1UpsertRecordingRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const settingsV1RecordingRulesServiceRouter = t.router({
  postSettingsV1RecordingRulesServiceDeleteRecordingRule: t.procedure
    .input(Schema.toStandardSchemaV1(SettingsV1DeleteRecordingRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(SettingsV1DeleteRecordingRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsV1RecordingRulesServiceGetRecordingRule: t.procedure
    .input(Schema.toStandardSchemaV1(SettingsV1GetRecordingRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(SettingsV1GetRecordingRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsV1RecordingRulesServiceListRecordingRules: t.procedure
    .input(Schema.toStandardSchemaV1(SettingsV1ListRecordingRulesRequestSchema))
    .output(Schema.toStandardSchemaV1(SettingsV1ListRecordingRulesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsV1RecordingRulesServiceUpsertRecordingRule: t.procedure
    .input(Schema.toStandardSchemaV1(SettingsV1UpsertRecordingRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(SettingsV1UpsertRecordingRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
