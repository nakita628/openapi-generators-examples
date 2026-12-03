import { os } from '@orpc/server'
import { ModifyInstanceGroupsInputSchema } from '../components'

export const postXAmzTargetElasticMapReduceModifyInstanceGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups',
    description:
      'ModifyInstanceGroups modifies the number of nodes and configuration settings of an instance group. The input parameters include the new target instance count for the group and the instance group ID. The call will either succeed or fail atomically.',
    successDescription: 'Success',
  })
  .input(ModifyInstanceGroupsInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
