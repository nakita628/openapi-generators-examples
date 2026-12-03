import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionModifySnapshotSchedule = os
  .route({
    method: 'GET',
    path: '/#Action=ModifySnapshotSchedule',
    description:
      'Modifies a snapshot schedule. Any schedule associated with a cluster is modified asynchronously.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ScheduleIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      ScheduleDefinitions: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
      Action: v.literal('ModifySnapshotSchedule'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifySnapshotSchedule = os
  .route({
    method: 'POST',
    path: '/#Action=ModifySnapshotSchedule',
    description:
      'Modifies a snapshot schedule. Any schedule associated with a cluster is modified asynchronously.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('ModifySnapshotSchedule'), Version: v.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
