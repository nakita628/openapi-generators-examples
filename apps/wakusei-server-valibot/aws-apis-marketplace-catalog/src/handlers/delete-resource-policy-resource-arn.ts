import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      resourceArn: v.pipe(
        v.string(),
        v.regex(
          /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
    }),
  )
  .output(DeleteResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
