import { os } from '@orpc/server'
import { PutResourceConfigRequestSchema } from '../components'

export const postXAmzTargetStarlingDoveServicePutResourceConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.PutResourceConfig',
    description:
      '<p>Records the configuration state for the resource provided in the request. The configuration state of a resource is represented in Config as Configuration Items. Once this API records the configuration item, you can retrieve the list of configuration items for the custom resource type using existing Config APIs. </p> <note> <p>The custom resource type must be registered with CloudFormation. This API accepts the configuration item registered with CloudFormation.</p> <p>When you call this API, Config only stores configuration state of the resource provided in the request. This API does not change or remediate the configuration of the resource. </p> <p>Write-only schema properites are not recorded as part of the published configuration item.</p> </note>',
    successDescription: 'Success',
  })
  .input(PutResourceConfigRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
