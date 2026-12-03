import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  BatchDetectDominantLanguageRequestSchema,
  BatchDetectDominantLanguageResponseSchema,
  BatchDetectEntitiesRequestSchema,
  BatchDetectEntitiesResponseSchema,
  BatchDetectKeyPhrasesRequestSchema,
  BatchDetectKeyPhrasesResponseSchema,
  BatchDetectSentimentRequestSchema,
  BatchDetectSentimentResponseSchema,
  BatchDetectSyntaxRequestSchema,
  BatchDetectSyntaxResponseSchema,
  BatchDetectTargetedSentimentRequestSchema,
  BatchDetectTargetedSentimentResponseSchema,
  ClassifyDocumentRequestSchema,
  ClassifyDocumentResponseSchema,
  ComprehendFlywheelArnSchema,
  ContainsPiiEntitiesRequestSchema,
  ContainsPiiEntitiesResponseSchema,
  CreateDatasetRequestSchema,
  CreateDatasetResponseSchema,
  CreateDocumentClassifierRequestSchema,
  CreateDocumentClassifierResponseSchema,
  CreateEndpointRequestSchema,
  CreateEndpointResponseSchema,
  CreateEntityRecognizerRequestSchema,
  CreateEntityRecognizerResponseSchema,
  CreateFlywheelRequestSchema,
  CreateFlywheelResponseSchema,
  DatasetFilterSchema,
  DeleteDocumentClassifierRequestSchema,
  DeleteDocumentClassifierResponseSchema,
  DeleteEndpointRequestSchema,
  DeleteEndpointResponseSchema,
  DeleteEntityRecognizerRequestSchema,
  DeleteEntityRecognizerResponseSchema,
  DeleteFlywheelRequestSchema,
  DeleteFlywheelResponseSchema,
  DeleteResourcePolicyRequestSchema,
  DeleteResourcePolicyResponseSchema,
  DescribeDatasetRequestSchema,
  DescribeDatasetResponseSchema,
  DescribeDocumentClassificationJobRequestSchema,
  DescribeDocumentClassificationJobResponseSchema,
  DescribeDocumentClassifierRequestSchema,
  DescribeDocumentClassifierResponseSchema,
  DescribeDominantLanguageDetectionJobRequestSchema,
  DescribeDominantLanguageDetectionJobResponseSchema,
  DescribeEndpointRequestSchema,
  DescribeEndpointResponseSchema,
  DescribeEntitiesDetectionJobRequestSchema,
  DescribeEntitiesDetectionJobResponseSchema,
  DescribeEntityRecognizerRequestSchema,
  DescribeEntityRecognizerResponseSchema,
  DescribeEventsDetectionJobRequestSchema,
  DescribeEventsDetectionJobResponseSchema,
  DescribeFlywheelIterationRequestSchema,
  DescribeFlywheelIterationResponseSchema,
  DescribeFlywheelRequestSchema,
  DescribeFlywheelResponseSchema,
  DescribeKeyPhrasesDetectionJobRequestSchema,
  DescribeKeyPhrasesDetectionJobResponseSchema,
  DescribePiiEntitiesDetectionJobRequestSchema,
  DescribePiiEntitiesDetectionJobResponseSchema,
  DescribeResourcePolicyRequestSchema,
  DescribeResourcePolicyResponseSchema,
  DescribeSentimentDetectionJobRequestSchema,
  DescribeSentimentDetectionJobResponseSchema,
  DescribeTargetedSentimentDetectionJobRequestSchema,
  DescribeTargetedSentimentDetectionJobResponseSchema,
  DescribeTopicsDetectionJobRequestSchema,
  DescribeTopicsDetectionJobResponseSchema,
  DetectDominantLanguageRequestSchema,
  DetectDominantLanguageResponseSchema,
  DetectEntitiesRequestSchema,
  DetectEntitiesResponseSchema,
  DetectKeyPhrasesRequestSchema,
  DetectKeyPhrasesResponseSchema,
  DetectPiiEntitiesRequestSchema,
  DetectPiiEntitiesResponseSchema,
  DetectSentimentRequestSchema,
  DetectSentimentResponseSchema,
  DetectSyntaxRequestSchema,
  DetectSyntaxResponseSchema,
  DetectTargetedSentimentRequestSchema,
  DetectTargetedSentimentResponseSchema,
  DocumentClassificationJobFilterSchema,
  DocumentClassifierFilterSchema,
  DominantLanguageDetectionJobFilterSchema,
  EndpointFilterSchema,
  EntitiesDetectionJobFilterSchema,
  EntityRecognizerFilterSchema,
  EventsDetectionJobFilterSchema,
  FlywheelFilterSchema,
  FlywheelIterationFilterSchema,
  ImportModelRequestSchema,
  ImportModelResponseSchema,
  KeyPhrasesDetectionJobFilterSchema,
  ListDatasetsResponseSchema,
  ListDocumentClassificationJobsResponseSchema,
  ListDocumentClassifierSummariesResponseSchema,
  ListDocumentClassifiersResponseSchema,
  ListDominantLanguageDetectionJobsResponseSchema,
  ListEndpointsResponseSchema,
  ListEntitiesDetectionJobsResponseSchema,
  ListEntityRecognizerSummariesResponseSchema,
  ListEntityRecognizersResponseSchema,
  ListEventsDetectionJobsResponseSchema,
  ListFlywheelIterationHistoryResponseSchema,
  ListFlywheelsResponseSchema,
  ListKeyPhrasesDetectionJobsResponseSchema,
  ListPiiEntitiesDetectionJobsResponseSchema,
  ListSentimentDetectionJobsResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ListTargetedSentimentDetectionJobsResponseSchema,
  ListTopicsDetectionJobsResponseSchema,
  PiiEntitiesDetectionJobFilterSchema,
  PutResourcePolicyRequestSchema,
  PutResourcePolicyResponseSchema,
  SentimentDetectionJobFilterSchema,
  StartDocumentClassificationJobRequestSchema,
  StartDocumentClassificationJobResponseSchema,
  StartDominantLanguageDetectionJobRequestSchema,
  StartDominantLanguageDetectionJobResponseSchema,
  StartEntitiesDetectionJobRequestSchema,
  StartEntitiesDetectionJobResponseSchema,
  StartEventsDetectionJobRequestSchema,
  StartEventsDetectionJobResponseSchema,
  StartFlywheelIterationRequestSchema,
  StartFlywheelIterationResponseSchema,
  StartKeyPhrasesDetectionJobRequestSchema,
  StartKeyPhrasesDetectionJobResponseSchema,
  StartPiiEntitiesDetectionJobRequestSchema,
  StartPiiEntitiesDetectionJobResponseSchema,
  StartSentimentDetectionJobRequestSchema,
  StartSentimentDetectionJobResponseSchema,
  StartTargetedSentimentDetectionJobRequestSchema,
  StartTargetedSentimentDetectionJobResponseSchema,
  StartTopicsDetectionJobRequestSchema,
  StartTopicsDetectionJobResponseSchema,
  StopDominantLanguageDetectionJobRequestSchema,
  StopDominantLanguageDetectionJobResponseSchema,
  StopEntitiesDetectionJobRequestSchema,
  StopEntitiesDetectionJobResponseSchema,
  StopEventsDetectionJobRequestSchema,
  StopEventsDetectionJobResponseSchema,
  StopKeyPhrasesDetectionJobRequestSchema,
  StopKeyPhrasesDetectionJobResponseSchema,
  StopPiiEntitiesDetectionJobRequestSchema,
  StopPiiEntitiesDetectionJobResponseSchema,
  StopSentimentDetectionJobRequestSchema,
  StopSentimentDetectionJobResponseSchema,
  StopTargetedSentimentDetectionJobRequestSchema,
  StopTargetedSentimentDetectionJobResponseSchema,
  StopTrainingDocumentClassifierRequestSchema,
  StopTrainingDocumentClassifierResponseSchema,
  StopTrainingEntityRecognizerRequestSchema,
  StopTrainingEntityRecognizerResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TargetedSentimentDetectionJobFilterSchema,
  TopicsDetectionJobFilterSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateEndpointRequestSchema,
  UpdateEndpointResponseSchema,
  UpdateFlywheelRequestSchema,
  UpdateFlywheelResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetComprehend20171127BatchDetectDominantLanguage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.BatchDetectDominantLanguage',
      description:
        'Determines the dominant language of the input text for a batch of documents. For a list of languages that Amazon Comprehend can detect, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-languages.html">Amazon Comprehend Supported Languages</a>. ',
      successDescription: 'Success',
    })
    .input(BatchDetectDominantLanguageRequestSchema)
    .output(BatchDetectDominantLanguageResponseSchema),
  postXAmzTargetComprehend20171127BatchDetectEntities: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.BatchDetectEntities',
      description:
        'Inspects the text of a batch of documents for named entities and returns information about them. For more information about named entities, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-entities.html">Entities</a> in the Comprehend Developer Guide. ',
      successDescription: 'Success',
    })
    .input(BatchDetectEntitiesRequestSchema)
    .output(BatchDetectEntitiesResponseSchema),
  postXAmzTargetComprehend20171127BatchDetectKeyPhrases: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.BatchDetectKeyPhrases',
      description: 'Detects the key noun phrases found in a batch of documents.',
      successDescription: 'Success',
    })
    .input(BatchDetectKeyPhrasesRequestSchema)
    .output(BatchDetectKeyPhrasesResponseSchema),
  postXAmzTargetComprehend20171127BatchDetectSentiment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.BatchDetectSentiment',
      description:
        'Inspects a batch of documents and returns an inference of the prevailing sentiment, <code>POSITIVE</code>, <code>NEUTRAL</code>, <code>MIXED</code>, or <code>NEGATIVE</code>, in each one.',
      successDescription: 'Success',
    })
    .input(BatchDetectSentimentRequestSchema)
    .output(BatchDetectSentimentResponseSchema),
  postXAmzTargetComprehend20171127BatchDetectSyntax: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.BatchDetectSyntax',
      description:
        'Inspects the text of a batch of documents for the syntax and part of speech of the words in the document and returns information about them. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-syntax.html">Syntax</a> in the Comprehend Developer Guide. ',
      successDescription: 'Success',
    })
    .input(BatchDetectSyntaxRequestSchema)
    .output(BatchDetectSyntaxResponseSchema),
  postXAmzTargetComprehend20171127BatchDetectTargetedSentiment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.BatchDetectTargetedSentiment',
      description:
        '<p>Inspects a batch of documents and returns a sentiment analysis for each entity identified in the documents.</p> <p>For more information about targeted sentiment, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html">Targeted sentiment</a>.</p>',
      successDescription: 'Success',
    })
    .input(BatchDetectTargetedSentimentRequestSchema)
    .output(BatchDetectTargetedSentimentResponseSchema),
  postXAmzTargetComprehend20171127ClassifyDocument: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ClassifyDocument',
      description:
        '<p>Creates a new document classification request to analyze a single document in real-time, using a previously created and trained custom model and an endpoint.</p> <p>You can input plain text or you can upload a single-page input document (text, PDF, Word, or image). </p> <p>If the system detects errors while processing a page in the input document, the API response includes an entry in <code>Errors</code> that describes the errors.</p> <p>If the system detects a document-level error in your input document, the API returns an <code>InvalidRequestException</code> error response. For details about this exception, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/idp-inputs-sync-err.html"> Errors in semi-structured documents</a> in the Comprehend Developer Guide. </p>',
      successDescription: 'Success',
    })
    .input(ClassifyDocumentRequestSchema)
    .output(ClassifyDocumentResponseSchema),
  postXAmzTargetComprehend20171127ContainsPiiEntities: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ContainsPiiEntities',
      description:
        'Analyzes input text for the presence of personally identifiable information (PII) and returns the labels of identified PII entity types such as name, address, bank account number, or phone number.',
      successDescription: 'Success',
    })
    .input(ContainsPiiEntitiesRequestSchema)
    .output(ContainsPiiEntitiesResponseSchema),
  postXAmzTargetComprehend20171127CreateDataset: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.CreateDataset',
      description:
        'Creates a dataset to upload training or test data for a model associated with a flywheel. For more information about datasets, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(CreateDatasetRequestSchema)
    .output(CreateDatasetResponseSchema),
  postXAmzTargetComprehend20171127CreateDocumentClassifier: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.CreateDocumentClassifier',
      description:
        'Creates a new document classifier that you can use to categorize documents. To create a classifier, you provide a set of training documents that are labeled with the categories that you want to use. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/training-classifier-model.html">Training classifier models</a> in the Comprehend Developer Guide. ',
      successDescription: 'Success',
    })
    .input(CreateDocumentClassifierRequestSchema)
    .output(CreateDocumentClassifierResponseSchema),
  postXAmzTargetComprehend20171127CreateEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.CreateEndpoint',
      description:
        'Creates a model-specific endpoint for synchronous inference for a previously trained custom model For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
      successDescription: 'Success',
    })
    .input(CreateEndpointRequestSchema)
    .output(CreateEndpointResponseSchema),
  postXAmzTargetComprehend20171127CreateEntityRecognizer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.CreateEntityRecognizer',
      description:
        'Creates an entity recognizer using submitted files. After your <code>CreateEntityRecognizer</code> request is submitted, you can check job status using the <code>DescribeEntityRecognizer</code> API. ',
      successDescription: 'Success',
    })
    .input(CreateEntityRecognizerRequestSchema)
    .output(CreateEntityRecognizerResponseSchema),
  postXAmzTargetComprehend20171127CreateFlywheel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.CreateFlywheel',
      description:
        '<p>A flywheel is an Amazon Web Services resource that orchestrates the ongoing training of a model for custom classification or custom entity recognition. You can create a flywheel to start with an existing trained model, or Comprehend can create and train a new model.</p> <p>When you create the flywheel, Comprehend creates a data lake in your account. The data lake holds the training data and test data for all versions of the model.</p> <p>To use a flywheel with an existing trained model, you specify the active model version. Comprehend copies the model\'s training data and test data into the flywheel\'s data lake.</p> <p>To use the flywheel with a new model, you need to provide a dataset for training data (and optional test data) when you create the flywheel.</p> <p>For more information about flywheels, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(CreateFlywheelRequestSchema)
    .output(CreateFlywheelResponseSchema),
  postXAmzTargetComprehend20171127DeleteDocumentClassifier: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DeleteDocumentClassifier',
      description:
        '<p>Deletes a previously created document classifier</p> <p>Only those classifiers that are in terminated states (IN_ERROR, TRAINED) will be deleted. If an active inference job is using the model, a <code>ResourceInUseException</code> will be returned.</p> <p>This is an asynchronous action that puts the classifier into a DELETING state, and it is then removed by a background job. Once removed, the classifier disappears from your account and is no longer available for use. </p>',
      successDescription: 'Success',
    })
    .input(DeleteDocumentClassifierRequestSchema)
    .output(DeleteDocumentClassifierResponseSchema),
  postXAmzTargetComprehend20171127DeleteEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DeleteEndpoint',
      description:
        'Deletes a model-specific endpoint for a previously-trained custom model. All endpoints must be deleted in order for the model to be deleted. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
      successDescription: 'Success',
    })
    .input(DeleteEndpointRequestSchema)
    .output(DeleteEndpointResponseSchema),
  postXAmzTargetComprehend20171127DeleteEntityRecognizer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DeleteEntityRecognizer',
      description:
        '<p>Deletes an entity recognizer.</p> <p>Only those recognizers that are in terminated states (IN_ERROR, TRAINED) will be deleted. If an active inference job is using the model, a <code>ResourceInUseException</code> will be returned.</p> <p>This is an asynchronous action that puts the recognizer into a DELETING state, and it is then removed by a background job. Once removed, the recognizer disappears from your account and is no longer available for use. </p>',
      successDescription: 'Success',
    })
    .input(DeleteEntityRecognizerRequestSchema)
    .output(DeleteEntityRecognizerResponseSchema),
  postXAmzTargetComprehend20171127DeleteFlywheel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DeleteFlywheel',
      description:
        '<p>Deletes a flywheel. When you delete the flywheel, Amazon Comprehend does not delete the data lake or the model associated with the flywheel.</p> <p>For more information about flywheels, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteFlywheelRequestSchema)
    .output(DeleteFlywheelResponseSchema),
  postXAmzTargetComprehend20171127DeleteResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DeleteResourcePolicy',
      description: 'Deletes a resource-based policy that is attached to a custom model.',
      successDescription: 'Success',
    })
    .input(DeleteResourcePolicyRequestSchema)
    .output(DeleteResourcePolicyResponseSchema),
  postXAmzTargetComprehend20171127DescribeDataset: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DescribeDataset',
      description:
        'Returns information about the dataset that you specify. For more information about datasets, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(DescribeDatasetRequestSchema)
    .output(DescribeDatasetResponseSchema),
  postXAmzTargetComprehend20171127DescribeDocumentClassificationJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DescribeDocumentClassificationJob',
      description:
        'Gets the properties associated with a document classification job. Use this operation to get the status of a classification job.',
      successDescription: 'Success',
    })
    .input(DescribeDocumentClassificationJobRequestSchema)
    .output(DescribeDocumentClassificationJobResponseSchema),
  postXAmzTargetComprehend20171127DescribeDocumentClassifier: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DescribeDocumentClassifier',
      description: 'Gets the properties associated with a document classifier.',
      successDescription: 'Success',
    })
    .input(DescribeDocumentClassifierRequestSchema)
    .output(DescribeDocumentClassifierResponseSchema),
  postXAmzTargetComprehend20171127DescribeDominantLanguageDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DescribeDominantLanguageDetectionJob',
      description:
        'Gets the properties associated with a dominant language detection job. Use this operation to get the status of a detection job.',
      successDescription: 'Success',
    })
    .input(DescribeDominantLanguageDetectionJobRequestSchema)
    .output(DescribeDominantLanguageDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127DescribeEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DescribeEndpoint',
      description:
        'Gets the properties associated with a specific endpoint. Use this operation to get the status of an endpoint. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
      successDescription: 'Success',
    })
    .input(DescribeEndpointRequestSchema)
    .output(DescribeEndpointResponseSchema),
  postXAmzTargetComprehend20171127DescribeEntitiesDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DescribeEntitiesDetectionJob',
      description:
        'Gets the properties associated with an entities detection job. Use this operation to get the status of a detection job.',
      successDescription: 'Success',
    })
    .input(DescribeEntitiesDetectionJobRequestSchema)
    .output(DescribeEntitiesDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127DescribeEntityRecognizer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DescribeEntityRecognizer',
      description:
        'Provides details about an entity recognizer including status, S3 buckets containing training data, recognizer metadata, metrics, and so on.',
      successDescription: 'Success',
    })
    .input(DescribeEntityRecognizerRequestSchema)
    .output(DescribeEntityRecognizerResponseSchema),
  postXAmzTargetComprehend20171127DescribeEventsDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DescribeEventsDetectionJob',
      description: 'Gets the status and details of an events detection job.',
      successDescription: 'Success',
    })
    .input(DescribeEventsDetectionJobRequestSchema)
    .output(DescribeEventsDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127DescribeFlywheel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DescribeFlywheel',
      description:
        'Provides configuration information about the flywheel. For more information about flywheels, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(DescribeFlywheelRequestSchema)
    .output(DescribeFlywheelResponseSchema),
  postXAmzTargetComprehend20171127DescribeFlywheelIteration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DescribeFlywheelIteration',
      description:
        'Retrieve the configuration properties of a flywheel iteration. For more information about flywheels, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(DescribeFlywheelIterationRequestSchema)
    .output(DescribeFlywheelIterationResponseSchema),
  postXAmzTargetComprehend20171127DescribeKeyPhrasesDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DescribeKeyPhrasesDetectionJob',
      description:
        'Gets the properties associated with a key phrases detection job. Use this operation to get the status of a detection job.',
      successDescription: 'Success',
    })
    .input(DescribeKeyPhrasesDetectionJobRequestSchema)
    .output(DescribeKeyPhrasesDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127DescribePiiEntitiesDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DescribePiiEntitiesDetectionJob',
      description:
        'Gets the properties associated with a PII entities detection job. For example, you can use this operation to get the job status.',
      successDescription: 'Success',
    })
    .input(DescribePiiEntitiesDetectionJobRequestSchema)
    .output(DescribePiiEntitiesDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127DescribeResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DescribeResourcePolicy',
      description:
        'Gets the details of a resource-based policy that is attached to a custom model, including the JSON body of the policy.',
      successDescription: 'Success',
    })
    .input(DescribeResourcePolicyRequestSchema)
    .output(DescribeResourcePolicyResponseSchema),
  postXAmzTargetComprehend20171127DescribeSentimentDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DescribeSentimentDetectionJob',
      description:
        'Gets the properties associated with a sentiment detection job. Use this operation to get the status of a detection job.',
      successDescription: 'Success',
    })
    .input(DescribeSentimentDetectionJobRequestSchema)
    .output(DescribeSentimentDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127DescribeTargetedSentimentDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DescribeTargetedSentimentDetectionJob',
      description:
        'Gets the properties associated with a targeted sentiment detection job. Use this operation to get the status of the job.',
      successDescription: 'Success',
    })
    .input(DescribeTargetedSentimentDetectionJobRequestSchema)
    .output(DescribeTargetedSentimentDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127DescribeTopicsDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DescribeTopicsDetectionJob',
      description:
        'Gets the properties associated with a topic detection job. Use this operation to get the status of a detection job.',
      successDescription: 'Success',
    })
    .input(DescribeTopicsDetectionJobRequestSchema)
    .output(DescribeTopicsDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127DetectDominantLanguage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DetectDominantLanguage',
      description:
        'Determines the dominant language of the input text. For a list of languages that Amazon Comprehend can detect, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-languages.html">Amazon Comprehend Supported Languages</a>. ',
      successDescription: 'Success',
    })
    .input(DetectDominantLanguageRequestSchema)
    .output(DetectDominantLanguageResponseSchema),
  postXAmzTargetComprehend20171127DetectEntities: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DetectEntities',
      description:
        '<p>Detects named entities in input text when you use the pre-trained model. Detects custom entities if you have a custom entity recognition model. </p> <p> When detecting named entities using the pre-trained model, use plain text as the input. For more information about named entities, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-entities.html">Entities</a> in the Comprehend Developer Guide.</p> <p>When you use a custom entity recognition model, you can input plain text or you can upload a single-page input document (text, PDF, Word, or image). </p> <p>If the system detects errors while processing a page in the input document, the API response includes an entry in <code>Errors</code> for each error. </p> <p>If the system detects a document-level error in your input document, the API returns an <code>InvalidRequestException</code> error response. For details about this exception, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/idp-inputs-sync-err.html"> Errors in semi-structured documents</a> in the Comprehend Developer Guide. </p>',
      successDescription: 'Success',
    })
    .input(DetectEntitiesRequestSchema)
    .output(DetectEntitiesResponseSchema),
  postXAmzTargetComprehend20171127DetectKeyPhrases: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DetectKeyPhrases',
      description: 'Detects the key noun phrases found in the text. ',
      successDescription: 'Success',
    })
    .input(DetectKeyPhrasesRequestSchema)
    .output(DetectKeyPhrasesResponseSchema),
  postXAmzTargetComprehend20171127DetectPiiEntities: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DetectPiiEntities',
      description:
        'Inspects the input text for entities that contain personally identifiable information (PII) and returns information about them.',
      successDescription: 'Success',
    })
    .input(DetectPiiEntitiesRequestSchema)
    .output(DetectPiiEntitiesResponseSchema),
  postXAmzTargetComprehend20171127DetectSentiment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DetectSentiment',
      description:
        'Inspects text and returns an inference of the prevailing sentiment (<code>POSITIVE</code>, <code>NEUTRAL</code>, <code>MIXED</code>, or <code>NEGATIVE</code>). ',
      successDescription: 'Success',
    })
    .input(DetectSentimentRequestSchema)
    .output(DetectSentimentResponseSchema),
  postXAmzTargetComprehend20171127DetectSyntax: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DetectSyntax',
      description:
        'Inspects text for syntax and the part of speech of words in the document. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-syntax.html">Syntax</a> in the Comprehend Developer Guide. ',
      successDescription: 'Success',
    })
    .input(DetectSyntaxRequestSchema)
    .output(DetectSyntaxResponseSchema),
  postXAmzTargetComprehend20171127DetectTargetedSentiment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.DetectTargetedSentiment',
      description:
        '<p>Inspects the input text and returns a sentiment analysis for each entity identified in the text.</p> <p>For more information about targeted sentiment, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html">Targeted sentiment</a>.</p>',
      successDescription: 'Success',
    })
    .input(DetectTargetedSentimentRequestSchema)
    .output(DetectTargetedSentimentResponseSchema),
  postXAmzTargetComprehend20171127ImportModel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ImportModel',
      description:
        "<p>Creates a new custom model that replicates a source custom model that you import. The source model can be in your Amazon Web Services account or another one.</p> <p>If the source model is in another Amazon Web Services account, then it must have a resource-based policy that authorizes you to import it.</p> <p>The source model must be in the same Amazon Web Services Region that you're using when you import. You can't import a model that's in a different Region.</p>",
      successDescription: 'Success',
    })
    .input(ImportModelRequestSchema)
    .output(ImportModelResponseSchema),
  postXAmzTargetComprehend20171127ListDatasets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ListDatasets',
      description:
        'List the datasets that you have configured in this Region. For more information about datasets, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FlywheelArn: z
          .intersection(
            ComprehendFlywheelArnSchema,
            z.any().meta({ description: 'The Amazon Resource Number (ARN) of the flywheel.' }),
          )
          .exactOptional(),
        Filter: z
          .intersection(
            DatasetFilterSchema,
            z.any().meta({ description: 'Filters the datasets to be returned in the response.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDatasetsResponseSchema),
  postXAmzTargetComprehend20171127ListDocumentClassificationJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ListDocumentClassificationJobs',
      description: 'Gets a list of the documentation classification jobs that you have submitted.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            DocumentClassificationJobFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the jobs that are returned. You can filter jobs on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDocumentClassificationJobsResponseSchema),
  postXAmzTargetComprehend20171127ListDocumentClassifierSummaries: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ListDocumentClassifierSummaries',
      description: 'Gets a list of summaries of the document classifiers that you have created',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListDocumentClassifierSummariesResponseSchema),
  postXAmzTargetComprehend20171127ListDocumentClassifiers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ListDocumentClassifiers',
      description: 'Gets a list of the document classifiers that you have created.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            DocumentClassifierFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDocumentClassifiersResponseSchema),
  postXAmzTargetComprehend20171127ListDominantLanguageDetectionJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ListDominantLanguageDetectionJobs',
      description: 'Gets a list of the dominant language detection jobs that you have submitted.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            DominantLanguageDetectionJobFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters that jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDominantLanguageDetectionJobsResponseSchema),
  postXAmzTargetComprehend20171127ListEndpoints: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ListEndpoints',
      description:
        'Gets a list of all existing endpoints that you\'ve created. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            EndpointFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the endpoints that are returned. You can filter endpoints on their name, model, status, or the date and time that they were created. You can only set one filter at a time. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEndpointsResponseSchema),
  postXAmzTargetComprehend20171127ListEntitiesDetectionJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ListEntitiesDetectionJobs',
      description: 'Gets a list of the entity detection jobs that you have submitted.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            EntitiesDetectionJobFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEntitiesDetectionJobsResponseSchema),
  postXAmzTargetComprehend20171127ListEntityRecognizerSummaries: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ListEntityRecognizerSummaries',
      description: 'Gets a list of summaries for the entity recognizers that you have created.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListEntityRecognizerSummariesResponseSchema),
  postXAmzTargetComprehend20171127ListEntityRecognizers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ListEntityRecognizers',
      description:
        '<p>Gets a list of the properties of all entity recognizers that you created, including recognizers currently in training. Allows you to filter the list of recognizers based on criteria such as status and submission time. This call returns up to 500 entity recognizers in the list, with a default number of 100 recognizers in the list.</p> <p>The results of this list are not in any particular order. Please get the list and sort locally if needed.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            EntityRecognizerFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the list of entities returned. You can filter on <code>Status</code>, <code>SubmitTimeBefore</code>, or <code>SubmitTimeAfter</code>. You can only set one filter at a time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEntityRecognizersResponseSchema),
  postXAmzTargetComprehend20171127ListEventsDetectionJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ListEventsDetectionJobs',
      description: 'Gets a list of the events detection jobs that you have submitted.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            EventsDetectionJobFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEventsDetectionJobsResponseSchema),
  postXAmzTargetComprehend20171127ListFlywheelIterationHistory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ListFlywheelIterationHistory',
      description:
        'Information about the history of a flywheel iteration. For more information about flywheels, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FlywheelArn: z.intersection(
          ComprehendFlywheelArnSchema,
          z.any().meta({ description: 'The ARN of the flywheel.' }),
        ),
        Filter: z
          .intersection(
            FlywheelIterationFilterSchema,
            z
              .any()
              .meta({
                description: 'Filter the flywheel iteration history based on creation time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListFlywheelIterationHistoryResponseSchema),
  postXAmzTargetComprehend20171127ListFlywheels: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ListFlywheels',
      description: 'Gets a list of the flywheels that you have created.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            FlywheelFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the flywheels that are returned. You can filter flywheels on their status, or the date and time that they were submitted. You can only set one filter at a time. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListFlywheelsResponseSchema),
  postXAmzTargetComprehend20171127ListKeyPhrasesDetectionJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ListKeyPhrasesDetectionJobs',
      description: 'Get a list of key phrase detection jobs that you have submitted.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            KeyPhrasesDetectionJobFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListKeyPhrasesDetectionJobsResponseSchema),
  postXAmzTargetComprehend20171127ListPiiEntitiesDetectionJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ListPiiEntitiesDetectionJobs',
      description: 'Gets a list of the PII entity detection jobs that you have submitted.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            PiiEntitiesDetectionJobFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListPiiEntitiesDetectionJobsResponseSchema),
  postXAmzTargetComprehend20171127ListSentimentDetectionJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ListSentimentDetectionJobs',
      description: 'Gets a list of sentiment detection jobs that you have submitted.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            SentimentDetectionJobFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListSentimentDetectionJobsResponseSchema),
  postXAmzTargetComprehend20171127ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ListTagsForResource',
      description: 'Lists all tags associated with a given Amazon Comprehend resource. ',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetComprehend20171127ListTargetedSentimentDetectionJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ListTargetedSentimentDetectionJobs',
      description: 'Gets a list of targeted sentiment detection jobs that you have submitted.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            TargetedSentimentDetectionJobFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTargetedSentimentDetectionJobsResponseSchema),
  postXAmzTargetComprehend20171127ListTopicsDetectionJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.ListTopicsDetectionJobs',
      description: 'Gets a list of the topic detection jobs that you have submitted.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            TopicsDetectionJobFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the jobs that are returned. Jobs can be filtered on their name, status, or the date and time that they were submitted. You can set only one filter at a time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTopicsDetectionJobsResponseSchema),
  postXAmzTargetComprehend20171127PutResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.PutResourcePolicy',
      description:
        'Attaches a resource-based policy to a custom model. You can use this policy to authorize an entity in another Amazon Web Services account to import the custom model, which replicates it in Amazon Comprehend in their account.',
      successDescription: 'Success',
    })
    .input(PutResourcePolicyRequestSchema)
    .output(PutResourcePolicyResponseSchema),
  postXAmzTargetComprehend20171127StartDocumentClassificationJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.StartDocumentClassificationJob',
      description:
        'Starts an asynchronous document classification job. Use the <code>DescribeDocumentClassificationJob</code> operation to track the progress of the job.',
      successDescription: 'Success',
    })
    .input(StartDocumentClassificationJobRequestSchema)
    .output(StartDocumentClassificationJobResponseSchema),
  postXAmzTargetComprehend20171127StartDominantLanguageDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.StartDominantLanguageDetectionJob',
      description:
        'Starts an asynchronous dominant language detection job for a collection of documents. Use the operation to track the status of a job.',
      successDescription: 'Success',
    })
    .input(StartDominantLanguageDetectionJobRequestSchema)
    .output(StartDominantLanguageDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127StartEntitiesDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.StartEntitiesDetectionJob',
      description:
        '<p>Starts an asynchronous entity detection job for a collection of documents. Use the operation to track the status of a job.</p> <p>This API can be used for either standard entity detection or custom entity recognition. In order to be used for custom entity recognition, the optional <code>EntityRecognizerArn</code> must be used in order to provide access to the recognizer being used to detect the custom entity.</p>',
      successDescription: 'Success',
    })
    .input(StartEntitiesDetectionJobRequestSchema)
    .output(StartEntitiesDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127StartEventsDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.StartEventsDetectionJob',
      description: 'Starts an asynchronous event detection job for a collection of documents.',
      successDescription: 'Success',
    })
    .input(StartEventsDetectionJobRequestSchema)
    .output(StartEventsDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127StartFlywheelIteration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.StartFlywheelIteration',
      description:
        'Start the flywheel iteration.This operation uses any new datasets to train a new model version. For more information about flywheels, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(StartFlywheelIterationRequestSchema)
    .output(StartFlywheelIterationResponseSchema),
  postXAmzTargetComprehend20171127StartKeyPhrasesDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.StartKeyPhrasesDetectionJob',
      description:
        'Starts an asynchronous key phrase detection job for a collection of documents. Use the operation to track the status of a job.',
      successDescription: 'Success',
    })
    .input(StartKeyPhrasesDetectionJobRequestSchema)
    .output(StartKeyPhrasesDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127StartPiiEntitiesDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.StartPiiEntitiesDetectionJob',
      description: 'Starts an asynchronous PII entity detection job for a collection of documents.',
      successDescription: 'Success',
    })
    .input(StartPiiEntitiesDetectionJobRequestSchema)
    .output(StartPiiEntitiesDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127StartSentimentDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.StartSentimentDetectionJob',
      description:
        'Starts an asynchronous sentiment detection job for a collection of documents. Use the operation to track the status of a job.',
      successDescription: 'Success',
    })
    .input(StartSentimentDetectionJobRequestSchema)
    .output(StartSentimentDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127StartTargetedSentimentDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.StartTargetedSentimentDetectionJob',
      description:
        'Starts an asynchronous targeted sentiment detection job for a collection of documents. Use the <code>DescribeTargetedSentimentDetectionJob</code> operation to track the status of a job.',
      successDescription: 'Success',
    })
    .input(StartTargetedSentimentDetectionJobRequestSchema)
    .output(StartTargetedSentimentDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127StartTopicsDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.StartTopicsDetectionJob',
      description:
        'Starts an asynchronous topic detection job. Use the <code>DescribeTopicDetectionJob</code> operation to track the status of a job.',
      successDescription: 'Success',
    })
    .input(StartTopicsDetectionJobRequestSchema)
    .output(StartTopicsDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127StopDominantLanguageDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.StopDominantLanguageDetectionJob',
      description:
        '<p>Stops a dominant language detection job in progress.</p> <p>If the job state is <code>IN_PROGRESS</code> the job is marked for termination and put into the <code>STOP_REQUESTED</code> state. If the job completes before it can be stopped, it is put into the <code>COMPLETED</code> state; otherwise the job is stopped and put into the <code>STOPPED</code> state.</p> <p>If the job is in the <code>COMPLETED</code> or <code>FAILED</code> state when you call the <code>StopDominantLanguageDetectionJob</code> operation, the operation returns a 400 Internal Request Exception. </p> <p>When a job is stopped, any documents already processed are written to the output location.</p>',
      successDescription: 'Success',
    })
    .input(StopDominantLanguageDetectionJobRequestSchema)
    .output(StopDominantLanguageDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127StopEntitiesDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.StopEntitiesDetectionJob',
      description:
        '<p>Stops an entities detection job in progress.</p> <p>If the job state is <code>IN_PROGRESS</code> the job is marked for termination and put into the <code>STOP_REQUESTED</code> state. If the job completes before it can be stopped, it is put into the <code>COMPLETED</code> state; otherwise the job is stopped and put into the <code>STOPPED</code> state.</p> <p>If the job is in the <code>COMPLETED</code> or <code>FAILED</code> state when you call the <code>StopDominantLanguageDetectionJob</code> operation, the operation returns a 400 Internal Request Exception. </p> <p>When a job is stopped, any documents already processed are written to the output location.</p>',
      successDescription: 'Success',
    })
    .input(StopEntitiesDetectionJobRequestSchema)
    .output(StopEntitiesDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127StopEventsDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.StopEventsDetectionJob',
      description: 'Stops an events detection job in progress.',
      successDescription: 'Success',
    })
    .input(StopEventsDetectionJobRequestSchema)
    .output(StopEventsDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127StopKeyPhrasesDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.StopKeyPhrasesDetectionJob',
      description:
        '<p>Stops a key phrases detection job in progress.</p> <p>If the job state is <code>IN_PROGRESS</code> the job is marked for termination and put into the <code>STOP_REQUESTED</code> state. If the job completes before it can be stopped, it is put into the <code>COMPLETED</code> state; otherwise the job is stopped and put into the <code>STOPPED</code> state.</p> <p>If the job is in the <code>COMPLETED</code> or <code>FAILED</code> state when you call the <code>StopDominantLanguageDetectionJob</code> operation, the operation returns a 400 Internal Request Exception. </p> <p>When a job is stopped, any documents already processed are written to the output location.</p>',
      successDescription: 'Success',
    })
    .input(StopKeyPhrasesDetectionJobRequestSchema)
    .output(StopKeyPhrasesDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127StopPiiEntitiesDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.StopPiiEntitiesDetectionJob',
      description: 'Stops a PII entities detection job in progress.',
      successDescription: 'Success',
    })
    .input(StopPiiEntitiesDetectionJobRequestSchema)
    .output(StopPiiEntitiesDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127StopSentimentDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.StopSentimentDetectionJob',
      description:
        '<p>Stops a sentiment detection job in progress.</p> <p>If the job state is <code>IN_PROGRESS</code>, the job is marked for termination and put into the <code>STOP_REQUESTED</code> state. If the job completes before it can be stopped, it is put into the <code>COMPLETED</code> state; otherwise the job is be stopped and put into the <code>STOPPED</code> state.</p> <p>If the job is in the <code>COMPLETED</code> or <code>FAILED</code> state when you call the <code>StopDominantLanguageDetectionJob</code> operation, the operation returns a 400 Internal Request Exception. </p> <p>When a job is stopped, any documents already processed are written to the output location.</p>',
      successDescription: 'Success',
    })
    .input(StopSentimentDetectionJobRequestSchema)
    .output(StopSentimentDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127StopTargetedSentimentDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.StopTargetedSentimentDetectionJob',
      description:
        '<p>Stops a targeted sentiment detection job in progress.</p> <p>If the job state is <code>IN_PROGRESS</code>, the job is marked for termination and put into the <code>STOP_REQUESTED</code> state. If the job completes before it can be stopped, it is put into the <code>COMPLETED</code> state; otherwise the job is be stopped and put into the <code>STOPPED</code> state.</p> <p>If the job is in the <code>COMPLETED</code> or <code>FAILED</code> state when you call the <code>StopDominantLanguageDetectionJob</code> operation, the operation returns a 400 Internal Request Exception. </p> <p>When a job is stopped, any documents already processed are written to the output location.</p>',
      successDescription: 'Success',
    })
    .input(StopTargetedSentimentDetectionJobRequestSchema)
    .output(StopTargetedSentimentDetectionJobResponseSchema),
  postXAmzTargetComprehend20171127StopTrainingDocumentClassifier: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.StopTrainingDocumentClassifier',
      description:
        '<p>Stops a document classifier training job while in progress.</p> <p>If the training job state is <code>TRAINING</code>, the job is marked for termination and put into the <code>STOP_REQUESTED</code> state. If the training job completes before it can be stopped, it is put into the <code>TRAINED</code>; otherwise the training job is stopped and put into the <code>STOPPED</code> state and the service sends back an HTTP 200 response with an empty HTTP body. </p>',
      successDescription: 'Success',
    })
    .input(StopTrainingDocumentClassifierRequestSchema)
    .output(StopTrainingDocumentClassifierResponseSchema),
  postXAmzTargetComprehend20171127StopTrainingEntityRecognizer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.StopTrainingEntityRecognizer',
      description:
        '<p>Stops an entity recognizer training job while in progress.</p> <p>If the training job state is <code>TRAINING</code>, the job is marked for termination and put into the <code>STOP_REQUESTED</code> state. If the training job completes before it can be stopped, it is put into the <code>TRAINED</code>; otherwise the training job is stopped and putted into the <code>STOPPED</code> state and the service sends back an HTTP 200 response with an empty HTTP body.</p>',
      successDescription: 'Success',
    })
    .input(StopTrainingEntityRecognizerRequestSchema)
    .output(StopTrainingEntityRecognizerResponseSchema),
  postXAmzTargetComprehend20171127TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.TagResource',
      description:
        'Associates a specific tag with an Amazon Comprehend resource. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. ',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetComprehend20171127UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.UntagResource',
      description: 'Removes a specific tag associated with an Amazon Comprehend resource. ',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetComprehend20171127UpdateEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.UpdateEndpoint',
      description:
        'Updates information about the specified endpoint. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
      successDescription: 'Success',
    })
    .input(UpdateEndpointRequestSchema)
    .output(UpdateEndpointResponseSchema),
  postXAmzTargetComprehend20171127UpdateFlywheel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Comprehend_20171127.UpdateFlywheel',
      description: 'Update the configuration information for an existing flywheel.',
      successDescription: 'Success',
    })
    .input(UpdateFlywheelRequestSchema)
    .output(UpdateFlywheelResponseSchema),
}
