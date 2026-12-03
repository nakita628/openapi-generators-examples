import { os } from '@orpc/server'
import * as z from 'zod'
import { XmlStringMaxLen19Schema } from '../components'

export const getActionSetInstanceProtection = os
  .route({
    method: 'GET',
    path: '/#Action=SetInstanceProtection',
    description:
      '<p>Updates the instance protection settings of the specified instances. This operation cannot be called on instances in a warm pool.</p> <p>For more information about preventing instances that are part of an Auto Scaling group from terminating on scale in, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-instance-protection.html">Using instance scale-in protection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>If you exceed your maximum limit of instance IDs, which is 50 per Auto Scaling group, the call fails.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen19Schema),
      ),
      AutoScalingGroupName: z.string().min(1).max(255),
      ProtectedFromScaleIn: z.stringbool(),
      Action: z.literal('SetInstanceProtection'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetInstanceProtection = os
  .route({
    method: 'POST',
    path: '/#Action=SetInstanceProtection',
    description:
      '<p>Updates the instance protection settings of the specified instances. This operation cannot be called on instances in a warm pool.</p> <p>For more information about preventing instances that are part of an Auto Scaling group from terminating on scale in, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-instance-protection.html">Using instance scale-in protection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>If you exceed your maximum limit of instance IDs, which is 50 per Auto Scaling group, the call fails.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('SetInstanceProtection'), Version: z.literal('2011-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
