import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  BatchCreateVariableRequestSchema,
  BatchCreateVariableResultSchema,
  BatchGetVariableRequestSchema,
  BatchGetVariableResultSchema,
  CancelBatchImportJobRequestSchema,
  CancelBatchImportJobResultSchema,
  CancelBatchPredictionJobRequestSchema,
  CancelBatchPredictionJobResultSchema,
  CreateBatchImportJobRequestSchema,
  CreateBatchImportJobResultSchema,
  CreateBatchPredictionJobRequestSchema,
  CreateBatchPredictionJobResultSchema,
  CreateDetectorVersionRequestSchema,
  CreateDetectorVersionResultSchema,
  CreateListRequestSchema,
  CreateListResultSchema,
  CreateModelRequestSchema,
  CreateModelResultSchema,
  CreateModelVersionRequestSchema,
  CreateModelVersionResultSchema,
  CreateRuleRequestSchema,
  CreateRuleResultSchema,
  CreateVariableRequestSchema,
  CreateVariableResultSchema,
  DeleteBatchImportJobRequestSchema,
  DeleteBatchImportJobResultSchema,
  DeleteBatchPredictionJobRequestSchema,
  DeleteBatchPredictionJobResultSchema,
  DeleteDetectorRequestSchema,
  DeleteDetectorResultSchema,
  DeleteDetectorVersionRequestSchema,
  DeleteDetectorVersionResultSchema,
  DeleteEntityTypeRequestSchema,
  DeleteEntityTypeResultSchema,
  DeleteEventRequestSchema,
  DeleteEventResultSchema,
  DeleteEventTypeRequestSchema,
  DeleteEventTypeResultSchema,
  DeleteEventsByEventTypeRequestSchema,
  DeleteEventsByEventTypeResultSchema,
  DeleteExternalModelRequestSchema,
  DeleteExternalModelResultSchema,
  DeleteLabelRequestSchema,
  DeleteLabelResultSchema,
  DeleteListRequestSchema,
  DeleteListResultSchema,
  DeleteModelRequestSchema,
  DeleteModelResultSchema,
  DeleteModelVersionRequestSchema,
  DeleteModelVersionResultSchema,
  DeleteOutcomeRequestSchema,
  DeleteOutcomeResultSchema,
  DeleteRuleRequestSchema,
  DeleteRuleResultSchema,
  DeleteVariableRequestSchema,
  DeleteVariableResultSchema,
  DescribeDetectorRequestSchema,
  DescribeDetectorResultSchema,
  DescribeModelVersionsResultSchema,
  FilterConditionSchema,
  FloatVersionStringSchema,
  FraudDetectorArnSchema,
  GetBatchImportJobsResultSchema,
  GetBatchPredictionJobsResultSchema,
  GetDeleteEventsByEventTypeStatusRequestSchema,
  GetDeleteEventsByEventTypeStatusResultSchema,
  GetDetectorVersionRequestSchema,
  GetDetectorVersionResultSchema,
  GetDetectorsResultSchema,
  GetEntityTypesResultSchema,
  GetEventPredictionMetadataRequestSchema,
  GetEventPredictionMetadataResultSchema,
  GetEventPredictionRequestSchema,
  GetEventPredictionResultSchema,
  GetEventRequestSchema,
  GetEventResultSchema,
  GetEventTypesResultSchema,
  GetExternalModelsResultSchema,
  GetKMSEncryptionKeyResultSchema,
  GetLabelsResultSchema,
  GetListElementsResultSchema,
  GetListsMetadataResultSchema,
  GetModelVersionRequestSchema,
  GetModelVersionResultSchema,
  GetModelsResultSchema,
  GetOutcomesResultSchema,
  GetRulesResultSchema,
  GetVariablesResultSchema,
  IdentifierSchema,
  ListEventPredictionsResultSchema,
  ListTagsForResourceResultSchema,
  ModelIdentifierSchema,
  ModelTypeEnumSchema,
  NoDashIdentifierSchema,
  PredictionTimeRangeSchema,
  PutDetectorRequestSchema,
  PutDetectorResultSchema,
  PutEntityTypeRequestSchema,
  PutEntityTypeResultSchema,
  PutEventTypeRequestSchema,
  PutEventTypeResultSchema,
  PutExternalModelRequestSchema,
  PutExternalModelResultSchema,
  PutKMSEncryptionKeyRequestSchema,
  PutKMSEncryptionKeyResultSchema,
  PutLabelRequestSchema,
  PutLabelResultSchema,
  PutOutcomeRequestSchema,
  PutOutcomeResultSchema,
  SendEventRequestSchema,
  SendEventResultSchema,
  StringSchema,
  TagResourceRequestSchema,
  TagResourceResultSchema,
  UntagResourceRequestSchema,
  UntagResourceResultSchema,
  UpdateDetectorVersionMetadataRequestSchema,
  UpdateDetectorVersionMetadataResultSchema,
  UpdateDetectorVersionRequestSchema,
  UpdateDetectorVersionResultSchema,
  UpdateDetectorVersionStatusRequestSchema,
  UpdateDetectorVersionStatusResultSchema,
  UpdateEventLabelRequestSchema,
  UpdateEventLabelResultSchema,
  UpdateListRequestSchema,
  UpdateListResultSchema,
  UpdateModelRequestSchema,
  UpdateModelResultSchema,
  UpdateModelVersionRequestSchema,
  UpdateModelVersionResultSchema,
  UpdateModelVersionStatusRequestSchema,
  UpdateModelVersionStatusResultSchema,
  UpdateRuleMetadataRequestSchema,
  UpdateRuleMetadataResultSchema,
  UpdateRuleVersionRequestSchema,
  UpdateRuleVersionResultSchema,
  UpdateVariableRequestSchema,
  UpdateVariableResultSchema,
  WholeNumberVersionStringSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSHawksNestServiceFacadeBatchCreateVariable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.BatchCreateVariable',
      description: 'Creates a batch of variables.',
      successDescription: 'Success',
    })
    .input(BatchCreateVariableRequestSchema)
    .output(BatchCreateVariableResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeBatchGetVariable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.BatchGetVariable',
      description: 'Gets a batch of variables.',
      successDescription: 'Success',
    })
    .input(BatchGetVariableRequestSchema)
    .output(BatchGetVariableResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeCancelBatchImportJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.CancelBatchImportJob',
      description: ' Cancels an in-progress batch import job.',
      successDescription: 'Success',
    })
    .input(CancelBatchImportJobRequestSchema)
    .output(CancelBatchImportJobResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeCancelBatchPredictionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.CancelBatchPredictionJob',
      description: 'Cancels the specified batch prediction job.',
      successDescription: 'Success',
    })
    .input(CancelBatchPredictionJobRequestSchema)
    .output(CancelBatchPredictionJobResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeCreateBatchImportJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateBatchImportJob',
      description: 'Creates a batch import job. ',
      successDescription: 'Success',
    })
    .input(CreateBatchImportJobRequestSchema)
    .output(CreateBatchImportJobResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeCreateBatchPredictionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateBatchPredictionJob',
      description: 'Creates a batch prediction job.',
      successDescription: 'Success',
    })
    .input(CreateBatchPredictionJobRequestSchema)
    .output(CreateBatchPredictionJobResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeCreateDetectorVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateDetectorVersion',
      description:
        'Creates a detector version. The detector version starts in a <code>DRAFT</code> status.',
      successDescription: 'Success',
    })
    .input(CreateDetectorVersionRequestSchema)
    .output(CreateDetectorVersionResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeCreateList: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateList',
      description:
        '<p> Creates a list. </p> <p>List is a set of input data for a variable in your event dataset. You use the input data in a rule that\'s associated with your detector. For more information, see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/lists.html">Lists</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateListRequestSchema)
    .output(CreateListResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeCreateModel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateModel',
      description: 'Creates a model using the specified model type.',
      successDescription: 'Success',
    })
    .input(CreateModelRequestSchema)
    .output(CreateModelResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeCreateModelVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateModelVersion',
      description: 'Creates a version of the model using the specified model type and model id. ',
      successDescription: 'Success',
    })
    .input(CreateModelVersionRequestSchema)
    .output(CreateModelVersionResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeCreateRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateRule',
      description: 'Creates a rule for use with the specified detector. ',
      successDescription: 'Success',
    })
    .input(CreateRuleRequestSchema)
    .output(CreateRuleResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeCreateVariable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateVariable',
      description: 'Creates a variable.',
      successDescription: 'Success',
    })
    .input(CreateVariableRequestSchema)
    .output(CreateVariableResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeDeleteBatchImportJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteBatchImportJob',
      description:
        'Deletes the specified batch import job ID record. This action does not delete the data that was batch imported. ',
      successDescription: 'Success',
    })
    .input(DeleteBatchImportJobRequestSchema)
    .output(DeleteBatchImportJobResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeDeleteBatchPredictionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteBatchPredictionJob',
      description: 'Deletes a batch prediction job.',
      successDescription: 'Success',
    })
    .input(DeleteBatchPredictionJobRequestSchema)
    .output(DeleteBatchPredictionJobResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeDeleteDetector: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteDetector',
      description:
        '<p>Deletes the detector. Before deleting a detector, you must first delete all detector versions and rule versions associated with the detector.</p> <p>When you delete a detector, Amazon Fraud Detector permanently deletes the detector and the data is no longer stored in Amazon Fraud Detector.</p>',
      successDescription: 'Success',
    })
    .input(DeleteDetectorRequestSchema)
    .output(DeleteDetectorResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeDeleteDetectorVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteDetectorVersion',
      description:
        '<p>Deletes the detector version. You cannot delete detector versions that are in <code>ACTIVE</code> status.</p> <p>When you delete a detector version, Amazon Fraud Detector permanently deletes the detector and the data is no longer stored in Amazon Fraud Detector.</p>',
      successDescription: 'Success',
    })
    .input(DeleteDetectorVersionRequestSchema)
    .output(DeleteDetectorVersionResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeDeleteEntityType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEntityType',
      description:
        '<p>Deletes an entity type.</p> <p>You cannot delete an entity type that is included in an event type.</p> <p>When you delete an entity type, Amazon Fraud Detector permanently deletes that entity type and the data is no longer stored in Amazon Fraud Detector.</p>',
      successDescription: 'Success',
    })
    .input(DeleteEntityTypeRequestSchema)
    .output(DeleteEntityTypeResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeDeleteEvent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEvent',
      description:
        '<p>Deletes the specified event.</p> <p>When you delete an event, Amazon Fraud Detector permanently deletes that event and the event data is no longer stored in Amazon Fraud Detector.</p>',
      successDescription: 'Success',
    })
    .input(DeleteEventRequestSchema)
    .output(DeleteEventResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeDeleteEventType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEventType',
      description:
        '<p>Deletes an event type.</p> <p>You cannot delete an event type that is used in a detector or a model.</p> <p>When you delete an event type, Amazon Fraud Detector permanently deletes that event type and the data is no longer stored in Amazon Fraud Detector.</p>',
      successDescription: 'Success',
    })
    .input(DeleteEventTypeRequestSchema)
    .output(DeleteEventTypeResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeDeleteEventsByEventType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEventsByEventType',
      description: 'Deletes all events of a particular event type.',
      successDescription: 'Success',
    })
    .input(DeleteEventsByEventTypeRequestSchema)
    .output(DeleteEventsByEventTypeResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeDeleteExternalModel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteExternalModel',
      description:
        '<p>Removes a SageMaker model from Amazon Fraud Detector.</p> <p>You can remove an Amazon SageMaker model if it is not associated with a detector version. Removing a SageMaker model disconnects it from Amazon Fraud Detector, but the model remains available in SageMaker.</p>',
      successDescription: 'Success',
    })
    .input(DeleteExternalModelRequestSchema)
    .output(DeleteExternalModelResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeDeleteLabel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteLabel',
      description:
        '<p>Deletes a label.</p> <p>You cannot delete labels that are included in an event type in Amazon Fraud Detector.</p> <p>You cannot delete a label assigned to an event ID. You must first delete the relevant event ID.</p> <p>When you delete a label, Amazon Fraud Detector permanently deletes that label and the data is no longer stored in Amazon Fraud Detector.</p>',
      successDescription: 'Success',
    })
    .input(DeleteLabelRequestSchema)
    .output(DeleteLabelResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeDeleteList: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteList',
      description:
        '<p> Deletes the list, provided it is not used in a rule. </p> <p> When you delete a list, Amazon Fraud Detector permanently deletes that list and the elements in the list.</p>',
      successDescription: 'Success',
    })
    .input(DeleteListRequestSchema)
    .output(DeleteListResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeDeleteModel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteModel',
      description:
        '<p>Deletes a model.</p> <p>You can delete models and model versions in Amazon Fraud Detector, provided that they are not associated with a detector version.</p> <p> When you delete a model, Amazon Fraud Detector permanently deletes that model and the data is no longer stored in Amazon Fraud Detector.</p>',
      successDescription: 'Success',
    })
    .input(DeleteModelRequestSchema)
    .output(DeleteModelResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeDeleteModelVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteModelVersion',
      description:
        '<p>Deletes a model version.</p> <p>You can delete models and model versions in Amazon Fraud Detector, provided that they are not associated with a detector version.</p> <p> When you delete a model version, Amazon Fraud Detector permanently deletes that model version and the data is no longer stored in Amazon Fraud Detector.</p>',
      successDescription: 'Success',
    })
    .input(DeleteModelVersionRequestSchema)
    .output(DeleteModelVersionResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeDeleteOutcome: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteOutcome',
      description:
        '<p>Deletes an outcome.</p> <p>You cannot delete an outcome that is used in a rule version.</p> <p>When you delete an outcome, Amazon Fraud Detector permanently deletes that outcome and the data is no longer stored in Amazon Fraud Detector.</p>',
      successDescription: 'Success',
    })
    .input(DeleteOutcomeRequestSchema)
    .output(DeleteOutcomeResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeDeleteRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteRule',
      description:
        '<p>Deletes the rule. You cannot delete a rule if it is used by an <code>ACTIVE</code> or <code>INACTIVE</code> detector version.</p> <p>When you delete a rule, Amazon Fraud Detector permanently deletes that rule and the data is no longer stored in Amazon Fraud Detector.</p>',
      successDescription: 'Success',
    })
    .input(DeleteRuleRequestSchema)
    .output(DeleteRuleResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeDeleteVariable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteVariable',
      description:
        "<p>Deletes a variable.</p> <p>You can't delete variables that are included in an event type in Amazon Fraud Detector.</p> <p>Amazon Fraud Detector automatically deletes model output variables and SageMaker model output variables when you delete the model. You can't delete these variables manually.</p> <p>When you delete a variable, Amazon Fraud Detector permanently deletes that variable and the data is no longer stored in Amazon Fraud Detector.</p>",
      successDescription: 'Success',
    })
    .input(DeleteVariableRequestSchema)
    .output(DeleteVariableResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeDescribeDetector: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DescribeDetector',
      description: 'Gets all versions for a specified detector.',
      successDescription: 'Success',
    })
    .input(DescribeDetectorRequestSchema)
    .output(DescribeDetectorResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeDescribeModelVersions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DescribeModelVersions',
      description:
        'Gets all of the model versions for the specified model type or for the specified model type and model ID. You can also get details for a single, specified model version. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        modelId: z
          .intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID.' }))
          .exactOptional(),
        modelVersionNumber: z
          .intersection(
            FloatVersionStringSchema,
            z.any().meta({ description: 'The model version number.' }),
          )
          .exactOptional(),
        modelType: z
          .intersection(ModelTypeEnumSchema, z.any().meta({ description: 'The model type.' }))
          .exactOptional(),
      }),
    )
    .output(DescribeModelVersionsResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeGetBatchImportJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetBatchImportJobs',
      description:
        'Gets all batch import jobs or a specific job of the specified ID. This is a paginated API. If you provide a null <code>maxResults</code>, this action retrieves a maximum of 50 records per page. If you provide a <code>maxResults</code>, the value must be between 1 and 50. To get the next page results, provide the pagination token from the <code>GetBatchImportJobsResponse</code> as part of your request. A null pagination token fetches the records from the beginning.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        jobId: z
          .intersection(
            IdentifierSchema,
            z.any().meta({ description: 'The ID of the batch import job to get.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetBatchImportJobsResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeGetBatchPredictionJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetBatchPredictionJobs',
      description:
        'Gets all batch prediction jobs or a specific job if you specify a job ID. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 50 records per page. If you provide a maxResults, the value must be between 1 and 50. To get the next page results, provide the pagination token from the GetBatchPredictionJobsResponse as part of your request. A null pagination token fetches the records from the beginning.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        jobId: z
          .intersection(
            IdentifierSchema,
            z.any().meta({ description: 'The batch prediction job for which to get the details.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetBatchPredictionJobsResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeGetDeleteEventsByEventTypeStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetDeleteEventsByEventTypeStatus',
      description: 'Retrieves the status of a <code>DeleteEventsByEventType</code> action.',
      successDescription: 'Success',
    })
    .input(GetDeleteEventsByEventTypeStatusRequestSchema)
    .output(GetDeleteEventsByEventTypeStatusResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeGetDetectorVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetDetectorVersion',
      description: 'Gets a particular detector version. ',
      successDescription: 'Success',
    })
    .input(GetDetectorVersionRequestSchema)
    .output(GetDetectorVersionResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeGetDetectors: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetDetectors',
      description:
        'Gets all detectors or a single detector if a <code>detectorId</code> is specified. This is a paginated API. If you provide a null <code>maxResults</code>, this action retrieves a maximum of 10 records per page. If you provide a <code>maxResults</code>, the value must be between 5 and 10. To get the next page results, provide the pagination token from the <code>GetDetectorsResponse</code> as part of your request. A null pagination token fetches the records from the beginning. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        detectorId: z
          .intersection(IdentifierSchema, z.any().meta({ description: 'The detector ID.' }))
          .exactOptional(),
      }),
    )
    .output(GetDetectorsResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeGetEntityTypes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetEntityTypes',
      description:
        'Gets all entity types or a specific entity type if a name is specified. This is a paginated API. If you provide a null <code>maxResults</code>, this action retrieves a maximum of 10 records per page. If you provide a <code>maxResults</code>, the value must be between 5 and 10. To get the next page results, provide the pagination token from the <code>GetEntityTypesResponse</code> as part of your request. A null pagination token fetches the records from the beginning. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        name: z
          .intersection(IdentifierSchema, z.any().meta({ description: 'The name.' }))
          .exactOptional(),
      }),
    )
    .output(GetEntityTypesResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeGetEvent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetEvent',
      description:
        'Retrieves details of events stored with Amazon Fraud Detector. This action does not retrieve prediction results.',
      successDescription: 'Success',
    })
    .input(GetEventRequestSchema)
    .output(GetEventResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeGetEventPrediction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetEventPrediction',
      description:
        'Evaluates an event against a detector version. If a version ID is not provided, the detector’s (<code>ACTIVE</code>) version is used.',
      successDescription: 'Success',
    })
    .input(GetEventPredictionRequestSchema)
    .output(GetEventPredictionResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeGetEventPredictionMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetEventPredictionMetadata',
      description:
        ' Gets details of the past fraud predictions for the specified event ID, event type, detector ID, and detector version ID that was generated in the specified time period. ',
      successDescription: 'Success',
    })
    .input(GetEventPredictionMetadataRequestSchema)
    .output(GetEventPredictionMetadataResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeGetEventTypes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetEventTypes',
      description:
        'Gets all event types or a specific event type if name is provided. This is a paginated API. If you provide a null <code>maxResults</code>, this action retrieves a maximum of 10 records per page. If you provide a <code>maxResults</code>, the value must be between 5 and 10. To get the next page results, provide the pagination token from the <code>GetEventTypesResponse</code> as part of your request. A null pagination token fetches the records from the beginning. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        name: z
          .intersection(IdentifierSchema, z.any().meta({ description: 'The name.' }))
          .exactOptional(),
      }),
    )
    .output(GetEventTypesResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeGetExternalModels: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetExternalModels',
      description:
        'Gets the details for one or more Amazon SageMaker models that have been imported into the service. This is a paginated API. If you provide a null <code>maxResults</code>, this actions retrieves a maximum of 10 records per page. If you provide a <code>maxResults</code>, the value must be between 5 and 10. To get the next page results, provide the pagination token from the <code>GetExternalModelsResult</code> as part of your request. A null pagination token fetches the records from the beginning. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        modelEndpoint: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The Amazon SageMaker model endpoint.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetExternalModelsResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeGetKMSEncryptionKey: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetKMSEncryptionKey',
      description:
        'Gets the encryption key if a KMS key has been specified to be used to encrypt content in Amazon Fraud Detector.',
      successDescription: 'Success',
    })
    .output(GetKMSEncryptionKeyResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeGetLabels: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetLabels',
      description:
        'Gets all labels or a specific label if name is provided. This is a paginated API. If you provide a null <code>maxResults</code>, this action retrieves a maximum of 50 records per page. If you provide a <code>maxResults</code>, the value must be between 10 and 50. To get the next page results, provide the pagination token from the <code>GetGetLabelsResponse</code> as part of your request. A null pagination token fetches the records from the beginning. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        name: z
          .intersection(
            IdentifierSchema,
            z.any().meta({ description: 'The name of the label or labels to get.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetLabelsResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeGetListElements: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetListElements',
      description: ' Gets all the elements in the specified list. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        name: z.intersection(
          NoDashIdentifierSchema,
          z.any().meta({ description: ' The name of the list. ' }),
        ),
      }),
    )
    .output(GetListElementsResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeGetListsMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetListsMetadata',
      description:
        ' Gets the metadata of either all the lists under the account or the specified list. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        name: z
          .intersection(
            NoDashIdentifierSchema,
            z.any().meta({ description: ' The name of the list. ' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetListsMetadataResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeGetModelVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetModelVersion',
      description: 'Gets the details of the specified model version.',
      successDescription: 'Success',
    })
    .input(GetModelVersionRequestSchema)
    .output(GetModelVersionResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeGetModels: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetModels',
      description:
        '<p>Gets one or more models. Gets all models for the Amazon Web Services account if no model type and no model id provided. Gets all models for the Amazon Web Services account and model type, if the model type is specified but model id is not provided. Gets a specific model if (model type, model id) tuple is specified. </p> <p>This is a paginated API. If you provide a null <code>maxResults</code>, this action retrieves a maximum of 10 records per page. If you provide a <code>maxResults</code>, the value must be between 1 and 10. To get the next page results, provide the pagination token from the response as part of your request. A null pagination token fetches the records from the beginning.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        modelId: z
          .intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID.' }))
          .exactOptional(),
        modelType: z
          .intersection(ModelTypeEnumSchema, z.any().meta({ description: 'The model type.' }))
          .exactOptional(),
      }),
    )
    .output(GetModelsResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeGetOutcomes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetOutcomes',
      description:
        'Gets one or more outcomes. This is a paginated API. If you provide a null <code>maxResults</code>, this actions retrieves a maximum of 100 records per page. If you provide a <code>maxResults</code>, the value must be between 50 and 100. To get the next page results, provide the pagination token from the <code>GetOutcomesResult</code> as part of your request. A null pagination token fetches the records from the beginning. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        name: z
          .intersection(
            IdentifierSchema,
            z.any().meta({ description: 'The name of the outcome or outcomes to get.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetOutcomesResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeGetRules: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetRules',
      description:
        '<p>Get all rules for a detector (paginated) if <code>ruleId</code> and <code>ruleVersion</code> are not specified. Gets all rules for the detector and the <code>ruleId</code> if present (paginated). Gets a specific rule if both the <code>ruleId</code> and the <code>ruleVersion</code> are specified.</p> <p>This is a paginated API. Providing null maxResults results in retrieving maximum of 100 records per page. If you provide maxResults the value must be between 50 and 100. To get the next page result, a provide a pagination token from GetRulesResult as part of your request. Null pagination token fetches the records from the beginning.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        ruleId: z
          .intersection(IdentifierSchema, z.any().meta({ description: 'The rule ID.' }))
          .exactOptional(),
        detectorId: z.intersection(
          IdentifierSchema,
          z.any().meta({ description: 'The detector ID.' }),
        ),
        ruleVersion: z
          .intersection(
            WholeNumberVersionStringSchema,
            z.any().meta({ description: 'The rule version.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetRulesResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeGetVariables: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetVariables',
      description:
        'Gets all of the variables or the specific variable. This is a paginated API. Providing null <code>maxSizePerPage</code> results in retrieving maximum of 100 records per page. If you provide <code>maxSizePerPage</code> the value must be between 50 and 100. To get the next page result, a provide a pagination token from <code>GetVariablesResult</code> as part of your request. Null pagination token fetches the records from the beginning. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        name: z
          .intersection(StringSchema, z.any().meta({ description: 'The name of the variable. ' }))
          .exactOptional(),
      }),
    )
    .output(GetVariablesResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeListEventPredictions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.ListEventPredictions',
      description:
        '<p>Gets a list of past predictions. The list can be filtered by detector ID, detector version ID, event ID, event type, or by specifying a time period. If filter is not specified, the most recent prediction is returned.</p> <p>For example, the following filter lists all past predictions for <code>xyz</code> event type - <code>{ "eventType":{ "value": "xyz" }” } </code> </p> <p>This is a paginated API. If you provide a null <code>maxResults</code>, this action will retrieve a maximum of 10 records per page. If you provide a <code>maxResults</code>, the value must be between 50 and 100. To get the next page results, provide the <code>nextToken</code> from the response as part of your request. A null <code>nextToken</code> fetches the records from the beginning. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        eventId: z
          .intersection(FilterConditionSchema, z.any().meta({ description: ' The event ID. ' }))
          .exactOptional(),
        eventType: z
          .intersection(
            FilterConditionSchema,
            z.any().meta({ description: ' The event type associated with the detector. ' }),
          )
          .exactOptional(),
        detectorId: z
          .intersection(FilterConditionSchema, z.any().meta({ description: ' The detector ID. ' }))
          .exactOptional(),
        detectorVersionId: z
          .intersection(
            FilterConditionSchema,
            z.any().meta({ description: ' The detector version ID. ' }),
          )
          .exactOptional(),
        predictionTimeRange: z
          .intersection(
            PredictionTimeRangeSchema,
            z
              .any()
              .meta({ description: ' The time period for when the predictions were generated. ' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEventPredictionsResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.ListTagsForResource',
      description:
        'Lists all tags associated with the resource. This is a paginated API. To get the next page results, provide the pagination token from the response as part of your request. A null pagination token fetches the records from the beginning. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceARN: z.intersection(
          FraudDetectorArnSchema,
          z
            .any()
            .meta({
              description: 'The ARN that specifies the resource whose tags you want to list.',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadePutDetector: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.PutDetector',
      description: 'Creates or updates a detector. ',
      successDescription: 'Success',
    })
    .input(PutDetectorRequestSchema)
    .output(PutDetectorResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadePutEntityType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.PutEntityType',
      description:
        'Creates or updates an entity type. An entity represents who is performing the event. As part of a fraud prediction, you pass the entity ID to indicate the specific entity who performed the event. An entity type classifies the entity. Example classifications include customer, merchant, or account.',
      successDescription: 'Success',
    })
    .input(PutEntityTypeRequestSchema)
    .output(PutEntityTypeResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadePutEventType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.PutEventType',
      description:
        'Creates or updates an event type. An event is a business activity that is evaluated for fraud risk. With Amazon Fraud Detector, you generate fraud predictions for events. An event type defines the structure for an event sent to Amazon Fraud Detector. This includes the variables sent as part of the event, the entity performing the event (such as a customer), and the labels that classify the event. Example event types include online payment transactions, account registrations, and authentications.',
      successDescription: 'Success',
    })
    .input(PutEventTypeRequestSchema)
    .output(PutEventTypeResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadePutExternalModel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.PutExternalModel',
      description:
        'Creates or updates an Amazon SageMaker model endpoint. You can also use this action to update the configuration of the model endpoint, including the IAM role and/or the mapped variables. ',
      successDescription: 'Success',
    })
    .input(PutExternalModelRequestSchema)
    .output(PutExternalModelResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadePutKMSEncryptionKey: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.PutKMSEncryptionKey',
      description: 'Specifies the KMS key to be used to encrypt content in Amazon Fraud Detector.',
      successDescription: 'Success',
    })
    .input(PutKMSEncryptionKeyRequestSchema)
    .output(PutKMSEncryptionKeyResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadePutLabel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.PutLabel',
      description:
        'Creates or updates label. A label classifies an event as fraudulent or legitimate. Labels are associated with event types and used to train supervised machine learning models in Amazon Fraud Detector. ',
      successDescription: 'Success',
    })
    .input(PutLabelRequestSchema)
    .output(PutLabelResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadePutOutcome: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.PutOutcome',
      description: 'Creates or updates an outcome. ',
      successDescription: 'Success',
    })
    .input(PutOutcomeRequestSchema)
    .output(PutOutcomeResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeSendEvent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.SendEvent',
      description:
        'Stores events in Amazon Fraud Detector without generating fraud predictions for those events. For example, you can use <code>SendEvent</code> to upload a historical dataset, which you can then later use to train a model.',
      successDescription: 'Success',
    })
    .input(SendEventRequestSchema)
    .output(SendEventResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.TagResource',
      description: 'Assigns tags to a resource.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UntagResource',
      description: 'Removes tags from a resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateDetectorVersion',
      description:
        ' Updates a detector version. The detector version attributes that you can update include models, external model endpoints, rules, rule execution mode, and description. You can only update a <code>DRAFT</code> detector version.',
      successDescription: 'Success',
    })
    .input(UpdateDetectorVersionRequestSchema)
    .output(UpdateDetectorVersionResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateDetectorVersionMetadata',
      description:
        "Updates the detector version's description. You can update the metadata for any detector version (<code>DRAFT, ACTIVE,</code> or <code>INACTIVE</code>). ",
      successDescription: 'Success',
    })
    .input(UpdateDetectorVersionMetadataRequestSchema)
    .output(UpdateDetectorVersionMetadataResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateDetectorVersionStatus',
      description:
        'Updates the detector version’s status. You can perform the following promotions or demotions using <code>UpdateDetectorVersionStatus</code>: <code>DRAFT</code> to <code>ACTIVE</code>, <code>ACTIVE</code> to <code>INACTIVE</code>, and <code>INACTIVE</code> to <code>ACTIVE</code>.',
      successDescription: 'Success',
    })
    .input(UpdateDetectorVersionStatusRequestSchema)
    .output(UpdateDetectorVersionStatusResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeUpdateEventLabel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateEventLabel',
      description: 'Updates the specified event with a new label.',
      successDescription: 'Success',
    })
    .input(UpdateEventLabelRequestSchema)
    .output(UpdateEventLabelResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeUpdateList: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateList',
      description: ' Updates a list. ',
      successDescription: 'Success',
    })
    .input(UpdateListRequestSchema)
    .output(UpdateListResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeUpdateModel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateModel',
      description: 'Updates model description.',
      successDescription: 'Success',
    })
    .input(UpdateModelRequestSchema)
    .output(UpdateModelResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeUpdateModelVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateModelVersion',
      description:
        'Updates a model version. Updating a model version retrains an existing model version using updated training data and produces a new minor version of the model. You can update the training data set location and data access role attributes using this action. This action creates and trains a new minor version of the model, for example version 1.01, 1.02, 1.03.',
      successDescription: 'Success',
    })
    .input(UpdateModelVersionRequestSchema)
    .output(UpdateModelVersionResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateModelVersionStatus',
      description:
        '<p>Updates the status of a model version.</p> <p>You can perform the following status updates:</p> <ol> <li> <p>Change the <code>TRAINING_IN_PROGRESS</code> status to <code>TRAINING_CANCELLED</code>.</p> </li> <li> <p>Change the <code>TRAINING_COMPLETE</code> status to <code>ACTIVE</code>.</p> </li> <li> <p>Change <code>ACTIVE</code> to <code>INACTIVE</code>.</p> </li> </ol>',
      successDescription: 'Success',
    })
    .input(UpdateModelVersionStatusRequestSchema)
    .output(UpdateModelVersionStatusResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeUpdateRuleMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateRuleMetadata',
      description: "Updates a rule's metadata. The description attribute can be updated.",
      successDescription: 'Success',
    })
    .input(UpdateRuleMetadataRequestSchema)
    .output(UpdateRuleMetadataResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeUpdateRuleVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateRuleVersion',
      description:
        'Updates a rule version resulting in a new rule version. Updates a rule version resulting in a new rule version (version 1, 2, 3 ...). ',
      successDescription: 'Success',
    })
    .input(UpdateRuleVersionRequestSchema)
    .output(UpdateRuleVersionResultSchema),
  postXAmzTargetAWSHawksNestServiceFacadeUpdateVariable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateVariable',
      description: 'Updates a variable.',
      successDescription: 'Success',
    })
    .input(UpdateVariableRequestSchema)
    .output(UpdateVariableResultSchema),
}
