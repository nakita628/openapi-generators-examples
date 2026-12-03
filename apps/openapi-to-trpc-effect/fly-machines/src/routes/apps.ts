import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ org_slug: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListAppsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApps: t.procedure.input(Schema.toStandardSchemaV1(CreateAppRequestSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppsAppName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(AppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_name: Schema.String,
          include_deleted: Schema.optionalKey(Schema.Boolean),
          region: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MachineSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_name: Schema.String,
          config: Schema.optionalKey(
            ApiMachineConfigSchema.annotate({
              description: 'An object defining the Machine configuration',
            }),
          ),
          lease_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lsvd: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique name for this Machine. If omitted, one is generated for you',
            }),
          ),
          region: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
            }),
          ),
          skip_launch: Schema.optionalKey(Schema.Boolean),
          skip_service_registration: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MachineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MachineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_name: Schema.String,
          machine_id: Schema.String,
          config: Schema.optionalKey(
            ApiMachineConfigSchema.annotate({
              description: 'An object defining the Machine configuration',
            }),
          ),
          current_version: Schema.optionalKey(Schema.String),
          lease_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lsvd: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique name for this Machine. If omitted, one is generated for you',
            }),
          ),
          region: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
            }),
          ),
          skip_launch: Schema.optionalKey(Schema.Boolean),
          skip_service_registration: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MachineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppNameMachinesMachineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdCordon: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MachineEventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdExec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_name: Schema.String,
          machine_id: Schema.String,
          cmd: Schema.optionalKey(
            Schema.String.annotate({ description: 'Deprecated: use Command instead' }),
          ),
          command: Schema.optionalKey(Schema.Array(Schema.String)),
          timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdLease: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdLease: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_name: Schema.String,
          machine_id: Schema.String,
          description: Schema.optionalKey(Schema.String),
          ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppNameMachinesMachineIdLease: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdMetadataKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String, key: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppNameMachinesMachineIdMetadataKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String, key: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdPs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_name: Schema.String,
          machine_id: Schema.String,
          sort_by: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProcessStatSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdRestart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_name: Schema.String,
          machine_id: Schema.String,
          timeout: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdSignal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_name: Schema.String,
          machine_id: Schema.String,
          signal: Schema.optionalKey(
            Schema.Literals([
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_name: Schema.String,
          machine_id: Schema.String,
          signal: Schema.optionalKey(Schema.String),
          timeout: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdUncordon: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MachineVersionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdWait: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_name: Schema.String,
          machine_id: Schema.String,
          instance_id: Schema.optionalKey(Schema.String),
          timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          state: Schema.optionalKey(Schema.Literals(['started', 'stopped', 'destroyed'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameVolumes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(VolumeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameVolumes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_name: Schema.String,
          compute: Schema.optionalKey(ApiMachineGuestSchema),
          encrypted: Schema.optionalKey(Schema.Boolean),
          fstype: Schema.optionalKey(Schema.String),
          machines_only: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          require_unique_zone: Schema.optionalKey(Schema.Boolean),
          size_gb: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          snapshot_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'restore from snapshot' }),
          ),
          snapshot_retention: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          source_volume_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'fork from remote volume' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VolumeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameVolumesVolumeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VolumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameVolumesVolumeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_name: Schema.String,
          volume_id: Schema.String,
          snapshot_retention: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VolumeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppNameVolumesVolumeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VolumeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppsAppNameVolumesVolumeIdExtend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_name: Schema.String,
          volume_id: Schema.String,
          size_gb: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExtendVolumeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameVolumesVolumeIdSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VolumeSnapshotSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameVolumesVolumeIdSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
