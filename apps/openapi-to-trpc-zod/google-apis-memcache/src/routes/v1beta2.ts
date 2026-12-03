import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1beta2Router = t.router({
  postV1beta2InstanceApplySoftwareUpdate: t.procedure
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
        instance: z.string(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta2InstanceRescheduleMaintenance: t.procedure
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
        instance: z.string(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta2Name: t.procedure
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
  deleteV1beta2Name: t.procedure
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
  patchV1beta2Name: t.procedure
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
        maintenancePolicy: GoogleCloudMemcacheV1beta2MaintenancePolicySchema.meta({
          description:
            'The maintenance policy for the instance. If not provided, the maintenance event will be performed based on Memorystore internal rollout schedule.',
        }).exactOptional(),
        maintenanceSchedule: MaintenanceScheduleSchema.meta({
          description: 'Output only. Published maintenance schedule.',
          readOnly: true,
        }).exactOptional(),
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
        nodeConfig: NodeConfigSchema.meta({
          description: 'Required. Configuration for Memcached nodes.',
        }).exactOptional(),
        nodeCount: z
          .int32()
          .meta({ description: 'Required. Number of nodes in the Memcached instance.' })
          .exactOptional(),
        parameters: MemcacheParametersSchema.meta({
          description: 'User defined parameters to apply to the memcached process on each node.',
        }).exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta2NameLocations: t.procedure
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
  getV1beta2NameOperations: t.procedure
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
  postV1beta2NameApplyParameters: t.procedure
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta2NameCancel: t.procedure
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
  patchV1beta2NameUpdateParameters: t.procedure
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
        parameters: MemcacheParametersSchema.meta({
          description: 'The parameters to apply to the instance.',
        }).exactOptional(),
        updateMask: z
          .string()
          .meta({ description: 'Required. Mask of fields to update.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta2ParentInstances: t.procedure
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
    .output(ListInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta2ParentInstances: t.procedure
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
        maintenancePolicy: GoogleCloudMemcacheV1beta2MaintenancePolicySchema.meta({
          description:
            'The maintenance policy for the instance. If not provided, the maintenance event will be performed based on Memorystore internal rollout schedule.',
        }).exactOptional(),
        maintenanceSchedule: MaintenanceScheduleSchema.meta({
          description: 'Output only. Published maintenance schedule.',
          readOnly: true,
        }).exactOptional(),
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
        nodeConfig: NodeConfigSchema.meta({
          description: 'Required. Configuration for Memcached nodes.',
        }).exactOptional(),
        nodeCount: z
          .int32()
          .meta({ description: 'Required. Number of nodes in the Memcached instance.' })
          .exactOptional(),
        parameters: MemcacheParametersSchema.meta({
          description: 'User defined parameters to apply to the memcached process on each node.',
        }).exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
