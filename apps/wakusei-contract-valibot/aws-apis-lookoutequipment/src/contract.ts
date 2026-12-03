import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CreateDatasetRequestSchema,
  CreateDatasetResponseSchema,
  CreateInferenceSchedulerRequestSchema,
  CreateInferenceSchedulerResponseSchema,
  CreateLabelGroupRequestSchema,
  CreateLabelGroupResponseSchema,
  CreateLabelRequestSchema,
  CreateLabelResponseSchema,
  CreateModelRequestSchema,
  CreateModelResponseSchema,
  DatasetNameSchema,
  DeleteDatasetRequestSchema,
  DeleteInferenceSchedulerRequestSchema,
  DeleteLabelGroupRequestSchema,
  DeleteLabelRequestSchema,
  DeleteModelRequestSchema,
  DescribeDataIngestionJobRequestSchema,
  DescribeDataIngestionJobResponseSchema,
  DescribeDatasetRequestSchema,
  DescribeDatasetResponseSchema,
  DescribeInferenceSchedulerRequestSchema,
  DescribeInferenceSchedulerResponseSchema,
  DescribeLabelGroupRequestSchema,
  DescribeLabelGroupResponseSchema,
  DescribeLabelRequestSchema,
  DescribeLabelResponseSchema,
  DescribeModelRequestSchema,
  DescribeModelResponseSchema,
  EquipmentSchema,
  FaultCodeSchema,
  InferenceExecutionStatusSchema,
  InferenceSchedulerIdentifierSchema,
  InferenceSchedulerStatusSchema,
  IngestionJobIdSchema,
  IngestionJobStatusSchema,
  LabelGroupNameSchema,
  ListDataIngestionJobsResponseSchema,
  ListDatasetsResponseSchema,
  ListInferenceEventsResponseSchema,
  ListInferenceExecutionsResponseSchema,
  ListInferenceSchedulersResponseSchema,
  ListLabelGroupsResponseSchema,
  ListLabelsResponseSchema,
  ListModelsResponseSchema,
  ListSensorStatisticsResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ModelNameSchema,
  ModelStatusSchema,
  StartDataIngestionJobRequestSchema,
  StartDataIngestionJobResponseSchema,
  StartInferenceSchedulerRequestSchema,
  StartInferenceSchedulerResponseSchema,
  StopInferenceSchedulerRequestSchema,
  StopInferenceSchedulerResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TimestampSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateInferenceSchedulerRequestSchema,
  UpdateLabelGroupRequestSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateDataset: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateDataset',
      description:
        'Creates a container for a collection of data being ingested for analysis. The dataset contains the metadata describing where the data is and what the data actually looks like. In other words, it contains the location of the data source, the data schema, and other information. A dataset also contains any tags associated with the ingested data. ',
      successDescription: 'Success',
    })
    .input(CreateDatasetRequestSchema)
    .output(CreateDatasetResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateInferenceScheduler: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateInferenceScheduler',
      description:
        ' Creates a scheduled inference. Scheduling an inference is setting up a continuous real-time inference plan to analyze new measurement data. When setting up the schedule, you provide an S3 bucket location for the input data, assign it a delimiter between separate entries in the data, set an offset delay if desired, and set the frequency of inferencing. You must also provide an S3 bucket location for the output data. ',
      successDescription: 'Success',
    })
    .input(CreateInferenceSchedulerRequestSchema)
    .output(CreateInferenceSchedulerResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabel',
      description: ' Creates a label for an event. ',
      successDescription: 'Success',
    })
    .input(CreateLabelRequestSchema)
    .output(CreateLabelResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabelGroup',
      description: ' Creates a group of labels. ',
      successDescription: 'Success',
    })
    .input(CreateLabelGroupRequestSchema)
    .output(CreateLabelGroupResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateModel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateModel',
      description:
        "<p>Creates an ML model for data inference. </p> <p>A machine-learning (ML) model is a mathematical model that finds patterns in your data. In Amazon Lookout for Equipment, the model learns the patterns of normal behavior and detects abnormal behavior that could be potential equipment failure (or maintenance events). The models are made by analyzing normal data and abnormalities in machine behavior that have already occurred.</p> <p>Your model is trained using a portion of the data from your dataset and uses that data to learn patterns of normal behavior and abnormal patterns that lead to equipment failure. Another portion of the data is used to evaluate the model's accuracy. </p>",
      successDescription: 'Success',
    })
    .input(CreateModelRequestSchema)
    .output(CreateModelResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteDataset: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteDataset',
      description:
        " Deletes a dataset and associated artifacts. The operation will check to see if any inference scheduler or data ingestion job is currently using the dataset, and if there isn't, the dataset, its metadata, and any associated data stored in S3 will be deleted. This does not affect any models that used this dataset for training and evaluation, but does prevent it from being used in the future. ",
      successDescription: 'Success',
    })
    .input(DeleteDatasetRequestSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteInferenceScheduler: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler',
      description:
        'Deletes an inference scheduler that has been set up. Already processed output results are not affected. ',
      successDescription: 'Success',
    })
    .input(DeleteInferenceSchedulerRequestSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabel',
      description: ' Deletes a label. ',
      successDescription: 'Success',
    })
    .input(DeleteLabelRequestSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabelGroup',
      description: ' Deletes a group of labels. ',
      successDescription: 'Success',
    })
    .input(DeleteLabelGroupRequestSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteModel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteModel',
      description:
        'Deletes an ML model currently available for Amazon Lookout for Equipment. This will prevent it from being used with an inference scheduler, even one that is already set up. ',
      successDescription: 'Success',
    })
    .input(DeleteModelRequestSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataIngestionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataIngestionJob',
      description:
        'Provides information on a specific data ingestion job such as creation time, dataset ARN, and status.',
      successDescription: 'Success',
    })
    .input(DescribeDataIngestionJobRequestSchema)
    .output(DescribeDataIngestionJobResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataset: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataset',
      description:
        'Provides a JSON description of the data in each time series dataset, including names, column names, and data types.',
      successDescription: 'Success',
    })
    .input(DescribeDatasetRequestSchema)
    .output(DescribeDatasetResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeInferenceScheduler: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeInferenceScheduler',
      description:
        ' Specifies information about the inference scheduler being used, including name, model, status, and associated metadata ',
      successDescription: 'Success',
    })
    .input(DescribeInferenceSchedulerRequestSchema)
    .output(DescribeInferenceSchedulerResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabel',
      description: ' Returns the name of the label. ',
      successDescription: 'Success',
    })
    .input(DescribeLabelRequestSchema)
    .output(DescribeLabelResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabelGroup',
      description: ' Returns information about the label group. ',
      successDescription: 'Success',
    })
    .input(DescribeLabelGroupRequestSchema)
    .output(DescribeLabelGroupResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeModel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeModel',
      description:
        'Provides a JSON containing the overall information about a specific ML model, including model name and ARN, dataset, training and evaluation information, status, and so on. ',
      successDescription: 'Success',
    })
    .input(DescribeModelRequestSchema)
    .output(DescribeModelResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDataIngestionJobs',
      description:
        'Provides a list of all data ingestion jobs, including dataset name and ARN, S3 location of the input data, status, and so on. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        DatasetName: v.optional(
          v.intersect([
            DatasetNameSchema,
            v.pipe(
              v.any(),
              v.description('The name of the dataset being used for the data ingestion job. '),
            ),
          ]),
        ),
        Status: v.optional(
          v.intersect([
            IngestionJobStatusSchema,
            v.pipe(v.any(), v.description('Indicates the status of the data ingestion job. ')),
          ]),
        ),
      }),
    )
    .output(ListDataIngestionJobsResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListDatasets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDatasets',
      description:
        'Lists all datasets currently available in your account, filtering on the dataset name. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        DatasetNameBeginsWith: v.optional(
          v.intersect([
            DatasetNameSchema,
            v.pipe(
              v.any(),
              v.description('The beginning of the name of the datasets to be listed. '),
            ),
          ]),
        ),
      }),
    )
    .output(ListDatasetsResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEvents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceEvents',
      description:
        ' Lists all inference events that have been found for the specified inference scheduler. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        InferenceSchedulerName: v.intersect([
          InferenceSchedulerIdentifierSchema,
          v.pipe(
            v.any(),
            v.description('The name of the inference scheduler for the inference events listed. '),
          ),
        ]),
        IntervalStartTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Lookout for Equipment will return all the inference events with an end time equal to or greater than the start time given.',
            ),
          ),
        ]),
        IntervalEndTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns all the inference events with an end start time equal to or greater than less than the end time given',
            ),
          ),
        ]),
      }),
    )
    .output(ListInferenceEventsResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceExecutions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceExecutions',
      description:
        ' Lists all inference executions that have been performed by the specified inference scheduler. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        InferenceSchedulerName: v.intersect([
          InferenceSchedulerIdentifierSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the inference scheduler for the inference execution listed. ',
            ),
          ),
        ]),
        DataStartTimeAfter: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'The time reference in the inferenced dataset after which Amazon Lookout for Equipment started the inference execution. ',
              ),
            ),
          ]),
        ),
        DataEndTimeBefore: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'The time reference in the inferenced dataset before which Amazon Lookout for Equipment stopped the inference execution. ',
              ),
            ),
          ]),
        ),
        Status: v.optional(
          v.intersect([
            InferenceExecutionStatusSchema,
            v.pipe(v.any(), v.description('The status of the inference execution. ')),
          ]),
        ),
      }),
    )
    .output(ListInferenceExecutionsResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceSchedulers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceSchedulers',
      description:
        'Retrieves a list of all inference schedulers currently available for your account. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        InferenceSchedulerNameBeginsWith: v.optional(
          v.intersect([
            InferenceSchedulerIdentifierSchema,
            v.pipe(
              v.any(),
              v.description('The beginning of the name of the inference schedulers to be listed. '),
            ),
          ]),
        ),
        ModelName: v.optional(
          v.intersect([
            ModelNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the ML model used by the inference scheduler to be listed. ',
              ),
            ),
          ]),
        ),
        Status: v.optional(
          v.intersect([
            InferenceSchedulerStatusSchema,
            v.pipe(
              v.any(),
              v.description('Specifies the current status of the inference schedulers to list.'),
            ),
          ]),
        ),
      }),
    )
    .output(ListInferenceSchedulersResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabelGroups',
      description: ' Returns a list of the label groups. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        LabelGroupNameBeginsWith: v.optional(
          v.intersect([
            LabelGroupNameSchema,
            v.pipe(
              v.any(),
              v.description(' The beginning of the name of the label groups to be listed. '),
            ),
          ]),
        ),
      }),
    )
    .output(ListLabelGroupsResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListLabels: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabels',
      description: ' Provides a list of labels. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        LabelGroupName: v.intersect([
          LabelGroupNameSchema,
          v.pipe(v.any(), v.description(' Retruns the name of the label group. ')),
        ]),
        IntervalStartTime: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                ' Returns all the labels with a end time equal to or later than the start time given. ',
              ),
            ),
          ]),
        ),
        IntervalEndTime: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                ' Returns all labels with a start time earlier than the end time given. ',
              ),
            ),
          ]),
        ),
        FaultCode: v.optional(
          v.intersect([
            FaultCodeSchema,
            v.pipe(v.any(), v.description(' Returns labels with a particular fault code. ')),
          ]),
        ),
        Equipment: v.optional(
          v.intersect([
            EquipmentSchema,
            v.pipe(
              v.any(),
              v.description(' Lists the labels that pertain to a particular piece of equipment. '),
            ),
          ]),
        ),
      }),
    )
    .output(ListLabelsResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListModels: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListModels',
      description:
        'Generates a list of all models in the account, including model name and ARN, dataset, and status. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Status: v.optional(
          v.intersect([
            ModelStatusSchema,
            v.pipe(v.any(), v.description('The status of the ML model. ')),
          ]),
        ),
        ModelNameBeginsWith: v.optional(
          v.intersect([
            ModelNameSchema,
            v.pipe(
              v.any(),
              v.description('The beginning of the name of the ML models being listed. '),
            ),
          ]),
        ),
        DatasetNameBeginsWith: v.optional(
          v.intersect([
            DatasetNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'The beginning of the name of the dataset of the ML models to be listed. ',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListModelsResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatistics: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListSensorStatistics',
      description:
        ' Lists statistics about the data collected for each of the sensors that have been successfully ingested in the particular dataset. Can also be used to retreive Sensor Statistics for a previous ingestion job. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        DatasetName: v.intersect([
          DatasetNameSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The name of the dataset associated with the list of Sensor Statistics. ',
            ),
          ),
        ]),
        IngestionJobId: v.optional(
          v.intersect([
            IngestionJobIdSchema,
            v.pipe(
              v.any(),
              v.description(
                ' The ingestion job id associated with the list of Sensor Statistics. To get sensor statistics for a particular ingestion job id, both dataset name and ingestion job id must be submitted as inputs. ',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListSensorStatisticsResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListTagsForResource',
      description: 'Lists all the tags for a specified resource, including key and value. ',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceStartDataIngestionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartDataIngestionJob',
      description:
        'Starts a data ingestion job. Amazon Lookout for Equipment returns the job status. ',
      successDescription: 'Success',
    })
    .input(StartDataIngestionJobRequestSchema)
    .output(StartDataIngestionJobResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceStartInferenceScheduler: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartInferenceScheduler',
      description: 'Starts an inference scheduler. ',
      successDescription: 'Success',
    })
    .input(StartInferenceSchedulerRequestSchema)
    .output(StartInferenceSchedulerResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceScheduler: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.StopInferenceScheduler',
      description: 'Stops an inference scheduler. ',
      successDescription: 'Success',
    })
    .input(StopInferenceSchedulerRequestSchema)
    .output(StopInferenceSchedulerResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.TagResource',
      description:
        'Associates a given tag to a resource in your account. A tag is a key-value pair which can be added to an Amazon Lookout for Equipment resource as metadata. Tags can be used for organizing your resources as well as helping you to search and filter by tag. Multiple tags can be added to a resource, either when you create it, or later. Up to 50 tags can be associated with each resource. ',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.UntagResource',
      description:
        'Removes a specific tag from a given resource. The tag is specified by its key. ',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateInferenceScheduler: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateInferenceScheduler',
      description: 'Updates an inference scheduler. ',
      successDescription: 'Success',
    })
    .input(UpdateInferenceSchedulerRequestSchema),
  postXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateLabelGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateLabelGroup',
      description: ' Updates the label group. ',
      successDescription: 'Success',
    })
    .input(UpdateLabelGroupRequestSchema),
}
