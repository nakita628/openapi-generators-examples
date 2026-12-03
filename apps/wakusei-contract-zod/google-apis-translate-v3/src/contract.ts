import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AdaptiveMtDatasetSchema,
  AdaptiveMtTranslateResponseSchema,
  BatchDocumentInputConfigSchema,
  BatchDocumentOutputConfigSchema,
  DatasetInputConfigSchema,
  DatasetOutputConfigSchema,
  DetectLanguageResponseSchema,
  DocumentInputConfigSchema,
  DocumentOutputConfigSchema,
  EmptySchema,
  FileInputSourceSchema,
  GcsInputSourceSchema,
  GlossaryEntrySchema,
  GlossaryInputConfigSchema,
  GlossaryTermsPairSchema,
  GlossaryTermsSetSchema,
  ImportAdaptiveMtFileResponseSchema,
  InputConfigSchema,
  LanguageCodePairSchema,
  LanguageCodesSetSchema,
  ListAdaptiveMtDatasetsResponseSchema,
  ListAdaptiveMtFilesResponseSchema,
  ListAdaptiveMtSentencesResponseSchema,
  ListDatasetsResponseSchema,
  ListExamplesResponseSchema,
  ListGlossariesResponseSchema,
  ListGlossaryEntriesResponseSchema,
  ListLocationsResponseSchema,
  ListModelsResponseSchema,
  ListOperationsResponseSchema,
  OperationSchema,
  OutputConfigSchema,
  RomanizeTextResponseSchema,
  SupportedLanguagesSchema,
  TranslateDocumentResponseSchema,
  TranslateTextGlossaryConfigSchema,
  TranslateTextResponseSchema,
  TransliterationConfigSchema,
} from './components'

