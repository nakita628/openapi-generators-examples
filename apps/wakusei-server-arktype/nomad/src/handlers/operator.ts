import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(AutopilotConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOperatorAutopilotConfiguration = os
  .route({ method: 'PUT', path: '/operator/autopilot/configuration', tags: ['Operator'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'CleanupDeadServers?': type('boolean'),
      'CreateIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'DisableUpgradeMigration?': type('boolean'),
      'EnableCustomUpgrades?': type('boolean'),
      'EnableRedundancyZones?': type('boolean'),
      'LastContactThreshold?': type('string'),
      'MaxTrailingLogs?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'MinQuorum?': type('number.integer >= 0'),
      'ModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'ServerStabilizationTime?': type('string'),
    }),
  )
  .output(type('boolean'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOperatorAutopilotHealth = os
  .route({ method: 'GET', path: '/operator/autopilot/health', tags: ['Operator'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(OperatorHealthReplySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOperatorRaftConfiguration = os
  .route({ method: 'GET', path: '/operator/raft/configuration', tags: ['Operator'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(RaftConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOperatorRaftPeer = os
  .route({ method: 'DELETE', path: '/operator/raft/peer', tags: ['Operator'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOperatorSchedulerConfiguration = os
  .route({ method: 'GET', path: '/operator/scheduler/configuration', tags: ['Operator'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(SchedulerConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOperatorSchedulerConfiguration = os
  .route({ method: 'POST', path: '/operator/scheduler/configuration', tags: ['Operator'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'CreateIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'MemoryOversubscriptionEnabled?': type('boolean'),
      'ModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'PauseEvalBroker?': type('boolean'),
      'PreemptionConfig?': PreemptionConfigSchema,
      'RejectJobRegistration?': type('boolean'),
      'SchedulerAlgorithm?': type('string'),
    }),
  )
  .output(SchedulerSetConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
