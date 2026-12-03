import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(SettingsV1DeleteRecordingRuleRequestSchema)
    .output(SettingsV1DeleteRecordingRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsV1RecordingRulesServiceGetRecordingRule: t.procedure
    .input(SettingsV1GetRecordingRuleRequestSchema)
    .output(SettingsV1GetRecordingRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsV1RecordingRulesServiceListRecordingRules: t.procedure
    .input(SettingsV1ListRecordingRulesRequestSchema)
    .output(SettingsV1ListRecordingRulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsV1RecordingRulesServiceUpsertRecordingRule: t.procedure
    .input(SettingsV1UpsertRecordingRuleRequestSchema)
    .output(SettingsV1UpsertRecordingRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
