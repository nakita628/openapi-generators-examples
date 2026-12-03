import { os } from '@orpc/server'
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

export const getV2Apiusage = os
  .route({
    method: 'GET',
    path: '/v2/apiusage',
    tags: ['Check API Usage'],
    summary: 'Get API Isage',
    description:
      'Returns prediction usage on a monthly basis for the current calendar month and future months. Each apiusage object in the response corresponds to a calendar month in your plan.',
    successDescription: 'api usage',
  })
  .output(ApiUsageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LanguageDatasets = os
  .route({
    method: 'GET',
    path: '/v2/language/datasets',
    tags: ['Language Datasets'],
    summary: 'Get All Datasets',
    description:
      'Returns a list of datasets and their labels that were created by the current user. The response is sorted by dataset ID.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      offset: v.optional(v.optional(v.string(), '0')),
      count: v.optional(v.optional(v.string(), '25')),
      global: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(DatasetListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2LanguageDatasetsUpload = os
  .route({
    method: 'POST',
    path: '/v2/language/datasets/upload',
    tags: ['Language Datasets'],
    summary: 'Create a Dataset From a File Asynchronously',
    description:
      'Creates a dataset, labels, and examples from the specified .csv, .tsv, or .json file. The call returns immediately and continues to upload data in the background.',
    successDescription: 'Upload initiated',
  })
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2LanguageDatasetsUploadSync = os
  .route({
    method: 'POST',
    path: '/v2/language/datasets/upload/sync',
    tags: ['Language Datasets'],
    summary: 'Create a Dataset From a File Synchronously',
    description:
      'Creates a dataset, labels, and examples from the specified .csv, .tsv, or .json file. The call returns after the dataset is created and all of the data is uploaded.',
    successDescription: 'Upload success',
  })
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LanguageDatasetsDatasetId = os
  .route({
    method: 'GET',
    path: '/v2/language/datasets/{datasetId}',
    tags: ['Language Datasets'],
    summary: 'Get a Dataset',
    description: 'Returns a single dataset.',
    successDescription: 'Success',
  })
  .input(v.object({ datasetId: v.string() }))
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2LanguageDatasetsDatasetId = os
  .route({
    method: 'DELETE',
    path: '/v2/language/datasets/{datasetId}',
    tags: ['Language Datasets'],
    summary: 'Delete a Dataset',
    description: 'Deletes the specified dataset and associated labels and examples.',
    successDescription: 'Success',
  })
  .input(v.object({ datasetId: v.string() }))
  .output(DeletionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LanguageDatasetsDatasetIdExamples = os
  .route({
    method: 'GET',
    path: '/v2/language/datasets/{datasetId}/examples',
    tags: ['Language Examples'],
    summary: 'Get All Examples',
    description: 'Returns all the examples for the specified dataset,',
    successDescription: 'Success',
  })
  .input(
    v.object({
      datasetId: v.string(),
      offset: v.optional(v.optional(v.string(), '0')),
      count: v.optional(v.optional(v.string(), '100')),
      source: v.optional(v.picklist(['all', 'feedback', 'upload'])),
    }),
  )
  .output(ExampleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LanguageDatasetsDatasetIdModels = os
  .route({
    method: 'GET',
    path: '/v2/language/datasets/{datasetId}/models',
    tags: ['Language Models'],
    summary: 'Get All Models',
    description: 'Returns all models for the specified dataset.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      datasetId: v.string(),
      offset: v.optional(v.optional(v.string(), '0')),
      count: v.optional(v.optional(v.string(), '100')),
    }),
  )
  .output(ModelListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2LanguageDatasetsDatasetIdUpload = os
  .route({
    method: 'PUT',
    path: '/v2/language/datasets/{datasetId}/upload',
    tags: ['Language Examples'],
    summary: 'Create Examples From a File',
    description: 'Adds examples from a .csv, .tsv, or .json file to a dataset.',
    successDescription: 'Upload success',
  })
  .input(v.object({ datasetId: v.string() }))
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LanguageDeletionId = os
  .route({
    method: 'GET',
    path: '/v2/language/deletion/{id}',
    tags: ['Language Datasets'],
    summary: 'Get Deletion Status',
    description:
      'Returns the status of a language dataset or model deletion. When you delete a dataset or model, the deletion may not occur immediately. Use this call to find out when the deletion is complete.',
    successDescription: 'deletion status',
  })
  .input(v.object({ id: v.string() }))
  .output(DeletionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LanguageExamples = os
  .route({
    method: 'GET',
    path: '/v2/language/examples',
    tags: ['Language Examples'],
    summary: 'Get All Examples for Label',
    description:
      'Returns all the examples for the specified label. Returns both uploaded examples and feedback examples.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      labelId: v.optional(v.string()),
      offset: v.optional(v.optional(v.string(), '0')),
      count: v.optional(v.optional(v.string(), '100')),
    }),
  )
  .output(ExampleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2LanguageFeedback = os
  .route({
    method: 'POST',
    path: '/v2/language/feedback',
    tags: ['Language Examples'],
    summary: 'Create a Feedback Example',
    description: 'Adds a feedback example to the dataset associated with the specified model.',
    successDescription: 'Upload success',
  })
  .output(ExampleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2LanguageIntent = os
  .route({
    method: 'POST',
    path: '/v2/language/intent',
    tags: ['Language Prediction'],
    summary: 'Prediction for Intent',
    description: 'Returns an intent prediction for the given string.',
    successDescription: 'Prediction Result',
  })
  .input(IntentPredictRequestSchema)
  .output(IntentPredictResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LanguageModelsModelId = os
  .route({
    method: 'GET',
    path: '/v2/language/models/{modelId}',
    tags: ['Language Models'],
    summary: 'Get Model Metrics',
    description: 'Returns the metrics for a model',
    successDescription: 'Model Metrics',
  })
  .input(v.object({ modelId: v.string() }))
  .output(MetricsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2LanguageModelsModelId = os
  .route({
    method: 'DELETE',
    path: '/v2/language/models/{modelId}',
    tags: ['Language Models'],
    summary: 'Delete a Model',
    description: 'Deletes the specified model.',
    successStatus: 201,
    successDescription: 'Deletion submitted',
  })
  .input(v.object({ modelId: v.string() }))
  .output(DeletionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LanguageModelsModelIdLc = os
  .route({
    method: 'GET',
    path: '/v2/language/models/{modelId}/lc',
    tags: ['Language Models'],
    summary: 'Get Model Learning Curve',
    description: 'Returns the metrics for each epoch in a model.',
    successDescription: 'Learning Curve',
  })
  .input(
    v.object({
      modelId: v.string(),
      offset: v.optional(v.optional(v.string(), '0')),
      count: v.optional(v.optional(v.string(), '25')),
    }),
  )
  .output(LearningCurveListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2LanguageRetrain = os
  .route({
    method: 'POST',
    path: '/v2/language/retrain',
    tags: ['Language Training'],
    summary: 'Retrain a Dataset',
    description:
      'Retrains a dataset and updates a model. Use this API call when you want to update a model and keep the model ID instead of creating a new model.',
    successDescription: 'Training Status',
  })
  .output(TrainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2LanguageSentiment = os
  .route({
    method: 'POST',
    path: '/v2/language/sentiment',
    tags: ['Language Prediction'],
    summary: 'Prediction for Sentiment',
    description: 'Returns a sentiment prediction for the given string.',
    successDescription: 'Prediction Result',
  })
  .input(SentimentPredictRequestSchema)
  .output(SentimentPredictResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2LanguageTrain = os
  .route({
    method: 'POST',
    path: '/v2/language/train',
    tags: ['Language Training'],
    summary: 'Train a Dataset',
    description: 'Trains a dataset and creates a model.',
    successDescription: 'Training Status',
  })
  .output(TrainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LanguageTrainModelId = os
  .route({
    method: 'GET',
    path: '/v2/language/train/{modelId}',
    tags: ['Language Training'],
    summary: 'Get Training Status',
    description:
      "Returns the status of a model's training process. Use the progress field to determine how far the training has progressed. When training completes successfully, the status is SUCCEEDED and the progress is 1.",
    successDescription: 'Training Status',
  })
  .input(v.object({ modelId: v.string() }))
  .output(TrainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Oauth2Token = os
  .route({
    method: 'POST',
    path: '/v2/oauth2/token',
    tags: ['Authorization'],
    summary: 'Generate an OAuth Token',
    description:
      'Returns an OAuth access token or a refresh token. You must pass a valid access token in the header of each API call.',
    successDescription: 'access token result',
  })
  .output(GenerateAccessTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2Oauth2TokensToken = os
  .route({
    method: 'DELETE',
    path: '/v2/oauth2/tokens/{token}',
    tags: ['Authorization'],
    summary: 'Delete a Refresh Token',
    successStatus: 204,
    successDescription: 'deleted, with no content returned',
  })
  .input(v.object({ token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2VisionBulkfeedback = os
  .route({
    method: 'PUT',
    path: '/v2/vision/bulkfeedback',
    tags: ['Vision Examples'],
    summary: 'Create Feedback Examples From a Zip File',
    description:
      'Adds feedback examples to the dataset associated with the specified object detection model.',
    successDescription: 'Update success',
  })
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VisionDatasets = os
  .route({
    method: 'GET',
    path: '/v2/vision/datasets',
    tags: ['Vision Datasets'],
    summary: 'Get All Datasets',
    description:
      'Returns a list of datasets and their labels that were created by the current user. The response is sorted by dataset ID.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      offset: v.optional(v.optional(v.string(), '0')),
      count: v.optional(v.optional(v.string(), '25')),
      global: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(DatasetListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VisionDatasets = os
  .route({
    method: 'POST',
    path: '/v2/vision/datasets',
    tags: ['Vision Datasets'],
    summary: 'Create a Dataset',
    description: "Creates a dataset and labels, if they're specified.",
    successDescription: 'Creation success',
  })
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VisionDatasetsUpload = os
  .route({
    method: 'POST',
    path: '/v2/vision/datasets/upload',
    tags: ['Vision Datasets'],
    summary: 'Create a Dataset From a Zip File Asynchronously',
    description:
      'Creates a dataset, labels, and examples from the specified .zip file. The call returns immediately and continues to upload the images in the background.',
    successDescription: 'Upload initiated',
  })
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VisionDatasetsUploadSync = os
  .route({
    method: 'POST',
    path: '/v2/vision/datasets/upload/sync',
    tags: ['Vision Datasets'],
    summary: 'Create a Dataset From a Zip File Synchronously',
    description:
      'Creates a dataset, labels, and examples from the specified .zip file. The call returns after the dataset is created and all of the images are uploaded.',
    successDescription: 'Upload success',
  })
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VisionDatasetsDatasetId = os
  .route({
    method: 'GET',
    path: '/v2/vision/datasets/{datasetId}',
    tags: ['Vision Datasets'],
    summary: 'Get a Dataset',
    description: 'Returns a single dataset.',
    successDescription: 'Success',
  })
  .input(v.object({ datasetId: v.string() }))
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2VisionDatasetsDatasetId = os
  .route({
    method: 'DELETE',
    path: '/v2/vision/datasets/{datasetId}',
    tags: ['Vision Datasets'],
    summary: 'Delete a Dataset',
    description: 'Deletes the specified dataset and associated labels and examples.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(v.object({ datasetId: v.string() }))
  .output(DeletionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VisionDatasetsDatasetIdExamples = os
  .route({
    method: 'GET',
    path: '/v2/vision/datasets/{datasetId}/examples',
    tags: ['Vision Examples'],
    summary: 'Get All Examples',
    description:
      'Returns all the examples for the specified dataset. By default, returns examples created by uploading them from a .zip file.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      datasetId: v.string(),
      offset: v.optional(v.optional(v.string(), '0')),
      count: v.optional(v.optional(v.string(), '100')),
      source: v.optional(v.picklist(['all', 'feedback', 'upload'])),
    }),
  )
  .output(ExampleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VisionDatasetsDatasetIdExamples = os
  .route({
    method: 'POST',
    path: '/v2/vision/datasets/{datasetId}/examples',
    tags: ['Vision Examples'],
    summary: 'Create an Example',
    description: 'Adds an example with the specified label to a dataset.',
    successDescription: 'Example created',
  })
  .input(v.object({ datasetId: v.string() }))
  .output(ExampleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VisionDatasetsDatasetIdModels = os
  .route({
    method: 'GET',
    path: '/v2/vision/datasets/{datasetId}/models',
    tags: ['Vision Models'],
    summary: 'Get All Models',
    description: 'Returns all models for the specified dataset.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      datasetId: v.string(),
      offset: v.optional(v.optional(v.string(), '0')),
      count: v.optional(v.optional(v.string(), '100')),
    }),
  )
  .output(ModelListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2VisionDatasetsDatasetIdUpload = os
  .route({
    method: 'PUT',
    path: '/v2/vision/datasets/{datasetId}/upload',
    tags: ['Vision Examples'],
    summary: 'Create Examples From a Zip File',
    description:
      'Adds examples from a .zip file to a dataset. You can use this call only with a dataset that was created from a .zip file.',
    successDescription: 'Upload success',
  })
  .input(v.object({ datasetId: v.string() }))
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VisionDeletionId = os
  .route({
    method: 'GET',
    path: '/v2/vision/deletion/{id}',
    tags: ['Vision Datasets'],
    summary: 'Get Deletion Status',
    description:
      'Returns the status of an image dataset or model deletion. When you delete a dataset or model, the deletion may not occur immediately. Use this call to find out when the deletion is complete.',
    successDescription: 'deletion status',
  })
  .input(v.object({ id: v.string() }))
  .output(DeletionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VisionDetect = os
  .route({
    method: 'POST',
    path: '/v2/vision/detect',
    tags: ['Vision Prediction'],
    summary: 'Detection with Image File',
    description:
      'Returns labels, probabilities, and bounding box coordinates for items detected in the specified local image file.',
    successDescription: 'Detection Result',
  })
  .input(ObjectDetectionRequestSchema)
  .output(ObjectDetectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VisionExamples = os
  .route({
    method: 'GET',
    path: '/v2/vision/examples',
    tags: ['Vision Examples'],
    summary: 'Get All Examples for Label',
    description:
      'Returns all the examples for the specified label. Returns both uploaded examples and feedback examples.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      labelId: v.optional(v.string()),
      offset: v.optional(v.optional(v.string(), '0')),
      count: v.optional(v.optional(v.string(), '100')),
    }),
  )
  .output(ExampleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VisionFeedback = os
  .route({
    method: 'POST',
    path: '/v2/vision/feedback',
    tags: ['Vision Examples'],
    summary: 'Create a Feedback Example',
    description: 'Adds a feedback example to the dataset associated with the specified model.',
    successDescription: 'Upload success',
  })
  .output(ExampleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VisionModelsModelId = os
  .route({
    method: 'GET',
    path: '/v2/vision/models/{modelId}',
    tags: ['Vision Models'],
    summary: 'Get Model Metrics',
    description: 'Returns the metrics for a model',
    successDescription: 'Model Metrics',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2VisionModelsModelId = os
  .route({
    method: 'DELETE',
    path: '/v2/vision/models/{modelId}',
    tags: ['Vision Models'],
    summary: 'Delete a Model',
    description: 'Deletes the specified model.',
    successStatus: 201,
    successDescription: 'Deletion submitted',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VisionModelsModelIdLc = os
  .route({
    method: 'GET',
    path: '/v2/vision/models/{modelId}/lc',
    tags: ['Vision Models'],
    summary: 'Get Model Learning Curve',
    description: 'Returns the metrics for each epoch in a model.',
    successDescription: 'Learning Curve',
  })
  .input(
    v.object({
      modelId: v.pipe(
        v.string(),
        v.description('Model Id'),
        v.metadata({ examples: ['SomeModelId'] }),
      ),
      offset: v.optional(v.optional(v.string(), '0')),
      count: v.optional(v.optional(v.string(), '25')),
    }),
  )
  .output(LearningCurveListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VisionOcr = os
  .route({
    method: 'POST',
    path: '/v2/vision/ocr',
    tags: ['Vision Prediction'],
    summary: 'Detect Text',
    description:
      'Returns a prediction from an OCR model for the specified image URL or local image file.',
    successDescription: 'OCR Result',
  })
  .output(OCRPredictResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VisionPredict = os
  .route({
    method: 'POST',
    path: '/v2/vision/predict',
    tags: ['Vision Prediction'],
    summary: 'Make Prediction',
    description: 'Returns a prediction from an image or multi-label model for the specified image.',
    successDescription: 'Prediction Result',
  })
  .input(ImageClassificationRequestSchema)
  .output(ImageClassificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VisionRetrain = os
  .route({
    method: 'POST',
    path: '/v2/vision/retrain',
    tags: ['Vision Training'],
    summary: 'Retrain a Dataset',
    description:
      'Retrains a dataset and updates a model. Use this API call when you want to update a model and keep the model ID instead of creating a new model.',
    successDescription: 'Training Status',
  })
  .output(TrainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VisionTrain = os
  .route({
    method: 'POST',
    path: '/v2/vision/train',
    tags: ['Vision Training'],
    summary: 'Train a Dataset',
    description: 'Trains a dataset and creates a model.',
    successDescription: 'Training Status',
  })
  .output(TrainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VisionTrainModelId = os
  .route({
    method: 'GET',
    path: '/v2/vision/train/{modelId}',
    tags: ['Vision Training'],
    summary: 'Get Training Status',
    description:
      "Returns the status of a model's training process. Use the progress field to determine how far the training has progressed. When training completes successfully, the status is SUCCEEDED and the progress is 1.",
    successDescription: 'Training Status',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
