import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
      }),
    )
    .output(BulkPublishResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName: t.procedure
    .input(
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        IdentityId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        DatasetName: z
          .string()
          .regex(/[a-zA-Z0-9_.:-]+/)
          .min(1)
          .max(128),
      }),
    )
    .output(DescribeDatasetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName: t.procedure
    .input(
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        IdentityId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        DatasetName: z
          .string()
          .regex(/[a-zA-Z0-9_.:-]+/)
          .min(1)
          .max(128),
        DeviceId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The unique ID generated for this device by Cognito.' })
          .exactOptional(),
        RecordPatches: z
          .array(RecordPatchSchema)
          .meta({ description: 'A list of patch operations.' })
          .exactOptional(),
        SyncSessionToken: z
          .string()
          .meta({
            description:
              'The SyncSessionToken returned by a previous call to ListRecords for this dataset and identity.',
          }),
      }),
    )
    .output(UpdateRecordsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName: t.procedure
    .input(
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        IdentityId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        DatasetName: z
          .string()
          .regex(/[a-zA-Z0-9_.:-]+/)
          .min(1)
          .max(128),
      }),
    )
    .output(DeleteDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolId: t.procedure
    .input(
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
      }),
    )
    .output(DescribeIdentityPoolUsageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdIdentitiesIdentityId: t.procedure
    .input(
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        IdentityId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
      }),
    )
    .output(DescribeIdentityUsageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdGetBulkPublishDetails: t.procedure
    .input(
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
      }),
    )
    .output(GetBulkPublishDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdEvents: t.procedure
    .input(
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
      }),
    )
    .output(GetCognitoEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdEvents: t.procedure
    .input(
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        Events: z
          .record(z.string(), LambdaFunctionArnSchema)
          .meta({ description: 'The events to configure' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdConfiguration: t.procedure
    .input(
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
      }),
    )
    .output(GetIdentityPoolConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdConfiguration: t.procedure
    .input(
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        PushSync: z
          .object({
            ApplicationArns: z
              .intersection(
                ApplicationArnListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'List of SNS platform application ARNs that could be used by clients.',
                  }),
              )
              .exactOptional(),
            RoleArn: z
              .intersection(
                AssumeRoleArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A role configured to allow Cognito to call SNS on behalf of the developer.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration options to be applied to the identity pool.' })
          .exactOptional(),
        CognitoStreams: z
          .object({
            StreamName: z
              .intersection(
                StreamNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the Cognito stream to receive updates. This stream must be in the developers account and in the same region as the identity pool.',
                  }),
              )
              .exactOptional(),
            RoleArn: z
              .intersection(
                AssumeRoleArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the role Amazon Cognito can assume in order to publish to the stream. This role must grant access to Amazon Cognito (cognito-sync) to invoke PutRecord on your Cognito stream.',
                  }),
              )
              .exactOptional(),
            StreamingStatus: z
              .intersection(
                StreamingStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Status of the Cognito streams. Valid values are: <p>ENABLED - Streaming of updates to identity pool is enabled.</p> <p>DISABLED - Streaming of updates to identity pool is disabled. Bulk publish will also fail if StreamingStatus is DISABLED.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration options for configure Cognito streams.' })
          .exactOptional(),
      }),
    )
    .output(SetIdentityPoolConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasets: t.procedure
    .input(
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        IdentityId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
      }),
    )
    .output(ListDatasetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypools: t.procedure
    .input(z.object({ nextToken: z.string().exactOptional(), maxResults: z.int().exactOptional() }))
    .output(ListIdentityPoolUsageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecords: t.procedure
    .input(
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        IdentityId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        DatasetName: z
          .string()
          .regex(/[a-zA-Z0-9_.:-]+/)
          .min(1)
          .max(128),
        lastSyncCount: z.int().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        syncSessionToken: z.string().exactOptional(),
      }),
    )
    .output(ListRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdIdentityIdentityIdDevice: t.procedure
    .input(
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        IdentityId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        Platform: z
          .enum(['APNS', 'APNS_SANDBOX', 'GCM', 'ADM'])
          .meta({ description: 'The SNS platform type (e.g. GCM, SDM, APNS, APNS_SANDBOX).' }),
        Token: z.string().meta({ description: 'The push token.' }),
      }),
    )
    .output(RegisterDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceId:
    t.procedure
      .input(
        z.object({
          IdentityPoolId: z
            .string()
            .regex(/[\w-]+:[0-9a-f-]+/)
            .min(1)
            .max(55),
          IdentityId: z
            .string()
            .regex(/[\w-]+:[0-9a-f-]+/)
            .min(1)
            .max(55),
          DatasetName: z
            .string()
            .regex(/[a-zA-Z0-9_.:-]+/)
            .min(1)
            .max(128),
          DeviceId: z.string().min(1).max(256),
        }),
      )
      .output(SubscribeToDatasetResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceId:
    t.procedure
      .input(
        z.object({
          IdentityPoolId: z
            .string()
            .regex(/[\w-]+:[0-9a-f-]+/)
            .min(1)
            .max(55),
          IdentityId: z
            .string()
            .regex(/[\w-]+:[0-9a-f-]+/)
            .min(1)
            .max(55),
          DatasetName: z
            .string()
            .regex(/[a-zA-Z0-9_.:-]+/)
            .min(1)
            .max(128),
          DeviceId: z.string().min(1).max(256),
        }),
      )
      .output(UnsubscribeFromDatasetResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
