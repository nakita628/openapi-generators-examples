import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AdvancedBackupSettingsSchema,
  BackupOptionValueSchema,
  BackupPlanNameSchema,
  BackupRulesInputSchema,
  BackupSelectionNameSchema,
  BackupVaultEventSchema,
  CancelLegalHoldOutputSchema,
  ConditionsSchema,
  CreateBackupPlanOutputSchema,
  CreateBackupSelectionOutputSchema,
  CreateBackupVaultOutputSchema,
  CreateFrameworkOutputSchema,
  CreateLegalHoldOutputSchema,
  CreateReportPlanOutputSchema,
  DateRangeSchema,
  DeleteBackupPlanOutputSchema,
  DescribeBackupJobOutputSchema,
  DescribeBackupVaultOutputSchema,
  DescribeCopyJobOutputSchema,
  DescribeFrameworkOutputSchema,
  DescribeGlobalSettingsOutputSchema,
  DescribeProtectedResourceOutputSchema,
  DescribeRecoveryPointOutputSchema,
  DescribeRegionSettingsOutputSchema,
  DescribeReportJobOutputSchema,
  DescribeReportPlanOutputSchema,
  DescribeRestoreJobOutputSchema,
  ExportBackupPlanTemplateOutputSchema,
  FormatListSchema,
  FrameworkControlSchema,
  GetBackupPlanFromJSONOutputSchema,
  GetBackupPlanFromTemplateOutputSchema,
  GetBackupPlanOutputSchema,
  GetBackupSelectionOutputSchema,
  GetBackupVaultAccessPolicyOutputSchema,
  GetBackupVaultNotificationsOutputSchema,
  GetLegalHoldOutputSchema,
  GetRecoveryPointRestoreMetadataOutputSchema,
  GetSupportedResourceTypesOutputSchema,
  GlobalSettingsValueSchema,
  IAMRoleArnSchema,
  IntegerSchema,
  IsEnabledSchema,
  ListBackupJobsOutputSchema,
  ListBackupPlanTemplatesOutputSchema,
  ListBackupPlanVersionsOutputSchema,
  ListBackupPlansOutputSchema,
  ListBackupSelectionsOutputSchema,
  ListBackupVaultsOutputSchema,
  ListCopyJobsOutputSchema,
  ListFrameworksOutputSchema,
  ListLegalHoldsOutputSchema,
  ListOfTagsSchema,
  ListProtectedResourcesOutputSchema,
  ListRecoveryPointsByBackupVaultOutputSchema,
  ListRecoveryPointsByLegalHoldOutputSchema,
  ListRecoveryPointsByResourceOutputSchema,
  ListReportJobsOutputSchema,
  ListReportPlansOutputSchema,
  ListRestoreJobsOutputSchema,
  ListTagsOutputSchema,
  LongSchema,
  MetadataValueSchema,
  ResourceArnsSchema,
  ResourceIdentifiersSchema,
  StartBackupJobOutputSchema,
  StartCopyJobOutputSchema,
  StartReportJobOutputSchema,
  StartRestoreJobOutputSchema,
  StringListSchema,
  StringSchema,
  TagValueSchema,
  UpdateBackupPlanOutputSchema,
  UpdateFrameworkOutputSchema,
  UpdateRecoveryPointLifecycleOutputSchema,
  UpdateReportPlanOutputSchema,
  VaultNamesSchema,
} from './components'

