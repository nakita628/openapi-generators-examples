import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetResourcePoliciesOutputSchema } from '../components'

export const postGetResourcePoliciesResourceArn = os
  .route({
    method: 'POST',
    path: '/getResourcePolicies#resourceArn',
    description: 'Retrieves the resource policies attached to the specified response plan.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(
        v.string(),
        v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
        v.minCodePoints(0),
        v.maxCodePoints(1000),
      ),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
    }),
  )
  .output(GetResourcePoliciesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
