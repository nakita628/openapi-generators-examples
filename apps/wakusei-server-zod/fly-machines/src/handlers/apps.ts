import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ org_slug: z.string() }))
  .output(ListAppsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApps = os
  .route({ method: 'POST', path: '/apps', tags: ['Apps'], successStatus: 201 })
  .input(CreateAppRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppName = os
  .route({ method: 'GET', path: '/apps/{app_name}', tags: ['Apps'] })
  .input(z.object({ app_name: z.string() }))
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
  .input(z.object({ app_name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachines = os
  .route({ method: 'GET', path: '/apps/{app_name}/machines', tags: ['Machines'] })
  .input(
    z.object({
      app_name: z.string(),
      include_deleted: z.stringbool().exactOptional(),
      region: z.string().exactOptional(),
    }),
  )
  .output(z.array(MachineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachines = os
  .route({ method: 'POST', path: '/apps/{app_name}/machines', tags: ['Machines'] })
  .input(
    z.object({
      app_name: z.string(),
      config: ApiMachineConfigSchema.meta({
        description: 'An object defining the Machine configuration',
      }).exactOptional(),
      lease_ttl: z.int().exactOptional(),
      lsvd: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ description: 'Unique name for this Machine. If omitted, one is generated for you' })
        .exactOptional(),
      region: z
        .string()
        .meta({
          description:
            'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
        })
        .exactOptional(),
      skip_launch: z.boolean().exactOptional(),
      skip_service_registration: z.boolean().exactOptional(),
    }),
  )
  .output(MachineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineId = os
  .route({ method: 'GET', path: '/apps/{app_name}/machines/{machine_id}', tags: ['Machines'] })
  .input(z.object({ app_name: z.string(), machine_id: z.string() }))
  .output(MachineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineId = os
  .route({ method: 'POST', path: '/apps/{app_name}/machines/{machine_id}', tags: ['Machines'] })
  .input(
    z.object({
      app_name: z.string(),
      machine_id: z.string(),
      config: ApiMachineConfigSchema.meta({
        description: 'An object defining the Machine configuration',
      }).exactOptional(),
      current_version: z.string().exactOptional(),
      lease_ttl: z.int().exactOptional(),
      lsvd: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ description: 'Unique name for this Machine. If omitted, one is generated for you' })
        .exactOptional(),
      region: z
        .string()
        .meta({
          description:
            'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
        })
        .exactOptional(),
      skip_launch: z.boolean().exactOptional(),
      skip_service_registration: z.boolean().exactOptional(),
    }),
  )
  .output(MachineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppsAppNameMachinesMachineId = os
  .route({ method: 'DELETE', path: '/apps/{app_name}/machines/{machine_id}', tags: ['Machines'] })
  .input(z.object({ app_name: z.string(), machine_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdCordon = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/cordon',
    tags: ['Machines'],
    description:
      '“Cordoning” a machine refers to disabling its services, so the proxy won’t route requests to it. In flyctl this is used by blue/green deployments; one set of machines is started up with services disabled, and when they are all healthy, the services are enabled on the new machines and disabled on the old ones.',
  })
  .input(z.object({ app_name: z.string(), machine_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineIdEvents = os
  .route({
    method: 'GET',
    path: '/apps/{app_name}/machines/{machine_id}/events',
    tags: ['Machines'],
  })
  .input(z.object({ app_name: z.string(), machine_id: z.string() }))
  .output(z.array(MachineEventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdExec = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/exec',
    tags: ['Machines'],
    successDescription: 'Raw command output bytes are written back',
  })
  .input(
    z.object({
      app_name: z.string(),
      machine_id: z.string(),
      cmd: z.string().meta({ description: 'Deprecated: use Command instead' }).exactOptional(),
      command: z.array(z.string()).exactOptional(),
      timeout: z.int().exactOptional(),
    }),
  )
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineIdLease = os
  .route({
    method: 'GET',
    path: '/apps/{app_name}/machines/{machine_id}/lease',
    tags: ['Machines'],
  })
  .input(z.object({ app_name: z.string(), machine_id: z.string() }))
  .output(LeaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdLease = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/lease',
    tags: ['Machines'],
  })
  .input(
    z.object({
      app_name: z.string(),
      machine_id: z.string(),
      description: z.string().exactOptional(),
      ttl: z.int().exactOptional(),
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
  .input(z.object({ app_name: z.string(), machine_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineIdMetadata = os
  .route({
    method: 'GET',
    path: '/apps/{app_name}/machines/{machine_id}/metadata',
    tags: ['Machines'],
  })
  .input(z.object({ app_name: z.string(), machine_id: z.string() }))
  .output(z.record(z.string(), z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdMetadataKey = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/metadata/{key}',
    tags: ['Machines'],
    successStatus: 204,
  })
  .input(z.object({ app_name: z.string(), machine_id: z.string(), key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppsAppNameMachinesMachineIdMetadataKey = os
  .route({
    method: 'DELETE',
    path: '/apps/{app_name}/machines/{machine_id}/metadata/{key}',
    tags: ['Machines'],
    successStatus: 204,
  })
  .input(z.object({ app_name: z.string(), machine_id: z.string(), key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineIdPs = os
  .route({ method: 'GET', path: '/apps/{app_name}/machines/{machine_id}/ps', tags: ['Machines'] })
  .input(
    z.object({
      app_name: z.string(),
      machine_id: z.string(),
      sort_by: z.string().exactOptional(),
      order: z.string().exactOptional(),
    }),
  )
  .output(z.array(ProcessStatSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdRestart = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/restart',
    tags: ['Machines'],
  })
  .input(
    z.object({ app_name: z.string(), machine_id: z.string(), timeout: z.string().exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdSignal = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/signal',
    tags: ['Machines'],
  })
  .input(
    z.object({
      app_name: z.string(),
      machine_id: z.string(),
      signal: z
        .enum([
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
        ])
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdStart = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/start',
    tags: ['Machines'],
  })
  .input(z.object({ app_name: z.string(), machine_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameMachinesMachineIdStop = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/machines/{machine_id}/stop',
    tags: ['Machines'],
  })
  .input(
    z.object({
      app_name: z.string(),
      machine_id: z.string(),
      signal: z.string().exactOptional(),
      timeout: z.string().exactOptional(),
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
  .input(z.object({ app_name: z.string(), machine_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineIdVersions = os
  .route({
    method: 'GET',
    path: '/apps/{app_name}/machines/{machine_id}/versions',
    tags: ['Machines'],
  })
  .input(z.object({ app_name: z.string(), machine_id: z.string() }))
  .output(z.array(MachineVersionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameMachinesMachineIdWait = os
  .route({ method: 'GET', path: '/apps/{app_name}/machines/{machine_id}/wait', tags: ['Machines'] })
  .input(
    z.object({
      app_name: z.string(),
      machine_id: z.string(),
      instance_id: z.string().exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      state: z.enum(['started', 'stopped', 'destroyed']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameVolumes = os
  .route({ method: 'GET', path: '/apps/{app_name}/volumes', tags: ['Volumes'] })
  .input(z.object({ app_name: z.string() }))
  .output(z.array(VolumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameVolumes = os
  .route({ method: 'POST', path: '/apps/{app_name}/volumes', tags: ['Volumes'] })
  .input(
    z.object({
      app_name: z.string(),
      compute: ApiMachineGuestSchema.exactOptional(),
      encrypted: z.boolean().exactOptional(),
      fstype: z.string().exactOptional(),
      machines_only: z.boolean().exactOptional(),
      name: z.string().exactOptional(),
      region: z.string().exactOptional(),
      require_unique_zone: z.boolean().exactOptional(),
      size_gb: z.int().exactOptional(),
      snapshot_id: z.string().meta({ description: 'restore from snapshot' }).exactOptional(),
      snapshot_retention: z.int().exactOptional(),
      source_volume_id: z.string().meta({ description: 'fork from remote volume' }).exactOptional(),
    }),
  )
  .output(VolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameVolumesVolumeId = os
  .route({ method: 'GET', path: '/apps/{app_name}/volumes/{volume_id}', tags: ['Volumes'] })
  .input(z.object({ app_name: z.string(), volume_id: z.string() }))
  .output(VolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameVolumesVolumeId = os
  .route({ method: 'POST', path: '/apps/{app_name}/volumes/{volume_id}', tags: ['Volumes'] })
  .input(
    z.object({
      app_name: z.string(),
      volume_id: z.string(),
      snapshot_retention: z.int().exactOptional(),
    }),
  )
  .output(VolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppsAppNameVolumesVolumeId = os
  .route({ method: 'DELETE', path: '/apps/{app_name}/volumes/{volume_id}', tags: ['Volumes'] })
  .input(z.object({ app_name: z.string(), volume_id: z.string() }))
  .output(VolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppsAppNameVolumesVolumeIdExtend = os
  .route({ method: 'PUT', path: '/apps/{app_name}/volumes/{volume_id}/extend', tags: ['Volumes'] })
  .input(
    z.object({ app_name: z.string(), volume_id: z.string(), size_gb: z.int().exactOptional() }),
  )
  .output(ExtendVolumeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppNameVolumesVolumeIdSnapshots = os
  .route({
    method: 'GET',
    path: '/apps/{app_name}/volumes/{volume_id}/snapshots',
    tags: ['Volumes'],
  })
  .input(z.object({ app_name: z.string(), volume_id: z.string() }))
  .output(z.array(VolumeSnapshotSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppNameVolumesVolumeIdSnapshots = os
  .route({
    method: 'POST',
    path: '/apps/{app_name}/volumes/{volume_id}/snapshots',
    tags: ['Volumes'],
  })
  .input(z.object({ app_name: z.string(), volume_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
