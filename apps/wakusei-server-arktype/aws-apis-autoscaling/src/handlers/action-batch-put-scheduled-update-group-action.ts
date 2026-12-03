import { os } from '@orpc/server'
import { type } from 'arktype'
import { ScheduledUpdateGroupActionRequestSchema } from '../components'

export const getActionBatchPutScheduledUpdateGroupAction = os
  .route({
    method: 'GET',
    path: '/#Action=BatchPutScheduledUpdateGroupAction',
    description:
      'Creates or updates one or more scheduled scaling actions for an Auto Scaling group.',
    successDescription: 'Success',
  })
  .input(
    type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ScheduledUpdateGroupActions: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ScheduledUpdateGroupActionRequestSchema).array(),
      ),
      Action: type("'BatchPutScheduledUpdateGroupAction'"),
      Version: type("'2011-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionBatchPutScheduledUpdateGroupAction = os
  .route({
    method: 'POST',
    path: '/#Action=BatchPutScheduledUpdateGroupAction',
    description:
      'Creates or updates one or more scheduled scaling actions for an Auto Scaling group.',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'BatchPutScheduledUpdateGroupAction'"), Version: type("'2011-01-01'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
