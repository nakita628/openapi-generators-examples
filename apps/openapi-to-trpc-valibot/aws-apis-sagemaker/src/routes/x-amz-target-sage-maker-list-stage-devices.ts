import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BooleanSchema, EntityNameSchema, ListStageDevicesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListStageDevicesRouter = t.router({
  postXAmzTargetSageMakerListStageDevices: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        EdgeDeploymentPlanName: v.intersect([
          EntityNameSchema,
          v.pipe(v.any(), v.description('The name of the edge deployment plan.')),
        ]),
        ExcludeDevicesDeployedInOtherStage: v.optional(
          v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description('Toggle for excluding devices deployed in other stages.'),
            ),
          ]),
        ),
        StageName: v.intersect([
          EntityNameSchema,
          v.pipe(v.any(), v.description('The name of the stage in the deployment.')),
        ]),
      }),
    )
    .output(ListStageDevicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
