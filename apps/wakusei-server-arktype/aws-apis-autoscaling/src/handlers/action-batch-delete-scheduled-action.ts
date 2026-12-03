import { os } from '@orpc/server'
import { type } from 'arktype'
import { XmlStringMaxLen255Schema } from '../components'

export const getActionBatchDeleteScheduledAction = os
  .route({
    method: 'GET',
    path: '/#Action=BatchDeleteScheduledAction',
    description: 'Deletes one or more scheduled actions for the specified Auto Scaling group.',
    successDescription: 'Success',
  })
  .input(
    type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ScheduledActionNames: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      Action: type("'BatchDeleteScheduledAction'"),
      Version: type("'2011-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionBatchDeleteScheduledAction = os
  .route({
    method: 'POST',
    path: '/#Action=BatchDeleteScheduledAction',
    description: 'Deletes one or more scheduled actions for the specified Auto Scaling group.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'BatchDeleteScheduledAction'"), Version: type("'2011-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
