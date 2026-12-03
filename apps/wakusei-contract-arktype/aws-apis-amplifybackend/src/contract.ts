import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AuthResourcesSchema,
  BackendAPIAuthTypeSchema,
  BackendAPIConflictResolutionSchema,
  BackendStoragePermissionsSchema,
  CloneBackendResponseSchema,
  CreateBackendAPIResponseSchema,
  CreateBackendAuthIdentityPoolConfigSchema,
  CreateBackendAuthResponseSchema,
  CreateBackendAuthUserPoolConfigSchema,
  CreateBackendConfigResponseSchema,
  CreateBackendResponseSchema,
  CreateBackendStorageResponseSchema,
  CreateTokenResponseSchema,
  DeleteBackendAPIResponseSchema,
  DeleteBackendAuthResponseSchema,
  DeleteBackendResponseSchema,
  DeleteBackendStorageResponseSchema,
  DeleteTokenResponseSchema,
  GenerateBackendAPIModelsResponseSchema,
  GetBackendAPIModelsResponseSchema,
  GetBackendAPIResponseSchema,
  GetBackendAuthResponseSchema,
  GetBackendJobResponseSchema,
  GetBackendResponseSchema,
  GetBackendStorageResponseSchema,
  GetTokenResponseSchema,
  ImportBackendAuthResponseSchema,
  ImportBackendStorageResponseSchema,
  ListBackendJobsResponseSchema,
  ListOfBackendAPIAuthTypeSchema,
  ListS3BucketsResponseSchema,
  RemoveAllBackendsResponseSchema,
  RemoveBackendConfigResponseSchema,
  ServiceNameSchema,
  ServiceSchema,
  StringSchema,
  UpdateBackendAPIResponseSchema,
  UpdateBackendAuthIdentityPoolConfigSchema,
  UpdateBackendAuthResponseSchema,
  UpdateBackendAuthUserPoolConfigSchema,
  UpdateBackendConfigResponseSchema,
  UpdateBackendJobResponseSchema,
  UpdateBackendStorageResponseSchema,
} from './components'

