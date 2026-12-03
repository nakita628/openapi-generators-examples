import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ApiUsageListSchema,
  DatasetListSchema,
  DatasetSchema,
  DeletionResponseSchema,
  ExampleListSchema,
  ExampleSchema,
  GenerateAccessTokenResponseSchema,
  ImageClassificationRequestSchema,
  ImageClassificationResponseSchema,
  IntentPredictRequestSchema,
  IntentPredictResponseSchema,
  LearningCurveListSchema,
  MetricsSchema,
  ModelListSchema,
  OCRPredictResponseSchema,
  ObjectDetectionRequestSchema,
  ObjectDetectionResponseSchema,
  SentimentPredictRequestSchema,
  SentimentPredictResponseSchema,
  TrainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Apiusage: t.procedure.output(ApiUsageListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2LanguageDatasets: t.procedure
    .input(
      v.object({
        offset: v.optional(v.string(), '0'),
        count: v.optional(v.string(), '25'),
        global: v.optional(v.boolean(), false),
      }),
    )
    .output(DatasetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LanguageDatasetsUpload: t.procedure.output(DatasetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2LanguageDatasetsUploadSync: t.procedure.output(DatasetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2LanguageDatasetsDatasetId: t.procedure
    .input(v.object({ datasetId: v.string() }))
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2LanguageDatasetsDatasetId: t.procedure
    .input(v.object({ datasetId: v.string() }))
    .output(DeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LanguageDatasetsDatasetIdExamples: t.procedure
    .input(
      v.object({
        datasetId: v.string(),
        offset: v.optional(v.string(), '0'),
        count: v.optional(v.string(), '100'),
        source: v.optional(v.picklist(['all', 'feedback', 'upload'])),
      }),
    )
    .output(ExampleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LanguageDatasetsDatasetIdModels: t.procedure
    .input(
      v.object({
        offset: v.optional(v.string(), '0'),
        count: v.optional(v.string(), '100'),
        datasetId: v.string(),
      }),
    )
    .output(ModelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2LanguageDatasetsDatasetIdUpload: t.procedure
    .input(v.object({ datasetId: v.string() }))
    .output(DatasetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LanguageDeletionId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DeletionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LanguageExamples: t.procedure
    .input(
      v.object({
        labelId: v.optional(v.string()),
        offset: v.optional(v.string(), '0'),
        count: v.optional(v.string(), '100'),
      }),
    )
    .output(ExampleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LanguageFeedback: t.procedure.output(ExampleSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2LanguageIntent: t.procedure
    .input(IntentPredictRequestSchema)
    .output(IntentPredictResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LanguageModelsModelId: t.procedure
    .input(v.object({ modelId: v.string() }))
    .output(MetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2LanguageModelsModelId: t.procedure
    .input(v.object({ modelId: v.string() }))
    .output(DeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LanguageModelsModelIdLc: t.procedure
    .input(
      v.object({
        modelId: v.string(),
        offset: v.optional(v.string(), '0'),
        count: v.optional(v.string(), '25'),
      }),
    )
    .output(LearningCurveListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LanguageRetrain: t.procedure.output(TrainResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2LanguageSentiment: t.procedure
    .input(SentimentPredictRequestSchema)
    .output(SentimentPredictResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LanguageTrain: t.procedure.output(TrainResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2LanguageTrainModelId: t.procedure
    .input(v.object({ modelId: v.string() }))
    .output(TrainResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Oauth2Token: t.procedure.output(GenerateAccessTokenResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV2Oauth2TokensToken: t.procedure.input(v.object({ token: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV2VisionBulkfeedback: t.procedure.output(DatasetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2VisionDatasets: t.procedure
    .input(
      v.object({
        offset: v.optional(v.string(), '0'),
        count: v.optional(v.string(), '25'),
        global: v.optional(v.boolean(), false),
      }),
    )
    .output(DatasetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VisionDatasets: t.procedure.output(DatasetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2VisionDatasetsUpload: t.procedure.output(DatasetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2VisionDatasetsUploadSync: t.procedure.output(DatasetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2VisionDatasetsDatasetId: t.procedure
    .input(v.object({ datasetId: v.string() }))
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2VisionDatasetsDatasetId: t.procedure
    .input(v.object({ datasetId: v.string() }))
    .output(DeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VisionDatasetsDatasetIdExamples: t.procedure
    .input(
      v.object({
        datasetId: v.string(),
        offset: v.optional(v.string(), '0'),
        count: v.optional(v.string(), '100'),
        source: v.optional(v.picklist(['all', 'feedback', 'upload'])),
      }),
    )
    .output(ExampleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VisionDatasetsDatasetIdExamples: t.procedure
    .input(v.object({ datasetId: v.string() }))
    .output(ExampleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VisionDatasetsDatasetIdModels: t.procedure
    .input(
      v.object({
        offset: v.optional(v.string(), '0'),
        count: v.optional(v.string(), '100'),
        datasetId: v.string(),
      }),
    )
    .output(ModelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2VisionDatasetsDatasetIdUpload: t.procedure
    .input(v.object({ datasetId: v.string() }))
    .output(DatasetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VisionDeletionId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DeletionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VisionDetect: t.procedure
    .input(ObjectDetectionRequestSchema)
    .output(ObjectDetectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VisionExamples: t.procedure
    .input(
      v.object({
        labelId: v.optional(v.string()),
        offset: v.optional(v.string(), '0'),
        count: v.optional(v.string(), '100'),
      }),
    )
    .output(ExampleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VisionFeedback: t.procedure.output(ExampleSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2VisionModelsModelId: t.procedure
    .input(
      v.object({
        modelId: v.pipe(
          v.string(),
          v.description('Model Id'),
          v.metadata({ examples: ['SomeModelId'] }),
        ),
      }),
    )
    .output(MetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2VisionModelsModelId: t.procedure
    .input(
      v.object({
        modelId: v.pipe(
          v.string(),
          v.description('Model Id'),
          v.metadata({ examples: ['SomeModelId'] }),
        ),
      }),
    )
    .output(DeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VisionModelsModelIdLc: t.procedure
    .input(
      v.object({
        modelId: v.pipe(
          v.string(),
          v.description('Model Id'),
          v.metadata({ examples: ['SomeModelId'] }),
        ),
        offset: v.optional(v.string(), '0'),
        count: v.optional(v.string(), '25'),
      }),
    )
    .output(LearningCurveListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VisionOcr: t.procedure.output(OCRPredictResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2VisionPredict: t.procedure
    .input(ImageClassificationRequestSchema)
    .output(ImageClassificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VisionRetrain: t.procedure.output(TrainResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2VisionTrain: t.procedure.output(TrainResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2VisionTrainModelId: t.procedure
    .input(
      v.object({
        modelId: v.pipe(
          v.string(),
          v.description('Model Id'),
          v.metadata({ examples: ['SomeModelId'] }),
        ),
      }),
    )
    .output(TrainResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
