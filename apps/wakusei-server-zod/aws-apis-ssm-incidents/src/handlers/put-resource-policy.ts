import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      policy: z.string().min(0).max(4000).meta({ description: 'Details of the resource policy.' }),
      resourceArn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the response plan to add the resource policy to.',
        }),
    }),
  )
  .output(PutResourcePolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
