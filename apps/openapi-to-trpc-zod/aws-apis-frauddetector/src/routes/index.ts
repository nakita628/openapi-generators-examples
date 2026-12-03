import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSHawksNestServiceFacadeBatchCreateVariableRouter } from './x-amz-target-aws-hawks-nest-service-facade-batch-create-variable'
import { XAmzTargetAWSHawksNestServiceFacadeBatchGetVariableRouter } from './x-amz-target-aws-hawks-nest-service-facade-batch-get-variable'
import { XAmzTargetAWSHawksNestServiceFacadeCancelBatchImportJobRouter } from './x-amz-target-aws-hawks-nest-service-facade-cancel-batch-import-job'
import { XAmzTargetAWSHawksNestServiceFacadeCancelBatchPredictionJobRouter } from './x-amz-target-aws-hawks-nest-service-facade-cancel-batch-prediction-job'
import { XAmzTargetAWSHawksNestServiceFacadeCreateBatchImportJobRouter } from './x-amz-target-aws-hawks-nest-service-facade-create-batch-import-job'
import { XAmzTargetAWSHawksNestServiceFacadeCreateBatchPredictionJobRouter } from './x-amz-target-aws-hawks-nest-service-facade-create-batch-prediction-job'
import { XAmzTargetAWSHawksNestServiceFacadeCreateDetectorVersionRouter } from './x-amz-target-aws-hawks-nest-service-facade-create-detector-version'
import { XAmzTargetAWSHawksNestServiceFacadeCreateListRouter } from './x-amz-target-aws-hawks-nest-service-facade-create-list'
import { XAmzTargetAWSHawksNestServiceFacadeCreateModelRouter } from './x-amz-target-aws-hawks-nest-service-facade-create-model'
import { XAmzTargetAWSHawksNestServiceFacadeCreateModelVersionRouter } from './x-amz-target-aws-hawks-nest-service-facade-create-model-version'
import { XAmzTargetAWSHawksNestServiceFacadeCreateRuleRouter } from './x-amz-target-aws-hawks-nest-service-facade-create-rule'
import { XAmzTargetAWSHawksNestServiceFacadeCreateVariableRouter } from './x-amz-target-aws-hawks-nest-service-facade-create-variable'
import { XAmzTargetAWSHawksNestServiceFacadeDeleteBatchImportJobRouter } from './x-amz-target-aws-hawks-nest-service-facade-delete-batch-import-job'
import { XAmzTargetAWSHawksNestServiceFacadeDeleteBatchPredictionJobRouter } from './x-amz-target-aws-hawks-nest-service-facade-delete-batch-prediction-job'
import { XAmzTargetAWSHawksNestServiceFacadeDeleteDetectorRouter } from './x-amz-target-aws-hawks-nest-service-facade-delete-detector'
import { XAmzTargetAWSHawksNestServiceFacadeDeleteDetectorVersionRouter } from './x-amz-target-aws-hawks-nest-service-facade-delete-detector-version'
import { XAmzTargetAWSHawksNestServiceFacadeDeleteEntityTypeRouter } from './x-amz-target-aws-hawks-nest-service-facade-delete-entity-type'
import { XAmzTargetAWSHawksNestServiceFacadeDeleteEventRouter } from './x-amz-target-aws-hawks-nest-service-facade-delete-event'
import { XAmzTargetAWSHawksNestServiceFacadeDeleteEventTypeRouter } from './x-amz-target-aws-hawks-nest-service-facade-delete-event-type'
import { XAmzTargetAWSHawksNestServiceFacadeDeleteEventsByEventTypeRouter } from './x-amz-target-aws-hawks-nest-service-facade-delete-events-by-event-type'
import { XAmzTargetAWSHawksNestServiceFacadeDeleteExternalModelRouter } from './x-amz-target-aws-hawks-nest-service-facade-delete-external-model'
import { XAmzTargetAWSHawksNestServiceFacadeDeleteLabelRouter } from './x-amz-target-aws-hawks-nest-service-facade-delete-label'
import { XAmzTargetAWSHawksNestServiceFacadeDeleteListRouter } from './x-amz-target-aws-hawks-nest-service-facade-delete-list'
import { XAmzTargetAWSHawksNestServiceFacadeDeleteModelRouter } from './x-amz-target-aws-hawks-nest-service-facade-delete-model'
import { XAmzTargetAWSHawksNestServiceFacadeDeleteModelVersionRouter } from './x-amz-target-aws-hawks-nest-service-facade-delete-model-version'
import { XAmzTargetAWSHawksNestServiceFacadeDeleteOutcomeRouter } from './x-amz-target-aws-hawks-nest-service-facade-delete-outcome'
import { XAmzTargetAWSHawksNestServiceFacadeDeleteRuleRouter } from './x-amz-target-aws-hawks-nest-service-facade-delete-rule'
import { XAmzTargetAWSHawksNestServiceFacadeDeleteVariableRouter } from './x-amz-target-aws-hawks-nest-service-facade-delete-variable'
import { XAmzTargetAWSHawksNestServiceFacadeDescribeDetectorRouter } from './x-amz-target-aws-hawks-nest-service-facade-describe-detector'
import { XAmzTargetAWSHawksNestServiceFacadeDescribeModelVersionsRouter } from './x-amz-target-aws-hawks-nest-service-facade-describe-model-versions'
import { XAmzTargetAWSHawksNestServiceFacadeGetBatchImportJobsRouter } from './x-amz-target-aws-hawks-nest-service-facade-get-batch-import-jobs'
import { XAmzTargetAWSHawksNestServiceFacadeGetBatchPredictionJobsRouter } from './x-amz-target-aws-hawks-nest-service-facade-get-batch-prediction-jobs'
import { XAmzTargetAWSHawksNestServiceFacadeGetDeleteEventsByEventTypeStatusRouter } from './x-amz-target-aws-hawks-nest-service-facade-get-delete-events-by-event-type-status'
import { XAmzTargetAWSHawksNestServiceFacadeGetDetectorVersionRouter } from './x-amz-target-aws-hawks-nest-service-facade-get-detector-version'
import { XAmzTargetAWSHawksNestServiceFacadeGetDetectorsRouter } from './x-amz-target-aws-hawks-nest-service-facade-get-detectors'
import { XAmzTargetAWSHawksNestServiceFacadeGetEntityTypesRouter } from './x-amz-target-aws-hawks-nest-service-facade-get-entity-types'
import { XAmzTargetAWSHawksNestServiceFacadeGetEventRouter } from './x-amz-target-aws-hawks-nest-service-facade-get-event'
import { XAmzTargetAWSHawksNestServiceFacadeGetEventPredictionRouter } from './x-amz-target-aws-hawks-nest-service-facade-get-event-prediction'
import { XAmzTargetAWSHawksNestServiceFacadeGetEventPredictionMetadataRouter } from './x-amz-target-aws-hawks-nest-service-facade-get-event-prediction-metadata'
import { XAmzTargetAWSHawksNestServiceFacadeGetEventTypesRouter } from './x-amz-target-aws-hawks-nest-service-facade-get-event-types'
import { XAmzTargetAWSHawksNestServiceFacadeGetExternalModelsRouter } from './x-amz-target-aws-hawks-nest-service-facade-get-external-models'
import { XAmzTargetAWSHawksNestServiceFacadeGetKMSEncryptionKeyRouter } from './x-amz-target-aws-hawks-nest-service-facade-get-kms-encryption-key'
import { XAmzTargetAWSHawksNestServiceFacadeGetLabelsRouter } from './x-amz-target-aws-hawks-nest-service-facade-get-labels'
import { XAmzTargetAWSHawksNestServiceFacadeGetListElementsRouter } from './x-amz-target-aws-hawks-nest-service-facade-get-list-elements'
import { XAmzTargetAWSHawksNestServiceFacadeGetListsMetadataRouter } from './x-amz-target-aws-hawks-nest-service-facade-get-lists-metadata'
import { XAmzTargetAWSHawksNestServiceFacadeGetModelVersionRouter } from './x-amz-target-aws-hawks-nest-service-facade-get-model-version'
import { XAmzTargetAWSHawksNestServiceFacadeGetModelsRouter } from './x-amz-target-aws-hawks-nest-service-facade-get-models'
import { XAmzTargetAWSHawksNestServiceFacadeGetOutcomesRouter } from './x-amz-target-aws-hawks-nest-service-facade-get-outcomes'
import { XAmzTargetAWSHawksNestServiceFacadeGetRulesRouter } from './x-amz-target-aws-hawks-nest-service-facade-get-rules'
import { XAmzTargetAWSHawksNestServiceFacadeGetVariablesRouter } from './x-amz-target-aws-hawks-nest-service-facade-get-variables'
import { XAmzTargetAWSHawksNestServiceFacadeListEventPredictionsRouter } from './x-amz-target-aws-hawks-nest-service-facade-list-event-predictions'
import { XAmzTargetAWSHawksNestServiceFacadeListTagsForResourceRouter } from './x-amz-target-aws-hawks-nest-service-facade-list-tags-for-resource'
import { XAmzTargetAWSHawksNestServiceFacadePutDetectorRouter } from './x-amz-target-aws-hawks-nest-service-facade-put-detector'
import { XAmzTargetAWSHawksNestServiceFacadePutEntityTypeRouter } from './x-amz-target-aws-hawks-nest-service-facade-put-entity-type'
import { XAmzTargetAWSHawksNestServiceFacadePutEventTypeRouter } from './x-amz-target-aws-hawks-nest-service-facade-put-event-type'
import { XAmzTargetAWSHawksNestServiceFacadePutExternalModelRouter } from './x-amz-target-aws-hawks-nest-service-facade-put-external-model'
import { XAmzTargetAWSHawksNestServiceFacadePutKMSEncryptionKeyRouter } from './x-amz-target-aws-hawks-nest-service-facade-put-kms-encryption-key'
import { XAmzTargetAWSHawksNestServiceFacadePutLabelRouter } from './x-amz-target-aws-hawks-nest-service-facade-put-label'
import { XAmzTargetAWSHawksNestServiceFacadePutOutcomeRouter } from './x-amz-target-aws-hawks-nest-service-facade-put-outcome'
import { XAmzTargetAWSHawksNestServiceFacadeSendEventRouter } from './x-amz-target-aws-hawks-nest-service-facade-send-event'
import { XAmzTargetAWSHawksNestServiceFacadeTagResourceRouter } from './x-amz-target-aws-hawks-nest-service-facade-tag-resource'
import { XAmzTargetAWSHawksNestServiceFacadeUntagResourceRouter } from './x-amz-target-aws-hawks-nest-service-facade-untag-resource'
import { XAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionRouter } from './x-amz-target-aws-hawks-nest-service-facade-update-detector-version'
import { XAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionMetadataRouter } from './x-amz-target-aws-hawks-nest-service-facade-update-detector-version-metadata'
import { XAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionStatusRouter } from './x-amz-target-aws-hawks-nest-service-facade-update-detector-version-status'
import { XAmzTargetAWSHawksNestServiceFacadeUpdateEventLabelRouter } from './x-amz-target-aws-hawks-nest-service-facade-update-event-label'
import { XAmzTargetAWSHawksNestServiceFacadeUpdateListRouter } from './x-amz-target-aws-hawks-nest-service-facade-update-list'
import { XAmzTargetAWSHawksNestServiceFacadeUpdateModelRouter } from './x-amz-target-aws-hawks-nest-service-facade-update-model'
import { XAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionRouter } from './x-amz-target-aws-hawks-nest-service-facade-update-model-version'
import { XAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionStatusRouter } from './x-amz-target-aws-hawks-nest-service-facade-update-model-version-status'
import { XAmzTargetAWSHawksNestServiceFacadeUpdateRuleMetadataRouter } from './x-amz-target-aws-hawks-nest-service-facade-update-rule-metadata'
import { XAmzTargetAWSHawksNestServiceFacadeUpdateRuleVersionRouter } from './x-amz-target-aws-hawks-nest-service-facade-update-rule-version'
import { XAmzTargetAWSHawksNestServiceFacadeUpdateVariableRouter } from './x-amz-target-aws-hawks-nest-service-facade-update-variable'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSHawksNestServiceFacadeBatchCreateVariable:
    XAmzTargetAWSHawksNestServiceFacadeBatchCreateVariableRouter,
  XAmzTargetAWSHawksNestServiceFacadeBatchGetVariable:
    XAmzTargetAWSHawksNestServiceFacadeBatchGetVariableRouter,
  XAmzTargetAWSHawksNestServiceFacadeCancelBatchImportJob:
    XAmzTargetAWSHawksNestServiceFacadeCancelBatchImportJobRouter,
  XAmzTargetAWSHawksNestServiceFacadeCancelBatchPredictionJob:
    XAmzTargetAWSHawksNestServiceFacadeCancelBatchPredictionJobRouter,
  XAmzTargetAWSHawksNestServiceFacadeCreateBatchImportJob:
    XAmzTargetAWSHawksNestServiceFacadeCreateBatchImportJobRouter,
  XAmzTargetAWSHawksNestServiceFacadeCreateBatchPredictionJob:
    XAmzTargetAWSHawksNestServiceFacadeCreateBatchPredictionJobRouter,
  XAmzTargetAWSHawksNestServiceFacadeCreateDetectorVersion:
    XAmzTargetAWSHawksNestServiceFacadeCreateDetectorVersionRouter,
  XAmzTargetAWSHawksNestServiceFacadeCreateList:
    XAmzTargetAWSHawksNestServiceFacadeCreateListRouter,
  XAmzTargetAWSHawksNestServiceFacadeCreateModel:
    XAmzTargetAWSHawksNestServiceFacadeCreateModelRouter,
  XAmzTargetAWSHawksNestServiceFacadeCreateModelVersion:
    XAmzTargetAWSHawksNestServiceFacadeCreateModelVersionRouter,
  XAmzTargetAWSHawksNestServiceFacadeCreateRule:
    XAmzTargetAWSHawksNestServiceFacadeCreateRuleRouter,
  XAmzTargetAWSHawksNestServiceFacadeCreateVariable:
    XAmzTargetAWSHawksNestServiceFacadeCreateVariableRouter,
  XAmzTargetAWSHawksNestServiceFacadeDeleteBatchImportJob:
    XAmzTargetAWSHawksNestServiceFacadeDeleteBatchImportJobRouter,
  XAmzTargetAWSHawksNestServiceFacadeDeleteBatchPredictionJob:
    XAmzTargetAWSHawksNestServiceFacadeDeleteBatchPredictionJobRouter,
  XAmzTargetAWSHawksNestServiceFacadeDeleteDetector:
    XAmzTargetAWSHawksNestServiceFacadeDeleteDetectorRouter,
  XAmzTargetAWSHawksNestServiceFacadeDeleteDetectorVersion:
    XAmzTargetAWSHawksNestServiceFacadeDeleteDetectorVersionRouter,
  XAmzTargetAWSHawksNestServiceFacadeDeleteEntityType:
    XAmzTargetAWSHawksNestServiceFacadeDeleteEntityTypeRouter,
  XAmzTargetAWSHawksNestServiceFacadeDeleteEvent:
    XAmzTargetAWSHawksNestServiceFacadeDeleteEventRouter,
  XAmzTargetAWSHawksNestServiceFacadeDeleteEventType:
    XAmzTargetAWSHawksNestServiceFacadeDeleteEventTypeRouter,
  XAmzTargetAWSHawksNestServiceFacadeDeleteEventsByEventType:
    XAmzTargetAWSHawksNestServiceFacadeDeleteEventsByEventTypeRouter,
  XAmzTargetAWSHawksNestServiceFacadeDeleteExternalModel:
    XAmzTargetAWSHawksNestServiceFacadeDeleteExternalModelRouter,
  XAmzTargetAWSHawksNestServiceFacadeDeleteLabel:
    XAmzTargetAWSHawksNestServiceFacadeDeleteLabelRouter,
  XAmzTargetAWSHawksNestServiceFacadeDeleteList:
    XAmzTargetAWSHawksNestServiceFacadeDeleteListRouter,
  XAmzTargetAWSHawksNestServiceFacadeDeleteModel:
    XAmzTargetAWSHawksNestServiceFacadeDeleteModelRouter,
  XAmzTargetAWSHawksNestServiceFacadeDeleteModelVersion:
    XAmzTargetAWSHawksNestServiceFacadeDeleteModelVersionRouter,
  XAmzTargetAWSHawksNestServiceFacadeDeleteOutcome:
    XAmzTargetAWSHawksNestServiceFacadeDeleteOutcomeRouter,
  XAmzTargetAWSHawksNestServiceFacadeDeleteRule:
    XAmzTargetAWSHawksNestServiceFacadeDeleteRuleRouter,
  XAmzTargetAWSHawksNestServiceFacadeDeleteVariable:
    XAmzTargetAWSHawksNestServiceFacadeDeleteVariableRouter,
  XAmzTargetAWSHawksNestServiceFacadeDescribeDetector:
    XAmzTargetAWSHawksNestServiceFacadeDescribeDetectorRouter,
  XAmzTargetAWSHawksNestServiceFacadeDescribeModelVersions:
    XAmzTargetAWSHawksNestServiceFacadeDescribeModelVersionsRouter,
  XAmzTargetAWSHawksNestServiceFacadeGetBatchImportJobs:
    XAmzTargetAWSHawksNestServiceFacadeGetBatchImportJobsRouter,
  XAmzTargetAWSHawksNestServiceFacadeGetBatchPredictionJobs:
    XAmzTargetAWSHawksNestServiceFacadeGetBatchPredictionJobsRouter,
  XAmzTargetAWSHawksNestServiceFacadeGetDeleteEventsByEventTypeStatus:
    XAmzTargetAWSHawksNestServiceFacadeGetDeleteEventsByEventTypeStatusRouter,
  XAmzTargetAWSHawksNestServiceFacadeGetDetectorVersion:
    XAmzTargetAWSHawksNestServiceFacadeGetDetectorVersionRouter,
  XAmzTargetAWSHawksNestServiceFacadeGetDetectors:
    XAmzTargetAWSHawksNestServiceFacadeGetDetectorsRouter,
  XAmzTargetAWSHawksNestServiceFacadeGetEntityTypes:
    XAmzTargetAWSHawksNestServiceFacadeGetEntityTypesRouter,
  XAmzTargetAWSHawksNestServiceFacadeGetEvent: XAmzTargetAWSHawksNestServiceFacadeGetEventRouter,
  XAmzTargetAWSHawksNestServiceFacadeGetEventPrediction:
    XAmzTargetAWSHawksNestServiceFacadeGetEventPredictionRouter,
  XAmzTargetAWSHawksNestServiceFacadeGetEventPredictionMetadata:
    XAmzTargetAWSHawksNestServiceFacadeGetEventPredictionMetadataRouter,
  XAmzTargetAWSHawksNestServiceFacadeGetEventTypes:
    XAmzTargetAWSHawksNestServiceFacadeGetEventTypesRouter,
  XAmzTargetAWSHawksNestServiceFacadeGetExternalModels:
    XAmzTargetAWSHawksNestServiceFacadeGetExternalModelsRouter,
  XAmzTargetAWSHawksNestServiceFacadeGetKMSEncryptionKey:
    XAmzTargetAWSHawksNestServiceFacadeGetKMSEncryptionKeyRouter,
  XAmzTargetAWSHawksNestServiceFacadeGetLabels: XAmzTargetAWSHawksNestServiceFacadeGetLabelsRouter,
  XAmzTargetAWSHawksNestServiceFacadeGetListElements:
    XAmzTargetAWSHawksNestServiceFacadeGetListElementsRouter,
  XAmzTargetAWSHawksNestServiceFacadeGetListsMetadata:
    XAmzTargetAWSHawksNestServiceFacadeGetListsMetadataRouter,
  XAmzTargetAWSHawksNestServiceFacadeGetModelVersion:
    XAmzTargetAWSHawksNestServiceFacadeGetModelVersionRouter,
  XAmzTargetAWSHawksNestServiceFacadeGetModels: XAmzTargetAWSHawksNestServiceFacadeGetModelsRouter,
  XAmzTargetAWSHawksNestServiceFacadeGetOutcomes:
    XAmzTargetAWSHawksNestServiceFacadeGetOutcomesRouter,
  XAmzTargetAWSHawksNestServiceFacadeGetRules: XAmzTargetAWSHawksNestServiceFacadeGetRulesRouter,
  XAmzTargetAWSHawksNestServiceFacadeGetVariables:
    XAmzTargetAWSHawksNestServiceFacadeGetVariablesRouter,
  XAmzTargetAWSHawksNestServiceFacadeListEventPredictions:
    XAmzTargetAWSHawksNestServiceFacadeListEventPredictionsRouter,
  XAmzTargetAWSHawksNestServiceFacadeListTagsForResource:
    XAmzTargetAWSHawksNestServiceFacadeListTagsForResourceRouter,
  XAmzTargetAWSHawksNestServiceFacadePutDetector:
    XAmzTargetAWSHawksNestServiceFacadePutDetectorRouter,
  XAmzTargetAWSHawksNestServiceFacadePutEntityType:
    XAmzTargetAWSHawksNestServiceFacadePutEntityTypeRouter,
  XAmzTargetAWSHawksNestServiceFacadePutEventType:
    XAmzTargetAWSHawksNestServiceFacadePutEventTypeRouter,
  XAmzTargetAWSHawksNestServiceFacadePutExternalModel:
    XAmzTargetAWSHawksNestServiceFacadePutExternalModelRouter,
  XAmzTargetAWSHawksNestServiceFacadePutKMSEncryptionKey:
    XAmzTargetAWSHawksNestServiceFacadePutKMSEncryptionKeyRouter,
  XAmzTargetAWSHawksNestServiceFacadePutLabel: XAmzTargetAWSHawksNestServiceFacadePutLabelRouter,
  XAmzTargetAWSHawksNestServiceFacadePutOutcome:
    XAmzTargetAWSHawksNestServiceFacadePutOutcomeRouter,
  XAmzTargetAWSHawksNestServiceFacadeSendEvent: XAmzTargetAWSHawksNestServiceFacadeSendEventRouter,
  XAmzTargetAWSHawksNestServiceFacadeTagResource:
    XAmzTargetAWSHawksNestServiceFacadeTagResourceRouter,
  XAmzTargetAWSHawksNestServiceFacadeUntagResource:
    XAmzTargetAWSHawksNestServiceFacadeUntagResourceRouter,
  XAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersion:
    XAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionRouter,
  XAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionMetadata:
    XAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionMetadataRouter,
  XAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionStatus:
    XAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionStatusRouter,
  XAmzTargetAWSHawksNestServiceFacadeUpdateEventLabel:
    XAmzTargetAWSHawksNestServiceFacadeUpdateEventLabelRouter,
  XAmzTargetAWSHawksNestServiceFacadeUpdateList:
    XAmzTargetAWSHawksNestServiceFacadeUpdateListRouter,
  XAmzTargetAWSHawksNestServiceFacadeUpdateModel:
    XAmzTargetAWSHawksNestServiceFacadeUpdateModelRouter,
  XAmzTargetAWSHawksNestServiceFacadeUpdateModelVersion:
    XAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionRouter,
  XAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionStatus:
    XAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionStatusRouter,
  XAmzTargetAWSHawksNestServiceFacadeUpdateRuleMetadata:
    XAmzTargetAWSHawksNestServiceFacadeUpdateRuleMetadataRouter,
  XAmzTargetAWSHawksNestServiceFacadeUpdateRuleVersion:
    XAmzTargetAWSHawksNestServiceFacadeUpdateRuleVersionRouter,
  XAmzTargetAWSHawksNestServiceFacadeUpdateVariable:
    XAmzTargetAWSHawksNestServiceFacadeUpdateVariableRouter,
})
