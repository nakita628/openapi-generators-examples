import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyClusterSnapshotSchedule = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyClusterSnapshotSchedule',
    description: 'Modifies a snapshot schedule for a cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      ScheduleIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      DisassociateSchedule: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifyClusterSnapshotSchedule'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyClusterSnapshotSchedule = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyClusterSnapshotSchedule',
    description: 'Modifies a snapshot schedule for a cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('ModifyClusterSnapshotSchedule'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
