import { os } from '@orpc/server'
import {
  DescribeTableReplicaAutoScalingInputSchema,
  DescribeTableReplicaAutoScalingOutputSchema,
} from '../components'

export const postXAmzTargetDynamoDB20120810DescribeTableReplicaAutoScaling = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling',
    description:
      '<p>Describes auto scaling settings across replicas of the global table at once.</p> <important> <p>This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> of global tables.</p> </important>',
    successDescription: 'Success',
  })
  .input(DescribeTableReplicaAutoScalingInputSchema)
  .output(DescribeTableReplicaAutoScalingOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
