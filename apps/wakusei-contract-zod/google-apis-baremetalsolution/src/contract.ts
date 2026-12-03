import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  postV2InstanceDetachLun: oc
    .route({
      method: 'POST',
      path: '/v2/{instance}:detachLun',
      tags: ['projects'],
      description: 'Detach LUN from Instance.',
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
    .output(OperationSchema),
  getV2LocationInstanceProvisioningSettingsFetch: oc
    .route({
      method: 'GET',
      path: '/v2/{location}/instanceProvisioningSettings:fetch',
      tags: ['projects'],
      description:
        'Get instance provisioning settings for a given project. This is hidden method used by UI only.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        location: z.string(),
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
    .output(FetchInstanceProvisioningSettingsResponseSchema),
  getV2LocationNetworksListNetworkUsage: oc
    .route({
      method: 'GET',
      path: '/v2/{location}/networks:listNetworkUsage',
      tags: ['projects'],
      description:
        'List all Networks (and used IPs for each Network) in the vendor account associated with the specified project.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        location: z.string(),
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
    .output(ListNetworkUsageResponseSchema),
  getV2Name: oc
    .route({
      method: 'GET',
      path: '/v2/{name}',
      tags: ['projects'],
      description:
        'Returns the specified snapshot resource. Returns INVALID_ARGUMENT if called for a non-boot volume.',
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
    .output(VolumeSnapshotSchema),
  deleteV2Name: oc
    .route({
      method: 'DELETE',
      path: '/v2/{name}',
      tags: ['projects'],
      description:
        'Deletes a volume snapshot. Returns INVALID_ARGUMENT if called for a non-boot volume.',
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
  patchV2Name: oc
    .route({
      method: 'PATCH',
      path: '/v2/{name}',
      tags: ['projects'],
      description: 'Update details of a single storage volume.',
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
        snapshotReservationDetail: SnapshotReservationDetailSchema.exactOptional(),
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
    .output(OperationSchema),
  getV2NameLocations: oc
    .route({
      method: 'GET',
      path: '/v2/{name}/locations',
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
  postV2NameDisableInteractiveSerialConsole: oc
    .route({
      method: 'POST',
      path: '/v2/{name}:disableInteractiveSerialConsole',
      tags: ['projects'],
      description: 'Disable the interactive serial console feature on an instance.',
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
  postV2NameEnableInteractiveSerialConsole: oc
    .route({
      method: 'POST',
      path: '/v2/{name}:enableInteractiveSerialConsole',
      tags: ['projects'],
      description: 'Enable the interactive serial console feature on an instance.',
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
  postV2NameEvict: oc
    .route({
      method: 'POST',
      path: '/v2/{name}:evict',
      tags: ['projects'],
      description: "Skips lun's cooloff and deletes it now. Lun must be in cooloff state.",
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
  postV2NameRename: oc
    .route({
      method: 'POST',
      path: '/v2/{name}:rename',
      tags: ['projects'],
      description:
        'RenameVolume sets a new name for a volume. Use with caution, previous names become immediately invalidated.',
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
        newVolumeId: z
          .string()
          .meta({ description: 'Required. The new `id` of the volume.' })
          .exactOptional(),
      }),
    )
    .output(VolumeSchema),
  postV2NameReset: oc
    .route({
      method: 'POST',
      path: '/v2/{name}:reset',
      tags: ['projects'],
      description:
        'Perform an ungraceful, hard reset on a server. Equivalent to shutting the power off and then turning it back on.',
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
  postV2NameStart: oc
    .route({
      method: 'POST',
      path: '/v2/{name}:start',
      tags: ['projects'],
      description: 'Starts a server that was shutdown.',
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
  postV2NameStop: oc
    .route({
      method: 'POST',
      path: '/v2/{name}:stop',
      tags: ['projects'],
      description: 'Stop a running server.',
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
  getV2ParentInstances: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/instances',
      tags: ['projects'],
      description: 'List servers in a given project and location.',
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
  postV2ParentInstances: oc
    .route({
      method: 'POST',
      path: '/v2/{parent}/instances',
      tags: ['projects'],
      description: 'Create an Instance.',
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
    .output(OperationSchema),
  getV2ParentLuns: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/luns',
      tags: ['projects'],
      description: 'List storage volume luns for given storage volume.',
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
    .output(ListLunsResponseSchema),
  getV2ParentNetworks: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/networks',
      tags: ['projects'],
      description: 'List network in a given project and location.',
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
    .output(ListNetworksResponseSchema),
  getV2ParentNfsShares: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/nfsShares',
      tags: ['projects'],
      description: 'List NFS shares.',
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
    .output(ListNfsSharesResponseSchema),
  postV2ParentNfsShares: oc
    .route({
      method: 'POST',
      path: '/v2/{parent}/nfsShares',
      tags: ['projects'],
      description: 'Create an NFS share.',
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
    .output(OperationSchema),
  postV2ParentProvisioningConfigs: oc
    .route({
      method: 'POST',
      path: '/v2/{parent}/provisioningConfigs',
      tags: ['projects'],
      description: 'Create new ProvisioningConfig.',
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
    .output(ProvisioningConfigSchema),
  postV2ParentProvisioningConfigsSubmit: oc
    .route({
      method: 'POST',
      path: '/v2/{parent}/provisioningConfigs:submit',
      tags: ['projects'],
      description: 'Submit a provisiong configuration for a given project.',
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
        email: z
          .string()
          .meta({
            description:
              'Optional. Email provided to send a confirmation with provisioning config to.',
          })
          .exactOptional(),
        provisioningConfig: ProvisioningConfigSchema.exactOptional(),
      }),
    )
    .output(SubmitProvisioningConfigResponseSchema),
  getV2ParentProvisioningQuotas: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/provisioningQuotas',
      tags: ['projects'],
      description: 'List the budget details to provision resources on a given project.',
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
    .output(ListProvisioningQuotasResponseSchema),
  getV2ParentSnapshots: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/snapshots',
      tags: ['projects'],
      description:
        'Retrieves the list of snapshots for the specified volume. Returns a response with an empty list of snapshots if called for a non-boot volume.',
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
    .output(ListVolumeSnapshotsResponseSchema),
  postV2ParentSnapshots: oc
    .route({
      method: 'POST',
      path: '/v2/{parent}/snapshots',
      tags: ['projects'],
      description:
        'Takes a snapshot of a boot volume. Returns INVALID_ARGUMENT if called for a non-boot volume.',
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
    .output(VolumeSnapshotSchema),
  getV2ParentSshKeys: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/sshKeys',
      tags: ['projects'],
      description:
        'Lists the public SSH keys registered for the specified project. These SSH keys are used only for the interactive serial console feature.',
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
    .output(ListSSHKeysResponseSchema),
  postV2ParentSshKeys: oc
    .route({
      method: 'POST',
      path: '/v2/{parent}/sshKeys',
      tags: ['projects'],
      description:
        'Register a public SSH key in the specified project for use with the interactive serial console feature.',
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
    .output(SSHKeySchema),
  getV2ParentVolumes: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/volumes',
      tags: ['projects'],
      description: 'List storage volumes in a given project and location.',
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
    .output(ListVolumesResponseSchema),
  postV2VolumeSnapshotRestoreVolumeSnapshot: oc
    .route({
      method: 'POST',
      path: '/v2/{volumeSnapshot}:restoreVolumeSnapshot',
      tags: ['projects'],
      description:
        'Uses the specified snapshot to restore its parent volume. Returns INVALID_ARGUMENT if called for a non-boot volume.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        volumeSnapshot: z.string(),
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
  postV2VolumeResize: oc
    .route({
      method: 'POST',
      path: '/v2/{volume}:resize',
      tags: ['projects'],
      description: 'Emergency Volume resize.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        volume: z.string(),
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
        sizeGib: z.string().meta({ description: 'New Volume size, in GiB.' }).exactOptional(),
      }),
    )
    .output(OperationSchema),
}
