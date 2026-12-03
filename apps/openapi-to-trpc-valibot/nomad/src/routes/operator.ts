import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AutopilotConfigurationSchema,
  OperatorHealthReplySchema,
  PreemptionConfigSchema,
  RaftConfigurationSchema,
  SchedulerConfigurationResponseSchema,
  SchedulerSetConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const operatorRouter = t.router({
  getOperatorAutopilotConfiguration: t.procedure
    .input(
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          wait: v.string(),
          stale: v.string(),
          prefix: v.string(),
          per_page: v.pipe(v.number(), v.integer()),
          next_token: v.string(),
        }),
      ),
    )
    .output(AutopilotConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOperatorAutopilotConfiguration: t.procedure
    .input(
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          idempotency_token: v.string(),
          CleanupDeadServers: v.boolean(),
          CreateIndex: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(0),
            v.maxValue(18446744073709552000),
          ),
          DisableUpgradeMigration: v.boolean(),
          EnableCustomUpgrades: v.boolean(),
          EnableRedundancyZones: v.boolean(),
          LastContactThreshold: v.string(),
          MaxTrailingLogs: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(0),
            v.maxValue(18446744073709552000),
          ),
          MinQuorum: v.pipe(v.number(), v.integer(), v.minValue(0)),
          ModifyIndex: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(0),
            v.maxValue(18446744073709552000),
          ),
          ServerStabilizationTime: v.string(),
        }),
      ),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperatorAutopilotHealth: t.procedure
    .input(
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          wait: v.string(),
          stale: v.string(),
          prefix: v.string(),
          per_page: v.pipe(v.number(), v.integer()),
          next_token: v.string(),
        }),
      ),
    )
    .output(OperatorHealthReplySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperatorRaftConfiguration: t.procedure
    .input(
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          wait: v.string(),
          stale: v.string(),
          prefix: v.string(),
          per_page: v.pipe(v.number(), v.integer()),
          next_token: v.string(),
        }),
      ),
    )
    .output(RaftConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOperatorRaftPeer: t.procedure
    .input(
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperatorSchedulerConfiguration: t.procedure
    .input(
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          wait: v.string(),
          stale: v.string(),
          prefix: v.string(),
          per_page: v.pipe(v.number(), v.integer()),
          next_token: v.string(),
        }),
      ),
    )
    .output(SchedulerConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperatorSchedulerConfiguration: t.procedure
    .input(
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          idempotency_token: v.string(),
          CreateIndex: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(0),
            v.maxValue(18446744073709552000),
          ),
          MemoryOversubscriptionEnabled: v.boolean(),
          ModifyIndex: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(0),
            v.maxValue(18446744073709552000),
          ),
          PauseEvalBroker: v.boolean(),
          PreemptionConfig: PreemptionConfigSchema,
          RejectJobRegistration: v.boolean(),
          SchedulerAlgorithm: v.string(),
        }),
      ),
    )
    .output(SchedulerSetConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
