import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Marker: v.optional(v.string()),
      ClusterId: v.intersect([
        ClusterIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the cluster for which to list the instances.'),
        ),
      ]),
      InstanceGroupId: v.optional(
        v.intersect([
          InstanceGroupIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the instance group for which to list the instances.'),
          ),
        ]),
      ),
      InstanceGroupTypes: v.optional(
        v.intersect([
          InstanceGroupTypeListSchema,
          v.pipe(
            v.any(),
            v.description('The type of instance group for which to list the instances.'),
          ),
        ]),
      ),
      InstanceFleetId: v.optional(
        v.intersect([
          InstanceFleetIdSchema,
          v.pipe(v.any(), v.description('The unique identifier of the instance fleet.')),
        ]),
      ),
      InstanceFleetType: v.optional(
        v.intersect([
          InstanceFleetTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The node type of the instance fleet. For example MASTER, CORE, or TASK.',
            ),
          ),
        ]),
      ),
      InstanceStates: v.optional(
        v.intersect([
          InstanceStateListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of instance states that will filter the instances returned with this request.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListInstancesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
