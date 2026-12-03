import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteLaunchConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLaunchConfiguration',
    description:
      '<p>Deletes the specified launch configuration.</p> <p>The launch configuration must not be attached to an Auto Scaling group. When this call completes, the launch configuration is no longer available for use.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LaunchConfigurationName: z.string().min(1).max(255),
      Action: z.literal('DeleteLaunchConfiguration'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteLaunchConfiguration = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteLaunchConfiguration',
    description:
      '<p>Deletes the specified launch configuration.</p> <p>The launch configuration must not be attached to an Auto Scaling group. When this call completes, the launch configuration is no longer available for use.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeleteLaunchConfiguration'), Version: z.literal('2011-01-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
