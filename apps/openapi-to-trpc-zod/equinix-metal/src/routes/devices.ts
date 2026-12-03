import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(DeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        always_pxe: z.boolean().exactOptional(),
        billing_cycle: z.string().exactOptional(),
        customdata: z.any().default({}).exactOptional(),
        description: z.string().exactOptional(),
        hostname: z.string().exactOptional(),
        firmware_set_id: z.string().exactOptional(),
        ipxe_script_url: z.string().exactOptional(),
        locked: z
          .boolean()
          .meta({
            description: 'Whether the device should be locked, preventing accidental deletion.',
          })
          .exactOptional(),
        network_frozen: z
          .boolean()
          .meta({
            description: 'If true, this instance can not be converted to a different network type.',
          })
          .exactOptional(),
        spot_instance: z
          .boolean()
          .meta({
            description: 'Can be set to false to convert a spot-market instance to on-demand.',
            externalDocs: {
              url: 'https://metal.equinix.com/developers/docs/deploy/spot-market/#converting-a-spot-market-server-to-on-demand',
            },
          })
          .exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        userdata: z.string().exactOptional(),
      }),
    )
    .output(DeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicesId: t.procedure
    .input(z.object({ id: z.uuid(), force_delete: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesIdActions: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        type: DeviceActionInputTypeSchema,
        force_delete: z
          .boolean()
          .meta({ description: 'May be required to perform actions under certain conditions' })
          .exactOptional(),
        deprovision_fast: z
          .boolean()
          .meta({
            description:
              'When type is `reinstall`, enabling fast deprovisioning will bypass full disk wiping.',
          })
          .exactOptional(),
        preserve_data: z
          .boolean()
          .meta({
            description:
              'When type is `reinstall`, preserve the existing data on all disks except the operating-system disk.',
          })
          .exactOptional(),
        operating_system: z
          .string()
          .meta({
            description:
              'When type is `reinstall`, use this `operating_system` (defaults to the current `operating system`)',
            examples: ['ubuntu_22_04'],
          })
          .exactOptional(),
        ipxe_script_url: z
          .string()
          .meta({
            description:
              'When type is `reinstall`, use this `ipxe_script_url` (`operating_system` must be `custom_ipxe`, defaults to the current `ipxe_script_url`)',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdBandwidth: t.procedure
    .input(z.object({ id: z.uuid(), from: z.string(), until: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdBgpNeighbors: t.procedure
    .input(z.object({ id: z.uuid(), include: z.array(z.string()).exactOptional() }))
    .output(BgpSessionNeighborsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdBgpSessions: t.procedure
    .input(z.object({ id: z.uuid(), include: z.array(z.string()).exactOptional() }))
    .output(BgpSessionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesIdBgpSessions: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        address_family: BGPSessionInputAddressFamilySchema.exactOptional(),
        default_route: z
          .boolean()
          .default(false)
          .meta({ description: 'Set the default route policy.' })
          .exactOptional(),
      }),
    )
    .output(BgpSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdCustomdata: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDevicesIdDiagnosticsScreenshot: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDevicesIdDiagnosticsHealthRollup: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(DeviceHealthRollupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdEvents: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(EventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdFirmwareSets: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(FirmwareSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdIps: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(IPAssignmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesIdIps: t.procedure
    .input(
      z.object({
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        id: z.uuid(),
        address: z.string(),
        customdata: z.object({}).exactOptional(),
      }),
    )
    .output(IPAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdMetadata: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(MetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdSshKeys: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        'Search string': z.string().exactOptional(),
        include: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SSHKeyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdTraffic: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        direction: FindTrafficDirectionParameterSchema,
        interval: FindTrafficIntervalParameterSchema.exactOptional(),
        bucket: FindTrafficBucketParameterSchema.exactOptional(),
        timeframe: FindTrafficTimeframeParameterSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdUsages: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        'created[after]': z.string().exactOptional(),
        'created[before]': z.string().exactOptional(),
      }),
    )
    .output(DeviceUsageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdUserdata: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(UserdataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesInstanceIdIpsIdCustomdata: t.procedure
    .input(z.object({ instance_id: z.uuid(), id: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
