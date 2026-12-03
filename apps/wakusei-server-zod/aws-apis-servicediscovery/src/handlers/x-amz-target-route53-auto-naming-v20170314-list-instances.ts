import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ServiceId: z.intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The ID of the service that you want to list instances for.' }),
      ),
    }),
  )
  .output(ListInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
