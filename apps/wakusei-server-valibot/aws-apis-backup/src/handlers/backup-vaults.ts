import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BackupVaultEventSchema,
  CreateBackupVaultOutputSchema,
  DescribeBackupVaultOutputSchema,
  DescribeRecoveryPointOutputSchema,
  GetBackupVaultAccessPolicyOutputSchema,
  GetBackupVaultNotificationsOutputSchema,
  GetRecoveryPointRestoreMetadataOutputSchema,
  ListBackupVaultsOutputSchema,
  ListRecoveryPointsByBackupVaultOutputSchema,
  LongSchema,
  TagValueSchema,
  UpdateRecoveryPointLifecycleOutputSchema,
} from '../components'

export const getBackupVaultsBackupVaultName = os
  .route({
    method: 'GET',
    path: '/backup-vaults/{backupVaultName}',
    description: 'Returns metadata about a backup vault specified by its name.',
    successDescription: 'Success',
  })
  .input(v.object({ backupVaultName: v.string() }))
  .output(DescribeBackupVaultOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBackupVaultsBackupVaultName = os
  .route({
    method: 'PUT',
    path: '/backup-vaults/{backupVaultName}',
    description:
      '<p>Creates a logical container where backups are stored. A <code>CreateBackupVault</code> request includes a name, optionally one or more resource tags, an encryption key, and a request ID.</p> <note> <p>Do not include sensitive data, such as passport numbers, in the name of a backup vault.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      backupVaultName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_]{2,50}$/)),
      BackupVaultTags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'Metadata that you can assign to help organize the resources that you create. Each tag is a key-value pair.',
          ),
        ),
      ),
      EncryptionKeyArn: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
          ),
        ),
      ),
      CreatorRequestId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
          ),
        ),
      ),
    }),
  )
  .output(CreateBackupVaultOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBackupVaultsBackupVaultName = os
  .route({
    method: 'DELETE',
    path: '/backup-vaults/{backupVaultName}',
    description:
      'Deletes the backup vault identified by its name. A vault can be deleted only if it is empty.',
    successDescription: 'Success',
  })
  .input(v.object({ backupVaultName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBackupVaultsBackupVaultNameAccessPolicy = os
  .route({
    method: 'GET',
    path: '/backup-vaults/{backupVaultName}/access-policy',
    description:
      'Returns the access policy document that is associated with the named backup vault.',
    successDescription: 'Success',
  })
  .input(v.object({ backupVaultName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_]{2,50}$/)) }))
  .output(GetBackupVaultAccessPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBackupVaultsBackupVaultNameAccessPolicy = os
  .route({
    method: 'PUT',
    path: '/backup-vaults/{backupVaultName}/access-policy',
    description:
      'Sets a resource-based policy that is used to manage access permissions on the target backup vault. Requires a backup vault name and an access policy document in JSON format.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      backupVaultName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_]{2,50}$/)),
      Policy: v.optional(
        v.pipe(
          v.string(),
          v.description('The backup vault access policy document in JSON format.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBackupVaultsBackupVaultNameAccessPolicy = os
  .route({
    method: 'DELETE',
    path: '/backup-vaults/{backupVaultName}/access-policy',
    description: 'Deletes the policy document that manages permissions on a backup vault.',
    successDescription: 'Success',
  })
  .input(v.object({ backupVaultName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_]{2,50}$/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBackupVaultsBackupVaultNameVaultLock = os
  .route({
    method: 'PUT',
    path: '/backup-vaults/{backupVaultName}/vault-lock',
    description:
      '<p>Applies Backup Vault Lock to a backup vault, preventing attempts to delete any recovery point stored in or created in a backup vault. Vault Lock also prevents attempts to update the lifecycle policy that controls the retention period of any recovery point currently stored in a backup vault. If specified, Vault Lock enforces a minimum and maximum retention period for future backup and copy jobs that target a backup vault.</p> <note> <p>Backup Vault Lock has been assessed by Cohasset Associates for use in environments that are subject to SEC 17a-4, CFTC, and FINRA regulations. For more information about how Backup Vault Lock relates to these regulations, see the <a href="samples/cohassetreport.zip">Cohasset Associates Compliance Assessment.</a> </p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      backupVaultName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_]{2,50}$/)),
      MinRetentionDays: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "<p>The Backup Vault Lock configuration that specifies the minimum retention period that the vault retains its recovery points. This setting can be useful if, for example, your organization's policies require you to retain certain data for at least seven years (2555 days).</p> <p>If this parameter is not specified, Vault Lock will not enforce a minimum retention period.</p> <p>If this parameter is specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or longer than the minimum retention period. If the job's retention period is shorter than that minimum retention period, then the vault fails that backup or copy job, and you should either modify your lifecycle settings or use a different vault. The shortest minimum retention period you can specify is 1 day. Recovery points already saved in the vault prior to Vault Lock are not affected.</p>",
          ),
        ),
      ),
      MaxRetentionDays: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "<p>The Backup Vault Lock configuration that specifies the maximum retention period that the vault retains its recovery points. This setting can be useful if, for example, your organization's policies require you to destroy certain data after retaining it for four years (1460 days).</p> <p>If this parameter is not included, Vault Lock does not enforce a maximum retention period on the recovery points in the vault. If this parameter is included without a value, Vault Lock will not enforce a maximum retention period.</p> <p>If this parameter is specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or shorter than the maximum retention period. If the job's retention period is longer than that maximum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. The longest maximum retention period you can specify is 36500 days (approximately 100 years). Recovery points already saved in the vault prior to Vault Lock are not affected.</p>",
          ),
        ),
      ),
      ChangeableForDays: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '<p>The Backup Vault Lock configuration that specifies the number of days before the lock date. For example, setting <code>ChangeableForDays</code> to 30 on Jan. 1, 2022 at 8pm UTC will set the lock date to Jan. 31, 2022 at 8pm UTC.</p> <p>Backup enforces a 72-hour cooling-off period before Vault Lock takes effect and becomes immutable. Therefore, you must set <code>ChangeableForDays</code> to 3 or greater.</p> <p>Before the lock date, you can delete Vault Lock from the vault using <code>DeleteBackupVaultLockConfiguration</code> or change the Vault Lock configuration using <code>PutBackupVaultLockConfiguration</code>. On and after the lock date, the Vault Lock becomes immutable and cannot be changed or deleted.</p> <p>If this parameter is not specified, you can delete Vault Lock from the vault using <code>DeleteBackupVaultLockConfiguration</code> or change the Vault Lock configuration using <code>PutBackupVaultLockConfiguration</code> at any time.</p>',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBackupVaultsBackupVaultNameVaultLock = os
  .route({
    method: 'DELETE',
    path: '/backup-vaults/{backupVaultName}/vault-lock',
    description:
      '<p>Deletes Backup Vault Lock from a backup vault specified by a backup vault name.</p> <p>If the Vault Lock configuration is immutable, then you cannot delete Vault Lock using API operations, and you will receive an <code>InvalidRequestException</code> if you attempt to do so. For more information, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html">Vault Lock</a> in the <i>Backup Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ backupVaultName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_]{2,50}$/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBackupVaultsBackupVaultNameNotificationConfiguration = os
  .route({
    method: 'GET',
    path: '/backup-vaults/{backupVaultName}/notification-configuration',
    description: 'Returns event notifications for the specified backup vault.',
    successDescription: 'Success',
  })
  .input(v.object({ backupVaultName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_]{2,50}$/)) }))
  .output(GetBackupVaultNotificationsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBackupVaultsBackupVaultNameNotificationConfiguration = os
  .route({
    method: 'PUT',
    path: '/backup-vaults/{backupVaultName}/notification-configuration',
    description: 'Turns on notifications on a backup vault for the specified topic and events.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      backupVaultName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_]{2,50}$/)),
      SNSTopicArn: v.pipe(
        v.string(),
        v.description(
          'The Amazon Resource Name (ARN) that specifies the topic for a backup vault’s events; for example, <code>arn:aws:sns:us-west-2:111122223333:MyVaultTopic</code>.',
        ),
      ),
      BackupVaultEvents: v.pipe(
        v.array(BackupVaultEventSchema),
        v.description(
          '<p>An array of events that indicate the status of jobs to back up resources to the backup vault.</p> <p>For common use cases and code samples, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/sns-notifications.html">Using Amazon SNS to track Backup events</a>.</p> <p>The following events are supported:</p> <ul> <li> <p> <code>BACKUP_JOB_STARTED</code> | <code>BACKUP_JOB_COMPLETED</code> </p> </li> <li> <p> <code>COPY_JOB_STARTED</code> | <code>COPY_JOB_SUCCESSFUL</code> | <code>COPY_JOB_FAILED</code> </p> </li> <li> <p> <code>RESTORE_JOB_STARTED</code> | <code>RESTORE_JOB_COMPLETED</code> | <code>RECOVERY_POINT_MODIFIED</code> </p> </li> <li> <p> <code>S3_BACKUP_OBJECT_FAILED</code> | <code>S3_RESTORE_OBJECT_FAILED</code> </p> </li> </ul> <note> <p>The list below shows items that are deprecated events (for reference) and are no longer in use. They are no longer supported and will not return statuses or notifications. Refer to the list above for current supported events.</p> </note>',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBackupVaultsBackupVaultNameNotificationConfiguration = os
  .route({
    method: 'DELETE',
    path: '/backup-vaults/{backupVaultName}/notification-configuration',
    description: 'Deletes event notifications for the specified backup vault.',
    successDescription: 'Success',
  })
  .input(v.object({ backupVaultName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_]{2,50}$/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArn = os
  .route({
    method: 'GET',
    path: '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}',
    description:
      'Returns metadata associated with a recovery point, including ID, status, encryption, and lifecycle.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      backupVaultName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_]{2,50}$/)),
      recoveryPointArn: v.string(),
    }),
  )
  .output(DescribeRecoveryPointOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArn = os
  .route({
    method: 'POST',
    path: '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}',
    description:
      '<p>Sets the transition lifecycle of a recovery point.</p> <p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p> <p>This operation does not support continuous backups.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      backupVaultName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_]{2,50}$/)),
      recoveryPointArn: v.string(),
      Lifecycle: v.optional(
        v.pipe(
          v.partial(
            v.object({
              MoveToColdStorageAfterDays: v.intersect([
                LongSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies the number of days after creation that a recovery point is moved to cold storage.',
                  ),
                ),
              ]),
              DeleteAfterDays: v.intersect([
                LongSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies the number of days after creation that a recovery point is deleted. Must be greater than 90 days plus <code>MoveToColdStorageAfterDays</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>Contains an array of <code>Transition</code> objects specifying how long in days before a recovery point transitions to cold storage or is deleted.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, on the console, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
          ),
        ),
      ),
    }),
  )
  .output(UpdateRecoveryPointLifecycleOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArn = os
  .route({
    method: 'DELETE',
    path: '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}',
    description:
      '<p>Deletes the recovery point specified by a recovery point ID.</p> <p>If the recovery point ID belongs to a continuous backup, calling this endpoint deletes the existing continuous backup and stops future continuous backup.</p> <p>When an IAM role\'s permissions are insufficient to call this API, the service sends back an HTTP 200 response with an empty HTTP body, but the recovery point is not deleted. Instead, it enters an <code>EXPIRED</code> state.</p> <p> <code>EXPIRED</code> recovery points can be deleted with this API once the IAM role has the <code>iam:CreateServiceLinkedRole</code> action. To learn more about adding this role, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/deleting-backups.html#deleting-backups-troubleshooting"> Troubleshooting manual deletions</a>.</p> <p>If the user or role is deleted or the permission within the role is removed, the deletion will not be successful and will enter an <code>EXPIRED</code> state.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      backupVaultName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_]{2,50}$/)),
      recoveryPointArn: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnDisassociate = os
  .route({
    method: 'POST',
    path: '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}/disassociate',
    description:
      '<p>Deletes the specified continuous backup recovery point from Backup and releases control of that continuous backup to the source service, such as Amazon RDS. The source service will continue to create and retain continuous backups using the lifecycle that you specified in your original backup plan.</p> <p>Does not support snapshot backup recovery points.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      backupVaultName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_]{2,50}$/)),
      recoveryPointArn: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnParentAssociation = os
  .route({
    method: 'DELETE',
    path: '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}/parentAssociation',
    description:
      'This action to a specific child (nested) recovery point removes the relationship between the specified recovery point and its parent (composite) recovery point.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      backupVaultName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_]{2,50}$/)),
      recoveryPointArn: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadata = os
  .route({
    method: 'GET',
    path: '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}/restore-metadata',
    description: 'Returns a set of metadata key-value pairs that were used to create the backup.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      backupVaultName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_]{2,50}$/)),
      recoveryPointArn: v.string(),
    }),
  )
  .output(GetRecoveryPointRestoreMetadataOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBackupVaults = os
  .route({
    method: 'GET',
    path: '/backup-vaults/',
    description:
      'Returns a list of recovery point storage containers along with information about them.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListBackupVaultsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBackupVaultsBackupVaultNameRecoveryPoints = os
  .route({
    method: 'GET',
    path: '/backup-vaults/{backupVaultName}/recovery-points/',
    description: 'Returns detailed information about the recovery points stored in a backup vault.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      backupVaultName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_]{2,50}$/)),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      resourceArn: v.optional(v.string()),
      resourceType: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_\.]{1,50}$/))),
      backupPlanId: v.optional(v.string()),
      createdBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      parentRecoveryPointArn: v.optional(v.string()),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListRecoveryPointsByBackupVaultOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
