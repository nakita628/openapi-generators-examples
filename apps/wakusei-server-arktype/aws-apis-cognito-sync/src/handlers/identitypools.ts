import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ApplicationArnListSchema,
  AssumeRoleArnSchema,
  BulkPublishResponseSchema,
  DeleteDatasetResponseSchema,
  DescribeDatasetResponseSchema,
  DescribeIdentityPoolUsageResponseSchema,
  DescribeIdentityUsageResponseSchema,
  GetBulkPublishDetailsResponseSchema,
  GetCognitoEventsResponseSchema,
  GetIdentityPoolConfigurationResponseSchema,
  LambdaFunctionArnSchema,
  ListDatasetsResponseSchema,
  ListIdentityPoolUsageResponseSchema,
  ListRecordsResponseSchema,
  RecordPatchSchema,
  RegisterDeviceResponseSchema,
  SetIdentityPoolConfigurationResponseSchema,
  StreamNameSchema,
  StreamingStatusSchema,
  SubscribeToDatasetResponseSchema,
  UnsubscribeFromDatasetResponseSchema,
  UpdateRecordsResponseSchema,
} from '../components'

export const postIdentitypoolsIdentityPoolIdBulkpublish = os
  .route({
    method: 'POST',
    path: '/identitypools/{IdentityPoolId}/bulkpublish',
    description:
      '<p>Initiates a bulk publish of all existing datasets for an Identity Pool to the configured stream. Customers are limited to one successful bulk publish per 24 hours. Bulk publish is an asynchronous request, customers can see the status of the request via the GetBulkPublishDetails operation.</p><p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      IdentityPoolId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
    }),
  )
  .output(BulkPublishResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName = os
  .route({
    method: 'GET',
    path: '/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}',
    description:
      '<p>Gets meta data about a dataset by identity and dataset name. With Amazon Cognito Sync, each identity has access only to its own data. Thus, the credentials used to make this API call need to have access to the identity data.</p> <p>This API can be called with temporary user credentials provided by Cognito Identity or with developer credentials. You should use Cognito Identity credentials to make this API call.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      IdentityPoolId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      IdentityId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      DatasetName: type('string')
        .and(/[a-zA-Z0-9_.:-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(DescribeDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName = os
  .route({
    method: 'POST',
    path: '/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}',
    description:
      '<p>Posts updates to records and adds and deletes records for a dataset and user.</p> <p>The sync count in the record patch is your last known sync count for that record. The server will reject an UpdateRecords request with a ResourceConflictException if you try to patch a record with a new value but a stale sync count.</p><p>For example, if the sync count on the server is 5 for a key called highScore and you try and submit a new highScore with sync count of 4, the request will be rejected. To obtain the current sync count for a record, call ListRecords. On a successful update of the record, the response returns the new sync count for that record. You should present that sync count the next time you try to update that same record. When the record does not exist, specify the sync count as 0.</p> <p>This API can be called with temporary user credentials provided by Cognito Identity or with developer credentials.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      IdentityPoolId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      IdentityId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      DatasetName: type('string')
        .and(/[a-zA-Z0-9_.:-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'DeviceId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The unique ID generated for this device by Cognito.'),
      'RecordPatches?': type(RecordPatchSchema).array().describe('A list of patch operations.'),
      SyncSessionToken: type('string').describe(
        'The SyncSessionToken returned by a previous call to ListRecords for this dataset and identity.',
      ),
    }),
  )
  .output(UpdateRecordsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName = os
  .route({
    method: 'DELETE',
    path: '/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}',
    description:
      "<p>Deletes the specific dataset. The dataset will be deleted permanently, and the action can't be undone. Datasets that this dataset was merged with will no longer report the merge. Any subsequent operation on this dataset will result in a ResourceNotFoundException.</p> <p>This API can be called with temporary user credentials provided by Cognito Identity or with developer credentials.</p>",
    successDescription: 'Success',
  })
  .input(
    type({
      IdentityPoolId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      IdentityId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      DatasetName: type('string')
        .and(/[a-zA-Z0-9_.:-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(DeleteDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentitypoolsIdentityPoolId = os
  .route({
    method: 'GET',
    path: '/identitypools/{IdentityPoolId}',
    description:
      '<p>Gets usage details (for example, data storage) about a particular identity pool.</p> <p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      IdentityPoolId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
    }),
  )
  .output(DescribeIdentityPoolUsageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentitypoolsIdentityPoolIdIdentitiesIdentityId = os
  .route({
    method: 'GET',
    path: '/identitypools/{IdentityPoolId}/identities/{IdentityId}',
    description:
      '<p>Gets usage information for an identity, including number of datasets and data usage.</p> <p>This API can be called with temporary user credentials provided by Cognito Identity or with developer credentials.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      IdentityPoolId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      IdentityId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
    }),
  )
  .output(DescribeIdentityUsageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentitypoolsIdentityPoolIdGetBulkPublishDetails = os
  .route({
    method: 'POST',
    path: '/identitypools/{IdentityPoolId}/getBulkPublishDetails',
    description:
      '<p>Get the status of the last BulkPublish operation for an identity pool.</p><p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      IdentityPoolId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
    }),
  )
  .output(GetBulkPublishDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentitypoolsIdentityPoolIdEvents = os
  .route({
    method: 'GET',
    path: '/identitypools/{IdentityPoolId}/events',
    description:
      '<p>Gets the events and the corresponding Lambda functions associated with an identity pool.</p><p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      IdentityPoolId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
    }),
  )
  .output(GetCognitoEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentitypoolsIdentityPoolIdEvents = os
  .route({
    method: 'POST',
    path: '/identitypools/{IdentityPoolId}/events',
    description:
      '<p>Sets the AWS Lambda function for a given event type for an identity pool. This request only updates the key/value pair specified. Other key/values pairs are not updated. To remove a key value pair, pass a empty value for the particular key.</p><p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      IdentityPoolId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      Events: type({ '[string]': LambdaFunctionArnSchema }).describe('The events to configure'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentitypoolsIdentityPoolIdConfiguration = os
  .route({
    method: 'GET',
    path: '/identitypools/{IdentityPoolId}/configuration',
    description:
      '<p>Gets the configuration settings of an identity pool.</p><p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      IdentityPoolId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
    }),
  )
  .output(GetIdentityPoolConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentitypoolsIdentityPoolIdConfiguration = os
  .route({
    method: 'POST',
    path: '/identitypools/{IdentityPoolId}/configuration',
    description:
      '<p>Sets the necessary configuration for push sync.</p><p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      IdentityPoolId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      'PushSync?': type({
        'ApplicationArns?': type(ApplicationArnListSchema).and(
          type('unknown').describe(
            'List of SNS platform application ARNs that could be used by clients.',
          ),
        ),
        'RoleArn?': type(AssumeRoleArnSchema).and(
          type('unknown').describe(
            'A role configured to allow Cognito to call SNS on behalf of the developer.',
          ),
        ),
      }).describe('Configuration options to be applied to the identity pool.'),
      'CognitoStreams?': type({
        'StreamName?': type(StreamNameSchema).and(
          type('unknown').describe(
            'The name of the Cognito stream to receive updates. This stream must be in the developers account and in the same region as the identity pool.',
          ),
        ),
        'RoleArn?': type(AssumeRoleArnSchema).and(
          type('unknown').describe(
            'The ARN of the role Amazon Cognito can assume in order to publish to the stream. This role must grant access to Amazon Cognito (cognito-sync) to invoke PutRecord on your Cognito stream.',
          ),
        ),
        'StreamingStatus?': type(StreamingStatusSchema).and(
          type('unknown').describe(
            'Status of the Cognito streams. Valid values are: <p>ENABLED - Streaming of updates to identity pool is enabled.</p> <p>DISABLED - Streaming of updates to identity pool is disabled. Bulk publish will also fail if StreamingStatus is DISABLED.</p>',
          ),
        ),
      }).describe('Configuration options for configure Cognito streams.'),
    }),
  )
  .output(SetIdentityPoolConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasets = os
  .route({
    method: 'GET',
    path: '/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets',
    description:
      '<p>Lists datasets for an identity. With Amazon Cognito Sync, each identity has access only to its own data. Thus, the credentials used to make this API call need to have access to the identity data.</p> <p>ListDatasets can be called with temporary user credentials provided by Cognito Identity or with developer credentials. You should use the Cognito Identity credentials to make this API call.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      IdentityPoolId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      IdentityId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      'nextToken?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ListDatasetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentitypools = os
  .route({
    method: 'GET',
    path: '/identitypools',
    description:
      '<p>Gets a list of identity pools registered with Cognito.</p> <p>ListIdentityPoolUsage can only be called with developer credentials. You cannot make this API call with the temporary user credentials provided by Cognito Identity.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ListIdentityPoolUsageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecords = os
  .route({
    method: 'GET',
    path: '/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}/records',
    description:
      '<p>Gets paginated records, optionally changed after a particular sync count for a dataset and identity. With Amazon Cognito Sync, each identity has access only to its own data. Thus, the credentials used to make this API call need to have access to the identity data.</p> <p>ListRecords can be called with temporary user credentials provided by Cognito Identity or with developer credentials. You should use Cognito Identity credentials to make this API call.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      IdentityPoolId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      IdentityId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      DatasetName: type('string')
        .and(/[a-zA-Z0-9_.:-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'lastSyncCount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'nextToken?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'syncSessionToken?': type('string'),
    }),
  )
  .output(ListRecordsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentitypoolsIdentityPoolIdIdentityIdentityIdDevice = os
  .route({
    method: 'POST',
    path: '/identitypools/{IdentityPoolId}/identity/{IdentityId}/device',
    description:
      '<p>Registers a device to receive push sync notifications.</p><p>This API can only be called with temporary credentials provided by Cognito Identity. You cannot call this API with developer credentials.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      IdentityPoolId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      IdentityId: type('string')
        .and(/[\w-]+:[0-9a-f-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      Platform: type("'APNS' | 'APNS_SANDBOX' | 'GCM' | 'ADM'").describe(
        'The SNS platform type (e.g. GCM, SDM, APNS, APNS_SANDBOX).',
      ),
      Token: type('string').describe('The push token.'),
    }),
  )
  .output(RegisterDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceId =
  os
    .route({
      method: 'POST',
      path: '/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}/subscriptions/{DeviceId}',
      description:
        '<p>Subscribes to receive notifications when a dataset is modified by another device.</p><p>This API can only be called with temporary credentials provided by Cognito Identity. You cannot call this API with developer credentials.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        IdentityId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        DatasetName: type('string')
          .and(/[a-zA-Z0-9_.:-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        DeviceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(SubscribeToDatasetResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceId =
  os
    .route({
      method: 'DELETE',
      path: '/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}/subscriptions/{DeviceId}',
      description:
        '<p>Unsubscribes from receiving notifications when a dataset is modified by another device.</p><p>This API can only be called with temporary credentials provided by Cognito Identity. You cannot call this API with developer credentials.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        IdentityId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        DatasetName: type('string')
          .and(/[a-zA-Z0-9_.:-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        DeviceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(UnsubscribeFromDatasetResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
