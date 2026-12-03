import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteLaunchConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLaunchConfiguration',
    description:
      '<p>Deletes the specified launch configuration.</p> <p>The launch configuration must not be attached to an Auto Scaling group. When this call completes, the launch configuration is no longer available for use.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LaunchConfigurationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      Action: v.literal('DeleteLaunchConfiguration'),
      Version: v.literal('2011-01-01'),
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
    v.object({ Action: v.literal('DeleteLaunchConfiguration'), Version: v.literal('2011-01-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
