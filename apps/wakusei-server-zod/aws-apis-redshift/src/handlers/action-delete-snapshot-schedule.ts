import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteSnapshotSchedule = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteSnapshotSchedule',
    description: 'Deletes a snapshot schedule.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ScheduleIdentifier: z.string().max(2147483647),
      Action: z.literal('DeleteSnapshotSchedule'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteSnapshotSchedule = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteSnapshotSchedule',
    description: 'Deletes a snapshot schedule.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeleteSnapshotSchedule'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
