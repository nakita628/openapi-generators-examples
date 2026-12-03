import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(StreamObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        requestId: v.optional(v.string()),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        force: v.optional(v.boolean()),
        requestId: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        validateOnly: v.optional(v.boolean()),
        backfillAll: v.optional(
          v.pipe(
            BackfillAllStrategySchema,
            v.description(
              'Automatically backfill objects included in the stream source configuration. Specific objects can be excluded.',
            ),
          ),
        ),
        backfillNone: v.optional(
          v.pipe(
            BackfillNoneStrategySchema,
            v.description('Do not automatically backfill any objects.'),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The creation time of the stream.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        customerManagedEncryptionKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. A reference to a KMS encryption key. If provided, it will be used to encrypt the data. If left blank, data will be encrypted using an internal Stream-specific encryption key provisioned through KMS.',
            ),
          ),
        ),
        destinationConfig: v.optional(
          v.pipe(
            DestinationConfigSchema,
            v.description('Required. Destination connection profile configuration.'),
          ),
        ),
        displayName: v.optional(v.pipe(v.string(), v.description('Required. Display name.'))),
        errors: v.optional(
          v.pipe(
            v.array(ErrorSchema),
            v.description('Output only. Errors on the Stream.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(v.pipe(v.record(v.string(), v.string()), v.description('Labels.'))),
        sourceConfig: v.optional(
          v.pipe(
            SourceConfigSchema,
            v.description('Required. Source connection profile configuration.'),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'NOT_STARTED',
              'RUNNING',
              'PAUSED',
              'MAINTENANCE',
              'FAILED',
              'FAILED_PERMANENTLY',
              'STARTING',
              'DRAINING',
            ]),
            v.description('The state of the stream.'),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The last update time of the stream.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameOperations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameFetchStaticIps: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(FetchStaticIpsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectStartBackfillJob: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        object: v.string(),
      }),
    )
    .output(StartBackfillJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectStopBackfillJob: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        object: v.string(),
      }),
    )
    .output(StopBackfillJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentConnectionProfiles: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListConnectionProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentConnectionProfiles: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        connectionProfileId: v.optional(v.string()),
        force: v.optional(v.boolean()),
        requestId: v.optional(v.string()),
        validateOnly: v.optional(v.boolean()),
        bigqueryProfile: v.optional(
          v.pipe(
            BigQueryProfileSchema,
            v.description('BigQuery Connection Profile configuration.'),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The create time of the resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(v.pipe(v.string(), v.description('Required. Display name.'))),
        forwardSshConnectivity: v.optional(
          v.pipe(
            ForwardSshTunnelConnectivitySchema,
            v.description('Forward SSH tunnel connectivity.'),
          ),
        ),
        gcsProfile: v.optional(
          v.pipe(GcsProfileSchema, v.description('Cloud Storage ConnectionProfile configuration.')),
        ),
        labels: v.optional(v.pipe(v.record(v.string(), v.string()), v.description('Labels.'))),
        mysqlProfile: v.optional(
          v.pipe(MysqlProfileSchema, v.description('MySQL ConnectionProfile configuration.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description("Output only. The resource's name."),
            v.metadata({ readOnly: true }),
          ),
        ),
        oracleProfile: v.optional(
          v.pipe(OracleProfileSchema, v.description('Oracle ConnectionProfile configuration.')),
        ),
        postgresqlProfile: v.optional(
          v.pipe(
            PostgresqlProfileSchema,
            v.description('PostgreSQL Connection Profile configuration.'),
          ),
        ),
        privateConnectivity: v.optional(
          v.pipe(PrivateConnectivitySchema, v.description('Private connectivity.')),
        ),
        staticServiceIpConnectivity: v.optional(
          v.pipe(
            StaticServiceIpConnectivitySchema,
            v.description('Static Service IP connectivity.'),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The update time of the resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentConnectionProfilesDiscover: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        connectionProfile: v.optional(
          v.pipe(
            ConnectionProfileSchema,
            v.description('An ad-hoc connection profile configuration.'),
          ),
        ),
        connectionProfileName: v.optional(
          v.pipe(v.string(), v.description('A reference to an existing connection profile.')),
        ),
        fullHierarchy: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to retrieve the full hierarchy of data objects (TRUE) or only the current level (FALSE).',
            ),
          ),
        ),
        hierarchyDepth: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of hierarchy levels below the current level to be retrieved.',
            ),
          ),
        ),
        mysqlRdbms: v.optional(
          v.pipe(
            MysqlRdbmsSchema,
            v.description('MySQL RDBMS to enrich with child data objects and metadata.'),
          ),
        ),
        oracleRdbms: v.optional(
          v.pipe(
            OracleRdbmsSchema,
            v.description('Oracle RDBMS to enrich with child data objects and metadata.'),
          ),
        ),
        postgresqlRdbms: v.optional(
          v.pipe(
            PostgresqlRdbmsSchema,
            v.description('PostgreSQL RDBMS to enrich with child data objects and metadata.'),
          ),
        ),
      }),
    )
    .output(DiscoverConnectionProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentObjects: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListStreamObjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentObjectsLookup: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        sourceObjectIdentifier: v.optional(
          v.pipe(
            SourceObjectIdentifierSchema,
            v.description(
              'Required. The source object identifier which maps to the stream object.',
            ),
          ),
        ),
      }),
    )
    .output(StreamObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentPrivateConnections: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListPrivateConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentPrivateConnections: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        force: v.optional(v.boolean()),
        privateConnectionId: v.optional(v.string()),
        requestId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The create time of the resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(v.pipe(v.string(), v.description('Required. Display name.'))),
        error: v.optional(
          v.pipe(
            ErrorSchema,
            v.description(
              'Output only. In case of error, the details of the error in a user-friendly format.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(v.pipe(v.record(v.string(), v.string()), v.description('Labels.'))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description("Output only. The resource's name."),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'CREATING',
              'CREATED',
              'FAILED',
              'DELETING',
              'FAILED_TO_DELETE',
            ]),
            v.description('Output only. The state of the Private Connection.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The update time of the resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        vpcPeeringConfig: v.optional(
          v.pipe(VpcPeeringConfigSchema, v.description('VPC Peering Config.')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentRoutes: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListRoutesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentRoutes: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        requestId: v.optional(v.string()),
        routeId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The create time of the resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        destinationAddress: v.optional(
          v.pipe(v.string(), v.description('Required. Destination address for connection')),
        ),
        destinationPort: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Destination port for connection'),
          ),
        ),
        displayName: v.optional(v.pipe(v.string(), v.description('Required. Display name.'))),
        labels: v.optional(v.pipe(v.record(v.string(), v.string()), v.description('Labels.'))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description("Output only. The resource's name."),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The update time of the resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentStreams: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListStreamsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentStreams: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        force: v.optional(v.boolean()),
        requestId: v.optional(v.string()),
        streamId: v.optional(v.string()),
        validateOnly: v.optional(v.boolean()),
        backfillAll: v.optional(
          v.pipe(
            BackfillAllStrategySchema,
            v.description(
              'Automatically backfill objects included in the stream source configuration. Specific objects can be excluded.',
            ),
          ),
        ),
        backfillNone: v.optional(
          v.pipe(
            BackfillNoneStrategySchema,
            v.description('Do not automatically backfill any objects.'),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The creation time of the stream.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        customerManagedEncryptionKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. A reference to a KMS encryption key. If provided, it will be used to encrypt the data. If left blank, data will be encrypted using an internal Stream-specific encryption key provisioned through KMS.',
            ),
          ),
        ),
        destinationConfig: v.optional(
          v.pipe(
            DestinationConfigSchema,
            v.description('Required. Destination connection profile configuration.'),
          ),
        ),
        displayName: v.optional(v.pipe(v.string(), v.description('Required. Display name.'))),
        errors: v.optional(
          v.pipe(
            v.array(ErrorSchema),
            v.description('Output only. Errors on the Stream.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(v.pipe(v.record(v.string(), v.string()), v.description('Labels.'))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description("Output only. The stream's name."),
            v.metadata({ readOnly: true }),
          ),
        ),
        sourceConfig: v.optional(
          v.pipe(
            SourceConfigSchema,
            v.description('Required. Source connection profile configuration.'),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'NOT_STARTED',
              'RUNNING',
              'PAUSED',
              'MAINTENANCE',
              'FAILED',
              'FAILED_PERMANENTLY',
              'STARTING',
              'DRAINING',
            ]),
            v.description('The state of the stream.'),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The last update time of the stream.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
