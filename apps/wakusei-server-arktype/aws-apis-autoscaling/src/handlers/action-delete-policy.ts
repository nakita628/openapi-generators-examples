import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeletePolicy = os
  .route({
    method: 'GET',
    path: '/#Action=DeletePolicy',
    description:
      '<p>Deletes the specified scaling policy.</p> <p>Deleting either a step scaling policy or a simple scaling policy deletes the underlying alarm action, but does not delete the alarm, even if it no longer has an associated action.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/deleting-scaling-policy.html">Deleting a scaling policy</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'AutoScalingGroupName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      PolicyName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      Action: type("'DeletePolicy'"),
      Version: type("'2011-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeletePolicy = os
  .route({
    method: 'POST',
    path: '/#Action=DeletePolicy',
    description:
      '<p>Deletes the specified scaling policy.</p> <p>Deleting either a step scaling policy or a simple scaling policy deletes the underlying alarm action, but does not delete the alarm, even if it no longer has an associated action.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/deleting-scaling-policy.html">Deleting a scaling policy</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeletePolicy'"), Version: type("'2011-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
