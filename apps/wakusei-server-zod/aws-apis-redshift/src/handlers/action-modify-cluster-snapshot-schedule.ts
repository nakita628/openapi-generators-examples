import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyClusterSnapshotSchedule = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyClusterSnapshotSchedule',
    description: 'Modifies a snapshot schedule for a cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647),
      ScheduleIdentifier: z.string().max(2147483647).exactOptional(),
      DisassociateSchedule: z.stringbool().exactOptional(),
      Action: z.literal('ModifyClusterSnapshotSchedule'),
      Version: z.literal('2012-12-01'),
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
    z.object({
      Action: z.literal('ModifyClusterSnapshotSchedule'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
