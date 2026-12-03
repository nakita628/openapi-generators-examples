import { os } from '@orpc/server'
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

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Use this method to get details about a stream object.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(StreamObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1Name = os
  .route({
    method: 'DELETE',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Use this method to delete a stream.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      requestId: z.string().exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1Name = os
  .route({
    method: 'PATCH',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Use this method to update the configuration of a stream.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
      requestId: z.string().exactOptional(),
      updateMask: z.string().exactOptional(),
      validateOnly: z.stringbool().exactOptional(),
      backfillAll: BackfillAllStrategySchema.exactOptional(),
      backfillNone: BackfillNoneStrategySchema.exactOptional(),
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
      destinationConfig: DestinationConfigSchema.exactOptional(),
      displayName: z.string().meta({ description: 'Required. Display name.' }).exactOptional(),
      errors: z
        .array(ErrorSchema)
        .meta({ description: 'Output only. Errors on the Stream.', readOnly: true })
        .exactOptional(),
      labels: z.record(z.string(), z.string()).meta({ description: 'Labels.' }).exactOptional(),
      sourceConfig: SourceConfigSchema.exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NameLocations = os
  .route({
    method: 'GET',
    path: '/v1/{name}/locations',
    tags: ['projects'],
    description: 'Lists information about the supported locations for this service.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NameOperations = os
  .route({
    method: 'GET',
    path: '/v1/{name}/operations',
    tags: ['projects'],
    description:
      "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameCancel = os
  .route({
    method: 'POST',
    path: '/v1/{name}:cancel',
    tags: ['projects'],
    description:
      "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NameFetchStaticIps = os
  .route({
    method: 'GET',
    path: '/v1/{name}:fetchStaticIps',
    tags: ['projects'],
    description: 'The FetchStaticIps API call exposes the static IP addresses used by Datastream.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(FetchStaticIpsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObjectStartBackfillJob = os
  .route({
    method: 'POST',
    path: '/v1/{object}:startBackfillJob',
    tags: ['projects'],
    description: 'Use this method to start a backfill job for the specified stream object.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      object: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(StartBackfillJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObjectStopBackfillJob = os
  .route({
    method: 'POST',
    path: '/v1/{object}:stopBackfillJob',
    tags: ['projects'],
    description: 'Use this method to stop a backfill job for the specified stream object.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      object: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(StopBackfillJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentConnectionProfiles = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/connectionProfiles',
    tags: ['projects'],
    description: 'Use this method to list connection profiles created in a project and location.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListConnectionProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentConnectionProfiles = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/connectionProfiles',
    tags: ['projects'],
    description: 'Use this method to create a connection profile in a project and location.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      connectionProfileId: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
      requestId: z.string().exactOptional(),
      validateOnly: z.stringbool().exactOptional(),
      bigqueryProfile: BigQueryProfileSchema.exactOptional(),
      createTime: z
        .string()
        .meta({ description: 'Output only. The create time of the resource.', readOnly: true })
        .exactOptional(),
      displayName: z.string().meta({ description: 'Required. Display name.' }).exactOptional(),
      forwardSshConnectivity: ForwardSshTunnelConnectivitySchema.exactOptional(),
      gcsProfile: GcsProfileSchema.exactOptional(),
      labels: z.record(z.string(), z.string()).meta({ description: 'Labels.' }).exactOptional(),
      mysqlProfile: MysqlProfileSchema.exactOptional(),
      name: z
        .string()
        .meta({ description: "Output only. The resource's name.", readOnly: true })
        .exactOptional(),
      oracleProfile: OracleProfileSchema.exactOptional(),
      postgresqlProfile: PostgresqlProfileSchema.exactOptional(),
      privateConnectivity: PrivateConnectivitySchema.exactOptional(),
      staticServiceIpConnectivity: StaticServiceIpConnectivitySchema.exactOptional(),
      updateTime: z
        .string()
        .meta({ description: 'Output only. The update time of the resource.', readOnly: true })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentConnectionProfilesDiscover = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/connectionProfiles:discover',
    tags: ['projects'],
    description:
      "Use this method to discover a connection profile. The discover API call exposes the data objects and metadata belonging to the profile. Typically, a request returns children data objects of a parent data object that's optionally supplied in the request.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      connectionProfile: ConnectionProfileSchema.exactOptional(),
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
      mysqlRdbms: MysqlRdbmsSchema.exactOptional(),
      oracleRdbms: OracleRdbmsSchema.exactOptional(),
      postgresqlRdbms: PostgresqlRdbmsSchema.exactOptional(),
    }),
  )
  .output(DiscoverConnectionProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentObjects = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/objects',
    tags: ['projects'],
    description: 'Use this method to list the objects of a specific stream.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListStreamObjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentObjectsLookup = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/objects:lookup',
    tags: ['projects'],
    description: 'Use this method to look up a stream object by its source object identifier.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      sourceObjectIdentifier: SourceObjectIdentifierSchema.exactOptional(),
    }),
  )
  .output(StreamObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentPrivateConnections = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/privateConnections',
    tags: ['projects'],
    description:
      'Use this method to list private connectivity configurations in a project and location.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListPrivateConnectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentPrivateConnections = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/privateConnections',
    tags: ['projects'],
    description: 'Use this method to create a private connectivity configuration.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
      privateConnectionId: z.string().exactOptional(),
      requestId: z.string().exactOptional(),
      createTime: z
        .string()
        .meta({ description: 'Output only. The create time of the resource.', readOnly: true })
        .exactOptional(),
      displayName: z.string().meta({ description: 'Required. Display name.' }).exactOptional(),
      error: ErrorSchema.exactOptional(),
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
        .meta({ description: 'Output only. The state of the Private Connection.', readOnly: true })
        .exactOptional(),
      updateTime: z
        .string()
        .meta({ description: 'Output only. The update time of the resource.', readOnly: true })
        .exactOptional(),
      vpcPeeringConfig: VpcPeeringConfigSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentRoutes = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/routes',
    tags: ['projects'],
    description:
      'Use this method to list routes created for a private connectivity configuration in a project and location.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListRoutesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentRoutes = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/routes',
    tags: ['projects'],
    description:
      'Use this method to create a route for a private connectivity configuration in a project and location.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentStreams = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/streams',
    tags: ['projects'],
    description: 'Use this method to list streams in a project and location.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListStreamsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentStreams = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/streams',
    tags: ['projects'],
    description: 'Use this method to create a stream.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
      requestId: z.string().exactOptional(),
      streamId: z.string().exactOptional(),
      validateOnly: z.stringbool().exactOptional(),
      backfillAll: BackfillAllStrategySchema.exactOptional(),
      backfillNone: BackfillNoneStrategySchema.exactOptional(),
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
      destinationConfig: DestinationConfigSchema.exactOptional(),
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
      sourceConfig: SourceConfigSchema.exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
