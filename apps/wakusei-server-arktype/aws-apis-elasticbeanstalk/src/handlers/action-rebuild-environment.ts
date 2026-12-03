import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionRebuildEnvironment = os
  .route({
    method: 'GET',
    path: '/#Action=RebuildEnvironment',
    description:
      'Deletes and recreates all of the AWS resources (for example: the Auto Scaling group, load balancer, etc.) for a specified environment and forces a restart.',
    successDescription: 'Success',
  })
  .input(
    type({
      'EnvironmentId?': type('string'),
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      Action: type("'RebuildEnvironment'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRebuildEnvironment = os
  .route({
    method: 'POST',
    path: '/#Action=RebuildEnvironment',
    description:
      'Deletes and recreates all of the AWS resources (for example: the Auto Scaling group, load balancer, etc.) for a specified environment and forces a restart.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'RebuildEnvironment'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
