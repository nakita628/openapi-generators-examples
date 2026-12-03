import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDisableSnapshotCopy = os
  .route({
    method: 'GET',
    path: '/#Action=DisableSnapshotCopy',
    description:
      '<p>Disables the automatic copying of snapshots from one region to another region for a specified cluster.</p> <p>If your cluster and its snapshots are encrypted using an encrypted symmetric key from Key Management Service, use <a>DeleteSnapshotCopyGrant</a> to delete the grant that grants Amazon Redshift permission to the key in the destination region. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647),
      Action: z.literal('DisableSnapshotCopy'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisableSnapshotCopy = os
  .route({
    method: 'POST',
    path: '/#Action=DisableSnapshotCopy',
    description:
      '<p>Disables the automatic copying of snapshots from one region to another region for a specified cluster.</p> <p>If your cluster and its snapshots are encrypted using an encrypted symmetric key from Key Management Service, use <a>DeleteSnapshotCopyGrant</a> to delete the grant that grants Amazon Redshift permission to the key in the destination region. </p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DisableSnapshotCopy'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
