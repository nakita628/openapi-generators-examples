import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteNotificationConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNotificationConfiguration',
    description: 'Deletes the specified notification.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      TopicARN: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      Action: v.literal('DeleteNotificationConfiguration'),
      Version: v.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNotificationConfiguration = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNotificationConfiguration',
    description: 'Deletes the specified notification.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeleteNotificationConfiguration'),
      Version: v.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
