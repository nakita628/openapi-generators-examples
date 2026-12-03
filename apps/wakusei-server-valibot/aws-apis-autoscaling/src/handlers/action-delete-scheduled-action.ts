import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteScheduledAction = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteScheduledAction',
    description: 'Deletes the specified scheduled action.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      ScheduledActionName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      Action: v.literal('DeleteScheduledAction'),
      Version: v.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteScheduledAction = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteScheduledAction',
    description: 'Deletes the specified scheduled action.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteScheduledAction'), Version: v.literal('2011-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
