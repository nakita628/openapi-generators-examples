import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteScheduledAction = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteScheduledAction',
    description: 'Deletes a scheduled action. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ScheduledActionName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('DeleteScheduledAction'),
      Version: v.literal('2012-12-01'),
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
  .input(v.object({ Action: v.literal('DeleteScheduledAction'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
