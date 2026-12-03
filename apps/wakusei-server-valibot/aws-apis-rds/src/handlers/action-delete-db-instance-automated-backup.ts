import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteDBInstanceAutomatedBackup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBInstanceAutomatedBackup',
    description:
      'Deletes automated backups using the <code>DbiResourceId</code> value of the source DB instance or the Amazon Resource Name (ARN) of the automated backups.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DbiResourceId: v.optional(v.string()),
      DBInstanceAutomatedBackupsArn: v.optional(v.string()),
      Action: v.literal('DeleteDBInstanceAutomatedBackup'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDBInstanceAutomatedBackup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDBInstanceAutomatedBackup',
    description:
      'Deletes automated backups using the <code>DbiResourceId</code> value of the source DB instance or the Amazon Resource Name (ARN) of the automated backups.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeleteDBInstanceAutomatedBackup'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
