import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionStartDBInstanceAutomatedBackupsReplication = os
  .route({
    method: 'GET',
    path: '/#Action=StartDBInstanceAutomatedBackupsReplication',
    description:
      '<p>Enables replication of automated backups to a different Amazon Web Services Region.</p> <p>This command doesn\'t apply to RDS Custom.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReplicateBackups.html"> Replicating Automated Backups to Another Amazon Web Services Region</a> in the <i>Amazon RDS User Guide.</i> </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SourceDBInstanceArn: z.string(),
      BackupRetentionPeriod: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      KmsKeyId: z.string().exactOptional(),
      PreSignedUrl: z.string().exactOptional(),
      Action: z.literal('StartDBInstanceAutomatedBackupsReplication'),
      Version: z.literal('2014-10-31'),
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
    z.object({
      Action: z.literal('StartDBInstanceAutomatedBackupsReplication'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
