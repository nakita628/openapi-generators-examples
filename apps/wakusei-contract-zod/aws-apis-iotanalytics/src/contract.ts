import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddAttributesActivitySchema,
  BatchPutMessageResponseSchema,
  CancelPipelineReprocessingResponseSchema,
  ChannelActivitySchema,
  CreateChannelResponseSchema,
  CreateDatasetContentResponseSchema,
  CreateDatasetResponseSchema,
  CreateDatastoreResponseSchema,
  CreatePipelineResponseSchema,
  CustomerManagedChannelS3StorageSchema,
  CustomerManagedDatastoreS3StorageSchema,
  DatasetActionSchema,
  DatasetContentDeliveryRuleSchema,
  DatasetTriggerSchema,
  DatastoreActivitySchema,
  DatastoreIotSiteWiseMultiLayerStorageSchema,
  DescribeChannelResponseSchema,
  DescribeDatasetResponseSchema,
  DescribeDatastoreResponseSchema,
  DescribeLoggingOptionsResponseSchema,
  DescribePipelineResponseSchema,
  DeviceRegistryEnrichActivitySchema,
  DeviceShadowEnrichActivitySchema,
  FilterActivitySchema,
  GetDatasetContentResponseSchema,
  JsonConfigurationSchema,
  LambdaActivitySchema,
  LateDataRuleSchema,
  ListChannelsResponseSchema,
  ListDatasetContentsResponseSchema,
  ListDatasetsResponseSchema,
  ListDatastoresResponseSchema,
  ListPipelinesResponseSchema,
  ListTagsForResourceResponseSchema,
  LoggingEnabledSchema,
  LoggingLevelSchema,
  MathActivitySchema,
  MaxVersionsSchema,
  MessagePayloadSchema,
  MessageSchema,
  ParquetConfigurationSchema,
  PartitionsSchema,
  PipelineActivitySchema,
  RemoveAttributesActivitySchema,
  RetentionPeriodInDaysSchema,
  RoleArnSchema,
  RunPipelineActivityResponseSchema,
  S3PathChannelMessagesSchema,
  SampleChannelDataResponseSchema,
  SelectAttributesActivitySchema,
  ServiceManagedChannelS3StorageSchema,
  ServiceManagedDatastoreS3StorageSchema,
  StartPipelineReprocessingResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  UnlimitedRetentionPeriodSchema,
  UnlimitedVersioningSchema,
  UntagResourceResponseSchema,
} from './components'

