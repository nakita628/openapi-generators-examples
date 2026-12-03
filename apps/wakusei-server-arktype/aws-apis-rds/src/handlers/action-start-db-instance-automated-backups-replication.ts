import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionStartDBInstanceAutomatedBackupsReplication = os
  .route({
    method: 'GET',
    path: '/#Action=StartDBInstanceAutomatedBackupsReplication',
    description:
      '<p>Enables replication of automated backups to a different Amazon Web Services Region.</p> <p>This command doesn\'t apply to RDS Custom.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReplicateBackups.html"> Replicating Automated Backups to Another Amazon Web Services Region</a> in the <i>Amazon RDS User Guide.</i> </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      SourceDBInstanceArn: type('string'),
      'BackupRetentionPeriod?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'KmsKeyId?': type('string'),
      'PreSignedUrl?': type('string'),
      Action: type("'StartDBInstanceAutomatedBackupsReplication'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionStartDBInstanceAutomatedBackupsReplication = os
  .route({
    method: 'POST',
    path: '/#Action=StartDBInstanceAutomatedBackupsReplication',
    description:
      '<p>Enables replication of automated backups to a different Amazon Web Services Region.</p> <p>This command doesn\'t apply to RDS Custom.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReplicateBackups.html"> Replicating Automated Backups to Another Amazon Web Services Region</a> in the <i>Amazon RDS User Guide.</i> </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'StartDBInstanceAutomatedBackupsReplication'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
