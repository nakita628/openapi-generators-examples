import { os } from '@orpc/server'
import * as z from 'zod'
import { ScheduledUpdateGroupActionRequestSchema } from '../components'

export const getActionBatchPutScheduledUpdateGroupAction = os
  .route({
    method: 'GET',
    path: '/#Action=BatchPutScheduledUpdateGroupAction',
    description:
      'Creates or updates one or more scheduled scaling actions for an Auto Scaling group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AutoScalingGroupName: z.string().min(1).max(255),
      ScheduledUpdateGroupActions: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ScheduledUpdateGroupActionRequestSchema),
      ),
      Action: z.literal('BatchPutScheduledUpdateGroupAction'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionBatchPutScheduledUpdateGroupAction = os
  .route({
    method: 'POST',
    path: '/#Action=BatchPutScheduledUpdateGroupAction',
    description:
      'Creates or updates one or more scheduled scaling actions for an Auto Scaling group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('BatchPutScheduledUpdateGroupAction'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
