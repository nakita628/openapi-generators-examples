import { os } from '@orpc/server'
import * as z from 'zod'
import { XmlStringMaxLen255Schema } from '../components'

export const getActionBatchDeleteScheduledAction = os
  .route({
    method: 'GET',
    path: '/#Action=BatchDeleteScheduledAction',
    description: 'Deletes one or more scheduled actions for the specified Auto Scaling group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AutoScalingGroupName: z.string().min(1).max(255),
      ScheduledActionNames: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen255Schema),
      ),
      Action: z.literal('BatchDeleteScheduledAction'),
      Version: z.literal('2011-01-01'),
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
  .input(
    z.object({ Action: z.literal('BatchDeleteScheduledAction'), Version: z.literal('2011-01-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
