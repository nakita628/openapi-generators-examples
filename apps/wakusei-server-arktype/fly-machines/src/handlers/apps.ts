import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ org_slug: type('string') }))
  .output(ListAppsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApps = os
  .route({ method: 'POST', path: '/apps', tags: ['Apps'], successStatus: 201 })
  .input(CreateAppRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppName = os
  .route({ method: 'GET', path: '/apps/{app_name}', tags: ['Apps'] })
  .input(type({ app_name: type('string') }))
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
  .input(type({ app_name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachines = os
  .route({ method: 'GET', path: '/apps/{app_name}/machines', tags: ['Machines'] })
  .input(
    type({
      app_name: type('string'),
      'include_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'region?': type('string'),
    }),
  )
  .output(type(MachineSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachines = os
  .route({ method: 'POST', path: '/apps/{app_name}/machines', tags: ['Machines'] })
  .input(
    type({
      app_name: type('string'),
      'config?': ApiMachineConfigSchema.describe('An object defining the Machine configuration'),
      'lease_ttl?': type('number.integer'),
      'lsvd?': type('boolean'),
      'name?': type('string').describe(
        'Unique name for this Machine. If omitted, one is generated for you',
      ),
      'region?': type('string').describe(
        'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
      ),
      'skip_launch?': type('boolean'),
      'skip_service_registration?': type('boolean'),
    }),
  )
  .output(MachineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineId = os
  .route({ method: 'GET', path: '/apps/{app_name}/machines/{machine_id}', tags: ['Machines'] })
  .input(type({ app_name: type('string'), machine_id: type('string') }))
  .output(MachineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineId = os
  .route({ method: 'POST', path: '/apps/{app_name}/machines/{machine_id}', tags: ['Machines'] })
  .input(
    type({
      app_name: type('string'),
      machine_id: type('string'),
      'config?': ApiMachineConfigSchema.describe('An object defining the Machine configuration'),
      'current_version?': type('string'),
      'lease_ttl?': type('number.integer'),
      'lsvd?': type('boolean'),
      'name?': type('string').describe(
        'Unique name for this Machine. If omitted, one is generated for you',
      ),
      'region?': type('string').describe(
        'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
      ),
      'skip_launch?': type('boolean'),
      'skip_service_registration?': type('boolean'),
    }),
  )
  .output(MachineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppsAppNameMachinesMachineId = os
  .route({ method: 'DELETE', path: '/apps/{app_name}/machines/{machine_id}', tags: ['Machines'] })
  .input(type({ app_name: type('string'), machine_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdCordon = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/cordon',
    tags: ['Machines'],
    description:
      '“Cordoning” a machine refers to disabling its services, so the proxy won’t route requests to it. In flyctl this is used by blue/green deployments; one set of machines is started up with services disabled, and when they are all healthy, the services are enabled on the new machines and disabled on the old ones.',
  })
  .input(type({ app_name: type('string'), machine_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineIdEvents = os
  .route({
    method: 'GET',
    path: '/apps/{app_name}/machines/{machine_id}/events',
    tags: ['Machines'],
  })
  .input(type({ app_name: type('string'), machine_id: type('string') }))
  .output(type(MachineEventSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdExec = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/exec',
    tags: ['Machines'],
    successDescription: 'Raw command output bytes are written back',
  })
  .input(
    type({
      app_name: type('string'),
      machine_id: type('string'),
      'cmd?': type('string').describe('Deprecated: use Command instead'),
      'command?': type('string[]'),
      'timeout?': type('number.integer'),
    }),
  )
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineIdLease = os
  .route({
    method: 'GET',
    path: '/apps/{app_name}/machines/{machine_id}/lease',
    tags: ['Machines'],
  })
  .input(type({ app_name: type('string'), machine_id: type('string') }))
  .output(LeaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdLease = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/lease',
    tags: ['Machines'],
  })
  .input(
    type({
      app_name: type('string'),
      machine_id: type('string'),
      'description?': type('string'),
      'ttl?': type('number.integer'),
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
  .input(type({ app_name: type('string'), machine_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineIdMetadata = os
  .route({
    method: 'GET',
    path: '/apps/{app_name}/machines/{machine_id}/metadata',
    tags: ['Machines'],
  })
  .input(type({ app_name: type('string'), machine_id: type('string') }))
  .output(type({ '[string]': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdMetadataKey = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/metadata/{key}',
    tags: ['Machines'],
    successStatus: 204,
  })
  .input(type({ app_name: type('string'), machine_id: type('string'), key: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppsAppNameMachinesMachineIdMetadataKey = os
  .route({
    method: 'DELETE',
    path: '/apps/{app_name}/machines/{machine_id}/metadata/{key}',
    tags: ['Machines'],
    successStatus: 204,
  })
  .input(type({ app_name: type('string'), machine_id: type('string'), key: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineIdPs = os
  .route({ method: 'GET', path: '/apps/{app_name}/machines/{machine_id}/ps', tags: ['Machines'] })
  .input(
    type({
      app_name: type('string'),
      machine_id: type('string'),
      'sort_by?': type('string'),
      'order?': type('string'),
    }),
  )
  .output(type(ProcessStatSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdRestart = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/restart',
    tags: ['Machines'],
  })
  .input(type({ app_name: type('string'), machine_id: type('string'), 'timeout?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdSignal = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/signal',
    tags: ['Machines'],
  })
  .input(
    type({
      app_name: type('string'),
      machine_id: type('string'),
      'signal?': type(
        "'SIGABRT' | 'SIGALRM' | 'SIGFPE' | 'SIGHUP' | 'SIGILL' | 'SIGINT' | 'SIGKILL' | 'SIGPIPE' | 'SIGQUIT' | 'SIGSEGV' | 'SIGTERM' | 'SIGTRAP' | 'SIGUSR1'",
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
  .input(type({ app_name: type('string'), machine_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdStop = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/stop',
    tags: ['Machines'],
  })
  .input(
    type({
      app_name: type('string'),
      machine_id: type('string'),
      'signal?': type('string'),
      'timeout?': type('string'),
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
  .input(type({ app_name: type('string'), machine_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineIdVersions = os
  .route({
    method: 'GET',
    path: '/apps/{app_name}/machines/{machine_id}/versions',
    tags: ['Machines'],
  })
  .input(type({ app_name: type('string'), machine_id: type('string') }))
  .output(type(MachineVersionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineIdWait = os
  .route({ method: 'GET', path: '/apps/{app_name}/machines/{machine_id}/wait', tags: ['Machines'] })
  .input(
    type({
      app_name: type('string'),
      machine_id: type('string'),
      'instance_id?': type('string'),
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'state?': type("'started' | 'stopped' | 'destroyed'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameVolumes = os
  .route({ method: 'GET', path: '/apps/{app_name}/volumes', tags: ['Volumes'] })
  .input(type({ app_name: type('string') }))
  .output(type(VolumeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameVolumes = os
  .route({ method: 'POST', path: '/apps/{app_name}/volumes', tags: ['Volumes'] })
  .input(
    type({
      app_name: type('string'),
      'compute?': ApiMachineGuestSchema,
      'encrypted?': type('boolean'),
      'fstype?': type('string'),
      'machines_only?': type('boolean'),
      'name?': type('string'),
      'region?': type('string'),
      'require_unique_zone?': type('boolean'),
      'size_gb?': type('number.integer'),
      'snapshot_id?': type('string').describe('restore from snapshot'),
      'snapshot_retention?': type('number.integer'),
      'source_volume_id?': type('string').describe('fork from remote volume'),
    }),
  )
  .output(VolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameVolumesVolumeId = os
  .route({ method: 'GET', path: '/apps/{app_name}/volumes/{volume_id}', tags: ['Volumes'] })
  .input(type({ app_name: type('string'), volume_id: type('string') }))
  .output(VolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameVolumesVolumeId = os
  .route({ method: 'POST', path: '/apps/{app_name}/volumes/{volume_id}', tags: ['Volumes'] })
  .input(
    type({
      app_name: type('string'),
      volume_id: type('string'),
      'snapshot_retention?': type('number.integer'),
    }),
  )
  .output(VolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppsAppNameVolumesVolumeId = os
  .route({ method: 'DELETE', path: '/apps/{app_name}/volumes/{volume_id}', tags: ['Volumes'] })
  .input(type({ app_name: type('string'), volume_id: type('string') }))
  .output(VolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppsAppNameVolumesVolumeIdExtend = os
  .route({ method: 'PUT', path: '/apps/{app_name}/volumes/{volume_id}/extend', tags: ['Volumes'] })
  .input(
    type({
      app_name: type('string'),
      volume_id: type('string'),
      'size_gb?': type('number.integer'),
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
  .input(type({ app_name: type('string'), volume_id: type('string') }))
  .output(type(VolumeSnapshotSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameVolumesVolumeIdSnapshots = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/volumes/{volume_id}/snapshots',
    tags: ['Volumes'],
  })
  .input(type({ app_name: type('string'), volume_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
