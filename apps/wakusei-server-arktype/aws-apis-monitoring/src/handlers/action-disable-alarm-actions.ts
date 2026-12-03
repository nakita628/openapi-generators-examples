import { os } from '@orpc/server'
import { type } from 'arktype'
import { AlarmNameSchema } from '../components'

export const getActionDisableAlarmActions = os
  .route({
    method: 'GET',
    path: '/#Action=DisableAlarmActions',
    description:
      "Disables the actions for the specified alarms. When an alarm's actions are disabled, the alarm actions do not execute when the alarm state changes.",
    successDescription: 'Success',
  })
  .input(
    type({
      AlarmNames: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AlarmNameSchema).array()).and(type('unknown[] <= 100')),
      ),
      Action: type("'DisableAlarmActions'"),
      Version: type("'2010-08-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisableAlarmActions = os
  .route({
    method: 'POST',
    path: '/#Action=DisableAlarmActions',
    description:
      "Disables the actions for the specified alarms. When an alarm's actions are disabled, the alarm actions do not execute when the alarm state changes.",
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DisableAlarmActions'"), Version: type("'2010-08-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
