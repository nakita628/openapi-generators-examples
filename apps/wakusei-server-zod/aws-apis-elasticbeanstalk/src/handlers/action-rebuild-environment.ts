import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRebuildEnvironment = os
  .route({
    method: 'GET',
    path: '/#Action=RebuildEnvironment',
    description:
      'Deletes and recreates all of the AWS resources (for example: the Auto Scaling group, load balancer, etc.) for a specified environment and forces a restart.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      EnvironmentId: z.string().exactOptional(),
      EnvironmentName: z.string().min(4).max(40).exactOptional(),
      Action: z.literal('RebuildEnvironment'),
      Version: z.literal('2010-12-01'),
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
  .input(z.object({ Action: z.literal('RebuildEnvironment'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
