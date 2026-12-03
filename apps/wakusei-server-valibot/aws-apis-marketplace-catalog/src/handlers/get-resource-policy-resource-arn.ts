import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(GetResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
