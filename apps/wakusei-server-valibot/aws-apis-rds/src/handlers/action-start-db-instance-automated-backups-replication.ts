import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionStartDBInstanceAutomatedBackupsReplication = os
  .route({
    method: 'GET',
    path: '/#Action=StartDBInstanceAutomatedBackupsReplication',
    description:
      '<p>Enables replication of automated backups to a different Amazon Web Services Region.</p> <p>This command doesn\'t apply to RDS Custom.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReplicateBackups.html"> Replicating Automated Backups to Another Amazon Web Services Region</a> in the <i>Amazon RDS User Guide.</i> </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SourceDBInstanceArn: v.string(),
      BackupRetentionPeriod: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      KmsKeyId: v.optional(v.string()),
      PreSignedUrl: v.optional(v.string()),
      Action: v.literal('StartDBInstanceAutomatedBackupsReplication'),
      Version: v.literal('2014-10-31'),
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
    v.object({
      Action: v.literal('StartDBInstanceAutomatedBackupsReplication'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
