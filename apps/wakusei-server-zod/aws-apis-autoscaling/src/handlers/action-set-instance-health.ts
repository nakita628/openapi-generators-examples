import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionSetInstanceHealth = os
  .route({
    method: 'GET',
    path: '/#Action=SetInstanceHealth',
    description:
      '<p>Sets the health status of the specified instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/healthcheck.html">Health checks for Auto Scaling instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceId: z.string().min(1).max(19),
      HealthStatus: z.string().min(1).max(32),
      ShouldRespectGracePeriod: z.stringbool().exactOptional(),
      Action: z.literal('SetInstanceHealth'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetInstanceHealth = os
  .route({
    method: 'POST',
    path: '/#Action=SetInstanceHealth',
    description:
      '<p>Sets the health status of the specified instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/healthcheck.html">Health checks for Auto Scaling instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('SetInstanceHealth'), Version: z.literal('2011-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
