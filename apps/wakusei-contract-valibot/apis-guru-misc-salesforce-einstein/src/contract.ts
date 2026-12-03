import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getV2Apiusage: oc
    .route({
      method: 'GET',
      path: '/v2/apiusage',
      tags: ['Check API Usage'],
      summary: 'Get API Isage',
      description:
        'Returns prediction usage on a monthly basis for the current calendar month and future months. Each apiusage object in the response corresponds to a calendar month in your plan.',
      successDescription: 'api usage',
    })
    .output(ApiUsageListSchema),
  getV2LanguageDatasets: oc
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
    .output(DatasetListSchema),
  postV2LanguageDatasetsUpload: oc
    .route({
      method: 'POST',
      path: '/v2/language/datasets/upload',
      tags: ['Language Datasets'],
      summary: 'Create a Dataset From a File Asynchronously',
      description:
        'Creates a dataset, labels, and examples from the specified .csv, .tsv, or .json file. The call returns immediately and continues to upload data in the background.',
      successDescription: 'Upload initiated',
    })
    .output(DatasetSchema),
  postV2LanguageDatasetsUploadSync: oc
    .route({
      method: 'POST',
      path: '/v2/language/datasets/upload/sync',
      tags: ['Language Datasets'],
      summary: 'Create a Dataset From a File Synchronously',
      description:
        'Creates a dataset, labels, and examples from the specified .csv, .tsv, or .json file. The call returns after the dataset is created and all of the data is uploaded.',
      successDescription: 'Upload success',
    })
    .output(DatasetSchema),
  getV2LanguageDatasetsDatasetId: oc
    .route({
      method: 'GET',
      path: '/v2/language/datasets/{datasetId}',
      tags: ['Language Datasets'],
      summary: 'Get a Dataset',
      description: 'Returns a single dataset.',
      successDescription: 'Success',
    })
    .input(v.object({ datasetId: v.string() }))
    .output(DatasetSchema),
  deleteV2LanguageDatasetsDatasetId: oc
    .route({
      method: 'DELETE',
      path: '/v2/language/datasets/{datasetId}',
      tags: ['Language Datasets'],
      summary: 'Delete a Dataset',
      description: 'Deletes the specified dataset and associated labels and examples.',
      successDescription: 'Success',
    })
    .input(v.object({ datasetId: v.string() }))
    .output(DeletionResponseSchema),
  getV2LanguageDatasetsDatasetIdExamples: oc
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
    .output(ExampleListSchema),
  getV2LanguageDatasetsDatasetIdModels: oc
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
    .output(ModelListSchema),
  putV2LanguageDatasetsDatasetIdUpload: oc
    .route({
      method: 'PUT',
      path: '/v2/language/datasets/{datasetId}/upload',
      tags: ['Language Examples'],
      summary: 'Create Examples From a File',
      description: 'Adds examples from a .csv, .tsv, or .json file to a dataset.',
      successDescription: 'Upload success',
    })
    .input(v.object({ datasetId: v.string() }))
    .output(DatasetSchema),
  getV2LanguageDeletionId: oc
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
    .output(DeletionResponseSchema),
  getV2LanguageExamples: oc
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
    .output(ExampleListSchema),
  postV2LanguageFeedback: oc
    .route({
      method: 'POST',
      path: '/v2/language/feedback',
      tags: ['Language Examples'],
      summary: 'Create a Feedback Example',
      description: 'Adds a feedback example to the dataset associated with the specified model.',
      successDescription: 'Upload success',
    })
    .output(ExampleSchema),
  postV2LanguageIntent: oc
    .route({
      method: 'POST',
      path: '/v2/language/intent',
      tags: ['Language Prediction'],
      summary: 'Prediction for Intent',
      description: 'Returns an intent prediction for the given string.',
      successDescription: 'Prediction Result',
    })
    .input(IntentPredictRequestSchema)
    .output(IntentPredictResponseSchema),
  getV2LanguageModelsModelId: oc
    .route({
      method: 'GET',
      path: '/v2/language/models/{modelId}',
      tags: ['Language Models'],
      summary: 'Get Model Metrics',
      description: 'Returns the metrics for a model',
      successDescription: 'Model Metrics',
    })
    .input(v.object({ modelId: v.string() }))
    .output(MetricsSchema),
  deleteV2LanguageModelsModelId: oc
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
    .output(DeletionResponseSchema),
  getV2LanguageModelsModelIdLc: oc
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
    .output(LearningCurveListSchema),
  postV2LanguageRetrain: oc
    .route({
      method: 'POST',
      path: '/v2/language/retrain',
      tags: ['Language Training'],
      summary: 'Retrain a Dataset',
      description:
        'Retrains a dataset and updates a model. Use this API call when you want to update a model and keep the model ID instead of creating a new model.',
      successDescription: 'Training Status',
    })
    .output(TrainResponseSchema),
  postV2LanguageSentiment: oc
    .route({
      method: 'POST',
      path: '/v2/language/sentiment',
      tags: ['Language Prediction'],
      summary: 'Prediction for Sentiment',
      description: 'Returns a sentiment prediction for the given string.',
      successDescription: 'Prediction Result',
    })
    .input(SentimentPredictRequestSchema)
    .output(SentimentPredictResponseSchema),
  postV2LanguageTrain: oc
    .route({
      method: 'POST',
      path: '/v2/language/train',
      tags: ['Language Training'],
      summary: 'Train a Dataset',
      description: 'Trains a dataset and creates a model.',
      successDescription: 'Training Status',
    })
    .output(TrainResponseSchema),
  getV2LanguageTrainModelId: oc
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
    .output(TrainResponseSchema),
  postV2Oauth2Token: oc
    .route({
      method: 'POST',
      path: '/v2/oauth2/token',
      tags: ['Authorization'],
      summary: 'Generate an OAuth Token',
      description:
        'Returns an OAuth access token or a refresh token. You must pass a valid access token in the header of each API call.',
      successDescription: 'access token result',
    })
    .output(GenerateAccessTokenResponseSchema),
  deleteV2Oauth2TokensToken: oc
    .route({
      method: 'DELETE',
      path: '/v2/oauth2/tokens/{token}',
      tags: ['Authorization'],
      summary: 'Delete a Refresh Token',
      successStatus: 204,
      successDescription: 'deleted, with no content returned',
    })
    .input(v.object({ token: v.string() })),
  putV2VisionBulkfeedback: oc
    .route({
      method: 'PUT',
      path: '/v2/vision/bulkfeedback',
      tags: ['Vision Examples'],
      summary: 'Create Feedback Examples From a Zip File',
      description:
        'Adds feedback examples to the dataset associated with the specified object detection model.',
      successDescription: 'Update success',
    })
    .output(DatasetSchema),
  getV2VisionDatasets: oc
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
    .output(DatasetListSchema),
  postV2VisionDatasets: oc
    .route({
      method: 'POST',
      path: '/v2/vision/datasets',
      tags: ['Vision Datasets'],
      summary: 'Create a Dataset',
      description: "Creates a dataset and labels, if they're specified.",
      successDescription: 'Creation success',
    })
    .output(DatasetSchema),
  postV2VisionDatasetsUpload: oc
    .route({
      method: 'POST',
      path: '/v2/vision/datasets/upload',
      tags: ['Vision Datasets'],
      summary: 'Create a Dataset From a Zip File Asynchronously',
      description:
        'Creates a dataset, labels, and examples from the specified .zip file. The call returns immediately and continues to upload the images in the background.',
      successDescription: 'Upload initiated',
    })
    .output(DatasetSchema),
  postV2VisionDatasetsUploadSync: oc
    .route({
      method: 'POST',
      path: '/v2/vision/datasets/upload/sync',
      tags: ['Vision Datasets'],
      summary: 'Create a Dataset From a Zip File Synchronously',
      description:
        'Creates a dataset, labels, and examples from the specified .zip file. The call returns after the dataset is created and all of the images are uploaded.',
      successDescription: 'Upload success',
    })
    .output(DatasetSchema),
  getV2VisionDatasetsDatasetId: oc
    .route({
      method: 'GET',
      path: '/v2/vision/datasets/{datasetId}',
      tags: ['Vision Datasets'],
      summary: 'Get a Dataset',
      description: 'Returns a single dataset.',
      successDescription: 'Success',
    })
    .input(v.object({ datasetId: v.string() }))
    .output(DatasetSchema),
  deleteV2VisionDatasetsDatasetId: oc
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
    .output(DeletionResponseSchema),
  getV2VisionDatasetsDatasetIdExamples: oc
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
    .output(ExampleListSchema),
  postV2VisionDatasetsDatasetIdExamples: oc
    .route({
      method: 'POST',
      path: '/v2/vision/datasets/{datasetId}/examples',
      tags: ['Vision Examples'],
      summary: 'Create an Example',
      description: 'Adds an example with the specified label to a dataset.',
      successDescription: 'Example created',
    })
    .input(v.object({ datasetId: v.string() }))
    .output(ExampleSchema),
  getV2VisionDatasetsDatasetIdModels: oc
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
    .output(ModelListSchema),
  putV2VisionDatasetsDatasetIdUpload: oc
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
    .output(DatasetSchema),
  getV2VisionDeletionId: oc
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
    .output(DeletionResponseSchema),
  postV2VisionDetect: oc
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
    .output(ObjectDetectionResponseSchema),
  getV2VisionExamples: oc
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
    .output(ExampleListSchema),
  postV2VisionFeedback: oc
    .route({
      method: 'POST',
      path: '/v2/vision/feedback',
      tags: ['Vision Examples'],
      summary: 'Create a Feedback Example',
      description: 'Adds a feedback example to the dataset associated with the specified model.',
      successDescription: 'Upload success',
    })
    .output(ExampleSchema),
  getV2VisionModelsModelId: oc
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
    .output(MetricsSchema),
  deleteV2VisionModelsModelId: oc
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
    .output(DeletionResponseSchema),
  getV2VisionModelsModelIdLc: oc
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
    .output(LearningCurveListSchema),
  postV2VisionOcr: oc
    .route({
      method: 'POST',
      path: '/v2/vision/ocr',
      tags: ['Vision Prediction'],
      summary: 'Detect Text',
      description:
        'Returns a prediction from an OCR model for the specified image URL or local image file.',
      successDescription: 'OCR Result',
    })
    .output(OCRPredictResponseSchema),
  postV2VisionPredict: oc
    .route({
      method: 'POST',
      path: '/v2/vision/predict',
      tags: ['Vision Prediction'],
      summary: 'Make Prediction',
      description:
        'Returns a prediction from an image or multi-label model for the specified image.',
      successDescription: 'Prediction Result',
    })
    .input(ImageClassificationRequestSchema)
    .output(ImageClassificationResponseSchema),
  postV2VisionRetrain: oc
    .route({
      method: 'POST',
      path: '/v2/vision/retrain',
      tags: ['Vision Training'],
      summary: 'Retrain a Dataset',
      description:
        'Retrains a dataset and updates a model. Use this API call when you want to update a model and keep the model ID instead of creating a new model.',
      successDescription: 'Training Status',
    })
    .output(TrainResponseSchema),
  postV2VisionTrain: oc
    .route({
      method: 'POST',
      path: '/v2/vision/train',
      tags: ['Vision Training'],
      summary: 'Train a Dataset',
      description: 'Trains a dataset and creates a model.',
      successDescription: 'Training Status',
    })
    .output(TrainResponseSchema),
  getV2VisionTrainModelId: oc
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
    .output(TrainResponseSchema),
}
