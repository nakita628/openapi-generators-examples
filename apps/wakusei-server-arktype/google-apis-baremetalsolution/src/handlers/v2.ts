import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const postV2InstanceDetachLun = os
  .route({
    method: 'POST',
    path: '/v2/{instance}:detachLun',
    tags: ['projects'],
    description: 'Detach LUN from Instance.',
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
      'lun?': type('string').describe('Required. Name of the Lun to detach.'),
      'skipReboot?': type('boolean').describe(
        'If true, performs lun unmapping without instance reboot.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LocationInstanceProvisioningSettingsFetch = os
  .route({
    method: 'GET',
    path: '/v2/{location}/instanceProvisioningSettings:fetch',
    tags: ['projects'],
    description:
      'Get instance provisioning settings for a given project. This is hidden method used by UI only.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      location: type('string'),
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
  .output(FetchInstanceProvisioningSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LocationNetworksListNetworkUsage = os
  .route({
    method: 'GET',
    path: '/v2/{location}/networks:listNetworkUsage',
    tags: ['projects'],
    description:
      'List all Networks (and used IPs for each Network) in the vendor account associated with the specified project.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      location: type('string'),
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
  .output(ListNetworkUsageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Name = os
  .route({
    method: 'GET',
    path: '/v2/{name}',
    tags: ['projects'],
    description:
      'Returns the specified snapshot resource. Returns INVALID_ARGUMENT if called for a non-boot volume.',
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
  .output(VolumeSnapshotSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2Name = os
  .route({
    method: 'DELETE',
    path: '/v2/{name}',
    tags: ['projects'],
    description:
      'Deletes a volume snapshot. Returns INVALID_ARGUMENT if called for a non-boot volume.',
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
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2Name = os
  .route({
    method: 'PATCH',
    path: '/v2/{name}',
    tags: ['projects'],
    description: 'Update details of a single storage volume.',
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
      'attached?': type('boolean').describe(
        'Output only. Is the Volume attached at at least one instance. This field is a lightweight counterpart of `instances` field. It is filled in List responses as well.',
      ),
      'autoGrownSizeGib?': type('string').describe(
        'The size, in GiB, that this storage volume has expanded as a result of an auto grow policy. In the absence of auto-grow, the value is 0.',
      ),
      'bootVolume?': type('boolean').describe(
        'Output only. Whether this volume is a boot volume. A boot volume is one which contains a boot LUN.',
      ),
      'currentSizeGib?': type('string').describe(
        'The current size of this storage volume, in GiB, including space reserved for snapshots. This size might be different than the requested size if the storage volume has been configured with auto grow or auto shrink.',
      ),
      'emergencySizeGib?': type('string').describe(
        'Additional emergency size that was requested for this Volume, in GiB. current_size_gib includes this value.',
      ),
      'expireTime?': type('string').describe(
        'Output only. Time after which volume will be fully deleted. It is filled only for volumes in COOLOFF state.',
      ),
      'id?': type('string').describe('An identifier for the `Volume`, generated by the backend.'),
      'instances?': type('string[]').describe(
        'Output only. Instances this Volume is attached to. This field is set only in Get requests.',
      ),
      'labels?': type({ '[string]': 'string' }).describe('Labels as key value pairs.'),
      'maxSizeGib?': type('string').describe(
        'Maximum size volume can be expanded to in case of evergency, in GiB.',
      ),
      'notes?': type('string').describe(
        'Input only. User-specified notes for new Volume. Used to provision Volumes that require manual intervention.',
      ),
      'originallyRequestedSizeGib?': type('string').describe('Originally requested size, in GiB.'),
      'performanceTier?': type(
        "'VOLUME_PERFORMANCE_TIER_UNSPECIFIED' | 'VOLUME_PERFORMANCE_TIER_SHARED' | 'VOLUME_PERFORMANCE_TIER_ASSIGNED' | 'VOLUME_PERFORMANCE_TIER_HT'",
      ).describe('Immutable. Performance tier of the Volume. Default is SHARED.'),
      'pod?': type('string').describe('Immutable. Pod name.'),
      'protocol?': type("'PROTOCOL_UNSPECIFIED' | 'FIBRE_CHANNEL' | 'NFS'").describe(
        'Output only. Storage protocol for the Volume.',
      ),
      'remainingSpaceGib?': type('string').describe(
        'The space remaining in the storage volume for new LUNs, in GiB, excluding space reserved for snapshots.',
      ),
      'requestedSizeGib?': type('string').describe(
        'The requested size of this storage volume, in GiB.',
      ),
      'snapshotAutoDeleteBehavior?': type(
        "'SNAPSHOT_AUTO_DELETE_BEHAVIOR_UNSPECIFIED' | 'DISABLED' | 'OLDEST_FIRST' | 'NEWEST_FIRST'",
      ).describe('The behavior to use when snapshot reserved space is full.'),
      'snapshotEnabled?': type('boolean').describe('Whether snapshots are enabled.'),
      'snapshotReservationDetail?': SnapshotReservationDetailSchema,
      'snapshotSchedulePolicy?': type('string').describe(
        'The name of the snapshot schedule policy in use for this volume, if any.',
      ),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'CREATING' | 'READY' | 'DELETING' | 'UPDATING' | 'COOL_OFF'",
      ).describe('The state of this storage volume.'),
      'storageAggregatePool?': type('string').describe(
        'Input only. Name of the storage aggregate pool to allocate the volume in. Can be used only for VOLUME_PERFORMANCE_TIER_ASSIGNED volumes.',
      ),
      'storageType?': type("'STORAGE_TYPE_UNSPECIFIED' | 'SSD' | 'HDD'").describe(
        'The storage type for this volume.',
      ),
      'workloadProfile?': type("'WORKLOAD_PROFILE_UNSPECIFIED' | 'GENERIC' | 'HANA'").describe(
        'The workload profile for the volume.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2NameLocations = os
  .route({
    method: 'GET',
    path: '/v2/{name}/locations',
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
  .output(ListLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2NameDisableInteractiveSerialConsole = os
  .route({
    method: 'POST',
    path: '/v2/{name}:disableInteractiveSerialConsole',
    tags: ['projects'],
    description: 'Disable the interactive serial console feature on an instance.',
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2NameEnableInteractiveSerialConsole = os
  .route({
    method: 'POST',
    path: '/v2/{name}:enableInteractiveSerialConsole',
    tags: ['projects'],
    description: 'Enable the interactive serial console feature on an instance.',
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2NameEvict = os
  .route({
    method: 'POST',
    path: '/v2/{name}:evict',
    tags: ['projects'],
    description: "Skips lun's cooloff and deletes it now. Lun must be in cooloff state.",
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2NameRename = os
  .route({
    method: 'POST',
    path: '/v2/{name}:rename',
    tags: ['projects'],
    description:
      'RenameVolume sets a new name for a volume. Use with caution, previous names become immediately invalidated.',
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
      'newVolumeId?': type('string').describe('Required. The new `id` of the volume.'),
    }),
  )
  .output(VolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2NameReset = os
  .route({
    method: 'POST',
    path: '/v2/{name}:reset',
    tags: ['projects'],
    description:
      'Perform an ungraceful, hard reset on a server. Equivalent to shutting the power off and then turning it back on.',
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2NameStart = os
  .route({
    method: 'POST',
    path: '/v2/{name}:start',
    tags: ['projects'],
    description: 'Starts a server that was shutdown.',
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2NameStop = os
  .route({
    method: 'POST',
    path: '/v2/{name}:stop',
    tags: ['projects'],
    description: 'Stop a running server.',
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentInstances = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/instances',
    tags: ['projects'],
    description: 'List servers in a given project and location.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentInstances = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/instances',
    tags: ['projects'],
    description: 'Create an Instance.',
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
      'createTime?': type('string').describe('Output only. Create a time stamp.'),
      'firmwareVersion?': type('string').describe(
        'Output only. The firmware version for the instance.',
      ),
      'hyperthreadingEnabled?': type('boolean').describe(
        'True if you enable hyperthreading for the server, otherwise false. The default value is false.',
      ),
      'id?': type('string').describe(
        'Output only. An identifier for the `Instance`, generated by the backend.',
      ),
      'interactiveSerialConsoleEnabled?': type('boolean').describe(
        'Output only. True if the interactive serial console feature is enabled for the instance, false otherwise. The default value is false.',
      ),
      'labels?': type({ '[string]': 'string' }).describe('Labels as key value pairs.'),
      'logicalInterfaces?': type(GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema)
        .array()
        .describe(
          'List of logical interfaces for the instance. The number of logical interfaces will be the same as number of hardware bond/nic on the chosen network template. For the non-multivlan configurations (for eg, existing servers) that use existing default network template (bondaa-bondaa), both the Instance.networks field and the Instance.logical_interfaces fields will be filled to ensure backward compatibility. For the others, only Instance.logical_interfaces will be filled.',
        ),
      'loginInfo?': type('string').describe('Output only. Text field about info for logging in.'),
      'luns?': type(LunSchema)
        .array()
        .describe('Immutable. List of LUNs associated with this server.'),
      'machineType?': type('string').describe(
        'Immutable. The server type. [Available server types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
      ),
      'name?': type('string').describe(
        'Immutable. The resource name of this `Instance`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/instances/{instance}`',
      ),
      'networkTemplate?': type('string').describe(
        'Instance network template name. For eg, bondaa-bondaa, bondab-nic, etc. Generally, the template name follows the syntax of "bond" or "nic".',
      ),
      'networks?': type(NetworkSchema)
        .array()
        .describe('Output only. List of networks associated with this server.'),
      'osImage?': type('string').describe('The OS image currently installed on the server.'),
      'pod?': type('string').describe(
        'Immutable. Pod name. Pod is an independent part of infrastructure. Instance can be connected to the assets (networks, volumes) allocated in the same pod only.',
      ),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'PROVISIONING' | 'RUNNING' | 'DELETED' | 'UPDATING' | 'STARTING' | 'STOPPING' | 'SHUTDOWN'",
      ).describe('Output only. The state of the server.'),
      'updateTime?': type('string').describe('Output only. Update a time stamp.'),
      'volumes?': type(VolumeSchema)
        .array()
        .describe(
          "Input only. List of Volumes to attach to this Instance on creation. This field won't be populated in Get/List responses.",
        ),
      'workloadProfile?': type(
        "'WORKLOAD_PROFILE_UNSPECIFIED' | 'WORKLOAD_PROFILE_GENERIC' | 'WORKLOAD_PROFILE_HANA'",
      ).describe('The workload profile for the instance.'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentLuns = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/luns',
    tags: ['projects'],
    description: 'List storage volume luns for given storage volume.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListLunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentNetworks = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/networks',
    tags: ['projects'],
    description: 'List network in a given project and location.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListNetworksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentNfsShares = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/nfsShares',
    tags: ['projects'],
    description: 'List NFS shares.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListNfsSharesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentNfsShares = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/nfsShares',
    tags: ['projects'],
    description: 'Create an NFS share.',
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
      'allowedClients?': type(AllowedClientSchema)
        .array()
        .describe('List of allowed access points.'),
      'id?': type('string').describe(
        'Output only. An identifier for the NFS share, generated by the backend. This is the same value as nfs_share_id and will replace it in the future.',
      ),
      'labels?': type({ '[string]': 'string' }).describe('Labels as key value pairs.'),
      'name?': type('string').describe('Immutable. The name of the NFS share.'),
      'nfsShareId?': type('string').describe(
        'Output only. An identifier for the NFS share, generated by the backend. This field will be deprecated in the future, use `id` instead.',
      ),
      'requestedSizeGib?': type('string').describe('The requested size, in GiB.'),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'PROVISIONED' | 'CREATING' | 'UPDATING' | 'DELETING'",
      ).describe('Output only. The state of the NFS share.'),
      'storageType?': type("'STORAGE_TYPE_UNSPECIFIED' | 'SSD' | 'HDD'").describe(
        'Immutable. The storage type of the underlying volume.',
      ),
      'volume?': type('string').describe(
        'Output only. The underlying volume of the share. Created automatically during provisioning.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentProvisioningConfigs = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/provisioningConfigs',
    tags: ['projects'],
    description: 'Create new ProvisioningConfig.',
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
      'email?': type('string'),
      'cloudConsoleUri?': type('string').describe(
        'Output only. URI to Cloud Console UI view of this provisioning config.',
      ),
      'customId?': type('string').describe(
        'Optional. The user-defined identifier of the provisioning config.',
      ),
      'handoverServiceAccount?': type('string').describe(
        'A service account to enable customers to access instance credentials upon handover.',
      ),
      'instances?': type(InstanceConfigSchema).array().describe('Instances to be created.'),
      'location?': type('string').describe(
        'Optional. Location name of this ProvisioningConfig. It is optional only for Intake UI transition period.',
      ),
      'name?': type('string').describe(
        'Output only. The system-generated name of the provisioning config. This follows the UUID format.',
      ),
      'networks?': type(NetworkConfigSchema).array().describe('Networks to be created.'),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'DRAFT' | 'SUBMITTED' | 'PROVISIONING' | 'PROVISIONED' | 'VALIDATED' | 'CANCELLED' | 'FAILED'",
      ).describe('Output only. State of ProvisioningConfig.'),
      'statusMessage?': type('string').describe(
        'Optional status messages associated with the FAILED state.',
      ),
      'ticketId?': type('string').describe('A generated ticket id to track provisioning request.'),
      'updateTime?': type('string').describe('Output only. Last update timestamp.'),
      'volumes?': type(VolumeConfigSchema).array().describe('Volumes to be created.'),
      'vpcScEnabled?': type('boolean').describe('If true, VPC SC is enabled for the cluster.'),
    }),
  )
  .output(ProvisioningConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentProvisioningConfigsSubmit = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/provisioningConfigs:submit',
    tags: ['projects'],
    description: 'Submit a provisiong configuration for a given project.',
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
      'email?': type('string').describe(
        'Optional. Email provided to send a confirmation with provisioning config to.',
      ),
      'provisioningConfig?': ProvisioningConfigSchema,
    }),
  )
  .output(SubmitProvisioningConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentProvisioningQuotas = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/provisioningQuotas',
    tags: ['projects'],
    description: 'List the budget details to provision resources on a given project.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListProvisioningQuotasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentSnapshots = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/snapshots',
    tags: ['projects'],
    description:
      'Retrieves the list of snapshots for the specified volume. Returns a response with an empty list of snapshots if called for a non-boot volume.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListVolumeSnapshotsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentSnapshots = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/snapshots',
    tags: ['projects'],
    description:
      'Takes a snapshot of a boot volume. Returns INVALID_ARGUMENT if called for a non-boot volume.',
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
      'createTime?': type('string').describe('Output only. The creation time of the snapshot.'),
      'description?': type('string').describe('The description of the snapshot.'),
      'id?': type('string').describe(
        'Output only. An identifier for the snapshot, generated by the backend.',
      ),
      'name?': type('string').describe('The name of the snapshot.'),
      'storageVolume?': type('string').describe(
        'Output only. The name of the volume which this snapshot belongs to.',
      ),
      'type?': type("'SNAPSHOT_TYPE_UNSPECIFIED' | 'AD_HOC' | 'SCHEDULED'").describe(
        'Output only. The type of the snapshot which indicates whether it was scheduled or manual/ad-hoc.',
      ),
    }),
  )
  .output(VolumeSnapshotSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentSshKeys = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/sshKeys',
    tags: ['projects'],
    description:
      'Lists the public SSH keys registered for the specified project. These SSH keys are used only for the interactive serial console feature.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListSSHKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentSshKeys = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/sshKeys',
    tags: ['projects'],
    description:
      'Register a public SSH key in the specified project for use with the interactive serial console feature.',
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
      'sshKeyId?': type('string'),
      'name?': type('string').describe(
        'Output only. The name of this SSH key. Currently, the only valid value for the location is "global".',
      ),
      'publicKey?': type('string').describe(
        'The public SSH key. This must be in OpenSSH .authorized_keys format.',
      ),
    }),
  )
  .output(SSHKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentVolumes = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/volumes',
    tags: ['projects'],
    description: 'List storage volumes in a given project and location.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListVolumesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VolumeSnapshotRestoreVolumeSnapshot = os
  .route({
    method: 'POST',
    path: '/v2/{volumeSnapshot}:restoreVolumeSnapshot',
    tags: ['projects'],
    description:
      'Uses the specified snapshot to restore its parent volume. Returns INVALID_ARGUMENT if called for a non-boot volume.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      volumeSnapshot: type('string'),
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VolumeResize = os
  .route({
    method: 'POST',
    path: '/v2/{volume}:resize',
    tags: ['projects'],
    description: 'Emergency Volume resize.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      volume: type('string'),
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
      'sizeGib?': type('string').describe('New Volume size, in GiB.'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
