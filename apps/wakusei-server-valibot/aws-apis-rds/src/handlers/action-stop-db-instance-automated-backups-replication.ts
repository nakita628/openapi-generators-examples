import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionStopDBInstanceAutomatedBackupsReplication = os
  .route({
    method: 'GET',
    path: '/#Action=StopDBInstanceAutomatedBackupsReplication',
    description:
      '<p>Stops automated backup replication for a DB instance.</p> <p>This command doesn\'t apply to RDS Custom, Aurora MySQL, and Aurora PostgreSQL.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReplicateBackups.html"> Replicating Automated Backups to Another Amazon Web Services Region</a> in the <i>Amazon RDS User Guide.</i> </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SourceDBInstanceArn: v.string(),
      Action: v.literal('StopDBInstanceAutomatedBackupsReplication'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionStopDBInstanceAutomatedBackupsReplication = os
  .route({
    method: 'POST',
    path: '/#Action=StopDBInstanceAutomatedBackupsReplication',
    description:
      '<p>Stops automated backup replication for a DB instance.</p> <p>This command doesn\'t apply to RDS Custom, Aurora MySQL, and Aurora PostgreSQL.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReplicateBackups.html"> Replicating Automated Backups to Another Amazon Web Services Region</a> in the <i>Amazon RDS User Guide.</i> </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('StopDBInstanceAutomatedBackupsReplication'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
