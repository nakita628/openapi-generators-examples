import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        accountId: v.string(),
        vaultName: v.string(),
        uploadId: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(v.string()),
      }),
    )
    .output(ListPartsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountIdVaultsVaultNameMultipartUploadsUploadId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        vaultName: v.string(),
        uploadId: v.string(),
        body: v.optional(v.pipe(v.string(), v.description('The data to upload.'))),
      }),
    )
    .output(UploadMultipartPartOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameMultipartUploadsUploadId: t.procedure
    .input(v.object({ accountId: v.string(), vaultName: v.string(), uploadId: v.string() }))
    .output(ArchiveCreationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIdVaultsVaultNameMultipartUploadsUploadId: t.procedure
    .input(v.object({ accountId: v.string(), vaultName: v.string(), uploadId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameLockPolicy: t.procedure
    .input(v.object({ accountId: v.string(), vaultName: v.string() }))
    .output(GetVaultLockOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameLockPolicy: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        vaultName: v.string(),
        policy: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Policy: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The vault lock policy.')),
                ]),
              }),
            ),
            v.description('Contains the vault lock policy.'),
          ),
        ),
      }),
    )
    .output(InitiateVaultLockOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIdVaultsVaultNameLockPolicy: t.procedure
    .input(v.object({ accountId: v.string(), vaultName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameTagsOperationAdd: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        vaultName: v.string(),
        operation: v.literal('add'),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'The tags to add to the vault. Each tag is composed of a key and a value. The value can be an empty string.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameLockPolicyLockId: t.procedure
    .input(v.object({ accountId: v.string(), vaultName: v.string(), lockId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultName: t.procedure
    .input(v.object({ accountId: v.string(), vaultName: v.string() }))
    .output(DescribeVaultOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountIdVaultsVaultName: t.procedure
    .input(v.object({ accountId: v.string(), vaultName: v.string() }))
    .output(CreateVaultOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIdVaultsVaultName: t.procedure
    .input(v.object({ accountId: v.string(), vaultName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIdVaultsVaultNameArchivesArchiveId: t.procedure
    .input(v.object({ accountId: v.string(), vaultName: v.string(), archiveId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameAccessPolicy: t.procedure
    .input(v.object({ accountId: v.string(), vaultName: v.string() }))
    .output(GetVaultAccessPolicyOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountIdVaultsVaultNameAccessPolicy: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        vaultName: v.string(),
        policy: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Policy: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The vault access policy.')),
                ]),
              }),
            ),
            v.description('Contains the vault access policy.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIdVaultsVaultNameAccessPolicy: t.procedure
    .input(v.object({ accountId: v.string(), vaultName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameNotificationConfiguration: t.procedure
    .input(v.object({ accountId: v.string(), vaultName: v.string() }))
    .output(GetVaultNotificationsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountIdVaultsVaultNameNotificationConfiguration: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        vaultName: v.string(),
        vaultNotificationConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SNSTopic: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Simple Notification Service (Amazon SNS) topic Amazon Resource Name (ARN).',
                    ),
                  ),
                ]),
                Events: v.intersect([
                  NotificationEventListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of one or more events for which Amazon S3 Glacier will send a notification to the specified Amazon SNS topic.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description("Represents a vault's notification configuration."),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIdVaultsVaultNameNotificationConfiguration: t.procedure
    .input(v.object({ accountId: v.string(), vaultName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameJobsJobId: t.procedure
    .input(v.object({ accountId: v.string(), vaultName: v.string(), jobId: v.string() }))
    .output(GlacierJobDescriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdPoliciesDataRetrieval: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(GetDataRetrievalPolicyOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountIdPoliciesDataRetrieval: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        Policy: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Rules: v.intersect([
                  DataRetrievalRulesListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The policy rule. Although this is a list type, currently there must be only one rule, which contains a Strategy field and optionally a BytesPerHour field.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Data retrieval policy.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameJobsJobIdOutput: t.procedure
    .input(v.object({ accountId: v.string(), vaultName: v.string(), jobId: v.string() }))
    .output(GetJobOutputOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameJobs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        vaultName: v.string(),
        limit: v.optional(v.string()),
        marker: v.optional(v.string()),
        statuscode: v.optional(v.string()),
        completed: v.optional(v.string()),
      }),
    )
    .output(ListJobsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameJobs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        vaultName: v.string(),
        jobParameters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Format: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'When initiating a job to retrieve a vault inventory, you can optionally add this parameter to your request to specify the output format. If you are initiating an inventory job and do not specify a Format field, JSON is the default format. Valid values are "CSV" and "JSON".',
                    ),
                  ),
                ]),
                Type: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The job type. You can initiate a job to perform a select query on an archive, retrieve an archive, or get an inventory of a vault. Valid values are "select", "archive-retrieval" and "inventory-retrieval".',
                    ),
                  ),
                ]),
                ArchiveId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ID of the archive that you want to retrieve. This field is required only if <code>Type</code> is set to <code>select</code> or <code>archive-retrieval</code>code&gt;. An error occurs if you specify this request parameter for an inventory retrieval job request. ',
                    ),
                  ),
                ]),
                Description: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The optional description for the job. The description must be less than or equal to 1,024 bytes. The allowable characters are 7-bit ASCII without control codes-specifically, ASCII values 32-126 decimal or 0x20-0x7E hexadecimal.',
                    ),
                  ),
                ]),
                SNSTopic: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon SNS topic ARN to which Amazon S3 Glacier sends a notification when the job is completed and the output is ready for you to download. The specified topic publishes the notification to its subscribers. The SNS topic must exist.',
                    ),
                  ),
                ]),
                RetrievalByteRange: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The byte range to retrieve for an archive retrieval. in the form "<i>StartByteValue</i>-<i>EndByteValue</i>" If not specified, the whole archive is retrieved. If specified, the byte range must be megabyte (1024*1024) aligned which means that <i>StartByteValue</i> must be divisible by 1 MB and <i>EndByteValue</i> plus 1 must be divisible by 1 MB or be the end of the archive specified as the archive byte size value minus 1. If RetrievalByteRange is not megabyte aligned, this operation returns a 400 response. </p> <p>An error occurs if you specify this field for an inventory retrieval job request.</p>',
                    ),
                  ),
                ]),
                Tier: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The tier to use for a select or an archive retrieval job. Valid values are <code>Expedited</code>, <code>Standard</code>, or <code>Bulk</code>. <code>Standard</code> is the default.',
                    ),
                  ),
                ]),
                InventoryRetrievalParameters: v.intersect([
                  InventoryRetrievalJobInputSchema,
                  v.pipe(
                    v.any(),
                    v.description('Input parameters used for range inventory retrieval.'),
                  ),
                ]),
                SelectParameters: v.intersect([
                  SelectParametersSchema,
                  v.pipe(v.any(), v.description('Contains the parameters that define a job.')),
                ]),
                OutputLocation: v.intersect([
                  OutputLocationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Contains information about the location where the select job results are stored.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Provides options for defining a job.'),
          ),
        ),
      }),
    )
    .output(InitiateJobOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameMultipartUploads: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        vaultName: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(v.string()),
      }),
    )
    .output(ListMultipartUploadsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameMultipartUploads: t.procedure
    .input(v.object({ accountId: v.string(), vaultName: v.string() }))
    .output(InitiateMultipartUploadOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdProvisionedCapacity: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(ListProvisionedCapacityOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdProvisionedCapacity: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(PurchaseProvisionedCapacityOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameTags: t.procedure
    .input(v.object({ accountId: v.string(), vaultName: v.string() }))
    .output(ListTagsForVaultOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaults: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(v.string()),
      }),
    )
    .output(ListVaultsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameTagsOperationRemove: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        vaultName: v.string(),
        operation: v.literal('remove'),
        TagKeys: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description('A list of tag keys. Each corresponding tag is removed from the vault.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameArchives: t.procedure
    .input(
      v.object({
        vaultName: v.string(),
        accountId: v.string(),
        body: v.optional(v.pipe(v.string(), v.description('The data to upload.'))),
      }),
    )
    .output(ArchiveCreationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
