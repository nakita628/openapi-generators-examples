import { os } from '@orpc/server'
import {
  UpdateTableReplicaAutoScalingInputSchema,
  UpdateTableReplicaAutoScalingOutputSchema,
} from '../components'

export const postXAmzTargetDynamoDB20120810UpdateTableReplicaAutoScaling = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling',
    description:
      '<p>Updates auto scaling settings on your global tables at once.</p> <important> <p>This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> of global tables. </p> </important>',
    successDescription: 'Success',
  })
  .input(UpdateTableReplicaAutoScalingInputSchema)
  .output(UpdateTableReplicaAutoScalingOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
