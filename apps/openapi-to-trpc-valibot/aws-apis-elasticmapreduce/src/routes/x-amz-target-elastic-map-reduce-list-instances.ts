import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListInstancesRouter = t.router({
  postXAmzTargetElasticMapReduceListInstances: t.procedure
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
              v.description(
                'The identifier of the instance group for which to list the instances.',
              ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
