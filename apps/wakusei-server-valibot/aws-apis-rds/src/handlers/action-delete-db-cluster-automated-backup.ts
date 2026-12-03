import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteDBClusterAutomatedBackup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBClusterAutomatedBackup',
    description:
      'Deletes automated backups using the <code>DbClusterResourceId</code> value of the source DB cluster or the Amazon Resource Name (ARN) of the automated backups.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DbClusterResourceId: v.string(),
      Action: v.literal('DeleteDBClusterAutomatedBackup'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDBClusterAutomatedBackup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDBClusterAutomatedBackup',
    description:
      'Deletes automated backups using the <code>DbClusterResourceId</code> value of the source DB cluster or the Amazon Resource Name (ARN) of the automated backups.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeleteDBClusterAutomatedBackup'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
