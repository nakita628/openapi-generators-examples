import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AllowedClientSchema,
  EmptySchema,
  FetchInstanceProvisioningSettingsResponseSchema,
  GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema,
  InstanceConfigSchema,
  ListInstancesResponseSchema,
  ListLocationsResponseSchema,
  ListLunsResponseSchema,
  ListNetworkUsageResponseSchema,
  ListNetworksResponseSchema,
  ListNfsSharesResponseSchema,
  ListProvisioningQuotasResponseSchema,
  ListSSHKeysResponseSchema,
  ListVolumeSnapshotsResponseSchema,
  ListVolumesResponseSchema,
  LunSchema,
  NetworkConfigSchema,
  NetworkSchema,
  OperationSchema,
  ProvisioningConfigSchema,
  SSHKeySchema,
  SnapshotReservationDetailSchema,
  SubmitProvisioningConfigResponseSchema,
  VolumeConfigSchema,
  VolumeSchema,
  VolumeSnapshotSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2InstanceDetachLun: t.procedure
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
        lun: z
          .string()
          .meta({ description: 'Required. Name of the Lun to detach.' })
          .exactOptional(),
        skipReboot: z
          .boolean()
          .meta({ description: 'If true, performs lun unmapping without instance reboot.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationInstanceProvisioningSettingsFetch: t.procedure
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
        location: z.string(),
      }),
    )
    .output(FetchInstanceProvisioningSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationNetworksListNetworkUsage: t.procedure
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
        location: z.string(),
      }),
    )
    .output(ListNetworkUsageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Name: t.procedure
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
    .output(VolumeSnapshotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Name: t.procedure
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
  patchV2Name: t.procedure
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
        attached: z
          .boolean()
          .meta({
            description:
              'Output only. Is the Volume attached at at least one instance. This field is a lightweight counterpart of `instances` field. It is filled in List responses as well.',
            readOnly: true,
          })
          .exactOptional(),
        autoGrownSizeGib: z
          .string()
          .meta({
            description:
              'The size, in GiB, that this storage volume has expanded as a result of an auto grow policy. In the absence of auto-grow, the value is 0.',
          })
          .exactOptional(),
        bootVolume: z
          .boolean()
          .meta({
            description:
              'Output only. Whether this volume is a boot volume. A boot volume is one which contains a boot LUN.',
            readOnly: true,
          })
          .exactOptional(),
        currentSizeGib: z
          .string()
          .meta({
            description:
              'The current size of this storage volume, in GiB, including space reserved for snapshots. This size might be different than the requested size if the storage volume has been configured with auto grow or auto shrink.',
          })
          .exactOptional(),
        emergencySizeGib: z
          .string()
          .meta({
            description:
              'Additional emergency size that was requested for this Volume, in GiB. current_size_gib includes this value.',
          })
          .exactOptional(),
        expireTime: z
          .string()
          .meta({
            description:
              'Output only. Time after which volume will be fully deleted. It is filled only for volumes in COOLOFF state.',
            readOnly: true,
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'An identifier for the `Volume`, generated by the backend.' })
          .exactOptional(),
        instances: z
          .array(z.string())
          .meta({
            description:
              'Output only. Instances this Volume is attached to. This field is set only in Get requests.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Labels as key value pairs.' })
          .exactOptional(),
        maxSizeGib: z
          .string()
          .meta({
            description: 'Maximum size volume can be expanded to in case of evergency, in GiB.',
          })
          .exactOptional(),
        notes: z
          .string()
          .meta({
            description:
              'Input only. User-specified notes for new Volume. Used to provision Volumes that require manual intervention.',
          })
          .exactOptional(),
        originallyRequestedSizeGib: z
          .string()
          .meta({ description: 'Originally requested size, in GiB.' })
          .exactOptional(),
        performanceTier: z
          .enum([
            'VOLUME_PERFORMANCE_TIER_UNSPECIFIED',
            'VOLUME_PERFORMANCE_TIER_SHARED',
            'VOLUME_PERFORMANCE_TIER_ASSIGNED',
            'VOLUME_PERFORMANCE_TIER_HT',
          ])
          .meta({ description: 'Immutable. Performance tier of the Volume. Default is SHARED.' })
          .exactOptional(),
        pod: z.string().meta({ description: 'Immutable. Pod name.' }).exactOptional(),
        protocol: z
          .enum(['PROTOCOL_UNSPECIFIED', 'FIBRE_CHANNEL', 'NFS'])
          .meta({ description: 'Output only. Storage protocol for the Volume.', readOnly: true })
          .exactOptional(),
        remainingSpaceGib: z
          .string()
          .meta({
            description:
              'The space remaining in the storage volume for new LUNs, in GiB, excluding space reserved for snapshots.',
          })
          .exactOptional(),
        requestedSizeGib: z
          .string()
          .meta({ description: 'The requested size of this storage volume, in GiB.' })
          .exactOptional(),
        snapshotAutoDeleteBehavior: z
          .enum([
            'SNAPSHOT_AUTO_DELETE_BEHAVIOR_UNSPECIFIED',
            'DISABLED',
            'OLDEST_FIRST',
            'NEWEST_FIRST',
          ])
          .meta({ description: 'The behavior to use when snapshot reserved space is full.' })
          .exactOptional(),
        snapshotEnabled: z
          .boolean()
          .meta({ description: 'Whether snapshots are enabled.' })
          .exactOptional(),
        snapshotReservationDetail: SnapshotReservationDetailSchema.meta({
          description: 'Details about snapshot space reservation and usage on the storage volume.',
        }).exactOptional(),
        snapshotSchedulePolicy: z
          .string()
          .meta({
            description: 'The name of the snapshot schedule policy in use for this volume, if any.',
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'CREATING', 'READY', 'DELETING', 'UPDATING', 'COOL_OFF'])
          .meta({ description: 'The state of this storage volume.' })
          .exactOptional(),
        storageAggregatePool: z
          .string()
          .meta({
            description:
              'Input only. Name of the storage aggregate pool to allocate the volume in. Can be used only for VOLUME_PERFORMANCE_TIER_ASSIGNED volumes.',
          })
          .exactOptional(),
        storageType: z
          .enum(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD'])
          .meta({ description: 'The storage type for this volume.' })
          .exactOptional(),
        workloadProfile: z
          .enum(['WORKLOAD_PROFILE_UNSPECIFIED', 'GENERIC', 'HANA'])
          .meta({ description: 'The workload profile for the volume.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2NameLocations: t.procedure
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
  postV2NameDisableInteractiveSerialConsole: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameEnableInteractiveSerialConsole: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameEvict: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameRename: t.procedure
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
        newVolumeId: z
          .string()
          .meta({ description: 'Required. The new `id` of the volume.' })
          .exactOptional(),
      }),
    )
    .output(VolumeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameReset: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameStart: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameStop: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentInstances: t.procedure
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
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentInstances: t.procedure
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
        createTime: z
          .string()
          .meta({ description: 'Output only. Create a time stamp.', readOnly: true })
          .exactOptional(),
        firmwareVersion: z
          .string()
          .meta({
            description: 'Output only. The firmware version for the instance.',
            readOnly: true,
          })
          .exactOptional(),
        hyperthreadingEnabled: z
          .boolean()
          .meta({
            description:
              'True if you enable hyperthreading for the server, otherwise false. The default value is false.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Output only. An identifier for the `Instance`, generated by the backend.',
            readOnly: true,
          })
          .exactOptional(),
        interactiveSerialConsoleEnabled: z
          .boolean()
          .meta({
            description:
              'Output only. True if the interactive serial console feature is enabled for the instance, false otherwise. The default value is false.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Labels as key value pairs.' })
          .exactOptional(),
        logicalInterfaces: z
          .array(GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema)
          .meta({
            description:
              'List of logical interfaces for the instance. The number of logical interfaces will be the same as number of hardware bond/nic on the chosen network template. For the non-multivlan configurations (for eg, existing servers) that use existing default network template (bondaa-bondaa), both the Instance.networks field and the Instance.logical_interfaces fields will be filled to ensure backward compatibility. For the others, only Instance.logical_interfaces will be filled.',
          })
          .exactOptional(),
        loginInfo: z
          .string()
          .meta({
            description: 'Output only. Text field about info for logging in.',
            readOnly: true,
          })
          .exactOptional(),
        luns: z
          .array(LunSchema)
          .meta({ description: 'Immutable. List of LUNs associated with this server.' })
          .exactOptional(),
        machineType: z
          .string()
          .meta({
            description:
              'Immutable. The server type. [Available server types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Immutable. The resource name of this `Instance`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/instances/{instance}`',
          })
          .exactOptional(),
        networkTemplate: z
          .string()
          .meta({
            description:
              'Instance network template name. For eg, bondaa-bondaa, bondab-nic, etc. Generally, the template name follows the syntax of "bond" or "nic".',
          })
          .exactOptional(),
        networks: z
          .array(NetworkSchema)
          .meta({
            description: 'Output only. List of networks associated with this server.',
            readOnly: true,
          })
          .exactOptional(),
        osImage: z
          .string()
          .meta({ description: 'The OS image currently installed on the server.' })
          .exactOptional(),
        pod: z
          .string()
          .meta({
            description:
              'Immutable. Pod name. Pod is an independent part of infrastructure. Instance can be connected to the assets (networks, volumes) allocated in the same pod only.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'PROVISIONING',
            'RUNNING',
            'DELETED',
            'UPDATING',
            'STARTING',
            'STOPPING',
            'SHUTDOWN',
          ])
          .meta({ description: 'Output only. The state of the server.', readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. Update a time stamp.', readOnly: true })
          .exactOptional(),
        volumes: z
          .array(VolumeSchema)
          .meta({
            description:
              "Input only. List of Volumes to attach to this Instance on creation. This field won't be populated in Get/List responses.",
          })
          .exactOptional(),
        workloadProfile: z
          .enum([
            'WORKLOAD_PROFILE_UNSPECIFIED',
            'WORKLOAD_PROFILE_GENERIC',
            'WORKLOAD_PROFILE_HANA',
          ])
          .meta({ description: 'The workload profile for the instance.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentLuns: t.procedure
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
    .output(ListLunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentNetworks: t.procedure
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
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListNetworksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentNfsShares: t.procedure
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
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListNfsSharesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentNfsShares: t.procedure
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
        allowedClients: z
          .array(AllowedClientSchema)
          .meta({ description: 'List of allowed access points.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Output only. An identifier for the NFS share, generated by the backend. This is the same value as nfs_share_id and will replace it in the future.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Labels as key value pairs.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Immutable. The name of the NFS share.' })
          .exactOptional(),
        nfsShareId: z
          .string()
          .meta({
            description:
              'Output only. An identifier for the NFS share, generated by the backend. This field will be deprecated in the future, use `id` instead.',
            readOnly: true,
          })
          .exactOptional(),
        requestedSizeGib: z
          .string()
          .meta({ description: 'The requested size, in GiB.' })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'PROVISIONED', 'CREATING', 'UPDATING', 'DELETING'])
          .meta({ description: 'Output only. The state of the NFS share.', readOnly: true })
          .exactOptional(),
        storageType: z
          .enum(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD'])
          .meta({ description: 'Immutable. The storage type of the underlying volume.' })
          .exactOptional(),
        volume: z
          .string()
          .meta({
            description:
              'Output only. The underlying volume of the share. Created automatically during provisioning.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentProvisioningConfigs: t.procedure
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
        email: z.string().exactOptional(),
        cloudConsoleUri: z
          .string()
          .meta({
            description: 'Output only. URI to Cloud Console UI view of this provisioning config.',
            readOnly: true,
          })
          .exactOptional(),
        customId: z
          .string()
          .meta({
            description: 'Optional. The user-defined identifier of the provisioning config.',
          })
          .exactOptional(),
        handoverServiceAccount: z
          .string()
          .meta({
            description:
              'A service account to enable customers to access instance credentials upon handover.',
          })
          .exactOptional(),
        instances: z
          .array(InstanceConfigSchema)
          .meta({ description: 'Instances to be created.' })
          .exactOptional(),
        location: z
          .string()
          .meta({
            description:
              'Optional. Location name of this ProvisioningConfig. It is optional only for Intake UI transition period.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The system-generated name of the provisioning config. This follows the UUID format.',
            readOnly: true,
          })
          .exactOptional(),
        networks: z
          .array(NetworkConfigSchema)
          .meta({ description: 'Networks to be created.' })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'DRAFT',
            'SUBMITTED',
            'PROVISIONING',
            'PROVISIONED',
            'VALIDATED',
            'CANCELLED',
            'FAILED',
          ])
          .meta({ description: 'Output only. State of ProvisioningConfig.', readOnly: true })
          .exactOptional(),
        statusMessage: z
          .string()
          .meta({ description: 'Optional status messages associated with the FAILED state.' })
          .exactOptional(),
        ticketId: z
          .string()
          .meta({ description: 'A generated ticket id to track provisioning request.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. Last update timestamp.', readOnly: true })
          .exactOptional(),
        volumes: z
          .array(VolumeConfigSchema)
          .meta({ description: 'Volumes to be created.' })
          .exactOptional(),
        vpcScEnabled: z
          .boolean()
          .meta({ description: 'If true, VPC SC is enabled for the cluster.' })
          .exactOptional(),
      }),
    )
    .output(ProvisioningConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentProvisioningConfigsSubmit: t.procedure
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
        email: z
          .string()
          .meta({
            description:
              'Optional. Email provided to send a confirmation with provisioning config to.',
          })
          .exactOptional(),
        provisioningConfig: ProvisioningConfigSchema.meta({
          description: 'Required. The ProvisioningConfig to create.',
        }).exactOptional(),
      }),
    )
    .output(SubmitProvisioningConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentProvisioningQuotas: t.procedure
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
    .output(ListProvisioningQuotasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentSnapshots: t.procedure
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
    .output(ListVolumeSnapshotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentSnapshots: t.procedure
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
        createTime: z
          .string()
          .meta({ description: 'Output only. The creation time of the snapshot.', readOnly: true })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the snapshot.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Output only. An identifier for the snapshot, generated by the backend.',
            readOnly: true,
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the snapshot.' }).exactOptional(),
        storageVolume: z
          .string()
          .meta({
            description: 'Output only. The name of the volume which this snapshot belongs to.',
            readOnly: true,
          })
          .exactOptional(),
        type: z
          .enum(['SNAPSHOT_TYPE_UNSPECIFIED', 'AD_HOC', 'SCHEDULED'])
          .meta({
            description:
              'Output only. The type of the snapshot which indicates whether it was scheduled or manual/ad-hoc.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(VolumeSnapshotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentSshKeys: t.procedure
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
    .output(ListSSHKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentSshKeys: t.procedure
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
        sshKeyId: z.string().exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The name of this SSH key. Currently, the only valid value for the location is "global".',
            readOnly: true,
          })
          .exactOptional(),
        publicKey: z
          .string()
          .meta({
            description: 'The public SSH key. This must be in OpenSSH .authorized_keys format.',
          })
          .exactOptional(),
      }),
    )
    .output(SSHKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentVolumes: t.procedure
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
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListVolumesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VolumeSnapshotRestoreVolumeSnapshot: t.procedure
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
        volumeSnapshot: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VolumeResize: t.procedure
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
        volume: z.string(),
        sizeGib: z.string().meta({ description: 'New Volume size, in GiB.' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
