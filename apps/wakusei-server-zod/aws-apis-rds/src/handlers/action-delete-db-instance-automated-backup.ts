import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteDBInstanceAutomatedBackup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBInstanceAutomatedBackup',
    description:
      'Deletes automated backups using the <code>DbiResourceId</code> value of the source DB instance or the Amazon Resource Name (ARN) of the automated backups.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DbiResourceId: z.string().exactOptional(),
      DBInstanceAutomatedBackupsArn: z.string().exactOptional(),
      Action: z.literal('DeleteDBInstanceAutomatedBackup'),
      Version: z.literal('2014-10-31'),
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
    z.object({
      Action: z.literal('DeleteDBInstanceAutomatedBackup'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
