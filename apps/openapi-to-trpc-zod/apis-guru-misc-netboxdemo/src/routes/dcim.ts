import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CableSchema,
  ConsolePortSchema,
  ConsolePortTemplateSchema,
  ConsoleServerPortSchema,
  ConsoleServerPortTemplateSchema,
  DeviceBaySchema,
  DeviceBayTemplateSchema,
  DeviceInterfaceSchema,
  DeviceNAPALMSchema,
  DeviceRoleSchema,
  DeviceSchema,
  DeviceTypeSchema,
  DeviceWithConfigContextSchema,
  FrontPortSchema,
  FrontPortTemplateSchema,
  InterfaceConnectionSchema,
  InterfaceTemplateSchema,
  InventoryItemSchema,
  ManufacturerSchema,
  NestedCableSchema,
  NestedDeviceSchema,
  PlatformSchema,
  PowerFeedSchema,
  PowerOutletSchema,
  PowerOutletTemplateSchema,
  PowerPanelSchema,
  PowerPortSchema,
  PowerPortTemplateSchema,
  RackGroupSchema,
  RackReservationSchema,
  RackRoleSchema,
  RackSchema,
  RackUnitSchema,
  RearPortSchema,
  RearPortTemplateSchema,
  RegionSchema,
  SiteSchema,
  VirtualChassisSchema,
  WritableCableSchema,
  WritableConsolePortSchema,
  WritableConsolePortTemplateSchema,
  WritableConsoleServerPortSchema,
  WritableConsoleServerPortTemplateSchema,
  WritableDeviceBaySchema,
  WritableDeviceBayTemplateSchema,
  WritableDeviceInterfaceSchema,
  WritableDeviceTypeSchema,
  WritableDeviceWithConfigContextSchema,
  WritableFrontPortSchema,
  WritableFrontPortTemplateSchema,
  WritableInterfaceTemplateSchema,
  WritableInventoryItemSchema,
  WritablePlatformSchema,
  WritablePowerFeedSchema,
  WritablePowerOutletSchema,
  WritablePowerOutletTemplateSchema,
  WritablePowerPanelSchema,
  WritablePowerPortSchema,
  WritablePowerPortTemplateSchema,
  WritableRackGroupSchema,
  WritableRackReservationSchema,
  WritableRackSchema,
  WritableRearPortSchema,
  WritableRearPortTemplateSchema,
  WritableRegionSchema,
  WritableSiteSchema,
  WritableVirtualChassisSchema,
} from '../components'

const t = initTRPC.create()

