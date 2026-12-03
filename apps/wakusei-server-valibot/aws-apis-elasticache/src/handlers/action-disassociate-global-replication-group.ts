import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDisassociateGlobalReplicationGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateGlobalReplicationGroup',
    description:
      'Remove a secondary cluster from the Global datastore using the Global datastore name. The secondary cluster will no longer receive updates from the primary cluster, but will remain as a standalone cluster in that Amazon region.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GlobalReplicationGroupId: v.string(),
      ReplicationGroupId: v.string(),
      ReplicationGroupRegion: v.string(),
      Action: v.literal('DisassociateGlobalReplicationGroup'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisassociateGlobalReplicationGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DisassociateGlobalReplicationGroup',
    description:
      'Remove a secondary cluster from the Global datastore using the Global datastore name. The secondary cluster will no longer receive updates from the primary cluster, but will remain as a standalone cluster in that Amazon region.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DisassociateGlobalReplicationGroup'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
