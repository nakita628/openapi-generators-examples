import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(AutopilotConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOperatorAutopilotConfiguration: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperatorAutopilotHealth: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(OperatorHealthReplySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperatorRaftConfiguration: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(RaftConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOperatorRaftPeer: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperatorSchedulerConfiguration: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(SchedulerConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperatorSchedulerConfiguration: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