export const dcimRouter = t.router({
  getDcimCables: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        label: z.string().exactOptional(),
        length: z.string().exactOptional(),
        length_unit: z.string().exactOptional(),
        q: z.string().exactOptional(),
        type: z.string().exactOptional(),
        status: z.string().exactOptional(),
        color: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        length__n: z.string().exactOptional(),
        length__lte: z.string().exactOptional(),
        length__lt: z.string().exactOptional(),
        length__gte: z.string().exactOptional(),
        length__gt: z.string().exactOptional(),
        length_unit__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        color__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(CableSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimCables: t.procedure
    .input(WritableCableSchema)
    .output(CableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimCablesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(CableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimCablesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        color: z
          .string()
          .regex(/^[0-9a-f]{6}$/)
          .max(6)
          .exactOptional(),
        label: z.string().max(100).exactOptional(),
        length: z.int().min(0).max(32767).nullable().exactOptional(),
        length_unit: z.enum(['m', 'cm', 'ft', 'in']).exactOptional(),
        status: z.enum(['connected', 'planned', 'decommissioning']).exactOptional(),
        termination_a: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
        termination_a_id: z.int().min(0).max(2147483647),
        termination_a_type: z.string(),
        termination_b: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
        termination_b_id: z.int().min(0).max(2147483647),
        termination_b_type: z.string(),
        type: z
          .enum([
            'cat3',
            'cat5',
            'cat5e',
            'cat6',
            'cat6a',
            'cat7',
            'dac-active',
            'dac-passive',
            'mrj21-trunk',
            'coaxial',
            'mmf',
            'mmf-om1',
            'mmf-om2',
            'mmf-om3',
            'mmf-om4',
            'smf',
            'smf-os1',
            'smf-os2',
            'aoc',
            'power',
          ])
          .exactOptional(),
      }),
    )
    .output(CableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimCablesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimCablesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        color: z
          .string()
          .regex(/^[0-9a-f]{6}$/)
          .max(6)
          .exactOptional(),
        label: z.string().max(100).exactOptional(),
        length: z.int().min(0).max(32767).nullable().exactOptional(),
        length_unit: z.enum(['m', 'cm', 'ft', 'in']).exactOptional(),
        status: z.enum(['connected', 'planned', 'decommissioning']).exactOptional(),
        termination_a: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
        termination_a_id: z.int().min(0).max(2147483647),
        termination_a_type: z.string(),
        termination_b: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
        termination_b_id: z.int().min(0).max(2147483647),
        termination_b_type: z.string(),
        type: z
          .enum([
            'cat3',
            'cat5',
            'cat5e',
            'cat6',
            'cat6a',
            'cat7',
            'dac-active',
            'dac-passive',
            'mrj21-trunk',
            'coaxial',
            'mmf',
            'mmf-om1',
            'mmf-om2',
            'mmf-om3',
            'mmf-om4',
            'smf',
            'smf-os1',
            'smf-os2',
            'aoc',
            'power',
          ])
          .exactOptional(),
      }),
    )
    .output(CableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConnectedDevice: t.procedure
    .input(z.object({ peer_device: z.string(), peer_interface: z.string() }))
    .output(DeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsoleConnections: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        connection_status: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        connection_status__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(ConsolePortSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsolePortTemplates: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(ConsolePortTemplateSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimConsolePortTemplates: t.procedure
    .input(WritableConsolePortTemplateSchema)
    .output(ConsolePortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsolePortTemplatesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ConsolePortTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimConsolePortTemplatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        device_type: z.int(),
        name: z.string().min(1).max(50),
        type: z
          .enum([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'other',
          ])
          .exactOptional(),
      }),
    )
    .output(ConsolePortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimConsolePortTemplatesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimConsolePortTemplatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        device_type: z.int(),
        name: z.string().min(1).max(50),
        type: z
          .enum([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'other',
          ])
          .exactOptional(),
      }),
    )
    .output(ConsolePortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsolePorts: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        connection_status: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        type: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        connection_status__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(ConsolePortSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimConsolePorts: t.procedure
    .input(WritableConsolePortSchema)
    .output(ConsolePortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsolePortsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ConsolePortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimConsolePortsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        cable: NestedCableSchema.exactOptional(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        name: z.string().min(1).max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z
          .enum([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'other',
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
      }),
    )
    .output(ConsolePortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimConsolePortsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimConsolePortsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        cable: NestedCableSchema.exactOptional(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        name: z.string().min(1).max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z
          .enum([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'other',
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
      }),
    )
    .output(ConsolePortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsolePortsIdTrace: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ConsolePortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsoleServerPortTemplates: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(ConsoleServerPortTemplateSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimConsoleServerPortTemplates: t.procedure
    .input(WritableConsoleServerPortTemplateSchema)
    .output(ConsoleServerPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsoleServerPortTemplatesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ConsoleServerPortTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimConsoleServerPortTemplatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        device_type: z.int(),
        name: z.string().min(1).max(50),
        type: z
          .enum([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'other',
          ])
          .exactOptional(),
      }),
    )
    .output(ConsoleServerPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimConsoleServerPortTemplatesId: t.procedure
    .input(z.object({ id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimConsoleServerPortTemplatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        device_type: z.int(),
        name: z.string().min(1).max(50),
        type: z
          .enum([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'other',
          ])
          .exactOptional(),
      }),
    )
    .output(ConsoleServerPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsoleServerPorts: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        connection_status: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        type: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        connection_status__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(ConsoleServerPortSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimConsoleServerPorts: t.procedure
    .input(WritableConsoleServerPortSchema)
    .output(ConsoleServerPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsoleServerPortsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ConsoleServerPortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimConsoleServerPortsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        cable: NestedCableSchema.exactOptional(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        name: z.string().min(1).max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z
          .enum([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'other',
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
      }),
    )
    .output(ConsoleServerPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimConsoleServerPortsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimConsoleServerPortsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        cable: NestedCableSchema.exactOptional(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        name: z.string().min(1).max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z
          .enum([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'other',
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
      }),
    )
    .output(ConsoleServerPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsoleServerPortsIdTrace: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ConsoleServerPortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDeviceBayTemplates: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(DeviceBayTemplateSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimDeviceBayTemplates: t.procedure
    .input(WritableDeviceBayTemplateSchema)
    .output(DeviceBayTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDeviceBayTemplatesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(DeviceBayTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimDeviceBayTemplatesId: t.procedure
    .input(z.object({ id: z.int(), device_type: z.int(), name: z.string().min(1).max(50) }))
    .output(DeviceBayTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDeviceBayTemplatesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimDeviceBayTemplatesId: t.procedure
    .input(z.object({ id: z.int(), device_type: z.int(), name: z.string().min(1).max(50) }))
    .output(DeviceBayTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDeviceBays: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(DeviceBaySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimDeviceBays: t.procedure
    .input(WritableDeviceBaySchema)
    .output(DeviceBaySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDeviceBaysId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(DeviceBaySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimDeviceBaysId: t.procedure
    .input(
      z.object({
        id: z.int(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        installed_device: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
      }),
    )
    .output(DeviceBaySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDeviceBaysId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimDeviceBaysId: t.procedure
    .input(
      z.object({
        id: z.int(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        installed_device: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
      }),
    )
    .output(DeviceBaySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDeviceRoles: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        color: z.string().exactOptional(),
        vm_role: z.string().exactOptional(),
        q: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        color__n: z.string().exactOptional(),
        color__ic: z.string().exactOptional(),
        color__nic: z.string().exactOptional(),
        color__iew: z.string().exactOptional(),
        color__niew: z.string().exactOptional(),
        color__isw: z.string().exactOptional(),
        color__nisw: z.string().exactOptional(),
        color__ie: z.string().exactOptional(),
        color__nie: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(DeviceRoleSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimDeviceRoles: t.procedure
    .input(DeviceRoleSchema)
    .output(DeviceRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDeviceRolesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(DeviceRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimDeviceRolesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        color: z
          .string()
          .regex(/^[0-9a-f]{6}$/)
          .min(1)
          .max(6)
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(50),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
        vm_role: z
          .boolean()
          .meta({ description: 'Virtual machines may be assigned to this role' })
          .exactOptional(),
      }),
    )
    .output(DeviceRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDeviceRolesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimDeviceRolesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        color: z
          .string()
          .regex(/^[0-9a-f]{6}$/)
          .min(1)
          .max(6)
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(50),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
        vm_role: z
          .boolean()
          .meta({ description: 'Virtual machines may be assigned to this role' })
          .exactOptional(),
      }),
    )
    .output(DeviceRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDeviceTypes: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        model: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        part_number: z.string().exactOptional(),
        u_height: z.string().exactOptional(),
        is_full_depth: z.string().exactOptional(),
        subdevice_role: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        console_ports: z.string().exactOptional(),
        console_server_ports: z.string().exactOptional(),
        power_ports: z.string().exactOptional(),
        power_outlets: z.string().exactOptional(),
        interfaces: z.string().exactOptional(),
        pass_through_ports: z.string().exactOptional(),
        device_bays: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        model__n: z.string().exactOptional(),
        model__ic: z.string().exactOptional(),
        model__nic: z.string().exactOptional(),
        model__iew: z.string().exactOptional(),
        model__niew: z.string().exactOptional(),
        model__isw: z.string().exactOptional(),
        model__nisw: z.string().exactOptional(),
        model__ie: z.string().exactOptional(),
        model__nie: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        part_number__n: z.string().exactOptional(),
        part_number__ic: z.string().exactOptional(),
        part_number__nic: z.string().exactOptional(),
        part_number__iew: z.string().exactOptional(),
        part_number__niew: z.string().exactOptional(),
        part_number__isw: z.string().exactOptional(),
        part_number__nisw: z.string().exactOptional(),
        part_number__ie: z.string().exactOptional(),
        part_number__nie: z.string().exactOptional(),
        u_height__n: z.string().exactOptional(),
        u_height__lte: z.string().exactOptional(),
        u_height__lt: z.string().exactOptional(),
        u_height__gte: z.string().exactOptional(),
        u_height__gt: z.string().exactOptional(),
        subdevice_role__n: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(DeviceTypeSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimDeviceTypes: t.procedure
    .input(WritableDeviceTypeSchema)
    .output(DeviceTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDeviceTypesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(DeviceTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimDeviceTypesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        comments: z.string().exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display_name: z.string().meta({ readOnly: true }).exactOptional(),
        front_image: z.url().meta({ readOnly: true }).exactOptional(),
        is_full_depth: z
          .boolean()
          .meta({ description: 'Device consumes both front and rear rack faces' })
          .exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        manufacturer: z.int(),
        model: z.string().min(1).max(50),
        part_number: z
          .string()
          .max(50)
          .meta({ description: 'Discrete part number (optional)' })
          .exactOptional(),
        rear_image: z.url().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        subdevice_role: z
          .enum(['parent', 'child'])
          .meta({
            description:
              'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
          })
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        u_height: z.int().min(0).max(32767).exactOptional(),
      }),
    )
    .output(DeviceTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDeviceTypesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimDeviceTypesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        comments: z.string().exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display_name: z.string().meta({ readOnly: true }).exactOptional(),
        front_image: z.url().meta({ readOnly: true }).exactOptional(),
        is_full_depth: z
          .boolean()
          .meta({ description: 'Device consumes both front and rear rack faces' })
          .exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        manufacturer: z.int(),
        model: z.string().min(1).max(50),
        part_number: z
          .string()
          .max(50)
          .meta({ description: 'Discrete part number (optional)' })
          .exactOptional(),
        rear_image: z.url().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        subdevice_role: z
          .enum(['parent', 'child'])
          .meta({
            description:
              'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
          })
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        u_height: z.int().min(0).max(32767).exactOptional(),
      }),
    )
    .output(DeviceTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDevices: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        asset_tag: z.string().exactOptional(),
        face: z.string().exactOptional(),
        position: z.string().exactOptional(),
        vc_position: z.string().exactOptional(),
        vc_priority: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        local_context_data: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        device_type_id: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        platform_id: z.string().exactOptional(),
        platform: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        rack_group_id: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        cluster_id: z.string().exactOptional(),
        model: z.string().exactOptional(),
        status: z.string().exactOptional(),
        is_full_depth: z.string().exactOptional(),
        mac_address: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        has_primary_ip: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis_member: z.string().exactOptional(),
        console_ports: z.string().exactOptional(),
        console_server_ports: z.string().exactOptional(),
        power_ports: z.string().exactOptional(),
        power_outlets: z.string().exactOptional(),
        interfaces: z.string().exactOptional(),
        pass_through_ports: z.string().exactOptional(),
        device_bays: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        asset_tag__n: z.string().exactOptional(),
        asset_tag__ic: z.string().exactOptional(),
        asset_tag__nic: z.string().exactOptional(),
        asset_tag__iew: z.string().exactOptional(),
        asset_tag__niew: z.string().exactOptional(),
        asset_tag__isw: z.string().exactOptional(),
        asset_tag__nisw: z.string().exactOptional(),
        asset_tag__ie: z.string().exactOptional(),
        asset_tag__nie: z.string().exactOptional(),
        face__n: z.string().exactOptional(),
        position__n: z.string().exactOptional(),
        position__lte: z.string().exactOptional(),
        position__lt: z.string().exactOptional(),
        position__gte: z.string().exactOptional(),
        position__gt: z.string().exactOptional(),
        vc_position__n: z.string().exactOptional(),
        vc_position__lte: z.string().exactOptional(),
        vc_position__lt: z.string().exactOptional(),
        vc_position__gte: z.string().exactOptional(),
        vc_position__gt: z.string().exactOptional(),
        vc_priority__n: z.string().exactOptional(),
        vc_priority__lte: z.string().exactOptional(),
        vc_priority__lt: z.string().exactOptional(),
        vc_priority__gte: z.string().exactOptional(),
        vc_priority__gt: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
        device_type_id__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        platform_id__n: z.string().exactOptional(),
        platform__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        rack_group_id__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        cluster_id__n: z.string().exactOptional(),
        model__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        mac_address__n: z.string().exactOptional(),
        mac_address__ic: z.string().exactOptional(),
        mac_address__nic: z.string().exactOptional(),
        mac_address__iew: z.string().exactOptional(),
        mac_address__niew: z.string().exactOptional(),
        mac_address__isw: z.string().exactOptional(),
        mac_address__nisw: z.string().exactOptional(),
        mac_address__ie: z.string().exactOptional(),
        mac_address__nie: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(DeviceWithConfigContextSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimDevices: t.procedure
    .input(WritableDeviceWithConfigContextSchema)
    .output(DeviceWithConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDevicesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(DeviceWithConfigContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimDevicesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        asset_tag: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'A unique tag used to identify this device' })
          .exactOptional(),
        cluster: z.int().nullable().exactOptional(),
        comments: z.string().exactOptional(),
        config_context: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        device_role: z.int(),
        device_type: z.int(),
        display_name: z.string().meta({ readOnly: true }).exactOptional(),
        face: z.enum(['front', 'rear']).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        local_context_data: z.string().nullable().exactOptional(),
        name: z.string().max(64).nullable().exactOptional(),
        parent_device: NestedDeviceSchema.exactOptional(),
        platform: z.int().nullable().exactOptional(),
        position: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'The lowest-numbered unit occupied by the device' })
          .exactOptional(),
        primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
        primary_ip4: z.int().nullable().exactOptional(),
        primary_ip6: z.int().nullable().exactOptional(),
        rack: z.int().nullable().exactOptional(),
        serial: z.string().max(50).exactOptional(),
        site: z.int(),
        status: z
          .enum([
            'offline',
            'active',
            'planned',
            'staged',
            'failed',
            'inventory',
            'decommissioning',
          ])
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        vc_position: z.int().min(0).max(255).nullable().exactOptional(),
        vc_priority: z.int().min(0).max(255).nullable().exactOptional(),
        virtual_chassis: z.int().nullable().exactOptional(),
      }),
    )
    .output(DeviceWithConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDevicesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimDevicesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        asset_tag: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'A unique tag used to identify this device' })
          .exactOptional(),
        cluster: z.int().nullable().exactOptional(),
        comments: z.string().exactOptional(),
        config_context: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        device_role: z.int(),
        device_type: z.int(),
        display_name: z.string().meta({ readOnly: true }).exactOptional(),
        face: z.enum(['front', 'rear']).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        local_context_data: z.string().nullable().exactOptional(),
        name: z.string().max(64).nullable().exactOptional(),
        parent_device: NestedDeviceSchema.exactOptional(),
        platform: z.int().nullable().exactOptional(),
        position: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'The lowest-numbered unit occupied by the device' })
          .exactOptional(),
        primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
        primary_ip4: z.int().nullable().exactOptional(),
        primary_ip6: z.int().nullable().exactOptional(),
        rack: z.int().nullable().exactOptional(),
        serial: z.string().max(50).exactOptional(),
        site: z.int(),
        status: z
          .enum([
            'offline',
            'active',
            'planned',
            'staged',
            'failed',
            'inventory',
            'decommissioning',
          ])
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        vc_position: z.int().min(0).max(255).nullable().exactOptional(),
        vc_priority: z.int().min(0).max(255).nullable().exactOptional(),
        virtual_chassis: z.int().nullable().exactOptional(),
      }),
    )
    .output(DeviceWithConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDevicesIdGraphs: t.procedure
    .input(z.object({ id: z.int() }))
    .output(DeviceWithConfigContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDevicesIdNapalm: t.procedure
    .input(z.object({ id: z.int(), method: z.string() }))
    .output(DeviceNAPALMSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimFrontPortTemplates: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(FrontPortTemplateSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimFrontPortTemplates: t.procedure
    .input(WritableFrontPortTemplateSchema)
    .output(FrontPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimFrontPortTemplatesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(FrontPortTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimFrontPortTemplatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        device_type: z.int(),
        name: z.string().min(1).max(64),
        rear_port: z.int(),
        rear_port_position: z.int().min(1).max(64).default(1).exactOptional(),
        type: z.enum([
          '8p8c',
          '110-punch',
          'bnc',
          'mrj21',
          'fc',
          'lc',
          'lc-apc',
          'lsh',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-apc',
          'st',
        ]),
      }),
    )
    .output(FrontPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimFrontPortTemplatesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimFrontPortTemplatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        device_type: z.int(),
        name: z.string().min(1).max(64),
        rear_port: z.int(),
        rear_port_position: z.int().min(1).max(64).default(1).exactOptional(),
        type: z.enum([
          '8p8c',
          '110-punch',
          'bnc',
          'mrj21',
          'fc',
          'lc',
          'lc-apc',
          'lsh',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-apc',
          'st',
        ]),
      }),
    )
    .output(FrontPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimFrontPorts: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(FrontPortSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimFrontPorts: t.procedure
    .input(WritableFrontPortSchema)
    .output(FrontPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimFrontPortsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(FrontPortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimFrontPortsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        cable: NestedCableSchema.exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        name: z.string().min(1).max(64),
        rear_port: z.int(),
        rear_port_position: z.int().min(1).max(64).default(1).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z.enum([
          '8p8c',
          '110-punch',
          'bnc',
          'mrj21',
          'fc',
          'lc',
          'lc-apc',
          'lsh',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-apc',
          'st',
        ]),
      }),
    )
    .output(FrontPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimFrontPortsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimFrontPortsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        cable: NestedCableSchema.exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        name: z.string().min(1).max(64),
        rear_port: z.int(),
        rear_port_position: z.int().min(1).max(64).default(1).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z.enum([
          '8p8c',
          '110-punch',
          'bnc',
          'mrj21',
          'fc',
          'lc',
          'lc-apc',
          'lsh',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-apc',
          'st',
        ]),
      }),
    )
    .output(FrontPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimFrontPortsIdTrace: t.procedure
    .input(z.object({ id: z.int() }))
    .output(FrontPortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInterfaceConnections: t.procedure
    .input(
      z.object({
        connection_status: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        connection_status__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(InterfaceConnectionSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInterfaceTemplates: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        mgmt_only: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(InterfaceTemplateSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimInterfaceTemplates: t.procedure
    .input(WritableInterfaceTemplateSchema)
    .output(InterfaceTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInterfaceTemplatesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(InterfaceTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInterfaceTemplatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        device_type: z.int(),
        mgmt_only: z.boolean().exactOptional(),
        name: z.string().min(1).max(64),
        type: z.enum([
          'virtual',
          'lag',
          '100base-tx',
          '1000base-t',
          '2.5gbase-t',
          '5gbase-t',
          '10gbase-t',
          '10gbase-cx4',
          '1000base-x-gbic',
          '1000base-x-sfp',
          '10gbase-x-sfpp',
          '10gbase-x-xfp',
          '10gbase-x-xenpak',
          '10gbase-x-x2',
          '25gbase-x-sfp28',
          '40gbase-x-qsfpp',
          '50gbase-x-sfp28',
          '100gbase-x-cfp',
          '100gbase-x-cfp2',
          '200gbase-x-cfp2',
          '100gbase-x-cfp4',
          '100gbase-x-cpak',
          '100gbase-x-qsfp28',
          '200gbase-x-qsfp56',
          '400gbase-x-qsfpdd',
          '400gbase-x-osfp',
          'ieee802.11a',
          'ieee802.11g',
          'ieee802.11n',
          'ieee802.11ac',
          'ieee802.11ad',
          'ieee802.11ax',
          'gsm',
          'cdma',
          'lte',
          'sonet-oc3',
          'sonet-oc12',
          'sonet-oc48',
          'sonet-oc192',
          'sonet-oc768',
          'sonet-oc1920',
          'sonet-oc3840',
          '1gfc-sfp',
          '2gfc-sfp',
          '4gfc-sfp',
          '8gfc-sfpp',
          '16gfc-sfpp',
          '32gfc-sfp28',
          '128gfc-sfp28',
          'infiniband-sdr',
          'infiniband-ddr',
          'infiniband-qdr',
          'infiniband-fdr10',
          'infiniband-fdr',
          'infiniband-edr',
          'infiniband-hdr',
          'infiniband-ndr',
          'infiniband-xdr',
          't1',
          'e1',
          't3',
          'e3',
          'cisco-stackwise',
          'cisco-stackwise-plus',
          'cisco-flexstack',
          'cisco-flexstack-plus',
          'juniper-vcp',
          'extreme-summitstack',
          'extreme-summitstack-128',
          'extreme-summitstack-256',
          'extreme-summitstack-512',
          'other',
        ]),
      }),
    )
    .output(InterfaceTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInterfaceTemplatesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimInterfaceTemplatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        device_type: z.int(),
        mgmt_only: z.boolean().exactOptional(),
        name: z.string().min(1).max(64),
        type: z.enum([
          'virtual',
          'lag',
          '100base-tx',
          '1000base-t',
          '2.5gbase-t',
          '5gbase-t',
          '10gbase-t',
          '10gbase-cx4',
          '1000base-x-gbic',
          '1000base-x-sfp',
          '10gbase-x-sfpp',
          '10gbase-x-xfp',
          '10gbase-x-xenpak',
          '10gbase-x-x2',
          '25gbase-x-sfp28',
          '40gbase-x-qsfpp',
          '50gbase-x-sfp28',
          '100gbase-x-cfp',
          '100gbase-x-cfp2',
          '200gbase-x-cfp2',
          '100gbase-x-cfp4',
          '100gbase-x-cpak',
          '100gbase-x-qsfp28',
          '200gbase-x-qsfp56',
          '400gbase-x-qsfpdd',
          '400gbase-x-osfp',
          'ieee802.11a',
          'ieee802.11g',
          'ieee802.11n',
          'ieee802.11ac',
          'ieee802.11ad',
          'ieee802.11ax',
          'gsm',
          'cdma',
          'lte',
          'sonet-oc3',
          'sonet-oc12',
          'sonet-oc48',
          'sonet-oc192',
          'sonet-oc768',
          'sonet-oc1920',
          'sonet-oc3840',
          '1gfc-sfp',
          '2gfc-sfp',
          '4gfc-sfp',
          '8gfc-sfpp',
          '16gfc-sfpp',
          '32gfc-sfp28',
          '128gfc-sfp28',
          'infiniband-sdr',
          'infiniband-ddr',
          'infiniband-qdr',
          'infiniband-fdr10',
          'infiniband-fdr',
          'infiniband-edr',
          'infiniband-hdr',
          'infiniband-ndr',
          'infiniband-xdr',
          't1',
          'e1',
          't3',
          'e3',
          'cisco-stackwise',
          'cisco-stackwise-plus',
          'cisco-flexstack',
          'cisco-flexstack-plus',
          'juniper-vcp',
          'extreme-summitstack',
          'extreme-summitstack-128',
          'extreme-summitstack-256',
          'extreme-summitstack-512',
          'other',
        ]),
      }),
    )
    .output(InterfaceTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInterfaces: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        connection_status: z.string().exactOptional(),
        type: z.string().exactOptional(),
        enabled: z.string().exactOptional(),
        mtu: z.string().exactOptional(),
        mgmt_only: z.string().exactOptional(),
        mode: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        kind: z.string().exactOptional(),
        lag_id: z.string().exactOptional(),
        mac_address: z.string().exactOptional(),
        vlan_id: z.string().exactOptional(),
        vlan: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        connection_status__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        mtu__n: z.string().exactOptional(),
        mtu__lte: z.string().exactOptional(),
        mtu__lt: z.string().exactOptional(),
        mtu__gte: z.string().exactOptional(),
        mtu__gt: z.string().exactOptional(),
        mode__n: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        lag_id__n: z.string().exactOptional(),
        mac_address__n: z.string().exactOptional(),
        mac_address__ic: z.string().exactOptional(),
        mac_address__nic: z.string().exactOptional(),
        mac_address__iew: z.string().exactOptional(),
        mac_address__niew: z.string().exactOptional(),
        mac_address__isw: z.string().exactOptional(),
        mac_address__nisw: z.string().exactOptional(),
        mac_address__ie: z.string().exactOptional(),
        mac_address__nie: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(DeviceInterfaceSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimInterfaces: t.procedure
    .input(WritableDeviceInterfaceSchema)
    .output(DeviceInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInterfacesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(DeviceInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInterfacesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        cable: NestedCableSchema.exactOptional(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        count_ipaddresses: z.int().meta({ readOnly: true }).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        enabled: z.boolean().exactOptional(),
        lag: z.int().nullable().exactOptional(),
        mac_address: z.string().nullable().exactOptional(),
        mgmt_only: z
          .boolean()
          .meta({ description: 'This interface is used only for out-of-band management' })
          .exactOptional(),
        mode: z.enum(['access', 'tagged', 'tagged-all']).exactOptional(),
        mtu: z.int().min(1).max(65536).nullable().exactOptional(),
        name: z.string().min(1).max(64),
        tagged_vlans: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z.enum([
          'virtual',
          'lag',
          '100base-tx',
          '1000base-t',
          '2.5gbase-t',
          '5gbase-t',
          '10gbase-t',
          '10gbase-cx4',
          '1000base-x-gbic',
          '1000base-x-sfp',
          '10gbase-x-sfpp',
          '10gbase-x-xfp',
          '10gbase-x-xenpak',
          '10gbase-x-x2',
          '25gbase-x-sfp28',
          '40gbase-x-qsfpp',
          '50gbase-x-sfp28',
          '100gbase-x-cfp',
          '100gbase-x-cfp2',
          '200gbase-x-cfp2',
          '100gbase-x-cfp4',
          '100gbase-x-cpak',
          '100gbase-x-qsfp28',
          '200gbase-x-qsfp56',
          '400gbase-x-qsfpdd',
          '400gbase-x-osfp',
          'ieee802.11a',
          'ieee802.11g',
          'ieee802.11n',
          'ieee802.11ac',
          'ieee802.11ad',
          'ieee802.11ax',
          'gsm',
          'cdma',
          'lte',
          'sonet-oc3',
          'sonet-oc12',
          'sonet-oc48',
          'sonet-oc192',
          'sonet-oc768',
          'sonet-oc1920',
          'sonet-oc3840',
          '1gfc-sfp',
          '2gfc-sfp',
          '4gfc-sfp',
          '8gfc-sfpp',
          '16gfc-sfpp',
          '32gfc-sfp28',
          '128gfc-sfp28',
          'infiniband-sdr',
          'infiniband-ddr',
          'infiniband-qdr',
          'infiniband-fdr10',
          'infiniband-fdr',
          'infiniband-edr',
          'infiniband-hdr',
          'infiniband-ndr',
          'infiniband-xdr',
          't1',
          'e1',
          't3',
          'e3',
          'cisco-stackwise',
          'cisco-stackwise-plus',
          'cisco-flexstack',
          'cisco-flexstack-plus',
          'juniper-vcp',
          'extreme-summitstack',
          'extreme-summitstack-128',
          'extreme-summitstack-256',
          'extreme-summitstack-512',
          'other',
        ]),
        untagged_vlan: z.int().nullable().exactOptional(),
      }),
    )
    .output(DeviceInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInterfacesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimInterfacesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        cable: NestedCableSchema.exactOptional(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        count_ipaddresses: z.int().meta({ readOnly: true }).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        enabled: z.boolean().exactOptional(),
        lag: z.int().nullable().exactOptional(),
        mac_address: z.string().nullable().exactOptional(),
        mgmt_only: z
          .boolean()
          .meta({ description: 'This interface is used only for out-of-band management' })
          .exactOptional(),
        mode: z.enum(['access', 'tagged', 'tagged-all']).exactOptional(),
        mtu: z.int().min(1).max(65536).nullable().exactOptional(),
        name: z.string().min(1).max(64),
        tagged_vlans: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z.enum([
          'virtual',
          'lag',
          '100base-tx',
          '1000base-t',
          '2.5gbase-t',
          '5gbase-t',
          '10gbase-t',
          '10gbase-cx4',
          '1000base-x-gbic',
          '1000base-x-sfp',
          '10gbase-x-sfpp',
          '10gbase-x-xfp',
          '10gbase-x-xenpak',
          '10gbase-x-x2',
          '25gbase-x-sfp28',
          '40gbase-x-qsfpp',
          '50gbase-x-sfp28',
          '100gbase-x-cfp',
          '100gbase-x-cfp2',
          '200gbase-x-cfp2',
          '100gbase-x-cfp4',
          '100gbase-x-cpak',
          '100gbase-x-qsfp28',
          '200gbase-x-qsfp56',
          '400gbase-x-qsfpdd',
          '400gbase-x-osfp',
          'ieee802.11a',
          'ieee802.11g',
          'ieee802.11n',
          'ieee802.11ac',
          'ieee802.11ad',
          'ieee802.11ax',
          'gsm',
          'cdma',
          'lte',
          'sonet-oc3',
          'sonet-oc12',
          'sonet-oc48',
          'sonet-oc192',
          'sonet-oc768',
          'sonet-oc1920',
          'sonet-oc3840',
          '1gfc-sfp',
          '2gfc-sfp',
          '4gfc-sfp',
          '8gfc-sfpp',
          '16gfc-sfpp',
          '32gfc-sfp28',
          '128gfc-sfp28',
          'infiniband-sdr',
          'infiniband-ddr',
          'infiniband-qdr',
          'infiniband-fdr10',
          'infiniband-fdr',
          'infiniband-edr',
          'infiniband-hdr',
          'infiniband-ndr',
          'infiniband-xdr',
          't1',
          'e1',
          't3',
          'e3',
          'cisco-stackwise',
          'cisco-stackwise-plus',
          'cisco-flexstack',
          'cisco-flexstack-plus',
          'juniper-vcp',
          'extreme-summitstack',
          'extreme-summitstack-128',
          'extreme-summitstack-256',
          'extreme-summitstack-512',
          'other',
        ]),
        untagged_vlan: z.int().nullable().exactOptional(),
      }),
    )
    .output(DeviceInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInterfacesIdGraphs: t.procedure
    .input(z.object({ id: z.int() }))
    .output(DeviceInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInterfacesIdTrace: t.procedure
    .input(z.object({ id: z.int() }))
    .output(DeviceInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInventoryItems: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        part_id: z.string().exactOptional(),
        asset_tag: z.string().exactOptional(),
        discovered: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        part_id__n: z.string().exactOptional(),
        part_id__ic: z.string().exactOptional(),
        part_id__nic: z.string().exactOptional(),
        part_id__iew: z.string().exactOptional(),
        part_id__niew: z.string().exactOptional(),
        part_id__isw: z.string().exactOptional(),
        part_id__nisw: z.string().exactOptional(),
        part_id__ie: z.string().exactOptional(),
        part_id__nie: z.string().exactOptional(),
        asset_tag__n: z.string().exactOptional(),
        asset_tag__ic: z.string().exactOptional(),
        asset_tag__nic: z.string().exactOptional(),
        asset_tag__iew: z.string().exactOptional(),
        asset_tag__niew: z.string().exactOptional(),
        asset_tag__isw: z.string().exactOptional(),
        asset_tag__nisw: z.string().exactOptional(),
        asset_tag__ie: z.string().exactOptional(),
        asset_tag__nie: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(InventoryItemSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimInventoryItems: t.procedure
    .input(WritableInventoryItemSchema)
    .output(InventoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInventoryItemsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(InventoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInventoryItemsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        asset_tag: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'A unique tag used to identify this item' })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        discovered: z
          .boolean()
          .meta({ description: 'This item was automatically discovered' })
          .exactOptional(),
        manufacturer: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(50),
        parent: z.int().nullable().exactOptional(),
        part_id: z
          .string()
          .max(50)
          .meta({ description: 'Manufacturer-assigned part identifier' })
          .exactOptional(),
        serial: z.string().max(50).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
      }),
    )
    .output(InventoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInventoryItemsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimInventoryItemsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        asset_tag: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'A unique tag used to identify this item' })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        discovered: z
          .boolean()
          .meta({ description: 'This item was automatically discovered' })
          .exactOptional(),
        manufacturer: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(50),
        parent: z.int().nullable().exactOptional(),
        part_id: z
          .string()
          .max(50)
          .meta({ description: 'Manufacturer-assigned part identifier' })
          .exactOptional(),
        serial: z.string().max(50).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
      }),
    )
    .output(InventoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimManufacturers: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(ManufacturerSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimManufacturers: t.procedure
    .input(ManufacturerSchema)
    .output(ManufacturerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimManufacturersId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ManufacturerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimManufacturersId: t.procedure
    .input(
      z.object({
        id: z.int(),
        description: z.string().max(200).exactOptional(),
        devicetype_count: z.int().meta({ readOnly: true }).exactOptional(),
        inventoryitem_count: z.int().meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(50),
        platform_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
      }),
    )
    .output(ManufacturerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimManufacturersId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimManufacturersId: t.procedure
    .input(
      z.object({
        id: z.int(),
        description: z.string().max(200).exactOptional(),
        devicetype_count: z.int().meta({ readOnly: true }).exactOptional(),
        inventoryitem_count: z.int().meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(50),
        platform_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
      }),
    )
    .output(ManufacturerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPlatforms: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        napalm_driver: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        napalm_driver__n: z.string().exactOptional(),
        napalm_driver__ic: z.string().exactOptional(),
        napalm_driver__nic: z.string().exactOptional(),
        napalm_driver__iew: z.string().exactOptional(),
        napalm_driver__niew: z.string().exactOptional(),
        napalm_driver__isw: z.string().exactOptional(),
        napalm_driver__nisw: z.string().exactOptional(),
        napalm_driver__ie: z.string().exactOptional(),
        napalm_driver__nie: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(PlatformSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPlatforms: t.procedure
    .input(WritablePlatformSchema)
    .output(PlatformSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPlatformsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PlatformSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPlatformsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        manufacturer: z
          .int()
          .nullable()
          .meta({
            description: 'Optionally limit this platform to devices of a certain manufacturer',
          })
          .exactOptional(),
        name: z.string().min(1).max(100),
        napalm_args: z
          .string()
          .nullable()
          .meta({
            description:
              'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
          })
          .exactOptional(),
        napalm_driver: z
          .string()
          .max(50)
          .meta({
            description: 'The name of the NAPALM driver to use when interacting with devices',
          })
          .exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(PlatformSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPlatformsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPlatformsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        manufacturer: z
          .int()
          .nullable()
          .meta({
            description: 'Optionally limit this platform to devices of a certain manufacturer',
          })
          .exactOptional(),
        name: z.string().min(1).max(100),
        napalm_args: z
          .string()
          .nullable()
          .meta({
            description:
              'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
          })
          .exactOptional(),
        napalm_driver: z
          .string()
          .max(50)
          .meta({
            description: 'The name of the NAPALM driver to use when interacting with devices',
          })
          .exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(PlatformSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerConnections: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        connection_status: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        connection_status__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(PowerPortSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerFeeds: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        status: z.string().exactOptional(),
        type: z.string().exactOptional(),
        supply: z.string().exactOptional(),
        phase: z.string().exactOptional(),
        voltage: z.string().exactOptional(),
        amperage: z.string().exactOptional(),
        max_utilization: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        power_panel_id: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        supply__n: z.string().exactOptional(),
        phase__n: z.string().exactOptional(),
        voltage__n: z.string().exactOptional(),
        voltage__lte: z.string().exactOptional(),
        voltage__lt: z.string().exactOptional(),
        voltage__gte: z.string().exactOptional(),
        voltage__gt: z.string().exactOptional(),
        amperage__n: z.string().exactOptional(),
        amperage__lte: z.string().exactOptional(),
        amperage__lt: z.string().exactOptional(),
        amperage__gte: z.string().exactOptional(),
        amperage__gt: z.string().exactOptional(),
        max_utilization__n: z.string().exactOptional(),
        max_utilization__lte: z.string().exactOptional(),
        max_utilization__lt: z.string().exactOptional(),
        max_utilization__gte: z.string().exactOptional(),
        max_utilization__gt: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        power_panel_id__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(PowerFeedSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPowerFeeds: t.procedure
    .input(WritablePowerFeedSchema)
    .output(PowerFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerFeedsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PowerFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerFeedsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        amperage: z.int().min(1).max(32767).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        max_utilization: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Maximum permissible draw (percentage)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        phase: z.enum(['single-phase', 'three-phase']).exactOptional(),
        power_panel: z.int(),
        rack: z.int().nullable().exactOptional(),
        status: z.enum(['offline', 'active', 'planned', 'failed']).exactOptional(),
        supply: z.enum(['ac', 'dc']).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z.enum(['primary', 'redundant']).exactOptional(),
        voltage: z.int().min(-32768).max(32767).exactOptional(),
      }),
    )
    .output(PowerFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerFeedsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPowerFeedsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        amperage: z.int().min(1).max(32767).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        max_utilization: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Maximum permissible draw (percentage)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        phase: z.enum(['single-phase', 'three-phase']).exactOptional(),
        power_panel: z.int(),
        rack: z.int().nullable().exactOptional(),
        status: z.enum(['offline', 'active', 'planned', 'failed']).exactOptional(),
        supply: z.enum(['ac', 'dc']).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z.enum(['primary', 'redundant']).exactOptional(),
        voltage: z.int().min(-32768).max(32767).exactOptional(),
      }),
    )
    .output(PowerFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerOutletTemplates: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        feed_leg: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        feed_leg__n: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(PowerOutletTemplateSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPowerOutletTemplates: t.procedure
    .input(WritablePowerOutletTemplateSchema)
    .output(PowerOutletTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerOutletTemplatesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PowerOutletTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerOutletTemplatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        device_type: z.int(),
        feed_leg: z
          .enum(['A', 'B', 'C'])
          .meta({ description: 'Phase (for three-phase feeds)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        power_port: z.int().nullable().exactOptional(),
        type: z
          .enum([
            'iec-60320-c5',
            'iec-60320-c7',
            'iec-60320-c13',
            'iec-60320-c15',
            'iec-60320-c19',
            'iec-60309-p-n-e-4h',
            'iec-60309-p-n-e-6h',
            'iec-60309-p-n-e-9h',
            'iec-60309-2p-e-4h',
            'iec-60309-2p-e-6h',
            'iec-60309-2p-e-9h',
            'iec-60309-3p-e-4h',
            'iec-60309-3p-e-6h',
            'iec-60309-3p-e-9h',
            'iec-60309-3p-n-e-4h',
            'iec-60309-3p-n-e-6h',
            'iec-60309-3p-n-e-9h',
            'nema-1-15r',
            'nema-5-15r',
            'nema-5-20r',
            'nema-5-30r',
            'nema-5-50r',
            'nema-6-15r',
            'nema-6-20r',
            'nema-6-30r',
            'nema-6-50r',
            'nema-10-30r',
            'nema-10-50r',
            'nema-14-20r',
            'nema-14-30r',
            'nema-14-50r',
            'nema-14-60r',
            'nema-l1-15r',
            'nema-l5-15r',
            'nema-l5-20r',
            'nema-l5-30r',
            'nema-l5-50r',
            'nema-l6-15r',
            'nema-l6-20r',
            'nema-l6-30r',
            'nema-l6-50r',
            'nema-l10-30r',
            'nema-l14-20r',
            'nema-l14-30r',
            'nema-l14-50r',
            'nema-l14-60r',
            'nema-l21-20r',
            'nema-l21-30r',
            'CS6360C',
            'CS6364C',
            'CS8164C',
            'CS8264C',
            'CS8364C',
            'CS8464C',
            'ita-e',
            'ita-f',
            'ita-g',
            'ita-h',
            'ita-i',
            'ita-j',
            'ita-k',
            'ita-l',
            'ita-m',
            'ita-n',
            'ita-o',
            'hdot-cx',
          ])
          .exactOptional(),
      }),
    )
    .output(PowerOutletTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerOutletTemplatesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPowerOutletTemplatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        device_type: z.int(),
        feed_leg: z
          .enum(['A', 'B', 'C'])
          .meta({ description: 'Phase (for three-phase feeds)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        power_port: z.int().nullable().exactOptional(),
        type: z
          .enum([
            'iec-60320-c5',
            'iec-60320-c7',
            'iec-60320-c13',
            'iec-60320-c15',
            'iec-60320-c19',
            'iec-60309-p-n-e-4h',
            'iec-60309-p-n-e-6h',
            'iec-60309-p-n-e-9h',
            'iec-60309-2p-e-4h',
            'iec-60309-2p-e-6h',
            'iec-60309-2p-e-9h',
            'iec-60309-3p-e-4h',
            'iec-60309-3p-e-6h',
            'iec-60309-3p-e-9h',
            'iec-60309-3p-n-e-4h',
            'iec-60309-3p-n-e-6h',
            'iec-60309-3p-n-e-9h',
            'nema-1-15r',
            'nema-5-15r',
            'nema-5-20r',
            'nema-5-30r',
            'nema-5-50r',
            'nema-6-15r',
            'nema-6-20r',
            'nema-6-30r',
            'nema-6-50r',
            'nema-10-30r',
            'nema-10-50r',
            'nema-14-20r',
            'nema-14-30r',
            'nema-14-50r',
            'nema-14-60r',
            'nema-l1-15r',
            'nema-l5-15r',
            'nema-l5-20r',
            'nema-l5-30r',
            'nema-l5-50r',
            'nema-l6-15r',
            'nema-l6-20r',
            'nema-l6-30r',
            'nema-l6-50r',
            'nema-l10-30r',
            'nema-l14-20r',
            'nema-l14-30r',
            'nema-l14-50r',
            'nema-l14-60r',
            'nema-l21-20r',
            'nema-l21-30r',
            'CS6360C',
            'CS6364C',
            'CS8164C',
            'CS8264C',
            'CS8364C',
            'CS8464C',
            'ita-e',
            'ita-f',
            'ita-g',
            'ita-h',
            'ita-i',
            'ita-j',
            'ita-k',
            'ita-l',
            'ita-m',
            'ita-n',
            'ita-o',
            'hdot-cx',
          ])
          .exactOptional(),
      }),
    )
    .output(PowerOutletTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerOutlets: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        feed_leg: z.string().exactOptional(),
        description: z.string().exactOptional(),
        connection_status: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        type: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        feed_leg__n: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        connection_status__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(PowerOutletSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPowerOutlets: t.procedure
    .input(WritablePowerOutletSchema)
    .output(PowerOutletSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerOutletsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PowerOutletSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerOutletsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        cable: NestedCableSchema.exactOptional(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        feed_leg: z
          .enum(['A', 'B', 'C'])
          .meta({ description: 'Phase (for three-phase feeds)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        power_port: z.int().nullable().exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z
          .enum([
            'iec-60320-c5',
            'iec-60320-c7',
            'iec-60320-c13',
            'iec-60320-c15',
            'iec-60320-c19',
            'iec-60309-p-n-e-4h',
            'iec-60309-p-n-e-6h',
            'iec-60309-p-n-e-9h',
            'iec-60309-2p-e-4h',
            'iec-60309-2p-e-6h',
            'iec-60309-2p-e-9h',
            'iec-60309-3p-e-4h',
            'iec-60309-3p-e-6h',
            'iec-60309-3p-e-9h',
            'iec-60309-3p-n-e-4h',
            'iec-60309-3p-n-e-6h',
            'iec-60309-3p-n-e-9h',
            'nema-1-15r',
            'nema-5-15r',
            'nema-5-20r',
            'nema-5-30r',
            'nema-5-50r',
            'nema-6-15r',
            'nema-6-20r',
            'nema-6-30r',
            'nema-6-50r',
            'nema-10-30r',
            'nema-10-50r',
            'nema-14-20r',
            'nema-14-30r',
            'nema-14-50r',
            'nema-14-60r',
            'nema-l1-15r',
            'nema-l5-15r',
            'nema-l5-20r',
            'nema-l5-30r',
            'nema-l5-50r',
            'nema-l6-15r',
            'nema-l6-20r',
            'nema-l6-30r',
            'nema-l6-50r',
            'nema-l10-30r',
            'nema-l14-20r',
            'nema-l14-30r',
            'nema-l14-50r',
            'nema-l14-60r',
            'nema-l21-20r',
            'nema-l21-30r',
            'CS6360C',
            'CS6364C',
            'CS8164C',
            'CS8264C',
            'CS8364C',
            'CS8464C',
            'ita-e',
            'ita-f',
            'ita-g',
            'ita-h',
            'ita-i',
            'ita-j',
            'ita-k',
            'ita-l',
            'ita-m',
            'ita-n',
            'ita-o',
            'hdot-cx',
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
      }),
    )
    .output(PowerOutletSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerOutletsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPowerOutletsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        cable: NestedCableSchema.exactOptional(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        feed_leg: z
          .enum(['A', 'B', 'C'])
          .meta({ description: 'Phase (for three-phase feeds)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        power_port: z.int().nullable().exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z
          .enum([
            'iec-60320-c5',
            'iec-60320-c7',
            'iec-60320-c13',
            'iec-60320-c15',
            'iec-60320-c19',
            'iec-60309-p-n-e-4h',
            'iec-60309-p-n-e-6h',
            'iec-60309-p-n-e-9h',
            'iec-60309-2p-e-4h',
            'iec-60309-2p-e-6h',
            'iec-60309-2p-e-9h',
            'iec-60309-3p-e-4h',
            'iec-60309-3p-e-6h',
            'iec-60309-3p-e-9h',
            'iec-60309-3p-n-e-4h',
            'iec-60309-3p-n-e-6h',
            'iec-60309-3p-n-e-9h',
            'nema-1-15r',
            'nema-5-15r',
            'nema-5-20r',
            'nema-5-30r',
            'nema-5-50r',
            'nema-6-15r',
            'nema-6-20r',
            'nema-6-30r',
            'nema-6-50r',
            'nema-10-30r',
            'nema-10-50r',
            'nema-14-20r',
            'nema-14-30r',
            'nema-14-50r',
            'nema-14-60r',
            'nema-l1-15r',
            'nema-l5-15r',
            'nema-l5-20r',
            'nema-l5-30r',
            'nema-l5-50r',
            'nema-l6-15r',
            'nema-l6-20r',
            'nema-l6-30r',
            'nema-l6-50r',
            'nema-l10-30r',
            'nema-l14-20r',
            'nema-l14-30r',
            'nema-l14-50r',
            'nema-l14-60r',
            'nema-l21-20r',
            'nema-l21-30r',
            'CS6360C',
            'CS6364C',
            'CS8164C',
            'CS8264C',
            'CS8364C',
            'CS8464C',
            'ita-e',
            'ita-f',
            'ita-g',
            'ita-h',
            'ita-i',
            'ita-j',
            'ita-k',
            'ita-l',
            'ita-m',
            'ita-n',
            'ita-o',
            'hdot-cx',
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
      }),
    )
    .output(PowerOutletSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerOutletsIdTrace: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PowerOutletSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerPanels: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        rack_group_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        rack_group_id__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(PowerPanelSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPowerPanels: t.procedure
    .input(WritablePowerPanelSchema)
    .output(PowerPanelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerPanelsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PowerPanelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerPanelsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1).max(50),
        powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
        rack_group: z.int().nullable().exactOptional(),
        site: z.int(),
      }),
    )
    .output(PowerPanelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerPanelsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPowerPanelsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1).max(50),
        powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
        rack_group: z.int().nullable().exactOptional(),
        site: z.int(),
      }),
    )
    .output(PowerPanelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerPortTemplates: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        maximum_draw: z.string().exactOptional(),
        allocated_draw: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        maximum_draw__n: z.string().exactOptional(),
        maximum_draw__lte: z.string().exactOptional(),
        maximum_draw__lt: z.string().exactOptional(),
        maximum_draw__gte: z.string().exactOptional(),
        maximum_draw__gt: z.string().exactOptional(),
        allocated_draw__n: z.string().exactOptional(),
        allocated_draw__lte: z.string().exactOptional(),
        allocated_draw__lt: z.string().exactOptional(),
        allocated_draw__gte: z.string().exactOptional(),
        allocated_draw__gt: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(PowerPortTemplateSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPowerPortTemplates: t.procedure
    .input(WritablePowerPortTemplateSchema)
    .output(PowerPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerPortTemplatesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PowerPortTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerPortTemplatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        allocated_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Allocated power draw (watts)' })
          .exactOptional(),
        device_type: z.int(),
        maximum_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Maximum power draw (watts)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        type: z
          .enum([
            'iec-60320-c6',
            'iec-60320-c8',
            'iec-60320-c14',
            'iec-60320-c16',
            'iec-60320-c20',
            'iec-60309-p-n-e-4h',
            'iec-60309-p-n-e-6h',
            'iec-60309-p-n-e-9h',
            'iec-60309-2p-e-4h',
            'iec-60309-2p-e-6h',
            'iec-60309-2p-e-9h',
            'iec-60309-3p-e-4h',
            'iec-60309-3p-e-6h',
            'iec-60309-3p-e-9h',
            'iec-60309-3p-n-e-4h',
            'iec-60309-3p-n-e-6h',
            'iec-60309-3p-n-e-9h',
            'nema-1-15p',
            'nema-5-15p',
            'nema-5-20p',
            'nema-5-30p',
            'nema-5-50p',
            'nema-6-15p',
            'nema-6-20p',
            'nema-6-30p',
            'nema-6-50p',
            'nema-10-30p',
            'nema-10-50p',
            'nema-14-20p',
            'nema-14-30p',
            'nema-14-50p',
            'nema-14-60p',
            'nema-l1-15p',
            'nema-l5-15p',
            'nema-l5-20p',
            'nema-l5-30p',
            'nema-l5-50p',
            'nema-l6-15p',
            'nema-l6-20p',
            'nema-l6-30p',
            'nema-l6-50p',
            'nema-l10-30p',
            'nema-l14-20p',
            'nema-l14-30p',
            'nema-l14-50p',
            'nema-l14-60p',
            'nema-l21-20p',
            'nema-l21-30p',
            'cs6361c',
            'cs6365c',
            'cs8165c',
            'cs8265c',
            'cs8365c',
            'cs8465c',
            'ita-e',
            'ita-f',
            'ita-ef',
            'ita-g',
            'ita-h',
            'ita-i',
            'ita-j',
            'ita-k',
            'ita-l',
            'ita-m',
            'ita-n',
            'ita-o',
          ])
          .exactOptional(),
      }),
    )
    .output(PowerPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerPortTemplatesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPowerPortTemplatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        allocated_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Allocated power draw (watts)' })
          .exactOptional(),
        device_type: z.int(),
        maximum_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Maximum power draw (watts)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        type: z
          .enum([
            'iec-60320-c6',
            'iec-60320-c8',
            'iec-60320-c14',
            'iec-60320-c16',
            'iec-60320-c20',
            'iec-60309-p-n-e-4h',
            'iec-60309-p-n-e-6h',
            'iec-60309-p-n-e-9h',
            'iec-60309-2p-e-4h',
            'iec-60309-2p-e-6h',
            'iec-60309-2p-e-9h',
            'iec-60309-3p-e-4h',
            'iec-60309-3p-e-6h',
            'iec-60309-3p-e-9h',
            'iec-60309-3p-n-e-4h',
            'iec-60309-3p-n-e-6h',
            'iec-60309-3p-n-e-9h',
            'nema-1-15p',
            'nema-5-15p',
            'nema-5-20p',
            'nema-5-30p',
            'nema-5-50p',
            'nema-6-15p',
            'nema-6-20p',
            'nema-6-30p',
            'nema-6-50p',
            'nema-10-30p',
            'nema-10-50p',
            'nema-14-20p',
            'nema-14-30p',
            'nema-14-50p',
            'nema-14-60p',
            'nema-l1-15p',
            'nema-l5-15p',
            'nema-l5-20p',
            'nema-l5-30p',
            'nema-l5-50p',
            'nema-l6-15p',
            'nema-l6-20p',
            'nema-l6-30p',
            'nema-l6-50p',
            'nema-l10-30p',
            'nema-l14-20p',
            'nema-l14-30p',
            'nema-l14-50p',
            'nema-l14-60p',
            'nema-l21-20p',
            'nema-l21-30p',
            'cs6361c',
            'cs6365c',
            'cs8165c',
            'cs8265c',
            'cs8365c',
            'cs8465c',
            'ita-e',
            'ita-f',
            'ita-ef',
            'ita-g',
            'ita-h',
            'ita-i',
            'ita-j',
            'ita-k',
            'ita-l',
            'ita-m',
            'ita-n',
            'ita-o',
          ])
          .exactOptional(),
      }),
    )
    .output(PowerPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerPorts: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        maximum_draw: z.string().exactOptional(),
        allocated_draw: z.string().exactOptional(),
        description: z.string().exactOptional(),
        connection_status: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        type: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        maximum_draw__n: z.string().exactOptional(),
        maximum_draw__lte: z.string().exactOptional(),
        maximum_draw__lt: z.string().exactOptional(),
        maximum_draw__gte: z.string().exactOptional(),
        maximum_draw__gt: z.string().exactOptional(),
        allocated_draw__n: z.string().exactOptional(),
        allocated_draw__lte: z.string().exactOptional(),
        allocated_draw__lt: z.string().exactOptional(),
        allocated_draw__gte: z.string().exactOptional(),
        allocated_draw__gt: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        connection_status__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(PowerPortSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPowerPorts: t.procedure
    .input(WritablePowerPortSchema)
    .output(PowerPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerPortsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PowerPortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerPortsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        allocated_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Allocated power draw (watts)' })
          .exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        maximum_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Maximum power draw (watts)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z
          .enum([
            'iec-60320-c6',
            'iec-60320-c8',
            'iec-60320-c14',
            'iec-60320-c16',
            'iec-60320-c20',
            'iec-60309-p-n-e-4h',
            'iec-60309-p-n-e-6h',
            'iec-60309-p-n-e-9h',
            'iec-60309-2p-e-4h',
            'iec-60309-2p-e-6h',
            'iec-60309-2p-e-9h',
            'iec-60309-3p-e-4h',
            'iec-60309-3p-e-6h',
            'iec-60309-3p-e-9h',
            'iec-60309-3p-n-e-4h',
            'iec-60309-3p-n-e-6h',
            'iec-60309-3p-n-e-9h',
            'nema-1-15p',
            'nema-5-15p',
            'nema-5-20p',
            'nema-5-30p',
            'nema-5-50p',
            'nema-6-15p',
            'nema-6-20p',
            'nema-6-30p',
            'nema-6-50p',
            'nema-10-30p',
            'nema-10-50p',
            'nema-14-20p',
            'nema-14-30p',
            'nema-14-50p',
            'nema-14-60p',
            'nema-l1-15p',
            'nema-l5-15p',
            'nema-l5-20p',
            'nema-l5-30p',
            'nema-l5-50p',
            'nema-l6-15p',
            'nema-l6-20p',
            'nema-l6-30p',
            'nema-l6-50p',
            'nema-l10-30p',
            'nema-l14-20p',
            'nema-l14-30p',
            'nema-l14-50p',
            'nema-l14-60p',
            'nema-l21-20p',
            'nema-l21-30p',
            'cs6361c',
            'cs6365c',
            'cs8165c',
            'cs8265c',
            'cs8365c',
            'cs8465c',
            'ita-e',
            'ita-f',
            'ita-ef',
            'ita-g',
            'ita-h',
            'ita-i',
            'ita-j',
            'ita-k',
            'ita-l',
            'ita-m',
            'ita-n',
            'ita-o',
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
      }),
    )
    .output(PowerPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerPortsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPowerPortsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        allocated_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Allocated power draw (watts)' })
          .exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        maximum_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Maximum power draw (watts)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z
          .enum([
            'iec-60320-c6',
            'iec-60320-c8',
            'iec-60320-c14',
            'iec-60320-c16',
            'iec-60320-c20',
            'iec-60309-p-n-e-4h',
            'iec-60309-p-n-e-6h',
            'iec-60309-p-n-e-9h',
            'iec-60309-2p-e-4h',
            'iec-60309-2p-e-6h',
            'iec-60309-2p-e-9h',
            'iec-60309-3p-e-4h',
            'iec-60309-3p-e-6h',
            'iec-60309-3p-e-9h',
            'iec-60309-3p-n-e-4h',
            'iec-60309-3p-n-e-6h',
            'iec-60309-3p-n-e-9h',
            'nema-1-15p',
            'nema-5-15p',
            'nema-5-20p',
            'nema-5-30p',
            'nema-5-50p',
            'nema-6-15p',
            'nema-6-20p',
            'nema-6-30p',
            'nema-6-50p',
            'nema-10-30p',
            'nema-10-50p',
            'nema-14-20p',
            'nema-14-30p',
            'nema-14-50p',
            'nema-14-60p',
            'nema-l1-15p',
            'nema-l5-15p',
            'nema-l5-20p',
            'nema-l5-30p',
            'nema-l5-50p',
            'nema-l6-15p',
            'nema-l6-20p',
            'nema-l6-30p',
            'nema-l6-50p',
            'nema-l10-30p',
            'nema-l14-20p',
            'nema-l14-30p',
            'nema-l14-50p',
            'nema-l14-60p',
            'nema-l21-20p',
            'nema-l21-30p',
            'cs6361c',
            'cs6365c',
            'cs8165c',
            'cs8265c',
            'cs8365c',
            'cs8465c',
            'ita-e',
            'ita-f',
            'ita-ef',
            'ita-g',
            'ita-h',
            'ita-i',
            'ita-j',
            'ita-k',
            'ita-l',
            'ita-m',
            'ita-n',
            'ita-o',
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
      }),
    )
    .output(PowerPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerPortsIdTrace: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PowerPortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRackGroups: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        parent: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        parent__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(RackGroupSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimRackGroups: t.procedure
    .input(WritableRackGroupSchema)
    .output(RackGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRackGroupsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(RackGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRackGroupsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        parent: z.int().nullable().exactOptional(),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        site: z.int(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
      }),
    )
    .output(RackGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRackGroupsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimRackGroupsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        parent: z.int().nullable().exactOptional(),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        site: z.int(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
      }),
    )
    .output(RackGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRackReservations: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        q: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        user: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        user_id__n: z.string().exactOptional(),
        user__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(RackReservationSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimRackReservations: t.procedure
    .input(WritableRackReservationSchema)
    .output(RackReservationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRackReservationsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(RackReservationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRackReservationsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        description: z.string().min(1).max(200),
        rack: z.int(),
        tenant: z.int().nullable().exactOptional(),
        units: z.array(z.int().min(0).max(32767)),
        user: z.int(),
      }),
    )
    .output(RackReservationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRackReservationsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimRackReservationsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        description: z.string().min(1).max(200),
        rack: z.int(),
        tenant: z.int().nullable().exactOptional(),
        units: z.array(z.int().min(0).max(32767)),
        user: z.int(),
      }),
    )
    .output(RackReservationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRackRoles: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        color: z.string().exactOptional(),
        q: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        color__n: z.string().exactOptional(),
        color__ic: z.string().exactOptional(),
        color__nic: z.string().exactOptional(),
        color__iew: z.string().exactOptional(),
        color__niew: z.string().exactOptional(),
        color__isw: z.string().exactOptional(),
        color__nisw: z.string().exactOptional(),
        color__ie: z.string().exactOptional(),
        color__nie: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(RackRoleSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimRackRoles: t.procedure
    .input(RackRoleSchema)
    .output(RackRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRackRolesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(RackRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRackRolesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        color: z
          .string()
          .regex(/^[0-9a-f]{6}$/)
          .min(1)
          .max(6)
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
      }),
    )
    .output(RackRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRackRolesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimRackRolesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        color: z
          .string()
          .regex(/^[0-9a-f]{6}$/)
          .min(1)
          .max(6)
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
      }),
    )
    .output(RackRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRacks: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        facility_id: z.string().exactOptional(),
        asset_tag: z.string().exactOptional(),
        type: z.string().exactOptional(),
        width: z.string().exactOptional(),
        u_height: z.string().exactOptional(),
        desc_units: z.string().exactOptional(),
        outer_width: z.string().exactOptional(),
        outer_depth: z.string().exactOptional(),
        outer_unit: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
        status: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        facility_id__n: z.string().exactOptional(),
        facility_id__ic: z.string().exactOptional(),
        facility_id__nic: z.string().exactOptional(),
        facility_id__iew: z.string().exactOptional(),
        facility_id__niew: z.string().exactOptional(),
        facility_id__isw: z.string().exactOptional(),
        facility_id__nisw: z.string().exactOptional(),
        facility_id__ie: z.string().exactOptional(),
        facility_id__nie: z.string().exactOptional(),
        asset_tag__n: z.string().exactOptional(),
        asset_tag__ic: z.string().exactOptional(),
        asset_tag__nic: z.string().exactOptional(),
        asset_tag__iew: z.string().exactOptional(),
        asset_tag__niew: z.string().exactOptional(),
        asset_tag__isw: z.string().exactOptional(),
        asset_tag__nisw: z.string().exactOptional(),
        asset_tag__ie: z.string().exactOptional(),
        asset_tag__nie: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        width__n: z.string().exactOptional(),
        u_height__n: z.string().exactOptional(),
        u_height__lte: z.string().exactOptional(),
        u_height__lt: z.string().exactOptional(),
        u_height__gte: z.string().exactOptional(),
        u_height__gt: z.string().exactOptional(),
        outer_width__n: z.string().exactOptional(),
        outer_width__lte: z.string().exactOptional(),
        outer_width__lt: z.string().exactOptional(),
        outer_width__gte: z.string().exactOptional(),
        outer_width__gt: z.string().exactOptional(),
        outer_depth__n: z.string().exactOptional(),
        outer_depth__lte: z.string().exactOptional(),
        outer_depth__lt: z.string().exactOptional(),
        outer_depth__gte: z.string().exactOptional(),
        outer_depth__gt: z.string().exactOptional(),
        outer_unit__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(RackSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimRacks: t.procedure
    .input(WritableRackSchema)
    .output(RackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRacksId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(RackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRacksId: t.procedure
    .input(
      z.object({
        id: z.int(),
        asset_tag: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'A unique tag used to identify this rack' })
          .exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        desc_units: z
          .boolean()
          .meta({ description: 'Units are numbered top-to-bottom' })
          .exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display_name: z.string().meta({ readOnly: true }).exactOptional(),
        facility_id: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'Locally-assigned identifier' })
          .exactOptional(),
        group: z.int().nullable().meta({ description: 'Assigned group' }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(50),
        outer_depth: z
          .int()
          .min(0)
          .max(32767)
          .nullable()
          .meta({ description: 'Outer dimension of rack (depth)' })
          .exactOptional(),
        outer_unit: z.enum(['mm', 'in']).exactOptional(),
        outer_width: z
          .int()
          .min(0)
          .max(32767)
          .nullable()
          .meta({ description: 'Outer dimension of rack (width)' })
          .exactOptional(),
        powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
        role: z.int().nullable().meta({ description: 'Functional role' }).exactOptional(),
        serial: z.string().max(50).exactOptional(),
        site: z.int(),
        status: z
          .enum(['reserved', 'available', 'planned', 'active', 'deprecated'])
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        type: z
          .enum(['2-post-frame', '4-post-frame', '4-post-cabinet', 'wall-frame', 'wall-cabinet'])
          .exactOptional(),
        u_height: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Height in rack units' })
          .exactOptional(),
        width: z
          .union([z.literal(10), z.literal(19), z.literal(21), z.literal(23)])
          .meta({ description: 'Rail-to-rail width' })
          .exactOptional(),
      }),
    )
    .output(RackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRacksId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimRacksId: t.procedure
    .input(
      z.object({
        id: z.int(),
        asset_tag: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'A unique tag used to identify this rack' })
          .exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        desc_units: z
          .boolean()
          .meta({ description: 'Units are numbered top-to-bottom' })
          .exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display_name: z.string().meta({ readOnly: true }).exactOptional(),
        facility_id: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'Locally-assigned identifier' })
          .exactOptional(),
        group: z.int().nullable().meta({ description: 'Assigned group' }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(50),
        outer_depth: z
          .int()
          .min(0)
          .max(32767)
          .nullable()
          .meta({ description: 'Outer dimension of rack (depth)' })
          .exactOptional(),
        outer_unit: z.enum(['mm', 'in']).exactOptional(),
        outer_width: z
          .int()
          .min(0)
          .max(32767)
          .nullable()
          .meta({ description: 'Outer dimension of rack (width)' })
          .exactOptional(),
        powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
        role: z.int().nullable().meta({ description: 'Functional role' }).exactOptional(),
        serial: z.string().max(50).exactOptional(),
        site: z.int(),
        status: z
          .enum(['reserved', 'available', 'planned', 'active', 'deprecated'])
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        type: z
          .enum(['2-post-frame', '4-post-frame', '4-post-cabinet', 'wall-frame', 'wall-cabinet'])
          .exactOptional(),
        u_height: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Height in rack units' })
          .exactOptional(),
        width: z
          .union([z.literal(10), z.literal(19), z.literal(21), z.literal(23)])
          .meta({ description: 'Rail-to-rail width' })
          .exactOptional(),
      }),
    )
    .output(RackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRacksIdElevation: t.procedure
    .input(
      z.object({
        id: z.int(),
        q: z.string().min(1).exactOptional(),
        face: z.enum(['front', 'rear']).default('front').exactOptional(),
        render: z.enum(['json', 'svg']).default('json').exactOptional(),
        unit_width: z.int().default(220).exactOptional(),
        unit_height: z.int().default(22).exactOptional(),
        legend_width: z.int().default(30).exactOptional(),
        exclude: z.int().exactOptional(),
        expand_devices: z.boolean().default(true).exactOptional(),
        include_images: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(RackUnitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRearPortTemplates: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        positions: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        positions__n: z.string().exactOptional(),
        positions__lte: z.string().exactOptional(),
        positions__lt: z.string().exactOptional(),
        positions__gte: z.string().exactOptional(),
        positions__gt: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(RearPortTemplateSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimRearPortTemplates: t.procedure
    .input(WritableRearPortTemplateSchema)
    .output(RearPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRearPortTemplatesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(RearPortTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRearPortTemplatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        device_type: z.int(),
        name: z.string().min(1).max(64),
        positions: z.int().min(1).max(64).exactOptional(),
        type: z.enum([
          '8p8c',
          '110-punch',
          'bnc',
          'mrj21',
          'fc',
          'lc',
          'lc-apc',
          'lsh',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-apc',
          'st',
        ]),
      }),
    )
    .output(RearPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRearPortTemplatesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimRearPortTemplatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        device_type: z.int(),
        name: z.string().min(1).max(64),
        positions: z.int().min(1).max(64).exactOptional(),
        type: z.enum([
          '8p8c',
          '110-punch',
          'bnc',
          'mrj21',
          'fc',
          'lc',
          'lc-apc',
          'lsh',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-apc',
          'st',
        ]),
      }),
    )
    .output(RearPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRearPorts: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        positions: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        positions__n: z.string().exactOptional(),
        positions__lte: z.string().exactOptional(),
        positions__lt: z.string().exactOptional(),
        positions__gte: z.string().exactOptional(),
        positions__gt: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(RearPortSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimRearPorts: t.procedure
    .input(WritableRearPortSchema)
    .output(RearPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRearPortsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(RearPortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRearPortsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        cable: NestedCableSchema.exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        name: z.string().min(1).max(64),
        positions: z.int().min(1).max(64).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z.enum([
          '8p8c',
          '110-punch',
          'bnc',
          'mrj21',
          'fc',
          'lc',
          'lc-apc',
          'lsh',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-apc',
          'st',
        ]),
      }),
    )
    .output(RearPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRearPortsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimRearPortsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        cable: NestedCableSchema.exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        name: z.string().min(1).max(64),
        positions: z.int().min(1).max(64).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z.enum([
          '8p8c',
          '110-punch',
          'bnc',
          'mrj21',
          'fc',
          'lc',
          'lc-apc',
          'lsh',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-apc',
          'st',
        ]),
      }),
    )
    .output(RearPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRearPortsIdTrace: t.procedure
    .input(z.object({ id: z.int() }))
    .output(RearPortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRegions: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        parent: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        parent__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(RegionSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimRegions: t.procedure
    .input(WritableRegionSchema)
    .output(RegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRegionsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(RegionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRegionsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        parent: z.int().nullable().exactOptional(),
        site_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
      }),
    )
    .output(RegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRegionsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimRegionsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        parent: z.int().nullable().exactOptional(),
        site_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
      }),
    )
    .output(RegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimSites: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        facility: z.string().exactOptional(),
        asn: z.string().exactOptional(),
        latitude: z.string().exactOptional(),
        longitude: z.string().exactOptional(),
        contact_name: z.string().exactOptional(),
        contact_phone: z.string().exactOptional(),
        contact_email: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        status: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        facility__n: z.string().exactOptional(),
        facility__ic: z.string().exactOptional(),
        facility__nic: z.string().exactOptional(),
        facility__iew: z.string().exactOptional(),
        facility__niew: z.string().exactOptional(),
        facility__isw: z.string().exactOptional(),
        facility__nisw: z.string().exactOptional(),
        facility__ie: z.string().exactOptional(),
        facility__nie: z.string().exactOptional(),
        asn__n: z.string().exactOptional(),
        asn__lte: z.string().exactOptional(),
        asn__lt: z.string().exactOptional(),
        asn__gte: z.string().exactOptional(),
        asn__gt: z.string().exactOptional(),
        latitude__n: z.string().exactOptional(),
        latitude__lte: z.string().exactOptional(),
        latitude__lt: z.string().exactOptional(),
        latitude__gte: z.string().exactOptional(),
        latitude__gt: z.string().exactOptional(),
        longitude__n: z.string().exactOptional(),
        longitude__lte: z.string().exactOptional(),
        longitude__lt: z.string().exactOptional(),
        longitude__gte: z.string().exactOptional(),
        longitude__gt: z.string().exactOptional(),
        contact_name__n: z.string().exactOptional(),
        contact_name__ic: z.string().exactOptional(),
        contact_name__nic: z.string().exactOptional(),
        contact_name__iew: z.string().exactOptional(),
        contact_name__niew: z.string().exactOptional(),
        contact_name__isw: z.string().exactOptional(),
        contact_name__nisw: z.string().exactOptional(),
        contact_name__ie: z.string().exactOptional(),
        contact_name__nie: z.string().exactOptional(),
        contact_phone__n: z.string().exactOptional(),
        contact_phone__ic: z.string().exactOptional(),
        contact_phone__nic: z.string().exactOptional(),
        contact_phone__iew: z.string().exactOptional(),
        contact_phone__niew: z.string().exactOptional(),
        contact_phone__isw: z.string().exactOptional(),
        contact_phone__nisw: z.string().exactOptional(),
        contact_phone__ie: z.string().exactOptional(),
        contact_phone__nie: z.string().exactOptional(),
        contact_email__n: z.string().exactOptional(),
        contact_email__ic: z.string().exactOptional(),
        contact_email__nic: z.string().exactOptional(),
        contact_email__iew: z.string().exactOptional(),
        contact_email__niew: z.string().exactOptional(),
        contact_email__isw: z.string().exactOptional(),
        contact_email__nisw: z.string().exactOptional(),
        contact_email__ie: z.string().exactOptional(),
        contact_email__nie: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(SiteSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimSites: t.procedure
    .input(WritableSiteSchema)
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimSitesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimSitesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        asn: z
          .int()
          .min(1)
          .max(4294967295)
          .nullable()
          .meta({ description: '32-bit autonomous system number' })
          .exactOptional(),
        circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        contact_email: z.email().max(254).exactOptional(),
        contact_name: z.string().max(50).exactOptional(),
        contact_phone: z.string().max(20).exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        facility: z
          .string()
          .max(50)
          .meta({ description: 'Local facility ID or description' })
          .exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        latitude: z
          .string()
          .nullable()
          .meta({ description: 'GPS coordinate (latitude)' })
          .exactOptional(),
        longitude: z
          .string()
          .nullable()
          .meta({ description: 'GPS coordinate (longitude)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        physical_address: z.string().max(200).exactOptional(),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        region: z.int().nullable().exactOptional(),
        shipping_address: z.string().max(200).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        status: z.enum(['active', 'planned', 'retired']).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        time_zone: z.string().exactOptional(),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimSitesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimSitesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        asn: z
          .int()
          .min(1)
          .max(4294967295)
          .nullable()
          .meta({ description: '32-bit autonomous system number' })
          .exactOptional(),
        circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        contact_email: z.email().max(254).exactOptional(),
        contact_name: z.string().max(50).exactOptional(),
        contact_phone: z.string().max(20).exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        facility: z
          .string()
          .max(50)
          .meta({ description: 'Local facility ID or description' })
          .exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        latitude: z
          .string()
          .nullable()
          .meta({ description: 'GPS coordinate (latitude)' })
          .exactOptional(),
        longitude: z
          .string()
          .nullable()
          .meta({ description: 'GPS coordinate (longitude)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        physical_address: z.string().max(200).exactOptional(),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        region: z.int().nullable().exactOptional(),
        shipping_address: z.string().max(200).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        status: z.enum(['active', 'planned', 'retired']).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        time_zone: z.string().exactOptional(),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimSitesIdGraphs: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimVirtualChassis: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        domain: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        domain__n: z.string().exactOptional(),
        domain__ic: z.string().exactOptional(),
        domain__nic: z.string().exactOptional(),
        domain__iew: z.string().exactOptional(),
        domain__niew: z.string().exactOptional(),
        domain__isw: z.string().exactOptional(),
        domain__nisw: z.string().exactOptional(),
        domain__ie: z.string().exactOptional(),
        domain__nie: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(VirtualChassisSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimVirtualChassis: t.procedure
    .input(WritableVirtualChassisSchema)
    .output(VirtualChassisSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimVirtualChassisId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(VirtualChassisSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimVirtualChassisId: t.procedure
    .input(
      z.object({
        id: z.int(),
        domain: z.string().max(30).exactOptional(),
        master: z.int(),
        member_count: z.int().meta({ readOnly: true }).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
      }),
    )
    .output(VirtualChassisSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimVirtualChassisId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimVirtualChassisId: t.procedure
    .input(
      z.object({
        id: z.int(),
        domain: z.string().max(30).exactOptional(),
        master: z.int(),
        member_count: z.int().meta({ readOnly: true }).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
      }),
    )
    .output(VirtualChassisSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
