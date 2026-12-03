import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ClusterIdSchema,
  InstanceFleetIdSchema,
  InstanceFleetTypeSchema,
  InstanceGroupIdSchema,
  InstanceGroupTypeListSchema,
  InstanceStateListSchema,
  ListInstancesOutputSchema,
} from '../components'

export const postXAmzTargetElasticMapReduceListInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.ListInstances',
    description:
      'Provides information for all active EC2 instances and EC2 instances terminated in the last 30 days, up to a maximum of 2,000. EC2 instances in any of the following states are considered active: AWAITING_FULFILLMENT, PROVISIONING, BOOTSTRAPPING, RUNNING.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Marker?': type('string'),
      ClusterId: type(ClusterIdSchema).and(
        type('unknown').describe('The identifier of the cluster for which to list the instances.'),
      ),
      'InstanceGroupId?': type(InstanceGroupIdSchema).and(
        type('unknown').describe(
          'The identifier of the instance group for which to list the instances.',
        ),
      ),
      'InstanceGroupTypes?': type(InstanceGroupTypeListSchema).and(
        type('unknown').describe('The type of instance group for which to list the instances.'),
      ),
      'InstanceFleetId?': type(InstanceFleetIdSchema).and(
        type('unknown').describe('The unique identifier of the instance fleet.'),
      ),
      'InstanceFleetType?': type(InstanceFleetTypeSchema).and(
        type('unknown').describe(
          'The node type of the instance fleet. For example MASTER, CORE, or TASK.',
        ),
      ),
      'InstanceStates?': type(InstanceStateListSchema).and(
        type('unknown').describe(
          'A list of instance states that will filter the instances returned with this request.',
        ),
      ),
    }),
  )
  .output(ListInstancesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
