import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
        lun: v.optional(v.pipe(v.string(), v.description('Required. Name of the Lun to detach.'))),
        skipReboot: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, performs lun unmapping without instance reboot.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationInstanceProvisioningSettingsFetch: t.procedure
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
        location: v.string(),
      }),
    )
    .output(FetchInstanceProvisioningSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationNetworksListNetworkUsage: t.procedure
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
        location: v.string(),
      }),
    )
    .output(ListNetworkUsageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Name: t.procedure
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
    .output(VolumeSnapshotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Name: t.procedure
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
  patchV2Name: t.procedure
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
        attached: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Is the Volume attached at at least one instance. This field is a lightweight counterpart of `instances` field. It is filled in List responses as well.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        autoGrownSizeGib: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The size, in GiB, that this storage volume has expanded as a result of an auto grow policy. In the absence of auto-grow, the value is 0.',
            ),
          ),
        ),
        bootVolume: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether this volume is a boot volume. A boot volume is one which contains a boot LUN.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        currentSizeGib: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The current size of this storage volume, in GiB, including space reserved for snapshots. This size might be different than the requested size if the storage volume has been configured with auto grow or auto shrink.',
            ),
          ),
        ),
        emergencySizeGib: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Additional emergency size that was requested for this Volume, in GiB. current_size_gib includes this value.',
            ),
          ),
        ),
        expireTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Time after which volume will be fully deleted. It is filled only for volumes in COOLOFF state.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('An identifier for the `Volume`, generated by the backend.'),
          ),
        ),
        instances: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Output only. Instances this Volume is attached to. This field is set only in Get requests.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('Labels as key value pairs.')),
        ),
        maxSizeGib: v.optional(
          v.pipe(
            v.string(),
            v.description('Maximum size volume can be expanded to in case of evergency, in GiB.'),
          ),
        ),
        notes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Input only. User-specified notes for new Volume. Used to provision Volumes that require manual intervention.',
            ),
          ),
        ),
        originallyRequestedSizeGib: v.optional(
          v.pipe(v.string(), v.description('Originally requested size, in GiB.')),
        ),
        performanceTier: v.optional(
          v.pipe(
            v.picklist([
              'VOLUME_PERFORMANCE_TIER_UNSPECIFIED',
              'VOLUME_PERFORMANCE_TIER_SHARED',
              'VOLUME_PERFORMANCE_TIER_ASSIGNED',
              'VOLUME_PERFORMANCE_TIER_HT',
            ]),
            v.description('Immutable. Performance tier of the Volume. Default is SHARED.'),
          ),
        ),
        pod: v.optional(v.pipe(v.string(), v.description('Immutable. Pod name.'))),
        protocol: v.optional(
          v.pipe(
            v.picklist(['PROTOCOL_UNSPECIFIED', 'FIBRE_CHANNEL', 'NFS']),
            v.description('Output only. Storage protocol for the Volume.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        remainingSpaceGib: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The space remaining in the storage volume for new LUNs, in GiB, excluding space reserved for snapshots.',
            ),
          ),
        ),
        requestedSizeGib: v.optional(
          v.pipe(v.string(), v.description('The requested size of this storage volume, in GiB.')),
        ),
        snapshotAutoDeleteBehavior: v.optional(
          v.pipe(
            v.picklist([
              'SNAPSHOT_AUTO_DELETE_BEHAVIOR_UNSPECIFIED',
              'DISABLED',
              'OLDEST_FIRST',
              'NEWEST_FIRST',
            ]),
            v.description('The behavior to use when snapshot reserved space is full.'),
          ),
        ),
        snapshotEnabled: v.optional(
          v.pipe(v.boolean(), v.description('Whether snapshots are enabled.')),
        ),
        snapshotReservationDetail: v.optional(
          v.pipe(
            SnapshotReservationDetailSchema,
            v.description(
              'Details about snapshot space reservation and usage on the storage volume.',
            ),
          ),
        ),
        snapshotSchedulePolicy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the snapshot schedule policy in use for this volume, if any.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'CREATING',
              'READY',
              'DELETING',
              'UPDATING',
              'COOL_OFF',
            ]),
            v.description('The state of this storage volume.'),
          ),
        ),
        storageAggregatePool: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Input only. Name of the storage aggregate pool to allocate the volume in. Can be used only for VOLUME_PERFORMANCE_TIER_ASSIGNED volumes.',
            ),
          ),
        ),
        storageType: v.optional(
          v.pipe(
            v.picklist(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD']),
            v.description('The storage type for this volume.'),
          ),
        ),
        workloadProfile: v.optional(
          v.pipe(
            v.picklist(['WORKLOAD_PROFILE_UNSPECIFIED', 'GENERIC', 'HANA']),
            v.description('The workload profile for the volume.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2NameLocations: t.procedure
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
  postV2NameDisableInteractiveSerialConsole: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameEnableInteractiveSerialConsole: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameEvict: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameRename: t.procedure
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
        newVolumeId: v.optional(
          v.pipe(v.string(), v.description('Required. The new `id` of the volume.')),
        ),
      }),
    )
    .output(VolumeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameReset: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameStart: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameStop: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentInstances: t.procedure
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentInstances: t.procedure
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
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Create a time stamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        firmwareVersion: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The firmware version for the instance.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        hyperthreadingEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'True if you enable hyperthreading for the server, otherwise false. The default value is false.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. An identifier for the `Instance`, generated by the backend.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        interactiveSerialConsoleEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. True if the interactive serial console feature is enabled for the instance, false otherwise. The default value is false.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('Labels as key value pairs.')),
        ),
        logicalInterfaces: v.optional(
          v.pipe(
            v.array(GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema),
            v.description(
              'List of logical interfaces for the instance. The number of logical interfaces will be the same as number of hardware bond/nic on the chosen network template. For the non-multivlan configurations (for eg, existing servers) that use existing default network template (bondaa-bondaa), both the Instance.networks field and the Instance.logical_interfaces fields will be filled to ensure backward compatibility. For the others, only Instance.logical_interfaces will be filled.',
            ),
          ),
        ),
        loginInfo: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Text field about info for logging in.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        luns: v.optional(
          v.pipe(
            v.array(LunSchema),
            v.description('Immutable. List of LUNs associated with this server.'),
          ),
        ),
        machineType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The server type. [Available server types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The resource name of this `Instance`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/instances/{instance}`',
            ),
          ),
        ),
        networkTemplate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Instance network template name. For eg, bondaa-bondaa, bondab-nic, etc. Generally, the template name follows the syntax of "bond" or "nic".',
            ),
          ),
        ),
        networks: v.optional(
          v.pipe(
            v.array(NetworkSchema),
            v.description('Output only. List of networks associated with this server.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        osImage: v.optional(
          v.pipe(v.string(), v.description('The OS image currently installed on the server.')),
        ),
        pod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. Pod name. Pod is an independent part of infrastructure. Instance can be connected to the assets (networks, volumes) allocated in the same pod only.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'PROVISIONING',
              'RUNNING',
              'DELETED',
              'UPDATING',
              'STARTING',
              'STOPPING',
              'SHUTDOWN',
            ]),
            v.description('Output only. The state of the server.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Update a time stamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        volumes: v.optional(
          v.pipe(
            v.array(VolumeSchema),
            v.description(
              "Input only. List of Volumes to attach to this Instance on creation. This field won't be populated in Get/List responses.",
            ),
          ),
        ),
        workloadProfile: v.optional(
          v.pipe(
            v.picklist([
              'WORKLOAD_PROFILE_UNSPECIFIED',
              'WORKLOAD_PROFILE_GENERIC',
              'WORKLOAD_PROFILE_HANA',
            ]),
            v.description('The workload profile for the instance.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentLuns: t.procedure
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
    .output(ListLunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentNetworks: t.procedure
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListNetworksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentNfsShares: t.procedure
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListNfsSharesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentNfsShares: t.procedure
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
        allowedClients: v.optional(
          v.pipe(v.array(AllowedClientSchema), v.description('List of allowed access points.')),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. An identifier for the NFS share, generated by the backend. This is the same value as nfs_share_id and will replace it in the future.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('Labels as key value pairs.')),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Immutable. The name of the NFS share.')),
        ),
        nfsShareId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. An identifier for the NFS share, generated by the backend. This field will be deprecated in the future, use `id` instead.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        requestedSizeGib: v.optional(
          v.pipe(v.string(), v.description('The requested size, in GiB.')),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'PROVISIONED', 'CREATING', 'UPDATING', 'DELETING']),
            v.description('Output only. The state of the NFS share.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        storageType: v.optional(
          v.pipe(
            v.picklist(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD']),
            v.description('Immutable. The storage type of the underlying volume.'),
          ),
        ),
        volume: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The underlying volume of the share. Created automatically during provisioning.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentProvisioningConfigs: t.procedure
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
        email: v.optional(v.string()),
        cloudConsoleUri: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. URI to Cloud Console UI view of this provisioning config.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        customId: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. The user-defined identifier of the provisioning config.'),
          ),
        ),
        handoverServiceAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A service account to enable customers to access instance credentials upon handover.',
            ),
          ),
        ),
        instances: v.optional(
          v.pipe(v.array(InstanceConfigSchema), v.description('Instances to be created.')),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Location name of this ProvisioningConfig. It is optional only for Intake UI transition period.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The system-generated name of the provisioning config. This follows the UUID format.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        networks: v.optional(
          v.pipe(v.array(NetworkConfigSchema), v.description('Networks to be created.')),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'DRAFT',
              'SUBMITTED',
              'PROVISIONING',
              'PROVISIONED',
              'VALIDATED',
              'CANCELLED',
              'FAILED',
            ]),
            v.description('Output only. State of ProvisioningConfig.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        statusMessage: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional status messages associated with the FAILED state.'),
          ),
        ),
        ticketId: v.optional(
          v.pipe(v.string(), v.description('A generated ticket id to track provisioning request.')),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Last update timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        volumes: v.optional(
          v.pipe(v.array(VolumeConfigSchema), v.description('Volumes to be created.')),
        ),
        vpcScEnabled: v.optional(
          v.pipe(v.boolean(), v.description('If true, VPC SC is enabled for the cluster.')),
        ),
      }),
    )
    .output(ProvisioningConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentProvisioningConfigsSubmit: t.procedure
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
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Email provided to send a confirmation with provisioning config to.',
            ),
          ),
        ),
        provisioningConfig: v.optional(
          v.pipe(
            ProvisioningConfigSchema,
            v.description('Required. The ProvisioningConfig to create.'),
          ),
        ),
      }),
    )
    .output(SubmitProvisioningConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentProvisioningQuotas: t.procedure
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
    .output(ListProvisioningQuotasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentSnapshots: t.procedure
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
    .output(ListVolumeSnapshotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentSnapshots: t.procedure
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
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The creation time of the snapshot.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the snapshot.')),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. An identifier for the snapshot, generated by the backend.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the snapshot.'))),
        storageVolume: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The name of the volume which this snapshot belongs to.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['SNAPSHOT_TYPE_UNSPECIFIED', 'AD_HOC', 'SCHEDULED']),
            v.description(
              'Output only. The type of the snapshot which indicates whether it was scheduled or manual/ad-hoc.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(VolumeSnapshotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentSshKeys: t.procedure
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
    .output(ListSSHKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentSshKeys: t.procedure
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
        sshKeyId: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The name of this SSH key. Currently, the only valid value for the location is "global".',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        publicKey: v.optional(
          v.pipe(
            v.string(),
            v.description('The public SSH key. This must be in OpenSSH .authorized_keys format.'),
          ),
        ),
      }),
    )
    .output(SSHKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentVolumes: t.procedure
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListVolumesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VolumeSnapshotRestoreVolumeSnapshot: t.procedure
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
        volumeSnapshot: v.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VolumeResize: t.procedure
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
        volume: v.string(),
        sizeGib: v.optional(v.pipe(v.string(), v.description('New Volume size, in GiB.'))),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
