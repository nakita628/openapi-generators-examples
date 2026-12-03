import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AdvancedBackupSettingsSchema,
  BackupPlanNameSchema,
  BackupRulesInputSchema,
  BackupSelectionNameSchema,
  ConditionsSchema,
  CreateBackupPlanOutputSchema,
  CreateBackupSelectionOutputSchema,
  DeleteBackupPlanOutputSchema,
  ExportBackupPlanTemplateOutputSchema,
  GetBackupPlanFromJSONOutputSchema,
  GetBackupPlanFromTemplateOutputSchema,
  GetBackupPlanOutputSchema,
  GetBackupSelectionOutputSchema,
  IAMRoleArnSchema,
  ListBackupPlanTemplatesOutputSchema,
  ListBackupPlanVersionsOutputSchema,
  ListBackupPlansOutputSchema,
  ListBackupSelectionsOutputSchema,
  ListOfTagsSchema,
  ResourceArnsSchema,
  TagValueSchema,
  UpdateBackupPlanOutputSchema,
} from '../components'

const t = initTRPC.create()

export const backupRouter = t.router({
  getBackupPlans: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        includeDeleted: z.boolean().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListBackupPlansOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBackupPlans: t.procedure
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
    .output(CreateBackupPlanOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupPlansBackupPlanIdSelections: t.procedure
    .input(
      z.object({
        backupPlanId: z.string(),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListBackupSelectionsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBackupPlansBackupPlanIdSelections: t.procedure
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
    .output(CreateBackupSelectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackupPlansBackupPlanId: t.procedure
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
    .output(UpdateBackupPlanOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBackupPlansBackupPlanId: t.procedure
    .input(z.object({ backupPlanId: z.string() }))
    .output(DeleteBackupPlanOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupPlansBackupPlanIdSelectionsSelectionId: t.procedure
    .input(z.object({ backupPlanId: z.string(), selectionId: z.string() }))
    .output(GetBackupSelectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBackupPlansBackupPlanIdSelectionsSelectionId: t.procedure
    .input(z.object({ backupPlanId: z.string(), selectionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupPlansBackupPlanIdToTemplate: t.procedure
    .input(z.object({ backupPlanId: z.string() }))
    .output(ExportBackupPlanTemplateOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupPlansBackupPlanId: t.procedure
    .input(z.object({ backupPlanId: z.string(), versionId: z.string().exactOptional() }))
    .output(GetBackupPlanOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackupTemplateJsonToPlan: t.procedure
    .input(
      z.object({
        BackupPlanTemplateJson: z
          .string()
          .meta({ description: 'A customer-supplied backup plan document in JSON format.' }),
      }),
    )
    .output(GetBackupPlanFromJSONOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupTemplatePlansTemplateIdToPlan: t.procedure
    .input(z.object({ templateId: z.string() }))
    .output(GetBackupPlanFromTemplateOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupTemplatePlans: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListBackupPlanTemplatesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupPlansBackupPlanIdVersions: t.procedure
    .input(
      z.object({
        backupPlanId: z.string(),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListBackupPlanVersionsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
