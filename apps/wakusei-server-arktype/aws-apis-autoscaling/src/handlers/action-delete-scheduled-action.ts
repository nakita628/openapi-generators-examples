import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteScheduledAction = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteScheduledAction',
    description: 'Deletes the specified scheduled action.',
    successDescription: 'Success',
  })
  .input(
    type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ScheduledActionName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: type("'DeleteScheduledAction'"),
      Version: type("'2011-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteScheduledAction = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteScheduledAction',
    description: 'Deletes the specified scheduled action.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteScheduledAction'"), Version: type("'2011-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
