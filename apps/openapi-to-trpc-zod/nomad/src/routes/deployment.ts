import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AllocationListStubSchema,
  DeploymentSchema,
  DeploymentUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const deploymentRouter = t.router({
  getDeploymentDeploymentID: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        deploymentID: z.string(),
      }),
    )
    .output(DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentAllocationHealthDeploymentID: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        deploymentID: z.string(),
        DeploymentID: z.string().exactOptional(),
        HealthyAllocationIDs: z.array(z.string()).exactOptional(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
        UnhealthyAllocationIDs: z.array(z.string()).exactOptional(),
      }),
    )
    .output(DeploymentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentAllocationsDeploymentID: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        deploymentID: z.string(),
      }),
    )
    .output(z.array(AllocationListStubSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentFailDeploymentID: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        deploymentID: z.string(),
      }),
    )
    .output(DeploymentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentPauseDeploymentID: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        deploymentID: z.string(),
        DeploymentID: z.string().exactOptional(),
        Namespace: z.string().exactOptional(),
        Pause: z.boolean().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
      }),
    )
    .output(DeploymentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentPromoteDeploymentID: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        deploymentID: z.string(),
        All: z.boolean().exactOptional(),
        DeploymentID: z.string().exactOptional(),
        Groups: z.array(z.string()).exactOptional(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
      }),
    )
    .output(DeploymentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentUnblockDeploymentID: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        deploymentID: z.string(),
        DeploymentID: z.string().exactOptional(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
      }),
    )
    .output(DeploymentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
