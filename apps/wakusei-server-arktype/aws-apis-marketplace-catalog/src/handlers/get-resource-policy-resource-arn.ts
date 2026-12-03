import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      resourceArn: type('string')
        .and(/^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(GetResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
