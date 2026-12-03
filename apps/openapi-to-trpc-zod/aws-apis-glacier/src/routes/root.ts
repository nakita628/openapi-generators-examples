import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ArchiveCreationOutputSchema,
  CreateVaultOutputSchema,
  DataRetrievalRulesListSchema,
  DescribeVaultOutputSchema,
  GetDataRetrievalPolicyOutputSchema,
  GetJobOutputOutputSchema,
  GetVaultAccessPolicyOutputSchema,
  GetVaultLockOutputSchema,
  GetVaultNotificationsOutputSchema,
  GlacierJobDescriptionSchema,
  InitiateJobOutputSchema,
  InitiateMultipartUploadOutputSchema,
  InitiateVaultLockOutputSchema,
  InventoryRetrievalJobInputSchema,
  ListJobsOutputSchema,
  ListMultipartUploadsOutputSchema,
  ListPartsOutputSchema,
  ListProvisionedCapacityOutputSchema,
  ListTagsForVaultOutputSchema,
  ListVaultsOutputSchema,
  NotificationEventListSchema,
  OutputLocationSchema,
  PurchaseProvisionedCapacityOutputSchema,
  SelectParametersSchema,
  StringSchema,
  TagValueSchema,
  UploadMultipartPartOutputSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getAccountIdVaultsVaultNameMultipartUploadsUploadId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        vaultName: z.string(),
        uploadId: z.string(),
        marker: z.string().exactOptional(),
        limit: z.string().exactOptional(),
      }),
    )
    .output(ListPartsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountIdVaultsVaultNameMultipartUploadsUploadId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        vaultName: z.string(),
        uploadId: z.string(),
        body: z.string().meta({ description: 'The data to upload.' }).exactOptional(),
      }),
    )
    .output(UploadMultipartPartOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameMultipartUploadsUploadId: t.procedure
    .input(z.object({ accountId: z.string(), vaultName: z.string(), uploadId: z.string() }))
    .output(ArchiveCreationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIdVaultsVaultNameMultipartUploadsUploadId: t.procedure
    .input(z.object({ accountId: z.string(), vaultName: z.string(), uploadId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameLockPolicy: t.procedure
    .input(z.object({ accountId: z.string(), vaultName: z.string() }))
    .output(GetVaultLockOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameLockPolicy: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        vaultName: z.string(),
        policy: z
          .object({
            Policy: z
              .intersection(StringSchema, z.any().meta({ description: 'The vault lock policy.' }))
              .exactOptional(),
          })
          .meta({ description: 'Contains the vault lock policy.' })
          .exactOptional(),
      }),
    )
    .output(InitiateVaultLockOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIdVaultsVaultNameLockPolicy: t.procedure
    .input(z.object({ accountId: z.string(), vaultName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameTagsOperationAdd: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        vaultName: z.string(),
        operation: z.literal('add'),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags to add to the vault. Each tag is composed of a key and a value. The value can be an empty string.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameLockPolicyLockId: t.procedure
    .input(z.object({ accountId: z.string(), vaultName: z.string(), lockId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultName: t.procedure
    .input(z.object({ accountId: z.string(), vaultName: z.string() }))
    .output(DescribeVaultOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountIdVaultsVaultName: t.procedure
    .input(z.object({ accountId: z.string(), vaultName: z.string() }))
    .output(CreateVaultOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIdVaultsVaultName: t.procedure
    .input(z.object({ accountId: z.string(), vaultName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIdVaultsVaultNameArchivesArchiveId: t.procedure
    .input(z.object({ accountId: z.string(), vaultName: z.string(), archiveId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameAccessPolicy: t.procedure
    .input(z.object({ accountId: z.string(), vaultName: z.string() }))
    .output(GetVaultAccessPolicyOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountIdVaultsVaultNameAccessPolicy: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        vaultName: z.string(),
        policy: z
          .object({
            Policy: z
              .intersection(StringSchema, z.any().meta({ description: 'The vault access policy.' }))
              .exactOptional(),
          })
          .meta({ description: 'Contains the vault access policy.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIdVaultsVaultNameAccessPolicy: t.procedure
    .input(z.object({ accountId: z.string(), vaultName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameNotificationConfiguration: t.procedure
    .input(z.object({ accountId: z.string(), vaultName: z.string() }))
    .output(GetVaultNotificationsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountIdVaultsVaultNameNotificationConfiguration: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        vaultName: z.string(),
        vaultNotificationConfig: z
          .object({
            SNSTopic: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Simple Notification Service (Amazon SNS) topic Amazon Resource Name (ARN).',
                  }),
              )
              .exactOptional(),
            Events: z
              .intersection(
                NotificationEventListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of one or more events for which Amazon S3 Glacier will send a notification to the specified Amazon SNS topic.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: "Represents a vault's notification configuration." })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIdVaultsVaultNameNotificationConfiguration: t.procedure
    .input(z.object({ accountId: z.string(), vaultName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameJobsJobId: t.procedure
    .input(z.object({ accountId: z.string(), vaultName: z.string(), jobId: z.string() }))
    .output(GlacierJobDescriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdPoliciesDataRetrieval: t.procedure
    .input(z.object({ accountId: z.string() }))
    .output(GetDataRetrievalPolicyOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountIdPoliciesDataRetrieval: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        Policy: z
          .object({
            Rules: z
              .intersection(
                DataRetrievalRulesListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The policy rule. Although this is a list type, currently there must be only one rule, which contains a Strategy field and optionally a BytesPerHour field.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Data retrieval policy.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameJobsJobIdOutput: t.procedure
    .input(z.object({ accountId: z.string(), vaultName: z.string(), jobId: z.string() }))
    .output(GetJobOutputOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameJobs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        vaultName: z.string(),
        limit: z.string().exactOptional(),
        marker: z.string().exactOptional(),
        statuscode: z.string().exactOptional(),
        completed: z.string().exactOptional(),
      }),
    )
    .output(ListJobsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameJobs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        vaultName: z.string(),
        jobParameters: z
          .object({
            Format: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'When initiating a job to retrieve a vault inventory, you can optionally add this parameter to your request to specify the output format. If you are initiating an inventory job and do not specify a Format field, JSON is the default format. Valid values are "CSV" and "JSON".',
                  }),
              )
              .exactOptional(),
            Type: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The job type. You can initiate a job to perform a select query on an archive, retrieve an archive, or get an inventory of a vault. Valid values are "select", "archive-retrieval" and "inventory-retrieval".',
                  }),
              )
              .exactOptional(),
            ArchiveId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ID of the archive that you want to retrieve. This field is required only if <code>Type</code> is set to <code>select</code> or <code>archive-retrieval</code>code&gt;. An error occurs if you specify this request parameter for an inventory retrieval job request. ',
                  }),
              )
              .exactOptional(),
            Description: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The optional description for the job. The description must be less than or equal to 1,024 bytes. The allowable characters are 7-bit ASCII without control codes-specifically, ASCII values 32-126 decimal or 0x20-0x7E hexadecimal.',
                  }),
              )
              .exactOptional(),
            SNSTopic: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon SNS topic ARN to which Amazon S3 Glacier sends a notification when the job is completed and the output is ready for you to download. The specified topic publishes the notification to its subscribers. The SNS topic must exist.',
                  }),
              )
              .exactOptional(),
            RetrievalByteRange: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The byte range to retrieve for an archive retrieval. in the form "<i>StartByteValue</i>-<i>EndByteValue</i>" If not specified, the whole archive is retrieved. If specified, the byte range must be megabyte (1024*1024) aligned which means that <i>StartByteValue</i> must be divisible by 1 MB and <i>EndByteValue</i> plus 1 must be divisible by 1 MB or be the end of the archive specified as the archive byte size value minus 1. If RetrievalByteRange is not megabyte aligned, this operation returns a 400 response. </p> <p>An error occurs if you specify this field for an inventory retrieval job request.</p>',
                  }),
              )
              .exactOptional(),
            Tier: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The tier to use for a select or an archive retrieval job. Valid values are <code>Expedited</code>, <code>Standard</code>, or <code>Bulk</code>. <code>Standard</code> is the default.',
                  }),
              )
              .exactOptional(),
            InventoryRetrievalParameters: z
              .intersection(
                InventoryRetrievalJobInputSchema,
                z
                  .any()
                  .meta({ description: 'Input parameters used for range inventory retrieval.' }),
              )
              .exactOptional(),
            SelectParameters: z
              .intersection(
                SelectParametersSchema,
                z.any().meta({ description: 'Contains the parameters that define a job.' }),
              )
              .exactOptional(),
            OutputLocation: z
              .intersection(
                OutputLocationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Contains information about the location where the select job results are stored.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Provides options for defining a job.' })
          .exactOptional(),
      }),
    )
    .output(InitiateJobOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameMultipartUploads: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        vaultName: z.string(),
        marker: z.string().exactOptional(),
        limit: z.string().exactOptional(),
      }),
    )
    .output(ListMultipartUploadsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameMultipartUploads: t.procedure
    .input(z.object({ accountId: z.string(), vaultName: z.string() }))
    .output(InitiateMultipartUploadOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdProvisionedCapacity: t.procedure
    .input(z.object({ accountId: z.string() }))
    .output(ListProvisionedCapacityOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdProvisionedCapacity: t.procedure
    .input(z.object({ accountId: z.string() }))
    .output(PurchaseProvisionedCapacityOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameTags: t.procedure
    .input(z.object({ accountId: z.string(), vaultName: z.string() }))
    .output(ListTagsForVaultOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaults: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        marker: z.string().exactOptional(),
        limit: z.string().exactOptional(),
      }),
    )
    .output(ListVaultsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameTagsOperationRemove: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        vaultName: z.string(),
        operation: z.literal('remove'),
        TagKeys: z
          .array(StringSchema)
          .meta({
            description: 'A list of tag keys. Each corresponding tag is removed from the vault.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameArchives: t.procedure
    .input(
      z.object({
        vaultName: z.string(),
        accountId: z.string(),
        body: z.string().meta({ description: 'The data to upload.' }).exactOptional(),
      }),
    )
    .output(ArchiveCreationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
