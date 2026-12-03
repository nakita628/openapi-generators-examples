import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteDBInstanceAutomatedBackup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBInstanceAutomatedBackup',
    description:
      'Deletes automated backups using the <code>DbiResourceId</code> value of the source DB instance or the Amazon Resource Name (ARN) of the automated backups.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DbiResourceId?': type('string'),
      'DBInstanceAutomatedBackupsArn?': type('string'),
      Action: type("'DeleteDBInstanceAutomatedBackup'"),
      Version: type("'2014-10-31'"),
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
  .input(type({ Action: type("'DeleteDBInstanceAutomatedBackup'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
