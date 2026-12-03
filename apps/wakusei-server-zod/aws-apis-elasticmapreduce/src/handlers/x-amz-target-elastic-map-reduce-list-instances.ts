import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Marker: z.string().exactOptional(),
      ClusterId: z.intersection(
        ClusterIdSchema,
        z
          .any()
          .meta({ description: 'The identifier of the cluster for which to list the instances.' }),
      ),
      InstanceGroupId: z
        .intersection(
          InstanceGroupIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier of the instance group for which to list the instances.',
            }),
        )
        .exactOptional(),
      InstanceGroupTypes: z
        .intersection(
          InstanceGroupTypeListSchema,
          z
            .any()
            .meta({ description: 'The type of instance group for which to list the instances.' }),
        )
        .exactOptional(),
      InstanceFleetId: z
        .intersection(
          InstanceFleetIdSchema,
          z.any().meta({ description: 'The unique identifier of the instance fleet.' }),
        )
        .exactOptional(),
      InstanceFleetType: z
        .intersection(
          InstanceFleetTypeSchema,
          z
            .any()
            .meta({
              description:
                'The node type of the instance fleet. For example MASTER, CORE, or TASK.',
            }),
        )
        .exactOptional(),
      InstanceStates: z
        .intersection(
          InstanceStateListSchema,
          z
            .any()
            .meta({
              description:
                'A list of instance states that will filter the instances returned with this request.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListInstancesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
