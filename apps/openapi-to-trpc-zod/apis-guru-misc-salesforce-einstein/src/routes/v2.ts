import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        offset: z.string().default('0').exactOptional(),
        count: z.string().default('25').exactOptional(),
        global: z.boolean().default(false).exactOptional(),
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
    .input(z.object({ datasetId: z.string() }))
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2LanguageDatasetsDatasetId: t.procedure
    .input(z.object({ datasetId: z.string() }))
    .output(DeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LanguageDatasetsDatasetIdExamples: t.procedure
    .input(
      z.object({
        datasetId: z.string(),
        offset: z.string().default('0').exactOptional(),
        count: z.string().default('100').exactOptional(),
        source: z.enum(['all', 'feedback', 'upload']).exactOptional(),
      }),
    )
    .output(ExampleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LanguageDatasetsDatasetIdModels: t.procedure
    .input(
      z.object({
        offset: z.string().default('0').exactOptional(),
        count: z.string().default('100').exactOptional(),
        datasetId: z.string(),
      }),
    )
    .output(ModelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2LanguageDatasetsDatasetIdUpload: t.procedure
    .input(z.object({ datasetId: z.string() }))
    .output(DatasetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LanguageDeletionId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeletionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LanguageExamples: t.procedure
    .input(
      z.object({
        labelId: z.string().exactOptional(),
        offset: z.string().default('0').exactOptional(),
        count: z.string().default('100').exactOptional(),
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
    .input(z.object({ modelId: z.string() }))
    .output(MetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2LanguageModelsModelId: t.procedure
    .input(z.object({ modelId: z.string() }))
    .output(DeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LanguageModelsModelIdLc: t.procedure
    .input(
      z.object({
        modelId: z.string(),
        offset: z.string().default('0').exactOptional(),
        count: z.string().default('25').exactOptional(),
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
    .input(z.object({ modelId: z.string() }))
    .output(TrainResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Oauth2Token: t.procedure.output(GenerateAccessTokenResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV2Oauth2TokensToken: t.procedure.input(z.object({ token: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV2VisionBulkfeedback: t.procedure.output(DatasetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2VisionDatasets: t.procedure
    .input(
      z.object({
        offset: z.string().default('0').exactOptional(),
        count: z.string().default('25').exactOptional(),
        global: z.boolean().default(false).exactOptional(),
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
    .input(z.object({ datasetId: z.string() }))
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2VisionDatasetsDatasetId: t.procedure
    .input(z.object({ datasetId: z.string() }))
    .output(DeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VisionDatasetsDatasetIdExamples: t.procedure
    .input(
      z.object({
        datasetId: z.string(),
        offset: z.string().default('0').exactOptional(),
        count: z.string().default('100').exactOptional(),
        source: z.enum(['all', 'feedback', 'upload']).exactOptional(),
      }),
    )
    .output(ExampleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VisionDatasetsDatasetIdExamples: t.procedure
    .input(z.object({ datasetId: z.string() }))
    .output(ExampleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VisionDatasetsDatasetIdModels: t.procedure
    .input(
      z.object({
        offset: z.string().default('0').exactOptional(),
        count: z.string().default('100').exactOptional(),
        datasetId: z.string(),
      }),
    )
    .output(ModelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2VisionDatasetsDatasetIdUpload: t.procedure
    .input(z.object({ datasetId: z.string() }))
    .output(DatasetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VisionDeletionId: t.procedure
    .input(z.object({ id: z.string() }))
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
      z.object({
        labelId: z.string().exactOptional(),
        offset: z.string().default('0').exactOptional(),
        count: z.string().default('100').exactOptional(),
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
      z.object({
        modelId: z.string().meta({ description: 'Model Id', examples: ['SomeModelId'] }),
      }),
    )
    .output(MetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2VisionModelsModelId: t.procedure
    .input(
      z.object({
        modelId: z.string().meta({ description: 'Model Id', examples: ['SomeModelId'] }),
      }),
    )
    .output(DeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VisionModelsModelIdLc: t.procedure
    .input(
      z.object({
        modelId: z.string().meta({ description: 'Model Id', examples: ['SomeModelId'] }),
        offset: z.string().default('0').exactOptional(),
        count: z.string().default('25').exactOptional(),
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
      z.object({
        modelId: z.string().meta({ description: 'Model Id', examples: ['SomeModelId'] }),
      }),
    )
    .output(TrainResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
