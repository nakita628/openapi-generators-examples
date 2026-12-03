import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListInstancesResponseSchema, ResourceIdSchema } from '../components'

export const postXAmzTargetRoute53AutoNamingV20170314ListInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances',
    description:
      'Lists summary information about the instances that you registered by using a specified service.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ServiceId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the service that you want to list instances for.'),
        ),
      ]),
    }),
  )
  .output(ListInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
