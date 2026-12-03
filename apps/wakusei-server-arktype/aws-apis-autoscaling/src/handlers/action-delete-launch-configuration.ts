import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteLaunchConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLaunchConfiguration',
    description:
      '<p>Deletes the specified launch configuration.</p> <p>The launch configuration must not be attached to an Auto Scaling group. When this call completes, the launch configuration is no longer available for use.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      LaunchConfigurationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: type("'DeleteLaunchConfiguration'"),
      Version: type("'2011-01-01'"),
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
  .input(type({ Action: type("'DeleteLaunchConfiguration'"), Version: type("'2011-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
