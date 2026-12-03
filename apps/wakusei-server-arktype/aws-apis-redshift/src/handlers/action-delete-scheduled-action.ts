import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteScheduledAction = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteScheduledAction',
    description: 'Deletes a scheduled action. ',
    successDescription: 'Success',
  })
  .input(
    type({
      ScheduledActionName: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'DeleteScheduledAction'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteScheduledAction = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteScheduledAction',
    description: 'Deletes a scheduled action. ',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteScheduledAction'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
