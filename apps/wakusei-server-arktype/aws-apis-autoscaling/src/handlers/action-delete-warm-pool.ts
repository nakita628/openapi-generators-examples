import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteWarmPool = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteWarmPool',
    description:
      '<p>Deletes the warm pool for the specified Auto Scaling group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'ForceDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteWarmPool'"),
      Version: type("'2011-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteWarmPool = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteWarmPool',
    description:
      '<p>Deletes the warm pool for the specified Auto Scaling group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteWarmPool'"), Version: type("'2011-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
