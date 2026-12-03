import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  EmptySchema,
  GoogleCloudMemcacheV1beta2MaintenancePolicySchema,
  InstanceMessageSchema,
  ListInstancesResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  MaintenanceScheduleSchema,
  MemcacheParametersSchema,
  NodeConfigSchema,
  NodeSchema,
  OperationSchema,
} from './components'

export const contract = {
  postV1beta2InstanceApplySoftwareUpdate: oc
    .route({
      method: 'POST',
      path: '/v1beta2/{instance}:applySoftwareUpdate',
      tags: ['projects'],
      description: 'Updates software on the selected nodes of the Instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        instance: z.string(),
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
        applyAll: z
          .boolean()
          .meta({
            description:
              'Whether to apply the update to all nodes. If set to true, will explicitly restrict users from specifying any nodes, and apply software update to all nodes (where applicable) within the instance.',
          })
          .exactOptional(),
        nodeIds: z
          .array(z.string())
          .meta({
            description:
              'Nodes to which we should apply the update to. Note all the selected nodes are updated in parallel.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1beta2InstanceRescheduleMaintenance: oc
    .route({
      method: 'POST',
      path: '/v1beta2/{instance}:rescheduleMaintenance',
      tags: ['projects'],
      description: 'Performs the apply phase of the RescheduleMaintenance verb.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        instance: z.string(),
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
              'Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in RFC 3339 format, for example `2012-11-15T16:19:00.094Z`.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1beta2Name: oc
    .route({
      method: 'GET',
      path: '/v1beta2/{name}',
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
  deleteV1beta2Name: oc
    .route({
      method: 'DELETE',
      path: '/v1beta2/{name}',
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
  patchV1beta2Name: oc
    .route({
      method: 'PATCH',
      path: '/v1beta2/{name}',
      tags: ['projects'],
      description: 'Updates an existing Instance in a given project and location.',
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
        authorizedNetwork: z
          .string()
          .meta({
            description:
              'The full name of the Google Compute Engine [network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected. If left unspecified, the `default` network will be used.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time the instance was created.', readOnly: true })
          .exactOptional(),
        discoveryEndpoint: z
          .string()
          .meta({ description: 'Output only. Endpoint for the Discovery API.', readOnly: true })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'User provided name for the instance, which is only used for display purposes. Cannot be more than 80 characters.',
          })
          .exactOptional(),
        instanceMessages: z
          .array(InstanceMessageSchema)
          .meta({
            description:
              'List of messages that describe the current state of the Memcached instance.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Resource labels to represent user-provided metadata. Refer to cloud documentation on labels for more details. https://cloud.google.com/compute/docs/labeling-resources',
          })
          .exactOptional(),
        maintenancePolicy: GoogleCloudMemcacheV1beta2MaintenancePolicySchema.exactOptional(),
        maintenanceSchedule: MaintenanceScheduleSchema.exactOptional(),
        memcacheFullVersion: z
          .string()
          .meta({
            description:
              'Output only. The full version of memcached server running on this instance. System automatically determines the full memcached version for an instance based on the input MemcacheVersion. The full version format will be "memcached-1.5.16".',
            readOnly: true,
          })
          .exactOptional(),
        memcacheNodes: z
          .array(NodeSchema)
          .meta({
            description:
              'Output only. List of Memcached nodes. Refer to Node message for more details.',
            readOnly: true,
          })
          .exactOptional(),
        memcacheVersion: z
          .enum(['MEMCACHE_VERSION_UNSPECIFIED', 'MEMCACHE_1_5'])
          .meta({
            description:
              'The major version of Memcached software. If not provided, latest supported version will be used. Currently the latest supported major version is `MEMCACHE_1_5`. The minor version will be automatically determined by our system based on the latest supported minor version.',
          })
          .exactOptional(),
        nodeConfig: NodeConfigSchema.exactOptional(),
        nodeCount: z
          .int32()
          .meta({ description: 'Required. Number of nodes in the Memcached instance.' })
          .exactOptional(),
        parameters: MemcacheParametersSchema.exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'CREATING',
            'READY',
            'UPDATING',
            'DELETING',
            'PERFORMING_MAINTENANCE',
          ])
          .meta({
            description: 'Output only. The state of this Memcached instance.',
            readOnly: true,
          })
          .exactOptional(),
        updateAvailable: z
          .boolean()
          .meta({
            description: 'Output only. Returns true if there is an update waiting to be applied',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The time the instance was updated.', readOnly: true })
          .exactOptional(),
        zones: z
          .array(z.string())
          .meta({
            description:
              'Zones in which Memcached nodes should be provisioned. Memcached nodes will be equally distributed across these zones. If not provided, the service will by default create nodes in all zones in the region for the instance.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1beta2NameLocations: oc
    .route({
      method: 'GET',
      path: '/v1beta2/{name}/locations',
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
  getV1beta2NameOperations: oc
    .route({
      method: 'GET',
      path: '/v1beta2/{name}/operations',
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
  postV1beta2NameApplyParameters: oc
    .route({
      method: 'POST',
      path: '/v1beta2/{name}:applyParameters',
      tags: ['projects'],
      description:
        '`ApplyParameters` restarts the set of specified nodes in order to update them to the current set of parameters for the Memcached Instance.',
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
        applyAll: z
          .boolean()
          .meta({
            description:
              'Whether to apply instance-level parameter group to all nodes. If set to true, users are restricted from specifying individual nodes, and `ApplyParameters` updates all nodes within the instance.',
          })
          .exactOptional(),
        nodeIds: z
          .array(z.string())
          .meta({ description: 'Nodes to which the instance-level parameter group is applied.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1beta2NameCancel: oc
    .route({
      method: 'POST',
      path: '/v1beta2/{name}:cancel',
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
  patchV1beta2NameUpdateParameters: oc
    .route({
      method: 'PATCH',
      path: '/v1beta2/{name}:updateParameters',
      tags: ['projects'],
      description:
        'Updates the defined Memcached parameters for an existing instance. This method only stages the parameters, it must be followed by `ApplyParameters` to apply the parameters to nodes of the Memcached instance.',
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
        parameters: MemcacheParametersSchema.exactOptional(),
        updateMask: z
          .string()
          .meta({ description: 'Required. Mask of fields to update.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1beta2ParentInstances: oc
    .route({
      method: 'GET',
      path: '/v1beta2/{parent}/instances',
      tags: ['projects'],
      description: 'Lists Instances in a given location.',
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListInstancesResponseSchema),
  postV1beta2ParentInstances: oc
    .route({
      method: 'POST',
      path: '/v1beta2/{parent}/instances',
      tags: ['projects'],
      description: 'Creates a new Instance in a given location.',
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
        authorizedNetwork: z
          .string()
          .meta({
            description:
              'The full name of the Google Compute Engine [network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected. If left unspecified, the `default` network will be used.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time the instance was created.', readOnly: true })
          .exactOptional(),
        discoveryEndpoint: z
          .string()
          .meta({ description: 'Output only. Endpoint for the Discovery API.', readOnly: true })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'User provided name for the instance, which is only used for display purposes. Cannot be more than 80 characters.',
          })
          .exactOptional(),
        instanceMessages: z
          .array(InstanceMessageSchema)
          .meta({
            description:
              'List of messages that describe the current state of the Memcached instance.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Resource labels to represent user-provided metadata. Refer to cloud documentation on labels for more details. https://cloud.google.com/compute/docs/labeling-resources',
          })
          .exactOptional(),
        maintenancePolicy: GoogleCloudMemcacheV1beta2MaintenancePolicySchema.exactOptional(),
        maintenanceSchedule: MaintenanceScheduleSchema.exactOptional(),
        memcacheFullVersion: z
          .string()
          .meta({
            description:
              'Output only. The full version of memcached server running on this instance. System automatically determines the full memcached version for an instance based on the input MemcacheVersion. The full version format will be "memcached-1.5.16".',
            readOnly: true,
          })
          .exactOptional(),
        memcacheNodes: z
          .array(NodeSchema)
          .meta({
            description:
              'Output only. List of Memcached nodes. Refer to Node message for more details.',
            readOnly: true,
          })
          .exactOptional(),
        memcacheVersion: z
          .enum(['MEMCACHE_VERSION_UNSPECIFIED', 'MEMCACHE_1_5'])
          .meta({
            description:
              'The major version of Memcached software. If not provided, latest supported version will be used. Currently the latest supported major version is `MEMCACHE_1_5`. The minor version will be automatically determined by our system based on the latest supported minor version.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. Unique name of the resource in this scope including project and location using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` Note: Memcached instances are managed and addressed at the regional level so `location_id` here refers to a Google Cloud region; however, users may choose which zones Memcached nodes should be provisioned in within an instance. Refer to zones field for more details.',
          })
          .exactOptional(),
        nodeConfig: NodeConfigSchema.exactOptional(),
        nodeCount: z
          .int32()
          .meta({ description: 'Required. Number of nodes in the Memcached instance.' })
          .exactOptional(),
        parameters: MemcacheParametersSchema.exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'CREATING',
            'READY',
            'UPDATING',
            'DELETING',
            'PERFORMING_MAINTENANCE',
          ])
          .meta({
            description: 'Output only. The state of this Memcached instance.',
            readOnly: true,
          })
          .exactOptional(),
        updateAvailable: z
          .boolean()
          .meta({
            description: 'Output only. Returns true if there is an update waiting to be applied',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The time the instance was updated.', readOnly: true })
          .exactOptional(),
        zones: z
          .array(z.string())
          .meta({
            description:
              'Zones in which Memcached nodes should be provisioned. Memcached nodes will be equally distributed across these zones. If not provided, the service will by default create nodes in all zones in the region for the instance.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
}
