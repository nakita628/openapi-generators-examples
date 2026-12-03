import { os } from '@orpc/server'
import * as z from 'zod'
import { BooleanSchema, EntityNameSchema, ListStageDevicesResponseSchema } from '../components'

export const postXAmzTargetSageMakerListStageDevices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListStageDevices',
    description:
      'Lists devices allocated to the stage, containing detailed device information and deployment status.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
