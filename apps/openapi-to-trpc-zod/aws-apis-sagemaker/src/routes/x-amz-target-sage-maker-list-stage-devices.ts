import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BooleanSchema, EntityNameSchema, ListStageDevicesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListStageDevicesRouter = t.router({
  postXAmzTargetSageMakerListStageDevices: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        EdgeDeploymentPlanName: z.intersection(
          EntityNameSchema,
          z.any().meta({ description: 'The name of the edge deployment plan.' }),
        ),
        ExcludeDevicesDeployedInOtherStage: z
          .intersection(
            BooleanSchema,
            z.any().meta({ description: 'Toggle for excluding devices deployed in other stages.' }),
          )
          .exactOptional(),
        StageName: z.intersection(
          EntityNameSchema,
          z.any().meta({ description: 'The name of the stage in the deployment.' }),
        ),
      }),
    )
    .output(ListStageDevicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
