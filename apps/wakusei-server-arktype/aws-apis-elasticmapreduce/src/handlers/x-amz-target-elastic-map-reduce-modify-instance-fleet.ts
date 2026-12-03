import { os } from '@orpc/server'
import { ModifyInstanceFleetInputSchema } from '../components'

export const postXAmzTargetElasticMapReduceModifyInstanceFleet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet',
    description:
      '<p>Modifies the target On-Demand and target Spot capacities for the instance fleet with the specified InstanceFleetID within the cluster specified using ClusterID. The call either succeeds or fails atomically.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
    successDescription: 'Success',
  })
  .input(ModifyInstanceFleetInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
