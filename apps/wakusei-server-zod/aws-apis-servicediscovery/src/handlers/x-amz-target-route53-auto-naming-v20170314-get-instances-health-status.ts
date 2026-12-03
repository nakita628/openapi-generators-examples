import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetInstancesHealthStatusResponseSchema,
  InstanceIdListSchema,
  ResourceIdSchema,
} from '../components'

export const postXAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus',
    description:
      "<p>Gets the current health status (<code>Healthy</code>, <code>Unhealthy</code>, or <code>Unknown</code>) of one or more instances that are associated with a specified service.</p> <note> <p>There's a brief delay between when you register an instance and when the health status for the instance is available. </p> </note>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ServiceId: z.intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the service that the instance is associated with.' }),
      ),
      Instances: z
        .intersection(
          InstanceIdListSchema,
          z
            .any()
            .meta({
              description:
                '<p>An array that contains the IDs of all the instances that you want to get the health status for.</p> <p>If you omit <code>Instances</code>, Cloud Map returns the health status for all the instances that are associated with the specified service.</p> <note> <p>To get the IDs for the instances that you\'ve registered by using a specified service, submit a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_ListInstances.html">ListInstances</a> request.</p> </note>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetInstancesHealthStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
