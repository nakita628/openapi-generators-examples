import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteResourcePolicyResponseSchema } from '../components'

export const deleteDeleteResourcePolicyResourceArn = os
  .route({
    method: 'DELETE',
    path: '/DeleteResourcePolicy#resourceArn',
    description:
      'Deletes a resource-based policy on an Entity that is identified by its resource ARN.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z
        .string()
        .regex(
          /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
        )
        .min(1)
        .max(255),
    }),
  )
  .output(DeleteResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
