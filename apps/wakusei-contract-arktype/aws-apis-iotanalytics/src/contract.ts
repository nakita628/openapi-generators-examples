import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        channelName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the channel where the messages are sent.'),
        messages: type(MessageSchema)
          .array()
          .describe(
            '<p>The list of messages to be sent. Each message has the format: { "messageId": "string", "payload": "string"}.</p> <p>The field names of message payloads (data) that you send to IoT Analytics:</p> <ul> <li> <p>Must contain only alphanumeric characters and undescores (_). No other special characters are allowed.</p> </li> <li> <p>Must begin with an alphabetic character or single underscore (_).</p> </li> <li> <p>Cannot contain hyphens (-).</p> </li> <li> <p>In regular expression terms: "^[A-Za-z_]([A-Za-z0-9]*|[A-Za-z0-9][A-Za-z0-9_]*)$". </p> </li> <li> <p>Cannot be more than 255 characters.</p> </li> <li> <p>Are case insensitive. (Fields named foo and FOO in the same payload are considered duplicates.)</p> </li> </ul> <p>For example, {"temp_01": 29} or {"_temp_01": 29} are valid, but {"temp-01": 29}, {"01_temp": 29} or {"__temp_01": 29} are invalid in message payloads. </p>',
          ),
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
      type({
        pipelineName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        reprocessingId: type('string'),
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
      type({
        'nextToken?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
      type({
        channelName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the channel.'),
        'channelStorage?': type({
          'serviceManagedS3?': type(ServiceManagedChannelS3StorageSchema).and(
            type('unknown').describe(
              "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
            ),
          ),
          'customerManagedS3?': type(CustomerManagedChannelS3StorageSchema).and(
            type('unknown').describe(
              "Used to store channel data in an S3 bucket that you manage. If customer managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
            ),
          ),
        }).describe(
          "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
        ),
        'retentionPeriod?': type({
          'unlimited?': type(UnlimitedRetentionPeriodSchema).and(
            type('unknown').describe('If true, message data is kept indefinitely.'),
          ),
          'numberOfDays?': type(RetentionPeriodInDaysSchema).and(
            type('unknown').describe(
              'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
            ),
          ),
        }).describe('How long, in days, message data is kept.'),
        'tags?': type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('Metadata which can be used to manage the channel.'),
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
      type({
        'nextToken?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
      type({
        datasetName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the dataset.'),
        actions: type(type(DatasetActionSchema).array())
          .and(type('unknown[] == 1'))
          .describe('A list of actions that create the dataset contents.'),
        'triggers?': type(type(DatasetTriggerSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe(
            "A list of triggers. A trigger causes dataset contents to be populated at a specified time interval or when another dataset's contents are created. The list of triggers can be empty or contain up to five <code>DataSetTrigger</code> objects.",
          ),
        'contentDeliveryRules?': type(type(DatasetContentDeliveryRuleSchema).array())
          .and(type('0 <= unknown[] <= 20'))
          .describe(
            'When dataset contents are created, they are delivered to destinations specified here.',
          ),
        'retentionPeriod?': type({
          'unlimited?': type(UnlimitedRetentionPeriodSchema).and(
            type('unknown').describe('If true, message data is kept indefinitely.'),
          ),
          'numberOfDays?': type(RetentionPeriodInDaysSchema).and(
            type('unknown').describe(
              'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
            ),
          ),
        }).describe('How long, in days, message data is kept.'),
        'versioningConfiguration?': type({
          'unlimited?': type(UnlimitedVersioningSchema).and(
            type('unknown').describe('If true, unlimited versions of dataset contents are kept.'),
          ),
          'maxVersions?': type(MaxVersionsSchema).and(
            type('unknown').describe(
              'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
            ),
          ),
        }).describe('Information about the versioning of dataset contents.'),
        'tags?': type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('Metadata which can be used to manage the dataset.'),
        'lateDataRules?': type(type(LateDataRuleSchema).array())
          .and(type('unknown[] == 1'))
          .describe(
            'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
          ),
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
      type({
        datasetName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'versionId?': type('string')
          .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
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
      type({
        datasetName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'versionId?': type('string')
          .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe(
            'The version ID of the dataset content. To specify <code>versionId</code> for a dataset content, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
          ),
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
      type({
        datasetName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'versionId?': type('string')
          .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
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
      type({
        'nextToken?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
      type({
        datastoreName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the data store.'),
        'datastoreStorage?': type({
          'serviceManagedS3?': type(ServiceManagedDatastoreS3StorageSchema).and(
            type('unknown').describe(
              "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
            ),
          ),
          'customerManagedS3?': type(CustomerManagedDatastoreS3StorageSchema).and(
            type('unknown').describe(
              "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
            ),
          ),
          'iotSiteWiseMultiLayerStorage?': type(DatastoreIotSiteWiseMultiLayerStorageSchema).and(
            type('unknown').describe(
              " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
            ),
          ),
        }).describe(
          "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
        ),
        'retentionPeriod?': type({
          'unlimited?': type(UnlimitedRetentionPeriodSchema).and(
            type('unknown').describe('If true, message data is kept indefinitely.'),
          ),
          'numberOfDays?': type(RetentionPeriodInDaysSchema).and(
            type('unknown').describe(
              'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
            ),
          ),
        }).describe('How long, in days, message data is kept.'),
        'tags?': type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('Metadata which can be used to manage the data store.'),
        'fileFormatConfiguration?': type({
          'jsonConfiguration?': type(JsonConfigurationSchema).and(
            type('unknown').describe('Contains the configuration information of the JSON format.'),
          ),
          'parquetConfiguration?': type(ParquetConfigurationSchema).and(
            type('unknown').describe(
              'Contains the configuration information of the Parquet format.',
            ),
          ),
        }).describe(
          '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
        ),
        'datastorePartitions?': type({
          'partitions?': type(PartitionsSchema).and(
            type('unknown').describe(' A list of partition dimensions in a data store. '),
          ),
        }).describe(' Contains information about the partition dimensions in a data store. '),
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
      type({
        'nextToken?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
      type({
        pipelineName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the pipeline.'),
        pipelineActivities: type(type(PipelineActivitySchema).array())
          .and(type('1 <= unknown[] <= 25'))
          .describe(
            '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda unctions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
          ),
        'tags?': type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('Metadata which can be used to manage the pipeline.'),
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
      type({
        channelName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'includeStatistics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        channelName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'channelStorage?': type({
          'serviceManagedS3?': type(ServiceManagedChannelS3StorageSchema).and(
            type('unknown').describe(
              "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
            ),
          ),
          'customerManagedS3?': type(CustomerManagedChannelS3StorageSchema).and(
            type('unknown').describe(
              "Used to store channel data in an S3 bucket that you manage. If customer managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
            ),
          ),
        }).describe(
          "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
        ),
        'retentionPeriod?': type({
          'unlimited?': type(UnlimitedRetentionPeriodSchema).and(
            type('unknown').describe('If true, message data is kept indefinitely.'),
          ),
          'numberOfDays?': type(RetentionPeriodInDaysSchema).and(
            type('unknown').describe(
              'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
            ),
          ),
        }).describe('How long, in days, message data is kept.'),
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
      type({
        channelName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
      type({
        datasetName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
      type({
        datasetName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        actions: type(type(DatasetActionSchema).array())
          .and(type('unknown[] == 1'))
          .describe('A list of <code>DatasetAction</code> objects.'),
        'triggers?': type(type(DatasetTriggerSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe(
            'A list of <code>DatasetTrigger</code> objects. The list can be empty or can contain up to five <code>DatasetTrigger</code> objects.',
          ),
        'contentDeliveryRules?': type(type(DatasetContentDeliveryRuleSchema).array())
          .and(type('0 <= unknown[] <= 20'))
          .describe(
            'When dataset contents are created, they are delivered to destinations specified here.',
          ),
        'retentionPeriod?': type({
          'unlimited?': type(UnlimitedRetentionPeriodSchema).and(
            type('unknown').describe('If true, message data is kept indefinitely.'),
          ),
          'numberOfDays?': type(RetentionPeriodInDaysSchema).and(
            type('unknown').describe(
              'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
            ),
          ),
        }).describe('How long, in days, message data is kept.'),
        'versioningConfiguration?': type({
          'unlimited?': type(UnlimitedVersioningSchema).and(
            type('unknown').describe('If true, unlimited versions of dataset contents are kept.'),
          ),
          'maxVersions?': type(MaxVersionsSchema).and(
            type('unknown').describe(
              'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
            ),
          ),
        }).describe('Information about the versioning of dataset contents.'),
        'lateDataRules?': type(type(LateDataRuleSchema).array())
          .and(type('unknown[] == 1'))
          .describe(
            'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
          ),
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
      type({
        datasetName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
      type({
        datastoreName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'includeStatistics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        datastoreName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'retentionPeriod?': type({
          'unlimited?': type(UnlimitedRetentionPeriodSchema).and(
            type('unknown').describe('If true, message data is kept indefinitely.'),
          ),
          'numberOfDays?': type(RetentionPeriodInDaysSchema).and(
            type('unknown').describe(
              'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
            ),
          ),
        }).describe('How long, in days, message data is kept.'),
        'datastoreStorage?': type({
          'serviceManagedS3?': type(ServiceManagedDatastoreS3StorageSchema).and(
            type('unknown').describe(
              "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
            ),
          ),
          'customerManagedS3?': type(CustomerManagedDatastoreS3StorageSchema).and(
            type('unknown').describe(
              "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
            ),
          ),
          'iotSiteWiseMultiLayerStorage?': type(DatastoreIotSiteWiseMultiLayerStorageSchema).and(
            type('unknown').describe(
              " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
            ),
          ),
        }).describe(
          "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
        ),
        'fileFormatConfiguration?': type({
          'jsonConfiguration?': type(JsonConfigurationSchema).and(
            type('unknown').describe('Contains the configuration information of the JSON format.'),
          ),
          'parquetConfiguration?': type(ParquetConfigurationSchema).and(
            type('unknown').describe(
              'Contains the configuration information of the Parquet format.',
            ),
          ),
        }).describe(
          '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
        ),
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
      type({
        datastoreName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
      type({
        pipelineName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
      type({
        pipelineName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        pipelineActivities: type(type(PipelineActivitySchema).array())
          .and(type('1 <= unknown[] <= 25'))
          .describe(
            '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda functions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
          ),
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
      type({
        pipelineName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
      type({
        loggingOptions: type({
          'roleArn?': type(RoleArnSchema).and(
            type('unknown').describe(
              'The ARN of the role that grants permission to IoT Analytics to perform logging.',
            ),
          ),
          'level?': type(LoggingLevelSchema).and(
            type('unknown').describe('The logging level. Currently, only ERROR is supported.'),
          ),
          'enabled?': type(LoggingEnabledSchema).and(
            type('unknown').describe('If true, logging is enabled for IoT Analytics.'),
          ),
        }).describe('Information about logging options.'),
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
      type({
        datasetName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'nextToken?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'scheduledOnOrAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'scheduledBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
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
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        tags: type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('The new or modified tags for the resource.'),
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
      type({
        pipelineActivity: type({
          'channel?': type(ChannelActivitySchema).and(
            type('unknown').describe('Determines the source of the messages to be processed.'),
          ),
          'lambda?': type(LambdaActivitySchema).and(
            type('unknown').describe('Runs a Lambda function to modify the message.'),
          ),
          'datastore?': type(DatastoreActivitySchema).and(
            type('unknown').describe('Specifies where to store the processed message data.'),
          ),
          'addAttributes?': type(AddAttributesActivitySchema).and(
            type('unknown').describe(
              'Adds other attributes based on existing attributes in the message.',
            ),
          ),
          'removeAttributes?': type(RemoveAttributesActivitySchema).and(
            type('unknown').describe('Removes attributes from a message.'),
          ),
          'selectAttributes?': type(SelectAttributesActivitySchema).and(
            type('unknown').describe(
              'Used to create a new message using only the specified attributes from the original message. ',
            ),
          ),
          'filter?': type(FilterActivitySchema).and(
            type('unknown').describe('Filters a message based on its attributes.'),
          ),
          'math?': type(MathActivitySchema).and(
            type('unknown').describe(
              "Computes an arithmetic expression using the message's attributes and adds it to the message.",
            ),
          ),
          'deviceRegistryEnrich?': type(DeviceRegistryEnrichActivitySchema).and(
            type('unknown').describe('Adds data from the IoT device registry to your message.'),
          ),
          'deviceShadowEnrich?': type(DeviceShadowEnrichActivitySchema).and(
            type('unknown').describe(
              'Adds information from the IoT Device Shadow service to a message.',
            ),
          ),
        }).describe('An activity that performs a transformation on a message.'),
        payloads: type(type(MessagePayloadSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe('The sample message payloads on which the pipeline activity is run.'),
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
      type({
        channelName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'maxMessages?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10'),
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
      type({
        pipelineName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          '<p>The start time (inclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>startTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          '<p>The end time (exclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>endTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
        ),
        'channelMessages?': type({
          's3Paths?': type(S3PathChannelMessagesSchema).and(
            type('unknown').describe(
              '<p>Specifies one or more keys that identify the Amazon Simple Storage Service (Amazon S3) objects that save your channel messages.</p> <p>You must use the full path for the key.</p> <p>Example path: <code>channel/mychannel/__dt=2020-02-29 00:00:00/1582940490000_1582940520000_123456789012_mychannel_0_2118.0.json.gz</code> </p>',
            ),
          ),
        }).describe('Specifies one or more sets of channel messages.'),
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
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
