import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      EdgeDeploymentPlanName: type(EntityNameSchema).and(
        type('unknown').describe('The name of the edge deployment plan.'),
      ),
      'ExcludeDevicesDeployedInOtherStage?': type(BooleanSchema).and(
        type('unknown').describe('Toggle for excluding devices deployed in other stages.'),
      ),
      StageName: type(EntityNameSchema).and(
        type('unknown').describe('The name of the stage in the deployment.'),
      ),
    }),
  )
  .output(ListStageDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
