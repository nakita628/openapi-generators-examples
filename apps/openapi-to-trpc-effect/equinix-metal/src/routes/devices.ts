import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BGPSessionInputAddressFamilySchema,
  BgpSessionListSchema,
  BgpSessionNeighborsSchema,
  BgpSessionSchema,
  DeviceActionInputTypeSchema,
  DeviceHealthRollupSchema,
  DeviceSchema,
  DeviceUsageListSchema,
  EventListSchema,
  FindTrafficBucketParameterSchema,
  FindTrafficDirectionParameterSchema,
  FindTrafficIntervalParameterSchema,
  FindTrafficTimeframeParameterSchema,
  FirmwareSetResponseSchema,
  IPAssignmentListSchema,
  IPAssignmentSchema,
  MetadataSchema,
  SSHKeyListSchema,
  UserdataSchema,
} from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
          always_pxe: Schema.optionalKey(Schema.Boolean),
          billing_cycle: Schema.optionalKey(Schema.String),
          customdata: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(Schema.String),
          hostname: Schema.optionalKey(Schema.String),
          firmware_set_id: Schema.optionalKey(Schema.String),
          ipxe_script_url: Schema.optionalKey(Schema.String),
          locked: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the device should be locked, preventing accidental deletion.',
            }),
          ),
          network_frozen: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, this instance can not be converted to a different network type.',
            }),
          ),
          spot_instance: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Can be set to false to convert a spot-market instance to on-demand.',
              jsonSchemaExternalDocs: {
                url: 'https://metal.equinix.com/developers/docs/deploy/spot-market/#converting-a-spot-market-server-to-on-demand',
              },
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          userdata: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          force_delete: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesIdActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          type: DeviceActionInputTypeSchema,
          force_delete: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'May be required to perform actions under certain conditions',
            }),
          ),
          deprovision_fast: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When type is `reinstall`, enabling fast deprovisioning will bypass full disk wiping.',
            }),
          ),
          preserve_data: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When type is `reinstall`, preserve the existing data on all disks except the operating-system disk.',
            }),
          ),
          operating_system: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'When type is `reinstall`, use this `operating_system` (defaults to the current `operating system`)',
              jsonSchemaExamples: ['ubuntu_22_04'],
            }),
          ),
          ipxe_script_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'When type is `reinstall`, use this `ipxe_script_url` (`operating_system` must be `custom_ipxe`, defaults to the current `ipxe_script_url`)',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdBandwidth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          from: Schema.String,
          until: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdBgpNeighbors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BgpSessionNeighborsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdBgpSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BgpSessionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesIdBgpSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          address_family: Schema.optionalKey(BGPSessionInputAddressFamilySchema),
          default_route: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Set the default route policy.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BgpSessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdCustomdata: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdDiagnosticsScreenshot: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdDiagnosticsHealthRollup: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(DeviceHealthRollupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdFirmwareSets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(FirmwareSetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdIps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IPAssignmentListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesIdIps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
          id: Schema.String.check(Schema.isUUID()),
          address: Schema.String,
          customdata: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IPAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(MetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdSshKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'Search string': Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SSHKeyListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdTraffic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          direction: FindTrafficDirectionParameterSchema,
          interval: Schema.optionalKey(FindTrafficIntervalParameterSchema),
          bucket: Schema.optionalKey(FindTrafficBucketParameterSchema),
          timeframe: Schema.optionalKey(FindTrafficTimeframeParameterSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdUsages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'created[after]': Schema.optionalKey(Schema.String),
          'created[before]': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceUsageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdUserdata: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(UserdataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesInstanceIdIpsIdCustomdata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instance_id: Schema.String.check(Schema.isUUID()),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
