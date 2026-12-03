import { os } from '@orpc/server'
import * as v from 'valibot'
import { XmlStringMaxLen255Schema } from '../components'

export const getActionBatchDeleteScheduledAction = os
  .route({
    method: 'GET',
    path: '/#Action=BatchDeleteScheduledAction',
    description: 'Deletes one or more scheduled actions for the specified Auto Scaling group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      ScheduledActionNames: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen255Schema),
      ),
      Action: v.literal('BatchDeleteScheduledAction'),
      Version: v.literal('2011-01-01'),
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
    v.object({ Action: v.literal('BatchDeleteScheduledAction'), Version: v.literal('2011-01-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
