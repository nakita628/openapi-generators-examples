import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RigErrorSchema, RigInstanceSchema, RigSchema } from '../components'

const t = initTRPC.create()

export const clustersRouter = t.router({
  getClustersClusterIDRigs: t.procedure
    .input(z.object({ clusterID: z.uuid() }))
    .output(z.array(RigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClustersClusterIDRigsRigIDCapacity: t.procedure
    .input(
      z.object({
        clusterID: z.uuid(),
        rigID: z.string(),
        desired: z
          .int32()
          .min(0)
          .meta({ description: 'Absolute desired number of instances in the rig' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIDRigsInstancesInstanceID: t.procedure
    .input(z.object({ clusterID: z.uuid(), instanceID: z.string(), decrementDesired: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIDRigsRigIDInstances: t.procedure
    .input(z.object({ clusterID: z.uuid(), rigID: z.string() }))
    .output(z.array(RigInstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIDRigsRigIDErrors: t.procedure
    .input(
      z.object({
        clusterID: z.uuid(),
        rigID: z.string(),
        limit: z.int32().min(1).max(50).default(20).exactOptional(),
      }),
    )
    .output(z.array(RigErrorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
