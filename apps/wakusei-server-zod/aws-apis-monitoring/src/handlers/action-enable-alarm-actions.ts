import { os } from '@orpc/server'
import * as z from 'zod'
import { AlarmNameSchema } from '../components'

export const getActionEnableAlarmActions = os
  .route({
    method: 'GET',
    path: '/#Action=EnableAlarmActions',
    description: 'Enables the actions for the specified alarms.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AlarmNames: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AlarmNameSchema).max(100),
      ),
      Action: z.literal('EnableAlarmActions'),
      Version: z.literal('2010-08-01'),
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
  .input(z.object({ Action: z.literal('EnableAlarmActions'), Version: z.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
