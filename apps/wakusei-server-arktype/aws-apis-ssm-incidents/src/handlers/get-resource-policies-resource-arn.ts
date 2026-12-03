import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetResourcePoliciesOutputSchema } from '../components'

export const postGetResourcePoliciesResourceArn = os
  .route({
    method: 'POST',
    path: '/getResourcePolicies#resourceArn',
    description: 'Retrieves the resource policies attached to the specified response plan.',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string'),
      'nextToken?': type('string'),
    }),
  )
  .output(GetResourcePoliciesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
