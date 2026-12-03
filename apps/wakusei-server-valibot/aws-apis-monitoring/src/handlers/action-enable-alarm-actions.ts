import { os } from '@orpc/server'
import * as v from 'valibot'
import { AlarmNameSchema } from '../components'

export const getActionEnableAlarmActions = os
  .route({
    method: 'GET',
    path: '/#Action=EnableAlarmActions',
    description: 'Enables the actions for the specified alarms.',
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
      Action: v.literal('EnableAlarmActions'),
      Version: v.literal('2010-08-01'),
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
  .input(v.object({ Action: v.literal('EnableAlarmActions'), Version: v.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
