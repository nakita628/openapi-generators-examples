import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        instance: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'applyAll?': type('boolean').describe(
          'Whether to apply the update to all nodes. If set to true, will explicitly restrict users from specifying any nodes, and apply software update to all nodes (where applicable) within the instance.',
        ),
        'nodeIds?': type('string[]').describe(
          'Nodes to which we should apply the update to. Note all the selected nodes are updated in parallel.',
        ),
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
      type({
        instance: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'rescheduleType?': type(
          "'RESCHEDULE_TYPE_UNSPECIFIED' | 'IMMEDIATE' | 'NEXT_AVAILABLE_WINDOW' | 'SPECIFIC_TIME'",
        ).describe(
          'Required. If reschedule type is SPECIFIC_TIME, must set up schedule_time as well.',
        ),
        'scheduleTime?': type('string').describe(
          'Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in RFC 3339 format, for example `2012-11-15T16:19:00.094Z`.',
        ),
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
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'updateMask?': type('string'),
        'authorizedNetwork?': type('string').describe(
          'The full name of the Google Compute Engine [network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected. If left unspecified, the `default` network will be used.',
        ),
        'createTime?': type('string').describe('Output only. The time the instance was created.'),
        'discoveryEndpoint?': type('string').describe(
          'Output only. Endpoint for the Discovery API.',
        ),
        'displayName?': type('string').describe(
          'User provided name for the instance, which is only used for display purposes. Cannot be more than 80 characters.',
        ),
        'instanceMessages?': type(InstanceMessageSchema)
          .array()
          .describe('List of messages that describe the current state of the Memcached instance.'),
        'labels?': type({ '[string]': 'string' }).describe(
          'Resource labels to represent user-provided metadata. Refer to cloud documentation on labels for more details. https://cloud.google.com/compute/docs/labeling-resources',
        ),
        'maintenancePolicy?': GoogleCloudMemcacheV1beta2MaintenancePolicySchema,
        'maintenanceSchedule?': MaintenanceScheduleSchema,
        'memcacheFullVersion?': type('string').describe(
          'Output only. The full version of memcached server running on this instance. System automatically determines the full memcached version for an instance based on the input MemcacheVersion. The full version format will be "memcached-1.5.16".',
        ),
        'memcacheNodes?': type(NodeSchema)
          .array()
          .describe(
            'Output only. List of Memcached nodes. Refer to Node message for more details.',
          ),
        'memcacheVersion?': type("'MEMCACHE_VERSION_UNSPECIFIED' | 'MEMCACHE_1_5'").describe(
          'The major version of Memcached software. If not provided, latest supported version will be used. Currently the latest supported major version is `MEMCACHE_1_5`. The minor version will be automatically determined by our system based on the latest supported minor version.',
        ),
        'nodeConfig?': NodeConfigSchema,
        'nodeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Required. Number of nodes in the Memcached instance.',
        ),
        'parameters?': MemcacheParametersSchema,
        'state?': type(
          "'STATE_UNSPECIFIED' | 'CREATING' | 'READY' | 'UPDATING' | 'DELETING' | 'PERFORMING_MAINTENANCE'",
        ).describe('Output only. The state of this Memcached instance.'),
        'updateAvailable?': type('boolean').describe(
          'Output only. Returns true if there is an update waiting to be applied',
        ),
        'updateTime?': type('string').describe('Output only. The time the instance was updated.'),
        'zones?': type('string[]').describe(
          'Zones in which Memcached nodes should be provisioned. Memcached nodes will be equally distributed across these zones. If not provided, the service will by default create nodes in all zones in the region for the instance.',
        ),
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
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'filter?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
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
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'filter?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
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
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'applyAll?': type('boolean').describe(
          'Whether to apply instance-level parameter group to all nodes. If set to true, users are restricted from specifying individual nodes, and `ApplyParameters` updates all nodes within the instance.',
        ),
        'nodeIds?': type('string[]').describe(
          'Nodes to which the instance-level parameter group is applied.',
        ),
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
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'parameters?': MemcacheParametersSchema,
        'updateMask?': type('string').describe('Required. Mask of fields to update.'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'filter?': type('string'),
        'orderBy?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'instanceId?': type('string'),
        'authorizedNetwork?': type('string').describe(
          'The full name of the Google Compute Engine [network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected. If left unspecified, the `default` network will be used.',
        ),
        'createTime?': type('string').describe('Output only. The time the instance was created.'),
        'discoveryEndpoint?': type('string').describe(
          'Output only. Endpoint for the Discovery API.',
        ),
        'displayName?': type('string').describe(
          'User provided name for the instance, which is only used for display purposes. Cannot be more than 80 characters.',
        ),
        'instanceMessages?': type(InstanceMessageSchema)
          .array()
          .describe('List of messages that describe the current state of the Memcached instance.'),
        'labels?': type({ '[string]': 'string' }).describe(
          'Resource labels to represent user-provided metadata. Refer to cloud documentation on labels for more details. https://cloud.google.com/compute/docs/labeling-resources',
        ),
        'maintenancePolicy?': GoogleCloudMemcacheV1beta2MaintenancePolicySchema,
        'maintenanceSchedule?': MaintenanceScheduleSchema,
        'memcacheFullVersion?': type('string').describe(
          'Output only. The full version of memcached server running on this instance. System automatically determines the full memcached version for an instance based on the input MemcacheVersion. The full version format will be "memcached-1.5.16".',
        ),
        'memcacheNodes?': type(NodeSchema)
          .array()
          .describe(
            'Output only. List of Memcached nodes. Refer to Node message for more details.',
          ),
        'memcacheVersion?': type("'MEMCACHE_VERSION_UNSPECIFIED' | 'MEMCACHE_1_5'").describe(
          'The major version of Memcached software. If not provided, latest supported version will be used. Currently the latest supported major version is `MEMCACHE_1_5`. The minor version will be automatically determined by our system based on the latest supported minor version.',
        ),
        'name?': type('string').describe(
          'Required. Unique name of the resource in this scope including project and location using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` Note: Memcached instances are managed and addressed at the regional level so `location_id` here refers to a Google Cloud region; however, users may choose which zones Memcached nodes should be provisioned in within an instance. Refer to zones field for more details.',
        ),
        'nodeConfig?': NodeConfigSchema,
        'nodeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Required. Number of nodes in the Memcached instance.',
        ),
        'parameters?': MemcacheParametersSchema,
        'state?': type(
          "'STATE_UNSPECIFIED' | 'CREATING' | 'READY' | 'UPDATING' | 'DELETING' | 'PERFORMING_MAINTENANCE'",
        ).describe('Output only. The state of this Memcached instance.'),
        'updateAvailable?': type('boolean').describe(
          'Output only. Returns true if there is an update waiting to be applied',
        ),
        'updateTime?': type('string').describe('Output only. The time the instance was updated.'),
        'zones?': type('string[]').describe(
          'Zones in which Memcached nodes should be provisioned. Memcached nodes will be equally distributed across these zones. If not provided, the service will by default create nodes in all zones in the region for the instance.',
        ),
      }),
    )
    .output(OperationSchema),
}
