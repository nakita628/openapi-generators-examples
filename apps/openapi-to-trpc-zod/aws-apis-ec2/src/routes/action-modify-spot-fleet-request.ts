import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LaunchTemplateConfigSchema } from '../components'

const t = initTRPC.create()

export const ActionModifySpotFleetRequestRouter = t.router({
  getActionModifySpotFleetRequest: t.procedure
    .input(
      z.object({
        ExcessCapacityTerminationPolicy: z.enum(['noTermination', 'default']).exactOptional(),
        LaunchTemplateConfig: z
          .array(z.intersection(LaunchTemplateConfigSchema, z.any()))
          .exactOptional(),
        SpotFleetRequestId: z.string(),
        TargetCapacity: z.int().exactOptional(),
        OnDemandTargetCapacity: z.int().exactOptional(),
        Context: z.string().exactOptional(),
        Action: z.literal('ModifySpotFleetRequest'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySpotFleetRequest: t.procedure
    .input(
      z.object({ Action: z.literal('ModifySpotFleetRequest'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
