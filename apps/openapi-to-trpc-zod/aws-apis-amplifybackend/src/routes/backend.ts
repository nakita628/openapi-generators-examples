import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const backendRouter = t.router({
  postBackendAppIdEnvironmentsBackendEnvironmentNameClone: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackend: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdApi: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdAuth: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdConfig: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdStorage: t.procedure
    .input(
      z.object({
        appId: z.string(),
        backendEnvironmentName: z
          .string()
          .meta({ description: 'The name of the backend environment.' }),
        resourceConfig: z
          .object({
            BucketName: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The name of the S3 bucket.' }),
              )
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdChallenge: t.procedure
    .input(z.object({ appId: z.string() }))
    .output(CreateTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdEnvironmentsBackendEnvironmentNameRemove: t.procedure
    .input(z.object({ appId: z.string(), backendEnvironmentName: z.string() }))
    .output(DeleteBackendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdApiBackendEnvironmentNameRemove: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdAuthBackendEnvironmentNameRemove: t.procedure
    .input(
      z.object({
        appId: z.string(),
        backendEnvironmentName: z.string(),
        resourceName: z.string().meta({ description: 'The name of this resource.' }),
      }),
    )
    .output(DeleteBackendAuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdStorageBackendEnvironmentNameRemove: t.procedure
    .input(
      z.object({
        appId: z.string(),
        backendEnvironmentName: z.string(),
        resourceName: z.string().meta({ description: 'The name of the storage resource.' }),
        serviceName: z.literal('S3').meta({ description: 'The name of the storage service.' }),
      }),
    )
    .output(DeleteBackendStorageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdChallengeSessionIdRemove: t.procedure
    .input(z.object({ appId: z.string(), sessionId: z.string() }))
    .output(DeleteTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdApiBackendEnvironmentNameGenerateModels: t.procedure
    .input(
      z.object({
        appId: z.string(),
        backendEnvironmentName: z.string(),
        resourceName: z.string().meta({ description: 'The name of this resource.' }),
      }),
    )
    .output(GenerateBackendAPIModelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdDetails: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdApiBackendEnvironmentNameDetails: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdApiBackendEnvironmentNameGetModels: t.procedure
    .input(
      z.object({
        appId: z.string(),
        backendEnvironmentName: z.string(),
        resourceName: z.string().meta({ description: 'The name of this resource.' }),
      }),
    )
    .output(GetBackendAPIModelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdAuthBackendEnvironmentNameDetails: t.procedure
    .input(
      z.object({
        appId: z.string(),
        backendEnvironmentName: z.string(),
        resourceName: z.string().meta({ description: 'The name of this resource.' }),
      }),
    )
    .output(GetBackendAuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackendAppIdJobBackendEnvironmentNameJobId: t.procedure
    .input(z.object({ appId: z.string(), backendEnvironmentName: z.string(), jobId: z.string() }))
    .output(GetBackendJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdJobBackendEnvironmentNameJobId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdStorageBackendEnvironmentNameDetails: t.procedure
    .input(
      z.object({
        appId: z.string(),
        backendEnvironmentName: z.string(),
        resourceName: z.string().meta({ description: 'The name of the storage resource.' }),
      }),
    )
    .output(GetBackendStorageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackendAppIdChallengeSessionId: t.procedure
    .input(z.object({ appId: z.string(), sessionId: z.string() }))
    .output(GetTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdAuthBackendEnvironmentNameImport: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdStorageBackendEnvironmentNameImport: t.procedure
    .input(
      z.object({
        appId: z.string(),
        backendEnvironmentName: z.string(),
        bucketName: z.string().meta({ description: 'The name of the S3 bucket.' }).exactOptional(),
        serviceName: z.literal('S3').meta({ description: 'The name of the storage service.' }),
      }),
    )
    .output(ImportBackendStorageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdJobBackendEnvironmentName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdRemove: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdConfigRemove: t.procedure
    .input(z.object({ appId: z.string() }))
    .output(RemoveBackendConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdApiBackendEnvironmentName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdAuthBackendEnvironmentName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdConfigUpdate: t.procedure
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
                z
                  .any()
                  .meta({ description: 'The web client ID for the Amazon Cognito user pools.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The request object for this operation.' })
          .exactOptional(),
      }),
    )
    .output(UpdateBackendConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdStorageBackendEnvironmentName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
