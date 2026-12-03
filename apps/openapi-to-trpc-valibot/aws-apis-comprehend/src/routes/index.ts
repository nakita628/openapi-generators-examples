import { initTRPC } from '@trpc/server'
import { XAmzTargetComprehend20171127BatchDetectDominantLanguageRouter } from './x-amz-target-comprehend20171127-batch-detect-dominant-language'
import { XAmzTargetComprehend20171127BatchDetectEntitiesRouter } from './x-amz-target-comprehend20171127-batch-detect-entities'
import { XAmzTargetComprehend20171127BatchDetectKeyPhrasesRouter } from './x-amz-target-comprehend20171127-batch-detect-key-phrases'
import { XAmzTargetComprehend20171127BatchDetectSentimentRouter } from './x-amz-target-comprehend20171127-batch-detect-sentiment'
import { XAmzTargetComprehend20171127BatchDetectSyntaxRouter } from './x-amz-target-comprehend20171127-batch-detect-syntax'
import { XAmzTargetComprehend20171127BatchDetectTargetedSentimentRouter } from './x-amz-target-comprehend20171127-batch-detect-targeted-sentiment'
import { XAmzTargetComprehend20171127ClassifyDocumentRouter } from './x-amz-target-comprehend20171127-classify-document'
import { XAmzTargetComprehend20171127ContainsPiiEntitiesRouter } from './x-amz-target-comprehend20171127-contains-pii-entities'
import { XAmzTargetComprehend20171127CreateDatasetRouter } from './x-amz-target-comprehend20171127-create-dataset'
import { XAmzTargetComprehend20171127CreateDocumentClassifierRouter } from './x-amz-target-comprehend20171127-create-document-classifier'
import { XAmzTargetComprehend20171127CreateEndpointRouter } from './x-amz-target-comprehend20171127-create-endpoint'
import { XAmzTargetComprehend20171127CreateEntityRecognizerRouter } from './x-amz-target-comprehend20171127-create-entity-recognizer'
import { XAmzTargetComprehend20171127CreateFlywheelRouter } from './x-amz-target-comprehend20171127-create-flywheel'
import { XAmzTargetComprehend20171127DeleteDocumentClassifierRouter } from './x-amz-target-comprehend20171127-delete-document-classifier'
import { XAmzTargetComprehend20171127DeleteEndpointRouter } from './x-amz-target-comprehend20171127-delete-endpoint'
import { XAmzTargetComprehend20171127DeleteEntityRecognizerRouter } from './x-amz-target-comprehend20171127-delete-entity-recognizer'
import { XAmzTargetComprehend20171127DeleteFlywheelRouter } from './x-amz-target-comprehend20171127-delete-flywheel'
import { XAmzTargetComprehend20171127DeleteResourcePolicyRouter } from './x-amz-target-comprehend20171127-delete-resource-policy'
import { XAmzTargetComprehend20171127DescribeDatasetRouter } from './x-amz-target-comprehend20171127-describe-dataset'
import { XAmzTargetComprehend20171127DescribeDocumentClassificationJobRouter } from './x-amz-target-comprehend20171127-describe-document-classification-job'
import { XAmzTargetComprehend20171127DescribeDocumentClassifierRouter } from './x-amz-target-comprehend20171127-describe-document-classifier'
import { XAmzTargetComprehend20171127DescribeDominantLanguageDetectionJobRouter } from './x-amz-target-comprehend20171127-describe-dominant-language-detection-job'
import { XAmzTargetComprehend20171127DescribeEndpointRouter } from './x-amz-target-comprehend20171127-describe-endpoint'
import { XAmzTargetComprehend20171127DescribeEntitiesDetectionJobRouter } from './x-amz-target-comprehend20171127-describe-entities-detection-job'
import { XAmzTargetComprehend20171127DescribeEntityRecognizerRouter } from './x-amz-target-comprehend20171127-describe-entity-recognizer'
import { XAmzTargetComprehend20171127DescribeEventsDetectionJobRouter } from './x-amz-target-comprehend20171127-describe-events-detection-job'
import { XAmzTargetComprehend20171127DescribeFlywheelRouter } from './x-amz-target-comprehend20171127-describe-flywheel'
import { XAmzTargetComprehend20171127DescribeFlywheelIterationRouter } from './x-amz-target-comprehend20171127-describe-flywheel-iteration'
import { XAmzTargetComprehend20171127DescribeKeyPhrasesDetectionJobRouter } from './x-amz-target-comprehend20171127-describe-key-phrases-detection-job'
import { XAmzTargetComprehend20171127DescribePiiEntitiesDetectionJobRouter } from './x-amz-target-comprehend20171127-describe-pii-entities-detection-job'
import { XAmzTargetComprehend20171127DescribeResourcePolicyRouter } from './x-amz-target-comprehend20171127-describe-resource-policy'
import { XAmzTargetComprehend20171127DescribeSentimentDetectionJobRouter } from './x-amz-target-comprehend20171127-describe-sentiment-detection-job'
import { XAmzTargetComprehend20171127DescribeTargetedSentimentDetectionJobRouter } from './x-amz-target-comprehend20171127-describe-targeted-sentiment-detection-job'
import { XAmzTargetComprehend20171127DescribeTopicsDetectionJobRouter } from './x-amz-target-comprehend20171127-describe-topics-detection-job'
import { XAmzTargetComprehend20171127DetectDominantLanguageRouter } from './x-amz-target-comprehend20171127-detect-dominant-language'
import { XAmzTargetComprehend20171127DetectEntitiesRouter } from './x-amz-target-comprehend20171127-detect-entities'
import { XAmzTargetComprehend20171127DetectKeyPhrasesRouter } from './x-amz-target-comprehend20171127-detect-key-phrases'
import { XAmzTargetComprehend20171127DetectPiiEntitiesRouter } from './x-amz-target-comprehend20171127-detect-pii-entities'
import { XAmzTargetComprehend20171127DetectSentimentRouter } from './x-amz-target-comprehend20171127-detect-sentiment'
import { XAmzTargetComprehend20171127DetectSyntaxRouter } from './x-amz-target-comprehend20171127-detect-syntax'
import { XAmzTargetComprehend20171127DetectTargetedSentimentRouter } from './x-amz-target-comprehend20171127-detect-targeted-sentiment'
import { XAmzTargetComprehend20171127ImportModelRouter } from './x-amz-target-comprehend20171127-import-model'
import { XAmzTargetComprehend20171127ListDatasetsRouter } from './x-amz-target-comprehend20171127-list-datasets'
import { XAmzTargetComprehend20171127ListDocumentClassificationJobsRouter } from './x-amz-target-comprehend20171127-list-document-classification-jobs'
import { XAmzTargetComprehend20171127ListDocumentClassifierSummariesRouter } from './x-amz-target-comprehend20171127-list-document-classifier-summaries'
import { XAmzTargetComprehend20171127ListDocumentClassifiersRouter } from './x-amz-target-comprehend20171127-list-document-classifiers'
import { XAmzTargetComprehend20171127ListDominantLanguageDetectionJobsRouter } from './x-amz-target-comprehend20171127-list-dominant-language-detection-jobs'
import { XAmzTargetComprehend20171127ListEndpointsRouter } from './x-amz-target-comprehend20171127-list-endpoints'
import { XAmzTargetComprehend20171127ListEntitiesDetectionJobsRouter } from './x-amz-target-comprehend20171127-list-entities-detection-jobs'
import { XAmzTargetComprehend20171127ListEntityRecognizerSummariesRouter } from './x-amz-target-comprehend20171127-list-entity-recognizer-summaries'
import { XAmzTargetComprehend20171127ListEntityRecognizersRouter } from './x-amz-target-comprehend20171127-list-entity-recognizers'
import { XAmzTargetComprehend20171127ListEventsDetectionJobsRouter } from './x-amz-target-comprehend20171127-list-events-detection-jobs'
import { XAmzTargetComprehend20171127ListFlywheelIterationHistoryRouter } from './x-amz-target-comprehend20171127-list-flywheel-iteration-history'
import { XAmzTargetComprehend20171127ListFlywheelsRouter } from './x-amz-target-comprehend20171127-list-flywheels'
import { XAmzTargetComprehend20171127ListKeyPhrasesDetectionJobsRouter } from './x-amz-target-comprehend20171127-list-key-phrases-detection-jobs'
import { XAmzTargetComprehend20171127ListPiiEntitiesDetectionJobsRouter } from './x-amz-target-comprehend20171127-list-pii-entities-detection-jobs'
import { XAmzTargetComprehend20171127ListSentimentDetectionJobsRouter } from './x-amz-target-comprehend20171127-list-sentiment-detection-jobs'
import { XAmzTargetComprehend20171127ListTagsForResourceRouter } from './x-amz-target-comprehend20171127-list-tags-for-resource'
import { XAmzTargetComprehend20171127ListTargetedSentimentDetectionJobsRouter } from './x-amz-target-comprehend20171127-list-targeted-sentiment-detection-jobs'
import { XAmzTargetComprehend20171127ListTopicsDetectionJobsRouter } from './x-amz-target-comprehend20171127-list-topics-detection-jobs'
import { XAmzTargetComprehend20171127PutResourcePolicyRouter } from './x-amz-target-comprehend20171127-put-resource-policy'
import { XAmzTargetComprehend20171127StartDocumentClassificationJobRouter } from './x-amz-target-comprehend20171127-start-document-classification-job'
import { XAmzTargetComprehend20171127StartDominantLanguageDetectionJobRouter } from './x-amz-target-comprehend20171127-start-dominant-language-detection-job'
import { XAmzTargetComprehend20171127StartEntitiesDetectionJobRouter } from './x-amz-target-comprehend20171127-start-entities-detection-job'
import { XAmzTargetComprehend20171127StartEventsDetectionJobRouter } from './x-amz-target-comprehend20171127-start-events-detection-job'
import { XAmzTargetComprehend20171127StartFlywheelIterationRouter } from './x-amz-target-comprehend20171127-start-flywheel-iteration'
import { XAmzTargetComprehend20171127StartKeyPhrasesDetectionJobRouter } from './x-amz-target-comprehend20171127-start-key-phrases-detection-job'
import { XAmzTargetComprehend20171127StartPiiEntitiesDetectionJobRouter } from './x-amz-target-comprehend20171127-start-pii-entities-detection-job'
import { XAmzTargetComprehend20171127StartSentimentDetectionJobRouter } from './x-amz-target-comprehend20171127-start-sentiment-detection-job'
import { XAmzTargetComprehend20171127StartTargetedSentimentDetectionJobRouter } from './x-amz-target-comprehend20171127-start-targeted-sentiment-detection-job'
import { XAmzTargetComprehend20171127StartTopicsDetectionJobRouter } from './x-amz-target-comprehend20171127-start-topics-detection-job'
import { XAmzTargetComprehend20171127StopDominantLanguageDetectionJobRouter } from './x-amz-target-comprehend20171127-stop-dominant-language-detection-job'
import { XAmzTargetComprehend20171127StopEntitiesDetectionJobRouter } from './x-amz-target-comprehend20171127-stop-entities-detection-job'
import { XAmzTargetComprehend20171127StopEventsDetectionJobRouter } from './x-amz-target-comprehend20171127-stop-events-detection-job'
import { XAmzTargetComprehend20171127StopKeyPhrasesDetectionJobRouter } from './x-amz-target-comprehend20171127-stop-key-phrases-detection-job'
import { XAmzTargetComprehend20171127StopPiiEntitiesDetectionJobRouter } from './x-amz-target-comprehend20171127-stop-pii-entities-detection-job'
import { XAmzTargetComprehend20171127StopSentimentDetectionJobRouter } from './x-amz-target-comprehend20171127-stop-sentiment-detection-job'
import { XAmzTargetComprehend20171127StopTargetedSentimentDetectionJobRouter } from './x-amz-target-comprehend20171127-stop-targeted-sentiment-detection-job'
import { XAmzTargetComprehend20171127StopTrainingDocumentClassifierRouter } from './x-amz-target-comprehend20171127-stop-training-document-classifier'
import { XAmzTargetComprehend20171127StopTrainingEntityRecognizerRouter } from './x-amz-target-comprehend20171127-stop-training-entity-recognizer'
import { XAmzTargetComprehend20171127TagResourceRouter } from './x-amz-target-comprehend20171127-tag-resource'
import { XAmzTargetComprehend20171127UntagResourceRouter } from './x-amz-target-comprehend20171127-untag-resource'
import { XAmzTargetComprehend20171127UpdateEndpointRouter } from './x-amz-target-comprehend20171127-update-endpoint'
import { XAmzTargetComprehend20171127UpdateFlywheelRouter } from './x-amz-target-comprehend20171127-update-flywheel'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetComprehend20171127BatchDetectDominantLanguage:
    XAmzTargetComprehend20171127BatchDetectDominantLanguageRouter,
  XAmzTargetComprehend20171127BatchDetectEntities:
    XAmzTargetComprehend20171127BatchDetectEntitiesRouter,
  XAmzTargetComprehend20171127BatchDetectKeyPhrases:
    XAmzTargetComprehend20171127BatchDetectKeyPhrasesRouter,
  XAmzTargetComprehend20171127BatchDetectSentiment:
    XAmzTargetComprehend20171127BatchDetectSentimentRouter,
  XAmzTargetComprehend20171127BatchDetectSyntax:
    XAmzTargetComprehend20171127BatchDetectSyntaxRouter,
  XAmzTargetComprehend20171127BatchDetectTargetedSentiment:
    XAmzTargetComprehend20171127BatchDetectTargetedSentimentRouter,
  XAmzTargetComprehend20171127ClassifyDocument: XAmzTargetComprehend20171127ClassifyDocumentRouter,
  XAmzTargetComprehend20171127ContainsPiiEntities:
    XAmzTargetComprehend20171127ContainsPiiEntitiesRouter,
  XAmzTargetComprehend20171127CreateDataset: XAmzTargetComprehend20171127CreateDatasetRouter,
  XAmzTargetComprehend20171127CreateDocumentClassifier:
    XAmzTargetComprehend20171127CreateDocumentClassifierRouter,
  XAmzTargetComprehend20171127CreateEndpoint: XAmzTargetComprehend20171127CreateEndpointRouter,
  XAmzTargetComprehend20171127CreateEntityRecognizer:
    XAmzTargetComprehend20171127CreateEntityRecognizerRouter,
  XAmzTargetComprehend20171127CreateFlywheel: XAmzTargetComprehend20171127CreateFlywheelRouter,
  XAmzTargetComprehend20171127DeleteDocumentClassifier:
    XAmzTargetComprehend20171127DeleteDocumentClassifierRouter,
  XAmzTargetComprehend20171127DeleteEndpoint: XAmzTargetComprehend20171127DeleteEndpointRouter,
  XAmzTargetComprehend20171127DeleteEntityRecognizer:
    XAmzTargetComprehend20171127DeleteEntityRecognizerRouter,
  XAmzTargetComprehend20171127DeleteFlywheel: XAmzTargetComprehend20171127DeleteFlywheelRouter,
  XAmzTargetComprehend20171127DeleteResourcePolicy:
    XAmzTargetComprehend20171127DeleteResourcePolicyRouter,
  XAmzTargetComprehend20171127DescribeDataset: XAmzTargetComprehend20171127DescribeDatasetRouter,
  XAmzTargetComprehend20171127DescribeDocumentClassificationJob:
    XAmzTargetComprehend20171127DescribeDocumentClassificationJobRouter,
  XAmzTargetComprehend20171127DescribeDocumentClassifier:
    XAmzTargetComprehend20171127DescribeDocumentClassifierRouter,
  XAmzTargetComprehend20171127DescribeDominantLanguageDetectionJob:
    XAmzTargetComprehend20171127DescribeDominantLanguageDetectionJobRouter,
  XAmzTargetComprehend20171127DescribeEndpoint: XAmzTargetComprehend20171127DescribeEndpointRouter,
  XAmzTargetComprehend20171127DescribeEntitiesDetectionJob:
    XAmzTargetComprehend20171127DescribeEntitiesDetectionJobRouter,
  XAmzTargetComprehend20171127DescribeEntityRecognizer:
    XAmzTargetComprehend20171127DescribeEntityRecognizerRouter,
  XAmzTargetComprehend20171127DescribeEventsDetectionJob:
    XAmzTargetComprehend20171127DescribeEventsDetectionJobRouter,
  XAmzTargetComprehend20171127DescribeFlywheel: XAmzTargetComprehend20171127DescribeFlywheelRouter,
  XAmzTargetComprehend20171127DescribeFlywheelIteration:
    XAmzTargetComprehend20171127DescribeFlywheelIterationRouter,
  XAmzTargetComprehend20171127DescribeKeyPhrasesDetectionJob:
    XAmzTargetComprehend20171127DescribeKeyPhrasesDetectionJobRouter,
  XAmzTargetComprehend20171127DescribePiiEntitiesDetectionJob:
    XAmzTargetComprehend20171127DescribePiiEntitiesDetectionJobRouter,
  XAmzTargetComprehend20171127DescribeResourcePolicy:
    XAmzTargetComprehend20171127DescribeResourcePolicyRouter,
  XAmzTargetComprehend20171127DescribeSentimentDetectionJob:
    XAmzTargetComprehend20171127DescribeSentimentDetectionJobRouter,
  XAmzTargetComprehend20171127DescribeTargetedSentimentDetectionJob:
    XAmzTargetComprehend20171127DescribeTargetedSentimentDetectionJobRouter,
  XAmzTargetComprehend20171127DescribeTopicsDetectionJob:
    XAmzTargetComprehend20171127DescribeTopicsDetectionJobRouter,
  XAmzTargetComprehend20171127DetectDominantLanguage:
    XAmzTargetComprehend20171127DetectDominantLanguageRouter,
  XAmzTargetComprehend20171127DetectEntities: XAmzTargetComprehend20171127DetectEntitiesRouter,
  XAmzTargetComprehend20171127DetectKeyPhrases: XAmzTargetComprehend20171127DetectKeyPhrasesRouter,
  XAmzTargetComprehend20171127DetectPiiEntities:
    XAmzTargetComprehend20171127DetectPiiEntitiesRouter,
  XAmzTargetComprehend20171127DetectSentiment: XAmzTargetComprehend20171127DetectSentimentRouter,
  XAmzTargetComprehend20171127DetectSyntax: XAmzTargetComprehend20171127DetectSyntaxRouter,
  XAmzTargetComprehend20171127DetectTargetedSentiment:
    XAmzTargetComprehend20171127DetectTargetedSentimentRouter,
  XAmzTargetComprehend20171127ImportModel: XAmzTargetComprehend20171127ImportModelRouter,
  XAmzTargetComprehend20171127ListDatasets: XAmzTargetComprehend20171127ListDatasetsRouter,
  XAmzTargetComprehend20171127ListDocumentClassificationJobs:
    XAmzTargetComprehend20171127ListDocumentClassificationJobsRouter,
  XAmzTargetComprehend20171127ListDocumentClassifierSummaries:
    XAmzTargetComprehend20171127ListDocumentClassifierSummariesRouter,
  XAmzTargetComprehend20171127ListDocumentClassifiers:
    XAmzTargetComprehend20171127ListDocumentClassifiersRouter,
  XAmzTargetComprehend20171127ListDominantLanguageDetectionJobs:
    XAmzTargetComprehend20171127ListDominantLanguageDetectionJobsRouter,
  XAmzTargetComprehend20171127ListEndpoints: XAmzTargetComprehend20171127ListEndpointsRouter,
  XAmzTargetComprehend20171127ListEntitiesDetectionJobs:
    XAmzTargetComprehend20171127ListEntitiesDetectionJobsRouter,
  XAmzTargetComprehend20171127ListEntityRecognizerSummaries:
    XAmzTargetComprehend20171127ListEntityRecognizerSummariesRouter,
  XAmzTargetComprehend20171127ListEntityRecognizers:
    XAmzTargetComprehend20171127ListEntityRecognizersRouter,
  XAmzTargetComprehend20171127ListEventsDetectionJobs:
    XAmzTargetComprehend20171127ListEventsDetectionJobsRouter,
  XAmzTargetComprehend20171127ListFlywheelIterationHistory:
    XAmzTargetComprehend20171127ListFlywheelIterationHistoryRouter,
  XAmzTargetComprehend20171127ListFlywheels: XAmzTargetComprehend20171127ListFlywheelsRouter,
  XAmzTargetComprehend20171127ListKeyPhrasesDetectionJobs:
    XAmzTargetComprehend20171127ListKeyPhrasesDetectionJobsRouter,
  XAmzTargetComprehend20171127ListPiiEntitiesDetectionJobs:
    XAmzTargetComprehend20171127ListPiiEntitiesDetectionJobsRouter,
  XAmzTargetComprehend20171127ListSentimentDetectionJobs:
    XAmzTargetComprehend20171127ListSentimentDetectionJobsRouter,
  XAmzTargetComprehend20171127ListTagsForResource:
    XAmzTargetComprehend20171127ListTagsForResourceRouter,
  XAmzTargetComprehend20171127ListTargetedSentimentDetectionJobs:
    XAmzTargetComprehend20171127ListTargetedSentimentDetectionJobsRouter,
  XAmzTargetComprehend20171127ListTopicsDetectionJobs:
    XAmzTargetComprehend20171127ListTopicsDetectionJobsRouter,
  XAmzTargetComprehend20171127PutResourcePolicy:
    XAmzTargetComprehend20171127PutResourcePolicyRouter,
  XAmzTargetComprehend20171127StartDocumentClassificationJob:
    XAmzTargetComprehend20171127StartDocumentClassificationJobRouter,
  XAmzTargetComprehend20171127StartDominantLanguageDetectionJob:
    XAmzTargetComprehend20171127StartDominantLanguageDetectionJobRouter,
  XAmzTargetComprehend20171127StartEntitiesDetectionJob:
    XAmzTargetComprehend20171127StartEntitiesDetectionJobRouter,
  XAmzTargetComprehend20171127StartEventsDetectionJob:
    XAmzTargetComprehend20171127StartEventsDetectionJobRouter,
  XAmzTargetComprehend20171127StartFlywheelIteration:
    XAmzTargetComprehend20171127StartFlywheelIterationRouter,
  XAmzTargetComprehend20171127StartKeyPhrasesDetectionJob:
    XAmzTargetComprehend20171127StartKeyPhrasesDetectionJobRouter,
  XAmzTargetComprehend20171127StartPiiEntitiesDetectionJob:
    XAmzTargetComprehend20171127StartPiiEntitiesDetectionJobRouter,
  XAmzTargetComprehend20171127StartSentimentDetectionJob:
    XAmzTargetComprehend20171127StartSentimentDetectionJobRouter,
  XAmzTargetComprehend20171127StartTargetedSentimentDetectionJob:
    XAmzTargetComprehend20171127StartTargetedSentimentDetectionJobRouter,
  XAmzTargetComprehend20171127StartTopicsDetectionJob:
    XAmzTargetComprehend20171127StartTopicsDetectionJobRouter,
  XAmzTargetComprehend20171127StopDominantLanguageDetectionJob:
    XAmzTargetComprehend20171127StopDominantLanguageDetectionJobRouter,
  XAmzTargetComprehend20171127StopEntitiesDetectionJob:
    XAmzTargetComprehend20171127StopEntitiesDetectionJobRouter,
  XAmzTargetComprehend20171127StopEventsDetectionJob:
    XAmzTargetComprehend20171127StopEventsDetectionJobRouter,
  XAmzTargetComprehend20171127StopKeyPhrasesDetectionJob:
    XAmzTargetComprehend20171127StopKeyPhrasesDetectionJobRouter,
  XAmzTargetComprehend20171127StopPiiEntitiesDetectionJob:
    XAmzTargetComprehend20171127StopPiiEntitiesDetectionJobRouter,
  XAmzTargetComprehend20171127StopSentimentDetectionJob:
    XAmzTargetComprehend20171127StopSentimentDetectionJobRouter,
  XAmzTargetComprehend20171127StopTargetedSentimentDetectionJob:
    XAmzTargetComprehend20171127StopTargetedSentimentDetectionJobRouter,
  XAmzTargetComprehend20171127StopTrainingDocumentClassifier:
    XAmzTargetComprehend20171127StopTrainingDocumentClassifierRouter,
  XAmzTargetComprehend20171127StopTrainingEntityRecognizer:
    XAmzTargetComprehend20171127StopTrainingEntityRecognizerRouter,
  XAmzTargetComprehend20171127TagResource: XAmzTargetComprehend20171127TagResourceRouter,
  XAmzTargetComprehend20171127UntagResource: XAmzTargetComprehend20171127UntagResourceRouter,
  XAmzTargetComprehend20171127UpdateEndpoint: XAmzTargetComprehend20171127UpdateEndpointRouter,
  XAmzTargetComprehend20171127UpdateFlywheel: XAmzTargetComprehend20171127UpdateFlywheelRouter,
})