export const contract = {
  postMessagesBatch: oc
    .route({
      method: 'POST',
      path: '/messages/batch',
      description: 'Sends messages to a channel.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        channelName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the channel where the messages are sent.' }),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              '<p>The list of messages to be sent. Each message has the format: { "messageId": "string", "payload": "string"}.</p> <p>The field names of message payloads (data) that you send to IoT Analytics:</p> <ul> <li> <p>Must contain only alphanumeric characters and undescores (_). No other special characters are allowed.</p> </li> <li> <p>Must begin with an alphabetic character or single underscore (_).</p> </li> <li> <p>Cannot contain hyphens (-).</p> </li> <li> <p>In regular expression terms: "^[A-Za-z_]([A-Za-z0-9]*|[A-Za-z0-9][A-Za-z0-9_]*)$". </p> </li> <li> <p>Cannot be more than 255 characters.</p> </li> <li> <p>Are case insensitive. (Fields named foo and FOO in the same payload are considered duplicates.)</p> </li> </ul> <p>For example, {"temp_01": 29} or {"_temp_01": 29} are valid, but {"temp-01": 29}, {"01_temp": 29} or {"__temp_01": 29} are invalid in message payloads. </p>',
          }),
      }),
    )
    .output(BatchPutMessageResponseSchema),
  deletePipelinesPipelineNameReprocessingReprocessingId: oc
    .route({
      method: 'DELETE',
      path: '/pipelines/{pipelineName}/reprocessing/{reprocessingId}',
      description: 'Cancels the reprocessing of data through the pipeline.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        pipelineName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
        reprocessingId: z.string(),
      }),
    )
    .output(CancelPipelineReprocessingResponseSchema),
  getChannels: oc
    .route({
      method: 'GET',
      path: '/channels',
      description: 'Retrieves a list of channels.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    )
    .output(ListChannelsResponseSchema),
  postChannels: oc
    .route({
      method: 'POST',
      path: '/channels',
      description:
        'Used to create a channel. A channel collects data from an MQTT topic and archives the raw, unprocessed messages before publishing the data to a pipeline.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        channelName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the channel.' }),
        channelStorage: z
          .object({
            serviceManagedS3: z
              .intersection(
                ServiceManagedChannelS3StorageSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
                  }),
              )
              .exactOptional(),
            customerManagedS3: z
              .intersection(
                CustomerManagedChannelS3StorageSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Used to store channel data in an S3 bucket that you manage. If customer managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
          })
          .exactOptional(),
        retentionPeriod: z
          .object({
            unlimited: z
              .intersection(
                UnlimitedRetentionPeriodSchema,
                z.any().meta({ description: 'If true, message data is kept indefinitely.' }),
              )
              .exactOptional(),
            numberOfDays: z
              .intersection(
                RetentionPeriodInDaysSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'How long, in days, message data is kept.' })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .min(1)
          .max(50)
          .meta({ description: 'Metadata which can be used to manage the channel.' })
          .exactOptional(),
      }),
    )
    .output(CreateChannelResponseSchema),
  getDatasets: oc
    .route({
      method: 'GET',
      path: '/datasets',
      description: 'Retrieves information about datasets.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    )
    .output(ListDatasetsResponseSchema),
  postDatasets: oc
    .route({
      method: 'POST',
      path: '/datasets',
      description:
        'Used to create a dataset. A dataset stores data retrieved from a data store by applying a <code>queryAction</code> (a SQL query) or a <code>containerAction</code> (executing a containerized application). This operation creates the skeleton of a dataset. The dataset can be populated manually by calling <code>CreateDatasetContent</code> or automatically according to a trigger you specify.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        datasetName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the dataset.' }),
        actions: z
          .array(DatasetActionSchema)
          .length(1)
          .meta({ description: 'A list of actions that create the dataset contents.' }),
        triggers: z
          .array(DatasetTriggerSchema)
          .min(0)
          .max(5)
          .meta({
            description:
              "A list of triggers. A trigger causes dataset contents to be populated at a specified time interval or when another dataset's contents are created. The list of triggers can be empty or contain up to five <code>DataSetTrigger</code> objects.",
          })
          .exactOptional(),
        contentDeliveryRules: z
          .array(DatasetContentDeliveryRuleSchema)
          .min(0)
          .max(20)
          .meta({
            description:
              'When dataset contents are created, they are delivered to destinations specified here.',
          })
          .exactOptional(),
        retentionPeriod: z
          .object({
            unlimited: z
              .intersection(
                UnlimitedRetentionPeriodSchema,
                z.any().meta({ description: 'If true, message data is kept indefinitely.' }),
              )
              .exactOptional(),
            numberOfDays: z
              .intersection(
                RetentionPeriodInDaysSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'How long, in days, message data is kept.' })
          .exactOptional(),
        versioningConfiguration: z
          .object({
            unlimited: z
              .intersection(
                UnlimitedVersioningSchema,
                z
                  .any()
                  .meta({
                    description: 'If true, unlimited versions of dataset contents are kept.',
                  }),
              )
              .exactOptional(),
            maxVersions: z
              .intersection(
                MaxVersionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about the versioning of dataset contents.' })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .min(1)
          .max(50)
          .meta({ description: 'Metadata which can be used to manage the dataset.' })
          .exactOptional(),
        lateDataRules: z
          .array(LateDataRuleSchema)
          .length(1)
          .meta({
            description:
              'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateDatasetResponseSchema),
  getDatasetsDatasetNameContent: oc
    .route({
      method: 'GET',
      path: '/datasets/{datasetName}/content',
      description: 'Retrieves the contents of a dataset as presigned URIs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        datasetName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
        versionId: z.string().min(7).max(36).exactOptional(),
      }),
    )
    .output(GetDatasetContentResponseSchema),
  postDatasetsDatasetNameContent: oc
    .route({
      method: 'POST',
      path: '/datasets/{datasetName}/content',
      description:
        'Creates the content of a dataset by applying a <code>queryAction</code> (a SQL query) or a <code>containerAction</code> (executing a containerized application).',
      successDescription: 'Success',
    })
    .input(
      z.object({
        datasetName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
        versionId: z
          .string()
          .min(7)
          .max(36)
          .meta({
            description:
              'The version ID of the dataset content. To specify <code>versionId</code> for a dataset content, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateDatasetContentResponseSchema),
  deleteDatasetsDatasetNameContent: oc
    .route({
      method: 'DELETE',
      path: '/datasets/{datasetName}/content',
      description: 'Deletes the content of the specified dataset.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        datasetName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
        versionId: z.string().min(7).max(36).exactOptional(),
      }),
    ),
  getDatastores: oc
    .route({
      method: 'GET',
      path: '/datastores',
      description: 'Retrieves a list of data stores.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    )
    .output(ListDatastoresResponseSchema),
  postDatastores: oc
    .route({
      method: 'POST',
      path: '/datastores',
      description: 'Creates a data store, which is a repository for messages.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        datastoreName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the data store.' }),
        datastoreStorage: z
          .object({
            serviceManagedS3: z
              .intersection(
                ServiceManagedDatastoreS3StorageSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
                  }),
              )
              .exactOptional(),
            customerManagedS3: z
              .intersection(
                CustomerManagedDatastoreS3StorageSchema,
                z
                  .any()
                  .meta({
                    description:
                      "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
                  }),
              )
              .exactOptional(),
            iotSiteWiseMultiLayerStorage: z
              .intersection(
                DatastoreIotSiteWiseMultiLayerStorageSchema,
                z
                  .any()
                  .meta({
                    description:
                      " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
          })
          .exactOptional(),
        retentionPeriod: z
          .object({
            unlimited: z
              .intersection(
                UnlimitedRetentionPeriodSchema,
                z.any().meta({ description: 'If true, message data is kept indefinitely.' }),
              )
              .exactOptional(),
            numberOfDays: z
              .intersection(
                RetentionPeriodInDaysSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'How long, in days, message data is kept.' })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .min(1)
          .max(50)
          .meta({ description: 'Metadata which can be used to manage the data store.' })
          .exactOptional(),
        fileFormatConfiguration: z
          .object({
            jsonConfiguration: z
              .intersection(
                JsonConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Contains the configuration information of the JSON format.',
                  }),
              )
              .exactOptional(),
            parquetConfiguration: z
              .intersection(
                ParquetConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Contains the configuration information of the Parquet format.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
          })
          .exactOptional(),
        datastorePartitions: z
          .object({
            partitions: z
              .intersection(
                PartitionsSchema,
                z.any().meta({ description: ' A list of partition dimensions in a data store. ' }),
              )
              .exactOptional(),
          })
          .meta({
            description: ' Contains information about the partition dimensions in a data store. ',
          })
          .exactOptional(),
      }),
    )
    .output(CreateDatastoreResponseSchema),
  getPipelines: oc
    .route({
      method: 'GET',
      path: '/pipelines',
      description: 'Retrieves a list of pipelines.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    )
    .output(ListPipelinesResponseSchema),
  postPipelines: oc
    .route({
      method: 'POST',
      path: '/pipelines',
      description:
        'Creates a pipeline. A pipeline consumes messages from a channel and allows you to process the messages before storing them in a data store. You must specify both a <code>channel</code> and a <code>datastore</code> activity and, optionally, as many as 23 additional activities in the <code>pipelineActivities</code> array.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        pipelineName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the pipeline.' }),
        pipelineActivities: z
          .array(PipelineActivitySchema)
          .min(1)
          .max(25)
          .meta({
            description:
              '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda unctions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
          }),
        tags: z
          .array(TagSchema)
          .min(1)
          .max(50)
          .meta({ description: 'Metadata which can be used to manage the pipeline.' })
          .exactOptional(),
      }),
    )
    .output(CreatePipelineResponseSchema),
  getChannelsChannelName: oc
    .route({
      method: 'GET',
      path: '/channels/{channelName}',
      description: 'Retrieves information about a channel.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        channelName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
        includeStatistics: z.stringbool().exactOptional(),
      }),
    )
    .output(DescribeChannelResponseSchema),
  putChannelsChannelName: oc
    .route({
      method: 'PUT',
      path: '/channels/{channelName}',
      description: 'Used to update the settings of a channel.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        channelName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
        channelStorage: z
          .object({
            serviceManagedS3: z
              .intersection(
                ServiceManagedChannelS3StorageSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
                  }),
              )
              .exactOptional(),
            customerManagedS3: z
              .intersection(
                CustomerManagedChannelS3StorageSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Used to store channel data in an S3 bucket that you manage. If customer managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
          })
          .exactOptional(),
        retentionPeriod: z
          .object({
            unlimited: z
              .intersection(
                UnlimitedRetentionPeriodSchema,
                z.any().meta({ description: 'If true, message data is kept indefinitely.' }),
              )
              .exactOptional(),
            numberOfDays: z
              .intersection(
                RetentionPeriodInDaysSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'How long, in days, message data is kept.' })
          .exactOptional(),
      }),
    ),
  deleteChannelsChannelName: oc
    .route({
      method: 'DELETE',
      path: '/channels/{channelName}',
      description: 'Deletes the specified channel.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        channelName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
      }),
    ),
  getDatasetsDatasetName: oc
    .route({
      method: 'GET',
      path: '/datasets/{datasetName}',
      description: 'Retrieves information about a dataset.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        datasetName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
      }),
    )
    .output(DescribeDatasetResponseSchema),
  putDatasetsDatasetName: oc
    .route({
      method: 'PUT',
      path: '/datasets/{datasetName}',
      description: 'Updates the settings of a dataset.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        datasetName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
        actions: z
          .array(DatasetActionSchema)
          .length(1)
          .meta({ description: 'A list of <code>DatasetAction</code> objects.' }),
        triggers: z
          .array(DatasetTriggerSchema)
          .min(0)
          .max(5)
          .meta({
            description:
              'A list of <code>DatasetTrigger</code> objects. The list can be empty or can contain up to five <code>DatasetTrigger</code> objects.',
          })
          .exactOptional(),
        contentDeliveryRules: z
          .array(DatasetContentDeliveryRuleSchema)
          .min(0)
          .max(20)
          .meta({
            description:
              'When dataset contents are created, they are delivered to destinations specified here.',
          })
          .exactOptional(),
        retentionPeriod: z
          .object({
            unlimited: z
              .intersection(
                UnlimitedRetentionPeriodSchema,
                z.any().meta({ description: 'If true, message data is kept indefinitely.' }),
              )
              .exactOptional(),
            numberOfDays: z
              .intersection(
                RetentionPeriodInDaysSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'How long, in days, message data is kept.' })
          .exactOptional(),
        versioningConfiguration: z
          .object({
            unlimited: z
              .intersection(
                UnlimitedVersioningSchema,
                z
                  .any()
                  .meta({
                    description: 'If true, unlimited versions of dataset contents are kept.',
                  }),
              )
              .exactOptional(),
            maxVersions: z
              .intersection(
                MaxVersionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about the versioning of dataset contents.' })
          .exactOptional(),
        lateDataRules: z
          .array(LateDataRuleSchema)
          .length(1)
          .meta({
            description:
              'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
          })
          .exactOptional(),
      }),
    ),
  deleteDatasetsDatasetName: oc
    .route({
      method: 'DELETE',
      path: '/datasets/{datasetName}',
      description:
        '<p>Deletes the specified dataset.</p> <p>You do not have to delete the content of the dataset before you perform this operation.</p>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        datasetName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
      }),
    ),
  getDatastoresDatastoreName: oc
    .route({
      method: 'GET',
      path: '/datastores/{datastoreName}',
      description: 'Retrieves information about a data store.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        datastoreName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
        includeStatistics: z.stringbool().exactOptional(),
      }),
    )
    .output(DescribeDatastoreResponseSchema),
  putDatastoresDatastoreName: oc
    .route({
      method: 'PUT',
      path: '/datastores/{datastoreName}',
      description: 'Used to update the settings of a data store.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        datastoreName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
        retentionPeriod: z
          .object({
            unlimited: z
              .intersection(
                UnlimitedRetentionPeriodSchema,
                z.any().meta({ description: 'If true, message data is kept indefinitely.' }),
              )
              .exactOptional(),
            numberOfDays: z
              .intersection(
                RetentionPeriodInDaysSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'How long, in days, message data is kept.' })
          .exactOptional(),
        datastoreStorage: z
          .object({
            serviceManagedS3: z
              .intersection(
                ServiceManagedDatastoreS3StorageSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
                  }),
              )
              .exactOptional(),
            customerManagedS3: z
              .intersection(
                CustomerManagedDatastoreS3StorageSchema,
                z
                  .any()
                  .meta({
                    description:
                      "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
                  }),
              )
              .exactOptional(),
            iotSiteWiseMultiLayerStorage: z
              .intersection(
                DatastoreIotSiteWiseMultiLayerStorageSchema,
                z
                  .any()
                  .meta({
                    description:
                      " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
          })
          .exactOptional(),
        fileFormatConfiguration: z
          .object({
            jsonConfiguration: z
              .intersection(
                JsonConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Contains the configuration information of the JSON format.',
                  }),
              )
              .exactOptional(),
            parquetConfiguration: z
              .intersection(
                ParquetConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Contains the configuration information of the Parquet format.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
          })
          .exactOptional(),
      }),
    ),
  deleteDatastoresDatastoreName: oc
    .route({
      method: 'DELETE',
      path: '/datastores/{datastoreName}',
      description: 'Deletes the specified data store.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        datastoreName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
      }),
    ),
  getPipelinesPipelineName: oc
    .route({
      method: 'GET',
      path: '/pipelines/{pipelineName}',
      description: 'Retrieves information about a pipeline.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        pipelineName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
      }),
    )
    .output(DescribePipelineResponseSchema),
  putPipelinesPipelineName: oc
    .route({
      method: 'PUT',
      path: '/pipelines/{pipelineName}',
      description:
        'Updates the settings of a pipeline. You must specify both a <code>channel</code> and a <code>datastore</code> activity and, optionally, as many as 23 additional activities in the <code>pipelineActivities</code> array.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        pipelineName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
        pipelineActivities: z
          .array(PipelineActivitySchema)
          .min(1)
          .max(25)
          .meta({
            description:
              '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda functions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
          }),
      }),
    ),
  deletePipelinesPipelineName: oc
    .route({
      method: 'DELETE',
      path: '/pipelines/{pipelineName}',
      description: 'Deletes the specified pipeline.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        pipelineName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
      }),
    ),
  getLogging: oc
    .route({
      method: 'GET',
      path: '/logging',
      description: 'Retrieves the current settings of the IoT Analytics logging options.',
      successDescription: 'Success',
    })
    .output(DescribeLoggingOptionsResponseSchema),
  putLogging: oc
    .route({
      method: 'PUT',
      path: '/logging',
      description:
        '<p>Sets or updates the IoT Analytics logging options.</p> <p>If you update the value of any <code>loggingOptions</code> field, it takes up to one minute for the change to take effect. Also, if you change the policy attached to the role you specified in the <code>roleArn</code> field (for example, to correct an invalid policy), it takes up to five minutes for that change to take effect. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        loggingOptions: z
          .object({
            roleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the role that grants permission to IoT Analytics to perform logging.',
                  }),
              )
              .exactOptional(),
            level: z
              .intersection(
                LoggingLevelSchema,
                z
                  .any()
                  .meta({ description: 'The logging level. Currently, only ERROR is supported.' }),
              )
              .exactOptional(),
            enabled: z
              .intersection(
                LoggingEnabledSchema,
                z.any().meta({ description: 'If true, logging is enabled for IoT Analytics.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about logging options.' }),
      }),
    ),
  getDatasetsDatasetNameContents: oc
    .route({
      method: 'GET',
      path: '/datasets/{datasetName}/contents',
      description: 'Lists information about dataset contents that have been created.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        datasetName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        scheduledOnOrAfter: z.iso.datetime({ offset: true }).exactOptional(),
        scheduledBefore: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ListDatasetContentsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags#resourceArn',
      description: 'Lists the tags (metadata) that you have assigned to the resource.',
      successDescription: 'Success',
    })
    .input(z.object({ resourceArn: z.string().min(20).max(2048) }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags#resourceArn',
      description:
        'Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string().min(20).max(2048),
        tags: z
          .array(TagSchema)
          .min(1)
          .max(50)
          .meta({ description: 'The new or modified tags for the resource.' }),
      }),
    )
    .output(TagResourceResponseSchema),
  postPipelineactivitiesRun: oc
    .route({
      method: 'POST',
      path: '/pipelineactivities/run',
      description: 'Simulates the results of running a pipeline activity on a message payload.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        pipelineActivity: z
          .object({
            channel: z
              .intersection(
                ChannelActivitySchema,
                z
                  .any()
                  .meta({ description: 'Determines the source of the messages to be processed.' }),
              )
              .exactOptional(),
            lambda: z
              .intersection(
                LambdaActivitySchema,
                z.any().meta({ description: 'Runs a Lambda function to modify the message.' }),
              )
              .exactOptional(),
            datastore: z
              .intersection(
                DatastoreActivitySchema,
                z
                  .any()
                  .meta({ description: 'Specifies where to store the processed message data.' }),
              )
              .exactOptional(),
            addAttributes: z
              .intersection(
                AddAttributesActivitySchema,
                z
                  .any()
                  .meta({
                    description:
                      'Adds other attributes based on existing attributes in the message.',
                  }),
              )
              .exactOptional(),
            removeAttributes: z
              .intersection(
                RemoveAttributesActivitySchema,
                z.any().meta({ description: 'Removes attributes from a message.' }),
              )
              .exactOptional(),
            selectAttributes: z
              .intersection(
                SelectAttributesActivitySchema,
                z
                  .any()
                  .meta({
                    description:
                      'Used to create a new message using only the specified attributes from the original message. ',
                  }),
              )
              .exactOptional(),
            filter: z
              .intersection(
                FilterActivitySchema,
                z.any().meta({ description: 'Filters a message based on its attributes.' }),
              )
              .exactOptional(),
            math: z
              .intersection(
                MathActivitySchema,
                z
                  .any()
                  .meta({
                    description:
                      "Computes an arithmetic expression using the message's attributes and adds it to the message.",
                  }),
              )
              .exactOptional(),
            deviceRegistryEnrich: z
              .intersection(
                DeviceRegistryEnrichActivitySchema,
                z
                  .any()
                  .meta({ description: 'Adds data from the IoT device registry to your message.' }),
              )
              .exactOptional(),
            deviceShadowEnrich: z
              .intersection(
                DeviceShadowEnrichActivitySchema,
                z
                  .any()
                  .meta({
                    description:
                      'Adds information from the IoT Device Shadow service to a message.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'An activity that performs a transformation on a message.' }),
        payloads: z
          .array(MessagePayloadSchema)
          .min(1)
          .max(10)
          .meta({
            description: 'The sample message payloads on which the pipeline activity is run.',
          }),
      }),
    )
    .output(RunPipelineActivityResponseSchema),
  getChannelsChannelNameSample: oc
    .route({
      method: 'GET',
      path: '/channels/{channelName}/sample',
      description:
        'Retrieves a sample of messages from the specified channel ingested during the specified timeframe. Up to 10 messages can be retrieved.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        channelName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
        maxMessages: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10),
          )
          .exactOptional(),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(SampleChannelDataResponseSchema),
  postPipelinesPipelineNameReprocessing: oc
    .route({
      method: 'POST',
      path: '/pipelines/{pipelineName}/reprocessing',
      description: 'Starts the reprocessing of raw message data through the pipeline.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        pipelineName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              '<p>The start time (inclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>startTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
          })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              '<p>The end time (exclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>endTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
          })
          .exactOptional(),
        channelMessages: z
          .object({
            s3Paths: z
              .intersection(
                S3PathChannelMessagesSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Specifies one or more keys that identify the Amazon Simple Storage Service (Amazon S3) objects that save your channel messages.</p> <p>You must use the full path for the key.</p> <p>Example path: <code>channel/mychannel/__dt=2020-02-29 00:00:00/1582940490000_1582940520000_123456789012_mychannel_0_2118.0.json.gz</code> </p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies one or more sets of channel messages.' })
          .exactOptional(),
      }),
    )
    .output(StartPipelineReprocessingResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags#resourceArn&tagKeys',
      description: 'Removes the given tags (metadata) from the resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string().min(20).max(2048),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema).min(1).max(50),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
