import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      policyId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
        v.description("The ID of the resource policy you're deleting."),
      ),
      resourceArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
        v.description(
          "The Amazon Resource Name (ARN) of the resource you're deleting the policy from.",
        ),
      ),
    }),
  )
  .output(DeleteResourcePolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
