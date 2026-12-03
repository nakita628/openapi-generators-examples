import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ScheduleIdentifier: z.string().max(2147483647),
      ScheduleDefinitions: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      ),
      Action: z.literal('ModifySnapshotSchedule'),
      Version: z.literal('2012-12-01'),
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
    z.object({ Action: z.literal('ModifySnapshotSchedule'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
