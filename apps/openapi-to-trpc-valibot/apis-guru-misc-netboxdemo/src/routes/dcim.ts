import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          id: v.string(),
          label: v.string(),
          length: v.string(),
          length_unit: v.string(),
          q: v.string(),
          type: v.string(),
          status: v.string(),
          color: v.string(),
          device_id: v.string(),
          device: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          site_id: v.string(),
          site: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          length__n: v.string(),
          length__lte: v.string(),
          length__lt: v.string(),
          length__gte: v.string(),
          length__gt: v.string(),
          length_unit__n: v.string(),
          type__n: v.string(),
          status__n: v.string(),
          color__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(CableSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(CableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimCablesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
        label: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        length: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
        ),
        length_unit: v.optional(v.picklist(['m', 'cm', 'ft', 'in'])),
        status: v.optional(v.picklist(['connected', 'planned', 'decommissioning'])),
        termination_a: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
        ),
        termination_a_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        termination_a_type: v.string(),
        termination_b: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
        ),
        termination_b_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        termination_b_type: v.string(),
        type: v.optional(
          v.picklist([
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
          ]),
        ),
      }),
    )
    .output(CableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimCablesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimCablesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
        label: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        length: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
        ),
        length_unit: v.optional(v.picklist(['m', 'cm', 'ft', 'in'])),
        status: v.optional(v.picklist(['connected', 'planned', 'decommissioning'])),
        termination_a: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
        ),
        termination_a_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        termination_a_type: v.string(),
        termination_b: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
        ),
        termination_b_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        termination_b_type: v.string(),
        type: v.optional(
          v.picklist([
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
          ]),
        ),
      }),
    )
    .output(CableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConnectedDevice: t.procedure
    .input(v.object({ peer_device: v.string(), peer_interface: v.string() }))
    .output(DeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsoleConnections: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.string(),
          connection_status: v.string(),
          site: v.string(),
          device_id: v.string(),
          device: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          connection_status__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ConsolePortSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsolePortTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          type: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          type__n: v.string(),
          devicetype_id__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ConsolePortTemplateSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ConsolePortTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimConsolePortTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        device_type: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        type: v.optional(
          v.picklist([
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
          ]),
        ),
      }),
    )
    .output(ConsolePortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimConsolePortTemplatesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimConsolePortTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        device_type: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        type: v.optional(
          v.picklist([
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
          ]),
        ),
      }),
    )
    .output(ConsolePortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsolePorts: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          description: v.string(),
          connection_status: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          device_id: v.string(),
          device: v.string(),
          tag: v.string(),
          type: v.string(),
          cabled: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          connection_status__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          tag__n: v.string(),
          type__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ConsolePortSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ConsolePortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimConsolePortsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cable: v.optional(NestedCableSchema),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Physical port type'),
          ),
        ),
      }),
    )
    .output(ConsolePortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimConsolePortsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimConsolePortsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cable: v.optional(NestedCableSchema),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Physical port type'),
          ),
        ),
      }),
    )
    .output(ConsolePortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsolePortsIdTrace: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ConsolePortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsoleServerPortTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          type: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          type__n: v.string(),
          devicetype_id__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ConsoleServerPortTemplateSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ConsoleServerPortTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimConsoleServerPortTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        device_type: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        type: v.optional(
          v.picklist([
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
          ]),
        ),
      }),
    )
    .output(ConsoleServerPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimConsoleServerPortTemplatesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimConsoleServerPortTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        device_type: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        type: v.optional(
          v.picklist([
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
          ]),
        ),
      }),
    )
    .output(ConsoleServerPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsoleServerPorts: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          description: v.string(),
          connection_status: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          device_id: v.string(),
          device: v.string(),
          tag: v.string(),
          type: v.string(),
          cabled: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          connection_status__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          tag__n: v.string(),
          type__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ConsoleServerPortSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ConsoleServerPortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimConsoleServerPortsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cable: v.optional(NestedCableSchema),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Physical port type'),
          ),
        ),
      }),
    )
    .output(ConsoleServerPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimConsoleServerPortsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimConsoleServerPortsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cable: v.optional(NestedCableSchema),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Physical port type'),
          ),
        ),
      }),
    )
    .output(ConsoleServerPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsoleServerPortsIdTrace: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ConsoleServerPortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDeviceBayTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          devicetype_id__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(DeviceBayTemplateSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(DeviceBayTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimDeviceBayTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        device_type: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      }),
    )
    .output(DeviceBayTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDeviceBayTemplatesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimDeviceBayTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        device_type: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      }),
    )
    .output(DeviceBayTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDeviceBays: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          description: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          device_id: v.string(),
          device: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          tag__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(DeviceBaySchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(DeviceBaySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimDeviceBaysId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        installed_device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      }),
    )
    .output(DeviceBaySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDeviceBaysId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimDeviceBaysId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        installed_device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      }),
    )
    .output(DeviceBaySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDeviceRoles: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          color: v.string(),
          vm_role: v.string(),
          q: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          color__n: v.string(),
          color__ic: v.string(),
          color__nic: v.string(),
          color__iew: v.string(),
          color__niew: v.string(),
          color__isw: v.string(),
          color__nisw: v.string(),
          color__ie: v.string(),
          color__nie: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(DeviceRoleSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(DeviceRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimDeviceRolesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        color: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        virtualmachine_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        vm_role: v.optional(
          v.pipe(v.boolean(), v.description('Virtual machines may be assigned to this role')),
        ),
      }),
    )
    .output(DeviceRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDeviceRolesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimDeviceRolesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        color: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        virtualmachine_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        vm_role: v.optional(
          v.pipe(v.boolean(), v.description('Virtual machines may be assigned to this role')),
        ),
      }),
    )
    .output(DeviceRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDeviceTypes: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          model: v.string(),
          slug: v.string(),
          part_number: v.string(),
          u_height: v.string(),
          is_full_depth: v.string(),
          subdevice_role: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          last_updated: v.string(),
          last_updated__gte: v.string(),
          last_updated__lte: v.string(),
          q: v.string(),
          manufacturer_id: v.string(),
          manufacturer: v.string(),
          console_ports: v.string(),
          console_server_ports: v.string(),
          power_ports: v.string(),
          power_outlets: v.string(),
          interfaces: v.string(),
          pass_through_ports: v.string(),
          device_bays: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          model__n: v.string(),
          model__ic: v.string(),
          model__nic: v.string(),
          model__iew: v.string(),
          model__niew: v.string(),
          model__isw: v.string(),
          model__nisw: v.string(),
          model__ie: v.string(),
          model__nie: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          part_number__n: v.string(),
          part_number__ic: v.string(),
          part_number__nic: v.string(),
          part_number__iew: v.string(),
          part_number__niew: v.string(),
          part_number__isw: v.string(),
          part_number__nisw: v.string(),
          part_number__ie: v.string(),
          part_number__nie: v.string(),
          u_height__n: v.string(),
          u_height__lte: v.string(),
          u_height__lt: v.string(),
          u_height__gte: v.string(),
          u_height__gt: v.string(),
          subdevice_role__n: v.string(),
          manufacturer_id__n: v.string(),
          manufacturer__n: v.string(),
          tag__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(DeviceTypeSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(DeviceTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimDeviceTypesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        front_image: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        ),
        is_full_depth: v.optional(
          v.pipe(v.boolean(), v.description('Device consumes both front and rear rack faces')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        manufacturer: v.pipe(v.number(), v.integer()),
        model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        part_number: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Discrete part number (optional)'),
          ),
        ),
        rear_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        subdevice_role: v.optional(
          v.pipe(
            v.picklist(['parent', 'child']),
            v.description(
              'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
            ),
          ),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        u_height: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      }),
    )
    .output(DeviceTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDeviceTypesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimDeviceTypesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        front_image: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        ),
        is_full_depth: v.optional(
          v.pipe(v.boolean(), v.description('Device consumes both front and rear rack faces')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        manufacturer: v.pipe(v.number(), v.integer()),
        model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        part_number: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Discrete part number (optional)'),
          ),
        ),
        rear_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        subdevice_role: v.optional(
          v.pipe(
            v.picklist(['parent', 'child']),
            v.description(
              'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
            ),
          ),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        u_height: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      }),
    )
    .output(DeviceTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDevices: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          asset_tag: v.string(),
          face: v.string(),
          position: v.string(),
          vc_position: v.string(),
          vc_priority: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          local_context_data: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          last_updated: v.string(),
          last_updated__gte: v.string(),
          last_updated__lte: v.string(),
          q: v.string(),
          manufacturer_id: v.string(),
          manufacturer: v.string(),
          device_type_id: v.string(),
          role_id: v.string(),
          role: v.string(),
          platform_id: v.string(),
          platform: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          rack_group_id: v.string(),
          rack_id: v.string(),
          cluster_id: v.string(),
          model: v.string(),
          status: v.string(),
          is_full_depth: v.string(),
          mac_address: v.string(),
          serial: v.string(),
          has_primary_ip: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis_member: v.string(),
          console_ports: v.string(),
          console_server_ports: v.string(),
          power_ports: v.string(),
          power_outlets: v.string(),
          interfaces: v.string(),
          pass_through_ports: v.string(),
          device_bays: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          asset_tag__n: v.string(),
          asset_tag__ic: v.string(),
          asset_tag__nic: v.string(),
          asset_tag__iew: v.string(),
          asset_tag__niew: v.string(),
          asset_tag__isw: v.string(),
          asset_tag__nisw: v.string(),
          asset_tag__ie: v.string(),
          asset_tag__nie: v.string(),
          face__n: v.string(),
          position__n: v.string(),
          position__lte: v.string(),
          position__lt: v.string(),
          position__gte: v.string(),
          position__gt: v.string(),
          vc_position__n: v.string(),
          vc_position__lte: v.string(),
          vc_position__lt: v.string(),
          vc_position__gte: v.string(),
          vc_position__gt: v.string(),
          vc_priority__n: v.string(),
          vc_priority__lte: v.string(),
          vc_priority__lt: v.string(),
          vc_priority__gte: v.string(),
          vc_priority__gt: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          manufacturer_id__n: v.string(),
          manufacturer__n: v.string(),
          device_type_id__n: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          platform_id__n: v.string(),
          platform__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          rack_group_id__n: v.string(),
          rack_id__n: v.string(),
          cluster_id__n: v.string(),
          model__n: v.string(),
          status__n: v.string(),
          mac_address__n: v.string(),
          mac_address__ic: v.string(),
          mac_address__nic: v.string(),
          mac_address__iew: v.string(),
          mac_address__niew: v.string(),
          mac_address__isw: v.string(),
          mac_address__nisw: v.string(),
          mac_address__ie: v.string(),
          mac_address__nie: v.string(),
          virtual_chassis_id__n: v.string(),
          tag__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(DeviceWithConfigContextSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(DeviceWithConfigContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimDevicesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        asset_tag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('A unique tag used to identify this device'),
          ),
        ),
        cluster: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        comments: v.optional(v.string()),
        config_context: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        device_role: v.pipe(v.number(), v.integer()),
        device_type: v.pipe(v.number(), v.integer()),
        display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        face: v.optional(v.picklist(['front', 'rear'])),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        local_context_data: v.optional(v.nullable(v.string())),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(64)))),
        parent_device: v.optional(NestedDeviceSchema),
        platform: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        position: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('The lowest-numbered unit occupied by the device'),
          ),
        ),
        primary_ip: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        primary_ip4: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        primary_ip6: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        rack: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        site: v.pipe(v.number(), v.integer()),
        status: v.optional(
          v.picklist([
            'offline',
            'active',
            'planned',
            'staged',
            'failed',
            'inventory',
            'decommissioning',
          ]),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vc_position: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
        ),
        vc_priority: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
        ),
        virtual_chassis: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(DeviceWithConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDevicesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimDevicesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        asset_tag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('A unique tag used to identify this device'),
          ),
        ),
        cluster: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        comments: v.optional(v.string()),
        config_context: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        device_role: v.pipe(v.number(), v.integer()),
        device_type: v.pipe(v.number(), v.integer()),
        display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        face: v.optional(v.picklist(['front', 'rear'])),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        local_context_data: v.optional(v.nullable(v.string())),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(64)))),
        parent_device: v.optional(NestedDeviceSchema),
        platform: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        position: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('The lowest-numbered unit occupied by the device'),
          ),
        ),
        primary_ip: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        primary_ip4: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        primary_ip6: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        rack: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        site: v.pipe(v.number(), v.integer()),
        status: v.optional(
          v.picklist([
            'offline',
            'active',
            'planned',
            'staged',
            'failed',
            'inventory',
            'decommissioning',
          ]),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vc_position: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
        ),
        vc_priority: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
        ),
        virtual_chassis: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(DeviceWithConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDevicesIdGraphs: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(DeviceWithConfigContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDevicesIdNapalm: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), method: v.string() }))
    .output(DeviceNAPALMSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimFrontPortTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          type: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          type__n: v.string(),
          devicetype_id__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(FrontPortTemplateSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(FrontPortTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimFrontPortTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        device_type: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        rear_port: v.pipe(v.number(), v.integer()),
        rear_port_position: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)),
          1,
        ),
        type: v.picklist([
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
  deleteDcimFrontPortTemplatesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimFrontPortTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        device_type: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        rear_port: v.pipe(v.number(), v.integer()),
        rear_port_position: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)),
          1,
        ),
        type: v.picklist([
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          type: v.string(),
          description: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          device_id: v.string(),
          device: v.string(),
          tag: v.string(),
          cabled: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          type__n: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          tag__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(FrontPortSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(FrontPortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimFrontPortsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cable: v.optional(NestedCableSchema),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        rear_port: v.pipe(v.number(), v.integer()),
        rear_port_position: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)),
          1,
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.picklist([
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
  deleteDcimFrontPortsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimFrontPortsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cable: v.optional(NestedCableSchema),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        rear_port: v.pipe(v.number(), v.integer()),
        rear_port_position: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)),
          1,
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.picklist([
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(FrontPortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInterfaceConnections: t.procedure
    .input(
      v.partial(
        v.object({
          connection_status: v.string(),
          site: v.string(),
          device_id: v.string(),
          device: v.string(),
          connection_status__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(InterfaceConnectionSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInterfaceTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          type: v.string(),
          mgmt_only: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          type__n: v.string(),
          devicetype_id__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(InterfaceTemplateSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(InterfaceTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInterfaceTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        device_type: v.pipe(v.number(), v.integer()),
        mgmt_only: v.optional(v.boolean()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        type: v.picklist([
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
  deleteDcimInterfaceTemplatesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimInterfaceTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        device_type: v.pipe(v.number(), v.integer()),
        mgmt_only: v.optional(v.boolean()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        type: v.picklist([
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          connection_status: v.string(),
          type: v.string(),
          enabled: v.string(),
          mtu: v.string(),
          mgmt_only: v.string(),
          mode: v.string(),
          description: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          device_id: v.string(),
          device: v.string(),
          tag: v.string(),
          cabled: v.string(),
          kind: v.string(),
          lag_id: v.string(),
          mac_address: v.string(),
          vlan_id: v.string(),
          vlan: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          connection_status__n: v.string(),
          type__n: v.string(),
          mtu__n: v.string(),
          mtu__lte: v.string(),
          mtu__lt: v.string(),
          mtu__gte: v.string(),
          mtu__gt: v.string(),
          mode__n: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          tag__n: v.string(),
          lag_id__n: v.string(),
          mac_address__n: v.string(),
          mac_address__ic: v.string(),
          mac_address__nic: v.string(),
          mac_address__iew: v.string(),
          mac_address__niew: v.string(),
          mac_address__isw: v.string(),
          mac_address__nisw: v.string(),
          mac_address__ie: v.string(),
          mac_address__nie: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(DeviceInterfaceSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(DeviceInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInterfacesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cable: v.optional(NestedCableSchema),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        count_ipaddresses: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        enabled: v.optional(v.boolean()),
        lag: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        mac_address: v.optional(v.nullable(v.string())),
        mgmt_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description('This interface is used only for out-of-band management'),
          ),
        ),
        mode: v.optional(v.picklist(['access', 'tagged', 'tagged-all'])),
        mtu: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536))),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        tagged_vlans: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.picklist([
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
        untagged_vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(DeviceInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInterfacesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimInterfacesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cable: v.optional(NestedCableSchema),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        count_ipaddresses: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        enabled: v.optional(v.boolean()),
        lag: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        mac_address: v.optional(v.nullable(v.string())),
        mgmt_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description('This interface is used only for out-of-band management'),
          ),
        ),
        mode: v.optional(v.picklist(['access', 'tagged', 'tagged-all'])),
        mtu: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536))),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        tagged_vlans: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.picklist([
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
        untagged_vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(DeviceInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInterfacesIdGraphs: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(DeviceInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInterfacesIdTrace: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(DeviceInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInventoryItems: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          part_id: v.string(),
          asset_tag: v.string(),
          discovered: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          device_id: v.string(),
          device: v.string(),
          tag: v.string(),
          parent_id: v.string(),
          manufacturer_id: v.string(),
          manufacturer: v.string(),
          serial: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          part_id__n: v.string(),
          part_id__ic: v.string(),
          part_id__nic: v.string(),
          part_id__iew: v.string(),
          part_id__niew: v.string(),
          part_id__isw: v.string(),
          part_id__nisw: v.string(),
          part_id__ie: v.string(),
          part_id__nie: v.string(),
          asset_tag__n: v.string(),
          asset_tag__ic: v.string(),
          asset_tag__nic: v.string(),
          asset_tag__iew: v.string(),
          asset_tag__niew: v.string(),
          asset_tag__isw: v.string(),
          asset_tag__nisw: v.string(),
          asset_tag__ie: v.string(),
          asset_tag__nie: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          tag__n: v.string(),
          parent_id__n: v.string(),
          manufacturer_id__n: v.string(),
          manufacturer__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(InventoryItemSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(InventoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInventoryItemsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        asset_tag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('A unique tag used to identify this item'),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        discovered: v.optional(
          v.pipe(v.boolean(), v.description('This item was automatically discovered')),
        ),
        manufacturer: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        part_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Manufacturer-assigned part identifier'),
          ),
        ),
        serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      }),
    )
    .output(InventoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInventoryItemsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimInventoryItemsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        asset_tag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('A unique tag used to identify this item'),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        discovered: v.optional(
          v.pipe(v.boolean(), v.description('This item was automatically discovered')),
        ),
        manufacturer: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        part_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Manufacturer-assigned part identifier'),
          ),
        ),
        serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      }),
    )
    .output(InventoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimManufacturers: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          description: v.string(),
          q: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ManufacturerSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ManufacturerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimManufacturersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        devicetype_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        inventoryitem_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        platform_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(ManufacturerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimManufacturersId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimManufacturersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        devicetype_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        inventoryitem_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        platform_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(ManufacturerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPlatforms: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          napalm_driver: v.string(),
          description: v.string(),
          q: v.string(),
          manufacturer_id: v.string(),
          manufacturer: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          napalm_driver__n: v.string(),
          napalm_driver__ic: v.string(),
          napalm_driver__nic: v.string(),
          napalm_driver__iew: v.string(),
          napalm_driver__niew: v.string(),
          napalm_driver__isw: v.string(),
          napalm_driver__nisw: v.string(),
          napalm_driver__ie: v.string(),
          napalm_driver__nie: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          manufacturer_id__n: v.string(),
          manufacturer__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(PlatformSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PlatformSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPlatformsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        manufacturer: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Optionally limit this platform to devices of a certain manufacturer'),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        napalm_args: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
            ),
          ),
        ),
        napalm_driver: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('The name of the NAPALM driver to use when interacting with devices'),
          ),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        virtualmachine_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
      }),
    )
    .output(PlatformSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPlatformsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimPlatformsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        manufacturer: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Optionally limit this platform to devices of a certain manufacturer'),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        napalm_args: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
            ),
          ),
        ),
        napalm_driver: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('The name of the NAPALM driver to use when interacting with devices'),
          ),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        virtualmachine_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
      }),
    )
    .output(PlatformSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerConnections: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.string(),
          connection_status: v.string(),
          site: v.string(),
          device_id: v.string(),
          device: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          connection_status__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(PowerPortSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerFeeds: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          status: v.string(),
          type: v.string(),
          supply: v.string(),
          phase: v.string(),
          voltage: v.string(),
          amperage: v.string(),
          max_utilization: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          last_updated: v.string(),
          last_updated__gte: v.string(),
          last_updated__lte: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          power_panel_id: v.string(),
          rack_id: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          status__n: v.string(),
          type__n: v.string(),
          supply__n: v.string(),
          phase__n: v.string(),
          voltage__n: v.string(),
          voltage__lte: v.string(),
          voltage__lt: v.string(),
          voltage__gte: v.string(),
          voltage__gt: v.string(),
          amperage__n: v.string(),
          amperage__lte: v.string(),
          amperage__lt: v.string(),
          amperage__gte: v.string(),
          amperage__gt: v.string(),
          max_utilization__n: v.string(),
          max_utilization__lte: v.string(),
          max_utilization__lt: v.string(),
          max_utilization__gte: v.string(),
          max_utilization__gt: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          power_panel_id__n: v.string(),
          rack_id__n: v.string(),
          tag__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(PowerFeedSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PowerFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerFeedsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        amperage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        max_utilization: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('Maximum permissible draw (percentage)'),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        phase: v.optional(v.picklist(['single-phase', 'three-phase'])),
        power_panel: v.pipe(v.number(), v.integer()),
        rack: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        status: v.optional(v.picklist(['offline', 'active', 'planned', 'failed'])),
        supply: v.optional(v.picklist(['ac', 'dc'])),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.optional(v.picklist(['primary', 'redundant'])),
        voltage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-32768), v.maxValue(32767))),
      }),
    )
    .output(PowerFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerFeedsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimPowerFeedsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        amperage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        max_utilization: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('Maximum permissible draw (percentage)'),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        phase: v.optional(v.picklist(['single-phase', 'three-phase'])),
        power_panel: v.pipe(v.number(), v.integer()),
        rack: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        status: v.optional(v.picklist(['offline', 'active', 'planned', 'failed'])),
        supply: v.optional(v.picklist(['ac', 'dc'])),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.optional(v.picklist(['primary', 'redundant'])),
        voltage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-32768), v.maxValue(32767))),
      }),
    )
    .output(PowerFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerOutletTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          type: v.string(),
          feed_leg: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          type__n: v.string(),
          feed_leg__n: v.string(),
          devicetype_id__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(PowerOutletTemplateSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PowerOutletTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerOutletTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        device_type: v.pipe(v.number(), v.integer()),
        feed_leg: v.optional(
          v.pipe(v.picklist(['A', 'B', 'C']), v.description('Phase (for three-phase feeds)')),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        power_port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        type: v.optional(
          v.picklist([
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
          ]),
        ),
      }),
    )
    .output(PowerOutletTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerOutletTemplatesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimPowerOutletTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        device_type: v.pipe(v.number(), v.integer()),
        feed_leg: v.optional(
          v.pipe(v.picklist(['A', 'B', 'C']), v.description('Phase (for three-phase feeds)')),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        power_port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        type: v.optional(
          v.picklist([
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
          ]),
        ),
      }),
    )
    .output(PowerOutletTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerOutlets: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          feed_leg: v.string(),
          description: v.string(),
          connection_status: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          device_id: v.string(),
          device: v.string(),
          tag: v.string(),
          type: v.string(),
          cabled: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          feed_leg__n: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          connection_status__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          tag__n: v.string(),
          type__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(PowerOutletSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PowerOutletSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerOutletsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cable: v.optional(NestedCableSchema),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        feed_leg: v.optional(
          v.pipe(v.picklist(['A', 'B', 'C']), v.description('Phase (for three-phase feeds)')),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        power_port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Physical port type'),
          ),
        ),
      }),
    )
    .output(PowerOutletSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerOutletsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimPowerOutletsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cable: v.optional(NestedCableSchema),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        feed_leg: v.optional(
          v.pipe(v.picklist(['A', 'B', 'C']), v.description('Phase (for three-phase feeds)')),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        power_port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Physical port type'),
          ),
        ),
      }),
    )
    .output(PowerOutletSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerOutletsIdTrace: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PowerOutletSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerPanels: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          rack_group_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          rack_group_id__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(PowerPanelSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PowerPanelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerPanelsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        powerfeed_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        rack_group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        site: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(PowerPanelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerPanelsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimPowerPanelsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        powerfeed_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        rack_group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        site: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(PowerPanelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerPortTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          type: v.string(),
          maximum_draw: v.string(),
          allocated_draw: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          type__n: v.string(),
          maximum_draw__n: v.string(),
          maximum_draw__lte: v.string(),
          maximum_draw__lt: v.string(),
          maximum_draw__gte: v.string(),
          maximum_draw__gt: v.string(),
          allocated_draw__n: v.string(),
          allocated_draw__lte: v.string(),
          allocated_draw__lt: v.string(),
          allocated_draw__gte: v.string(),
          allocated_draw__gt: v.string(),
          devicetype_id__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(PowerPortTemplateSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PowerPortTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerPortTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        allocated_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Allocated power draw (watts)'),
          ),
        ),
        device_type: v.pipe(v.number(), v.integer()),
        maximum_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Maximum power draw (watts)'),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        type: v.optional(
          v.picklist([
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
          ]),
        ),
      }),
    )
    .output(PowerPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerPortTemplatesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimPowerPortTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        allocated_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Allocated power draw (watts)'),
          ),
        ),
        device_type: v.pipe(v.number(), v.integer()),
        maximum_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Maximum power draw (watts)'),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        type: v.optional(
          v.picklist([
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
          ]),
        ),
      }),
    )
    .output(PowerPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerPorts: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          maximum_draw: v.string(),
          allocated_draw: v.string(),
          description: v.string(),
          connection_status: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          device_id: v.string(),
          device: v.string(),
          tag: v.string(),
          type: v.string(),
          cabled: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          maximum_draw__n: v.string(),
          maximum_draw__lte: v.string(),
          maximum_draw__lt: v.string(),
          maximum_draw__gte: v.string(),
          maximum_draw__gt: v.string(),
          allocated_draw__n: v.string(),
          allocated_draw__lte: v.string(),
          allocated_draw__lt: v.string(),
          allocated_draw__gte: v.string(),
          allocated_draw__gt: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          connection_status__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          tag__n: v.string(),
          type__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(PowerPortSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PowerPortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerPortsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        allocated_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Allocated power draw (watts)'),
          ),
        ),
        cable: v.optional(NestedCableSchema),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        maximum_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Maximum power draw (watts)'),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Physical port type'),
          ),
        ),
      }),
    )
    .output(PowerPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerPortsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimPowerPortsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        allocated_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Allocated power draw (watts)'),
          ),
        ),
        cable: v.optional(NestedCableSchema),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        maximum_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Maximum power draw (watts)'),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Physical port type'),
          ),
        ),
      }),
    )
    .output(PowerPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerPortsIdTrace: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PowerPortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRackGroups: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          description: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          parent_id: v.string(),
          parent: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          parent_id__n: v.string(),
          parent__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(RackGroupSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(RackGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRackGroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        rack_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        site: v.pipe(v.number(), v.integer()),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(RackGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRackGroupsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimRackGroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        rack_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        site: v.pipe(v.number(), v.integer()),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(RackGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRackReservations: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          created: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          q: v.string(),
          rack_id: v.string(),
          site_id: v.string(),
          site: v.string(),
          group_id: v.string(),
          group: v.string(),
          user_id: v.string(),
          user: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          rack_id__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          group_id__n: v.string(),
          group__n: v.string(),
          user_id__n: v.string(),
          user__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(RackReservationSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(RackReservationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRackReservationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        rack: v.pipe(v.number(), v.integer()),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        units: v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
        user: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(RackReservationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRackReservationsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimRackReservationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        rack: v.pipe(v.number(), v.integer()),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        units: v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
        user: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(RackReservationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRackRoles: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          color: v.string(),
          q: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          color__n: v.string(),
          color__ic: v.string(),
          color__nic: v.string(),
          color__iew: v.string(),
          color__niew: v.string(),
          color__isw: v.string(),
          color__nisw: v.string(),
          color__ie: v.string(),
          color__nie: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(RackRoleSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(RackRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRackRolesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        color: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        rack_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(RackRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRackRolesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimRackRolesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        color: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        rack_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(RackRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRacks: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          facility_id: v.string(),
          asset_tag: v.string(),
          type: v.string(),
          width: v.string(),
          u_height: v.string(),
          desc_units: v.string(),
          outer_width: v.string(),
          outer_depth: v.string(),
          outer_unit: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          last_updated: v.string(),
          last_updated__gte: v.string(),
          last_updated__lte: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          group_id: v.string(),
          group: v.string(),
          status: v.string(),
          role_id: v.string(),
          role: v.string(),
          serial: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          facility_id__n: v.string(),
          facility_id__ic: v.string(),
          facility_id__nic: v.string(),
          facility_id__iew: v.string(),
          facility_id__niew: v.string(),
          facility_id__isw: v.string(),
          facility_id__nisw: v.string(),
          facility_id__ie: v.string(),
          facility_id__nie: v.string(),
          asset_tag__n: v.string(),
          asset_tag__ic: v.string(),
          asset_tag__nic: v.string(),
          asset_tag__iew: v.string(),
          asset_tag__niew: v.string(),
          asset_tag__isw: v.string(),
          asset_tag__nisw: v.string(),
          asset_tag__ie: v.string(),
          asset_tag__nie: v.string(),
          type__n: v.string(),
          width__n: v.string(),
          u_height__n: v.string(),
          u_height__lte: v.string(),
          u_height__lt: v.string(),
          u_height__gte: v.string(),
          u_height__gt: v.string(),
          outer_width__n: v.string(),
          outer_width__lte: v.string(),
          outer_width__lt: v.string(),
          outer_width__gte: v.string(),
          outer_width__gt: v.string(),
          outer_depth__n: v.string(),
          outer_depth__lte: v.string(),
          outer_depth__lt: v.string(),
          outer_depth__gte: v.string(),
          outer_depth__gt: v.string(),
          outer_unit__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          group_id__n: v.string(),
          group__n: v.string(),
          status__n: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          tag__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(RackSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(RackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRacksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        asset_tag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('A unique tag used to identify this rack'),
          ),
        ),
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        desc_units: v.optional(
          v.pipe(v.boolean(), v.description('Units are numbered top-to-bottom')),
        ),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        facility_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('Locally-assigned identifier'),
          ),
        ),
        group: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Assigned group')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        outer_depth: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
            v.description('Outer dimension of rack (depth)'),
          ),
        ),
        outer_unit: v.optional(v.picklist(['mm', 'in'])),
        outer_width: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
            v.description('Outer dimension of rack (width)'),
          ),
        ),
        powerfeed_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        role: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Functional role')),
        ),
        serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        site: v.pipe(v.number(), v.integer()),
        status: v.optional(
          v.picklist(['reserved', 'available', 'planned', 'active', 'deprecated']),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        type: v.optional(
          v.picklist([
            '2-post-frame',
            '4-post-frame',
            '4-post-cabinet',
            'wall-frame',
            'wall-cabinet',
          ]),
        ),
        u_height: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('Height in rack units'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.union([v.literal(10), v.literal(19), v.literal(21), v.literal(23)]),
            v.description('Rail-to-rail width'),
          ),
        ),
      }),
    )
    .output(RackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRacksId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimRacksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        asset_tag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('A unique tag used to identify this rack'),
          ),
        ),
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        desc_units: v.optional(
          v.pipe(v.boolean(), v.description('Units are numbered top-to-bottom')),
        ),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        facility_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('Locally-assigned identifier'),
          ),
        ),
        group: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Assigned group')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        outer_depth: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
            v.description('Outer dimension of rack (depth)'),
          ),
        ),
        outer_unit: v.optional(v.picklist(['mm', 'in'])),
        outer_width: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
            v.description('Outer dimension of rack (width)'),
          ),
        ),
        powerfeed_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        role: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Functional role')),
        ),
        serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        site: v.pipe(v.number(), v.integer()),
        status: v.optional(
          v.picklist(['reserved', 'available', 'planned', 'active', 'deprecated']),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        type: v.optional(
          v.picklist([
            '2-post-frame',
            '4-post-frame',
            '4-post-cabinet',
            'wall-frame',
            'wall-cabinet',
          ]),
        ),
        u_height: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('Height in rack units'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.union([v.literal(10), v.literal(19), v.literal(21), v.literal(23)]),
            v.description('Rail-to-rail width'),
          ),
        ),
      }),
    )
    .output(RackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRacksIdElevation: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        q: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        face: v.optional(v.picklist(['front', 'rear']), 'front'),
        render: v.optional(v.picklist(['json', 'svg']), 'json'),
        unit_width: v.optional(v.pipe(v.number(), v.integer()), 220),
        unit_height: v.optional(v.pipe(v.number(), v.integer()), 22),
        legend_width: v.optional(v.pipe(v.number(), v.integer()), 30),
        exclude: v.optional(v.pipe(v.number(), v.integer())),
        expand_devices: v.optional(v.boolean(), true),
        include_images: v.optional(v.boolean(), true),
      }),
    )
    .output(v.array(RackUnitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRearPortTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          type: v.string(),
          positions: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          type__n: v.string(),
          positions__n: v.string(),
          positions__lte: v.string(),
          positions__lt: v.string(),
          positions__gte: v.string(),
          positions__gt: v.string(),
          devicetype_id__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(RearPortTemplateSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(RearPortTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRearPortTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        device_type: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64))),
        type: v.picklist([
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
  deleteDcimRearPortTemplatesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimRearPortTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        device_type: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64))),
        type: v.picklist([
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          type: v.string(),
          positions: v.string(),
          description: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          device_id: v.string(),
          device: v.string(),
          tag: v.string(),
          cabled: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          type__n: v.string(),
          positions__n: v.string(),
          positions__lte: v.string(),
          positions__lt: v.string(),
          positions__gte: v.string(),
          positions__gt: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          tag__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(RearPortSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(RearPortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRearPortsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cable: v.optional(NestedCableSchema),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64))),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.picklist([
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
  deleteDcimRearPortsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimRearPortsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cable: v.optional(NestedCableSchema),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64))),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.picklist([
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(RearPortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRegions: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          description: v.string(),
          q: v.string(),
          parent_id: v.string(),
          parent: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          parent_id__n: v.string(),
          parent__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(RegionSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(RegionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRegionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        site_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(RegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRegionsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimRegionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        site_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(RegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimSites: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          facility: v.string(),
          asn: v.string(),
          latitude: v.string(),
          longitude: v.string(),
          contact_name: v.string(),
          contact_phone: v.string(),
          contact_email: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          last_updated: v.string(),
          last_updated__gte: v.string(),
          last_updated__lte: v.string(),
          q: v.string(),
          status: v.string(),
          region_id: v.string(),
          region: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          facility__n: v.string(),
          facility__ic: v.string(),
          facility__nic: v.string(),
          facility__iew: v.string(),
          facility__niew: v.string(),
          facility__isw: v.string(),
          facility__nisw: v.string(),
          facility__ie: v.string(),
          facility__nie: v.string(),
          asn__n: v.string(),
          asn__lte: v.string(),
          asn__lt: v.string(),
          asn__gte: v.string(),
          asn__gt: v.string(),
          latitude__n: v.string(),
          latitude__lte: v.string(),
          latitude__lt: v.string(),
          latitude__gte: v.string(),
          latitude__gt: v.string(),
          longitude__n: v.string(),
          longitude__lte: v.string(),
          longitude__lt: v.string(),
          longitude__gte: v.string(),
          longitude__gt: v.string(),
          contact_name__n: v.string(),
          contact_name__ic: v.string(),
          contact_name__nic: v.string(),
          contact_name__iew: v.string(),
          contact_name__niew: v.string(),
          contact_name__isw: v.string(),
          contact_name__nisw: v.string(),
          contact_name__ie: v.string(),
          contact_name__nie: v.string(),
          contact_phone__n: v.string(),
          contact_phone__ic: v.string(),
          contact_phone__nic: v.string(),
          contact_phone__iew: v.string(),
          contact_phone__niew: v.string(),
          contact_phone__isw: v.string(),
          contact_phone__nisw: v.string(),
          contact_phone__ie: v.string(),
          contact_phone__nie: v.string(),
          contact_email__n: v.string(),
          contact_email__ic: v.string(),
          contact_email__nic: v.string(),
          contact_email__iew: v.string(),
          contact_email__niew: v.string(),
          contact_email__isw: v.string(),
          contact_email__nisw: v.string(),
          contact_email__ie: v.string(),
          contact_email__nie: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          status__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          tag__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(SiteSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimSitesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        asn: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295))),
            v.description('32-bit autonomous system number'),
          ),
        ),
        circuit_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        comments: v.optional(v.string()),
        contact_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        contact_name: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        contact_phone: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        facility: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Local facility ID or description'),
          ),
        ),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        latitude: v.optional(
          v.pipe(v.nullable(v.string()), v.description('GPS coordinate (latitude)')),
        ),
        longitude: v.optional(
          v.pipe(v.nullable(v.string()), v.description('GPS coordinate (longitude)')),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        physical_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        prefix_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        rack_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        region: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        shipping_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        status: v.optional(v.picklist(['active', 'planned', 'retired'])),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        time_zone: v.optional(v.string()),
        virtualmachine_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        vlan_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimSitesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimSitesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        asn: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295))),
            v.description('32-bit autonomous system number'),
          ),
        ),
        circuit_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        comments: v.optional(v.string()),
        contact_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        contact_name: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        contact_phone: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        facility: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Local facility ID or description'),
          ),
        ),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        latitude: v.optional(
          v.pipe(v.nullable(v.string()), v.description('GPS coordinate (latitude)')),
        ),
        longitude: v.optional(
          v.pipe(v.nullable(v.string()), v.description('GPS coordinate (longitude)')),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        physical_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        prefix_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        rack_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        region: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        shipping_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        status: v.optional(v.picklist(['active', 'planned', 'retired'])),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        time_zone: v.optional(v.string()),
        virtualmachine_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        vlan_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimSitesIdGraphs: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimVirtualChassis: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          domain: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          domain__n: v.string(),
          domain__ic: v.string(),
          domain__nic: v.string(),
          domain__iew: v.string(),
          domain__niew: v.string(),
          domain__isw: v.string(),
          domain__nisw: v.string(),
          domain__ie: v.string(),
          domain__nie: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          tag__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(VirtualChassisSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(VirtualChassisSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimVirtualChassisId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        domain: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
        master: v.pipe(v.number(), v.integer()),
        member_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      }),
    )
    .output(VirtualChassisSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimVirtualChassisId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimVirtualChassisId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        domain: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
        master: v.pipe(v.number(), v.integer()),
        member_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      }),
    )
    .output(VirtualChassisSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
