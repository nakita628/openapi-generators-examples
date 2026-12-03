import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
} from '../components'

const t = initTRPC.create()

export const v1beta2Router = t.router({
  postV1beta2InstanceApplySoftwareUpdate: t.procedure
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
        instance: v.string(),
        applyAll: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to apply the update to all nodes. If set to true, will explicitly restrict users from specifying any nodes, and apply software update to all nodes (where applicable) within the instance.',
            ),
          ),
        ),
        nodeIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Nodes to which we should apply the update to. Note all the selected nodes are updated in parallel.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta2InstanceRescheduleMaintenance: t.procedure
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
        instance: v.string(),
        rescheduleType: v.optional(
          v.pipe(
            v.picklist([
              'RESCHEDULE_TYPE_UNSPECIFIED',
              'IMMEDIATE',
              'NEXT_AVAILABLE_WINDOW',
              'SPECIFIC_TIME',
            ]),
            v.description(
              'Required. If reschedule type is SPECIFIC_TIME, must set up schedule_time as well.',
            ),
          ),
        ),
        scheduleTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in RFC 3339 format, for example `2012-11-15T16:19:00.094Z`.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta2Name: t.procedure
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
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta2Name: t.procedure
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
  patchV1beta2Name: t.procedure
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
        updateMask: v.optional(v.string()),
        authorizedNetwork: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The full name of the Google Compute Engine [network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected. If left unspecified, the `default` network will be used.',
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time the instance was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        discoveryEndpoint: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Endpoint for the Discovery API.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User provided name for the instance, which is only used for display purposes. Cannot be more than 80 characters.',
            ),
          ),
        ),
        instanceMessages: v.optional(
          v.pipe(
            v.array(InstanceMessageSchema),
            v.description(
              'List of messages that describe the current state of the Memcached instance.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Resource labels to represent user-provided metadata. Refer to cloud documentation on labels for more details. https://cloud.google.com/compute/docs/labeling-resources',
            ),
          ),
        ),
        maintenancePolicy: v.optional(
          v.pipe(
            GoogleCloudMemcacheV1beta2MaintenancePolicySchema,
            v.description(
              'The maintenance policy for the instance. If not provided, the maintenance event will be performed based on Memorystore internal rollout schedule.',
            ),
          ),
        ),
        maintenanceSchedule: v.optional(
          v.pipe(
            MaintenanceScheduleSchema,
            v.description('Output only. Published maintenance schedule.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        memcacheFullVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The full version of memcached server running on this instance. System automatically determines the full memcached version for an instance based on the input MemcacheVersion. The full version format will be "memcached-1.5.16".',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        memcacheNodes: v.optional(
          v.pipe(
            v.array(NodeSchema),
            v.description(
              'Output only. List of Memcached nodes. Refer to Node message for more details.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        memcacheVersion: v.optional(
          v.pipe(
            v.picklist(['MEMCACHE_VERSION_UNSPECIFIED', 'MEMCACHE_1_5']),
            v.description(
              'The major version of Memcached software. If not provided, latest supported version will be used. Currently the latest supported major version is `MEMCACHE_1_5`. The minor version will be automatically determined by our system based on the latest supported minor version.',
            ),
          ),
        ),
        nodeConfig: v.optional(
          v.pipe(NodeConfigSchema, v.description('Required. Configuration for Memcached nodes.')),
        ),
        nodeCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Required. Number of nodes in the Memcached instance.'),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            MemcacheParametersSchema,
            v.description(
              'User defined parameters to apply to the memcached process on each node.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'CREATING',
              'READY',
              'UPDATING',
              'DELETING',
              'PERFORMING_MAINTENANCE',
            ]),
            v.description('Output only. The state of this Memcached instance.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateAvailable: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Returns true if there is an update waiting to be applied'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time the instance was updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        zones: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Zones in which Memcached nodes should be provisioned. Memcached nodes will be equally distributed across these zones. If not provided, the service will by default create nodes in all zones in the region for the instance.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta2NameLocations: t.procedure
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
  getV1beta2NameOperations: t.procedure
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
  postV1beta2NameApplyParameters: t.procedure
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
        applyAll: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to apply instance-level parameter group to all nodes. If set to true, users are restricted from specifying individual nodes, and `ApplyParameters` updates all nodes within the instance.',
            ),
          ),
        ),
        nodeIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Nodes to which the instance-level parameter group is applied.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta2NameCancel: t.procedure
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
  patchV1beta2NameUpdateParameters: t.procedure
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
        parameters: v.optional(
          v.pipe(
            MemcacheParametersSchema,
            v.description('The parameters to apply to the instance.'),
          ),
        ),
        updateMask: v.optional(
          v.pipe(v.string(), v.description('Required. Mask of fields to update.')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta2ParentInstances: t.procedure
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
    .output(ListInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta2ParentInstances: t.procedure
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
        instanceId: v.optional(v.string()),
        authorizedNetwork: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The full name of the Google Compute Engine [network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected. If left unspecified, the `default` network will be used.',
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time the instance was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        discoveryEndpoint: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Endpoint for the Discovery API.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User provided name for the instance, which is only used for display purposes. Cannot be more than 80 characters.',
            ),
          ),
        ),
        instanceMessages: v.optional(
          v.pipe(
            v.array(InstanceMessageSchema),
            v.description(
              'List of messages that describe the current state of the Memcached instance.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Resource labels to represent user-provided metadata. Refer to cloud documentation on labels for more details. https://cloud.google.com/compute/docs/labeling-resources',
            ),
          ),
        ),
        maintenancePolicy: v.optional(
          v.pipe(
            GoogleCloudMemcacheV1beta2MaintenancePolicySchema,
            v.description(
              'The maintenance policy for the instance. If not provided, the maintenance event will be performed based on Memorystore internal rollout schedule.',
            ),
          ),
        ),
        maintenanceSchedule: v.optional(
          v.pipe(
            MaintenanceScheduleSchema,
            v.description('Output only. Published maintenance schedule.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        memcacheFullVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The full version of memcached server running on this instance. System automatically determines the full memcached version for an instance based on the input MemcacheVersion. The full version format will be "memcached-1.5.16".',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        memcacheNodes: v.optional(
          v.pipe(
            v.array(NodeSchema),
            v.description(
              'Output only. List of Memcached nodes. Refer to Node message for more details.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        memcacheVersion: v.optional(
          v.pipe(
            v.picklist(['MEMCACHE_VERSION_UNSPECIFIED', 'MEMCACHE_1_5']),
            v.description(
              'The major version of Memcached software. If not provided, latest supported version will be used. Currently the latest supported major version is `MEMCACHE_1_5`. The minor version will be automatically determined by our system based on the latest supported minor version.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Unique name of the resource in this scope including project and location using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` Note: Memcached instances are managed and addressed at the regional level so `location_id` here refers to a Google Cloud region; however, users may choose which zones Memcached nodes should be provisioned in within an instance. Refer to zones field for more details.',
            ),
          ),
        ),
        nodeConfig: v.optional(
          v.pipe(NodeConfigSchema, v.description('Required. Configuration for Memcached nodes.')),
        ),
        nodeCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Required. Number of nodes in the Memcached instance.'),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            MemcacheParametersSchema,
            v.description(
              'User defined parameters to apply to the memcached process on each node.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'CREATING',
              'READY',
              'UPDATING',
              'DELETING',
              'PERFORMING_MAINTENANCE',
            ]),
            v.description('Output only. The state of this Memcached instance.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateAvailable: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Returns true if there is an update waiting to be applied'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time the instance was updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        zones: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Zones in which Memcached nodes should be provisioned. Memcached nodes will be equally distributed across these zones. If not provided, the service will by default create nodes in all zones in the region for the instance.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
