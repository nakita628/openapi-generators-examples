import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteNotificationConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNotificationConfiguration',
    description: 'Deletes the specified notification.',
    successDescription: 'Success',
  })
  .input(
    type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      TopicARN: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: type("'DeleteNotificationConfiguration'"),
      Version: type("'2011-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNotificationConfiguration = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNotificationConfiguration',
    description: 'Deletes the specified notification.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteNotificationConfiguration'"), Version: type("'2011-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
