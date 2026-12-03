import { oc } from '@orpc/contract'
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
      v.object({
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        lun: v.optional(v.pipe(v.string(), v.description('Required. Name of the Lun to detach.'))),
        skipReboot: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, performs lun unmapping without instance reboot.'),
          ),
        ),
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
      v.object({
        location: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        location: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
        snapshotReservationDetail: v.optional(SnapshotReservationDetailSchema),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        newVolumeId: v.optional(
          v.pipe(v.string(), v.description('Required. The new `id` of the volume.')),
        ),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Email provided to send a confirmation with provisioning config to.',
            ),
          ),
        ),
        provisioningConfig: v.optional(ProvisioningConfigSchema),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        volumeSnapshot: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        volume: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        sizeGib: v.optional(v.pipe(v.string(), v.description('New Volume size, in GiB.'))),
      }),
    )
    .output(OperationSchema),
}
