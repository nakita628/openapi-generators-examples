import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteNotificationConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNotificationConfiguration',
    description: 'Deletes the specified notification.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AutoScalingGroupName: z.string().min(1).max(255),
      TopicARN: z.string().min(1).max(255),
      Action: z.literal('DeleteNotificationConfiguration'),
      Version: z.literal('2011-01-01'),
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
    z.object({
      Action: z.literal('DeleteNotificationConfiguration'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
