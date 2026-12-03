import { os } from '@orpc/server'
import { type } from 'arktype'
import { AlarmNameSchema } from '../components'

export const getActionEnableAlarmActions = os
  .route({
    method: 'GET',
    path: '/#Action=EnableAlarmActions',
    description: 'Enables the actions for the specified alarms.',
    successDescription: 'Success',
  })
  .input(
    type({
      AlarmNames: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AlarmNameSchema).array()).and(type('unknown[] <= 100')),
      ),
      Action: type("'EnableAlarmActions'"),
      Version: type("'2010-08-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEnableAlarmActions = os
  .route({
    method: 'POST',
    path: '/#Action=EnableAlarmActions',
    description: 'Enables the actions for the specified alarms.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'EnableAlarmActions'"), Version: type("'2010-08-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
