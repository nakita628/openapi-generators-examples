import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ApiMachineConfigSchema,
  ApiMachineGuestSchema,
  AppSchema,
  CreateAppRequestSchema,
  ExtendVolumeResponseSchema,
  LeaseSchema,
  ListAppsResponseSchema,
  MachineEventSchema,
  MachineSchema,
  MachineVersionSchema,
  ProcessStatSchema,
  VolumeSchema,
  VolumeSnapshotSchema,
} from '../components'

export const getApps = os
  .route({ method: 'GET', path: '/apps', tags: ['Apps'] })
  .input(v.object({ org_slug: v.string() }))
  .output(ListAppsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApps = os
  .route({ method: 'POST', path: '/apps', tags: ['Apps'], successStatus: 201 })
  .input(CreateAppRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppName = os
  .route({ method: 'GET', path: '/apps/{app_name}', tags: ['Apps'] })
  .input(v.object({ app_name: v.string() }))
  .output(AppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppsAppName = os
  .route({
    method: 'DELETE',
    path: '/apps/{app_name}',
    tags: ['Apps'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(v.object({ app_name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachines = os
  .route({ method: 'GET', path: '/apps/{app_name}/machines', tags: ['Machines'] })
  .input(
    v.object({
      app_name: v.string(),
      include_deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      region: v.optional(v.string()),
    }),
  )
  .output(v.array(MachineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachines = os
  .route({ method: 'POST', path: '/apps/{app_name}/machines', tags: ['Machines'] })
  .input(
    v.object({
      app_name: v.string(),
      config: v.optional(
        v.pipe(
          ApiMachineConfigSchema,
          v.description('An object defining the Machine configuration'),
        ),
      ),
      lease_ttl: v.optional(v.pipe(v.number(), v.integer())),
      lsvd: v.optional(v.boolean()),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('Unique name for this Machine. If omitted, one is generated for you'),
        ),
      ),
      region: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
          ),
        ),
      ),
      skip_launch: v.optional(v.boolean()),
      skip_service_registration: v.optional(v.boolean()),
    }),
  )
  .output(MachineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineId = os
  .route({ method: 'GET', path: '/apps/{app_name}/machines/{machine_id}', tags: ['Machines'] })
  .input(v.object({ app_name: v.string(), machine_id: v.string() }))
  .output(MachineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineId = os
  .route({ method: 'POST', path: '/apps/{app_name}/machines/{machine_id}', tags: ['Machines'] })
  .input(
    v.object({
      app_name: v.string(),
      machine_id: v.string(),
      config: v.optional(
        v.pipe(
          ApiMachineConfigSchema,
          v.description('An object defining the Machine configuration'),
        ),
      ),
      current_version: v.optional(v.string()),
      lease_ttl: v.optional(v.pipe(v.number(), v.integer())),
      lsvd: v.optional(v.boolean()),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('Unique name for this Machine. If omitted, one is generated for you'),
        ),
      ),
      region: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
          ),
        ),
      ),
      skip_launch: v.optional(v.boolean()),
      skip_service_registration: v.optional(v.boolean()),
    }),
  )
  .output(MachineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppsAppNameMachinesMachineId = os
  .route({ method: 'DELETE', path: '/apps/{app_name}/machines/{machine_id}', tags: ['Machines'] })
  .input(v.object({ app_name: v.string(), machine_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdCordon = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/cordon',
    tags: ['Machines'],
    description:
      '“Cordoning” a machine refers to disabling its services, so the proxy won’t route requests to it. In flyctl this is used by blue/green deployments; one set of machines is started up with services disabled, and when they are all healthy, the services are enabled on the new machines and disabled on the old ones.',
  })
  .input(v.object({ app_name: v.string(), machine_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineIdEvents = os
  .route({
    method: 'GET',
    path: '/apps/{app_name}/machines/{machine_id}/events',
    tags: ['Machines'],
  })
  .input(v.object({ app_name: v.string(), machine_id: v.string() }))
  .output(v.array(MachineEventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdExec = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/exec',
    tags: ['Machines'],
    successDescription: 'Raw command output bytes are written back',
  })
  .input(
    v.object({
      app_name: v.string(),
      machine_id: v.string(),
      cmd: v.optional(v.pipe(v.string(), v.description('Deprecated: use Command instead'))),
      command: v.optional(v.array(v.string())),
      timeout: v.optional(v.pipe(v.number(), v.integer())),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineIdLease = os
  .route({
    method: 'GET',
    path: '/apps/{app_name}/machines/{machine_id}/lease',
    tags: ['Machines'],
  })
  .input(v.object({ app_name: v.string(), machine_id: v.string() }))
  .output(LeaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdLease = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/lease',
    tags: ['Machines'],
  })
  .input(
    v.object({
      app_name: v.string(),
      machine_id: v.string(),
      description: v.optional(v.string()),
      ttl: v.optional(v.pipe(v.number(), v.integer())),
    }),
  )
  .output(LeaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppsAppNameMachinesMachineIdLease = os
  .route({
    method: 'DELETE',
    path: '/apps/{app_name}/machines/{machine_id}/lease',
    tags: ['Machines'],
  })
  .input(v.object({ app_name: v.string(), machine_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineIdMetadata = os
  .route({
    method: 'GET',
    path: '/apps/{app_name}/machines/{machine_id}/metadata',
    tags: ['Machines'],
  })
  .input(v.object({ app_name: v.string(), machine_id: v.string() }))
  .output(v.record(v.string(), v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdMetadataKey = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/metadata/{key}',
    tags: ['Machines'],
    successStatus: 204,
  })
  .input(v.object({ app_name: v.string(), machine_id: v.string(), key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppsAppNameMachinesMachineIdMetadataKey = os
  .route({
    method: 'DELETE',
    path: '/apps/{app_name}/machines/{machine_id}/metadata/{key}',
    tags: ['Machines'],
    successStatus: 204,
  })
  .input(v.object({ app_name: v.string(), machine_id: v.string(), key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineIdPs = os
  .route({ method: 'GET', path: '/apps/{app_name}/machines/{machine_id}/ps', tags: ['Machines'] })
  .input(
    v.object({
      app_name: v.string(),
      machine_id: v.string(),
      sort_by: v.optional(v.string()),
      order: v.optional(v.string()),
    }),
  )
  .output(v.array(ProcessStatSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdRestart = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/restart',
    tags: ['Machines'],
  })
  .input(
    v.object({ app_name: v.string(), machine_id: v.string(), timeout: v.optional(v.string()) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdSignal = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/signal',
    tags: ['Machines'],
  })
  .input(
    v.object({
      app_name: v.string(),
      machine_id: v.string(),
      signal: v.optional(
        v.picklist([
          'SIGABRT',
          'SIGALRM',
          'SIGFPE',
          'SIGHUP',
          'SIGILL',
          'SIGINT',
          'SIGKILL',
          'SIGPIPE',
          'SIGQUIT',
          'SIGSEGV',
          'SIGTERM',
          'SIGTRAP',
          'SIGUSR1',
        ]),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdStart = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/start',
    tags: ['Machines'],
  })
  .input(v.object({ app_name: v.string(), machine_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdStop = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/stop',
    tags: ['Machines'],
  })
  .input(
    v.object({
      app_name: v.string(),
      machine_id: v.string(),
      signal: v.optional(v.string()),
      timeout: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdUncordon = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/uncordon',
    tags: ['Machines'],
    description:
      '“Cordoning” a machine refers to disabling its services, so the proxy won’t route requests to it. In flyctl this is used by blue/green deployments; one set of machines is started up with services disabled, and when they are all healthy, the services are enabled on the new machines and disabled on the old ones.',
  })
  .input(v.object({ app_name: v.string(), machine_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineIdVersions = os
  .route({
    method: 'GET',
    path: '/apps/{app_name}/machines/{machine_id}/versions',
    tags: ['Machines'],
  })
  .input(v.object({ app_name: v.string(), machine_id: v.string() }))
  .output(v.array(MachineVersionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineIdWait = os
  .route({ method: 'GET', path: '/apps/{app_name}/machines/{machine_id}/wait', tags: ['Machines'] })
  .input(
    v.object({
      app_name: v.string(),
      machine_id: v.string(),
      instance_id: v.optional(v.string()),
      timeout: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      state: v.optional(v.picklist(['started', 'stopped', 'destroyed'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameVolumes = os
  .route({ method: 'GET', path: '/apps/{app_name}/volumes', tags: ['Volumes'] })
  .input(v.object({ app_name: v.string() }))
  .output(v.array(VolumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameVolumes = os
  .route({ method: 'POST', path: '/apps/{app_name}/volumes', tags: ['Volumes'] })
  .input(
    v.object({
      app_name: v.string(),
      compute: v.optional(ApiMachineGuestSchema),
      encrypted: v.optional(v.boolean()),
      fstype: v.optional(v.string()),
      machines_only: v.optional(v.boolean()),
      name: v.optional(v.string()),
      region: v.optional(v.string()),
      require_unique_zone: v.optional(v.boolean()),
      size_gb: v.optional(v.pipe(v.number(), v.integer())),
      snapshot_id: v.optional(v.pipe(v.string(), v.description('restore from snapshot'))),
      snapshot_retention: v.optional(v.pipe(v.number(), v.integer())),
      source_volume_id: v.optional(v.pipe(v.string(), v.description('fork from remote volume'))),
    }),
  )
  .output(VolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameVolumesVolumeId = os
  .route({ method: 'GET', path: '/apps/{app_name}/volumes/{volume_id}', tags: ['Volumes'] })
  .input(v.object({ app_name: v.string(), volume_id: v.string() }))
  .output(VolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameVolumesVolumeId = os
  .route({ method: 'POST', path: '/apps/{app_name}/volumes/{volume_id}', tags: ['Volumes'] })
  .input(
    v.object({
      app_name: v.string(),
      volume_id: v.string(),
      snapshot_retention: v.optional(v.pipe(v.number(), v.integer())),
    }),
  )
  .output(VolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppsAppNameVolumesVolumeId = os
  .route({ method: 'DELETE', path: '/apps/{app_name}/volumes/{volume_id}', tags: ['Volumes'] })
  .input(v.object({ app_name: v.string(), volume_id: v.string() }))
  .output(VolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppsAppNameVolumesVolumeIdExtend = os
  .route({ method: 'PUT', path: '/apps/{app_name}/volumes/{volume_id}/extend', tags: ['Volumes'] })
  .input(
    v.object({
      app_name: v.string(),
      volume_id: v.string(),
      size_gb: v.optional(v.pipe(v.number(), v.integer())),
    }),
  )
  .output(ExtendVolumeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameVolumesVolumeIdSnapshots = os
  .route({
    method: 'GET',
    path: '/apps/{app_name}/volumes/{volume_id}/snapshots',
    tags: ['Volumes'],
  })
  .input(v.object({ app_name: v.string(), volume_id: v.string() }))
  .output(v.array(VolumeSnapshotSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameVolumesVolumeIdSnapshots = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/volumes/{volume_id}/snapshots',
    tags: ['Volumes'],
  })
  .input(v.object({ app_name: v.string(), volume_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
