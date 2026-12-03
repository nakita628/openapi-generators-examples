import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BackfillAllStrategySchema,
  BackfillNoneStrategySchema,
  BigQueryProfileSchema,
  ConnectionProfileSchema,
  DestinationConfigSchema,
  DiscoverConnectionProfileResponseSchema,
  EmptySchema,
  ErrorSchema,
  FetchStaticIpsResponseSchema,
  ForwardSshTunnelConnectivitySchema,
  GcsProfileSchema,
  ListConnectionProfilesResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListPrivateConnectionsResponseSchema,
  ListRoutesResponseSchema,
  ListStreamObjectsResponseSchema,
  ListStreamsResponseSchema,
  MysqlProfileSchema,
  MysqlRdbmsSchema,
  OperationSchema,
  OracleProfileSchema,
  OracleRdbmsSchema,
  PostgresqlProfileSchema,
  PostgresqlRdbmsSchema,
  PrivateConnectivitySchema,
  SourceConfigSchema,
  SourceObjectIdentifierSchema,
  StartBackfillJobResponseSchema,
  StaticServiceIpConnectivitySchema,
  StopBackfillJobResponseSchema,
  StreamObjectSchema,
  VpcPeeringConfigSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(StreamObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        requestId: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        force: z.boolean().exactOptional(),
        requestId: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
        backfillAll: BackfillAllStrategySchema.meta({
          description:
            'Automatically backfill objects included in the stream source configuration. Specific objects can be excluded.',
        }).exactOptional(),
        backfillNone: BackfillNoneStrategySchema.meta({
          description: 'Do not automatically backfill any objects.',
        }).exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The creation time of the stream.', readOnly: true })
          .exactOptional(),
        customerManagedEncryptionKey: z
          .string()
          .meta({
            description:
              'Immutable. A reference to a KMS encryption key. If provided, it will be used to encrypt the data. If left blank, data will be encrypted using an internal Stream-specific encryption key provisioned through KMS.',
          })
          .exactOptional(),
        destinationConfig: DestinationConfigSchema.meta({
          description: 'Required. Destination connection profile configuration.',
        }).exactOptional(),
        displayName: z.string().meta({ description: 'Required. Display name.' }).exactOptional(),
        errors: z
          .array(ErrorSchema)
          .meta({ description: 'Output only. Errors on the Stream.', readOnly: true })
          .exactOptional(),
        labels: z.record(z.string(), z.string()).meta({ description: 'Labels.' }).exactOptional(),
        sourceConfig: SourceConfigSchema.meta({
          description: 'Required. Source connection profile configuration.',
        }).exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'NOT_STARTED',
            'RUNNING',
            'PAUSED',
            'MAINTENANCE',
            'FAILED',
            'FAILED_PERMANENTLY',
            'STARTING',
            'DRAINING',
          ])
          .meta({ description: 'The state of the stream.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The last update time of the stream.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameOperations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameFetchStaticIps: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(FetchStaticIpsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectStartBackfillJob: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        object: z.string(),
      }),
    )
    .output(StartBackfillJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectStopBackfillJob: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        object: z.string(),
      }),
    )
    .output(StopBackfillJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentConnectionProfiles: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListConnectionProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentConnectionProfiles: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        connectionProfileId: z.string().exactOptional(),
        force: z.boolean().exactOptional(),
        requestId: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
        bigqueryProfile: BigQueryProfileSchema.meta({
          description: 'BigQuery Connection Profile configuration.',
        }).exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The create time of the resource.', readOnly: true })
          .exactOptional(),
        displayName: z.string().meta({ description: 'Required. Display name.' }).exactOptional(),
        forwardSshConnectivity: ForwardSshTunnelConnectivitySchema.meta({
          description: 'Forward SSH tunnel connectivity.',
        }).exactOptional(),
        gcsProfile: GcsProfileSchema.meta({
          description: 'Cloud Storage ConnectionProfile configuration.',
        }).exactOptional(),
        labels: z.record(z.string(), z.string()).meta({ description: 'Labels.' }).exactOptional(),
        mysqlProfile: MysqlProfileSchema.meta({
          description: 'MySQL ConnectionProfile configuration.',
        }).exactOptional(),
        name: z
          .string()
          .meta({ description: "Output only. The resource's name.", readOnly: true })
          .exactOptional(),
        oracleProfile: OracleProfileSchema.meta({
          description: 'Oracle ConnectionProfile configuration.',
        }).exactOptional(),
        postgresqlProfile: PostgresqlProfileSchema.meta({
          description: 'PostgreSQL Connection Profile configuration.',
        }).exactOptional(),
        privateConnectivity: PrivateConnectivitySchema.meta({
          description: 'Private connectivity.',
        }).exactOptional(),
        staticServiceIpConnectivity: StaticServiceIpConnectivitySchema.meta({
          description: 'Static Service IP connectivity.',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The update time of the resource.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentConnectionProfilesDiscover: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        connectionProfile: ConnectionProfileSchema.meta({
          description: 'An ad-hoc connection profile configuration.',
        }).exactOptional(),
        connectionProfileName: z
          .string()
          .meta({ description: 'A reference to an existing connection profile.' })
          .exactOptional(),
        fullHierarchy: z
          .boolean()
          .meta({
            description:
              'Whether to retrieve the full hierarchy of data objects (TRUE) or only the current level (FALSE).',
          })
          .exactOptional(),
        hierarchyDepth: z
          .int32()
          .meta({
            description: 'The number of hierarchy levels below the current level to be retrieved.',
          })
          .exactOptional(),
        mysqlRdbms: MysqlRdbmsSchema.meta({
          description: 'MySQL RDBMS to enrich with child data objects and metadata.',
        }).exactOptional(),
        oracleRdbms: OracleRdbmsSchema.meta({
          description: 'Oracle RDBMS to enrich with child data objects and metadata.',
        }).exactOptional(),
        postgresqlRdbms: PostgresqlRdbmsSchema.meta({
          description: 'PostgreSQL RDBMS to enrich with child data objects and metadata.',
        }).exactOptional(),
      }),
    )
    .output(DiscoverConnectionProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentObjects: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListStreamObjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentObjectsLookup: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        sourceObjectIdentifier: SourceObjectIdentifierSchema.meta({
          description: 'Required. The source object identifier which maps to the stream object.',
        }).exactOptional(),
      }),
    )
    .output(StreamObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentPrivateConnections: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListPrivateConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentPrivateConnections: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        force: z.boolean().exactOptional(),
        privateConnectionId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The create time of the resource.', readOnly: true })
          .exactOptional(),
        displayName: z.string().meta({ description: 'Required. Display name.' }).exactOptional(),
        error: ErrorSchema.meta({
          description:
            'Output only. In case of error, the details of the error in a user-friendly format.',
          readOnly: true,
        }).exactOptional(),
        labels: z.record(z.string(), z.string()).meta({ description: 'Labels.' }).exactOptional(),
        name: z
          .string()
          .meta({ description: "Output only. The resource's name.", readOnly: true })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'CREATING',
            'CREATED',
            'FAILED',
            'DELETING',
            'FAILED_TO_DELETE',
          ])
          .meta({
            description: 'Output only. The state of the Private Connection.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The update time of the resource.', readOnly: true })
          .exactOptional(),
        vpcPeeringConfig: VpcPeeringConfigSchema.meta({
          description: 'VPC Peering Config.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentRoutes: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListRoutesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentRoutes: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        requestId: z.string().exactOptional(),
        routeId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The create time of the resource.', readOnly: true })
          .exactOptional(),
        destinationAddress: z
          .string()
          .meta({ description: 'Required. Destination address for connection' })
          .exactOptional(),
        destinationPort: z
          .int32()
          .meta({ description: 'Destination port for connection' })
          .exactOptional(),
        displayName: z.string().meta({ description: 'Required. Display name.' }).exactOptional(),
        labels: z.record(z.string(), z.string()).meta({ description: 'Labels.' }).exactOptional(),
        name: z
          .string()
          .meta({ description: "Output only. The resource's name.", readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The update time of the resource.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentStreams: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListStreamsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentStreams: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        force: z.boolean().exactOptional(),
        requestId: z.string().exactOptional(),
        streamId: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
        backfillAll: BackfillAllStrategySchema.meta({
          description:
            'Automatically backfill objects included in the stream source configuration. Specific objects can be excluded.',
        }).exactOptional(),
        backfillNone: BackfillNoneStrategySchema.meta({
          description: 'Do not automatically backfill any objects.',
        }).exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The creation time of the stream.', readOnly: true })
          .exactOptional(),
        customerManagedEncryptionKey: z
          .string()
          .meta({
            description:
              'Immutable. A reference to a KMS encryption key. If provided, it will be used to encrypt the data. If left blank, data will be encrypted using an internal Stream-specific encryption key provisioned through KMS.',
          })
          .exactOptional(),
        destinationConfig: DestinationConfigSchema.meta({
          description: 'Required. Destination connection profile configuration.',
        }).exactOptional(),
        displayName: z.string().meta({ description: 'Required. Display name.' }).exactOptional(),
        errors: z
          .array(ErrorSchema)
          .meta({ description: 'Output only. Errors on the Stream.', readOnly: true })
          .exactOptional(),
        labels: z.record(z.string(), z.string()).meta({ description: 'Labels.' }).exactOptional(),
        name: z
          .string()
          .meta({ description: "Output only. The stream's name.", readOnly: true })
          .exactOptional(),
        sourceConfig: SourceConfigSchema.meta({
          description: 'Required. Source connection profile configuration.',
        }).exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'NOT_STARTED',
            'RUNNING',
            'PAUSED',
            'MAINTENANCE',
            'FAILED',
            'FAILED_PERMANENTLY',
            'STARTING',
            'DRAINING',
          ])
          .meta({ description: 'The state of the stream.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The last update time of the stream.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
