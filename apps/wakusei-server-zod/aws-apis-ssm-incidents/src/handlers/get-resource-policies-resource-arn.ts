import { os } from '@orpc/server'
import * as z from 'zod'
import { GetResourcePoliciesOutputSchema } from '../components'

export const postGetResourcePoliciesResourceArn = os
  .route({
    method: 'POST',
    path: '/getResourcePolicies#resourceArn',
    description: 'Retrieves the resource policies attached to the specified response plan.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000),
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  )
  .output(GetResourcePoliciesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
