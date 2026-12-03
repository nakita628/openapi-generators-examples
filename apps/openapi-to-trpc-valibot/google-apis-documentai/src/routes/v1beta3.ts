import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema,
  GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfigSchema,
  GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfigSchema,
  GoogleCloudDocumentaiV1beta3DocumentOutputConfigSchema,
  GoogleCloudDocumentaiV1beta3DocumentSchema,
  GoogleCloudDocumentaiV1beta3DocumentSchemaSchema,
  GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponseSchema,
  GoogleCloudDocumentaiV1beta3ListEvaluationsResponseSchema,
  GoogleCloudDocumentaiV1beta3ListProcessorTypesResponseSchema,
  GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponseSchema,
  GoogleCloudDocumentaiV1beta3ListProcessorsResponseSchema,
  GoogleCloudDocumentaiV1beta3ProcessOptionsSchema,
  GoogleCloudDocumentaiV1beta3ProcessResponseSchema,
  GoogleCloudDocumentaiV1beta3ProcessorSchema,
  GoogleCloudDocumentaiV1beta3ProcessorTypeSchema,
  GoogleCloudDocumentaiV1beta3ProcessorVersionSchema,
  GoogleCloudDocumentaiV1beta3RawDocumentSchema,
  GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema,
  GoogleCloudLocationListLocationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
} from '../components'

const t = initTRPC.create()

export const v1beta3Router = t.router({
  postV1beta3HumanReviewConfigReviewDocument: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        humanReviewConfig: v.string(),
        document: v.optional(
          v.pipe(
            GoogleCloudDocumentaiV1beta3DocumentSchema,
            v.description('The document that needs human review.'),
          ),
        ),
        documentSchema: v.optional(
          v.pipe(
            GoogleCloudDocumentaiV1beta3DocumentSchemaSchema,
            v.description('The document schema of the human review task.'),
          ),
        ),
        enableSchemaValidation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the validation should be performed on the ad-hoc review request.',
            ),
          ),
        ),
        inlineDocument: v.optional(
          v.pipe(
            GoogleCloudDocumentaiV1beta3DocumentSchema,
            v.description('An inline document proto.'),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.picklist(['DEFAULT', 'URGENT']),
            v.description('The priority of the human review task.'),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta3Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudDocumentaiV1beta3ProcessorTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta3Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta3NameLocations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudLocationListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta3NameBatchProcess: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        documentOutputConfig: v.optional(
          v.pipe(
            GoogleCloudDocumentaiV1beta3DocumentOutputConfigSchema,
            v.description('The overall output config for batch process.'),
          ),
        ),
        inputConfigs: v.optional(
          v.pipe(
            v.array(GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfigSchema),
            v.description('The input config for each single document in the batch process.'),
          ),
        ),
        inputDocuments: v.optional(
          v.pipe(
            GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema,
            v.description('The input documents for batch process.'),
          ),
        ),
        outputConfig: v.optional(
          v.pipe(
            GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfigSchema,
            v.description('The overall output config for batch process.'),
          ),
        ),
        processOptions: v.optional(
          v.pipe(
            GoogleCloudDocumentaiV1beta3ProcessOptionsSchema,
            v.description('Inference-time options for the process API'),
          ),
        ),
        skipHumanReview: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether Human Review feature should be skipped for this request. Default to false.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta3NameCancel: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta3NameDeploy: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta3NameDisable: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta3NameEnable: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta3NameProcess: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        document: v.optional(
          v.pipe(
            GoogleCloudDocumentaiV1beta3DocumentSchema,
            v.description(
              'The document payload, the [content] and [mime_type] fields must be set.',
            ),
          ),
        ),
        fieldMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Specifies which fields to include in ProcessResponse's document. Only supports top level document and pages field so it must be in the form of `{document_field_name}` or `pages.{page_field_name}`.",
            ),
          ),
        ),
        inlineDocument: v.optional(
          v.pipe(
            GoogleCloudDocumentaiV1beta3DocumentSchema,
            v.description('An inline document proto.'),
          ),
        ),
        processOptions: v.optional(
          v.pipe(
            GoogleCloudDocumentaiV1beta3ProcessOptionsSchema,
            v.description('Inference-time options for the process API'),
          ),
        ),
        rawDocument: v.optional(
          v.pipe(
            GoogleCloudDocumentaiV1beta3RawDocumentSchema,
            v.description('A raw document content (bytes).'),
          ),
        ),
        skipHumanReview: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether Human Review feature should be skipped for this request. Default to false.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudDocumentaiV1beta3ProcessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta3NameUndeploy: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta3ParentEvaluations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudDocumentaiV1beta3ListEvaluationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta3ParentProcessorTypes: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudDocumentaiV1beta3ListProcessorTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta3ParentProcessorVersions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta3ParentProcessorVersionsImportProcessorVersion: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        processorVersionSource: v.optional(
          v.pipe(v.string(), v.description('The source processor version to import from.')),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta3ParentProcessorVersionsTrain: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        baseProcessorVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The processor version to use as a base for training. This processor version must be a child of `parent`. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processorVersion}`.',
            ),
          ),
        ),
        documentSchema: v.optional(
          v.pipe(
            GoogleCloudDocumentaiV1beta3DocumentSchemaSchema,
            v.description('Optional. The schema the processor version will be trained with.'),
          ),
        ),
        inputData: v.optional(
          v.pipe(
            GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema,
            v.description('Optional. The input data used to train the `ProcessorVersion`.'),
          ),
        ),
        processorVersion: v.optional(
          v.pipe(
            GoogleCloudDocumentaiV1beta3ProcessorVersionSchema,
            v.description('Required. The processor version to be created.'),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta3ParentProcessors: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudDocumentaiV1beta3ListProcessorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta3ParentProcessors: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        createTime: v.optional(
          v.pipe(v.string(), v.description('The time the processor was created.')),
        ),
        defaultProcessorVersion: v.optional(
          v.pipe(v.string(), v.description('The default processor version.')),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('The display name of the processor.')),
        ),
        kmsKeyName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The KMS key used for encryption/decryption in CMEK scenarios. See https://cloud.google.com/security-key-management.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Immutable. The resource name of the processor. Format: `projects/{project}/locations/{location}/processors/{processor}`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        processEndpoint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Immutable. The http endpoint that can be called to invoke processing.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ENABLED',
              'DISABLED',
              'ENABLING',
              'DISABLING',
              'CREATING',
              'FAILED',
              'DELETING',
            ]),
            v.description('Output only. The state of the processor.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The processor type, e.g., `OCR_PROCESSOR`, `INVOICE_PROCESSOR`, etc. To get a list of processors types, see FetchProcessorTypes.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudDocumentaiV1beta3ProcessorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta3ParentFetchProcessorTypes: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
      }),
    )
    .output(GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta3ProcessorVersionEvaluateProcessorVersion: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        processorVersion: v.string(),
        evaluationDocuments: v.optional(
          v.pipe(
            GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema,
            v.description(
              "Optional. The documents used in the evaluation. If unspecified, use the processor's dataset as evaluation input.",
            ),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta3ProcessorSetDefaultProcessorVersion: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        processor: v.string(),
        defaultProcessorVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The resource name of child ProcessorVersion to use as default. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{version}`',
            ),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
