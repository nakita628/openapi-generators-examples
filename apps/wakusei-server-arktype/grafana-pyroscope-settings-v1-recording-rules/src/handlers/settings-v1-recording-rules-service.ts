import { os } from '@orpc/server'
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

export const postSettingsV1RecordingRulesServiceDeleteRecordingRule = os
  .route({
    method: 'POST',
    path: '/settings.v1.RecordingRulesService/DeleteRecordingRule',
    tags: ['settings.v1.RecordingRulesService'],
    summary: 'DeleteRecordingRule',
    successDescription: 'Success',
  })
  .input(SettingsV1DeleteRecordingRuleRequestSchema)
  .output(SettingsV1DeleteRecordingRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsV1RecordingRulesServiceGetRecordingRule = os
  .route({
    method: 'POST',
    path: '/settings.v1.RecordingRulesService/GetRecordingRule',
    tags: ['settings.v1.RecordingRulesService'],
    summary: 'GetRecordingRule',
    successDescription: 'Success',
  })
  .input(SettingsV1GetRecordingRuleRequestSchema)
  .output(SettingsV1GetRecordingRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsV1RecordingRulesServiceListRecordingRules = os
  .route({
    method: 'POST',
    path: '/settings.v1.RecordingRulesService/ListRecordingRules',
    tags: ['settings.v1.RecordingRulesService'],
    summary: 'ListRecordingRules',
    successDescription: 'Success',
  })
  .input(SettingsV1ListRecordingRulesRequestSchema)
  .output(SettingsV1ListRecordingRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsV1RecordingRulesServiceUpsertRecordingRule = os
  .route({
    method: 'POST',
    path: '/settings.v1.RecordingRulesService/UpsertRecordingRule',
    tags: ['settings.v1.RecordingRulesService'],
    summary: 'UpsertRecordingRule',
    successDescription: 'Success',
  })
  .input(SettingsV1UpsertRecordingRuleRequestSchema)
  .output(SettingsV1UpsertRecordingRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
