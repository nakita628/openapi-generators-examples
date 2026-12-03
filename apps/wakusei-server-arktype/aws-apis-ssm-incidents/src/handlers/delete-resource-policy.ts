import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteResourcePolicyOutputSchema } from '../components'

export const postDeleteResourcePolicy = os
  .route({
    method: 'POST',
    path: '/deleteResourcePolicy',
    description:
      'Deletes the resource policy that Resource Access Manager uses to share your Incident Manager resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      policyId: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The ID of the resource policy you're deleting."),
      resourceArn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          "The Amazon Resource Name (ARN) of the resource you're deleting the policy from.",
        ),
    }),
  )
  .output(DeleteResourcePolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
