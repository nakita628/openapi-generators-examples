import { os } from '@orpc/server'
import * as z from 'zod'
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
} from '../components'

export const postBackendAppIdEnvironmentsBackendEnvironmentNameClone = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/environments/{backendEnvironmentName}/clone',
    description: 'This operation clones an existing backend.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendEnvironmentName: z.string(),
      targetEnvironmentName: z
        .string()
        .meta({ description: 'The name of the destination backend environment to be created.' }),
    }),
  )
  .output(CloneBackendResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackend = os
  .route({
    method: 'POST',
    path: '/backend',
    description:
      'This operation creates a backend for an Amplify app. Backends are automatically created at the time of app creation.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string().meta({ description: 'The app ID.' }),
      appName: z.string().meta({ description: 'The name of the app.' }),
      backendEnvironmentName: z
        .string()
        .meta({ description: 'The name of the backend environment.' }),
      resourceConfig: z
        .object({})
        .meta({
          description:
            'Defines the resource configuration for the data model in your Amplify project.',
        })
        .exactOptional(),
      resourceName: z.string().meta({ description: 'The name of the resource.' }).exactOptional(),
    }),
  )
  .output(CreateBackendResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdApi = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/api',
    description: 'Creates a new backend API resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendEnvironmentName: z
        .string()
        .meta({ description: 'The name of the backend environment.' }),
      resourceConfig: z
        .object({
          AdditionalAuthTypes: z
            .intersection(
              ListOfBackendAPIAuthTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'Additional authentication methods used to interact with your data models.',
                }),
            )
            .exactOptional(),
          ApiName: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The API name used to interact with the data model, configured as a part of your Amplify project.',
                }),
            )
            .exactOptional(),
          ConflictResolution: z
            .intersection(
              BackendAPIConflictResolutionSchema,
              z
                .any()
                .meta({
                  description:
                    'The conflict resolution strategy for your data stored in the data models.',
                }),
            )
            .exactOptional(),
          DefaultAuthType: z
            .intersection(
              BackendAPIAuthTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'The default authentication type for interacting with the configured data models in your Amplify project.',
                }),
            )
            .exactOptional(),
          Service: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description: 'The service used to provision and interact with the data model.',
                }),
            )
            .exactOptional(),
          TransformSchema: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The definition of the data model in the annotated transform of the GraphQL schema.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The resource config for the data model, configured as a part of the Amplify project.',
        }),
      resourceName: z.string().meta({ description: 'The name of this resource.' }),
    }),
  )
  .output(CreateBackendAPIResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdAuth = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/auth',
    description: 'Creates a new backend authentication resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendEnvironmentName: z
        .string()
        .meta({ description: 'The name of the backend environment.' }),
      resourceConfig: z
        .object({
          AuthResources: z
            .intersection(
              AuthResourcesSchema,
              z
                .any()
                .meta({
                  description:
                    'Defines whether you want to configure only authentication or both authentication and authorization settings.',
                }),
            )
            .exactOptional(),
          IdentityPoolConfigs: z
            .intersection(
              CreateBackendAuthIdentityPoolConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
                }),
            )
            .exactOptional(),
          Service: z
            .intersection(
              ServiceSchema,
              z
                .any()
                .meta({
                  description:
                    'Defines the service name to use when configuring an authentication resource in your Amplify project.',
                }),
            )
            .exactOptional(),
          UserPoolConfigs: z
            .intersection(
              CreateBackendAuthUserPoolConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'Describes authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Defines the resource configuration when creating an auth resource in your Amplify project.',
        }),
      resourceName: z.string().meta({ description: 'The name of this resource.' }),
    }),
  )
  .output(CreateBackendAuthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdConfig = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/config',
    description: 'Creates a config object for a backend.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendManagerAppId: z
        .string()
        .meta({ description: 'The app ID for the backend manager.' })
        .exactOptional(),
    }),
  )
  .output(CreateBackendConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdStorage = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/storage',
    description: 'Creates a backend storage resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendEnvironmentName: z
        .string()
        .meta({ description: 'The name of the backend environment.' }),
      resourceConfig: z
        .object({
          BucketName: z
            .intersection(StringSchema, z.any().meta({ description: 'The name of the S3 bucket.' }))
            .exactOptional(),
          Permissions: z
            .intersection(
              BackendStoragePermissionsSchema,
              z
                .any()
                .meta({
                  description: 'The authorization configuration for the storage S3 bucket.',
                }),
            )
            .exactOptional(),
          ServiceName: z
            .intersection(
              ServiceNameSchema,
              z.any().meta({ description: 'The name of the storage service.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The resource configuration for creating backend storage.' }),
      resourceName: z.string().meta({ description: 'The name of the storage resource.' }),
    }),
  )
  .output(CreateBackendStorageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdChallenge = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/challenge',
    description:
      'Generates a one-time challenge code to authenticate a user into your Amplify Admin UI.',
    successDescription: 'Success',
  })
  .input(z.object({ appId: z.string() }))
  .output(CreateTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdEnvironmentsBackendEnvironmentNameRemove = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/environments/{backendEnvironmentName}/remove',
    description: 'Removes an existing environment from your Amplify project.',
    successDescription: 'Success',
  })
  .input(z.object({ appId: z.string(), backendEnvironmentName: z.string() }))
  .output(DeleteBackendResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdApiBackendEnvironmentNameRemove = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/api/{backendEnvironmentName}/remove',
    description: 'Deletes an existing backend API resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendEnvironmentName: z.string(),
      resourceConfig: z
        .object({
          AdditionalAuthTypes: z
            .intersection(
              ListOfBackendAPIAuthTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'Additional authentication methods used to interact with your data models.',
                }),
            )
            .exactOptional(),
          ApiName: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The API name used to interact with the data model, configured as a part of your Amplify project.',
                }),
            )
            .exactOptional(),
          ConflictResolution: z
            .intersection(
              BackendAPIConflictResolutionSchema,
              z
                .any()
                .meta({
                  description:
                    'The conflict resolution strategy for your data stored in the data models.',
                }),
            )
            .exactOptional(),
          DefaultAuthType: z
            .intersection(
              BackendAPIAuthTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'The default authentication type for interacting with the configured data models in your Amplify project.',
                }),
            )
            .exactOptional(),
          Service: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description: 'The service used to provision and interact with the data model.',
                }),
            )
            .exactOptional(),
          TransformSchema: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The definition of the data model in the annotated transform of the GraphQL schema.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The resource config for the data model, configured as a part of the Amplify project.',
        })
        .exactOptional(),
      resourceName: z.string().meta({ description: 'The name of this resource.' }),
    }),
  )
  .output(DeleteBackendAPIResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdAuthBackendEnvironmentNameRemove = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/auth/{backendEnvironmentName}/remove',
    description: 'Deletes an existing backend authentication resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendEnvironmentName: z.string(),
      resourceName: z.string().meta({ description: 'The name of this resource.' }),
    }),
  )
  .output(DeleteBackendAuthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdStorageBackendEnvironmentNameRemove = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/storage/{backendEnvironmentName}/remove',
    description: 'Removes the specified backend storage resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendEnvironmentName: z.string(),
      resourceName: z.string().meta({ description: 'The name of the storage resource.' }),
      serviceName: z.literal('S3').meta({ description: 'The name of the storage service.' }),
    }),
  )
  .output(DeleteBackendStorageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdChallengeSessionIdRemove = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/challenge/{sessionId}/remove',
    description: 'Deletes the challenge token based on the given appId and sessionId.',
    successDescription: 'Success',
  })
  .input(z.object({ appId: z.string(), sessionId: z.string() }))
  .output(DeleteTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdApiBackendEnvironmentNameGenerateModels = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/api/{backendEnvironmentName}/generateModels',
    description: 'Generates a model schema for an existing backend API resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendEnvironmentName: z.string(),
      resourceName: z.string().meta({ description: 'The name of this resource.' }),
    }),
  )
  .output(GenerateBackendAPIModelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdDetails = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/details',
    description: 'Provides project-level details for your Amplify UI project.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendEnvironmentName: z
        .string()
        .meta({ description: 'The name of the backend environment.' })
        .exactOptional(),
    }),
  )
  .output(GetBackendResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdApiBackendEnvironmentNameDetails = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/api/{backendEnvironmentName}/details',
    description: 'Gets the details for a backend API.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendEnvironmentName: z.string(),
      resourceConfig: z
        .object({
          AdditionalAuthTypes: z
            .intersection(
              ListOfBackendAPIAuthTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'Additional authentication methods used to interact with your data models.',
                }),
            )
            .exactOptional(),
          ApiName: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The API name used to interact with the data model, configured as a part of your Amplify project.',
                }),
            )
            .exactOptional(),
          ConflictResolution: z
            .intersection(
              BackendAPIConflictResolutionSchema,
              z
                .any()
                .meta({
                  description:
                    'The conflict resolution strategy for your data stored in the data models.',
                }),
            )
            .exactOptional(),
          DefaultAuthType: z
            .intersection(
              BackendAPIAuthTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'The default authentication type for interacting with the configured data models in your Amplify project.',
                }),
            )
            .exactOptional(),
          Service: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description: 'The service used to provision and interact with the data model.',
                }),
            )
            .exactOptional(),
          TransformSchema: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The definition of the data model in the annotated transform of the GraphQL schema.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The resource config for the data model, configured as a part of the Amplify project.',
        })
        .exactOptional(),
      resourceName: z.string().meta({ description: 'The name of this resource.' }),
    }),
  )
  .output(GetBackendAPIResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdApiBackendEnvironmentNameGetModels = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/api/{backendEnvironmentName}/getModels',
    description: 'Gets a model introspection schema for an existing backend API resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendEnvironmentName: z.string(),
      resourceName: z.string().meta({ description: 'The name of this resource.' }),
    }),
  )
  .output(GetBackendAPIModelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdAuthBackendEnvironmentNameDetails = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/auth/{backendEnvironmentName}/details',
    description: 'Gets a backend auth details.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendEnvironmentName: z.string(),
      resourceName: z.string().meta({ description: 'The name of this resource.' }),
    }),
  )
  .output(GetBackendAuthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBackendAppIdJobBackendEnvironmentNameJobId = os
  .route({
    method: 'GET',
    path: '/backend/{appId}/job/{backendEnvironmentName}/{jobId}',
    description: 'Returns information about a specific job.',
    successDescription: 'Success',
  })
  .input(z.object({ appId: z.string(), backendEnvironmentName: z.string(), jobId: z.string() }))
  .output(GetBackendJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdJobBackendEnvironmentNameJobId = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/job/{backendEnvironmentName}/{jobId}',
    description: 'Updates a specific job.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendEnvironmentName: z.string(),
      jobId: z.string(),
      operation: z
        .string()
        .meta({
          description:
            'Filters the list of response objects to include only those with the specified operation name.',
        })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'Filters the list of response objects to include only those with the specified status.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateBackendJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdStorageBackendEnvironmentNameDetails = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/storage/{backendEnvironmentName}/details',
    description: 'Gets details for a backend storage resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendEnvironmentName: z.string(),
      resourceName: z.string().meta({ description: 'The name of the storage resource.' }),
    }),
  )
  .output(GetBackendStorageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBackendAppIdChallengeSessionId = os
  .route({
    method: 'GET',
    path: '/backend/{appId}/challenge/{sessionId}',
    description: 'Gets the challenge token based on the given appId and sessionId.',
    successDescription: 'Success',
  })
  .input(z.object({ appId: z.string(), sessionId: z.string() }))
  .output(GetTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdAuthBackendEnvironmentNameImport = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/auth/{backendEnvironmentName}/import',
    description: 'Imports an existing backend authentication resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendEnvironmentName: z.string(),
      identityPoolId: z
        .string()
        .meta({ description: 'The ID of the Amazon Cognito identity pool.' })
        .exactOptional(),
      nativeClientId: z
        .string()
        .meta({ description: 'The ID of the Amazon Cognito native client.' }),
      userPoolId: z.string().meta({ description: 'The ID of the Amazon Cognito user pool.' }),
      webClientId: z.string().meta({ description: 'The ID of the Amazon Cognito web client.' }),
    }),
  )
  .output(ImportBackendAuthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdStorageBackendEnvironmentNameImport = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/storage/{backendEnvironmentName}/import',
    description: 'Imports an existing backend storage resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendEnvironmentName: z.string(),
      bucketName: z.string().meta({ description: 'The name of the S3 bucket.' }).exactOptional(),
      serviceName: z.literal('S3').meta({ description: 'The name of the storage service.' }),
    }),
  )
  .output(ImportBackendStorageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdJobBackendEnvironmentName = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/job/{backendEnvironmentName}',
    description: 'Lists the jobs for the backend of an Amplify app.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendEnvironmentName: z.string(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      jobId: z.string().meta({ description: 'The ID for the job.' }).exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(25)
        .meta({ description: 'The maximum number of results that you want in the response.' })
        .exactOptional(),
      nextToken: z
        .string()
        .meta({ description: 'The token for the next set of results.' })
        .exactOptional(),
      operation: z
        .string()
        .meta({
          description:
            'Filters the list of response objects to include only those with the specified operation name.',
        })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'Filters the list of response objects to include only those with the specified status.',
        })
        .exactOptional(),
    }),
  )
  .output(ListBackendJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdRemove = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/remove',
    description: 'Removes all backend environments from your Amplify project.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      cleanAmplifyApp: z
        .boolean()
        .meta({ description: 'Cleans up the Amplify Console app if this value is set to true.' })
        .exactOptional(),
    }),
  )
  .output(RemoveAllBackendsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdConfigRemove = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/config/remove',
    description: 'Removes the AWS resources required to access the Amplify Admin UI.',
    successDescription: 'Success',
  })
  .input(z.object({ appId: z.string() }))
  .output(RemoveBackendConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdApiBackendEnvironmentName = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/api/{backendEnvironmentName}',
    description: 'Updates an existing backend API resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendEnvironmentName: z.string(),
      resourceConfig: z
        .object({
          AdditionalAuthTypes: z
            .intersection(
              ListOfBackendAPIAuthTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'Additional authentication methods used to interact with your data models.',
                }),
            )
            .exactOptional(),
          ApiName: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The API name used to interact with the data model, configured as a part of your Amplify project.',
                }),
            )
            .exactOptional(),
          ConflictResolution: z
            .intersection(
              BackendAPIConflictResolutionSchema,
              z
                .any()
                .meta({
                  description:
                    'The conflict resolution strategy for your data stored in the data models.',
                }),
            )
            .exactOptional(),
          DefaultAuthType: z
            .intersection(
              BackendAPIAuthTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'The default authentication type for interacting with the configured data models in your Amplify project.',
                }),
            )
            .exactOptional(),
          Service: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description: 'The service used to provision and interact with the data model.',
                }),
            )
            .exactOptional(),
          TransformSchema: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The definition of the data model in the annotated transform of the GraphQL schema.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The resource config for the data model, configured as a part of the Amplify project.',
        })
        .exactOptional(),
      resourceName: z.string().meta({ description: 'The name of this resource.' }),
    }),
  )
  .output(UpdateBackendAPIResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdAuthBackendEnvironmentName = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/auth/{backendEnvironmentName}',
    description: 'Updates an existing backend authentication resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendEnvironmentName: z.string(),
      resourceConfig: z
        .object({
          AuthResources: z
            .intersection(
              AuthResourcesSchema,
              z
                .any()
                .meta({
                  description:
                    'Defines the service name to use when configuring an authentication resource in your Amplify project.',
                }),
            )
            .exactOptional(),
          IdentityPoolConfigs: z
            .intersection(
              UpdateBackendAuthIdentityPoolConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
                }),
            )
            .exactOptional(),
          Service: z
            .intersection(
              ServiceSchema,
              z
                .any()
                .meta({
                  description:
                    'Defines the service name to use when configuring an authentication resource in your Amplify project.',
                }),
            )
            .exactOptional(),
          UserPoolConfigs: z
            .intersection(
              UpdateBackendAuthUserPoolConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'Describes the authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Defines the resource configuration when updating an authentication resource in your Amplify project.',
        }),
      resourceName: z.string().meta({ description: 'The name of this resource.' }),
    }),
  )
  .output(UpdateBackendAuthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdConfigUpdate = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/config/update',
    description: 'Updates the AWS resources required to access the Amplify Admin UI.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      loginAuthConfig: z
        .object({
          AwsCognitoIdentityPoolId: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Cognito identity pool ID used for the Amplify Admin UI login authorization.',
                }),
            )
            .exactOptional(),
          AwsCognitoRegion: z
            .intersection(
              StringSchema,
              z.any().meta({ description: 'The AWS Region for the Amplify Admin UI login.' }),
            )
            .exactOptional(),
          AwsUserPoolsId: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Cognito user pool ID used for Amplify Admin UI login authentication.',
                }),
            )
            .exactOptional(),
          AwsUserPoolsWebClientId: z
            .intersection(
              StringSchema,
              z.any().meta({ description: 'The web client ID for the Amazon Cognito user pools.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The request object for this operation.' })
        .exactOptional(),
    }),
  )
  .output(UpdateBackendConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackendAppIdStorageBackendEnvironmentName = os
  .route({
    method: 'POST',
    path: '/backend/{appId}/storage/{backendEnvironmentName}',
    description: 'Updates an existing backend storage resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      appId: z.string(),
      backendEnvironmentName: z.string(),
      resourceConfig: z
        .object({
          Permissions: z
            .intersection(
              BackendStoragePermissionsSchema,
              z
                .any()
                .meta({
                  description: 'The authorization configuration for the storage S3 bucket.',
                }),
            )
            .exactOptional(),
          ServiceName: z
            .intersection(
              ServiceNameSchema,
              z.any().meta({ description: 'The name of the storage service.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The resource configuration for updating backend storage.' }),
      resourceName: z.string().meta({ description: 'The name of the storage resource.' }),
    }),
  )
  .output(UpdateBackendStorageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
