import { os } from '@orpc/server'
import * as v from 'valibot'
import { XmlStringMaxLen19Schema } from '../components'

export const getActionExitStandby = os
  .route({
    method: 'GET',
    path: '/#Action=ExitStandby',
    description:
      '<p>Moves the specified instances out of the standby state.</p> <p>After you put the instances back in service, the desired capacity is incremented.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-enter-exit-standby.html">Temporarily removing instances from your Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(XmlStringMaxLen19Schema),
        ),
      ),
      AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      Action: v.literal('ExitStandby'),
      Version: v.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionExitStandby = os
  .route({
    method: 'POST',
    path: '/#Action=ExitStandby',
    description:
      '<p>Moves the specified instances out of the standby state.</p> <p>After you put the instances back in service, the desired capacity is incremented.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-enter-exit-standby.html">Temporarily removing instances from your Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ExitStandby'), Version: v.literal('2011-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
