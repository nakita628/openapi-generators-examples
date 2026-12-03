import { os } from '@orpc/server'
import { ModifyClusterInputSchema, ModifyClusterOutputSchema } from '../components'

export const postXAmzTargetElasticMapReduceModifyCluster = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.ModifyCluster',
    description:
      'Modifies the number of steps that can be executed concurrently for the cluster specified using ClusterID.',
    successDescription: 'Success',
  })
  .input(ModifyClusterInputSchema)
  .output(ModifyClusterOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
