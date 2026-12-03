import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const appsRouter = t.router({
  getApps: t.procedure
    .input(v.object({ org_slug: v.string() }))
    .output(ListAppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApps: t.procedure.input(CreateAppRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppsAppName: t.procedure
    .input(v.object({ app_name: v.string() }))
    .output(AppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppName: t.procedure.input(v.object({ app_name: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppsAppNameMachines: t.procedure
    .input(
      v.object({
        app_name: v.string(),
        include_deleted: v.optional(v.boolean()),
        region: v.optional(v.string()),
      }),
    )
    .output(v.array(MachineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachines: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineId: t.procedure
    .input(v.object({ app_name: v.string(), machine_id: v.string() }))
    .output(MachineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppNameMachinesMachineId: t.procedure
    .input(v.object({ app_name: v.string(), machine_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdCordon: t.procedure
    .input(v.object({ app_name: v.string(), machine_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdEvents: t.procedure
    .input(v.object({ app_name: v.string(), machine_id: v.string() }))
    .output(v.array(MachineEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdExec: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdLease: t.procedure
    .input(v.object({ app_name: v.string(), machine_id: v.string() }))
    .output(LeaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdLease: t.procedure
    .input(
      v.object({
        app_name: v.string(),
        machine_id: v.string(),
        description: v.optional(v.string()),
        ttl: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(LeaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppNameMachinesMachineIdLease: t.procedure
    .input(v.object({ app_name: v.string(), machine_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdMetadata: t.procedure
    .input(v.object({ app_name: v.string(), machine_id: v.string() }))
    .output(v.record(v.string(), v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdMetadataKey: t.procedure
    .input(v.object({ app_name: v.string(), machine_id: v.string(), key: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppNameMachinesMachineIdMetadataKey: t.procedure
    .input(v.object({ app_name: v.string(), machine_id: v.string(), key: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdPs: t.procedure
    .input(
      v.object({
        app_name: v.string(),
        machine_id: v.string(),
        sort_by: v.optional(v.string()),
        order: v.optional(v.string()),
      }),
    )
    .output(v.array(ProcessStatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdRestart: t.procedure
    .input(
      v.object({ app_name: v.string(), machine_id: v.string(), timeout: v.optional(v.string()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdSignal: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdStart: t.procedure
    .input(v.object({ app_name: v.string(), machine_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdStop: t.procedure
    .input(
      v.object({
        app_name: v.string(),
        machine_id: v.string(),
        signal: v.optional(v.string()),
        timeout: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdUncordon: t.procedure
    .input(v.object({ app_name: v.string(), machine_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdVersions: t.procedure
    .input(v.object({ app_name: v.string(), machine_id: v.string() }))
    .output(v.array(MachineVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdWait: t.procedure
    .input(
      v.object({
        app_name: v.string(),
        machine_id: v.string(),
        instance_id: v.optional(v.string()),
        timeout: v.optional(v.pipe(v.number(), v.integer())),
        state: v.optional(v.picklist(['started', 'stopped', 'destroyed'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameVolumes: t.procedure
    .input(v.object({ app_name: v.string() }))
    .output(v.array(VolumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameVolumes: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameVolumesVolumeId: t.procedure
    .input(v.object({ app_name: v.string(), volume_id: v.string() }))
    .output(VolumeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameVolumesVolumeId: t.procedure
    .input(
      v.object({
        app_name: v.string(),
        volume_id: v.string(),
        snapshot_retention: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(VolumeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppNameVolumesVolumeId: t.procedure
    .input(v.object({ app_name: v.string(), volume_id: v.string() }))
    .output(VolumeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppsAppNameVolumesVolumeIdExtend: t.procedure
    .input(
      v.object({
        app_name: v.string(),
        volume_id: v.string(),
        size_gb: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ExtendVolumeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameVolumesVolumeIdSnapshots: t.procedure
    .input(v.object({ app_name: v.string(), volume_id: v.string() }))
    .output(v.array(VolumeSnapshotSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameVolumesVolumeIdSnapshots: t.procedure
    .input(v.object({ app_name: v.string(), volume_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
