import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteScheduledAction = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteScheduledAction',
    description: 'Deletes a scheduled action. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ScheduledActionName: z.string().max(2147483647),
      Action: z.literal('DeleteScheduledAction'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteScheduledAction = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteScheduledAction',
    description: 'Deletes a scheduled action. ',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteScheduledAction'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
