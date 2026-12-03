import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EmptySchema,
  InputConfigSchema,
  InstanceAuthStringSchema,
  ListInstancesResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  MaintenancePolicySchema,
  MaintenanceScheduleSchema,
  NodeInfoSchema,
  OperationSchema,
  OutputConfigSchema,
  PersistenceConfigSchema,
  TlsCertificateSchema,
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
    .output(OperationSchema)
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
      }),
    )
    .output(EmptySchema)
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
        updateMask: z.string().exactOptional(),
        alternativeLocationId: z
          .string()
          .meta({
            description:
              'Optional. If specified, at least one node will be provisioned in this zone in addition to the zone specified in location_id. Only applicable to standard tier. If provided, it must be a different zone from the one provided in [location_id]. Additional nodes beyond the first 2 will be placed in zones selected by the service.',
          })
          .exactOptional(),
        authEnabled: z
          .boolean()
          .meta({
            description:
              'Optional. Indicates whether OSS Redis AUTH is enabled for the instance. If set to "true" AUTH is enabled on the instance. Default value is "false" meaning AUTH is disabled.',
          })
          .exactOptional(),
        authorizedNetwork: z
          .string()
          .meta({
            description:
              'Optional. The full name of the Google Compute Engine [network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected. If left unspecified, the `default` network will be used.',
          })
          .exactOptional(),
        availableMaintenanceVersions: z
          .array(z.string())
          .meta({
            description:
              'Optional. The available maintenance versions that an instance could update to.',
          })
          .exactOptional(),
        connectMode: z
          .enum(['CONNECT_MODE_UNSPECIFIED', 'DIRECT_PEERING', 'PRIVATE_SERVICE_ACCESS'])
          .meta({
            description:
              'Optional. The network connect mode of the Redis instance. If not provided, the connect mode defaults to DIRECT_PEERING.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time the instance was created.', readOnly: true })
          .exactOptional(),
        currentLocationId: z
          .string()
          .meta({
            description:
              'Output only. The current zone where the Redis primary node is located. In basic tier, this will always be the same as [location_id]. In standard tier, this can be the zone of any node in the instance.',
            readOnly: true,
          })
          .exactOptional(),
        customerManagedKey: z
          .string()
          .meta({
            description:
              'Optional. The KMS key reference that the customer provides when trying to create the instance.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'An arbitrary and optional user-provided name for the instance.' })
          .exactOptional(),
        host: z
          .string()
          .meta({
            description:
              'Output only. Hostname or IP address of the exposed Redis endpoint used by clients to connect to the service.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Resource labels to represent user provided metadata' })
          .exactOptional(),
        locationId: z
          .string()
          .meta({
            description:
              'Optional. The zone where the instance will be provisioned. If not provided, the service will choose a zone from the specified region for the instance. For standard tier, additional nodes will be added across multiple zones for protection against zonal failures. If specified, at least one node will be provisioned in this zone.',
          })
          .exactOptional(),
        maintenancePolicy: MaintenancePolicySchema.meta({
          description:
            'Optional. The maintenance policy for the instance. If not provided, maintenance events can be performed at any time.',
        }).exactOptional(),
        maintenanceSchedule: MaintenanceScheduleSchema.meta({
          description:
            'Output only. Date and time of upcoming maintenance events which have been scheduled.',
          readOnly: true,
        }).exactOptional(),
        maintenanceVersion: z
          .string()
          .meta({
            description:
              'Optional. The self service update maintenance version. The version is date based such as "20210712_00_00".',
          })
          .exactOptional(),
        memorySizeGb: z
          .int32()
          .meta({ description: 'Required. Redis memory size in GiB.' })
          .exactOptional(),
        nodes: z
          .array(NodeInfoSchema)
          .meta({ description: 'Output only. Info per node.', readOnly: true })
          .exactOptional(),
        persistenceConfig: PersistenceConfigSchema.meta({
          description: 'Optional. Persistence configuration parameters',
        }).exactOptional(),
        persistenceIamIdentity: z
          .string()
          .meta({
            description:
              'Output only. Cloud IAM identity used by import / export operations to transfer data to/from Cloud Storage. Format is "serviceAccount:". The value may change over time for a given instance so should be checked before each import/export operation.',
            readOnly: true,
          })
          .exactOptional(),
        port: z
          .int32()
          .meta({
            description: 'Output only. The port number of the exposed Redis endpoint.',
            readOnly: true,
          })
          .exactOptional(),
        readEndpoint: z
          .string()
          .meta({
            description:
              "Output only. Hostname or IP address of the exposed readonly Redis endpoint. Standard tier only. Targets all healthy replica nodes in instance. Replication is asynchronous and replica nodes will exhibit some lag behind the primary. Write requests must target 'host'.",
            readOnly: true,
          })
          .exactOptional(),
        readEndpointPort: z
          .int32()
          .meta({
            description:
              "Output only. The port number of the exposed readonly redis endpoint. Standard tier only. Write requests should target 'port'.",
            readOnly: true,
          })
          .exactOptional(),
        readReplicasMode: z
          .enum([
            'READ_REPLICAS_MODE_UNSPECIFIED',
            'READ_REPLICAS_DISABLED',
            'READ_REPLICAS_ENABLED',
          ])
          .meta({
            description:
              'Optional. Read replicas mode for the instance. Defaults to READ_REPLICAS_DISABLED.',
          })
          .exactOptional(),
        redisConfigs: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. Redis configuration parameters, according to http://redis.io/topics/config. Currently, the only supported parameters are: Redis version 3.2 and newer: * maxmemory-policy * notify-keyspace-events Redis version 4.0 and newer: * activedefrag * lfu-decay-time * lfu-log-factor * maxmemory-gb Redis version 5.0 and newer: * stream-node-max-bytes * stream-node-max-entries',
          })
          .exactOptional(),
        redisVersion: z
          .string()
          .meta({
            description:
              'Optional. The version of Redis software. If not provided, latest supported version will be used. Currently, the supported values are: * `REDIS_3_2` for Redis 3.2 compatibility * `REDIS_4_0` for Redis 4.0 compatibility (default) * `REDIS_5_0` for Redis 5.0 compatibility * `REDIS_6_X` for Redis 6.x compatibility',
          })
          .exactOptional(),
        replicaCount: z
          .int32()
          .meta({
            description:
              'Optional. The number of replica nodes. The valid range for the Standard Tier with read replicas enabled is [1-5] and defaults to 2. If read replicas are not enabled for a Standard Tier instance, the only valid value is 1 and the default is 1. The valid value for basic tier is 0 and the default is also 0.',
          })
          .exactOptional(),
        reservedIpRange: z
          .string()
          .meta({
            description:
              'Optional. For DIRECT_PEERING mode, the CIDR range of internal addresses that are reserved for this instance. Range must be unique and non-overlapping with existing subnets in an authorized network. For PRIVATE_SERVICE_ACCESS mode, the name of one allocated IP address ranges associated with this private service access connection. If not provided, the service will choose an unused /29 block, for example, 10.0.0.0/29 or 192.168.0.0/29. For READ_REPLICAS_ENABLED the default block size is /28.',
          })
          .exactOptional(),
        secondaryIpRange: z
          .string()
          .meta({
            description:
              'Optional. Additional IP range for node placement. Required when enabling read replicas on an existing instance. For DIRECT_PEERING mode value must be a CIDR range of size /28, or "auto". For PRIVATE_SERVICE_ACCESS mode value must be the name of an allocated address range associated with the private service access connection, or "auto".',
          })
          .exactOptional(),
        serverCaCerts: z
          .array(TlsCertificateSchema)
          .meta({
            description: 'Output only. List of server CA certificates for the instance.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'CREATING',
            'READY',
            'UPDATING',
            'DELETING',
            'REPAIRING',
            'MAINTENANCE',
            'IMPORTING',
            'FAILING_OVER',
          ])
          .meta({ description: 'Output only. The current state of this instance.', readOnly: true })
          .exactOptional(),
        statusMessage: z
          .string()
          .meta({
            description:
              'Output only. Additional information about the current status of this instance, if available.',
            readOnly: true,
          })
          .exactOptional(),
        suspensionReasons: z
          .array(z.enum(['SUSPENSION_REASON_UNSPECIFIED', 'CUSTOMER_MANAGED_KEY_ISSUE']))
          .meta({ description: 'Optional. reasons that causes instance in "SUSPENDED" state.' })
          .exactOptional(),
        tier: z
          .enum(['TIER_UNSPECIFIED', 'BASIC', 'STANDARD_HA'])
          .meta({ description: 'Required. The service tier of the instance.' })
          .exactOptional(),
        transitEncryptionMode: z
          .enum(['TRANSIT_ENCRYPTION_MODE_UNSPECIFIED', 'SERVER_AUTHENTICATION', 'DISABLED'])
          .meta({
            description:
              'Optional. The TLS mode of the Redis instance. If not provided, TLS is disabled for the instance.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameAuthString: t.procedure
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
    .output(InstanceAuthStringSchema)
    .query(() => {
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
  postV1NameExport: t.procedure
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
        outputConfig: OutputConfigSchema.meta({
          description: 'Required. Specify data to be exported.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameFailover: t.procedure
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
        dataProtectionMode: z
          .enum(['DATA_PROTECTION_MODE_UNSPECIFIED', 'LIMITED_DATA_LOSS', 'FORCE_DATA_LOSS'])
          .meta({
            description:
              "Optional. Available data protection modes that the user can choose. If it's unspecified, data protection mode will be LIMITED_DATA_LOSS by default.",
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameImport: t.procedure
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
        inputConfig: InputConfigSchema.meta({
          description: 'Required. Specify data to be imported.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameRescheduleMaintenance: t.procedure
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
        rescheduleType: z
          .enum([
            'RESCHEDULE_TYPE_UNSPECIFIED',
            'IMMEDIATE',
            'NEXT_AVAILABLE_WINDOW',
            'SPECIFIC_TIME',
          ])
          .meta({
            description:
              'Required. If reschedule type is SPECIFIC_TIME, must set up schedule_time as well.',
          })
          .exactOptional(),
        scheduleTime: z
          .string()
          .meta({
            description:
              'Optional. Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in RFC 3339 format, for example `2012-11-15T16:19:00.094Z`.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameUpgrade: t.procedure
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
        redisVersion: z
          .string()
          .meta({
            description: 'Required. Specifies the target version of Redis software to upgrade to.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentInstances: t.procedure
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
    .output(ListInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentInstances: t.procedure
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
        instanceId: z.string().exactOptional(),
        alternativeLocationId: z
          .string()
          .meta({
            description:
              'Optional. If specified, at least one node will be provisioned in this zone in addition to the zone specified in location_id. Only applicable to standard tier. If provided, it must be a different zone from the one provided in [location_id]. Additional nodes beyond the first 2 will be placed in zones selected by the service.',
          })
          .exactOptional(),
        authEnabled: z
          .boolean()
          .meta({
            description:
              'Optional. Indicates whether OSS Redis AUTH is enabled for the instance. If set to "true" AUTH is enabled on the instance. Default value is "false" meaning AUTH is disabled.',
          })
          .exactOptional(),
        authorizedNetwork: z
          .string()
          .meta({
            description:
              'Optional. The full name of the Google Compute Engine [network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected. If left unspecified, the `default` network will be used.',
          })
          .exactOptional(),
        availableMaintenanceVersions: z
          .array(z.string())
          .meta({
            description:
              'Optional. The available maintenance versions that an instance could update to.',
          })
          .exactOptional(),
        connectMode: z
          .enum(['CONNECT_MODE_UNSPECIFIED', 'DIRECT_PEERING', 'PRIVATE_SERVICE_ACCESS'])
          .meta({
            description:
              'Optional. The network connect mode of the Redis instance. If not provided, the connect mode defaults to DIRECT_PEERING.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time the instance was created.', readOnly: true })
          .exactOptional(),
        currentLocationId: z
          .string()
          .meta({
            description:
              'Output only. The current zone where the Redis primary node is located. In basic tier, this will always be the same as [location_id]. In standard tier, this can be the zone of any node in the instance.',
            readOnly: true,
          })
          .exactOptional(),
        customerManagedKey: z
          .string()
          .meta({
            description:
              'Optional. The KMS key reference that the customer provides when trying to create the instance.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'An arbitrary and optional user-provided name for the instance.' })
          .exactOptional(),
        host: z
          .string()
          .meta({
            description:
              'Output only. Hostname or IP address of the exposed Redis endpoint used by clients to connect to the service.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Resource labels to represent user provided metadata' })
          .exactOptional(),
        locationId: z
          .string()
          .meta({
            description:
              'Optional. The zone where the instance will be provisioned. If not provided, the service will choose a zone from the specified region for the instance. For standard tier, additional nodes will be added across multiple zones for protection against zonal failures. If specified, at least one node will be provisioned in this zone.',
          })
          .exactOptional(),
        maintenancePolicy: MaintenancePolicySchema.meta({
          description:
            'Optional. The maintenance policy for the instance. If not provided, maintenance events can be performed at any time.',
        }).exactOptional(),
        maintenanceSchedule: MaintenanceScheduleSchema.meta({
          description:
            'Output only. Date and time of upcoming maintenance events which have been scheduled.',
          readOnly: true,
        }).exactOptional(),
        maintenanceVersion: z
          .string()
          .meta({
            description:
              'Optional. The self service update maintenance version. The version is date based such as "20210712_00_00".',
          })
          .exactOptional(),
        memorySizeGb: z
          .int32()
          .meta({ description: 'Required. Redis memory size in GiB.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. Unique name of the resource in this scope including project and location using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` Note: Redis instances are managed and addressed at regional level so location_id here refers to a GCP region; however, users may choose which specific zone (or collection of zones for cross-zone instances) an instance should be provisioned in. Refer to location_id and alternative_location_id fields for more details.',
          })
          .exactOptional(),
        nodes: z
          .array(NodeInfoSchema)
          .meta({ description: 'Output only. Info per node.', readOnly: true })
          .exactOptional(),
        persistenceConfig: PersistenceConfigSchema.meta({
          description: 'Optional. Persistence configuration parameters',
        }).exactOptional(),
        persistenceIamIdentity: z
          .string()
          .meta({
            description:
              'Output only. Cloud IAM identity used by import / export operations to transfer data to/from Cloud Storage. Format is "serviceAccount:". The value may change over time for a given instance so should be checked before each import/export operation.',
            readOnly: true,
          })
          .exactOptional(),
        port: z
          .int32()
          .meta({
            description: 'Output only. The port number of the exposed Redis endpoint.',
            readOnly: true,
          })
          .exactOptional(),
        readEndpoint: z
          .string()
          .meta({
            description:
              "Output only. Hostname or IP address of the exposed readonly Redis endpoint. Standard tier only. Targets all healthy replica nodes in instance. Replication is asynchronous and replica nodes will exhibit some lag behind the primary. Write requests must target 'host'.",
            readOnly: true,
          })
          .exactOptional(),
        readEndpointPort: z
          .int32()
          .meta({
            description:
              "Output only. The port number of the exposed readonly redis endpoint. Standard tier only. Write requests should target 'port'.",
            readOnly: true,
          })
          .exactOptional(),
        readReplicasMode: z
          .enum([
            'READ_REPLICAS_MODE_UNSPECIFIED',
            'READ_REPLICAS_DISABLED',
            'READ_REPLICAS_ENABLED',
          ])
          .meta({
            description:
              'Optional. Read replicas mode for the instance. Defaults to READ_REPLICAS_DISABLED.',
          })
          .exactOptional(),
        redisConfigs: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. Redis configuration parameters, according to http://redis.io/topics/config. Currently, the only supported parameters are: Redis version 3.2 and newer: * maxmemory-policy * notify-keyspace-events Redis version 4.0 and newer: * activedefrag * lfu-decay-time * lfu-log-factor * maxmemory-gb Redis version 5.0 and newer: * stream-node-max-bytes * stream-node-max-entries',
          })
          .exactOptional(),
        redisVersion: z
          .string()
          .meta({
            description:
              'Optional. The version of Redis software. If not provided, latest supported version will be used. Currently, the supported values are: * `REDIS_3_2` for Redis 3.2 compatibility * `REDIS_4_0` for Redis 4.0 compatibility (default) * `REDIS_5_0` for Redis 5.0 compatibility * `REDIS_6_X` for Redis 6.x compatibility',
          })
          .exactOptional(),
        replicaCount: z
          .int32()
          .meta({
            description:
              'Optional. The number of replica nodes. The valid range for the Standard Tier with read replicas enabled is [1-5] and defaults to 2. If read replicas are not enabled for a Standard Tier instance, the only valid value is 1 and the default is 1. The valid value for basic tier is 0 and the default is also 0.',
          })
          .exactOptional(),
        reservedIpRange: z
          .string()
          .meta({
            description:
              'Optional. For DIRECT_PEERING mode, the CIDR range of internal addresses that are reserved for this instance. Range must be unique and non-overlapping with existing subnets in an authorized network. For PRIVATE_SERVICE_ACCESS mode, the name of one allocated IP address ranges associated with this private service access connection. If not provided, the service will choose an unused /29 block, for example, 10.0.0.0/29 or 192.168.0.0/29. For READ_REPLICAS_ENABLED the default block size is /28.',
          })
          .exactOptional(),
        secondaryIpRange: z
          .string()
          .meta({
            description:
              'Optional. Additional IP range for node placement. Required when enabling read replicas on an existing instance. For DIRECT_PEERING mode value must be a CIDR range of size /28, or "auto". For PRIVATE_SERVICE_ACCESS mode value must be the name of an allocated address range associated with the private service access connection, or "auto".',
          })
          .exactOptional(),
        serverCaCerts: z
          .array(TlsCertificateSchema)
          .meta({
            description: 'Output only. List of server CA certificates for the instance.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'CREATING',
            'READY',
            'UPDATING',
            'DELETING',
            'REPAIRING',
            'MAINTENANCE',
            'IMPORTING',
            'FAILING_OVER',
          ])
          .meta({ description: 'Output only. The current state of this instance.', readOnly: true })
          .exactOptional(),
        statusMessage: z
          .string()
          .meta({
            description:
              'Output only. Additional information about the current status of this instance, if available.',
            readOnly: true,
          })
          .exactOptional(),
        suspensionReasons: z
          .array(z.enum(['SUSPENSION_REASON_UNSPECIFIED', 'CUSTOMER_MANAGED_KEY_ISSUE']))
          .meta({ description: 'Optional. reasons that causes instance in "SUSPENDED" state.' })
          .exactOptional(),
        tier: z
          .enum(['TIER_UNSPECIFIED', 'BASIC', 'STANDARD_HA'])
          .meta({ description: 'Required. The service tier of the instance.' })
          .exactOptional(),
        transitEncryptionMode: z
          .enum(['TRANSIT_ENCRYPTION_MODE_UNSPECIFIED', 'SERVER_AUTHENTICATION', 'DISABLED'])
          .meta({
            description:
              'Optional. The TLS mode of the Redis instance. If not provided, TLS is disabled for the instance.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
