import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      AlarmNames: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AlarmNameSchema).max(100),
      ),
      Action: z.literal('DisableAlarmActions'),
      Version: z.literal('2010-08-01'),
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
  .input(z.object({ Action: z.literal('DisableAlarmActions'), Version: z.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
