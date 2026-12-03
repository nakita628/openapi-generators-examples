import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionSetInstanceHealth = os
  .route({
    method: 'GET',
    path: '/#Action=SetInstanceHealth',
    description:
      '<p>Sets the health status of the specified instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/healthcheck.html">Health checks for Auto Scaling instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19)),
      HealthStatus: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
      ShouldRespectGracePeriod: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('SetInstanceHealth'),
      Version: v.literal('2011-01-01'),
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
  .input(v.object({ Action: v.literal('SetInstanceHealth'), Version: v.literal('2011-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
