import { os } from '@orpc/server'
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

export const postV1beta3HumanReviewConfigReviewDocument = os
  .route({
    method: 'POST',
    path: '/v1beta3/{humanReviewConfig}:reviewDocument',
    tags: ['projects'],
    description:
      'Send a document for Human Review. The input document should be processed by the specified processor.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      humanReviewConfig: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      document: v.optional(GoogleCloudDocumentaiV1beta3DocumentSchema),
      documentSchema: v.optional(GoogleCloudDocumentaiV1beta3DocumentSchemaSchema),
      enableSchemaValidation: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the validation should be performed on the ad-hoc review request.'),
        ),
      ),
      inlineDocument: v.optional(GoogleCloudDocumentaiV1beta3DocumentSchema),
      priority: v.optional(
        v.pipe(
          v.picklist(['DEFAULT', 'URGENT']),
          v.description('The priority of the human review task.'),
        ),
      ),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta3Name = os
  .route({
    method: 'GET',
    path: '/v1beta3/{name}',
    tags: ['projects'],
    description: 'Gets a processor type detail.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      name: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      filter: v.optional(v.string()),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(GoogleCloudDocumentaiV1beta3ProcessorTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1beta3Name = os
  .route({
    method: 'DELETE',
    path: '/v1beta3/{name}',
    tags: ['projects'],
    description:
      'Deletes the processor version, all artifacts under the processor version will be deleted.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      name: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta3NameLocations = os
  .route({
    method: 'GET',
    path: '/v1beta3/{name}/locations',
    tags: ['projects'],
    description: 'Lists information about the supported locations for this service.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      name: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      filter: v.optional(v.string()),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(GoogleCloudLocationListLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta3NameBatchProcess = os
  .route({
    method: 'POST',
    path: '/v1beta3/{name}:batchProcess',
    tags: ['projects'],
    description:
      'LRO endpoint to batch process many documents. The output is written to Cloud Storage as JSON in the [Document] format.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      name: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      documentOutputConfig: v.optional(GoogleCloudDocumentaiV1beta3DocumentOutputConfigSchema),
      inputConfigs: v.optional(
        v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfigSchema),
          v.description('The input config for each single document in the batch process.'),
        ),
      ),
      inputDocuments: v.optional(GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema),
      outputConfig: v.optional(
        GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfigSchema,
      ),
      processOptions: v.optional(GoogleCloudDocumentaiV1beta3ProcessOptionsSchema),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta3NameCancel = os
  .route({
    method: 'POST',
    path: '/v1beta3/{name}:cancel',
    tags: ['projects'],
    description:
      "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      name: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta3NameDeploy = os
  .route({
    method: 'POST',
    path: '/v1beta3/{name}:deploy',
    tags: ['projects'],
    description: 'Deploys the processor version.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      name: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta3NameDisable = os
  .route({
    method: 'POST',
    path: '/v1beta3/{name}:disable',
    tags: ['projects'],
    description: 'Disables a processor',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      name: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta3NameEnable = os
  .route({
    method: 'POST',
    path: '/v1beta3/{name}:enable',
    tags: ['projects'],
    description: 'Enables a processor',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      name: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta3NameProcess = os
  .route({
    method: 'POST',
    path: '/v1beta3/{name}:process',
    tags: ['projects'],
    description: 'Processes a single document.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      name: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      document: v.optional(GoogleCloudDocumentaiV1beta3DocumentSchema),
      fieldMask: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Specifies which fields to include in ProcessResponse's document. Only supports top level document and pages field so it must be in the form of `{document_field_name}` or `pages.{page_field_name}`.",
          ),
        ),
      ),
      inlineDocument: v.optional(GoogleCloudDocumentaiV1beta3DocumentSchema),
      processOptions: v.optional(GoogleCloudDocumentaiV1beta3ProcessOptionsSchema),
      rawDocument: v.optional(GoogleCloudDocumentaiV1beta3RawDocumentSchema),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta3NameUndeploy = os
  .route({
    method: 'POST',
    path: '/v1beta3/{name}:undeploy',
    tags: ['projects'],
    description: 'Undeploys the processor version.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      name: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta3ParentEvaluations = os
  .route({
    method: 'GET',
    path: '/v1beta3/{parent}/evaluations',
    tags: ['projects'],
    description: 'Retrieves a set of evaluations for a given processor version.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      parent: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(GoogleCloudDocumentaiV1beta3ListEvaluationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta3ParentProcessorTypes = os
  .route({
    method: 'GET',
    path: '/v1beta3/{parent}/processorTypes',
    tags: ['projects'],
    description: 'Lists the processor types that exist.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      parent: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(GoogleCloudDocumentaiV1beta3ListProcessorTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta3ParentProcessorVersions = os
  .route({
    method: 'GET',
    path: '/v1beta3/{parent}/processorVersions',
    tags: ['projects'],
    description: 'Lists all versions of a processor.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      parent: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta3ParentProcessorVersionsImportProcessorVersion = os
  .route({
    method: 'POST',
    path: '/v1beta3/{parent}/processorVersions:importProcessorVersion',
    tags: ['projects'],
    description: 'Imports a processor version from source processor version.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      parent: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      processorVersionSource: v.optional(
        v.pipe(v.string(), v.description('The source processor version to import from.')),
      ),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta3ParentProcessorVersionsTrain = os
  .route({
    method: 'POST',
    path: '/v1beta3/{parent}/processorVersions:train',
    tags: ['projects'],
    description:
      'Trains a new processor version. Operation metadata is returned as cloud_documentai_core.TrainProcessorVersionMetadata.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      parent: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      baseProcessorVersion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional. The processor version to use as a base for training. This processor version must be a child of `parent`. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processorVersion}`.',
          ),
        ),
      ),
      documentSchema: v.optional(GoogleCloudDocumentaiV1beta3DocumentSchemaSchema),
      inputData: v.optional(
        GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema,
      ),
      processorVersion: v.optional(GoogleCloudDocumentaiV1beta3ProcessorVersionSchema),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta3ParentProcessors = os
  .route({
    method: 'GET',
    path: '/v1beta3/{parent}/processors',
    tags: ['projects'],
    description: 'Lists all processors which belong to this project.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      parent: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(GoogleCloudDocumentaiV1beta3ListProcessorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta3ParentProcessors = os
  .route({
    method: 'POST',
    path: '/v1beta3/{parent}/processors',
    tags: ['projects'],
    description:
      'Creates a processor from the type processor that the user chose. The processor will be at "ENABLED" state by default after its creation.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      parent: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta3ParentFetchProcessorTypes = os
  .route({
    method: 'GET',
    path: '/v1beta3/{parent}:fetchProcessorTypes',
    tags: ['projects'],
    description:
      'Fetches processor types. Note that we do not use ListProcessorTypes here because it is not paginated.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      parent: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta3ProcessorVersionEvaluateProcessorVersion = os
  .route({
    method: 'POST',
    path: '/v1beta3/{processorVersion}:evaluateProcessorVersion',
    tags: ['projects'],
    description:
      'Evaluates a ProcessorVersion against annotated documents, producing an Evaluation.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      processorVersion: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      evaluationDocuments: v.optional(GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta3ProcessorSetDefaultProcessorVersion = os
  .route({
    method: 'POST',
    path: '/v1beta3/{processor}:setDefaultProcessorVersion',
    tags: ['projects'],
    description:
      'Set the default (active) version of a Processor that will be used in ProcessDocument and BatchProcessDocuments.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      processor: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
