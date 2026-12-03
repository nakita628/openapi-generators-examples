import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteScheduledAction = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteScheduledAction',
    description: 'Deletes the specified scheduled action.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AutoScalingGroupName: z.string().min(1).max(255),
      ScheduledActionName: z.string().min(1).max(255),
      Action: z.literal('DeleteScheduledAction'),
      Version: z.literal('2011-01-01'),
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
  .input(z.object({ Action: z.literal('DeleteScheduledAction'), Version: z.literal('2011-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
