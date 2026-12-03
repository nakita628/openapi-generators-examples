import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BackupOptionValueSchema,
  DescribeBackupJobOutputSchema,
  ListBackupJobsOutputSchema,
  LongSchema,
  StartBackupJobOutputSchema,
  TagValueSchema,
} from '../components'

export const getBackupJobsBackupJobId = os
  .route({
    method: 'GET',
    path: '/backup-jobs/{backupJobId}',
    description: 'Returns backup job details for the specified <code>BackupJobId</code>.',
    successDescription: 'Success',
  })
  .input(z.object({ backupJobId: z.string() }))
  .output(DescribeBackupJobOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackupJobsBackupJobId = os
  .route({
    method: 'POST',
    path: '/backup-jobs/{backupJobId}',
    description:
      '<p>Attempts to cancel a job to create a one-time backup of a resource.</p> <p>This action is not supported for the following services: Amazon FSx for Windows File Server, Amazon FSx for Lustre, FSx for ONTAP , Amazon FSx for OpenZFS, Amazon DocumentDB (with MongoDB compatibility), Amazon RDS, Amazon Aurora, and Amazon Neptune.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ backupJobId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBackupJobs = os
  .route({
    method: 'GET',
    path: '/backup-jobs/',
    description:
      'Returns a list of existing backup jobs for an authenticated account for the last 30 days. For a longer period of time, consider using these <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/monitoring.html">monitoring tools</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      resourceArn: z.string().exactOptional(),
      state: z
        .enum([
          'CREATED',
          'PENDING',
          'RUNNING',
          'ABORTING',
          'ABORTED',
          'COMPLETED',
          'FAILED',
          'EXPIRED',
          'PARTIAL',
        ])
        .exactOptional(),
      backupVaultName: z
        .string()
        .regex(/^[a-zA-Z0-9\-\_]{2,50}$/)
        .exactOptional(),
      createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
      createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
      resourceType: z
        .string()
        .regex(/^[a-zA-Z0-9\-\_\.]{1,50}$/)
        .exactOptional(),
      accountId: z
        .string()
        .regex(/^[0-9]{12}$/)
        .exactOptional(),
      completeAfter: z.iso.datetime({ offset: true }).exactOptional(),
      completeBefore: z.iso.datetime({ offset: true }).exactOptional(),
      parentJobId: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListBackupJobsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBackupJobs = os
  .route({
    method: 'PUT',
    path: '/backup-jobs',
    description: 'Starts an on-demand backup job for the specified resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      BackupVaultName: z
        .string()
        .regex(/^[a-zA-Z0-9\-\_]{2,50}$/)
        .meta({
          description:
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
      ResourceArn: z
        .string()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
      IamRoleArn: z
        .string()
        .meta({
          description:
            'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
        }),
      IdempotencyToken: z
        .string()
        .meta({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartBackupJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        })
        .exactOptional(),
      StartWindowMinutes: z
        .int()
        .meta({
          description:
            "A value in minutes after a backup is scheduled before a job will be canceled if it doesn't start successfully. This value is optional, and the default is 8 hours. If this value is included, it must be at least 60 minutes to avoid errors.",
        })
        .exactOptional(),
      CompleteWindowMinutes: z
        .int()
        .meta({
          description:
            'A value in minutes during which a successfully started backup must complete, or else Backup will cancel the job. This value is optional. This value begins counting down from when the backup was scheduled. It does not add additional time for <code>StartWindowMinutes</code>, or if the backup started later than scheduled.',
        })
        .exactOptional(),
      Lifecycle: z
        .object({
          MoveToColdStorageAfterDays: z
            .intersection(
              LongSchema,
              z
                .any()
                .meta({
                  description:
                    'Specifies the number of days after creation that a recovery point is moved to cold storage.',
                }),
            )
            .exactOptional(),
          DeleteAfterDays: z
            .intersection(
              LongSchema,
              z
                .any()
                .meta({
                  description:
                    'Specifies the number of days after creation that a recovery point is deleted. Must be greater than 90 days plus <code>MoveToColdStorageAfterDays</code>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '<p>Contains an array of <code>Transition</code> objects specifying how long in days before a recovery point transitions to cold storage or is deleted.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, on the console, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
        })
        .exactOptional(),
      RecoveryPointTags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair.',
        })
        .exactOptional(),
      BackupOptions: z
        .record(z.string(), BackupOptionValueSchema)
        .meta({
          description:
            '<p>Specifies the backup option for a selected resource. This option is only available for Windows Volume Shadow Copy Service (VSS) backup jobs.</p> <p>Valid values: Set to <code>"WindowsVSS":"enabled"</code> to enable the <code>WindowsVSS</code> backup option and create a Windows VSS backup. Set to <code>"WindowsVSS""disabled"</code> to create a regular backup. The <code>WindowsVSS</code> option is not enabled by default.</p>',
        })
        .exactOptional(),
    }),
  )
  .output(StartBackupJobOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
