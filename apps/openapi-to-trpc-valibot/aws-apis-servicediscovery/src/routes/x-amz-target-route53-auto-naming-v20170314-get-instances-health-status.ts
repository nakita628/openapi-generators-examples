import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetInstancesHealthStatusResponseSchema,
  InstanceIdListSchema,
  ResourceIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatusRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatus: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ServiceId: v.intersect([
          ResourceIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the service that the instance is associated with.'),
          ),
        ]),
        Instances: v.optional(
          v.intersect([
            InstanceIdListSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>An array that contains the IDs of all the instances that you want to get the health status for.</p> <p>If you omit <code>Instances</code>, Cloud Map returns the health status for all the instances that are associated with the specified service.</p> <note> <p>To get the IDs for the instances that you\'ve registered by using a specified service, submit a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_ListInstances.html">ListInstances</a> request.</p> </note>',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(GetInstancesHealthStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
