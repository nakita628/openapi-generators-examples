import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        appId: v.string(),
        backendEnvironmentName: v.string(),
        targetEnvironmentName: v.pipe(
          v.string(),
          v.description('The name of the destination backend environment to be created.'),
        ),
      }),
    )
    .output(CloneBackendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackend: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.string(), v.description('The app ID.')),
        appName: v.pipe(v.string(), v.description('The name of the app.')),
        backendEnvironmentName: v.pipe(
          v.string(),
          v.description('The name of the backend environment.'),
        ),
        resourceConfig: v.optional(
          v.pipe(
            v.partial(v.object({})),
            v.description(
              'Defines the resource configuration for the data model in your Amplify project.',
            ),
          ),
        ),
        resourceName: v.optional(v.pipe(v.string(), v.description('The name of the resource.'))),
      }),
    )
    .output(CreateBackendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdApi: t.procedure
    .input(
      v.object({
        appId: v.string(),
        backendEnvironmentName: v.pipe(
          v.string(),
          v.description('The name of the backend environment.'),
        ),
        resourceConfig: v.pipe(
          v.partial(
            v.object({
              AdditionalAuthTypes: v.intersect([
                ListOfBackendAPIAuthTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Additional authentication methods used to interact with your data models.',
                  ),
                ),
              ]),
              ApiName: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The API name used to interact with the data model, configured as a part of your Amplify project.',
                  ),
                ),
              ]),
              ConflictResolution: v.intersect([
                BackendAPIConflictResolutionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The conflict resolution strategy for your data stored in the data models.',
                  ),
                ),
              ]),
              DefaultAuthType: v.intersect([
                BackendAPIAuthTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The default authentication type for interacting with the configured data models in your Amplify project.',
                  ),
                ),
              ]),
              Service: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description('The service used to provision and interact with the data model.'),
                ),
              ]),
              TransformSchema: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The definition of the data model in the annotated transform of the GraphQL schema.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The resource config for the data model, configured as a part of the Amplify project.',
          ),
        ),
        resourceName: v.pipe(v.string(), v.description('The name of this resource.')),
      }),
    )
    .output(CreateBackendAPIResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdAuth: t.procedure
    .input(
      v.object({
        appId: v.string(),
        backendEnvironmentName: v.pipe(
          v.string(),
          v.description('The name of the backend environment.'),
        ),
        resourceConfig: v.pipe(
          v.partial(
            v.object({
              AuthResources: v.intersect([
                AuthResourcesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Defines whether you want to configure only authentication or both authentication and authorization settings.',
                  ),
                ),
              ]),
              IdentityPoolConfigs: v.intersect([
                CreateBackendAuthIdentityPoolConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
                  ),
                ),
              ]),
              Service: v.intersect([
                ServiceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Defines the service name to use when configuring an authentication resource in your Amplify project.',
                  ),
                ),
              ]),
              UserPoolConfigs: v.intersect([
                CreateBackendAuthUserPoolConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Describes authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Defines the resource configuration when creating an auth resource in your Amplify project.',
          ),
        ),
        resourceName: v.pipe(v.string(), v.description('The name of this resource.')),
      }),
    )
    .output(CreateBackendAuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdConfig: t.procedure
    .input(
      v.object({
        appId: v.string(),
        backendManagerAppId: v.optional(
          v.pipe(v.string(), v.description('The app ID for the backend manager.')),
        ),
      }),
    )
    .output(CreateBackendConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdStorage: t.procedure
    .input(
      v.object({
        appId: v.string(),
        backendEnvironmentName: v.pipe(
          v.string(),
          v.description('The name of the backend environment.'),
        ),
        resourceConfig: v.pipe(
          v.partial(
            v.object({
              BucketName: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The name of the S3 bucket.')),
              ]),
              Permissions: v.intersect([
                BackendStoragePermissionsSchema,
                v.pipe(
                  v.any(),
                  v.description('The authorization configuration for the storage S3 bucket.'),
                ),
              ]),
              ServiceName: v.intersect([
                ServiceNameSchema,
                v.pipe(v.any(), v.description('The name of the storage service.')),
              ]),
            }),
          ),
          v.description('The resource configuration for creating backend storage.'),
        ),
        resourceName: v.pipe(v.string(), v.description('The name of the storage resource.')),
      }),
    )
    .output(CreateBackendStorageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdChallenge: t.procedure
    .input(v.object({ appId: v.string() }))
    .output(CreateTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdEnvironmentsBackendEnvironmentNameRemove: t.procedure
    .input(v.object({ appId: v.string(), backendEnvironmentName: v.string() }))
    .output(DeleteBackendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdApiBackendEnvironmentNameRemove: t.procedure
    .input(
      v.object({
        appId: v.string(),
        backendEnvironmentName: v.string(),
        resourceConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AdditionalAuthTypes: v.intersect([
                  ListOfBackendAPIAuthTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Additional authentication methods used to interact with your data models.',
                    ),
                  ),
                ]),
                ApiName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The API name used to interact with the data model, configured as a part of your Amplify project.',
                    ),
                  ),
                ]),
                ConflictResolution: v.intersect([
                  BackendAPIConflictResolutionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The conflict resolution strategy for your data stored in the data models.',
                    ),
                  ),
                ]),
                DefaultAuthType: v.intersect([
                  BackendAPIAuthTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The default authentication type for interacting with the configured data models in your Amplify project.',
                    ),
                  ),
                ]),
                Service: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The service used to provision and interact with the data model.',
                    ),
                  ),
                ]),
                TransformSchema: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The definition of the data model in the annotated transform of the GraphQL schema.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The resource config for the data model, configured as a part of the Amplify project.',
            ),
          ),
        ),
        resourceName: v.pipe(v.string(), v.description('The name of this resource.')),
      }),
    )
    .output(DeleteBackendAPIResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdAuthBackendEnvironmentNameRemove: t.procedure
    .input(
      v.object({
        appId: v.string(),
        backendEnvironmentName: v.string(),
        resourceName: v.pipe(v.string(), v.description('The name of this resource.')),
      }),
    )
    .output(DeleteBackendAuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdStorageBackendEnvironmentNameRemove: t.procedure
    .input(
      v.object({
        appId: v.string(),
        backendEnvironmentName: v.string(),
        resourceName: v.pipe(v.string(), v.description('The name of the storage resource.')),
        serviceName: v.pipe(v.literal('S3'), v.description('The name of the storage service.')),
      }),
    )
    .output(DeleteBackendStorageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdChallengeSessionIdRemove: t.procedure
    .input(v.object({ appId: v.string(), sessionId: v.string() }))
    .output(DeleteTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdApiBackendEnvironmentNameGenerateModels: t.procedure
    .input(
      v.object({
        appId: v.string(),
        backendEnvironmentName: v.string(),
        resourceName: v.pipe(v.string(), v.description('The name of this resource.')),
      }),
    )
    .output(GenerateBackendAPIModelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdDetails: t.procedure
    .input(
      v.object({
        appId: v.string(),
        backendEnvironmentName: v.optional(
          v.pipe(v.string(), v.description('The name of the backend environment.')),
        ),
      }),
    )
    .output(GetBackendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdApiBackendEnvironmentNameDetails: t.procedure
    .input(
      v.object({
        appId: v.string(),
        backendEnvironmentName: v.string(),
        resourceConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AdditionalAuthTypes: v.intersect([
                  ListOfBackendAPIAuthTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Additional authentication methods used to interact with your data models.',
                    ),
                  ),
                ]),
                ApiName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The API name used to interact with the data model, configured as a part of your Amplify project.',
                    ),
                  ),
                ]),
                ConflictResolution: v.intersect([
                  BackendAPIConflictResolutionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The conflict resolution strategy for your data stored in the data models.',
                    ),
                  ),
                ]),
                DefaultAuthType: v.intersect([
                  BackendAPIAuthTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The default authentication type for interacting with the configured data models in your Amplify project.',
                    ),
                  ),
                ]),
                Service: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The service used to provision and interact with the data model.',
                    ),
                  ),
                ]),
                TransformSchema: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The definition of the data model in the annotated transform of the GraphQL schema.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The resource config for the data model, configured as a part of the Amplify project.',
            ),
          ),
        ),
        resourceName: v.pipe(v.string(), v.description('The name of this resource.')),
      }),
    )
    .output(GetBackendAPIResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdApiBackendEnvironmentNameGetModels: t.procedure
    .input(
      v.object({
        appId: v.string(),
        backendEnvironmentName: v.string(),
        resourceName: v.pipe(v.string(), v.description('The name of this resource.')),
      }),
    )
    .output(GetBackendAPIModelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdAuthBackendEnvironmentNameDetails: t.procedure
    .input(
      v.object({
        appId: v.string(),
        backendEnvironmentName: v.string(),
        resourceName: v.pipe(v.string(), v.description('The name of this resource.')),
      }),
    )
    .output(GetBackendAuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackendAppIdJobBackendEnvironmentNameJobId: t.procedure
    .input(v.object({ appId: v.string(), backendEnvironmentName: v.string(), jobId: v.string() }))
    .output(GetBackendJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdJobBackendEnvironmentNameJobId: t.procedure
    .input(
      v.object({
        appId: v.string(),
        backendEnvironmentName: v.string(),
        jobId: v.string(),
        operation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filters the list of response objects to include only those with the specified operation name.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filters the list of response objects to include only those with the specified status.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateBackendJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdStorageBackendEnvironmentNameDetails: t.procedure
    .input(
      v.object({
        appId: v.string(),
        backendEnvironmentName: v.string(),
        resourceName: v.pipe(v.string(), v.description('The name of the storage resource.')),
      }),
    )
    .output(GetBackendStorageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackendAppIdChallengeSessionId: t.procedure
    .input(v.object({ appId: v.string(), sessionId: v.string() }))
    .output(GetTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdAuthBackendEnvironmentNameImport: t.procedure
    .input(
      v.object({
        appId: v.string(),
        backendEnvironmentName: v.string(),
        identityPoolId: v.optional(
          v.pipe(v.string(), v.description('The ID of the Amazon Cognito identity pool.')),
        ),
        nativeClientId: v.pipe(
          v.string(),
          v.description('The ID of the Amazon Cognito native client.'),
        ),
        userPoolId: v.pipe(v.string(), v.description('The ID of the Amazon Cognito user pool.')),
        webClientId: v.pipe(v.string(), v.description('The ID of the Amazon Cognito web client.')),
      }),
    )
    .output(ImportBackendAuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdStorageBackendEnvironmentNameImport: t.procedure
    .input(
      v.object({
        appId: v.string(),
        backendEnvironmentName: v.string(),
        bucketName: v.optional(v.pipe(v.string(), v.description('The name of the S3 bucket.'))),
        serviceName: v.pipe(v.literal('S3'), v.description('The name of the storage service.')),
      }),
    )
    .output(ImportBackendStorageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdJobBackendEnvironmentName: t.procedure
    .input(
      v.object({
        appId: v.string(),
        backendEnvironmentName: v.string(),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        jobId: v.optional(v.pipe(v.string(), v.description('The ID for the job.'))),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
            v.description('The maximum number of results that you want in the response.'),
          ),
        ),
        nextToken: v.optional(
          v.pipe(v.string(), v.description('The token for the next set of results.')),
        ),
        operation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filters the list of response objects to include only those with the specified operation name.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filters the list of response objects to include only those with the specified status.',
            ),
          ),
        ),
      }),
    )
    .output(ListBackendJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdRemove: t.procedure
    .input(
      v.object({
        appId: v.string(),
        cleanAmplifyApp: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Cleans up the Amplify Console app if this value is set to true.'),
          ),
        ),
      }),
    )
    .output(RemoveAllBackendsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdConfigRemove: t.procedure
    .input(v.object({ appId: v.string() }))
    .output(RemoveBackendConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdApiBackendEnvironmentName: t.procedure
    .input(
      v.object({
        appId: v.string(),
        backendEnvironmentName: v.string(),
        resourceConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AdditionalAuthTypes: v.intersect([
                  ListOfBackendAPIAuthTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Additional authentication methods used to interact with your data models.',
                    ),
                  ),
                ]),
                ApiName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The API name used to interact with the data model, configured as a part of your Amplify project.',
                    ),
                  ),
                ]),
                ConflictResolution: v.intersect([
                  BackendAPIConflictResolutionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The conflict resolution strategy for your data stored in the data models.',
                    ),
                  ),
                ]),
                DefaultAuthType: v.intersect([
                  BackendAPIAuthTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The default authentication type for interacting with the configured data models in your Amplify project.',
                    ),
                  ),
                ]),
                Service: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The service used to provision and interact with the data model.',
                    ),
                  ),
                ]),
                TransformSchema: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The definition of the data model in the annotated transform of the GraphQL schema.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The resource config for the data model, configured as a part of the Amplify project.',
            ),
          ),
        ),
        resourceName: v.pipe(v.string(), v.description('The name of this resource.')),
      }),
    )
    .output(UpdateBackendAPIResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdAuthBackendEnvironmentName: t.procedure
    .input(
      v.object({
        appId: v.string(),
        backendEnvironmentName: v.string(),
        resourceConfig: v.pipe(
          v.partial(
            v.object({
              AuthResources: v.intersect([
                AuthResourcesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Defines the service name to use when configuring an authentication resource in your Amplify project.',
                  ),
                ),
              ]),
              IdentityPoolConfigs: v.intersect([
                UpdateBackendAuthIdentityPoolConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
                  ),
                ),
              ]),
              Service: v.intersect([
                ServiceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Defines the service name to use when configuring an authentication resource in your Amplify project.',
                  ),
                ),
              ]),
              UserPoolConfigs: v.intersect([
                UpdateBackendAuthUserPoolConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Describes the authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Defines the resource configuration when updating an authentication resource in your Amplify project.',
          ),
        ),
        resourceName: v.pipe(v.string(), v.description('The name of this resource.')),
      }),
    )
    .output(UpdateBackendAuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdConfigUpdate: t.procedure
    .input(
      v.object({
        appId: v.string(),
        loginAuthConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AwsCognitoIdentityPoolId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Cognito identity pool ID used for the Amplify Admin UI login authorization.',
                    ),
                  ),
                ]),
                AwsCognitoRegion: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The AWS Region for the Amplify Admin UI login.')),
                ]),
                AwsUserPoolsId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Cognito user pool ID used for Amplify Admin UI login authentication.',
                    ),
                  ),
                ]),
                AwsUserPoolsWebClientId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The web client ID for the Amazon Cognito user pools.'),
                  ),
                ]),
              }),
            ),
            v.description('The request object for this operation.'),
          ),
        ),
      }),
    )
    .output(UpdateBackendConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdStorageBackendEnvironmentName: t.procedure
    .input(
      v.object({
        appId: v.string(),
        backendEnvironmentName: v.string(),
        resourceConfig: v.pipe(
          v.partial(
            v.object({
              Permissions: v.intersect([
                BackendStoragePermissionsSchema,
                v.pipe(
                  v.any(),
                  v.description('The authorization configuration for the storage S3 bucket.'),
                ),
              ]),
              ServiceName: v.intersect([
                ServiceNameSchema,
                v.pipe(v.any(), v.description('The name of the storage service.')),
              ]),
            }),
          ),
          v.description('The resource configuration for updating backend storage.'),
        ),
        resourceName: v.pipe(v.string(), v.description('The name of the storage resource.')),
      }),
    )
    .output(UpdateBackendStorageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
