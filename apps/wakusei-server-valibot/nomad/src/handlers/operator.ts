import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AutopilotConfigurationSchema,
  OperatorHealthReplySchema,
  PreemptionConfigSchema,
  RaftConfigurationSchema,
  SchedulerConfigurationResponseSchema,
  SchedulerSetConfigurationResponseSchema,
} from '../components'

export const getOperatorAutopilotConfiguration = os
  .route({ method: 'GET', path: '/operator/autopilot/configuration', tags: ['Operator'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(AutopilotConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOperatorAutopilotConfiguration = os
  .route({ method: 'PUT', path: '/operator/autopilot/configuration', tags: ['Operator'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      CleanupDeadServers: v.optional(v.boolean()),
      CreateIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      DisableUpgradeMigration: v.optional(v.boolean()),
      EnableCustomUpgrades: v.optional(v.boolean()),
      EnableRedundancyZones: v.optional(v.boolean()),
      LastContactThreshold: v.optional(v.string()),
      MaxTrailingLogs: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      MinQuorum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      ModifyIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      ServerStabilizationTime: v.optional(v.string()),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOperatorAutopilotHealth = os
  .route({ method: 'GET', path: '/operator/autopilot/health', tags: ['Operator'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(OperatorHealthReplySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOperatorRaftConfiguration = os
  .route({ method: 'GET', path: '/operator/raft/configuration', tags: ['Operator'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(RaftConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOperatorRaftPeer = os
  .route({ method: 'DELETE', path: '/operator/raft/peer', tags: ['Operator'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOperatorSchedulerConfiguration = os
  .route({ method: 'GET', path: '/operator/scheduler/configuration', tags: ['Operator'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(SchedulerConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOperatorSchedulerConfiguration = os
  .route({ method: 'POST', path: '/operator/scheduler/configuration', tags: ['Operator'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      CreateIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      MemoryOversubscriptionEnabled: v.optional(v.boolean()),
      ModifyIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      PauseEvalBroker: v.optional(v.boolean()),
      PreemptionConfig: v.optional(PreemptionConfigSchema),
      RejectJobRegistration: v.optional(v.boolean()),
      SchedulerAlgorithm: v.optional(v.string()),
    }),
  )
  .output(SchedulerSetConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
