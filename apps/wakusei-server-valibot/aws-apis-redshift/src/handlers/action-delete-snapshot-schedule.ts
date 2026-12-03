import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteSnapshotSchedule = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteSnapshotSchedule',
    description: 'Deletes a snapshot schedule.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ScheduleIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('DeleteSnapshotSchedule'),
      Version: v.literal('2012-12-01'),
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
    v.object({ Action: v.literal('DeleteSnapshotSchedule'), Version: v.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
