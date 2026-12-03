import { os } from '@orpc/server'
import { AddInstanceGroupsInputSchema, AddInstanceGroupsOutputSchema } from '../components'

export const postXAmzTargetElasticMapReduceAddInstanceGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.AddInstanceGroups',
    description: 'Adds one or more instance groups to a running cluster.',
    successDescription: 'Success',
  })
  .input(AddInstanceGroupsInputSchema)
  .output(AddInstanceGroupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
