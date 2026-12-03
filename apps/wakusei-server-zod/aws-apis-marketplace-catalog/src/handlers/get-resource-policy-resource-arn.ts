import { os } from '@orpc/server'
import * as z from 'zod'
import { GetResourcePolicyResponseSchema } from '../components'

export const getGetResourcePolicyResourceArn = os
  .route({
    method: 'GET',
    path: '/GetResourcePolicy#resourceArn',
    description:
      'Gets a resource-based policy of an Entity that is identified by its resource ARN.',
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
  .output(GetResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
