import { oc } from '@orpc/contract'
import {
  SettingsV1DeleteRecordingRuleRequestSchema,
  SettingsV1DeleteRecordingRuleResponseSchema,
  SettingsV1GetRecordingRuleRequestSchema,
  SettingsV1GetRecordingRuleResponseSchema,
  SettingsV1ListRecordingRulesRequestSchema,
  SettingsV1ListRecordingRulesResponseSchema,
  SettingsV1UpsertRecordingRuleRequestSchema,
  SettingsV1UpsertRecordingRuleResponseSchema,
} from './components'

export const contract = {
  postSettingsV1RecordingRulesServiceDeleteRecordingRule: oc
    .route({
      method: 'POST',
      path: '/settings.v1.RecordingRulesService/DeleteRecordingRule',
      tags: ['settings.v1.RecordingRulesService'],
      summary: 'DeleteRecordingRule',
      successDescription: 'Success',
    })
    .input(SettingsV1DeleteRecordingRuleRequestSchema)
    .output(SettingsV1DeleteRecordingRuleResponseSchema),
  postSettingsV1RecordingRulesServiceGetRecordingRule: oc
    .route({
      method: 'POST',
      path: '/settings.v1.RecordingRulesService/GetRecordingRule',
      tags: ['settings.v1.RecordingRulesService'],
      summary: 'GetRecordingRule',
      successDescription: 'Success',
    })
    .input(SettingsV1GetRecordingRuleRequestSchema)
    .output(SettingsV1GetRecordingRuleResponseSchema),
  postSettingsV1RecordingRulesServiceListRecordingRules: oc
    .route({
      method: 'POST',
      path: '/settings.v1.RecordingRulesService/ListRecordingRules',
      tags: ['settings.v1.RecordingRulesService'],
      summary: 'ListRecordingRules',
      successDescription: 'Success',
    })
    .input(SettingsV1ListRecordingRulesRequestSchema)
    .output(SettingsV1ListRecordingRulesResponseSchema),
  postSettingsV1RecordingRulesServiceUpsertRecordingRule: oc
    .route({
      method: 'POST',
      path: '/settings.v1.RecordingRulesService/UpsertRecordingRule',
      tags: ['settings.v1.RecordingRulesService'],
      summary: 'UpsertRecordingRule',
      successDescription: 'Success',
    })
    .input(SettingsV1UpsertRecordingRuleRequestSchema)
    .output(SettingsV1UpsertRecordingRuleResponseSchema),
}
