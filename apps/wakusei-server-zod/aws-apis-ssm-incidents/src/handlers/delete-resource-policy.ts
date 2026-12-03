import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      policyId: z
        .string()
        .min(0)
        .max(256)
        .meta({ description: "The ID of the resource policy you're deleting." }),
      resourceArn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({
          description:
            "The Amazon Resource Name (ARN) of the resource you're deleting the policy from.",
        }),
    }),
  )
  .output(DeleteResourcePolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
