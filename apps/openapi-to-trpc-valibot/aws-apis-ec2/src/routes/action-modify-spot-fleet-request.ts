import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LaunchTemplateConfigSchema } from '../components'

const t = initTRPC.create()

export const ActionModifySpotFleetRequestRouter = t.router({
  getActionModifySpotFleetRequest: t.procedure
    .input(
      v.object({
        ExcessCapacityTerminationPolicy: v.optional(v.picklist(['noTermination', 'default'])),
        LaunchTemplateConfig: v.optional(
          v.array(v.intersect([LaunchTemplateConfigSchema, v.any()])),
        ),
        SpotFleetRequestId: v.string(),
        TargetCapacity: v.optional(v.pipe(v.number(), v.integer())),
        OnDemandTargetCapacity: v.optional(v.pipe(v.number(), v.integer())),
        Context: v.optional(v.string()),
        Action: v.literal('ModifySpotFleetRequest'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySpotFleetRequest: t.procedure
    .input(
      v.object({ Action: v.literal('ModifySpotFleetRequest'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
