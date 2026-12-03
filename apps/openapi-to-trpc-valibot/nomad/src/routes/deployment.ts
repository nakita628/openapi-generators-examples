import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AllocationListStubSchema,
  DeploymentSchema,
  DeploymentUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const deploymentRouter = t.router({
  getDeploymentDeploymentID: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        next_token: v.optional(v.string()),
        deploymentID: v.string(),
      }),
    )
    .output(DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentAllocationHealthDeploymentID: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        deploymentID: v.string(),
        DeploymentID: v.optional(v.string()),
        HealthyAllocationIDs: v.optional(v.array(v.string())),
        Namespace: v.optional(v.string()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
        UnhealthyAllocationIDs: v.optional(v.array(v.string())),
      }),
    )
    .output(DeploymentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentAllocationsDeploymentID: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        next_token: v.optional(v.string()),
        deploymentID: v.string(),
      }),
    )
    .output(v.array(AllocationListStubSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentFailDeploymentID: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        deploymentID: v.string(),
      }),
    )
    .output(DeploymentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentPauseDeploymentID: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        deploymentID: v.string(),
        DeploymentID: v.optional(v.string()),
        Namespace: v.optional(v.string()),
        Pause: v.optional(v.boolean()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
      }),
    )
    .output(DeploymentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentPromoteDeploymentID: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        deploymentID: v.string(),
        All: v.optional(v.boolean()),
        DeploymentID: v.optional(v.string()),
        Groups: v.optional(v.array(v.string())),
        Namespace: v.optional(v.string()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
      }),
    )
    .output(DeploymentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentUnblockDeploymentID: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        deploymentID: v.string(),
        DeploymentID: v.optional(v.string()),
        Namespace: v.optional(v.string()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
      }),
    )
    .output(DeploymentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
