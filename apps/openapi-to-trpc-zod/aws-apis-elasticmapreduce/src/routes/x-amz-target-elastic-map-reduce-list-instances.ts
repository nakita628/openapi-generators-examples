import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListInstancesRouter = t.router({
  postXAmzTargetElasticMapReduceListInstances: t.procedure
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        ClusterId: z.intersection(
          ClusterIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier of the cluster for which to list the instances.',
            }),
        ),
        InstanceGroupId: z
          .intersection(
            InstanceGroupIdSchema,
            z
              .any()
              .meta({
                description:
                  'The identifier of the instance group for which to list the instances.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
