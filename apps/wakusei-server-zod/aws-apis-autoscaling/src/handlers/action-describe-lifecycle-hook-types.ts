import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeLifecycleHookTypes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLifecycleHookTypes',
    description:
      '<p>Describes the available types of lifecycle hooks.</p> <p>The following hook types are supported:</p> <ul> <li> <p> <code>autoscaling:EC2_INSTANCE_LAUNCHING</code> </p> </li> <li> <p> <code>autoscaling:EC2_INSTANCE_TERMINATING</code> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DescribeLifecycleHookTypes'), Version: z.literal('2011-01-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLifecycleHookTypes = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLifecycleHookTypes',
    description:
      '<p>Describes the available types of lifecycle hooks.</p> <p>The following hook types are supported:</p> <ul> <li> <p> <code>autoscaling:EC2_INSTANCE_LAUNCHING</code> </p> </li> <li> <p> <code>autoscaling:EC2_INSTANCE_TERMINATING</code> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DescribeLifecycleHookTypes'), Version: z.literal('2011-01-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
