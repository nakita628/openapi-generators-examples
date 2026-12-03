import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(AutopilotConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOperatorAutopilotConfiguration = os
  .route({ method: 'PUT', path: '/operator/autopilot/configuration', tags: ['Operator'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      CleanupDeadServers: z.boolean().exactOptional(),
      CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      DisableUpgradeMigration: z.boolean().exactOptional(),
      EnableCustomUpgrades: z.boolean().exactOptional(),
      EnableRedundancyZones: z.boolean().exactOptional(),
      LastContactThreshold: z.string().exactOptional(),
      MaxTrailingLogs: z.int().min(0).max(18446744073709552000).exactOptional(),
      MinQuorum: z.int().min(0).exactOptional(),
      ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      ServerStabilizationTime: z.string().exactOptional(),
    }),
  )
  .output(z.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOperatorAutopilotHealth = os
  .route({ method: 'GET', path: '/operator/autopilot/health', tags: ['Operator'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(OperatorHealthReplySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOperatorRaftConfiguration = os
  .route({ method: 'GET', path: '/operator/raft/configuration', tags: ['Operator'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(RaftConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOperatorRaftPeer = os
  .route({ method: 'DELETE', path: '/operator/raft/peer', tags: ['Operator'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOperatorSchedulerConfiguration = os
  .route({ method: 'GET', path: '/operator/scheduler/configuration', tags: ['Operator'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(SchedulerConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOperatorSchedulerConfiguration = os
  .route({ method: 'POST', path: '/operator/scheduler/configuration', tags: ['Operator'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      MemoryOversubscriptionEnabled: z.boolean().exactOptional(),
      ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      PauseEvalBroker: z.boolean().exactOptional(),
      PreemptionConfig: PreemptionConfigSchema.exactOptional(),
      RejectJobRegistration: z.boolean().exactOptional(),
      SchedulerAlgorithm: z.string().exactOptional(),
    }),
  )
  .output(SchedulerSetConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
