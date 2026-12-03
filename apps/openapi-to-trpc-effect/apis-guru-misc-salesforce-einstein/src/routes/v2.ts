import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
  getV2Apiusage: t.procedure.output(Schema.toStandardSchemaV1(ApiUsageListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2LanguageDatasets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          count: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('25'))),
          global: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LanguageDatasetsUpload: t.procedure
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LanguageDatasetsUploadSync: t.procedure
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LanguageDatasetsDatasetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2LanguageDatasetsDatasetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LanguageDatasetsDatasetIdExamples: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasetId: Schema.String,
          offset: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          count: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('100'))),
          source: Schema.optionalKey(Schema.Literals(['all', 'feedback', 'upload'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExampleListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LanguageDatasetsDatasetIdModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          count: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('100'))),
          datasetId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2LanguageDatasetsDatasetIdUpload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LanguageDeletionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LanguageExamples: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          labelId: Schema.optionalKey(Schema.String),
          offset: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          count: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('100'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExampleListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LanguageFeedback: t.procedure
    .output(Schema.toStandardSchemaV1(ExampleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LanguageIntent: t.procedure
    .input(Schema.toStandardSchemaV1(IntentPredictRequestSchema))
    .output(Schema.toStandardSchemaV1(IntentPredictResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LanguageModelsModelId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String })))
    .output(Schema.toStandardSchemaV1(MetricsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2LanguageModelsModelId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LanguageModelsModelIdLc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelId: Schema.String,
          offset: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          count: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('25'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LearningCurveListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LanguageRetrain: t.procedure
    .output(Schema.toStandardSchemaV1(TrainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LanguageSentiment: t.procedure
    .input(Schema.toStandardSchemaV1(SentimentPredictRequestSchema))
    .output(Schema.toStandardSchemaV1(SentimentPredictResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LanguageTrain: t.procedure
    .output(Schema.toStandardSchemaV1(TrainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LanguageTrainModelId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TrainResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Oauth2Token: t.procedure
    .output(Schema.toStandardSchemaV1(GenerateAccessTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Oauth2TokensToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2VisionBulkfeedback: t.procedure
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VisionDatasets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          count: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('25'))),
          global: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VisionDatasets: t.procedure
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VisionDatasetsUpload: t.procedure
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VisionDatasetsUploadSync: t.procedure
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VisionDatasetsDatasetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2VisionDatasetsDatasetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VisionDatasetsDatasetIdExamples: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasetId: Schema.String,
          offset: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          count: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('100'))),
          source: Schema.optionalKey(Schema.Literals(['all', 'feedback', 'upload'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExampleListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VisionDatasetsDatasetIdExamples: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ExampleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VisionDatasetsDatasetIdModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          count: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('100'))),
          datasetId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2VisionDatasetsDatasetIdUpload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VisionDeletionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VisionDetect: t.procedure
    .input(Schema.toStandardSchemaV1(ObjectDetectionRequestSchema))
    .output(Schema.toStandardSchemaV1(ObjectDetectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VisionExamples: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          labelId: Schema.optionalKey(Schema.String),
          offset: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          count: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('100'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExampleListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VisionFeedback: t.procedure
    .output(Schema.toStandardSchemaV1(ExampleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VisionModelsModelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelId: Schema.String.annotate({
            description: 'Model Id',
            jsonSchemaExamples: ['SomeModelId'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetricsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2VisionModelsModelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelId: Schema.String.annotate({
            description: 'Model Id',
            jsonSchemaExamples: ['SomeModelId'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VisionModelsModelIdLc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelId: Schema.String.annotate({
            description: 'Model Id',
            jsonSchemaExamples: ['SomeModelId'],
          }),
          offset: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          count: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('25'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LearningCurveListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VisionOcr: t.procedure
    .output(Schema.toStandardSchemaV1(OCRPredictResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VisionPredict: t.procedure
    .input(Schema.toStandardSchemaV1(ImageClassificationRequestSchema))
    .output(Schema.toStandardSchemaV1(ImageClassificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VisionRetrain: t.procedure
    .output(Schema.toStandardSchemaV1(TrainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VisionTrain: t.procedure
    .output(Schema.toStandardSchemaV1(TrainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VisionTrainModelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelId: Schema.String.annotate({
            description: 'Model Id',
            jsonSchemaExamples: ['SomeModelId'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrainResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
