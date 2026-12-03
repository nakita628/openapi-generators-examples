import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const appsRouter = t.router({
  getApps: t.procedure
    .input(z.object({ org_slug: z.string() }))
    .output(ListAppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApps: t.procedure.input(CreateAppRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppsAppName: t.procedure
    .input(z.object({ app_name: z.string() }))
    .output(AppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppName: t.procedure.input(z.object({ app_name: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppsAppNameMachines: t.procedure
    .input(
      z.object({
        app_name: z.string(),
        include_deleted: z.boolean().exactOptional(),
        region: z.string().exactOptional(),
      }),
    )
    .output(z.array(MachineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachines: t.procedure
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
          .meta({
            description: 'Unique name for this Machine. If omitted, one is generated for you',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineId: t.procedure
    .input(z.object({ app_name: z.string(), machine_id: z.string() }))
    .output(MachineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineId: t.procedure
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
          .meta({
            description: 'Unique name for this Machine. If omitted, one is generated for you',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppNameMachinesMachineId: t.procedure
    .input(z.object({ app_name: z.string(), machine_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdCordon: t.procedure
    .input(z.object({ app_name: z.string(), machine_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdEvents: t.procedure
    .input(z.object({ app_name: z.string(), machine_id: z.string() }))
    .output(z.array(MachineEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdExec: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdLease: t.procedure
    .input(z.object({ app_name: z.string(), machine_id: z.string() }))
    .output(LeaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdLease: t.procedure
    .input(
      z.object({
        app_name: z.string(),
        machine_id: z.string(),
        description: z.string().exactOptional(),
        ttl: z.int().exactOptional(),
      }),
    )
    .output(LeaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppNameMachinesMachineIdLease: t.procedure
    .input(z.object({ app_name: z.string(), machine_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdMetadata: t.procedure
    .input(z.object({ app_name: z.string(), machine_id: z.string() }))
    .output(z.record(z.string(), z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdMetadataKey: t.procedure
    .input(z.object({ app_name: z.string(), machine_id: z.string(), key: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppNameMachinesMachineIdMetadataKey: t.procedure
    .input(z.object({ app_name: z.string(), machine_id: z.string(), key: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdPs: t.procedure
    .input(
      z.object({
        app_name: z.string(),
        machine_id: z.string(),
        sort_by: z.string().exactOptional(),
        order: z.string().exactOptional(),
      }),
    )
    .output(z.array(ProcessStatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdRestart: t.procedure
    .input(
      z.object({
        app_name: z.string(),
        machine_id: z.string(),
        timeout: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdSignal: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdStart: t.procedure
    .input(z.object({ app_name: z.string(), machine_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdStop: t.procedure
    .input(
      z.object({
        app_name: z.string(),
        machine_id: z.string(),
        signal: z.string().exactOptional(),
        timeout: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdUncordon: t.procedure
    .input(z.object({ app_name: z.string(), machine_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdVersions: t.procedure
    .input(z.object({ app_name: z.string(), machine_id: z.string() }))
    .output(z.array(MachineVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdWait: t.procedure
    .input(
      z.object({
        app_name: z.string(),
        machine_id: z.string(),
        instance_id: z.string().exactOptional(),
        timeout: z.int().exactOptional(),
        state: z.enum(['started', 'stopped', 'destroyed']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameVolumes: t.procedure
    .input(z.object({ app_name: z.string() }))
    .output(z.array(VolumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameVolumes: t.procedure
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
        source_volume_id: z
          .string()
          .meta({ description: 'fork from remote volume' })
          .exactOptional(),
      }),
    )
    .output(VolumeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameVolumesVolumeId: t.procedure
    .input(z.object({ app_name: z.string(), volume_id: z.string() }))
    .output(VolumeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameVolumesVolumeId: t.procedure
    .input(
      z.object({
        app_name: z.string(),
        volume_id: z.string(),
        snapshot_retention: z.int().exactOptional(),
      }),
    )
    .output(VolumeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppNameVolumesVolumeId: t.procedure
    .input(z.object({ app_name: z.string(), volume_id: z.string() }))
    .output(VolumeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppsAppNameVolumesVolumeIdExtend: t.procedure
    .input(
      z.object({ app_name: z.string(), volume_id: z.string(), size_gb: z.int().exactOptional() }),
    )
    .output(ExtendVolumeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameVolumesVolumeIdSnapshots: t.procedure
    .input(z.object({ app_name: z.string(), volume_id: z.string() }))
    .output(z.array(VolumeSnapshotSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameVolumesVolumeIdSnapshots: t.procedure
    .input(z.object({ app_name: z.string(), volume_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