export const contract = {
  postBackendAppIdEnvironmentsBackendEnvironmentNameClone: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/environments/{backendEnvironmentName}/clone',
      description: 'This operation clones an existing backend.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        backendEnvironmentName: type('string'),
        targetEnvironmentName: type('string').describe(
          'The name of the destination backend environment to be created.',
        ),
      }),
    )
    .output(CloneBackendResponseSchema),
  postBackend: oc
    .route({
      method: 'POST',
      path: '/backend',
      description:
        'This operation creates a backend for an Amplify app. Backends are automatically created at the time of app creation.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string').describe('The app ID.'),
        appName: type('string').describe('The name of the app.'),
        backendEnvironmentName: type('string').describe('The name of the backend environment.'),
        'resourceConfig?': type({}).describe(
          'Defines the resource configuration for the data model in your Amplify project.',
        ),
        'resourceName?': type('string').describe('The name of the resource.'),
      }),
    )
    .output(CreateBackendResponseSchema),
  postBackendAppIdApi: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/api',
      description: 'Creates a new backend API resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        backendEnvironmentName: type('string').describe('The name of the backend environment.'),
        resourceConfig: type({
          'AdditionalAuthTypes?': type(ListOfBackendAPIAuthTypeSchema).and(
            type('unknown').describe(
              'Additional authentication methods used to interact with your data models.',
            ),
          ),
          'ApiName?': type(StringSchema).and(
            type('unknown').describe(
              'The API name used to interact with the data model, configured as a part of your Amplify project.',
            ),
          ),
          'ConflictResolution?': type(BackendAPIConflictResolutionSchema).and(
            type('unknown').describe(
              'The conflict resolution strategy for your data stored in the data models.',
            ),
          ),
          'DefaultAuthType?': type(BackendAPIAuthTypeSchema).and(
            type('unknown').describe(
              'The default authentication type for interacting with the configured data models in your Amplify project.',
            ),
          ),
          'Service?': type(StringSchema).and(
            type('unknown').describe(
              'The service used to provision and interact with the data model.',
            ),
          ),
          'TransformSchema?': type(StringSchema).and(
            type('unknown').describe(
              'The definition of the data model in the annotated transform of the GraphQL schema.',
            ),
          ),
        }).describe(
          'The resource config for the data model, configured as a part of the Amplify project.',
        ),
        resourceName: type('string').describe('The name of this resource.'),
      }),
    )
    .output(CreateBackendAPIResponseSchema),
  postBackendAppIdAuth: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/auth',
      description: 'Creates a new backend authentication resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        backendEnvironmentName: type('string').describe('The name of the backend environment.'),
        resourceConfig: type({
          'AuthResources?': type(AuthResourcesSchema).and(
            type('unknown').describe(
              'Defines whether you want to configure only authentication or both authentication and authorization settings.',
            ),
          ),
          'IdentityPoolConfigs?': type(CreateBackendAuthIdentityPoolConfigSchema).and(
            type('unknown').describe(
              'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
            ),
          ),
          'Service?': type(ServiceSchema).and(
            type('unknown').describe(
              'Defines the service name to use when configuring an authentication resource in your Amplify project.',
            ),
          ),
          'UserPoolConfigs?': type(CreateBackendAuthUserPoolConfigSchema).and(
            type('unknown').describe(
              'Describes authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
            ),
          ),
        }).describe(
          'Defines the resource configuration when creating an auth resource in your Amplify project.',
        ),
        resourceName: type('string').describe('The name of this resource.'),
      }),
    )
    .output(CreateBackendAuthResponseSchema),
  postBackendAppIdConfig: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/config',
      description: 'Creates a config object for a backend.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        'backendManagerAppId?': type('string').describe('The app ID for the backend manager.'),
      }),
    )
    .output(CreateBackendConfigResponseSchema),
  postBackendAppIdStorage: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/storage',
      description: 'Creates a backend storage resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        backendEnvironmentName: type('string').describe('The name of the backend environment.'),
        resourceConfig: type({
          'BucketName?': type(StringSchema).and(
            type('unknown').describe('The name of the S3 bucket.'),
          ),
          'Permissions?': type(BackendStoragePermissionsSchema).and(
            type('unknown').describe('The authorization configuration for the storage S3 bucket.'),
          ),
          'ServiceName?': type(ServiceNameSchema).and(
            type('unknown').describe('The name of the storage service.'),
          ),
        }).describe('The resource configuration for creating backend storage.'),
        resourceName: type('string').describe('The name of the storage resource.'),
      }),
    )
    .output(CreateBackendStorageResponseSchema),
  postBackendAppIdChallenge: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/challenge',
      description:
        'Generates a one-time challenge code to authenticate a user into your Amplify Admin UI.',
      successDescription: 'Success',
    })
    .input(type({ appId: type('string') }))
    .output(CreateTokenResponseSchema),
  postBackendAppIdEnvironmentsBackendEnvironmentNameRemove: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/environments/{backendEnvironmentName}/remove',
      description: 'Removes an existing environment from your Amplify project.',
      successDescription: 'Success',
    })
    .input(type({ appId: type('string'), backendEnvironmentName: type('string') }))
    .output(DeleteBackendResponseSchema),
  postBackendAppIdApiBackendEnvironmentNameRemove: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/api/{backendEnvironmentName}/remove',
      description: 'Deletes an existing backend API resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        backendEnvironmentName: type('string'),
        'resourceConfig?': type({
          'AdditionalAuthTypes?': type(ListOfBackendAPIAuthTypeSchema).and(
            type('unknown').describe(
              'Additional authentication methods used to interact with your data models.',
            ),
          ),
          'ApiName?': type(StringSchema).and(
            type('unknown').describe(
              'The API name used to interact with the data model, configured as a part of your Amplify project.',
            ),
          ),
          'ConflictResolution?': type(BackendAPIConflictResolutionSchema).and(
            type('unknown').describe(
              'The conflict resolution strategy for your data stored in the data models.',
            ),
          ),
          'DefaultAuthType?': type(BackendAPIAuthTypeSchema).and(
            type('unknown').describe(
              'The default authentication type for interacting with the configured data models in your Amplify project.',
            ),
          ),
          'Service?': type(StringSchema).and(
            type('unknown').describe(
              'The service used to provision and interact with the data model.',
            ),
          ),
          'TransformSchema?': type(StringSchema).and(
            type('unknown').describe(
              'The definition of the data model in the annotated transform of the GraphQL schema.',
            ),
          ),
        }).describe(
          'The resource config for the data model, configured as a part of the Amplify project.',
        ),
        resourceName: type('string').describe('The name of this resource.'),
      }),
    )
    .output(DeleteBackendAPIResponseSchema),
  postBackendAppIdAuthBackendEnvironmentNameRemove: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/auth/{backendEnvironmentName}/remove',
      description: 'Deletes an existing backend authentication resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        backendEnvironmentName: type('string'),
        resourceName: type('string').describe('The name of this resource.'),
      }),
    )
    .output(DeleteBackendAuthResponseSchema),
  postBackendAppIdStorageBackendEnvironmentNameRemove: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/storage/{backendEnvironmentName}/remove',
      description: 'Removes the specified backend storage resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        backendEnvironmentName: type('string'),
        resourceName: type('string').describe('The name of the storage resource.'),
        serviceName: type("'S3'").describe('The name of the storage service.'),
      }),
    )
    .output(DeleteBackendStorageResponseSchema),
  postBackendAppIdChallengeSessionIdRemove: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/challenge/{sessionId}/remove',
      description: 'Deletes the challenge token based on the given appId and sessionId.',
      successDescription: 'Success',
    })
    .input(type({ appId: type('string'), sessionId: type('string') }))
    .output(DeleteTokenResponseSchema),
  postBackendAppIdApiBackendEnvironmentNameGenerateModels: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/api/{backendEnvironmentName}/generateModels',
      description: 'Generates a model schema for an existing backend API resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        backendEnvironmentName: type('string'),
        resourceName: type('string').describe('The name of this resource.'),
      }),
    )
    .output(GenerateBackendAPIModelsResponseSchema),
  postBackendAppIdDetails: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/details',
      description: 'Provides project-level details for your Amplify UI project.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        'backendEnvironmentName?': type('string').describe('The name of the backend environment.'),
      }),
    )
    .output(GetBackendResponseSchema),
  postBackendAppIdApiBackendEnvironmentNameDetails: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/api/{backendEnvironmentName}/details',
      description: 'Gets the details for a backend API.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        backendEnvironmentName: type('string'),
        'resourceConfig?': type({
          'AdditionalAuthTypes?': type(ListOfBackendAPIAuthTypeSchema).and(
            type('unknown').describe(
              'Additional authentication methods used to interact with your data models.',
            ),
          ),
          'ApiName?': type(StringSchema).and(
            type('unknown').describe(
              'The API name used to interact with the data model, configured as a part of your Amplify project.',
            ),
          ),
          'ConflictResolution?': type(BackendAPIConflictResolutionSchema).and(
            type('unknown').describe(
              'The conflict resolution strategy for your data stored in the data models.',
            ),
          ),
          'DefaultAuthType?': type(BackendAPIAuthTypeSchema).and(
            type('unknown').describe(
              'The default authentication type for interacting with the configured data models in your Amplify project.',
            ),
          ),
          'Service?': type(StringSchema).and(
            type('unknown').describe(
              'The service used to provision and interact with the data model.',
            ),
          ),
          'TransformSchema?': type(StringSchema).and(
            type('unknown').describe(
              'The definition of the data model in the annotated transform of the GraphQL schema.',
            ),
          ),
        }).describe(
          'The resource config for the data model, configured as a part of the Amplify project.',
        ),
        resourceName: type('string').describe('The name of this resource.'),
      }),
    )
    .output(GetBackendAPIResponseSchema),
  postBackendAppIdApiBackendEnvironmentNameGetModels: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/api/{backendEnvironmentName}/getModels',
      description: 'Gets a model introspection schema for an existing backend API resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        backendEnvironmentName: type('string'),
        resourceName: type('string').describe('The name of this resource.'),
      }),
    )
    .output(GetBackendAPIModelsResponseSchema),
  postBackendAppIdAuthBackendEnvironmentNameDetails: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/auth/{backendEnvironmentName}/details',
      description: 'Gets a backend auth details.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        backendEnvironmentName: type('string'),
        resourceName: type('string').describe('The name of this resource.'),
      }),
    )
    .output(GetBackendAuthResponseSchema),
  getBackendAppIdJobBackendEnvironmentNameJobId: oc
    .route({
      method: 'GET',
      path: '/backend/{appId}/job/{backendEnvironmentName}/{jobId}',
      description: 'Returns information about a specific job.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        backendEnvironmentName: type('string'),
        jobId: type('string'),
      }),
    )
    .output(GetBackendJobResponseSchema),
  postBackendAppIdJobBackendEnvironmentNameJobId: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/job/{backendEnvironmentName}/{jobId}',
      description: 'Updates a specific job.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        backendEnvironmentName: type('string'),
        jobId: type('string'),
        'operation?': type('string').describe(
          'Filters the list of response objects to include only those with the specified operation name.',
        ),
        'status?': type('string').describe(
          'Filters the list of response objects to include only those with the specified status.',
        ),
      }),
    )
    .output(UpdateBackendJobResponseSchema),
  postBackendAppIdStorageBackendEnvironmentNameDetails: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/storage/{backendEnvironmentName}/details',
      description: 'Gets details for a backend storage resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        backendEnvironmentName: type('string'),
        resourceName: type('string').describe('The name of the storage resource.'),
      }),
    )
    .output(GetBackendStorageResponseSchema),
  getBackendAppIdChallengeSessionId: oc
    .route({
      method: 'GET',
      path: '/backend/{appId}/challenge/{sessionId}',
      description: 'Gets the challenge token based on the given appId and sessionId.',
      successDescription: 'Success',
    })
    .input(type({ appId: type('string'), sessionId: type('string') }))
    .output(GetTokenResponseSchema),
  postBackendAppIdAuthBackendEnvironmentNameImport: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/auth/{backendEnvironmentName}/import',
      description: 'Imports an existing backend authentication resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        backendEnvironmentName: type('string'),
        'identityPoolId?': type('string').describe('The ID of the Amazon Cognito identity pool.'),
        nativeClientId: type('string').describe('The ID of the Amazon Cognito native client.'),
        userPoolId: type('string').describe('The ID of the Amazon Cognito user pool.'),
        webClientId: type('string').describe('The ID of the Amazon Cognito web client.'),
      }),
    )
    .output(ImportBackendAuthResponseSchema),
  postBackendAppIdStorageBackendEnvironmentNameImport: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/storage/{backendEnvironmentName}/import',
      description: 'Imports an existing backend storage resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        backendEnvironmentName: type('string'),
        'bucketName?': type('string').describe('The name of the S3 bucket.'),
        serviceName: type("'S3'").describe('The name of the storage service.'),
      }),
    )
    .output(ImportBackendStorageResponseSchema),
  postBackendAppIdJobBackendEnvironmentName: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/job/{backendEnvironmentName}',
      description: 'Lists the jobs for the backend of an Amplify app.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        backendEnvironmentName: type('string'),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        'jobId?': type('string').describe('The ID for the job.'),
        'maxResults?': type('number.integer >= 1 & number.integer <= 25').describe(
          'The maximum number of results that you want in the response.',
        ),
        'nextToken?': type('string').describe('The token for the next set of results.'),
        'operation?': type('string').describe(
          'Filters the list of response objects to include only those with the specified operation name.',
        ),
        'status?': type('string').describe(
          'Filters the list of response objects to include only those with the specified status.',
        ),
      }),
    )
    .output(ListBackendJobsResponseSchema),
  postS3Buckets: oc
    .route({
      method: 'POST',
      path: '/s3Buckets',
      description: 'The list of S3 buckets in your account.',
      successDescription: 'Success',
    })
    .input(type({ 'nextToken?': type('string').describe('Reserved for future use.') }))
    .output(ListS3BucketsResponseSchema),
  postBackendAppIdRemove: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/remove',
      description: 'Removes all backend environments from your Amplify project.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        'cleanAmplifyApp?': type('boolean').describe(
          'Cleans up the Amplify Console app if this value is set to true.',
        ),
      }),
    )
    .output(RemoveAllBackendsResponseSchema),
  postBackendAppIdConfigRemove: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/config/remove',
      description: 'Removes the AWS resources required to access the Amplify Admin UI.',
      successDescription: 'Success',
    })
    .input(type({ appId: type('string') }))
    .output(RemoveBackendConfigResponseSchema),
  postBackendAppIdApiBackendEnvironmentName: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/api/{backendEnvironmentName}',
      description: 'Updates an existing backend API resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        backendEnvironmentName: type('string'),
        'resourceConfig?': type({
          'AdditionalAuthTypes?': type(ListOfBackendAPIAuthTypeSchema).and(
            type('unknown').describe(
              'Additional authentication methods used to interact with your data models.',
            ),
          ),
          'ApiName?': type(StringSchema).and(
            type('unknown').describe(
              'The API name used to interact with the data model, configured as a part of your Amplify project.',
            ),
          ),
          'ConflictResolution?': type(BackendAPIConflictResolutionSchema).and(
            type('unknown').describe(
              'The conflict resolution strategy for your data stored in the data models.',
            ),
          ),
          'DefaultAuthType?': type(BackendAPIAuthTypeSchema).and(
            type('unknown').describe(
              'The default authentication type for interacting with the configured data models in your Amplify project.',
            ),
          ),
          'Service?': type(StringSchema).and(
            type('unknown').describe(
              'The service used to provision and interact with the data model.',
            ),
          ),
          'TransformSchema?': type(StringSchema).and(
            type('unknown').describe(
              'The definition of the data model in the annotated transform of the GraphQL schema.',
            ),
          ),
        }).describe(
          'The resource config for the data model, configured as a part of the Amplify project.',
        ),
        resourceName: type('string').describe('The name of this resource.'),
      }),
    )
    .output(UpdateBackendAPIResponseSchema),
  postBackendAppIdAuthBackendEnvironmentName: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/auth/{backendEnvironmentName}',
      description: 'Updates an existing backend authentication resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        backendEnvironmentName: type('string'),
        resourceConfig: type({
          'AuthResources?': type(AuthResourcesSchema).and(
            type('unknown').describe(
              'Defines the service name to use when configuring an authentication resource in your Amplify project.',
            ),
          ),
          'IdentityPoolConfigs?': type(UpdateBackendAuthIdentityPoolConfigSchema).and(
            type('unknown').describe(
              'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
            ),
          ),
          'Service?': type(ServiceSchema).and(
            type('unknown').describe(
              'Defines the service name to use when configuring an authentication resource in your Amplify project.',
            ),
          ),
          'UserPoolConfigs?': type(UpdateBackendAuthUserPoolConfigSchema).and(
            type('unknown').describe(
              'Describes the authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
            ),
          ),
        }).describe(
          'Defines the resource configuration when updating an authentication resource in your Amplify project.',
        ),
        resourceName: type('string').describe('The name of this resource.'),
      }),
    )
    .output(UpdateBackendAuthResponseSchema),
  postBackendAppIdConfigUpdate: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/config/update',
      description: 'Updates the AWS resources required to access the Amplify Admin UI.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        'loginAuthConfig?': type({
          'AwsCognitoIdentityPoolId?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon Cognito identity pool ID used for the Amplify Admin UI login authorization.',
            ),
          ),
          'AwsCognitoRegion?': type(StringSchema).and(
            type('unknown').describe('The AWS Region for the Amplify Admin UI login.'),
          ),
          'AwsUserPoolsId?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon Cognito user pool ID used for Amplify Admin UI login authentication.',
            ),
          ),
          'AwsUserPoolsWebClientId?': type(StringSchema).and(
            type('unknown').describe('The web client ID for the Amazon Cognito user pools.'),
          ),
        }).describe('The request object for this operation.'),
      }),
    )
    .output(UpdateBackendConfigResponseSchema),
  postBackendAppIdStorageBackendEnvironmentName: oc
    .route({
      method: 'POST',
      path: '/backend/{appId}/storage/{backendEnvironmentName}',
      description: 'Updates an existing backend storage resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        appId: type('string'),
        backendEnvironmentName: type('string'),
        resourceConfig: type({
          'Permissions?': type(BackendStoragePermissionsSchema).and(
            type('unknown').describe('The authorization configuration for the storage S3 bucket.'),
          ),
          'ServiceName?': type(ServiceNameSchema).and(
            type('unknown').describe('The name of the storage service.'),
          ),
        }).describe('The resource configuration for updating backend storage.'),
        resourceName: type('string').describe('The name of the storage resource.'),
      }),
    )
    .output(UpdateBackendStorageResponseSchema),
}
