import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      ScheduledUpdateGroupActions: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ScheduledUpdateGroupActionRequestSchema),
      ),
      Action: v.literal('BatchPutScheduledUpdateGroupAction'),
      Version: v.literal('2011-01-01'),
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
    v.object({
      Action: v.literal('BatchPutScheduledUpdateGroupAction'),
      Version: v.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
