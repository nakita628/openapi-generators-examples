import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  postV3DatasetExportData: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dataset: z.string(),
        outputConfig: DatasetOutputConfigSchema.meta({
          description: 'Required. The config for the output content.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3DatasetImportData: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dataset: z.string(),
        inputConfig: DatasetInputConfigSchema.meta({
          description: 'Required. The config for the input content.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV3Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        updateMask: z.string().exactOptional(),
        description: z
          .string()
          .meta({ description: 'Describes the glossary entry.' })
          .exactOptional(),
        termsPair: GlossaryTermsPairSchema.meta({
          description: 'Used for an unidirectional glossary.',
        }).exactOptional(),
        termsSet: GlossaryTermsSetSchema.meta({
          description: 'Used for an equivalent term sets glossary.',
        }).exactOptional(),
      }),
    )
    .output(GlossaryEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3NameLocations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3NameOperations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3NameCancel: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3NameWait: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        timeout: z
          .string()
          .meta({
            description:
              'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentAdaptiveMtDatasets: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAdaptiveMtDatasetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentAdaptiveMtDatasets: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .output(AdaptiveMtDatasetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentAdaptiveMtFiles: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAdaptiveMtFilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentAdaptiveMtSentences: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAdaptiveMtSentencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentDatasets: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListDatasetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentDatasets: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentExamples: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListExamplesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentGlossaries: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListGlossariesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentGlossaries: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
        inputConfig: GlossaryInputConfigSchema.meta({
          description:
            'Required. Provides examples to build the glossary from. Total glossary must not exceed 10M Unicode codepoints.',
        }).exactOptional(),
        languageCodesSet: LanguageCodesSetSchema.meta({
          description: 'Used with equivalent term set glossaries.',
        }).exactOptional(),
        languagePair: LanguageCodePairSchema.meta({
          description: 'Used with unidirectional glossaries.',
        }).exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentGlossaryEntries: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListGlossaryEntriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentGlossaryEntries: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
        termsPair: GlossaryTermsPairSchema.meta({
          description: 'Used for an unidirectional glossary.',
        }).exactOptional(),
        termsSet: GlossaryTermsSetSchema.meta({
          description: 'Used for an equivalent term sets glossary.',
        }).exactOptional(),
      }),
    )
    .output(GlossaryEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentModels: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentModels: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentSupportedLanguages: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        displayLanguageCode: z.string().exactOptional(),
        model: z.string().exactOptional(),
      }),
    )
    .output(SupportedLanguagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentAdaptiveMtTranslate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .output(AdaptiveMtTranslateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentBatchTranslateDocument: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
        outputConfig: BatchDocumentOutputConfigSchema.meta({
          description:
            "Required. Output configuration. If 2 input configs match to the same file (that is, same input path), we don't generate output for duplicate inputs.",
        }).exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentBatchTranslateText: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
        outputConfig: OutputConfigSchema.meta({
          description:
            "Required. Output configuration. If 2 input configs match to the same file (that is, same input path), we don't generate output for duplicate inputs.",
        }).exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentDetectLanguage: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .output(DetectLanguageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentImportAdaptiveMtFile: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        fileInputSource: FileInputSourceSchema.meta({
          description: 'Inline file source.',
        }).exactOptional(),
        gcsInputSource: GcsInputSourceSchema.meta({
          description: 'Google Cloud Storage file source.',
        }).exactOptional(),
      }),
    )
    .output(ImportAdaptiveMtFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentRomanizeText: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .output(RomanizeTextResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentTranslateDocument: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        customizedAttribution: z
          .string()
          .meta({
            description:
              'Optional. This flag is to support user customized attribution. If not provided, the default is `Machine Translated by Google`. Customized attribution should follow rules in https://cloud.google.com/translate/attribution#attribution_and_logos',
          })
          .exactOptional(),
        documentInputConfig: DocumentInputConfigSchema.meta({
          description: 'Required. Input configurations.',
        }).exactOptional(),
        documentOutputConfig: DocumentOutputConfigSchema.meta({
          description:
            "Optional. Output configurations. Defines if the output file should be stored within Cloud Storage as well as the desired output format. If not provided the translated file will only be returned through a byte-stream and its output mime type will be the same as the input file's mime type.",
        }).exactOptional(),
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
        glossaryConfig: TranslateTextGlossaryConfigSchema.meta({
          description:
            'Optional. Glossary to be applied. The glossary must be within the same region (have the same location-id) as the model, otherwise an INVALID_ARGUMENT (400) error is returned.',
        }).exactOptional(),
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
    .output(TranslateDocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentTranslateText: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        contents: z
          .array(z.string())
          .meta({
            description:
              'Required. The content of the input in string format. We recommend the total content be less than 30,000 codepoints. The max length of this field is 1024. Use BatchTranslateText for larger text.',
          })
          .exactOptional(),
        glossaryConfig: TranslateTextGlossaryConfigSchema.meta({
          description:
            'Optional. Glossary to be applied. The glossary must be within the same region (have the same location-id) as the model, otherwise an INVALID_ARGUMENT (400) error is returned.',
        }).exactOptional(),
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
        transliterationConfig: TransliterationConfigSchema.meta({
          description: 'Optional. Transliteration to be applied.',
        }).exactOptional(),
      }),
    )
    .output(TranslateTextResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
