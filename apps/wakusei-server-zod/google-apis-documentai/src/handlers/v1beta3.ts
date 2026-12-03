import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      humanReviewConfig: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      document: GoogleCloudDocumentaiV1beta3DocumentSchema.exactOptional(),
      documentSchema: GoogleCloudDocumentaiV1beta3DocumentSchemaSchema.exactOptional(),
      enableSchemaValidation: z
        .boolean()
        .meta({
          description: 'Whether the validation should be performed on the ad-hoc review request.',
        })
        .exactOptional(),
      inlineDocument: GoogleCloudDocumentaiV1beta3DocumentSchema.exactOptional(),
      priority: z
        .enum(['DEFAULT', 'URGENT'])
        .meta({ description: 'The priority of the human review task.' })
        .exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      documentOutputConfig: GoogleCloudDocumentaiV1beta3DocumentOutputConfigSchema.exactOptional(),
      inputConfigs: z
        .array(GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfigSchema)
        .meta({ description: 'The input config for each single document in the batch process.' })
        .exactOptional(),
      inputDocuments: GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema.exactOptional(),
      outputConfig:
        GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfigSchema.exactOptional(),
      processOptions: GoogleCloudDocumentaiV1beta3ProcessOptionsSchema.exactOptional(),
      skipHumanReview: z
        .boolean()
        .meta({
          description:
            'Whether Human Review feature should be skipped for this request. Default to false.',
        })
        .exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      document: GoogleCloudDocumentaiV1beta3DocumentSchema.exactOptional(),
      fieldMask: z
        .string()
        .meta({
          description:
            "Specifies which fields to include in ProcessResponse's document. Only supports top level document and pages field so it must be in the form of `{document_field_name}` or `pages.{page_field_name}`.",
        })
        .exactOptional(),
      inlineDocument: GoogleCloudDocumentaiV1beta3DocumentSchema.exactOptional(),
      processOptions: GoogleCloudDocumentaiV1beta3ProcessOptionsSchema.exactOptional(),
      rawDocument: GoogleCloudDocumentaiV1beta3RawDocumentSchema.exactOptional(),
      skipHumanReview: z
        .boolean()
        .meta({
          description:
            'Whether Human Review feature should be skipped for this request. Default to false.',
        })
        .exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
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
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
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
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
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
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      processorVersionSource: z
        .string()
        .meta({ description: 'The source processor version to import from.' })
        .exactOptional(),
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
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      baseProcessorVersion: z
        .string()
        .meta({
          description:
            'Optional. The processor version to use as a base for training. This processor version must be a child of `parent`. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processorVersion}`.',
        })
        .exactOptional(),
      documentSchema: GoogleCloudDocumentaiV1beta3DocumentSchemaSchema.exactOptional(),
      inputData:
        GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema.exactOptional(),
      processorVersion: GoogleCloudDocumentaiV1beta3ProcessorVersionSchema.exactOptional(),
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
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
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
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      createTime: z
        .string()
        .meta({ description: 'The time the processor was created.' })
        .exactOptional(),
      defaultProcessorVersion: z
        .string()
        .meta({ description: 'The default processor version.' })
        .exactOptional(),
      displayName: z
        .string()
        .meta({ description: 'The display name of the processor.' })
        .exactOptional(),
      kmsKeyName: z
        .string()
        .meta({
          description:
            'The KMS key used for encryption/decryption in CMEK scenarios. See https://cloud.google.com/security-key-management.',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'Output only. Immutable. The resource name of the processor. Format: `projects/{project}/locations/{location}/processors/{processor}`',
          readOnly: true,
        })
        .exactOptional(),
      processEndpoint: z
        .string()
        .meta({
          description:
            'Output only. Immutable. The http endpoint that can be called to invoke processing.',
          readOnly: true,
        })
        .exactOptional(),
      state: z
        .enum([
          'STATE_UNSPECIFIED',
          'ENABLED',
          'DISABLED',
          'ENABLING',
          'DISABLING',
          'CREATING',
          'FAILED',
          'DELETING',
        ])
        .meta({ description: 'Output only. The state of the processor.', readOnly: true })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description:
            'The processor type, e.g., `OCR_PROCESSOR`, `INVOICE_PROCESSOR`, etc. To get a list of processors types, see FetchProcessorTypes.',
        })
        .exactOptional(),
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
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
    z.object({
      processorVersion: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      evaluationDocuments:
        GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema.exactOptional(),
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
    z.object({
      processor: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      defaultProcessorVersion: z
        .string()
        .meta({
          description:
            'Required. The resource name of child ProcessorVersion to use as default. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{version}`',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
