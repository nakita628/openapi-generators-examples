import { os } from '@orpc/server'
import * as v from 'valibot'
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
          v.pipe(v.any(), v.description('Toggle for excluding devices deployed in other stages.')),
        ]),
      ),
      StageName: v.intersect([
        EntityNameSchema,
        v.pipe(v.any(), v.description('The name of the stage in the deployment.')),
      ]),
    }),
  )
  .output(ListStageDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
