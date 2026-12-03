import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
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
    .output(OperationSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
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
    .output(EmptySchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        'Updates the metadata and configuration of a specific Redis instance. Completed longrunning.Operation will contain the new instance object in the response field. The returned operation is automatically deleted after a few hours, so there is no need to call DeleteOperation.',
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
        maintenancePolicy: MaintenancePolicySchema.exactOptional(),
        maintenanceSchedule: MaintenanceScheduleSchema.exactOptional(),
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
        persistenceConfig: PersistenceConfigSchema.exactOptional(),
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
    .output(OperationSchema),
  getV1NameAuthString: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/authString',
      tags: ['projects'],
      description:
        'Gets the AUTH string for a Redis instance. If AUTH is not enabled for the instance the response will be empty. This information is not included in the details returned to GetInstance.',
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
    .output(InstanceAuthStringSchema),
  getV1NameLocations: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListLocationsResponseSchema),
  getV1NameOperations: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListOperationsResponseSchema),
  postV1NameCancel: oc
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
    .output(EmptySchema),
  postV1NameExport: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:export',
      tags: ['projects'],
      description:
        'Export Redis instance data into a Redis RDB format file in Cloud Storage. Redis will continue serving during this operation. The returned operation is automatically deleted after a few hours, so there is no need to call DeleteOperation.',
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
        outputConfig: OutputConfigSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1NameFailover: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:failover',
      tags: ['projects'],
      description:
        'Initiates a failover of the primary node to current replica node for a specific STANDARD tier Cloud Memorystore for Redis instance.',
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
        dataProtectionMode: z
          .enum(['DATA_PROTECTION_MODE_UNSPECIFIED', 'LIMITED_DATA_LOSS', 'FORCE_DATA_LOSS'])
          .meta({
            description:
              "Optional. Available data protection modes that the user can choose. If it's unspecified, data protection mode will be LIMITED_DATA_LOSS by default.",
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1NameImport: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:import',
      tags: ['projects'],
      description:
        'Import a Redis RDB snapshot file from Cloud Storage into a Redis instance. Redis may stop serving during this operation. Instance state will be IMPORTING for entire operation. When complete, the instance will contain only data from the imported file. The returned operation is automatically deleted after a few hours, so there is no need to call DeleteOperation.',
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
        inputConfig: InputConfigSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1NameRescheduleMaintenance: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:rescheduleMaintenance',
      tags: ['projects'],
      description: 'Reschedule maintenance for a given instance in a given project and location.',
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
    .output(OperationSchema),
  postV1NameUpgrade: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:upgrade',
      tags: ['projects'],
      description: 'Upgrades Redis instance to the newer Redis version specified in the request.',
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
        redisVersion: z
          .string()
          .meta({
            description: 'Required. Specifies the target version of Redis software to upgrade to.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1ParentInstances: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/instances',
      tags: ['projects'],
      description:
        'Lists all Redis instances owned by a project in either the specified location (region) or all locations. The location should have the following format: * `projects/{project_id}/locations/{location_id}` If `location_id` is specified as `-` (wildcard), then all regions available to the project are queried, and the results are aggregated.',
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListInstancesResponseSchema),
  postV1ParentInstances: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/instances',
      tags: ['projects'],
      description:
        "Creates a Redis instance based on the specified tier and memory size. By default, the instance is accessible from the project's [default network](https://cloud.google.com/vpc/docs/vpc). The creation is executed asynchronously and callers may check the returned operation to track its progress. Once the operation is completed the Redis instance will be fully functional. Completed longrunning.Operation will contain the new instance object in the response field. The returned operation is automatically deleted after a few hours, so there is no need to call DeleteOperation.",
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
        maintenancePolicy: MaintenancePolicySchema.exactOptional(),
        maintenanceSchedule: MaintenanceScheduleSchema.exactOptional(),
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
        persistenceConfig: PersistenceConfigSchema.exactOptional(),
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
    .output(OperationSchema),
}