export const contract = {
  postV3DatasetExportData: oc
    .route({
      method: 'POST',
      path: '/v3/{dataset}:exportData',
      tags: ['projects'],
      description: "Exports dataset's data to the provided output location.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        dataset: z.string(),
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
        outputConfig: DatasetOutputConfigSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV3DatasetImportData: oc
    .route({
      method: 'POST',
      path: '/v3/{dataset}:importData',
      tags: ['projects'],
      description: 'Import sentence pairs into translation Dataset.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        dataset: z.string(),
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
        inputConfig: DatasetInputConfigSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV3Name: oc
    .route({
      method: 'GET',
      path: '/v3/{name}',
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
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
    .output(OperationSchema),
  deleteV3Name: oc
    .route({
      method: 'DELETE',
      path: '/v3/{name}',
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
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
    .output(EmptySchema),
  patchV3Name: oc
    .route({
      method: 'PATCH',
      path: '/v3/{name}',
      tags: ['projects'],
      description: 'Updates a glossary entry.',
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
        updateMask: z.string().exactOptional(),
        description: z
          .string()
          .meta({ description: 'Describes the glossary entry.' })
          .exactOptional(),
        termsPair: GlossaryTermsPairSchema.exactOptional(),
        termsSet: GlossaryTermsSetSchema.exactOptional(),
      }),
    )
    .output(GlossaryEntrySchema),
  getV3NameLocations: oc
    .route({
      method: 'GET',
      path: '/v3/{name}/locations',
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListLocationsResponseSchema),
  getV3NameOperations: oc
    .route({
      method: 'GET',
      path: '/v3/{name}/operations',
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListOperationsResponseSchema),
  postV3NameCancel: oc
    .route({
      method: 'POST',
      path: '/v3/{name}:cancel',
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
    .output(EmptySchema),
  postV3NameWait: oc
    .route({
      method: 'POST',
      path: '/v3/{name}:wait',
      tags: ['projects'],
      description:
        'Waits until the specified long-running operation is done or reaches at most a specified timeout, returning the latest state. If the operation is already done, the latest state is immediately returned. If the timeout specified is greater than the default HTTP/RPC timeout, the HTTP/RPC timeout is used. If the server does not support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Note that this method is on a best-effort basis. It may return the latest state before the specified timeout (including immediately), meaning even an immediate response is no guarantee that the operation is done.',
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
        timeout: z
          .string()
          .meta({
            description:
              'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV3ParentAdaptiveMtDatasets: oc
    .route({
      method: 'GET',
      path: '/v3/{parent}/adaptiveMtDatasets',
      tags: ['projects'],
      description: 'Lists all Adaptive MT datasets for which the caller has read permission.',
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
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAdaptiveMtDatasetsResponseSchema),
  postV3ParentAdaptiveMtDatasets: oc
    .route({
      method: 'POST',
      path: '/v3/{parent}/adaptiveMtDatasets',
      tags: ['projects'],
      description: 'Creates an Adaptive MT dataset.',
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
          .meta({
            description: 'Output only. Timestamp when this dataset was created.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'The name of the dataset to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
          })
          .exactOptional(),
        exampleCount: z
          .int32()
          .meta({ description: 'The number of examples in the dataset.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. The resource name of the dataset, in form of `projects/{project-number-or-id}/locations/{location_id}/adaptiveMtDatasets/{dataset_id}`',
          })
          .exactOptional(),
        sourceLanguageCode: z
          .string()
          .meta({ description: 'The BCP-47 language code of the source language.' })
          .exactOptional(),
        targetLanguageCode: z
          .string()
          .meta({ description: 'The BCP-47 language code of the target language.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Timestamp when this dataset was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(AdaptiveMtDatasetSchema),
  getV3ParentAdaptiveMtFiles: oc
    .route({
      method: 'GET',
      path: '/v3/{parent}/adaptiveMtFiles',
      tags: ['projects'],
      description: 'Lists all AdaptiveMtFiles associated to an AdaptiveMtDataset.',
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAdaptiveMtFilesResponseSchema),
  getV3ParentAdaptiveMtSentences: oc
    .route({
      method: 'GET',
      path: '/v3/{parent}/adaptiveMtSentences',
      tags: ['projects'],
      description: 'Lists all AdaptiveMtSentences under a given file/dataset.',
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAdaptiveMtSentencesResponseSchema),
  getV3ParentDatasets: oc
    .route({
      method: 'GET',
      path: '/v3/{parent}/datasets',
      tags: ['projects'],
      description: 'Lists datasets.',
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListDatasetsResponseSchema),
  postV3ParentDatasets: oc
    .route({
      method: 'POST',
      path: '/v3/{parent}/datasets',
      tags: ['projects'],
      description: 'Creates a Dataset.',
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
          .meta({
            description: 'Output only. Timestamp when this dataset was created.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'The name of the dataset to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
          })
          .exactOptional(),
        exampleCount: z
          .int32()
          .meta({
            description: 'Output only. The number of examples in the dataset.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name of the dataset, in form of `projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}`',
          })
          .exactOptional(),
        sourceLanguageCode: z
          .string()
          .meta({ description: 'The BCP-47 language code of the source language.' })
          .exactOptional(),
        targetLanguageCode: z
          .string()
          .meta({ description: 'The BCP-47 language code of the target language.' })
          .exactOptional(),
        testExampleCount: z
          .int32()
          .meta({
            description: 'Output only. Number of test examples (sentence pairs).',
            readOnly: true,
          })
          .exactOptional(),
        trainExampleCount: z
          .int32()
          .meta({
            description: 'Output only. Number of training examples (sentence pairs).',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Timestamp when this dataset was last updated.',
            readOnly: true,
          })
          .exactOptional(),
        validateExampleCount: z
          .int32()
          .meta({
            description: 'Output only. Number of validation examples (sentence pairs).',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV3ParentExamples: oc
    .route({
      method: 'GET',
      path: '/v3/{parent}/examples',
      tags: ['projects'],
      description: 'Lists sentence pairs in the dataset.',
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
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListExamplesResponseSchema),
  getV3ParentGlossaries: oc
    .route({
      method: 'GET',
      path: '/v3/{parent}/glossaries',
      tags: ['projects'],
      description:
        "Lists glossaries in a project. Returns NOT_FOUND, if the project doesn't exist.",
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
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListGlossariesResponseSchema),
  postV3ParentGlossaries: oc
    .route({
      method: 'POST',
      path: '/v3/{parent}/glossaries',
      tags: ['projects'],
      description:
        "Creates a glossary and returns the long-running operation. Returns NOT_FOUND, if the project doesn't exist.",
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
        displayName: z
          .string()
          .meta({ description: 'Optional. The display name of the glossary.' })
          .exactOptional(),
        endTime: z
          .string()
          .meta({
            description: 'Output only. When the glossary creation was finished.',
            readOnly: true,
          })
          .exactOptional(),
        entryCount: z
          .int32()
          .meta({
            description: 'Output only. The number of entries defined in the glossary.',
            readOnly: true,
          })
          .exactOptional(),
        inputConfig: GlossaryInputConfigSchema.exactOptional(),
        languageCodesSet: LanguageCodesSetSchema.exactOptional(),
        languagePair: LanguageCodePairSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. The resource name of the glossary. Glossary names have the form `projects/{project-number-or-id}/locations/{location-id}/glossaries/{glossary-id}`.',
          })
          .exactOptional(),
        submitTime: z
          .string()
          .meta({ description: 'Output only. When CreateGlossary was called.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV3ParentGlossaryEntries: oc
    .route({
      method: 'GET',
      path: '/v3/{parent}/glossaryEntries',
      tags: ['projects'],
      description: 'List the entries for the glossary.',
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListGlossaryEntriesResponseSchema),
  postV3ParentGlossaryEntries: oc
    .route({
      method: 'POST',
      path: '/v3/{parent}/glossaryEntries',
      tags: ['projects'],
      description: 'Creates a glossary entry.',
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
        description: z
          .string()
          .meta({ description: 'Describes the glossary entry.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. The resource name of the entry. Format: "projects/*/locations/*/glossaries/*/glossaryEntries/*"',
          })
          .exactOptional(),
        termsPair: GlossaryTermsPairSchema.exactOptional(),
        termsSet: GlossaryTermsSetSchema.exactOptional(),
      }),
    )
    .output(GlossaryEntrySchema),
  getV3ParentModels: oc
    .route({
      method: 'GET',
      path: '/v3/{parent}/models',
      tags: ['projects'],
      description: 'Lists models.',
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
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListModelsResponseSchema),
  postV3ParentModels: oc
    .route({
      method: 'POST',
      path: '/v3/{parent}/models',
      tags: ['projects'],
      description: 'Creates a Model.',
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
          .meta({
            description:
              'Output only. Timestamp when the model resource was created, which is also when the training started.',
            readOnly: true,
          })
          .exactOptional(),
        dataset: z
          .string()
          .meta({
            description:
              'The dataset from which the model is trained, in form of `projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}`',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'The name of the model to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name of the model, in form of `projects/{project-number-or-id}/locations/{location_id}/models/{model_id}`',
          })
          .exactOptional(),
        sourceLanguageCode: z
          .string()
          .meta({
            description: 'Output only. The BCP-47 language code of the source language.',
            readOnly: true,
          })
          .exactOptional(),
        targetLanguageCode: z
          .string()
          .meta({
            description: 'Output only. The BCP-47 language code of the target language.',
            readOnly: true,
          })
          .exactOptional(),
        testExampleCount: z
          .int32()
          .meta({
            description: 'Output only. Number of examples (sentence pairs) used to test the model.',
            readOnly: true,
          })
          .exactOptional(),
        trainExampleCount: z
          .int32()
          .meta({
            description:
              'Output only. Number of examples (sentence pairs) used to train the model.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Timestamp when this model was last updated.',
            readOnly: true,
          })
          .exactOptional(),
        validateExampleCount: z
          .int32()
          .meta({
            description:
              'Output only. Number of examples (sentence pairs) used to validate the model.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV3ParentSupportedLanguages: oc
    .route({
      method: 'GET',
      path: '/v3/{parent}/supportedLanguages',
      tags: ['projects'],
      description: 'Returns a list of supported languages for translation.',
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
        displayLanguageCode: z.string().exactOptional(),
        model: z.string().exactOptional(),
      }),
    )
    .output(SupportedLanguagesSchema),
  postV3ParentAdaptiveMtTranslate: oc
    .route({
      method: 'POST',
      path: '/v3/{parent}:adaptiveMtTranslate',
      tags: ['projects'],
      description: 'Translate text using Adaptive MT.',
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
        content: z
          .array(z.string())
          .meta({
            description:
              'Required. The content of the input in string format. For now only one sentence per request is supported.',
          })
          .exactOptional(),
        dataset: z
          .string()
          .meta({
            description:
              'Required. The resource name for the dataset to use for adaptive MT. `projects/{project}/locations/{location-id}/adaptiveMtDatasets/{dataset}`',
          })
          .exactOptional(),
      }),
    )
    .output(AdaptiveMtTranslateResponseSchema),
  postV3ParentBatchTranslateDocument: oc
    .route({
      method: 'POST',
      path: '/v3/{parent}:batchTranslateDocument',
      tags: ['projects'],
      description:
        "Translates a large volume of document in asynchronous batch mode. This function provides real-time output as the inputs are being processed. If caller cancels a request, the partial results (for an input file, it's all or nothing) may still be available on the specified output location. This call returns immediately and you can use google.longrunning.Operation.name to poll the status of the call.",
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
        customizedAttribution: z
          .string()
          .meta({
            description:
              'Optional. This flag is to support user customized attribution. If not provided, the default is `Machine Translated by Google`. Customized attribution should follow rules in https://cloud.google.com/translate/attribution#attribution_and_logos',
          })
          .exactOptional(),
        enableRotationCorrection: z
          .boolean()
          .meta({ description: 'Optional. If true, enable auto rotation correction in DVS.' })
          .exactOptional(),
        enableShadowRemovalNativePdf: z
          .boolean()
          .meta({
            description:
              'Optional. If true, use the text removal server to remove the shadow text on background image for native pdf translation. Shadow removal feature can only be enabled when is_translate_native_pdf_only: false && pdf_native_only: false',
          })
          .exactOptional(),
        formatConversions: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The file format conversion map that is applied to all input files. The map key is the original mime_type. The map value is the target mime_type of translated documents. Supported file format conversion includes: - `application/pdf` to `application/vnd.openxmlformats-officedocument.wordprocessingml.document` If nothing specified, output files will be in the same format as the original file.',
          })
          .exactOptional(),
        glossaries: z
          .record(z.string(), TranslateTextGlossaryConfigSchema)
          .meta({
            description: "Optional. Glossaries to be applied. It's keyed by target language code.",
          })
          .exactOptional(),
        inputConfigs: z
          .array(BatchDocumentInputConfigSchema)
          .meta({
            description:
              'Required. Input configurations. The total number of files matched should be <= 100. The total content size to translate should be <= 100M Unicode codepoints. The files must use UTF-8 encoding.',
          })
          .exactOptional(),
        models: z
          .record(z.string(), z.string())
          .meta({
            description:
              "Optional. The models to use for translation. Map's key is target language code. Map's value is the model name. Value can be a built-in general model, or an AutoML Translation model. The value format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If the map is empty or a specific model is not requested for a language pair, then default google model (nmt) is used.",
          })
          .exactOptional(),
        outputConfig: BatchDocumentOutputConfigSchema.exactOptional(),
        sourceLanguageCode: z
          .string()
          .meta({
            description:
              'Required. The ISO-639 language code of the input document if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in [Language Support](https://cloud.google.com/translate/docs/languages).',
          })
          .exactOptional(),
        targetLanguageCodes: z
          .array(z.string())
          .meta({
            description:
              'Required. The ISO-639 language code to use for translation of the input document. Specify up to 10 language codes here.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV3ParentBatchTranslateText: oc
    .route({
      method: 'POST',
      path: '/v3/{parent}:batchTranslateText',
      tags: ['projects'],
      description:
        "Translates a large volume of text in asynchronous batch mode. This function provides real-time output as the inputs are being processed. If caller cancels a request, the partial results (for an input file, it's all or nothing) may still be available on the specified output location. This call returns immediately and you can use google.longrunning.Operation.name to poll the status of the call.",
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
        glossaries: z
          .record(z.string(), TranslateTextGlossaryConfigSchema)
          .meta({
            description:
              "Optional. Glossaries to be applied for translation. It's keyed by target language code.",
          })
          .exactOptional(),
        inputConfigs: z
          .array(InputConfigSchema)
          .meta({
            description:
              'Required. Input configurations. The total number of files matched should be <= 100. The total content size should be <= 100M Unicode codepoints. The files must use UTF-8 encoding.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
          })
          .exactOptional(),
        models: z
          .record(z.string(), z.string())
          .meta({
            description:
              "Optional. The models to use for translation. Map's key is target language code. Map's value is model name. Value can be a built-in general model, or an AutoML Translation model. The value format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If the map is empty or a specific model is not requested for a language pair, then default google model (nmt) is used.",
          })
          .exactOptional(),
        outputConfig: OutputConfigSchema.exactOptional(),
        sourceLanguageCode: z
          .string()
          .meta({ description: 'Required. Source language code.' })
          .exactOptional(),
        targetLanguageCodes: z
          .array(z.string())
          .meta({ description: 'Required. Specify up to 10 language codes here.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV3ParentDetectLanguage: oc
    .route({
      method: 'POST',
      path: '/v3/{parent}:detectLanguage',
      tags: ['projects'],
      description: 'Detects the language of text within a request.',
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
        content: z
          .string()
          .meta({ description: 'The content of the input stored as a string.' })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
          })
          .exactOptional(),
        mimeType: z
          .string()
          .meta({
            description:
              'Optional. The format of the source text, for example, "text/html", "text/plain". If left blank, the MIME type defaults to "text/html".',
          })
          .exactOptional(),
        model: z
          .string()
          .meta({
            description:
              'Optional. The language detection model to be used. Format: `projects/{project-number-or-id}/locations/{location-id}/models/language-detection/{model-id}` Only one language detection model is currently supported: `projects/{project-number-or-id}/locations/{location-id}/models/language-detection/default`. If not specified, the default model is used.',
          })
          .exactOptional(),
      }),
    )
    .output(DetectLanguageResponseSchema),
  postV3ParentImportAdaptiveMtFile: oc
    .route({
      method: 'POST',
      path: '/v3/{parent}:importAdaptiveMtFile',
      tags: ['projects'],
      description:
        'Imports an AdaptiveMtFile and adds all of its sentences into the AdaptiveMtDataset.',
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
        fileInputSource: FileInputSourceSchema.exactOptional(),
        gcsInputSource: GcsInputSourceSchema.exactOptional(),
      }),
    )
    .output(ImportAdaptiveMtFileResponseSchema),
  postV3ParentRomanizeText: oc
    .route({
      method: 'POST',
      path: '/v3/{parent}:romanizeText',
      tags: ['projects'],
      description: 'Romanize input text written in non-Latin scripts to Latin text.',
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
        contents: z
          .array(z.string())
          .meta({ description: 'Required. The content of the input in string format.' })
          .exactOptional(),
        sourceLanguageCode: z
          .string()
          .meta({
            description:
              'Optional. The ISO-639 language code of the input text if known, for example, "hi" or "zh". If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language for each content in the response.',
          })
          .exactOptional(),
      }),
    )
    .output(RomanizeTextResponseSchema),
  postV3ParentTranslateDocument: oc
    .route({
      method: 'POST',
      path: '/v3/{parent}:translateDocument',
      tags: ['projects'],
      description: 'Translates documents in synchronous mode.',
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
        customizedAttribution: z
          .string()
          .meta({
            description:
              'Optional. This flag is to support user customized attribution. If not provided, the default is `Machine Translated by Google`. Customized attribution should follow rules in https://cloud.google.com/translate/attribution#attribution_and_logos',
          })
          .exactOptional(),
        documentInputConfig: DocumentInputConfigSchema.exactOptional(),
        documentOutputConfig: DocumentOutputConfigSchema.exactOptional(),
        enableRotationCorrection: z
          .boolean()
          .meta({ description: 'Optional. If true, enable auto rotation correction in DVS.' })
          .exactOptional(),
        enableShadowRemovalNativePdf: z
          .boolean()
          .meta({
            description:
              'Optional. If true, use the text removal server to remove the shadow text on background image for native pdf translation. Shadow removal feature can only be enabled when is_translate_native_pdf_only: false && pdf_native_only: false',
          })
          .exactOptional(),
        glossaryConfig: TranslateTextGlossaryConfigSchema.exactOptional(),
        isTranslateNativePdfOnly: z
          .boolean()
          .meta({
            description:
              'Optional. is_translate_native_pdf_only field for external customers. If true, the page limit of online native pdf translation is 300 and only native pdf pages will be translated.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
          })
          .exactOptional(),
        model: z
          .string()
          .meta({
            description:
              'Optional. The `model` type requested for this translation. The format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If not provided, the default Google model (NMT) will be used for translation.',
          })
          .exactOptional(),
        sourceLanguageCode: z
          .string()
          .meta({
            description:
              'Optional. The ISO-639 language code of the input document if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in Language Support. If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language within the response. Source language must be specified if the request contains a glossary or a custom model.',
          })
          .exactOptional(),
        targetLanguageCode: z
          .string()
          .meta({
            description:
              'Required. The ISO-639 language code to use for translation of the input document, set to one of the language codes listed in Language Support.',
          })
          .exactOptional(),
      }),
    )
    .output(TranslateDocumentResponseSchema),
  postV3ParentTranslateText: oc
    .route({
      method: 'POST',
      path: '/v3/{parent}:translateText',
      tags: ['projects'],
      description: 'Translates input text and returns translated text.',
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
        contents: z
          .array(z.string())
          .meta({
            description:
              'Required. The content of the input in string format. We recommend the total content be less than 30,000 codepoints. The max length of this field is 1024. Use BatchTranslateText for larger text.',
          })
          .exactOptional(),
        glossaryConfig: TranslateTextGlossaryConfigSchema.exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
          })
          .exactOptional(),
        mimeType: z
          .string()
          .meta({
            description:
              'Optional. The format of the source text, for example, "text/html", "text/plain". If left blank, the MIME type defaults to "text/html".',
          })
          .exactOptional(),
        model: z
          .string()
          .meta({
            description:
              'Optional. The `model` type requested for this translation. The format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, For global (non-regionalized) requests, use `location-id` `global`. For example, `projects/{project-number-or-id}/locations/global/models/general/nmt`. If not provided, the default Google model (NMT) will be used',
          })
          .exactOptional(),
        sourceLanguageCode: z
          .string()
          .meta({
            description:
              'Optional. The ISO-639 language code of the input text if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in Language Support. If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language within the response.',
          })
          .exactOptional(),
        targetLanguageCode: z
          .string()
          .meta({
            description:
              'Required. The ISO-639 language code to use for translation of the input text, set to one of the language codes listed in Language Support.',
          })
          .exactOptional(),
        transliterationConfig: TransliterationConfigSchema.exactOptional(),
      }),
    )
    .output(TranslateTextResponseSchema),
}
