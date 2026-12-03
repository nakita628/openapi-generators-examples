import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const identitypoolsRouter = t.router({
  postIdentitypoolsIdentityPoolIdBulkpublish: t.procedure
    .input(
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
      }),
    )
    .output(BulkPublishResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName: t.procedure
    .input(
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        IdentityId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        DatasetName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.:-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeDatasetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName: t.procedure
    .input(
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        IdentityId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        DatasetName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.:-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        DeviceId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('The unique ID generated for this device by Cognito.'),
          ),
        ),
        RecordPatches: v.optional(
          v.pipe(v.array(RecordPatchSchema), v.description('A list of patch operations.')),
        ),
        SyncSessionToken: v.pipe(
          v.string(),
          v.description(
            'The SyncSessionToken returned by a previous call to ListRecords for this dataset and identity.',
          ),
        ),
      }),
    )
    .output(UpdateRecordsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName: t.procedure
    .input(
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        IdentityId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        DatasetName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.:-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DeleteDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolId: t.procedure
    .input(
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
      }),
    )
    .output(DescribeIdentityPoolUsageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdIdentitiesIdentityId: t.procedure
    .input(
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        IdentityId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
      }),
    )
    .output(DescribeIdentityUsageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdGetBulkPublishDetails: t.procedure
    .input(
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
      }),
    )
    .output(GetBulkPublishDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdEvents: t.procedure
    .input(
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
      }),
    )
    .output(GetCognitoEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdEvents: t.procedure
    .input(
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        Events: v.pipe(
          v.record(v.string(), LambdaFunctionArnSchema),
          v.description('The events to configure'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdConfiguration: t.procedure
    .input(
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
      }),
    )
    .output(GetIdentityPoolConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdConfiguration: t.procedure
    .input(
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        PushSync: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ApplicationArns: v.intersect([
                  ApplicationArnListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'List of SNS platform application ARNs that could be used by clients.',
                    ),
                  ),
                ]),
                RoleArn: v.intersect([
                  AssumeRoleArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A role configured to allow Cognito to call SNS on behalf of the developer.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Configuration options to be applied to the identity pool.'),
          ),
        ),
        CognitoStreams: v.optional(
          v.pipe(
            v.partial(
              v.object({
                StreamName: v.intersect([
                  StreamNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the Cognito stream to receive updates. This stream must be in the developers account and in the same region as the identity pool.',
                    ),
                  ),
                ]),
                RoleArn: v.intersect([
                  AssumeRoleArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ARN of the role Amazon Cognito can assume in order to publish to the stream. This role must grant access to Amazon Cognito (cognito-sync) to invoke PutRecord on your Cognito stream.',
                    ),
                  ),
                ]),
                StreamingStatus: v.intersect([
                  StreamingStatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Status of the Cognito streams. Valid values are: <p>ENABLED - Streaming of updates to identity pool is enabled.</p> <p>DISABLED - Streaming of updates to identity pool is disabled. Bulk publish will also fail if StreamingStatus is DISABLED.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Configuration options for configure Cognito streams.'),
          ),
        ),
      }),
    )
    .output(SetIdentityPoolConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasets: t.procedure
    .input(
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        IdentityId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ListDatasetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypools: t.procedure
    .input(
      v.partial(v.object({ nextToken: v.string(), maxResults: v.pipe(v.number(), v.integer()) })),
    )
    .output(ListIdentityPoolUsageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecords: t.procedure
    .input(
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        IdentityId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        DatasetName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.:-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        lastSyncCount: v.optional(v.pipe(v.number(), v.integer())),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        syncSessionToken: v.optional(v.string()),
      }),
    )
    .output(ListRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdIdentityIdentityIdDevice: t.procedure
    .input(
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        IdentityId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        Platform: v.pipe(
          v.picklist(['APNS', 'APNS_SANDBOX', 'GCM', 'ADM']),
          v.description('The SNS platform type (e.g. GCM, SDM, APNS, APNS_SANDBOX).'),
        ),
        Token: v.pipe(v.string(), v.description('The push token.')),
      }),
    )
    .output(RegisterDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceId:
    t.procedure
      .input(
        v.object({
          IdentityPoolId: v.pipe(
            v.string(),
            v.regex(/[\w-]+:[0-9a-f-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(55),
          ),
          IdentityId: v.pipe(
            v.string(),
            v.regex(/[\w-]+:[0-9a-f-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(55),
          ),
          DatasetName: v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9_.:-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          DeviceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        }),
      )
      .output(SubscribeToDatasetResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceId:
    t.procedure
      .input(
        v.object({
          IdentityPoolId: v.pipe(
            v.string(),
            v.regex(/[\w-]+:[0-9a-f-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(55),
          ),
          IdentityId: v.pipe(
            v.string(),
            v.regex(/[\w-]+:[0-9a-f-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(55),
          ),
          DatasetName: v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9_.:-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          DeviceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        }),
      )
      .output(UnsubscribeFromDatasetResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
