import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifySnapshotCopyRetentionPeriod = os
  .route({
    method: 'GET',
    path: '/#Action=ModifySnapshotCopyRetentionPeriod',
    description:
      'Modifies the number of days to retain snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region. By default, this operation only changes the retention period of copied automated snapshots. The retention periods for both new and existing copied automated snapshots are updated with the new retention period. You can set the manual option to change only the retention periods of copied manual snapshots. If you set this option, only newly copied manual snapshots have the new retention period. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647),
      RetentionPeriod: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      Manual: z.stringbool().exactOptional(),
      Action: z.literal('ModifySnapshotCopyRetentionPeriod'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifySnapshotCopyRetentionPeriod = os
  .route({
    method: 'POST',
    path: '/#Action=ModifySnapshotCopyRetentionPeriod',
    description:
      'Modifies the number of days to retain snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region. By default, this operation only changes the retention period of copied automated snapshots. The retention periods for both new and existing copied automated snapshots are updated with the new retention period. You can set the manual option to change only the retention periods of copied manual snapshots. If you set this option, only newly copied manual snapshots have the new retention period. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifySnapshotCopyRetentionPeriod'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
