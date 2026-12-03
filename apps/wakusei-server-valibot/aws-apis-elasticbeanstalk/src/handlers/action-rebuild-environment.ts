import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRebuildEnvironment = os
  .route({
    method: 'GET',
    path: '/#Action=RebuildEnvironment',
    description:
      'Deletes and recreates all of the AWS resources (for example: the Auto Scaling group, load balancer, etc.) for a specified environment and forces a restart.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      EnvironmentId: v.optional(v.string()),
      EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
      Action: v.literal('RebuildEnvironment'),
      Version: v.literal('2010-12-01'),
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
  .input(v.object({ Action: v.literal('RebuildEnvironment'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