export const contract = {
  deleteLegalHoldsLegalHoldIdCancelDescription: oc
    .route({
      method: 'DELETE',
      path: '/legal-holds/{legalHoldId}#cancelDescription',
      description:
        'This action removes the specified legal hold on a recovery point. This action can only be performed by a user with sufficient permissions.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        legalHoldId: z.string(),
        cancelDescription: z.string(),
        retainRecordInDays: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(CancelLegalHoldOutputSchema),
  getBackupPlans: oc
    .route({
      method: 'GET',
      path: '/backup/plans/',
      description:
        'Returns a list of all active backup plans for an authenticated account. The list contains information such as Amazon Resource Names (ARNs), plan IDs, creation and deletion dates, version IDs, plan names, and creator request IDs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        includeDeleted: z.stringbool().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListBackupPlansOutputSchema),
  putBackupPlans: oc
    .route({
      method: 'PUT',
      path: '/backup/plans/',
      description:
        '<p>Creates a backup plan using a backup plan name and backup rules. A backup plan is a document that contains information that Backup uses to schedule tasks that create recovery points for resources.</p> <p>If you call <code>CreateBackupPlan</code> with a plan that already exists, you receive an <code>AlreadyExistsException</code> exception.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        BackupPlan: z
          .object({
            BackupPlanName: z
              .intersection(
                BackupPlanNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The display name of a backup plan. Must contain 1 to 50 alphanumeric or '-_.' characters.",
                  }),
              )
              .exactOptional(),
            Rules: z
              .intersection(
                BackupRulesInputSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An array of <code>BackupRule</code> objects, each of which specifies a scheduled task that is used to back up a selection of resources.',
                  }),
              )
              .exactOptional(),
            AdvancedBackupSettings: z
              .intersection(
                AdvancedBackupSettingsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies a list of <code>BackupOptions</code> for each resource type. These settings are only available for Windows Volume Shadow Copy Service (VSS) backup jobs.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains an optional backup plan display name and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. Each rule in a backup plan is a separate scheduled task. ',
          }),
        BackupPlanTags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair. The specified tags are assigned to all backups created with this plan.',
          })
          .exactOptional(),
        CreatorRequestId: z
          .string()
          .meta({
            description:
              "<p>Identifies the request and allows failed requests to be retried without the risk of running the operation twice. If the request includes a <code>CreatorRequestId</code> that matches an existing backup plan, that plan is returned. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
          })
          .exactOptional(),
      }),
    )
    .output(CreateBackupPlanOutputSchema),
  getBackupPlansBackupPlanIdSelections: oc
    .route({
      method: 'GET',
      path: '/backup/plans/{backupPlanId}/selections/',
      description:
        'Returns an array containing metadata of the resources associated with the target backup plan.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        backupPlanId: z.string(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListBackupSelectionsOutputSchema),
  putBackupPlansBackupPlanIdSelections: oc
    .route({
      method: 'PUT',
      path: '/backup/plans/{backupPlanId}/selections/',
      description:
        'Creates a JSON document that specifies a set of resources to assign to a backup plan. For examples, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/assigning-resources.html#assigning-resources-json">Assigning resources programmatically</a>. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        backupPlanId: z.string(),
        BackupSelection: z
          .object({
            SelectionName: z
              .intersection(
                BackupSelectionNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The display name of a resource selection document. Must contain 1 to 50 alphanumeric or '-_.' characters.",
                  }),
              )
              .exactOptional(),
            IamRoleArn: z
              .intersection(
                IAMRoleArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the IAM role that Backup uses to authenticate when backing up the target resource; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
                  }),
              )
              .exactOptional(),
            Resources: z
              .intersection(
                ResourceArnsSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A list of Amazon Resource Names (ARNs) to assign to a backup plan. The maximum number of ARNs is 500 without wildcards, or 30 ARNs with wildcards.</p> <p>If you need to assign many resources to a backup plan, consider a different resource selection strategy, such as assigning all resources of a resource type or refining your resource selection using tags.</p>',
                  }),
              )
              .exactOptional(),
            ListOfTags: z
              .intersection(
                ListOfTagsSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A list of conditions that you define to assign resources to your backup plans using tags. For example, <code>"StringEquals": { "ConditionKey": "aws:ResourceTag/CreatedByCryo", "ConditionValue": "true" },</code>. Condition operators are case sensitive.</p> <p> <code>ListOfTags</code> differs from <code>Conditions</code> as follows:</p> <ul> <li> <p>When you specify more than one condition, you assign all resources that match AT LEAST ONE condition (using OR logic).</p> </li> <li> <p> <code>ListOfTags</code> only supports <code>StringEquals</code>. <code>Conditions</code> supports <code>StringEquals</code>, <code>StringLike</code>, <code>StringNotEquals</code>, and <code>StringNotLike</code>. </p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            NotResources: z
              .intersection(
                ResourceArnsSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A list of Amazon Resource Names (ARNs) to exclude from a backup plan. The maximum number of ARNs is 500 without wildcards, or 30 ARNs with wildcards.</p> <p>If you need to exclude many resources from a backup plan, consider a different resource selection strategy, such as assigning only one or a few resource types or refining your resource selection using tags.</p>',
                  }),
              )
              .exactOptional(),
            Conditions: z
              .intersection(
                ConditionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A list of conditions that you define to assign resources to your backup plans using tags. For example, <code>"StringEquals": { "ConditionKey": "aws:ResourceTag/CreatedByCryo", "ConditionValue": "true" },</code>. Condition operators are case sensitive.</p> <p> <code>Conditions</code> differs from <code>ListOfTags</code> as follows:</p> <ul> <li> <p>When you specify more than one condition, you only assign the resources that match ALL conditions (using AND logic).</p> </li> <li> <p> <code>Conditions</code> supports <code>StringEquals</code>, <code>StringLike</code>, <code>StringNotEquals</code>, and <code>StringNotLike</code>. <code>ListOfTags</code> only supports <code>StringEquals</code>.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Used to specify a set of resources to a backup plan.</p> <p>Specifying your desired <code>Conditions</code>, <code>ListOfTags</code>, <code>NotResources</code>, and/or <code>Resources</code> is recommended. If none of these are specified, Backup will attempt to select all supported and opted-in storage resources, which could have unintended cost implications.</p>',
          }),
        CreatorRequestId: z
          .string()
          .meta({
            description:
              "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
          })
          .exactOptional(),
      }),
    )
    .output(CreateBackupSelectionOutputSchema),
  getBackupVaultsBackupVaultName: oc
    .route({
      method: 'GET',
      path: '/backup-vaults/{backupVaultName}',
      description: 'Returns metadata about a backup vault specified by its name.',
      successDescription: 'Success',
    })
    .input(z.object({ backupVaultName: z.string() }))
    .output(DescribeBackupVaultOutputSchema),
  putBackupVaultsBackupVaultName: oc
    .route({
      method: 'PUT',
      path: '/backup-vaults/{backupVaultName}',
      description:
        '<p>Creates a logical container where backups are stored. A <code>CreateBackupVault</code> request includes a name, optionally one or more resource tags, an encryption key, and a request ID.</p> <note> <p>Do not include sensitive data, such as passport numbers, in the name of a backup vault.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/),
        BackupVaultTags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'Metadata that you can assign to help organize the resources that you create. Each tag is a key-value pair.',
          })
          .exactOptional(),
        EncryptionKeyArn: z
          .string()
          .meta({
            description:
              'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
          })
          .exactOptional(),
        CreatorRequestId: z
          .string()
          .meta({
            description:
              "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
          })
          .exactOptional(),
      }),
    )
    .output(CreateBackupVaultOutputSchema),
  deleteBackupVaultsBackupVaultName: oc
    .route({
      method: 'DELETE',
      path: '/backup-vaults/{backupVaultName}',
      description:
        'Deletes the backup vault identified by its name. A vault can be deleted only if it is empty.',
      successDescription: 'Success',
    })
    .input(z.object({ backupVaultName: z.string() })),
  getAuditFrameworks: oc
    .route({
      method: 'GET',
      path: '/audit/frameworks',
      description:
        'Returns a list of all frameworks for an Amazon Web Services account and Amazon Web Services Region.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListFrameworksOutputSchema),
  postAuditFrameworks: oc
    .route({
      method: 'POST',
      path: '/audit/frameworks',
      description:
        'Creates a framework with one or more controls. A framework is a collection of controls that you can use to evaluate your backup practices. By using pre-built customizable controls to define your policies, you can evaluate whether your backup practices comply with your policies and which resources are not yet in compliance.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        FrameworkName: z
          .string()
          .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
          .min(1)
          .max(256)
          .meta({
            description:
              'The unique name of the framework. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
          }),
        FrameworkDescription: z
          .string()
          .regex(/.*\S.*/)
          .min(0)
          .max(1024)
          .meta({
            description:
              'An optional description of the framework with a maximum of 1,024 characters.',
          })
          .exactOptional(),
        FrameworkControls: z
          .array(FrameworkControlSchema)
          .meta({
            description:
              'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
          }),
        IdempotencyToken: z
          .string()
          .meta({
            description:
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          })
          .exactOptional(),
        FrameworkTags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'Metadata that you can assign to help organize the frameworks that you create. Each tag is a key-value pair.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateFrameworkOutputSchema),
  getLegalHolds: oc
    .route({
      method: 'GET',
      path: '/legal-holds/',
      description: 'This action returns metadata about active and previous legal holds.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListLegalHoldsOutputSchema),
  postLegalHolds: oc
    .route({
      method: 'POST',
      path: '/legal-holds/',
      description:
        'This action creates a legal hold on a recovery point (backup). A legal hold is a restraint on altering or deleting a backup until an authorized user cancels the legal hold. Any actions to delete or disassociate a recovery point will fail with an error if one or more active legal holds are on the recovery point.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Title: z.string().meta({ description: 'This is the string title of the legal hold.' }),
        Description: z
          .string()
          .meta({ description: 'This is the string description of the legal hold.' }),
        IdempotencyToken: z
          .string()
          .meta({
            description:
              'This is a user-chosen string used to distinguish between otherwise identical calls. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          })
          .exactOptional(),
        RecoveryPointSelection: z
          .object({
            VaultNames: z
              .intersection(
                VaultNamesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'These are the names of the vaults in which the selected recovery points are contained.',
                  }),
              )
              .exactOptional(),
            ResourceIdentifiers: z
              .intersection(
                ResourceIdentifiersSchema,
                z
                  .any()
                  .meta({
                    description:
                      'These are the resources included in the resource selection (including type of resources and vaults).',
                  }),
              )
              .exactOptional(),
            DateRange: DateRangeSchema.exactOptional(),
          })
          .meta({
            description:
              'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'Optional tags to include. A tag is a key-value pair you can use to manage, filter, and search for your resources. Allowed characters include UTF-8 letters, numbers, spaces, and the following characters: + - = . _ : /. ',
          })
          .exactOptional(),
      }),
    )
    .output(CreateLegalHoldOutputSchema),
  getAuditReportPlans: oc
    .route({
      method: 'GET',
      path: '/audit/report-plans',
      description:
        'Returns a list of your report plans. For detailed information about a single report plan, use <code>DescribeReportPlan</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListReportPlansOutputSchema),
  postAuditReportPlans: oc
    .route({
      method: 'POST',
      path: '/audit/report-plans',
      description:
        '<p>Creates a report plan. A report plan is a document that contains information about the contents of the report and where Backup will deliver it.</p> <p>If you call <code>CreateReportPlan</code> with a plan that already exists, you receive an <code>AlreadyExistsException</code> exception.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReportPlanName: z
          .string()
          .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
          .min(1)
          .max(256)
          .meta({
            description:
              'The unique name of the report plan. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
          }),
        ReportPlanDescription: z
          .string()
          .regex(/.*\S.*/)
          .min(0)
          .max(1024)
          .meta({
            description:
              'An optional description of the report plan with a maximum of 1,024 characters.',
          })
          .exactOptional(),
        ReportDeliveryChannel: z
          .object({
            S3BucketName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The unique name of the S3 bucket that receives your reports.',
                  }),
              )
              .exactOptional(),
            S3KeyPrefix: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
                  }),
              )
              .exactOptional(),
            Formats: z
              .intersection(
                FormatListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
          }),
        ReportSetting: z
          .object({
            ReportTemplate: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
                  }),
              )
              .exactOptional(),
            FrameworkArns: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Names (ARNs) of the frameworks a report covers.',
                  }),
              )
              .exactOptional(),
            NumberOfFrameworks: z
              .intersection(
                IntegerSchema,
                z.any().meta({ description: 'The number of frameworks a report covers.' }),
              )
              .exactOptional(),
            Accounts: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({ description: 'These are the accounts to be included in the report.' }),
              )
              .exactOptional(),
            OrganizationUnits: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description: 'These are the Organizational Units to be included in the report.',
                  }),
              )
              .exactOptional(),
            Regions: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({ description: 'These are the Regions to be included in the report.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains detailed information about a report setting.' }),
        ReportPlanTags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'Metadata that you can assign to help organize the report plans that you create. Each tag is a key-value pair.',
          })
          .exactOptional(),
        IdempotencyToken: z
          .string()
          .meta({
            description:
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateReportPlanOutputSchema),
  postBackupPlansBackupPlanId: oc
    .route({
      method: 'POST',
      path: '/backup/plans/{backupPlanId}',
      description:
        'Updates an existing backup plan identified by its <code>backupPlanId</code> with the input document in JSON format. The new version is uniquely identified by a <code>VersionId</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        backupPlanId: z.string(),
        BackupPlan: z
          .object({
            BackupPlanName: z
              .intersection(
                BackupPlanNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The display name of a backup plan. Must contain 1 to 50 alphanumeric or '-_.' characters.",
                  }),
              )
              .exactOptional(),
            Rules: z
              .intersection(
                BackupRulesInputSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An array of <code>BackupRule</code> objects, each of which specifies a scheduled task that is used to back up a selection of resources.',
                  }),
              )
              .exactOptional(),
            AdvancedBackupSettings: z
              .intersection(
                AdvancedBackupSettingsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies a list of <code>BackupOptions</code> for each resource type. These settings are only available for Windows Volume Shadow Copy Service (VSS) backup jobs.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains an optional backup plan display name and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. Each rule in a backup plan is a separate scheduled task. ',
          }),
      }),
    )
    .output(UpdateBackupPlanOutputSchema),
  deleteBackupPlansBackupPlanId: oc
    .route({
      method: 'DELETE',
      path: '/backup/plans/{backupPlanId}',
      description:
        'Deletes a backup plan. A backup plan can only be deleted after all associated selections of resources have been deleted. Deleting a backup plan deletes the current version of a backup plan. Previous versions, if any, will still exist.',
      successDescription: 'Success',
    })
    .input(z.object({ backupPlanId: z.string() }))
    .output(DeleteBackupPlanOutputSchema),
  getBackupPlansBackupPlanIdSelectionsSelectionId: oc
    .route({
      method: 'GET',
      path: '/backup/plans/{backupPlanId}/selections/{selectionId}',
      description:
        'Returns selection metadata and a document in JSON format that specifies a list of resources that are associated with a backup plan.',
      successDescription: 'Success',
    })
    .input(z.object({ backupPlanId: z.string(), selectionId: z.string() }))
    .output(GetBackupSelectionOutputSchema),
  deleteBackupPlansBackupPlanIdSelectionsSelectionId: oc
    .route({
      method: 'DELETE',
      path: '/backup/plans/{backupPlanId}/selections/{selectionId}',
      description:
        'Deletes the resource selection associated with a backup plan that is specified by the <code>SelectionId</code>.',
      successDescription: 'Success',
    })
    .input(z.object({ backupPlanId: z.string(), selectionId: z.string() })),
  getBackupVaultsBackupVaultNameAccessPolicy: oc
    .route({
      method: 'GET',
      path: '/backup-vaults/{backupVaultName}/access-policy',
      description:
        'Returns the access policy document that is associated with the named backup vault.',
      successDescription: 'Success',
    })
    .input(z.object({ backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/) }))
    .output(GetBackupVaultAccessPolicyOutputSchema),
  putBackupVaultsBackupVaultNameAccessPolicy: oc
    .route({
      method: 'PUT',
      path: '/backup-vaults/{backupVaultName}/access-policy',
      description:
        'Sets a resource-based policy that is used to manage access permissions on the target backup vault. Requires a backup vault name and an access policy document in JSON format.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/),
        Policy: z
          .string()
          .meta({ description: 'The backup vault access policy document in JSON format.' })
          .exactOptional(),
      }),
    ),
  deleteBackupVaultsBackupVaultNameAccessPolicy: oc
    .route({
      method: 'DELETE',
      path: '/backup-vaults/{backupVaultName}/access-policy',
      description: 'Deletes the policy document that manages permissions on a backup vault.',
      successDescription: 'Success',
    })
    .input(z.object({ backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/) })),
  putBackupVaultsBackupVaultNameVaultLock: oc
    .route({
      method: 'PUT',
      path: '/backup-vaults/{backupVaultName}/vault-lock',
      description:
        '<p>Applies Backup Vault Lock to a backup vault, preventing attempts to delete any recovery point stored in or created in a backup vault. Vault Lock also prevents attempts to update the lifecycle policy that controls the retention period of any recovery point currently stored in a backup vault. If specified, Vault Lock enforces a minimum and maximum retention period for future backup and copy jobs that target a backup vault.</p> <note> <p>Backup Vault Lock has been assessed by Cohasset Associates for use in environments that are subject to SEC 17a-4, CFTC, and FINRA regulations. For more information about how Backup Vault Lock relates to these regulations, see the <a href="samples/cohassetreport.zip">Cohasset Associates Compliance Assessment.</a> </p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/),
        MinRetentionDays: z
          .int()
          .meta({
            description:
              "<p>The Backup Vault Lock configuration that specifies the minimum retention period that the vault retains its recovery points. This setting can be useful if, for example, your organization's policies require you to retain certain data for at least seven years (2555 days).</p> <p>If this parameter is not specified, Vault Lock will not enforce a minimum retention period.</p> <p>If this parameter is specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or longer than the minimum retention period. If the job's retention period is shorter than that minimum retention period, then the vault fails that backup or copy job, and you should either modify your lifecycle settings or use a different vault. The shortest minimum retention period you can specify is 1 day. Recovery points already saved in the vault prior to Vault Lock are not affected.</p>",
          })
          .exactOptional(),
        MaxRetentionDays: z
          .int()
          .meta({
            description:
              "<p>The Backup Vault Lock configuration that specifies the maximum retention period that the vault retains its recovery points. This setting can be useful if, for example, your organization's policies require you to destroy certain data after retaining it for four years (1460 days).</p> <p>If this parameter is not included, Vault Lock does not enforce a maximum retention period on the recovery points in the vault. If this parameter is included without a value, Vault Lock will not enforce a maximum retention period.</p> <p>If this parameter is specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or shorter than the maximum retention period. If the job's retention period is longer than that maximum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. The longest maximum retention period you can specify is 36500 days (approximately 100 years). Recovery points already saved in the vault prior to Vault Lock are not affected.</p>",
          })
          .exactOptional(),
        ChangeableForDays: z
          .int()
          .meta({
            description:
              '<p>The Backup Vault Lock configuration that specifies the number of days before the lock date. For example, setting <code>ChangeableForDays</code> to 30 on Jan. 1, 2022 at 8pm UTC will set the lock date to Jan. 31, 2022 at 8pm UTC.</p> <p>Backup enforces a 72-hour cooling-off period before Vault Lock takes effect and becomes immutable. Therefore, you must set <code>ChangeableForDays</code> to 3 or greater.</p> <p>Before the lock date, you can delete Vault Lock from the vault using <code>DeleteBackupVaultLockConfiguration</code> or change the Vault Lock configuration using <code>PutBackupVaultLockConfiguration</code>. On and after the lock date, the Vault Lock becomes immutable and cannot be changed or deleted.</p> <p>If this parameter is not specified, you can delete Vault Lock from the vault using <code>DeleteBackupVaultLockConfiguration</code> or change the Vault Lock configuration using <code>PutBackupVaultLockConfiguration</code> at any time.</p>',
          })
          .exactOptional(),
      }),
    ),
  deleteBackupVaultsBackupVaultNameVaultLock: oc
    .route({
      method: 'DELETE',
      path: '/backup-vaults/{backupVaultName}/vault-lock',
      description:
        '<p>Deletes Backup Vault Lock from a backup vault specified by a backup vault name.</p> <p>If the Vault Lock configuration is immutable, then you cannot delete Vault Lock using API operations, and you will receive an <code>InvalidRequestException</code> if you attempt to do so. For more information, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html">Vault Lock</a> in the <i>Backup Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/) })),
  getBackupVaultsBackupVaultNameNotificationConfiguration: oc
    .route({
      method: 'GET',
      path: '/backup-vaults/{backupVaultName}/notification-configuration',
      description: 'Returns event notifications for the specified backup vault.',
      successDescription: 'Success',
    })
    .input(z.object({ backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/) }))
    .output(GetBackupVaultNotificationsOutputSchema),
  putBackupVaultsBackupVaultNameNotificationConfiguration: oc
    .route({
      method: 'PUT',
      path: '/backup-vaults/{backupVaultName}/notification-configuration',
      description: 'Turns on notifications on a backup vault for the specified topic and events.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/),
        SNSTopicArn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that specifies the topic for a backup vault’s events; for example, <code>arn:aws:sns:us-west-2:111122223333:MyVaultTopic</code>.',
          }),
        BackupVaultEvents: z
          .array(BackupVaultEventSchema)
          .meta({
            description:
              '<p>An array of events that indicate the status of jobs to back up resources to the backup vault.</p> <p>For common use cases and code samples, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/sns-notifications.html">Using Amazon SNS to track Backup events</a>.</p> <p>The following events are supported:</p> <ul> <li> <p> <code>BACKUP_JOB_STARTED</code> | <code>BACKUP_JOB_COMPLETED</code> </p> </li> <li> <p> <code>COPY_JOB_STARTED</code> | <code>COPY_JOB_SUCCESSFUL</code> | <code>COPY_JOB_FAILED</code> </p> </li> <li> <p> <code>RESTORE_JOB_STARTED</code> | <code>RESTORE_JOB_COMPLETED</code> | <code>RECOVERY_POINT_MODIFIED</code> </p> </li> <li> <p> <code>S3_BACKUP_OBJECT_FAILED</code> | <code>S3_RESTORE_OBJECT_FAILED</code> </p> </li> </ul> <note> <p>The list below shows items that are deprecated events (for reference) and are no longer in use. They are no longer supported and will not return statuses or notifications. Refer to the list above for current supported events.</p> </note>',
          }),
      }),
    ),
  deleteBackupVaultsBackupVaultNameNotificationConfiguration: oc
    .route({
      method: 'DELETE',
      path: '/backup-vaults/{backupVaultName}/notification-configuration',
      description: 'Deletes event notifications for the specified backup vault.',
      successDescription: 'Success',
    })
    .input(z.object({ backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/) })),
  getAuditFrameworksFrameworkName: oc
    .route({
      method: 'GET',
      path: '/audit/frameworks/{frameworkName}',
      description: 'Returns the framework details for the specified <code>FrameworkName</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        frameworkName: z
          .string()
          .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
          .min(1)
          .max(256),
      }),
    )
    .output(DescribeFrameworkOutputSchema),
  putAuditFrameworksFrameworkName: oc
    .route({
      method: 'PUT',
      path: '/audit/frameworks/{frameworkName}',
      description:
        'Updates an existing framework identified by its <code>FrameworkName</code> with the input document in JSON format.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        frameworkName: z
          .string()
          .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
          .min(1)
          .max(256),
        FrameworkDescription: z
          .string()
          .regex(/.*\S.*/)
          .min(0)
          .max(1024)
          .meta({
            description:
              'An optional description of the framework with a maximum 1,024 characters.',
          })
          .exactOptional(),
        FrameworkControls: z
          .array(FrameworkControlSchema)
          .meta({
            description:
              'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
          })
          .exactOptional(),
        IdempotencyToken: z
          .string()
          .meta({
            description:
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateFrameworkOutputSchema),
  deleteAuditFrameworksFrameworkName: oc
    .route({
      method: 'DELETE',
      path: '/audit/frameworks/{frameworkName}',
      description: 'Deletes the framework specified by a framework name.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        frameworkName: z
          .string()
          .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
          .min(1)
          .max(256),
      }),
    ),
  getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArn: oc
    .route({
      method: 'GET',
      path: '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}',
      description:
        'Returns metadata associated with a recovery point, including ID, status, encryption, and lifecycle.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/),
        recoveryPointArn: z.string(),
      }),
    )
    .output(DescribeRecoveryPointOutputSchema),
  postBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArn: oc
    .route({
      method: 'POST',
      path: '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}',
      description:
        '<p>Sets the transition lifecycle of a recovery point.</p> <p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p> <p>This operation does not support continuous backups.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/),
        recoveryPointArn: z.string(),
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
      }),
    )
    .output(UpdateRecoveryPointLifecycleOutputSchema),
  deleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArn: oc
    .route({
      method: 'DELETE',
      path: '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}',
      description:
        '<p>Deletes the recovery point specified by a recovery point ID.</p> <p>If the recovery point ID belongs to a continuous backup, calling this endpoint deletes the existing continuous backup and stops future continuous backup.</p> <p>When an IAM role\'s permissions are insufficient to call this API, the service sends back an HTTP 200 response with an empty HTTP body, but the recovery point is not deleted. Instead, it enters an <code>EXPIRED</code> state.</p> <p> <code>EXPIRED</code> recovery points can be deleted with this API once the IAM role has the <code>iam:CreateServiceLinkedRole</code> action. To learn more about adding this role, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/deleting-backups.html#deleting-backups-troubleshooting"> Troubleshooting manual deletions</a>.</p> <p>If the user or role is deleted or the permission within the role is removed, the deletion will not be successful and will enter an <code>EXPIRED</code> state.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/),
        recoveryPointArn: z.string(),
      }),
    ),
  getAuditReportPlansReportPlanName: oc
    .route({
      method: 'GET',
      path: '/audit/report-plans/{reportPlanName}',
      description:
        'Returns a list of all report plans for an Amazon Web Services account and Amazon Web Services Region.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        reportPlanName: z
          .string()
          .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
          .min(1)
          .max(256),
      }),
    )
    .output(DescribeReportPlanOutputSchema),
  putAuditReportPlansReportPlanName: oc
    .route({
      method: 'PUT',
      path: '/audit/report-plans/{reportPlanName}',
      description:
        'Updates an existing report plan identified by its <code>ReportPlanName</code> with the input document in JSON format.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        reportPlanName: z
          .string()
          .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
          .min(1)
          .max(256),
        ReportPlanDescription: z
          .string()
          .regex(/.*\S.*/)
          .min(0)
          .max(1024)
          .meta({
            description:
              'An optional description of the report plan with a maximum 1,024 characters.',
          })
          .exactOptional(),
        ReportDeliveryChannel: z
          .object({
            S3BucketName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The unique name of the S3 bucket that receives your reports.',
                  }),
              )
              .exactOptional(),
            S3KeyPrefix: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
                  }),
              )
              .exactOptional(),
            Formats: z
              .intersection(
                FormatListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
          })
          .exactOptional(),
        ReportSetting: z
          .object({
            ReportTemplate: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
                  }),
              )
              .exactOptional(),
            FrameworkArns: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Names (ARNs) of the frameworks a report covers.',
                  }),
              )
              .exactOptional(),
            NumberOfFrameworks: z
              .intersection(
                IntegerSchema,
                z.any().meta({ description: 'The number of frameworks a report covers.' }),
              )
              .exactOptional(),
            Accounts: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({ description: 'These are the accounts to be included in the report.' }),
              )
              .exactOptional(),
            OrganizationUnits: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description: 'These are the Organizational Units to be included in the report.',
                  }),
              )
              .exactOptional(),
            Regions: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({ description: 'These are the Regions to be included in the report.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains detailed information about a report setting.' })
          .exactOptional(),
        IdempotencyToken: z
          .string()
          .meta({
            description:
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateReportPlanOutputSchema),
  deleteAuditReportPlansReportPlanName: oc
    .route({
      method: 'DELETE',
      path: '/audit/report-plans/{reportPlanName}',
      description: 'Deletes the report plan specified by a report plan name.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        reportPlanName: z
          .string()
          .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
          .min(1)
          .max(256),
      }),
    ),
  getBackupJobsBackupJobId: oc
    .route({
      method: 'GET',
      path: '/backup-jobs/{backupJobId}',
      description: 'Returns backup job details for the specified <code>BackupJobId</code>.',
      successDescription: 'Success',
    })
    .input(z.object({ backupJobId: z.string() }))
    .output(DescribeBackupJobOutputSchema),
  postBackupJobsBackupJobId: oc
    .route({
      method: 'POST',
      path: '/backup-jobs/{backupJobId}',
      description:
        '<p>Attempts to cancel a job to create a one-time backup of a resource.</p> <p>This action is not supported for the following services: Amazon FSx for Windows File Server, Amazon FSx for Lustre, FSx for ONTAP , Amazon FSx for OpenZFS, Amazon DocumentDB (with MongoDB compatibility), Amazon RDS, Amazon Aurora, and Amazon Neptune.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ backupJobId: z.string() })),
  getCopyJobsCopyJobId: oc
    .route({
      method: 'GET',
      path: '/copy-jobs/{copyJobId}',
      description: 'Returns metadata associated with creating a copy of a resource.',
      successDescription: 'Success',
    })
    .input(z.object({ copyJobId: z.string() }))
    .output(DescribeCopyJobOutputSchema),
  getGlobalSettings: oc
    .route({
      method: 'GET',
      path: '/global-settings',
      description:
        'Describes whether the Amazon Web Services account is opted in to cross-account backup. Returns an error if the account is not a member of an Organizations organization. Example: <code>describe-global-settings --region us-west-2</code> ',
      successDescription: 'Success',
    })
    .output(DescribeGlobalSettingsOutputSchema),
  putGlobalSettings: oc
    .route({
      method: 'PUT',
      path: '/global-settings',
      description:
        'Updates whether the Amazon Web Services account is opted in to cross-account backup. Returns an error if the account is not an Organizations management account. Use the <code>DescribeGlobalSettings</code> API to determine the current settings.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        GlobalSettings: z
          .record(z.string(), GlobalSettingsValueSchema)
          .meta({
            description:
              'A value for <code>isCrossAccountBackupEnabled</code> and a Region. Example: <code>update-global-settings --global-settings isCrossAccountBackupEnabled=false --region us-west-2</code>.',
          })
          .exactOptional(),
      }),
    ),
  getResourcesResourceArn: oc
    .route({
      method: 'GET',
      path: '/resources/{resourceArn}',
      description:
        'Returns information about a saved resource, including the last time it was backed up, its Amazon Resource Name (ARN), and the Amazon Web Services service type of the saved resource.',
      successDescription: 'Success',
    })
    .input(z.object({ resourceArn: z.string() }))
    .output(DescribeProtectedResourceOutputSchema),
  getAccountSettings: oc
    .route({
      method: 'GET',
      path: '/account-settings',
      description:
        "Returns the current service opt-in settings for the Region. If service opt-in is enabled for a service, Backup tries to protect that service's resources in this Region, when the resource is included in an on-demand backup or scheduled backup plan. Otherwise, Backup does not try to protect that service's resources in this Region.",
      successDescription: 'Success',
    })
    .output(DescribeRegionSettingsOutputSchema),
  putAccountSettings: oc
    .route({
      method: 'PUT',
      path: '/account-settings',
      description:
        "Updates the current service opt-in settings for the Region. If service-opt-in is enabled for a service, Backup tries to protect that service's resources in this Region, when the resource is included in an on-demand backup or scheduled backup plan. Otherwise, Backup does not try to protect that service's resources in this Region. Use the <code>DescribeRegionSettings</code> API to determine the resource types that are supported.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceTypeOptInPreference: z
          .record(z.string(), IsEnabledSchema)
          .meta({
            description:
              'Updates the list of services along with the opt-in preferences for the Region.',
          })
          .exactOptional(),
        ResourceTypeManagementPreference: z
          .record(z.string(), IsEnabledSchema)
          .meta({
            description:
              'Enables or disables full Backup management of backups for a resource type. To enable full Backup management for DynamoDB along with <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html"> Backup\'s advanced DynamoDB backup features</a>, follow the procedure to <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html#advanced-ddb-backup-enable-cli"> enable advanced DynamoDB backup programmatically</a>.',
          })
          .exactOptional(),
      }),
    ),
  getAuditReportJobsReportJobId: oc
    .route({
      method: 'GET',
      path: '/audit/report-jobs/{reportJobId}',
      description:
        'Returns the details associated with creating a report as specified by its <code>ReportJobId</code>.',
      successDescription: 'Success',
    })
    .input(z.object({ reportJobId: z.string() }))
    .output(DescribeReportJobOutputSchema),
  getRestoreJobsRestoreJobId: oc
    .route({
      method: 'GET',
      path: '/restore-jobs/{restoreJobId}',
      description: 'Returns metadata associated with a restore job that is specified by a job ID.',
      successDescription: 'Success',
    })
    .input(z.object({ restoreJobId: z.string() }))
    .output(DescribeRestoreJobOutputSchema),
  postBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnDisassociate: oc
    .route({
      method: 'POST',
      path: '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}/disassociate',
      description:
        '<p>Deletes the specified continuous backup recovery point from Backup and releases control of that continuous backup to the source service, such as Amazon RDS. The source service will continue to create and retain continuous backups using the lifecycle that you specified in your original backup plan.</p> <p>Does not support snapshot backup recovery points.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/),
        recoveryPointArn: z.string(),
      }),
    ),
  deleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnParentAssociation: oc
    .route({
      method: 'DELETE',
      path: '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}/parentAssociation',
      description:
        'This action to a specific child (nested) recovery point removes the relationship between the specified recovery point and its parent (composite) recovery point.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/),
        recoveryPointArn: z.string(),
      }),
    ),
  getBackupPlansBackupPlanIdToTemplate: oc
    .route({
      method: 'GET',
      path: '/backup/plans/{backupPlanId}/toTemplate/',
      description: 'Returns the backup plan that is specified by the plan ID as a backup template.',
      successDescription: 'Success',
    })
    .input(z.object({ backupPlanId: z.string() }))
    .output(ExportBackupPlanTemplateOutputSchema),
  getBackupPlansBackupPlanId: oc
    .route({
      method: 'GET',
      path: '/backup/plans/{backupPlanId}/',
      description:
        'Returns <code>BackupPlan</code> details for the specified <code>BackupPlanId</code>. The details are the body of a backup plan in JSON format, in addition to plan metadata.',
      successDescription: 'Success',
    })
    .input(z.object({ backupPlanId: z.string(), versionId: z.string().exactOptional() }))
    .output(GetBackupPlanOutputSchema),
  postBackupTemplateJsonToPlan: oc
    .route({
      method: 'POST',
      path: '/backup/template/json/toPlan',
      description: 'Returns a valid JSON document specifying a backup plan or an error.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        BackupPlanTemplateJson: z
          .string()
          .meta({ description: 'A customer-supplied backup plan document in JSON format.' }),
      }),
    )
    .output(GetBackupPlanFromJSONOutputSchema),
  getBackupTemplatePlansTemplateIdToPlan: oc
    .route({
      method: 'GET',
      path: '/backup/template/plans/{templateId}/toPlan',
      description:
        'Returns the template specified by its <code>templateId</code> as a backup plan.',
      successDescription: 'Success',
    })
    .input(z.object({ templateId: z.string() }))
    .output(GetBackupPlanFromTemplateOutputSchema),
  getLegalHoldsLegalHoldId: oc
    .route({
      method: 'GET',
      path: '/legal-holds/{legalHoldId}/',
      description:
        'This action returns details for a specified legal hold. The details are the body of a legal hold in JSON format, in addition to metadata.',
      successDescription: 'Success',
    })
    .input(z.object({ legalHoldId: z.string() }))
    .output(GetLegalHoldOutputSchema),
  getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadata: oc
    .route({
      method: 'GET',
      path: '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}/restore-metadata',
      description: 'Returns a set of metadata key-value pairs that were used to create the backup.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/),
        recoveryPointArn: z.string(),
      }),
    )
    .output(GetRecoveryPointRestoreMetadataOutputSchema),
  getSupportedResourceTypes: oc
    .route({
      method: 'GET',
      path: '/supported-resource-types',
      description: 'Returns the Amazon Web Services resource types supported by Backup.',
      successDescription: 'Success',
    })
    .output(GetSupportedResourceTypesOutputSchema),
  getBackupJobs: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(ListBackupJobsOutputSchema),
  getBackupTemplatePlans: oc
    .route({
      method: 'GET',
      path: '/backup/template/plans',
      description:
        'Returns metadata of your saved backup plan templates, including the template ID, name, and the creation and deletion dates.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListBackupPlanTemplatesOutputSchema),
  getBackupPlansBackupPlanIdVersions: oc
    .route({
      method: 'GET',
      path: '/backup/plans/{backupPlanId}/versions/',
      description:
        'Returns version metadata of your backup plans, including Amazon Resource Names (ARNs), backup plan IDs, creation and deletion dates, plan names, and version IDs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        backupPlanId: z.string(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListBackupPlanVersionsOutputSchema),
  getBackupVaults: oc
    .route({
      method: 'GET',
      path: '/backup-vaults/',
      description:
        'Returns a list of recovery point storage containers along with information about them.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListBackupVaultsOutputSchema),
  getCopyJobs: oc
    .route({
      method: 'GET',
      path: '/copy-jobs/',
      description: 'Returns metadata about your copy jobs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        resourceArn: z.string().exactOptional(),
        state: z.enum(['CREATED', 'RUNNING', 'COMPLETED', 'FAILED', 'PARTIAL']).exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        resourceType: z
          .string()
          .regex(/^[a-zA-Z0-9\-\_\.]{1,50}$/)
          .exactOptional(),
        destinationVaultArn: z.string().exactOptional(),
        accountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .exactOptional(),
        completeBefore: z.iso.datetime({ offset: true }).exactOptional(),
        completeAfter: z.iso.datetime({ offset: true }).exactOptional(),
        parentJobId: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListCopyJobsOutputSchema),
  getResources: oc
    .route({
      method: 'GET',
      path: '/resources/',
      description:
        'Returns an array of resources successfully backed up by Backup, including the time the resource was saved, an Amazon Resource Name (ARN) of the resource, and a resource type.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListProtectedResourcesOutputSchema),
  getBackupVaultsBackupVaultNameRecoveryPoints: oc
    .route({
      method: 'GET',
      path: '/backup-vaults/{backupVaultName}/recovery-points/',
      description:
        'Returns detailed information about the recovery points stored in a backup vault.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        backupVaultName: z.string().regex(/^[a-zA-Z0-9\-\_]{2,50}$/),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        resourceArn: z.string().exactOptional(),
        resourceType: z
          .string()
          .regex(/^[a-zA-Z0-9\-\_\.]{1,50}$/)
          .exactOptional(),
        backupPlanId: z.string().exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        parentRecoveryPointArn: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListRecoveryPointsByBackupVaultOutputSchema),
  getLegalHoldsLegalHoldIdRecoveryPoints: oc
    .route({
      method: 'GET',
      path: '/legal-holds/{legalHoldId}/recovery-points',
      description:
        'This action returns recovery point ARNs (Amazon Resource Names) of the specified legal hold.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        legalHoldId: z.string(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListRecoveryPointsByLegalHoldOutputSchema),
  getResourcesResourceArnRecoveryPoints: oc
    .route({
      method: 'GET',
      path: '/resources/{resourceArn}/recovery-points/',
      description:
        '<p>Returns detailed information about all the recovery points of the type specified by a resource Amazon Resource Name (ARN).</p> <note> <p>For Amazon EFS and Amazon EC2, this action only lists recovery points created by Backup.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListRecoveryPointsByResourceOutputSchema),
  getAuditReportJobs: oc
    .route({
      method: 'GET',
      path: '/audit/report-jobs',
      description: 'Returns details about your report jobs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReportPlanName: z
          .string()
          .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
          .min(1)
          .max(256)
          .exactOptional(),
        CreationBefore: z.iso.datetime({ offset: true }).exactOptional(),
        CreationAfter: z.iso.datetime({ offset: true }).exactOptional(),
        Status: z.string().exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListReportJobsOutputSchema),
  getRestoreJobs: oc
    .route({
      method: 'GET',
      path: '/restore-jobs/',
      description:
        'Returns a list of jobs that Backup initiated to restore a saved resource, including details about the recovery process.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        accountId: z
          .string()
          .regex(/^[0-9]{12}$/)
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        status: z.enum(['PENDING', 'RUNNING', 'COMPLETED', 'ABORTED', 'FAILED']).exactOptional(),
        completeBefore: z.iso.datetime({ offset: true }).exactOptional(),
        completeAfter: z.iso.datetime({ offset: true }).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListRestoreJobsOutputSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}/',
      description:
        '<p>Returns a list of key-value pairs assigned to a target recovery point, backup plan, or backup vault.</p> <p> <code>ListTags</code> only works for resource types that support full Backup management of their backups. Those resource types are listed in the "Full Backup management" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListTagsOutputSchema),
  putBackupJobs: oc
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
    .output(StartBackupJobOutputSchema),
  putCopyJobs: oc
    .route({
      method: 'PUT',
      path: '/copy-jobs',
      description:
        '<p>Starts a job to create a one-time copy of the specified resource.</p> <p>Does not support continuous backups.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        RecoveryPointArn: z
          .string()
          .meta({
            description:
              'An ARN that uniquely identifies a recovery point to use for the copy job; for example, arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45. ',
          }),
        SourceBackupVaultName: z
          .string()
          .regex(/^[a-zA-Z0-9\-\_]{2,50}$/)
          .meta({
            description:
              'The name of a logical source container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
          }),
        DestinationBackupVaultArn: z
          .string()
          .meta({
            description:
              'An Amazon Resource Name (ARN) that uniquely identifies a destination backup vault to copy to; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
          }),
        IamRoleArn: z
          .string()
          .meta({
            description:
              'Specifies the IAM role ARN used to copy the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
          }),
        IdempotencyToken: z
          .string()
          .meta({
            description:
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartCopyJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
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
      }),
    )
    .output(StartCopyJobOutputSchema),
  postAuditReportJobsReportPlanName: oc
    .route({
      method: 'POST',
      path: '/audit/report-jobs/{reportPlanName}',
      description: 'Starts an on-demand report job for the specified report plan.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        reportPlanName: z
          .string()
          .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
          .min(1)
          .max(256),
        IdempotencyToken: z
          .string()
          .meta({
            description:
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartReportJobInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          })
          .exactOptional(),
      }),
    )
    .output(StartReportJobOutputSchema),
  putRestoreJobs: oc
    .route({
      method: 'PUT',
      path: '/restore-jobs',
      description: 'Recovers the saved resource identified by an Amazon Resource Name (ARN).',
      successDescription: 'Success',
    })
    .input(
      z.object({
        RecoveryPointArn: z
          .string()
          .meta({
            description:
              'An ARN that uniquely identifies a recovery point; for example, <code>arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45</code>.',
          }),
        Metadata: z
          .record(z.string(), MetadataValueSchema)
          .meta({
            description:
              '<p>A set of metadata key-value pairs. Contains information, such as a resource name, required to restore a recovery point.</p> <p> You can get configuration metadata about a resource at the time it was backed up by calling <code>GetRecoveryPointRestoreMetadata</code>. However, values in addition to those provided by <code>GetRecoveryPointRestoreMetadata</code> might be required to restore a resource. For example, you might need to provide a new resource name if the original already exists.</p> <p>You need to specify specific metadata to restore an Amazon Elastic File System (Amazon EFS) instance:</p> <ul> <li> <p> <code>file-system-id</code>: The ID of the Amazon EFS file system that is backed up by Backup. Returned in <code>GetRecoveryPointRestoreMetadata</code>.</p> </li> <li> <p> <code>Encrypted</code>: A Boolean value that, if true, specifies that the file system is encrypted. If <code>KmsKeyId</code> is specified, <code>Encrypted</code> must be set to <code>true</code>.</p> </li> <li> <p> <code>KmsKeyId</code>: Specifies the Amazon Web Services KMS key that is used to encrypt the restored file system. You can specify a key from another Amazon Web Services account provided that key it is properly shared with your account via Amazon Web Services KMS.</p> </li> <li> <p> <code>PerformanceMode</code>: Specifies the throughput mode of the file system.</p> </li> <li> <p> <code>CreationToken</code>: A user-supplied value that ensures the uniqueness (idempotency) of the request.</p> </li> <li> <p> <code>newFileSystem</code>: A Boolean value that, if true, specifies that the recovery point is restored to a new Amazon EFS file system.</p> </li> <li> <p> <code>ItemsToRestore</code>: An array of one to five strings where each string is a file path. Use <code>ItemsToRestore</code> to restore specific files or directories rather than the entire file system. This parameter is optional. For example, <code>"itemsToRestore":"[\\"/my.test\\"]"</code>.</p> </li> </ul>',
          }),
        IamRoleArn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role that Backup uses to create the target resource; for example: <code>arn:aws:iam::123456789012:role/S3Access</code>.',
          })
          .exactOptional(),
        IdempotencyToken: z
          .string()
          .meta({
            description:
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartRestoreJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          })
          .exactOptional(),
        ResourceType: z
          .string()
          .regex(/^[a-zA-Z0-9\-\_\.]{1,50}$/)
          .meta({
            description:
              '<p>Starts a job to restore a recovery point for one of the following resources:</p> <ul> <li> <p> <code>Aurora</code> for Amazon Aurora</p> </li> <li> <p> <code>DocumentDB</code> for Amazon DocumentDB (with MongoDB compatibility)</p> </li> <li> <p> <code>DynamoDB</code> for Amazon DynamoDB</p> </li> <li> <p> <code>EBS</code> for Amazon Elastic Block Store</p> </li> <li> <p> <code>EC2</code> for Amazon Elastic Compute Cloud</p> </li> <li> <p> <code>EFS</code> for Amazon Elastic File System</p> </li> <li> <p> <code>FSx</code> for Amazon FSx</p> </li> <li> <p> <code>Neptune</code> for Amazon Neptune</p> </li> <li> <p> <code>RDS</code> for Amazon Relational Database Service</p> </li> <li> <p> <code>Storage Gateway</code> for Storage Gateway</p> </li> <li> <p> <code>S3</code> for Amazon S3</p> </li> <li> <p> <code>VirtualMachine</code> for virtual machines</p> </li> </ul>',
          })
          .exactOptional(),
      }),
    )
    .output(StartRestoreJobOutputSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description:
        'Assigns a set of key-value pairs to a recovery point, backup plan, or backup vault identified by an Amazon Resource Name (ARN).',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'Key-value pairs that are used to help organize your resources. You can assign your own metadata to the resources you create. For clarity, this is the structure to assign tags: <code>[{"Key":"string","Value":"string"}]</code>.',
          }),
      }),
    ),
  postUntagResourceArn: oc
    .route({
      method: 'POST',
      path: '/untag/{resourceArn}',
      description:
        'Removes a set of key-value pairs from a recovery point, backup plan, or backup vault identified by an Amazon Resource Name (ARN)',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string(),
        TagKeyList: z
          .array(StringSchema)
          .meta({
            description:
              'A list of keys to identify which key-value tags to remove from a resource.',
          }),
      }),
    ),
}
