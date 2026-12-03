import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDisassociateGlobalReplicationGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateGlobalReplicationGroup',
    description:
      'Remove a secondary cluster from the Global datastore using the Global datastore name. The secondary cluster will no longer receive updates from the primary cluster, but will remain as a standalone cluster in that Amazon region.',
    successDescription: 'Success',
  })
  .input(
    type({
      GlobalReplicationGroupId: type('string'),
      ReplicationGroupId: type('string'),
      ReplicationGroupRegion: type('string'),
      Action: type("'DisassociateGlobalReplicationGroup'"),
      Version: type("'2015-02-02'"),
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
    type({ Action: type("'DisassociateGlobalReplicationGroup'"), Version: type("'2015-02-02'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
