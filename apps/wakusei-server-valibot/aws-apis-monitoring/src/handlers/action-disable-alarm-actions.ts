import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      AlarmNames: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AlarmNameSchema),
        v.maxLength(100),
      ),
      Action: v.literal('DisableAlarmActions'),
      Version: v.literal('2010-08-01'),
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
  .input(v.object({ Action: v.literal('DisableAlarmActions'), Version: v.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
