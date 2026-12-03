import { os } from '@orpc/server'
import { type } from 'arktype'
import { PutResourcePolicyOutputSchema } from '../components'

export const postPutResourcePolicy = os
  .route({
    method: 'POST',
    path: '/putResourcePolicy',
    description:
      'Adds a resource policy to the specified response plan. The resource policy is used to share the response plan using Resource Access Manager (RAM). For more information about cross-account sharing, see <a href="https://docs.aws.amazon.com/incident-manager/latest/userguide/incident-manager-cross-account-cross-region.html">Cross-Region and cross-account incident management</a>.',
    successDescription: 'Success',
  })
  .input(
    type({
      policy: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
        .describe('Details of the resource policy.'),
      resourceArn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the response plan to add the resource policy to.',
        ),
    }),
  )
  .output(PutResourcePolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
