import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CableSchema,
  CableTerminationSchema,
  ConsolePortSchema,
  ConsolePortTemplateSchema,
  ConsoleServerPortSchema,
  ConsoleServerPortTemplateSchema,
  DeviceBaySchema,
  DeviceBayTemplateSchema,
  DeviceNAPALMSchema,
  DeviceRoleSchema,
  DeviceSchema,
  DeviceTypeSchema,
  DeviceWithConfigContextSchema,
  FrontPortSchema,
  FrontPortTemplateSchema,
  GenericObjectSchema,
  InterfaceSchema,
  InterfaceTemplateSchema,
  InventoryItemRoleSchema,
  InventoryItemSchema,
  InventoryItemTemplateSchema,
  LocationSchema,
  ManufacturerSchema,
  ModuleBaySchema,
  ModuleBayTemplateSchema,
  ModuleSchema,
  ModuleTypeSchema,
  NestedCableSchema,
  NestedDeviceSchema,
  NestedTagSchema,
  PlatformSchema,
  PowerFeedSchema,
  PowerOutletSchema,
  PowerOutletTemplateSchema,
  PowerPanelSchema,
  PowerPortSchema,
  PowerPortTemplateSchema,
  RackReservationSchema,
  RackRoleSchema,
  RackSchema,
  RackUnitSchema,
  RearPortSchema,
  RearPortTemplateSchema,
  RegionSchema,
  SiteGroupSchema,
  SiteSchema,
  VirtualChassisSchema,
  VirtualDeviceContextSchema,
  WritableCableSchema,
  WritableConsolePortSchema,
  WritableConsolePortTemplateSchema,
  WritableConsoleServerPortSchema,
  WritableConsoleServerPortTemplateSchema,
  WritableDeviceBaySchema,
  WritableDeviceBayTemplateSchema,
  WritableDeviceTypeSchema,
  WritableDeviceWithConfigContextSchema,
  WritableFrontPortSchema,
  WritableFrontPortTemplateSchema,
  WritableInterfaceSchema,
  WritableInterfaceTemplateSchema,
  WritableInventoryItemSchema,
  WritableInventoryItemTemplateSchema,
  WritableLocationSchema,
  WritableModuleBaySchema,
  WritableModuleBayTemplateSchema,
  WritableModuleSchema,
  WritableModuleTypeSchema,
  WritablePlatformSchema,
  WritablePowerFeedSchema,
  WritablePowerOutletSchema,
  WritablePowerOutletTemplateSchema,
  WritablePowerPanelSchema,
  WritablePowerPortSchema,
  WritablePowerPortTemplateSchema,
  WritableRackReservationSchema,
  WritableRackSchema,
  WritableRearPortSchema,
  WritableRearPortTemplateSchema,
  WritableRegionSchema,
  WritableSiteGroupSchema,
  WritableSiteSchema,
  WritableVirtualChassisSchema,
  WritableVirtualDeviceContextSchema,
} from '../components'

const t = initTRPC.create()

export const dcimRouter = t.router({
  getDcimCableTerminations: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          cable: v.string(),
          cable_end: v.string(),
          termination_type: v.string(),
          termination_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          cable__n: v.string(),
          cable_end__n: v.string(),
          termination_type__n: v.string(),
          termination_id__n: v.string(),
          termination_id__lte: v.string(),
          termination_id__lt: v.string(),
          termination_id__gte: v.string(),
          termination_id__gt: v.string(),
          ordering: v.string(),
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
        results: v.array(CableTerminationSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimCableTerminations: t.procedure
    .input(CableTerminationSchema)
    .output(CableTerminationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimCableTerminations: t.procedure
    .input(CableTerminationSchema)
    .output(CableTerminationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimCableTerminations: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimCableTerminations: t.procedure
    .input(CableTerminationSchema)
    .output(CableTerminationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimCableTerminationsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(CableTerminationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimCableTerminationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cable: v.pipe(v.number(), v.integer()),
        cable_end: v.picklist(['A', 'B']),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        termination: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
        termination_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
        termination_type: v.string(),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(CableTerminationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimCableTerminationsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimCableTerminationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cable: v.pipe(v.number(), v.integer()),
        cable_end: v.picklist(['A', 'B']),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        termination: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
        termination_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
        termination_type: v.string(),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(CableTerminationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimCables: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          label: v.string(),
          length: v.string(),
          length_unit: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          termination_a_type: v.string(),
          termination_a_id: v.string(),
          termination_b_type: v.string(),
          termination_b_id: v.string(),
          type: v.string(),
          status: v.string(),
          color: v.string(),
          device_id: v.string(),
          device: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          location_id: v.string(),
          location: v.string(),
          site_id: v.string(),
          site: v.string(),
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
          label__empty: v.string(),
          length__n: v.string(),
          length__lte: v.string(),
          length__lt: v.string(),
          length__gte: v.string(),
          length__gt: v.string(),
          length_unit__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          termination_a_type__n: v.string(),
          termination_a_id__n: v.string(),
          termination_a_id__lte: v.string(),
          termination_a_id__lt: v.string(),
          termination_a_id__gte: v.string(),
          termination_a_id__gt: v.string(),
          termination_b_type__n: v.string(),
          termination_b_id__n: v.string(),
          termination_b_id__lte: v.string(),
          termination_b_id__lt: v.string(),
          termination_b_id__gte: v.string(),
          termination_b_id__gt: v.string(),
          type__n: v.string(),
          status__n: v.string(),
          color__n: v.string(),
          ordering: v.string(),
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
  putDcimCables: t.procedure
    .input(WritableCableSchema)
    .output(CableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimCables: t.procedure
    .input(WritableCableSchema)
    .output(CableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimCables: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimCables: t.procedure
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
        a_terminations: v.optional(v.array(GenericObjectSchema)),
        b_terminations: v.optional(v.array(GenericObjectSchema)),
        color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        length: v.optional(v.nullable(v.number())),
        length_unit: v.optional(v.picklist(['km', 'm', 'cm', 'mi', 'ft', 'in'])),
        status: v.optional(v.picklist(['connected', 'planned', 'decommissioning'])),
        tags: v.optional(v.array(NestedTagSchema)),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        type: v.optional(
          v.picklist([
            'cat3',
            'cat5',
            'cat5e',
            'cat6',
            'cat6a',
            'cat7',
            'cat7a',
            'cat8',
            'dac-active',
            'dac-passive',
            'mrj21-trunk',
            'coaxial',
            'mmf',
            'mmf-om1',
            'mmf-om2',
            'mmf-om3',
            'mmf-om4',
            'mmf-om5',
            'smf',
            'smf-os1',
            'smf-os2',
            'aoc',
            'power',
          ]),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        a_terminations: v.optional(v.array(GenericObjectSchema)),
        b_terminations: v.optional(v.array(GenericObjectSchema)),
        color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        length: v.optional(v.nullable(v.number())),
        length_unit: v.optional(v.picklist(['km', 'm', 'cm', 'mi', 'ft', 'in'])),
        status: v.optional(v.picklist(['connected', 'planned', 'decommissioning'])),
        tags: v.optional(v.array(NestedTagSchema)),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        type: v.optional(
          v.picklist([
            'cat3',
            'cat5',
            'cat5e',
            'cat6',
            'cat6a',
            'cat7',
            'cat7a',
            'cat8',
            'dac-active',
            'dac-passive',
            'mrj21-trunk',
            'coaxial',
            'mmf',
            'mmf-om1',
            'mmf-om2',
            'mmf-om3',
            'mmf-om4',
            'mmf-om5',
            'smf',
            'smf-os1',
            'smf-os2',
            'aoc',
            'power',
          ]),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
  getDcimConsolePortTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          type: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          moduletype_id: v.string(),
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
          name__empty: v.string(),
          type__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          devicetype_id__n: v.string(),
          moduletype_id__n: v.string(),
          ordering: v.string(),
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
  putDcimConsolePortTemplates: t.procedure
    .input(WritableConsolePortTemplateSchema)
    .output(ConsolePortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimConsolePortTemplates: t.procedure
    .input(WritableConsolePortTemplateSchema)
    .output(ConsolePortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimConsolePortTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimConsolePortTemplates: t.procedure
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        ),
        type: v.optional(
          v.picklist([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'mini-din-8',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'usb-micro-ab',
            'other',
          ]),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        ),
        type: v.optional(
          v.picklist([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'mini-din-8',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'usb-micro-ab',
            'other',
          ]),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
          label: v.string(),
          description: v.string(),
          cable_end: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis: v.string(),
          module_id: v.string(),
          created: v.string(),
          last_updated: v.string(),
          tag: v.string(),
          cabled: v.string(),
          occupied: v.string(),
          connected: v.string(),
          type: v.string(),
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
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          cable_end__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          rack_id__n: v.string(),
          rack__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_chassis_id__n: v.string(),
          virtual_chassis__n: v.string(),
          module_id__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          type__n: v.string(),
          ordering: v.string(),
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
  putDcimConsolePorts: t.procedure
    .input(WritableConsolePortSchema)
    .output(ConsolePortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimConsolePorts: t.procedure
    .input(WritableConsolePortSchema)
    .output(ConsolePortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimConsolePorts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimConsolePorts: t.procedure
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
        _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        cable: v.optional(NestedCableSchema),
        cable_end: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
        ),
        connected_endpoints: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoints_reachable: v.optional(
          v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        ),
        connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description('\nReturn the appropriate serializer for the link termination model.\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        mark_connected: v.optional(
          v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
        ),
        module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        speed: v.optional(
          v.pipe(
            v.nullable(
              v.union([
                v.literal(1200),
                v.literal(2400),
                v.literal(4800),
                v.literal(9600),
                v.literal(19200),
                v.literal(38400),
                v.literal(57600),
                v.literal(115200),
              ]),
            ),
            v.description('Port speed in bits per second'),
          ),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        type: v.optional(
          v.pipe(
            v.picklist([
              'de-9',
              'db-25',
              'rj-11',
              'rj-12',
              'rj-45',
              'mini-din-8',
              'usb-a',
              'usb-b',
              'usb-c',
              'usb-mini-a',
              'usb-mini-b',
              'usb-micro-a',
              'usb-micro-b',
              'usb-micro-ab',
              'other',
            ]),
            v.description('Physical port type'),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        cable: v.optional(NestedCableSchema),
        cable_end: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
        ),
        connected_endpoints: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoints_reachable: v.optional(
          v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        ),
        connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description('\nReturn the appropriate serializer for the link termination model.\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        mark_connected: v.optional(
          v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
        ),
        module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        speed: v.optional(
          v.pipe(
            v.nullable(
              v.union([
                v.literal(1200),
                v.literal(2400),
                v.literal(4800),
                v.literal(9600),
                v.literal(19200),
                v.literal(38400),
                v.literal(57600),
                v.literal(115200),
              ]),
            ),
            v.description('Port speed in bits per second'),
          ),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        type: v.optional(
          v.pipe(
            v.picklist([
              'de-9',
              'db-25',
              'rj-11',
              'rj-12',
              'rj-45',
              'mini-din-8',
              'usb-a',
              'usb-b',
              'usb-c',
              'usb-mini-a',
              'usb-mini-b',
              'usb-micro-a',
              'usb-micro-b',
              'usb-micro-ab',
              'other',
            ]),
            v.description('Physical port type'),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          moduletype_id: v.string(),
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
          name__empty: v.string(),
          type__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          devicetype_id__n: v.string(),
          moduletype_id__n: v.string(),
          ordering: v.string(),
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
  putDcimConsoleServerPortTemplates: t.procedure
    .input(WritableConsoleServerPortTemplateSchema)
    .output(ConsoleServerPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimConsoleServerPortTemplates: t.procedure
    .input(WritableConsoleServerPortTemplateSchema)
    .output(ConsoleServerPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimConsoleServerPortTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimConsoleServerPortTemplates: t.procedure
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        ),
        type: v.optional(
          v.picklist([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'mini-din-8',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'usb-micro-ab',
            'other',
          ]),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        ),
        type: v.optional(
          v.picklist([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'mini-din-8',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'usb-micro-ab',
            'other',
          ]),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
          label: v.string(),
          description: v.string(),
          cable_end: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis: v.string(),
          module_id: v.string(),
          created: v.string(),
          last_updated: v.string(),
          tag: v.string(),
          cabled: v.string(),
          occupied: v.string(),
          connected: v.string(),
          type: v.string(),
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
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          cable_end__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          rack_id__n: v.string(),
          rack__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_chassis_id__n: v.string(),
          virtual_chassis__n: v.string(),
          module_id__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          type__n: v.string(),
          ordering: v.string(),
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
  putDcimConsoleServerPorts: t.procedure
    .input(WritableConsoleServerPortSchema)
    .output(ConsoleServerPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimConsoleServerPorts: t.procedure
    .input(WritableConsoleServerPortSchema)
    .output(ConsoleServerPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimConsoleServerPorts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimConsoleServerPorts: t.procedure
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
        _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        cable: v.optional(NestedCableSchema),
        cable_end: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
        ),
        connected_endpoints: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoints_reachable: v.optional(
          v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        ),
        connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description('\nReturn the appropriate serializer for the link termination model.\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        mark_connected: v.optional(
          v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
        ),
        module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        speed: v.optional(
          v.pipe(
            v.nullable(
              v.union([
                v.literal(1200),
                v.literal(2400),
                v.literal(4800),
                v.literal(9600),
                v.literal(19200),
                v.literal(38400),
                v.literal(57600),
                v.literal(115200),
              ]),
            ),
            v.description('Port speed in bits per second'),
          ),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        type: v.optional(
          v.pipe(
            v.picklist([
              'de-9',
              'db-25',
              'rj-11',
              'rj-12',
              'rj-45',
              'mini-din-8',
              'usb-a',
              'usb-b',
              'usb-c',
              'usb-mini-a',
              'usb-mini-b',
              'usb-micro-a',
              'usb-micro-b',
              'usb-micro-ab',
              'other',
            ]),
            v.description('Physical port type'),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        cable: v.optional(NestedCableSchema),
        cable_end: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
        ),
        connected_endpoints: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoints_reachable: v.optional(
          v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        ),
        connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description('\nReturn the appropriate serializer for the link termination model.\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        mark_connected: v.optional(
          v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
        ),
        module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        speed: v.optional(
          v.pipe(
            v.nullable(
              v.union([
                v.literal(1200),
                v.literal(2400),
                v.literal(4800),
                v.literal(9600),
                v.literal(19200),
                v.literal(38400),
                v.literal(57600),
                v.literal(115200),
              ]),
            ),
            v.description('Port speed in bits per second'),
          ),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        type: v.optional(
          v.pipe(
            v.picklist([
              'de-9',
              'db-25',
              'rj-11',
              'rj-12',
              'rj-45',
              'mini-din-8',
              'usb-a',
              'usb-b',
              'usb-c',
              'usb-mini-a',
              'usb-mini-b',
              'usb-micro-a',
              'usb-micro-b',
              'usb-micro-ab',
              'other',
            ]),
            v.description('Physical port type'),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
          created: v.string(),
          last_updated: v.string(),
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
          name__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          devicetype_id__n: v.string(),
          ordering: v.string(),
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
  putDcimDeviceBayTemplates: t.procedure
    .input(WritableDeviceBayTemplateSchema)
    .output(DeviceBayTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimDeviceBayTemplates: t.procedure
    .input(WritableDeviceBayTemplateSchema)
    .output(DeviceBayTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDeviceBayTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimDeviceBayTemplates: t.procedure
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_type: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_type: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
          label: v.string(),
          description: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis: v.string(),
          created: v.string(),
          last_updated: v.string(),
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
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          rack_id__n: v.string(),
          rack__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_chassis_id__n: v.string(),
          virtual_chassis__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          ordering: v.string(),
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
  putDcimDeviceBays: t.procedure
    .input(WritableDeviceBaySchema)
    .output(DeviceBaySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimDeviceBays: t.procedure
    .input(WritableDeviceBaySchema)
    .output(DeviceBaySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDeviceBays: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimDeviceBays: t.procedure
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        installed_device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        installed_device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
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
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          color__n: v.string(),
          color__ic: v.string(),
          color__nic: v.string(),
          color__iew: v.string(),
          color__niew: v.string(),
          color__isw: v.string(),
          color__nisw: v.string(),
          color__ie: v.string(),
          color__nie: v.string(),
          color__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          ordering: v.string(),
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
  putDcimDeviceRoles: t.procedure
    .input(DeviceRoleSchema)
    .output(DeviceRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimDeviceRoles: t.procedure
    .input(DeviceRoleSchema)
    .output(DeviceRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDeviceRoles: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimDeviceRoles: t.procedure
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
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
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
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
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
          airflow: v.string(),
          weight: v.string(),
          weight_unit: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          manufacturer_id: v.string(),
          manufacturer: v.string(),
          has_front_image: v.string(),
          has_rear_image: v.string(),
          console_ports: v.string(),
          console_server_ports: v.string(),
          power_ports: v.string(),
          power_outlets: v.string(),
          interfaces: v.string(),
          pass_through_ports: v.string(),
          module_bays: v.string(),
          device_bays: v.string(),
          inventory_items: v.string(),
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
          model__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          part_number__n: v.string(),
          part_number__ic: v.string(),
          part_number__nic: v.string(),
          part_number__iew: v.string(),
          part_number__niew: v.string(),
          part_number__isw: v.string(),
          part_number__nisw: v.string(),
          part_number__ie: v.string(),
          part_number__nie: v.string(),
          part_number__empty: v.string(),
          u_height__n: v.string(),
          u_height__lte: v.string(),
          u_height__lt: v.string(),
          u_height__gte: v.string(),
          u_height__gt: v.string(),
          subdevice_role__n: v.string(),
          airflow__n: v.string(),
          weight__n: v.string(),
          weight__lte: v.string(),
          weight__lt: v.string(),
          weight__gte: v.string(),
          weight__gt: v.string(),
          weight_unit__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          manufacturer_id__n: v.string(),
          manufacturer__n: v.string(),
          ordering: v.string(),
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
  putDcimDeviceTypes: t.procedure
    .input(WritableDeviceTypeSchema)
    .output(DeviceTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimDeviceTypes: t.procedure
    .input(WritableDeviceTypeSchema)
    .output(DeviceTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDeviceTypes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimDeviceTypes: t.procedure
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
        airflow: v.optional(
          v.picklist([
            'front-to-rear',
            'rear-to-front',
            'left-to-right',
            'right-to-left',
            'side-to-rear',
            'passive',
            'mixed',
          ]),
        ),
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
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
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        front_image: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        ),
        is_full_depth: v.optional(
          v.pipe(v.boolean(), v.description('Device consumes both front and rear rack faces')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        manufacturer: v.pipe(v.number(), v.integer()),
        model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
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
          v.maxCodePoints(100),
        ),
        subdevice_role: v.optional(
          v.pipe(
            v.picklist(['parent', 'child']),
            v.description(
              'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
            ),
          ),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        u_height: v.optional(v.pipe(v.number(), v.minValue(0)), 1),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        weight: v.optional(v.nullable(v.number())),
        weight_unit: v.optional(v.picklist(['kg', 'g', 'lb', 'oz'])),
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
        airflow: v.optional(
          v.picklist([
            'front-to-rear',
            'rear-to-front',
            'left-to-right',
            'right-to-left',
            'side-to-rear',
            'passive',
            'mixed',
          ]),
        ),
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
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
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        front_image: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        ),
        is_full_depth: v.optional(
          v.pipe(v.boolean(), v.description('Device consumes both front and rear rack faces')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        manufacturer: v.pipe(v.number(), v.integer()),
        model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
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
          v.maxCodePoints(100),
        ),
        subdevice_role: v.optional(
          v.pipe(
            v.picklist(['parent', 'child']),
            v.description(
              'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
            ),
          ),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        u_height: v.optional(v.pipe(v.number(), v.minValue(0)), 1),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        weight: v.optional(v.nullable(v.number())),
        weight_unit: v.optional(v.picklist(['kg', 'g', 'lb', 'oz'])),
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
          asset_tag: v.string(),
          face: v.string(),
          position: v.string(),
          airflow: v.string(),
          vc_position: v.string(),
          vc_priority: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          contact: v.string(),
          contact_role: v.string(),
          contact_group: v.string(),
          local_context_data: v.string(),
          manufacturer_id: v.string(),
          manufacturer: v.string(),
          device_type: v.string(),
          device_type_id: v.string(),
          role_id: v.string(),
          role: v.string(),
          parent_device_id: v.string(),
          platform_id: v.string(),
          platform: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          rack_id: v.string(),
          cluster_id: v.string(),
          model: v.string(),
          name: v.string(),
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
          module_bays: v.string(),
          device_bays: v.string(),
          primary_ip4_id: v.string(),
          primary_ip6_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          asset_tag__n: v.string(),
          asset_tag__ic: v.string(),
          asset_tag__nic: v.string(),
          asset_tag__iew: v.string(),
          asset_tag__niew: v.string(),
          asset_tag__isw: v.string(),
          asset_tag__nisw: v.string(),
          asset_tag__ie: v.string(),
          asset_tag__nie: v.string(),
          asset_tag__empty: v.string(),
          face__n: v.string(),
          position__n: v.string(),
          position__lte: v.string(),
          position__lt: v.string(),
          position__gte: v.string(),
          position__gt: v.string(),
          airflow__n: v.string(),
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
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          contact__n: v.string(),
          contact_role__n: v.string(),
          contact_group__n: v.string(),
          manufacturer_id__n: v.string(),
          manufacturer__n: v.string(),
          device_type__n: v.string(),
          device_type_id__n: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          parent_device_id__n: v.string(),
          platform_id__n: v.string(),
          platform__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          rack_id__n: v.string(),
          cluster_id__n: v.string(),
          model__n: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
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
          serial__n: v.string(),
          serial__ic: v.string(),
          serial__nic: v.string(),
          serial__iew: v.string(),
          serial__niew: v.string(),
          serial__isw: v.string(),
          serial__nisw: v.string(),
          serial__ie: v.string(),
          serial__nie: v.string(),
          serial__empty: v.string(),
          virtual_chassis_id__n: v.string(),
          primary_ip4_id__n: v.string(),
          primary_ip6_id__n: v.string(),
          ordering: v.string(),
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
  putDcimDevices: t.procedure
    .input(WritableDeviceWithConfigContextSchema)
    .output(DeviceWithConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimDevices: t.procedure
    .input(WritableDeviceWithConfigContextSchema)
    .output(DeviceWithConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDevices: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimDevices: t.procedure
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
        airflow: v.optional(
          v.picklist([
            'front-to-rear',
            'rear-to-front',
            'left-to-right',
            'right-to-left',
            'side-to-rear',
            'passive',
            'mixed',
          ]),
        ),
        asset_tag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('A unique tag used to identify this device'),
          ),
        ),
        cluster: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        comments: v.optional(v.string()),
        config_context: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_role: v.pipe(v.number(), v.integer()),
        device_type: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        face: v.optional(v.picklist(['front', 'rear'])),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        local_context_data: v.optional(v.nullable(v.object({}))),
        location: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(64)))),
        parent_device: v.optional(NestedDeviceSchema),
        platform: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        position: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0.5)))),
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
        tags: v.optional(v.array(NestedTagSchema)),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        airflow: v.optional(
          v.picklist([
            'front-to-rear',
            'rear-to-front',
            'left-to-right',
            'right-to-left',
            'side-to-rear',
            'passive',
            'mixed',
          ]),
        ),
        asset_tag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('A unique tag used to identify this device'),
          ),
        ),
        cluster: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        comments: v.optional(v.string()),
        config_context: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_role: v.pipe(v.number(), v.integer()),
        device_type: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        face: v.optional(v.picklist(['front', 'rear'])),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        local_context_data: v.optional(v.nullable(v.object({}))),
        location: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(64)))),
        parent_device: v.optional(NestedDeviceSchema),
        platform: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        position: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0.5)))),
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
        tags: v.optional(v.array(NestedTagSchema)),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
          color: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          moduletype_id: v.string(),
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
          name__empty: v.string(),
          type__n: v.string(),
          color__n: v.string(),
          color__ic: v.string(),
          color__nic: v.string(),
          color__iew: v.string(),
          color__niew: v.string(),
          color__isw: v.string(),
          color__nisw: v.string(),
          color__ie: v.string(),
          color__nie: v.string(),
          color__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          devicetype_id__n: v.string(),
          moduletype_id__n: v.string(),
          ordering: v.string(),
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
  putDcimFrontPortTemplates: t.procedure
    .input(WritableFrontPortTemplateSchema)
    .output(FrontPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimFrontPortTemplates: t.procedure
    .input(WritableFrontPortTemplateSchema)
    .output(FrontPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimFrontPortTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimFrontPortTemplates: t.procedure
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
        color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        ),
        rear_port: v.pipe(v.number(), v.integer()),
        rear_port_position: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024)),
        ),
        type: v.picklist([
          '8p8c',
          '8p6c',
          '8p4c',
          '8p2c',
          '6p6c',
          '6p4c',
          '6p2c',
          '4p4c',
          '4p2c',
          'gg45',
          'tera-4p',
          'tera-2p',
          'tera-1p',
          '110-punch',
          'bnc',
          'f',
          'n',
          'mrj21',
          'fc',
          'lc',
          'lc-pc',
          'lc-upc',
          'lc-apc',
          'lsh',
          'lsh-pc',
          'lsh-upc',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-pc',
          'sc-upc',
          'sc-apc',
          'st',
          'cs',
          'sn',
          'sma-905',
          'sma-906',
          'urm-p2',
          'urm-p4',
          'urm-p8',
          'splice',
          'other',
        ]),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        ),
        rear_port: v.pipe(v.number(), v.integer()),
        rear_port_position: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024)),
        ),
        type: v.picklist([
          '8p8c',
          '8p6c',
          '8p4c',
          '8p2c',
          '6p6c',
          '6p4c',
          '6p2c',
          '4p4c',
          '4p2c',
          'gg45',
          'tera-4p',
          'tera-2p',
          'tera-1p',
          '110-punch',
          'bnc',
          'f',
          'n',
          'mrj21',
          'fc',
          'lc',
          'lc-pc',
          'lc-upc',
          'lc-apc',
          'lsh',
          'lsh-pc',
          'lsh-upc',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-pc',
          'sc-upc',
          'sc-apc',
          'st',
          'cs',
          'sn',
          'sma-905',
          'sma-906',
          'urm-p2',
          'urm-p4',
          'urm-p8',
          'splice',
          'other',
        ]),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
          label: v.string(),
          type: v.string(),
          color: v.string(),
          description: v.string(),
          cable_end: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis: v.string(),
          module_id: v.string(),
          created: v.string(),
          last_updated: v.string(),
          tag: v.string(),
          cabled: v.string(),
          occupied: v.string(),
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
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          type__n: v.string(),
          color__n: v.string(),
          color__ic: v.string(),
          color__nic: v.string(),
          color__iew: v.string(),
          color__niew: v.string(),
          color__isw: v.string(),
          color__nisw: v.string(),
          color__ie: v.string(),
          color__nie: v.string(),
          color__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          cable_end__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          rack_id__n: v.string(),
          rack__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_chassis_id__n: v.string(),
          virtual_chassis__n: v.string(),
          module_id__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          ordering: v.string(),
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
  putDcimFrontPorts: t.procedure
    .input(WritableFrontPortSchema)
    .output(FrontPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimFrontPorts: t.procedure
    .input(WritableFrontPortSchema)
    .output(FrontPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimFrontPorts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimFrontPorts: t.procedure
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
        _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        cable: v.optional(NestedCableSchema),
        cable_end: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
        ),
        color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description('\nReturn the appropriate serializer for the link termination model.\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        mark_connected: v.optional(
          v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
        ),
        module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        rear_port: v.pipe(v.number(), v.integer()),
        rear_port_position: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024)),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        type: v.picklist([
          '8p8c',
          '8p6c',
          '8p4c',
          '8p2c',
          '6p6c',
          '6p4c',
          '6p2c',
          '4p4c',
          '4p2c',
          'gg45',
          'tera-4p',
          'tera-2p',
          'tera-1p',
          '110-punch',
          'bnc',
          'f',
          'n',
          'mrj21',
          'fc',
          'lc',
          'lc-pc',
          'lc-upc',
          'lc-apc',
          'lsh',
          'lsh-pc',
          'lsh-upc',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-pc',
          'sc-upc',
          'sc-apc',
          'st',
          'cs',
          'sn',
          'sma-905',
          'sma-906',
          'urm-p2',
          'urm-p4',
          'urm-p8',
          'splice',
          'other',
        ]),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        cable: v.optional(NestedCableSchema),
        cable_end: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
        ),
        color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description('\nReturn the appropriate serializer for the link termination model.\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        mark_connected: v.optional(
          v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
        ),
        module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        rear_port: v.pipe(v.number(), v.integer()),
        rear_port_position: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024)),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        type: v.picklist([
          '8p8c',
          '8p6c',
          '8p4c',
          '8p2c',
          '6p6c',
          '6p4c',
          '6p2c',
          '4p4c',
          '4p2c',
          'gg45',
          'tera-4p',
          'tera-2p',
          'tera-1p',
          '110-punch',
          'bnc',
          'f',
          'n',
          'mrj21',
          'fc',
          'lc',
          'lc-pc',
          'lc-upc',
          'lc-apc',
          'lsh',
          'lsh-pc',
          'lsh-upc',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-pc',
          'sc-upc',
          'sc-apc',
          'st',
          'cs',
          'sn',
          'sma-905',
          'sma-906',
          'urm-p2',
          'urm-p4',
          'urm-p8',
          'splice',
          'other',
        ]),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(FrontPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimFrontPortsIdPaths: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(FrontPortSchema)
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
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          moduletype_id: v.string(),
          poe_mode: v.string(),
          poe_type: v.string(),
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
          name__empty: v.string(),
          type__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          devicetype_id__n: v.string(),
          moduletype_id__n: v.string(),
          poe_mode__n: v.string(),
          poe_type__n: v.string(),
          ordering: v.string(),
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
  putDcimInterfaceTemplates: t.procedure
    .input(WritableInterfaceTemplateSchema)
    .output(InterfaceTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimInterfaceTemplates: t.procedure
    .input(WritableInterfaceTemplateSchema)
    .output(InterfaceTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInterfaceTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimInterfaceTemplates: t.procedure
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        mgmt_only: v.optional(v.boolean()),
        module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        ),
        poe_mode: v.optional(v.picklist(['pd', 'pse'])),
        poe_type: v.optional(
          v.picklist([
            'type1-ieee802.3af',
            'type2-ieee802.3at',
            'type2-ieee802.3az',
            'type3-ieee802.3bt',
            'type4-ieee802.3bt',
            'passive-24v-2pair',
            'passive-24v-4pair',
            'passive-48v-2pair',
            'passive-48v-4pair',
          ]),
        ),
        type: v.picklist([
          'virtual',
          'bridge',
          'lag',
          '100base-fx',
          '100base-lfx',
          '100base-tx',
          '100base-t1',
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
          '50gbase-x-sfp56',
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
          '800gbase-x-qsfpdd',
          '800gbase-x-osfp',
          '1000base-kx',
          '10gbase-kr',
          '10gbase-kx4',
          '25gbase-kr',
          '40gbase-kr4',
          '50gbase-kr',
          '100gbase-kp4',
          '100gbase-kr2',
          '100gbase-kr4',
          'ieee802.11a',
          'ieee802.11g',
          'ieee802.11n',
          'ieee802.11ac',
          'ieee802.11ad',
          'ieee802.11ax',
          'ieee802.11ay',
          'ieee802.15.1',
          'other-wireless',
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
          '64gfc-qsfpp',
          '128gfc-qsfp28',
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
          'xdsl',
          'docsis',
          'gpon',
          'xg-pon',
          'xgs-pon',
          'ng-pon2',
          'epon',
          '10g-epon',
          'cisco-stackwise',
          'cisco-stackwise-plus',
          'cisco-flexstack',
          'cisco-flexstack-plus',
          'cisco-stackwise-80',
          'cisco-stackwise-160',
          'cisco-stackwise-320',
          'cisco-stackwise-480',
          'cisco-stackwise-1t',
          'juniper-vcp',
          'extreme-summitstack',
          'extreme-summitstack-128',
          'extreme-summitstack-256',
          'extreme-summitstack-512',
          'other',
        ]),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        mgmt_only: v.optional(v.boolean()),
        module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        ),
        poe_mode: v.optional(v.picklist(['pd', 'pse'])),
        poe_type: v.optional(
          v.picklist([
            'type1-ieee802.3af',
            'type2-ieee802.3at',
            'type2-ieee802.3az',
            'type3-ieee802.3bt',
            'type4-ieee802.3bt',
            'passive-24v-2pair',
            'passive-24v-4pair',
            'passive-48v-2pair',
            'passive-48v-4pair',
          ]),
        ),
        type: v.picklist([
          'virtual',
          'bridge',
          'lag',
          '100base-fx',
          '100base-lfx',
          '100base-tx',
          '100base-t1',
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
          '50gbase-x-sfp56',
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
          '800gbase-x-qsfpdd',
          '800gbase-x-osfp',
          '1000base-kx',
          '10gbase-kr',
          '10gbase-kx4',
          '25gbase-kr',
          '40gbase-kr4',
          '50gbase-kr',
          '100gbase-kp4',
          '100gbase-kr2',
          '100gbase-kr4',
          'ieee802.11a',
          'ieee802.11g',
          'ieee802.11n',
          'ieee802.11ac',
          'ieee802.11ad',
          'ieee802.11ax',
          'ieee802.11ay',
          'ieee802.15.1',
          'other-wireless',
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
          '64gfc-qsfpp',
          '128gfc-qsfp28',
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
          'xdsl',
          'docsis',
          'gpon',
          'xg-pon',
          'xgs-pon',
          'ng-pon2',
          'epon',
          '10g-epon',
          'cisco-stackwise',
          'cisco-stackwise-plus',
          'cisco-flexstack',
          'cisco-flexstack-plus',
          'cisco-stackwise-80',
          'cisco-stackwise-160',
          'cisco-stackwise-320',
          'cisco-stackwise-480',
          'cisco-stackwise-1t',
          'juniper-vcp',
          'extreme-summitstack',
          'extreme-summitstack-128',
          'extreme-summitstack-256',
          'extreme-summitstack-512',
          'other',
        ]),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
          label: v.string(),
          type: v.string(),
          enabled: v.string(),
          mtu: v.string(),
          mgmt_only: v.string(),
          poe_mode: v.string(),
          poe_type: v.string(),
          mode: v.string(),
          rf_role: v.string(),
          rf_channel: v.string(),
          rf_channel_frequency: v.string(),
          rf_channel_width: v.string(),
          tx_power: v.string(),
          description: v.string(),
          cable_end: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis: v.string(),
          module_id: v.string(),
          created: v.string(),
          last_updated: v.string(),
          tag: v.string(),
          cabled: v.string(),
          occupied: v.string(),
          connected: v.string(),
          kind: v.string(),
          parent_id: v.string(),
          bridge_id: v.string(),
          lag_id: v.string(),
          speed: v.string(),
          duplex: v.string(),
          mac_address: v.string(),
          wwn: v.string(),
          vlan_id: v.string(),
          vlan: v.string(),
          vrf_id: v.string(),
          vrf: v.string(),
          vdc_id: v.string(),
          vdc_identifier: v.string(),
          vdc: v.string(),
          l2vpn_id: v.string(),
          l2vpn: v.string(),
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
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          type__n: v.string(),
          mtu__n: v.string(),
          mtu__lte: v.string(),
          mtu__lt: v.string(),
          mtu__gte: v.string(),
          mtu__gt: v.string(),
          poe_mode__n: v.string(),
          poe_type__n: v.string(),
          mode__n: v.string(),
          rf_role__n: v.string(),
          rf_channel__n: v.string(),
          rf_channel_frequency__n: v.string(),
          rf_channel_frequency__lte: v.string(),
          rf_channel_frequency__lt: v.string(),
          rf_channel_frequency__gte: v.string(),
          rf_channel_frequency__gt: v.string(),
          rf_channel_width__n: v.string(),
          rf_channel_width__lte: v.string(),
          rf_channel_width__lt: v.string(),
          rf_channel_width__gte: v.string(),
          rf_channel_width__gt: v.string(),
          tx_power__n: v.string(),
          tx_power__lte: v.string(),
          tx_power__lt: v.string(),
          tx_power__gte: v.string(),
          tx_power__gt: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          cable_end__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          rack_id__n: v.string(),
          rack__n: v.string(),
          virtual_chassis_id__n: v.string(),
          virtual_chassis__n: v.string(),
          module_id__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          parent_id__n: v.string(),
          bridge_id__n: v.string(),
          lag_id__n: v.string(),
          speed__n: v.string(),
          speed__lte: v.string(),
          speed__lt: v.string(),
          speed__gte: v.string(),
          speed__gt: v.string(),
          duplex__n: v.string(),
          mac_address__n: v.string(),
          mac_address__ic: v.string(),
          mac_address__nic: v.string(),
          mac_address__iew: v.string(),
          mac_address__niew: v.string(),
          mac_address__isw: v.string(),
          mac_address__nisw: v.string(),
          mac_address__ie: v.string(),
          mac_address__nie: v.string(),
          wwn__n: v.string(),
          wwn__ic: v.string(),
          wwn__nic: v.string(),
          wwn__iew: v.string(),
          wwn__niew: v.string(),
          wwn__isw: v.string(),
          wwn__nisw: v.string(),
          wwn__ie: v.string(),
          wwn__nie: v.string(),
          vrf_id__n: v.string(),
          vrf__n: v.string(),
          vdc_id__n: v.string(),
          vdc_identifier__n: v.string(),
          vdc__n: v.string(),
          l2vpn_id__n: v.string(),
          l2vpn__n: v.string(),
          ordering: v.string(),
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
        results: v.array(InterfaceSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInterfaces: t.procedure
    .input(WritableInterfaceSchema)
    .output(InterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimInterfaces: t.procedure
    .input(WritableInterfaceSchema)
    .output(InterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInterfaces: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimInterfaces: t.procedure
    .input(WritableInterfaceSchema)
    .output(InterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInterfacesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(InterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInterfacesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        bridge: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        cable: v.optional(NestedCableSchema),
        cable_end: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
        ),
        connected_endpoints: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoints_reachable: v.optional(
          v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        ),
        connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        count_fhrp_groups: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        count_ipaddresses: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        duplex: v.optional(v.nullable(v.picklist(['half', 'full', 'auto']))),
        enabled: v.optional(v.boolean()),
        l2vpn_termination: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        lag: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description('\nReturn the appropriate serializer for the link termination model.\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        mac_address: v.optional(v.nullable(v.string())),
        mark_connected: v.optional(
          v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
        ),
        mgmt_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description('This interface is used only for out-of-band management'),
          ),
        ),
        mode: v.optional(v.picklist(['access', 'tagged', 'tagged-all'])),
        module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        mtu: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536))),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        poe_mode: v.optional(v.picklist(['pd', 'pse'])),
        poe_type: v.optional(
          v.picklist([
            'type1-ieee802.3af',
            'type2-ieee802.3at',
            'type2-ieee802.3az',
            'type3-ieee802.3bt',
            'type4-ieee802.3bt',
            'passive-24v-2pair',
            'passive-24v-4pair',
            'passive-48v-2pair',
            'passive-48v-4pair',
          ]),
        ),
        rf_channel: v.optional(
          v.picklist([
            '2.4g-1-2412-22',
            '2.4g-2-2417-22',
            '2.4g-3-2422-22',
            '2.4g-4-2427-22',
            '2.4g-5-2432-22',
            '2.4g-6-2437-22',
            '2.4g-7-2442-22',
            '2.4g-8-2447-22',
            '2.4g-9-2452-22',
            '2.4g-10-2457-22',
            '2.4g-11-2462-22',
            '2.4g-12-2467-22',
            '2.4g-13-2472-22',
            '5g-32-5160-20',
            '5g-34-5170-40',
            '5g-36-5180-20',
            '5g-38-5190-40',
            '5g-40-5200-20',
            '5g-42-5210-80',
            '5g-44-5220-20',
            '5g-46-5230-40',
            '5g-48-5240-20',
            '5g-50-5250-160',
            '5g-52-5260-20',
            '5g-54-5270-40',
            '5g-56-5280-20',
            '5g-58-5290-80',
            '5g-60-5300-20',
            '5g-62-5310-40',
            '5g-64-5320-20',
            '5g-100-5500-20',
            '5g-102-5510-40',
            '5g-104-5520-20',
            '5g-106-5530-80',
            '5g-108-5540-20',
            '5g-110-5550-40',
            '5g-112-5560-20',
            '5g-114-5570-160',
            '5g-116-5580-20',
            '5g-118-5590-40',
            '5g-120-5600-20',
            '5g-122-5610-80',
            '5g-124-5620-20',
            '5g-126-5630-40',
            '5g-128-5640-20',
            '5g-132-5660-20',
            '5g-134-5670-40',
            '5g-136-5680-20',
            '5g-138-5690-80',
            '5g-140-5700-20',
            '5g-142-5710-40',
            '5g-144-5720-20',
            '5g-149-5745-20',
            '5g-151-5755-40',
            '5g-153-5765-20',
            '5g-155-5775-80',
            '5g-157-5785-20',
            '5g-159-5795-40',
            '5g-161-5805-20',
            '5g-163-5815-160',
            '5g-165-5825-20',
            '5g-167-5835-40',
            '5g-169-5845-20',
            '5g-171-5855-80',
            '5g-173-5865-20',
            '5g-175-5875-40',
            '5g-177-5885-20',
            '6g-1-5955-20',
            '6g-3-5965-40',
            '6g-5-5975-20',
            '6g-7-5985-80',
            '6g-9-5995-20',
            '6g-11-6005-40',
            '6g-13-6015-20',
            '6g-15-6025-160',
            '6g-17-6035-20',
            '6g-19-6045-40',
            '6g-21-6055-20',
            '6g-23-6065-80',
            '6g-25-6075-20',
            '6g-27-6085-40',
            '6g-29-6095-20',
            '6g-31-6105-320',
            '6g-33-6115-20',
            '6g-35-6125-40',
            '6g-37-6135-20',
            '6g-39-6145-80',
            '6g-41-6155-20',
            '6g-43-6165-40',
            '6g-45-6175-20',
            '6g-47-6185-160',
            '6g-49-6195-20',
            '6g-51-6205-40',
            '6g-53-6215-20',
            '6g-55-6225-80',
            '6g-57-6235-20',
            '6g-59-6245-40',
            '6g-61-6255-20',
            '6g-65-6275-20',
            '6g-67-6285-40',
            '6g-69-6295-20',
            '6g-71-6305-80',
            '6g-73-6315-20',
            '6g-75-6325-40',
            '6g-77-6335-20',
            '6g-79-6345-160',
            '6g-81-6355-20',
            '6g-83-6365-40',
            '6g-85-6375-20',
            '6g-87-6385-80',
            '6g-89-6395-20',
            '6g-91-6405-40',
            '6g-93-6415-20',
            '6g-95-6425-320',
            '6g-97-6435-20',
            '6g-99-6445-40',
            '6g-101-6455-20',
            '6g-103-6465-80',
            '6g-105-6475-20',
            '6g-107-6485-40',
            '6g-109-6495-20',
            '6g-111-6505-160',
            '6g-113-6515-20',
            '6g-115-6525-40',
            '6g-117-6535-20',
            '6g-119-6545-80',
            '6g-121-6555-20',
            '6g-123-6565-40',
            '6g-125-6575-20',
            '6g-129-6595-20',
            '6g-131-6605-40',
            '6g-133-6615-20',
            '6g-135-6625-80',
            '6g-137-6635-20',
            '6g-139-6645-40',
            '6g-141-6655-20',
            '6g-143-6665-160',
            '6g-145-6675-20',
            '6g-147-6685-40',
            '6g-149-6695-20',
            '6g-151-6705-80',
            '6g-153-6715-20',
            '6g-155-6725-40',
            '6g-157-6735-20',
            '6g-159-6745-320',
            '6g-161-6755-20',
            '6g-163-6765-40',
            '6g-165-6775-20',
            '6g-167-6785-80',
            '6g-169-6795-20',
            '6g-171-6805-40',
            '6g-173-6815-20',
            '6g-175-6825-160',
            '6g-177-6835-20',
            '6g-179-6845-40',
            '6g-181-6855-20',
            '6g-183-6865-80',
            '6g-185-6875-20',
            '6g-187-6885-40',
            '6g-189-6895-20',
            '6g-193-6915-20',
            '6g-195-6925-40',
            '6g-197-6935-20',
            '6g-199-6945-80',
            '6g-201-6955-20',
            '6g-203-6965-40',
            '6g-205-6975-20',
            '6g-207-6985-160',
            '6g-209-6995-20',
            '6g-211-7005-40',
            '6g-213-7015-20',
            '6g-215-7025-80',
            '6g-217-7035-20',
            '6g-219-7045-40',
            '6g-221-7055-20',
            '6g-225-7075-20',
            '6g-227-7085-40',
            '6g-229-7095-20',
            '6g-233-7115-20',
            '60g-1-58320-2160',
            '60g-2-60480-2160',
            '60g-3-62640-2160',
            '60g-4-64800-2160',
            '60g-5-66960-2160',
            '60g-6-69120-2160',
            '60g-9-59400-4320',
            '60g-10-61560-4320',
            '60g-11-63720-4320',
            '60g-12-65880-4320',
            '60g-13-68040-4320',
            '60g-17-60480-6480',
            '60g-18-62640-6480',
            '60g-19-64800-6480',
            '60g-20-66960-6480',
            '60g-25-61560-6480',
            '60g-26-63720-6480',
            '60g-27-65880-6480',
          ]),
        ),
        rf_channel_frequency: v.optional(v.nullable(v.number())),
        rf_channel_width: v.optional(v.nullable(v.number())),
        rf_role: v.optional(v.picklist(['ap', 'station'])),
        speed: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
        ),
        tagged_vlans: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        tx_power: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(127))),
        ),
        type: v.picklist([
          'virtual',
          'bridge',
          'lag',
          '100base-fx',
          '100base-lfx',
          '100base-tx',
          '100base-t1',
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
          '50gbase-x-sfp56',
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
          '800gbase-x-qsfpdd',
          '800gbase-x-osfp',
          '1000base-kx',
          '10gbase-kr',
          '10gbase-kx4',
          '25gbase-kr',
          '40gbase-kr4',
          '50gbase-kr',
          '100gbase-kp4',
          '100gbase-kr2',
          '100gbase-kr4',
          'ieee802.11a',
          'ieee802.11g',
          'ieee802.11n',
          'ieee802.11ac',
          'ieee802.11ad',
          'ieee802.11ax',
          'ieee802.11ay',
          'ieee802.15.1',
          'other-wireless',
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
          '64gfc-qsfpp',
          '128gfc-qsfp28',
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
          'xdsl',
          'docsis',
          'gpon',
          'xg-pon',
          'xgs-pon',
          'ng-pon2',
          'epon',
          '10g-epon',
          'cisco-stackwise',
          'cisco-stackwise-plus',
          'cisco-flexstack',
          'cisco-flexstack-plus',
          'cisco-stackwise-80',
          'cisco-stackwise-160',
          'cisco-stackwise-320',
          'cisco-stackwise-480',
          'cisco-stackwise-1t',
          'juniper-vcp',
          'extreme-summitstack',
          'extreme-summitstack-128',
          'extreme-summitstack-256',
          'extreme-summitstack-512',
          'other',
        ]),
        untagged_vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        vdcs: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
        vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        wireless_lans: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        wireless_link: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        wwn: v.optional(v.pipe(v.nullable(v.string()), v.description('64-bit World Wide Name'))),
      }),
    )
    .output(InterfaceSchema)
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
        _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        bridge: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        cable: v.optional(NestedCableSchema),
        cable_end: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
        ),
        connected_endpoints: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoints_reachable: v.optional(
          v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        ),
        connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        count_fhrp_groups: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        count_ipaddresses: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        duplex: v.optional(v.nullable(v.picklist(['half', 'full', 'auto']))),
        enabled: v.optional(v.boolean()),
        l2vpn_termination: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        lag: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description('\nReturn the appropriate serializer for the link termination model.\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        mac_address: v.optional(v.nullable(v.string())),
        mark_connected: v.optional(
          v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
        ),
        mgmt_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description('This interface is used only for out-of-band management'),
          ),
        ),
        mode: v.optional(v.picklist(['access', 'tagged', 'tagged-all'])),
        module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        mtu: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536))),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        poe_mode: v.optional(v.picklist(['pd', 'pse'])),
        poe_type: v.optional(
          v.picklist([
            'type1-ieee802.3af',
            'type2-ieee802.3at',
            'type2-ieee802.3az',
            'type3-ieee802.3bt',
            'type4-ieee802.3bt',
            'passive-24v-2pair',
            'passive-24v-4pair',
            'passive-48v-2pair',
            'passive-48v-4pair',
          ]),
        ),
        rf_channel: v.optional(
          v.picklist([
            '2.4g-1-2412-22',
            '2.4g-2-2417-22',
            '2.4g-3-2422-22',
            '2.4g-4-2427-22',
            '2.4g-5-2432-22',
            '2.4g-6-2437-22',
            '2.4g-7-2442-22',
            '2.4g-8-2447-22',
            '2.4g-9-2452-22',
            '2.4g-10-2457-22',
            '2.4g-11-2462-22',
            '2.4g-12-2467-22',
            '2.4g-13-2472-22',
            '5g-32-5160-20',
            '5g-34-5170-40',
            '5g-36-5180-20',
            '5g-38-5190-40',
            '5g-40-5200-20',
            '5g-42-5210-80',
            '5g-44-5220-20',
            '5g-46-5230-40',
            '5g-48-5240-20',
            '5g-50-5250-160',
            '5g-52-5260-20',
            '5g-54-5270-40',
            '5g-56-5280-20',
            '5g-58-5290-80',
            '5g-60-5300-20',
            '5g-62-5310-40',
            '5g-64-5320-20',
            '5g-100-5500-20',
            '5g-102-5510-40',
            '5g-104-5520-20',
            '5g-106-5530-80',
            '5g-108-5540-20',
            '5g-110-5550-40',
            '5g-112-5560-20',
            '5g-114-5570-160',
            '5g-116-5580-20',
            '5g-118-5590-40',
            '5g-120-5600-20',
            '5g-122-5610-80',
            '5g-124-5620-20',
            '5g-126-5630-40',
            '5g-128-5640-20',
            '5g-132-5660-20',
            '5g-134-5670-40',
            '5g-136-5680-20',
            '5g-138-5690-80',
            '5g-140-5700-20',
            '5g-142-5710-40',
            '5g-144-5720-20',
            '5g-149-5745-20',
            '5g-151-5755-40',
            '5g-153-5765-20',
            '5g-155-5775-80',
            '5g-157-5785-20',
            '5g-159-5795-40',
            '5g-161-5805-20',
            '5g-163-5815-160',
            '5g-165-5825-20',
            '5g-167-5835-40',
            '5g-169-5845-20',
            '5g-171-5855-80',
            '5g-173-5865-20',
            '5g-175-5875-40',
            '5g-177-5885-20',
            '6g-1-5955-20',
            '6g-3-5965-40',
            '6g-5-5975-20',
            '6g-7-5985-80',
            '6g-9-5995-20',
            '6g-11-6005-40',
            '6g-13-6015-20',
            '6g-15-6025-160',
            '6g-17-6035-20',
            '6g-19-6045-40',
            '6g-21-6055-20',
            '6g-23-6065-80',
            '6g-25-6075-20',
            '6g-27-6085-40',
            '6g-29-6095-20',
            '6g-31-6105-320',
            '6g-33-6115-20',
            '6g-35-6125-40',
            '6g-37-6135-20',
            '6g-39-6145-80',
            '6g-41-6155-20',
            '6g-43-6165-40',
            '6g-45-6175-20',
            '6g-47-6185-160',
            '6g-49-6195-20',
            '6g-51-6205-40',
            '6g-53-6215-20',
            '6g-55-6225-80',
            '6g-57-6235-20',
            '6g-59-6245-40',
            '6g-61-6255-20',
            '6g-65-6275-20',
            '6g-67-6285-40',
            '6g-69-6295-20',
            '6g-71-6305-80',
            '6g-73-6315-20',
            '6g-75-6325-40',
            '6g-77-6335-20',
            '6g-79-6345-160',
            '6g-81-6355-20',
            '6g-83-6365-40',
            '6g-85-6375-20',
            '6g-87-6385-80',
            '6g-89-6395-20',
            '6g-91-6405-40',
            '6g-93-6415-20',
            '6g-95-6425-320',
            '6g-97-6435-20',
            '6g-99-6445-40',
            '6g-101-6455-20',
            '6g-103-6465-80',
            '6g-105-6475-20',
            '6g-107-6485-40',
            '6g-109-6495-20',
            '6g-111-6505-160',
            '6g-113-6515-20',
            '6g-115-6525-40',
            '6g-117-6535-20',
            '6g-119-6545-80',
            '6g-121-6555-20',
            '6g-123-6565-40',
            '6g-125-6575-20',
            '6g-129-6595-20',
            '6g-131-6605-40',
            '6g-133-6615-20',
            '6g-135-6625-80',
            '6g-137-6635-20',
            '6g-139-6645-40',
            '6g-141-6655-20',
            '6g-143-6665-160',
            '6g-145-6675-20',
            '6g-147-6685-40',
            '6g-149-6695-20',
            '6g-151-6705-80',
            '6g-153-6715-20',
            '6g-155-6725-40',
            '6g-157-6735-20',
            '6g-159-6745-320',
            '6g-161-6755-20',
            '6g-163-6765-40',
            '6g-165-6775-20',
            '6g-167-6785-80',
            '6g-169-6795-20',
            '6g-171-6805-40',
            '6g-173-6815-20',
            '6g-175-6825-160',
            '6g-177-6835-20',
            '6g-179-6845-40',
            '6g-181-6855-20',
            '6g-183-6865-80',
            '6g-185-6875-20',
            '6g-187-6885-40',
            '6g-189-6895-20',
            '6g-193-6915-20',
            '6g-195-6925-40',
            '6g-197-6935-20',
            '6g-199-6945-80',
            '6g-201-6955-20',
            '6g-203-6965-40',
            '6g-205-6975-20',
            '6g-207-6985-160',
            '6g-209-6995-20',
            '6g-211-7005-40',
            '6g-213-7015-20',
            '6g-215-7025-80',
            '6g-217-7035-20',
            '6g-219-7045-40',
            '6g-221-7055-20',
            '6g-225-7075-20',
            '6g-227-7085-40',
            '6g-229-7095-20',
            '6g-233-7115-20',
            '60g-1-58320-2160',
            '60g-2-60480-2160',
            '60g-3-62640-2160',
            '60g-4-64800-2160',
            '60g-5-66960-2160',
            '60g-6-69120-2160',
            '60g-9-59400-4320',
            '60g-10-61560-4320',
            '60g-11-63720-4320',
            '60g-12-65880-4320',
            '60g-13-68040-4320',
            '60g-17-60480-6480',
            '60g-18-62640-6480',
            '60g-19-64800-6480',
            '60g-20-66960-6480',
            '60g-25-61560-6480',
            '60g-26-63720-6480',
            '60g-27-65880-6480',
          ]),
        ),
        rf_channel_frequency: v.optional(v.nullable(v.number())),
        rf_channel_width: v.optional(v.nullable(v.number())),
        rf_role: v.optional(v.picklist(['ap', 'station'])),
        speed: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
        ),
        tagged_vlans: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        tx_power: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(127))),
        ),
        type: v.picklist([
          'virtual',
          'bridge',
          'lag',
          '100base-fx',
          '100base-lfx',
          '100base-tx',
          '100base-t1',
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
          '50gbase-x-sfp56',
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
          '800gbase-x-qsfpdd',
          '800gbase-x-osfp',
          '1000base-kx',
          '10gbase-kr',
          '10gbase-kx4',
          '25gbase-kr',
          '40gbase-kr4',
          '50gbase-kr',
          '100gbase-kp4',
          '100gbase-kr2',
          '100gbase-kr4',
          'ieee802.11a',
          'ieee802.11g',
          'ieee802.11n',
          'ieee802.11ac',
          'ieee802.11ad',
          'ieee802.11ax',
          'ieee802.11ay',
          'ieee802.15.1',
          'other-wireless',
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
          '64gfc-qsfpp',
          '128gfc-qsfp28',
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
          'xdsl',
          'docsis',
          'gpon',
          'xg-pon',
          'xgs-pon',
          'ng-pon2',
          'epon',
          '10g-epon',
          'cisco-stackwise',
          'cisco-stackwise-plus',
          'cisco-flexstack',
          'cisco-flexstack-plus',
          'cisco-stackwise-80',
          'cisco-stackwise-160',
          'cisco-stackwise-320',
          'cisco-stackwise-480',
          'cisco-stackwise-1t',
          'juniper-vcp',
          'extreme-summitstack',
          'extreme-summitstack-128',
          'extreme-summitstack-256',
          'extreme-summitstack-512',
          'other',
        ]),
        untagged_vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        vdcs: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
        vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        wireless_lans: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        wireless_link: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        wwn: v.optional(v.pipe(v.nullable(v.string()), v.description('64-bit World Wide Name'))),
      }),
    )
    .output(InterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInterfacesIdTrace: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(InterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInventoryItemRoles: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          color: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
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
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          color__n: v.string(),
          color__ic: v.string(),
          color__nic: v.string(),
          color__iew: v.string(),
          color__niew: v.string(),
          color__isw: v.string(),
          color__nisw: v.string(),
          color__ie: v.string(),
          color__nie: v.string(),
          color__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          ordering: v.string(),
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
        results: v.array(InventoryItemRoleSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInventoryItemRoles: t.procedure
    .input(InventoryItemRoleSchema)
    .output(InventoryItemRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimInventoryItemRoles: t.procedure
    .input(InventoryItemRoleSchema)
    .output(InventoryItemRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInventoryItemRoles: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimInventoryItemRoles: t.procedure
    .input(InventoryItemRoleSchema)
    .output(InventoryItemRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInventoryItemRolesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(InventoryItemRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInventoryItemRolesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        color: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
        ),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        inventoryitem_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(InventoryItemRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInventoryItemRolesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimInventoryItemRolesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        color: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
        ),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        inventoryitem_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(InventoryItemRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInventoryItemTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          label: v.string(),
          part_id: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          parent_id: v.string(),
          manufacturer_id: v.string(),
          manufacturer: v.string(),
          role_id: v.string(),
          role: v.string(),
          component_type: v.string(),
          component_id: v.string(),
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
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          part_id__n: v.string(),
          part_id__ic: v.string(),
          part_id__nic: v.string(),
          part_id__iew: v.string(),
          part_id__niew: v.string(),
          part_id__isw: v.string(),
          part_id__nisw: v.string(),
          part_id__ie: v.string(),
          part_id__nie: v.string(),
          part_id__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          devicetype_id__n: v.string(),
          parent_id__n: v.string(),
          manufacturer_id__n: v.string(),
          manufacturer__n: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          component_type__n: v.string(),
          component_id__n: v.string(),
          component_id__lte: v.string(),
          component_id__lt: v.string(),
          component_id__gte: v.string(),
          component_id__gt: v.string(),
          ordering: v.string(),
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
        results: v.array(InventoryItemTemplateSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInventoryItemTemplates: t.procedure
    .input(WritableInventoryItemTemplateSchema)
    .output(InventoryItemTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimInventoryItemTemplates: t.procedure
    .input(WritableInventoryItemTemplateSchema)
    .output(InventoryItemTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInventoryItemTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimInventoryItemTemplates: t.procedure
    .input(WritableInventoryItemTemplateSchema)
    .output(InventoryItemTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInventoryItemTemplatesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(InventoryItemTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInventoryItemTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
        component: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
        component_id: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
          ),
        ),
        component_type: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_type: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        manufacturer: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        ),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        part_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Manufacturer-assigned part identifier'),
          ),
        ),
        role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(InventoryItemTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInventoryItemTemplatesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimInventoryItemTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
        component: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
        component_id: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
          ),
        ),
        component_type: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_type: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        manufacturer: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        ),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        part_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Manufacturer-assigned part identifier'),
          ),
        ),
        role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(InventoryItemTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInventoryItems: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          label: v.string(),
          part_id: v.string(),
          asset_tag: v.string(),
          discovered: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis: v.string(),
          created: v.string(),
          last_updated: v.string(),
          tag: v.string(),
          parent_id: v.string(),
          manufacturer_id: v.string(),
          manufacturer: v.string(),
          role_id: v.string(),
          role: v.string(),
          component_type: v.string(),
          component_id: v.string(),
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
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          part_id__n: v.string(),
          part_id__ic: v.string(),
          part_id__nic: v.string(),
          part_id__iew: v.string(),
          part_id__niew: v.string(),
          part_id__isw: v.string(),
          part_id__nisw: v.string(),
          part_id__ie: v.string(),
          part_id__nie: v.string(),
          part_id__empty: v.string(),
          asset_tag__n: v.string(),
          asset_tag__ic: v.string(),
          asset_tag__nic: v.string(),
          asset_tag__iew: v.string(),
          asset_tag__niew: v.string(),
          asset_tag__isw: v.string(),
          asset_tag__nisw: v.string(),
          asset_tag__ie: v.string(),
          asset_tag__nie: v.string(),
          asset_tag__empty: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          rack_id__n: v.string(),
          rack__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_chassis_id__n: v.string(),
          virtual_chassis__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          parent_id__n: v.string(),
          manufacturer_id__n: v.string(),
          manufacturer__n: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          component_type__n: v.string(),
          component_id__n: v.string(),
          component_id__lte: v.string(),
          component_id__lt: v.string(),
          component_id__gte: v.string(),
          component_id__gt: v.string(),
          serial__n: v.string(),
          serial__ic: v.string(),
          serial__nic: v.string(),
          serial__iew: v.string(),
          serial__niew: v.string(),
          serial__isw: v.string(),
          serial__nisw: v.string(),
          serial__ie: v.string(),
          serial__nie: v.string(),
          serial__empty: v.string(),
          ordering: v.string(),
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
  putDcimInventoryItems: t.procedure
    .input(WritableInventoryItemSchema)
    .output(InventoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimInventoryItems: t.procedure
    .input(WritableInventoryItemSchema)
    .output(InventoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInventoryItems: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimInventoryItems: t.procedure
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
        _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
        asset_tag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('A unique tag used to identify this item'),
          ),
        ),
        component: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
        component_id: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
          ),
        ),
        component_type: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        discovered: v.optional(
          v.pipe(v.boolean(), v.description('This item was automatically discovered')),
        ),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        manufacturer: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        part_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Manufacturer-assigned part identifier'),
          ),
        ),
        role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
        asset_tag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('A unique tag used to identify this item'),
          ),
        ),
        component: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
        component_id: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
          ),
        ),
        component_type: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        discovered: v.optional(
          v.pipe(v.boolean(), v.description('This item was automatically discovered')),
        ),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        manufacturer: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        part_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Manufacturer-assigned part identifier'),
          ),
        ),
        role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(InventoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimLocations: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          status: v.string(),
          description: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          contact: v.string(),
          contact_role: v.string(),
          contact_group: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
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
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          status__n: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          contact__n: v.string(),
          contact_role__n: v.string(),
          contact_group__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          parent_id__n: v.string(),
          parent__n: v.string(),
          ordering: v.string(),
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
        results: v.array(LocationSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimLocations: t.procedure
    .input(WritableLocationSchema)
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimLocations: t.procedure
    .input(WritableLocationSchema)
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimLocations: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimLocations: t.procedure
    .input(WritableLocationSchema)
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimLocationsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(LocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimLocationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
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
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        rack_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        site: v.pipe(v.number(), v.integer()),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        status: v.optional(
          v.picklist(['planned', 'staging', 'active', 'decommissioning', 'retired']),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimLocationsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimLocationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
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
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        rack_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        site: v.pipe(v.number(), v.integer()),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        status: v.optional(
          v.picklist(['planned', 'staging', 'active', 'decommissioning', 'retired']),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(LocationSchema)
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
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          contact: v.string(),
          contact_role: v.string(),
          contact_group: v.string(),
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
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          contact__n: v.string(),
          contact_role__n: v.string(),
          contact_group__n: v.string(),
          ordering: v.string(),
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
  putDcimManufacturers: t.procedure
    .input(ManufacturerSchema)
    .output(ManufacturerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimManufacturers: t.procedure
    .input(ManufacturerSchema)
    .output(ManufacturerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimManufacturers: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimManufacturers: t.procedure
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        devicetype_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        inventoryitem_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        platform_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        devicetype_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        inventoryitem_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        platform_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(ManufacturerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimModuleBayTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          created: v.string(),
          last_updated: v.string(),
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
          name__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          devicetype_id__n: v.string(),
          ordering: v.string(),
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
        results: v.array(ModuleBayTemplateSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimModuleBayTemplates: t.procedure
    .input(WritableModuleBayTemplateSchema)
    .output(ModuleBayTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimModuleBayTemplates: t.procedure
    .input(WritableModuleBayTemplateSchema)
    .output(ModuleBayTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimModuleBayTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimModuleBayTemplates: t.procedure
    .input(WritableModuleBayTemplateSchema)
    .output(ModuleBayTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimModuleBayTemplatesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ModuleBayTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimModuleBayTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_type: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        ),
        position: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(30)),
            v.description('Identifier to reference when renaming installed components'),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(ModuleBayTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimModuleBayTemplatesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimModuleBayTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_type: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        ),
        position: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(30)),
            v.description('Identifier to reference when renaming installed components'),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(ModuleBayTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimModuleBays: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          label: v.string(),
          description: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis: v.string(),
          created: v.string(),
          last_updated: v.string(),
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
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          rack_id__n: v.string(),
          rack__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_chassis_id__n: v.string(),
          virtual_chassis__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          ordering: v.string(),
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
        results: v.array(ModuleBaySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimModuleBays: t.procedure
    .input(WritableModuleBaySchema)
    .output(ModuleBaySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimModuleBays: t.procedure
    .input(WritableModuleBaySchema)
    .output(ModuleBaySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimModuleBays: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimModuleBays: t.procedure
    .input(WritableModuleBaySchema)
    .output(ModuleBaySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimModuleBaysId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ModuleBaySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimModuleBaysId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        installed_module: v.pipe(v.number(), v.integer()),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        position: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(30)),
            v.description('Identifier to reference when renaming installed components'),
          ),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(ModuleBaySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimModuleBaysId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimModuleBaysId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        installed_module: v.pipe(v.number(), v.integer()),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        position: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(30)),
            v.description('Identifier to reference when renaming installed components'),
          ),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(ModuleBaySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimModuleTypes: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          model: v.string(),
          part_number: v.string(),
          weight: v.string(),
          weight_unit: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          manufacturer_id: v.string(),
          manufacturer: v.string(),
          console_ports: v.string(),
          console_server_ports: v.string(),
          power_ports: v.string(),
          power_outlets: v.string(),
          interfaces: v.string(),
          pass_through_ports: v.string(),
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
          model__empty: v.string(),
          part_number__n: v.string(),
          part_number__ic: v.string(),
          part_number__nic: v.string(),
          part_number__iew: v.string(),
          part_number__niew: v.string(),
          part_number__isw: v.string(),
          part_number__nisw: v.string(),
          part_number__ie: v.string(),
          part_number__nie: v.string(),
          part_number__empty: v.string(),
          weight__n: v.string(),
          weight__lte: v.string(),
          weight__lt: v.string(),
          weight__gte: v.string(),
          weight__gt: v.string(),
          weight_unit__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          manufacturer_id__n: v.string(),
          manufacturer__n: v.string(),
          ordering: v.string(),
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
        results: v.array(ModuleTypeSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimModuleTypes: t.procedure
    .input(WritableModuleTypeSchema)
    .output(ModuleTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimModuleTypes: t.procedure
    .input(WritableModuleTypeSchema)
    .output(ModuleTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimModuleTypes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimModuleTypes: t.procedure
    .input(WritableModuleTypeSchema)
    .output(ModuleTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimModuleTypesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ModuleTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimModuleTypesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        manufacturer: v.pipe(v.number(), v.integer()),
        model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        part_number: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Discrete part number (optional)'),
          ),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        weight: v.optional(v.nullable(v.number())),
        weight_unit: v.optional(v.picklist(['kg', 'g', 'lb', 'oz'])),
      }),
    )
    .output(ModuleTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimModuleTypesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimModuleTypesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        manufacturer: v.pipe(v.number(), v.integer()),
        model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        part_number: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Discrete part number (optional)'),
          ),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        weight: v.optional(v.nullable(v.number())),
        weight_unit: v.optional(v.picklist(['kg', 'g', 'lb', 'oz'])),
      }),
    )
    .output(ModuleTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimModules: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          status: v.string(),
          asset_tag: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          manufacturer_id: v.string(),
          manufacturer: v.string(),
          module_type_id: v.string(),
          module_type: v.string(),
          module_bay_id: v.string(),
          device_id: v.string(),
          serial: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          status__n: v.string(),
          asset_tag__n: v.string(),
          asset_tag__ic: v.string(),
          asset_tag__nic: v.string(),
          asset_tag__iew: v.string(),
          asset_tag__niew: v.string(),
          asset_tag__isw: v.string(),
          asset_tag__nisw: v.string(),
          asset_tag__ie: v.string(),
          asset_tag__nie: v.string(),
          asset_tag__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          manufacturer_id__n: v.string(),
          manufacturer__n: v.string(),
          module_type_id__n: v.string(),
          module_type__n: v.string(),
          module_bay_id__n: v.string(),
          device_id__n: v.string(),
          serial__n: v.string(),
          serial__ic: v.string(),
          serial__nic: v.string(),
          serial__iew: v.string(),
          serial__niew: v.string(),
          serial__isw: v.string(),
          serial__nisw: v.string(),
          serial__ie: v.string(),
          serial__nie: v.string(),
          serial__empty: v.string(),
          ordering: v.string(),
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
        results: v.array(ModuleSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimModules: t.procedure
    .input(WritableModuleSchema)
    .output(ModuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimModules: t.procedure
    .input(WritableModuleSchema)
    .output(ModuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimModules: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimModules: t.procedure
    .input(WritableModuleSchema)
    .output(ModuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimModulesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ModuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimModulesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        asset_tag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('A unique tag used to identify this device'),
          ),
        ),
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        module_bay: v.pipe(v.number(), v.integer()),
        module_type: v.pipe(v.number(), v.integer()),
        serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        status: v.optional(
          v.picklist(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning']),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(ModuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimModulesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimModulesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        asset_tag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('A unique tag used to identify this device'),
          ),
        ),
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        module_bay: v.pipe(v.number(), v.integer()),
        module_type: v.pipe(v.number(), v.integer()),
        serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        status: v.optional(
          v.picklist(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning']),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(ModuleSchema)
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
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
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
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          napalm_driver__n: v.string(),
          napalm_driver__ic: v.string(),
          napalm_driver__nic: v.string(),
          napalm_driver__iew: v.string(),
          napalm_driver__niew: v.string(),
          napalm_driver__isw: v.string(),
          napalm_driver__nisw: v.string(),
          napalm_driver__ie: v.string(),
          napalm_driver__nie: v.string(),
          napalm_driver__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          manufacturer_id__n: v.string(),
          manufacturer__n: v.string(),
          ordering: v.string(),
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
  putDcimPlatforms: t.procedure
    .input(WritablePlatformSchema)
    .output(PlatformSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPlatforms: t.procedure
    .input(WritablePlatformSchema)
    .output(PlatformSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPlatforms: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPlatforms: t.procedure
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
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
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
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
            v.nullable(v.object({})),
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
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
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
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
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
            v.nullable(v.object({})),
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
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        virtualmachine_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
      }),
    )
    .output(PlatformSchema)
    .mutation(() => {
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
          cable_end: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          cabled: v.string(),
          occupied: v.string(),
          connected: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          power_panel_id: v.string(),
          rack_id: v.string(),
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
          name__empty: v.string(),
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
          cable_end__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          power_panel_id__n: v.string(),
          rack_id__n: v.string(),
          ordering: v.string(),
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
  putDcimPowerFeeds: t.procedure
    .input(WritablePowerFeedSchema)
    .output(PowerFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPowerFeeds: t.procedure
    .input(WritablePowerFeedSchema)
    .output(PowerFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerFeeds: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPowerFeeds: t.procedure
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
        _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        amperage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
        cable: v.optional(NestedCableSchema),
        cable_end: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
        ),
        comments: v.optional(v.string()),
        connected_endpoints: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoints_reachable: v.optional(
          v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        ),
        connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description('\nReturn the appropriate serializer for the link termination model.\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        mark_connected: v.optional(
          v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
        ),
        max_utilization: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('Maximum permissible draw (percentage)'),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        phase: v.optional(v.picklist(['single-phase', 'three-phase'])),
        power_panel: v.pipe(v.number(), v.integer()),
        rack: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        status: v.optional(v.picklist(['offline', 'active', 'planned', 'failed'])),
        supply: v.optional(v.picklist(['ac', 'dc'])),
        tags: v.optional(v.array(NestedTagSchema)),
        type: v.optional(v.picklist(['primary', 'redundant'])),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        amperage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
        cable: v.optional(NestedCableSchema),
        cable_end: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
        ),
        comments: v.optional(v.string()),
        connected_endpoints: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoints_reachable: v.optional(
          v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        ),
        connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description('\nReturn the appropriate serializer for the link termination model.\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        mark_connected: v.optional(
          v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
        ),
        max_utilization: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('Maximum permissible draw (percentage)'),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        phase: v.optional(v.picklist(['single-phase', 'three-phase'])),
        power_panel: v.pipe(v.number(), v.integer()),
        rack: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        status: v.optional(v.picklist(['offline', 'active', 'planned', 'failed'])),
        supply: v.optional(v.picklist(['ac', 'dc'])),
        tags: v.optional(v.array(NestedTagSchema)),
        type: v.optional(v.picklist(['primary', 'redundant'])),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        voltage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-32768), v.maxValue(32767))),
      }),
    )
    .output(PowerFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerFeedsIdTrace: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PowerFeedSchema)
    .query(() => {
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
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          moduletype_id: v.string(),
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
          name__empty: v.string(),
          type__n: v.string(),
          feed_leg__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          devicetype_id__n: v.string(),
          moduletype_id__n: v.string(),
          ordering: v.string(),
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
  putDcimPowerOutletTemplates: t.procedure
    .input(WritablePowerOutletTemplateSchema)
    .output(PowerOutletTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPowerOutletTemplates: t.procedure
    .input(WritablePowerOutletTemplateSchema)
    .output(PowerOutletTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerOutletTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPowerOutletTemplates: t.procedure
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        feed_leg: v.optional(
          v.pipe(v.picklist(['A', 'B', 'C']), v.description('Phase (for three-phase feeds)')),
        ),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        ),
        power_port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        type: v.optional(
          v.picklist([
            'iec-60320-c5',
            'iec-60320-c7',
            'iec-60320-c13',
            'iec-60320-c15',
            'iec-60320-c19',
            'iec-60320-c21',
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
            'nema-15-15r',
            'nema-15-20r',
            'nema-15-30r',
            'nema-15-50r',
            'nema-15-60r',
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
            'nema-l15-20r',
            'nema-l15-30r',
            'nema-l15-50r',
            'nema-l15-60r',
            'nema-l21-20r',
            'nema-l21-30r',
            'nema-l22-30r',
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
            'ita-multistandard',
            'usb-a',
            'usb-micro-b',
            'usb-c',
            'dc-terminal',
            'hdot-cx',
            'saf-d-grid',
            'neutrik-powercon-20a',
            'neutrik-powercon-32a',
            'neutrik-powercon-true1',
            'neutrik-powercon-true1-top',
            'ubiquiti-smartpower',
            'hardwired',
            'other',
          ]),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        feed_leg: v.optional(
          v.pipe(v.picklist(['A', 'B', 'C']), v.description('Phase (for three-phase feeds)')),
        ),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        ),
        power_port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        type: v.optional(
          v.picklist([
            'iec-60320-c5',
            'iec-60320-c7',
            'iec-60320-c13',
            'iec-60320-c15',
            'iec-60320-c19',
            'iec-60320-c21',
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
            'nema-15-15r',
            'nema-15-20r',
            'nema-15-30r',
            'nema-15-50r',
            'nema-15-60r',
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
            'nema-l15-20r',
            'nema-l15-30r',
            'nema-l15-50r',
            'nema-l15-60r',
            'nema-l21-20r',
            'nema-l21-30r',
            'nema-l22-30r',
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
            'ita-multistandard',
            'usb-a',
            'usb-micro-b',
            'usb-c',
            'dc-terminal',
            'hdot-cx',
            'saf-d-grid',
            'neutrik-powercon-20a',
            'neutrik-powercon-32a',
            'neutrik-powercon-true1',
            'neutrik-powercon-true1-top',
            'ubiquiti-smartpower',
            'hardwired',
            'other',
          ]),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
          label: v.string(),
          feed_leg: v.string(),
          description: v.string(),
          cable_end: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis: v.string(),
          module_id: v.string(),
          created: v.string(),
          last_updated: v.string(),
          tag: v.string(),
          cabled: v.string(),
          occupied: v.string(),
          connected: v.string(),
          type: v.string(),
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
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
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
          description__empty: v.string(),
          cable_end__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          rack_id__n: v.string(),
          rack__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_chassis_id__n: v.string(),
          virtual_chassis__n: v.string(),
          module_id__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          type__n: v.string(),
          ordering: v.string(),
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
  putDcimPowerOutlets: t.procedure
    .input(WritablePowerOutletSchema)
    .output(PowerOutletSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPowerOutlets: t.procedure
    .input(WritablePowerOutletSchema)
    .output(PowerOutletSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerOutlets: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPowerOutlets: t.procedure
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
        _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        cable: v.optional(NestedCableSchema),
        cable_end: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
        ),
        connected_endpoints: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoints_reachable: v.optional(
          v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        ),
        connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        feed_leg: v.optional(
          v.pipe(v.picklist(['A', 'B', 'C']), v.description('Phase (for three-phase feeds)')),
        ),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description('\nReturn the appropriate serializer for the link termination model.\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        mark_connected: v.optional(
          v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
        ),
        module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        power_port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        tags: v.optional(v.array(NestedTagSchema)),
        type: v.optional(
          v.pipe(
            v.picklist([
              'iec-60320-c5',
              'iec-60320-c7',
              'iec-60320-c13',
              'iec-60320-c15',
              'iec-60320-c19',
              'iec-60320-c21',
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
              'nema-15-15r',
              'nema-15-20r',
              'nema-15-30r',
              'nema-15-50r',
              'nema-15-60r',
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
              'nema-l15-20r',
              'nema-l15-30r',
              'nema-l15-50r',
              'nema-l15-60r',
              'nema-l21-20r',
              'nema-l21-30r',
              'nema-l22-30r',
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
              'ita-multistandard',
              'usb-a',
              'usb-micro-b',
              'usb-c',
              'dc-terminal',
              'hdot-cx',
              'saf-d-grid',
              'neutrik-powercon-20a',
              'neutrik-powercon-32a',
              'neutrik-powercon-true1',
              'neutrik-powercon-true1-top',
              'ubiquiti-smartpower',
              'hardwired',
              'other',
            ]),
            v.description('Physical port type'),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        cable: v.optional(NestedCableSchema),
        cable_end: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
        ),
        connected_endpoints: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoints_reachable: v.optional(
          v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        ),
        connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        feed_leg: v.optional(
          v.pipe(v.picklist(['A', 'B', 'C']), v.description('Phase (for three-phase feeds)')),
        ),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description('\nReturn the appropriate serializer for the link termination model.\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        mark_connected: v.optional(
          v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
        ),
        module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        power_port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        tags: v.optional(v.array(NestedTagSchema)),
        type: v.optional(
          v.pipe(
            v.picklist([
              'iec-60320-c5',
              'iec-60320-c7',
              'iec-60320-c13',
              'iec-60320-c15',
              'iec-60320-c19',
              'iec-60320-c21',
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
              'nema-15-15r',
              'nema-15-20r',
              'nema-15-30r',
              'nema-15-50r',
              'nema-15-60r',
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
              'nema-l15-20r',
              'nema-l15-30r',
              'nema-l15-50r',
              'nema-l15-60r',
              'nema-l21-20r',
              'nema-l21-30r',
              'nema-l22-30r',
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
              'ita-multistandard',
              'usb-a',
              'usb-micro-b',
              'usb-c',
              'dc-terminal',
              'hdot-cx',
              'saf-d-grid',
              'neutrik-powercon-20a',
              'neutrik-powercon-32a',
              'neutrik-powercon-true1',
              'neutrik-powercon-true1-top',
              'ubiquiti-smartpower',
              'hardwired',
              'other',
            ]),
            v.description('Physical port type'),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          contact: v.string(),
          contact_role: v.string(),
          contact_group: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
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
          name__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          contact__n: v.string(),
          contact_role__n: v.string(),
          contact_group__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          ordering: v.string(),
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
  putDcimPowerPanels: t.procedure
    .input(WritablePowerPanelSchema)
    .output(PowerPanelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPowerPanels: t.procedure
    .input(WritablePowerPanelSchema)
    .output(PowerPanelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerPanels: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPowerPanels: t.procedure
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
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        location: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        powerfeed_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        site: v.pipe(v.number(), v.integer()),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        location: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        powerfeed_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        site: v.pipe(v.number(), v.integer()),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          moduletype_id: v.string(),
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
          name__empty: v.string(),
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
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          devicetype_id__n: v.string(),
          moduletype_id__n: v.string(),
          ordering: v.string(),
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
  putDcimPowerPortTemplates: t.procedure
    .input(WritablePowerPortTemplateSchema)
    .output(PowerPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPowerPortTemplates: t.procedure
    .input(WritablePowerPortTemplateSchema)
    .output(PowerPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerPortTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPowerPortTemplates: t.procedure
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        maximum_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Maximum power draw (watts)'),
          ),
        ),
        module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        ),
        type: v.optional(
          v.picklist([
            'iec-60320-c6',
            'iec-60320-c8',
            'iec-60320-c14',
            'iec-60320-c16',
            'iec-60320-c20',
            'iec-60320-c22',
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
            'nema-15-15p',
            'nema-15-20p',
            'nema-15-30p',
            'nema-15-50p',
            'nema-15-60p',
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
            'nema-l15-20p',
            'nema-l15-30p',
            'nema-l15-50p',
            'nema-l15-60p',
            'nema-l21-20p',
            'nema-l21-30p',
            'nema-l22-30p',
            'cs6361c',
            'cs6365c',
            'cs8165c',
            'cs8265c',
            'cs8365c',
            'cs8465c',
            'ita-c',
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
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'usb-micro-ab',
            'usb-3-b',
            'usb-3-micro-b',
            'dc-terminal',
            'saf-d-grid',
            'neutrik-powercon-20',
            'neutrik-powercon-32',
            'neutrik-powercon-true1',
            'neutrik-powercon-true1-top',
            'ubiquiti-smartpower',
            'hardwired',
            'other',
          ]),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        maximum_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Maximum power draw (watts)'),
          ),
        ),
        module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        ),
        type: v.optional(
          v.picklist([
            'iec-60320-c6',
            'iec-60320-c8',
            'iec-60320-c14',
            'iec-60320-c16',
            'iec-60320-c20',
            'iec-60320-c22',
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
            'nema-15-15p',
            'nema-15-20p',
            'nema-15-30p',
            'nema-15-50p',
            'nema-15-60p',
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
            'nema-l15-20p',
            'nema-l15-30p',
            'nema-l15-50p',
            'nema-l15-60p',
            'nema-l21-20p',
            'nema-l21-30p',
            'nema-l22-30p',
            'cs6361c',
            'cs6365c',
            'cs8165c',
            'cs8265c',
            'cs8365c',
            'cs8465c',
            'ita-c',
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
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'usb-micro-ab',
            'usb-3-b',
            'usb-3-micro-b',
            'dc-terminal',
            'saf-d-grid',
            'neutrik-powercon-20',
            'neutrik-powercon-32',
            'neutrik-powercon-true1',
            'neutrik-powercon-true1-top',
            'ubiquiti-smartpower',
            'hardwired',
            'other',
          ]),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
          label: v.string(),
          maximum_draw: v.string(),
          allocated_draw: v.string(),
          description: v.string(),
          cable_end: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis: v.string(),
          module_id: v.string(),
          created: v.string(),
          last_updated: v.string(),
          tag: v.string(),
          cabled: v.string(),
          occupied: v.string(),
          connected: v.string(),
          type: v.string(),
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
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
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
          description__empty: v.string(),
          cable_end__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          rack_id__n: v.string(),
          rack__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_chassis_id__n: v.string(),
          virtual_chassis__n: v.string(),
          module_id__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          type__n: v.string(),
          ordering: v.string(),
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
  putDcimPowerPorts: t.procedure
    .input(WritablePowerPortSchema)
    .output(PowerPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPowerPorts: t.procedure
    .input(WritablePowerPortSchema)
    .output(PowerPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerPorts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPowerPorts: t.procedure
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
        _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        allocated_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Allocated power draw (watts)'),
          ),
        ),
        cable: v.optional(NestedCableSchema),
        cable_end: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
        ),
        connected_endpoints: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoints_reachable: v.optional(
          v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        ),
        connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description('\nReturn the appropriate serializer for the link termination model.\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        mark_connected: v.optional(
          v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
        ),
        maximum_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Maximum power draw (watts)'),
          ),
        ),
        module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        tags: v.optional(v.array(NestedTagSchema)),
        type: v.optional(
          v.pipe(
            v.picklist([
              'iec-60320-c6',
              'iec-60320-c8',
              'iec-60320-c14',
              'iec-60320-c16',
              'iec-60320-c20',
              'iec-60320-c22',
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
              'nema-15-15p',
              'nema-15-20p',
              'nema-15-30p',
              'nema-15-50p',
              'nema-15-60p',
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
              'nema-l15-20p',
              'nema-l15-30p',
              'nema-l15-50p',
              'nema-l15-60p',
              'nema-l21-20p',
              'nema-l21-30p',
              'nema-l22-30p',
              'cs6361c',
              'cs6365c',
              'cs8165c',
              'cs8265c',
              'cs8365c',
              'cs8465c',
              'ita-c',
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
              'usb-a',
              'usb-b',
              'usb-c',
              'usb-mini-a',
              'usb-mini-b',
              'usb-micro-a',
              'usb-micro-b',
              'usb-micro-ab',
              'usb-3-b',
              'usb-3-micro-b',
              'dc-terminal',
              'saf-d-grid',
              'neutrik-powercon-20',
              'neutrik-powercon-32',
              'neutrik-powercon-true1',
              'neutrik-powercon-true1-top',
              'ubiquiti-smartpower',
              'hardwired',
              'other',
            ]),
            v.description('Physical port type'),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        allocated_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Allocated power draw (watts)'),
          ),
        ),
        cable: v.optional(NestedCableSchema),
        cable_end: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
        ),
        connected_endpoints: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoints_reachable: v.optional(
          v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        ),
        connected_endpoints_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description('\nReturn the appropriate serializer for the link termination model.\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        mark_connected: v.optional(
          v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
        ),
        maximum_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Maximum power draw (watts)'),
          ),
        ),
        module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        tags: v.optional(v.array(NestedTagSchema)),
        type: v.optional(
          v.pipe(
            v.picklist([
              'iec-60320-c6',
              'iec-60320-c8',
              'iec-60320-c14',
              'iec-60320-c16',
              'iec-60320-c20',
              'iec-60320-c22',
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
              'nema-15-15p',
              'nema-15-20p',
              'nema-15-30p',
              'nema-15-50p',
              'nema-15-60p',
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
              'nema-l15-20p',
              'nema-l15-30p',
              'nema-l15-50p',
              'nema-l15-60p',
              'nema-l21-20p',
              'nema-l21-30p',
              'nema-l22-30p',
              'cs6361c',
              'cs6365c',
              'cs8165c',
              'cs8265c',
              'cs8365c',
              'cs8465c',
              'ita-c',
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
              'usb-a',
              'usb-b',
              'usb-c',
              'usb-mini-a',
              'usb-mini-b',
              'usb-micro-a',
              'usb-micro-b',
              'usb-micro-ab',
              'usb-3-b',
              'usb-3-micro-b',
              'dc-terminal',
              'saf-d-grid',
              'neutrik-powercon-20',
              'neutrik-powercon-32',
              'neutrik-powercon-true1',
              'neutrik-powercon-true1-top',
              'ubiquiti-smartpower',
              'hardwired',
              'other',
            ]),
            v.description('Physical port type'),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
  getDcimRackReservations: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          created: v.string(),
          description: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          rack_id: v.string(),
          site_id: v.string(),
          site: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          location_id: v.string(),
          location: v.string(),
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
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          rack_id__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          user_id__n: v.string(),
          user__n: v.string(),
          ordering: v.string(),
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
  putDcimRackReservations: t.procedure
    .input(WritableRackReservationSchema)
    .output(RackReservationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimRackReservations: t.procedure
    .input(WritableRackReservationSchema)
    .output(RackReservationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRackReservations: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimRackReservations: t.procedure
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
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        rack: v.pipe(v.number(), v.integer()),
        tags: v.optional(v.array(NestedTagSchema)),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        units: v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        rack: v.pipe(v.number(), v.integer()),
        tags: v.optional(v.array(NestedTagSchema)),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        units: v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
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
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          color__n: v.string(),
          color__ic: v.string(),
          color__nic: v.string(),
          color__iew: v.string(),
          color__niew: v.string(),
          color__isw: v.string(),
          color__nisw: v.string(),
          color__ie: v.string(),
          color__nie: v.string(),
          color__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          ordering: v.string(),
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
  putDcimRackRoles: t.procedure
    .input(RackRoleSchema)
    .output(RackRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimRackRoles: t.procedure
    .input(RackRoleSchema)
    .output(RackRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRackRoles: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimRackRoles: t.procedure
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        rack_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        rack_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
          u_height: v.string(),
          desc_units: v.string(),
          outer_width: v.string(),
          outer_depth: v.string(),
          outer_unit: v.string(),
          mounting_depth: v.string(),
          weight: v.string(),
          max_weight: v.string(),
          weight_unit: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          contact: v.string(),
          contact_role: v.string(),
          contact_group: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          status: v.string(),
          type: v.string(),
          width: v.string(),
          role_id: v.string(),
          role: v.string(),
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
          name__empty: v.string(),
          facility_id__n: v.string(),
          facility_id__ic: v.string(),
          facility_id__nic: v.string(),
          facility_id__iew: v.string(),
          facility_id__niew: v.string(),
          facility_id__isw: v.string(),
          facility_id__nisw: v.string(),
          facility_id__ie: v.string(),
          facility_id__nie: v.string(),
          facility_id__empty: v.string(),
          asset_tag__n: v.string(),
          asset_tag__ic: v.string(),
          asset_tag__nic: v.string(),
          asset_tag__iew: v.string(),
          asset_tag__niew: v.string(),
          asset_tag__isw: v.string(),
          asset_tag__nisw: v.string(),
          asset_tag__ie: v.string(),
          asset_tag__nie: v.string(),
          asset_tag__empty: v.string(),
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
          mounting_depth__n: v.string(),
          mounting_depth__lte: v.string(),
          mounting_depth__lt: v.string(),
          mounting_depth__gte: v.string(),
          mounting_depth__gt: v.string(),
          weight__n: v.string(),
          weight__lte: v.string(),
          weight__lt: v.string(),
          weight__gte: v.string(),
          weight__gt: v.string(),
          max_weight__n: v.string(),
          max_weight__lte: v.string(),
          max_weight__lt: v.string(),
          max_weight__gte: v.string(),
          max_weight__gt: v.string(),
          weight_unit__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          contact__n: v.string(),
          contact_role__n: v.string(),
          contact_group__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          status__n: v.string(),
          type__n: v.string(),
          width__n: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          serial__n: v.string(),
          serial__ic: v.string(),
          serial__nic: v.string(),
          serial__iew: v.string(),
          serial__niew: v.string(),
          serial__isw: v.string(),
          serial__nisw: v.string(),
          serial__ie: v.string(),
          serial__nie: v.string(),
          serial__empty: v.string(),
          ordering: v.string(),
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
  putDcimRacks: t.procedure
    .input(WritableRackSchema)
    .output(RackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimRacks: t.procedure
    .input(WritableRackSchema)
    .output(RackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRacks: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimRacks: t.procedure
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
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        desc_units: v.optional(
          v.pipe(v.boolean(), v.description('Units are numbered top-to-bottom')),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        facility_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(50)))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        location: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        max_weight: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
            v.description('Maximum load capacity for the rack'),
          ),
        ),
        mounting_depth: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
            v.description(
              'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
            ),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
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
        tags: v.optional(v.array(NestedTagSchema)),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        type: v.optional(
          v.picklist([
            '2-post-frame',
            '4-post-frame',
            '4-post-cabinet',
            'wall-frame',
            'wall-frame-vertical',
            'wall-cabinet',
            'wall-cabinet-vertical',
          ]),
        ),
        u_height: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('Height in rack units'),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        weight: v.optional(v.nullable(v.number())),
        weight_unit: v.optional(v.picklist(['kg', 'g', 'lb', 'oz'])),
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
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        desc_units: v.optional(
          v.pipe(v.boolean(), v.description('Units are numbered top-to-bottom')),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        facility_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(50)))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        location: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        max_weight: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
            v.description('Maximum load capacity for the rack'),
          ),
        ),
        mounting_depth: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
            v.description(
              'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
            ),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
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
        tags: v.optional(v.array(NestedTagSchema)),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        type: v.optional(
          v.picklist([
            '2-post-frame',
            '4-post-frame',
            '4-post-cabinet',
            'wall-frame',
            'wall-frame-vertical',
            'wall-cabinet',
            'wall-cabinet-vertical',
          ]),
        ),
        u_height: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('Height in rack units'),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        weight: v.optional(v.nullable(v.number())),
        weight_unit: v.optional(v.picklist(['kg', 'g', 'lb', 'oz'])),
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
        margin_width: v.optional(v.pipe(v.number(), v.integer()), 15),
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
          color: v.string(),
          positions: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          moduletype_id: v.string(),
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
          name__empty: v.string(),
          type__n: v.string(),
          color__n: v.string(),
          color__ic: v.string(),
          color__nic: v.string(),
          color__iew: v.string(),
          color__niew: v.string(),
          color__isw: v.string(),
          color__nisw: v.string(),
          color__ie: v.string(),
          color__nie: v.string(),
          color__empty: v.string(),
          positions__n: v.string(),
          positions__lte: v.string(),
          positions__lt: v.string(),
          positions__gte: v.string(),
          positions__gt: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          devicetype_id__n: v.string(),
          moduletype_id__n: v.string(),
          ordering: v.string(),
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
  putDcimRearPortTemplates: t.procedure
    .input(WritableRearPortTemplateSchema)
    .output(RearPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimRearPortTemplates: t.procedure
    .input(WritableRearPortTemplateSchema)
    .output(RearPortTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRearPortTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimRearPortTemplates: t.procedure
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
        color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        ),
        positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024))),
        type: v.picklist([
          '8p8c',
          '8p6c',
          '8p4c',
          '8p2c',
          '6p6c',
          '6p4c',
          '6p2c',
          '4p4c',
          '4p2c',
          'gg45',
          'tera-4p',
          'tera-2p',
          'tera-1p',
          '110-punch',
          'bnc',
          'f',
          'n',
          'mrj21',
          'fc',
          'lc',
          'lc-pc',
          'lc-upc',
          'lc-apc',
          'lsh',
          'lsh-pc',
          'lsh-upc',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-pc',
          'sc-upc',
          'sc-apc',
          'st',
          'cs',
          'sn',
          'sma-905',
          'sma-906',
          'urm-p2',
          'urm-p4',
          'urm-p8',
          'splice',
          'other',
        ]),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        module_type: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        ),
        positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024))),
        type: v.picklist([
          '8p8c',
          '8p6c',
          '8p4c',
          '8p2c',
          '6p6c',
          '6p4c',
          '6p2c',
          '4p4c',
          '4p2c',
          'gg45',
          'tera-4p',
          'tera-2p',
          'tera-1p',
          '110-punch',
          'bnc',
          'f',
          'n',
          'mrj21',
          'fc',
          'lc',
          'lc-pc',
          'lc-upc',
          'lc-apc',
          'lsh',
          'lsh-pc',
          'lsh-upc',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-pc',
          'sc-upc',
          'sc-apc',
          'st',
          'cs',
          'sn',
          'sma-905',
          'sma-906',
          'urm-p2',
          'urm-p4',
          'urm-p8',
          'splice',
          'other',
        ]),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
          label: v.string(),
          type: v.string(),
          color: v.string(),
          positions: v.string(),
          description: v.string(),
          cable_end: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis: v.string(),
          module_id: v.string(),
          created: v.string(),
          last_updated: v.string(),
          tag: v.string(),
          cabled: v.string(),
          occupied: v.string(),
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
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          type__n: v.string(),
          color__n: v.string(),
          color__ic: v.string(),
          color__nic: v.string(),
          color__iew: v.string(),
          color__niew: v.string(),
          color__isw: v.string(),
          color__nisw: v.string(),
          color__ie: v.string(),
          color__nie: v.string(),
          color__empty: v.string(),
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
          description__empty: v.string(),
          cable_end__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          rack_id__n: v.string(),
          rack__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_chassis_id__n: v.string(),
          virtual_chassis__n: v.string(),
          module_id__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          ordering: v.string(),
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
  putDcimRearPorts: t.procedure
    .input(WritableRearPortSchema)
    .output(RearPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimRearPorts: t.procedure
    .input(WritableRearPortSchema)
    .output(RearPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRearPorts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimRearPorts: t.procedure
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
        _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        cable: v.optional(NestedCableSchema),
        cable_end: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
        ),
        color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description('\nReturn the appropriate serializer for the link termination model.\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        mark_connected: v.optional(
          v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
        ),
        module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024))),
        tags: v.optional(v.array(NestedTagSchema)),
        type: v.picklist([
          '8p8c',
          '8p6c',
          '8p4c',
          '8p2c',
          '6p6c',
          '6p4c',
          '6p2c',
          '4p4c',
          '4p2c',
          'gg45',
          'tera-4p',
          'tera-2p',
          'tera-1p',
          '110-punch',
          'bnc',
          'f',
          'n',
          'mrj21',
          'fc',
          'lc',
          'lc-pc',
          'lc-upc',
          'lc-apc',
          'lsh',
          'lsh-pc',
          'lsh-upc',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-pc',
          'sc-upc',
          'sc-apc',
          'st',
          'cs',
          'sn',
          'sma-905',
          'sma-906',
          'urm-p2',
          'urm-p4',
          'urm-p8',
          'splice',
          'other',
        ]),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        cable: v.optional(NestedCableSchema),
        cable_end: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
        ),
        color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Physical label')),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers: v.optional(
          v.pipe(
            v.array(v.nullable(v.string())),
            v.description('\nReturn the appropriate serializer for the link termination model.\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_peers_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        mark_connected: v.optional(
          v.pipe(v.boolean(), v.description('Treat as if a cable is connected')),
        ),
        module: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024))),
        tags: v.optional(v.array(NestedTagSchema)),
        type: v.picklist([
          '8p8c',
          '8p6c',
          '8p4c',
          '8p2c',
          '6p6c',
          '6p4c',
          '6p2c',
          '4p4c',
          '4p2c',
          'gg45',
          'tera-4p',
          'tera-2p',
          'tera-1p',
          '110-punch',
          'bnc',
          'f',
          'n',
          'mrj21',
          'fc',
          'lc',
          'lc-pc',
          'lc-upc',
          'lc-apc',
          'lsh',
          'lsh-pc',
          'lsh-upc',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-pc',
          'sc-upc',
          'sc-apc',
          'st',
          'cs',
          'sn',
          'sma-905',
          'sma-906',
          'urm-p2',
          'urm-p4',
          'urm-p8',
          'splice',
          'other',
        ]),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(RearPortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRearPortsIdPaths: t.procedure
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
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          contact: v.string(),
          contact_role: v.string(),
          contact_group: v.string(),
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
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          contact__n: v.string(),
          contact_role__n: v.string(),
          contact_group__n: v.string(),
          parent_id__n: v.string(),
          parent__n: v.string(),
          ordering: v.string(),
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
  putDcimRegions: t.procedure
    .input(WritableRegionSchema)
    .output(RegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimRegions: t.procedure
    .input(WritableRegionSchema)
    .output(RegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRegions: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimRegions: t.procedure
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
        _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        site_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        site_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(RegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimSiteGroups: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          contact: v.string(),
          contact_role: v.string(),
          contact_group: v.string(),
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
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          contact__n: v.string(),
          contact_role__n: v.string(),
          contact_group__n: v.string(),
          parent_id__n: v.string(),
          parent__n: v.string(),
          ordering: v.string(),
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
        results: v.array(SiteGroupSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimSiteGroups: t.procedure
    .input(WritableSiteGroupSchema)
    .output(SiteGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimSiteGroups: t.procedure
    .input(WritableSiteGroupSchema)
    .output(SiteGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimSiteGroups: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimSiteGroups: t.procedure
    .input(WritableSiteGroupSchema)
    .output(SiteGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimSiteGroupsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SiteGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimSiteGroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        site_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(SiteGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimSiteGroupsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimSiteGroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        site_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(SiteGroupSchema)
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
          latitude: v.string(),
          longitude: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          contact: v.string(),
          contact_role: v.string(),
          contact_group: v.string(),
          status: v.string(),
          region_id: v.string(),
          region: v.string(),
          group_id: v.string(),
          group: v.string(),
          asn: v.string(),
          asn_id: v.string(),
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
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          facility__n: v.string(),
          facility__ic: v.string(),
          facility__nic: v.string(),
          facility__iew: v.string(),
          facility__niew: v.string(),
          facility__isw: v.string(),
          facility__nisw: v.string(),
          facility__ie: v.string(),
          facility__nie: v.string(),
          facility__empty: v.string(),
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
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          contact__n: v.string(),
          contact_role__n: v.string(),
          contact_group__n: v.string(),
          status__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          group_id__n: v.string(),
          group__n: v.string(),
          asn__n: v.string(),
          asn_id__n: v.string(),
          ordering: v.string(),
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
  putDcimSites: t.procedure
    .input(WritableSiteSchema)
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimSites: t.procedure
    .input(WritableSiteSchema)
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimSites: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimSites: t.procedure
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
        asns: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        circuit_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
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
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        facility: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Local facility ID or description'),
          ),
        ),
        group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        latitude: v.optional(
          v.pipe(v.nullable(v.number()), v.description('GPS coordinate (latitude)')),
        ),
        longitude: v.optional(
          v.pipe(v.nullable(v.number()), v.description('GPS coordinate (longitude)')),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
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
          v.maxCodePoints(100),
        ),
        status: v.optional(
          v.picklist(['planned', 'staging', 'active', 'decommissioning', 'retired']),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        time_zone: v.optional(v.nullable(v.string())),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        asns: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        circuit_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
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
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        facility: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Local facility ID or description'),
          ),
        ),
        group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        latitude: v.optional(
          v.pipe(v.nullable(v.number()), v.description('GPS coordinate (latitude)')),
        ),
        longitude: v.optional(
          v.pipe(v.nullable(v.number()), v.description('GPS coordinate (longitude)')),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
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
          v.maxCodePoints(100),
        ),
        status: v.optional(
          v.picklist(['planned', 'staging', 'active', 'decommissioning', 'retired']),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        time_zone: v.optional(v.nullable(v.string())),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
  getDcimVirtualChassis: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          domain: v.string(),
          name: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          master_id: v.string(),
          master: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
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
          domain__empty: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          master_id__n: v.string(),
          master__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          ordering: v.string(),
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
  putDcimVirtualChassis: t.procedure
    .input(WritableVirtualChassisSchema)
    .output(VirtualChassisSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimVirtualChassis: t.procedure
    .input(WritableVirtualChassisSchema)
    .output(VirtualChassisSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimVirtualChassis: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimVirtualChassis: t.procedure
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
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        domain: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        master: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        member_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        domain: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        master: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        member_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(VirtualChassisSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimVirtualDeviceContexts: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          device: v.string(),
          name: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          device_id: v.string(),
          status: v.string(),
          has_primary_ip: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          device__n: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          device_id__n: v.string(),
          status__n: v.string(),
          ordering: v.string(),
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
        results: v.array(VirtualDeviceContextSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimVirtualDeviceContexts: t.procedure
    .input(WritableVirtualDeviceContextSchema)
    .output(VirtualDeviceContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimVirtualDeviceContexts: t.procedure
    .input(WritableVirtualDeviceContextSchema)
    .output(VirtualDeviceContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimVirtualDeviceContexts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimVirtualDeviceContexts: t.procedure
    .input(WritableVirtualDeviceContextSchema)
    .output(VirtualDeviceContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimVirtualDeviceContextsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(VirtualDeviceContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimVirtualDeviceContextsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        identifier: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
            v.description('Numeric identifier unique to the parent device'),
          ),
        ),
        interface_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        primary_ip: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        primary_ip4: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        primary_ip6: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        status: v.picklist(['active', 'planned', 'offline']),
        tags: v.optional(v.array(NestedTagSchema)),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(VirtualDeviceContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimVirtualDeviceContextsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimVirtualDeviceContextsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        identifier: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
            v.description('Numeric identifier unique to the parent device'),
          ),
        ),
        interface_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        primary_ip: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        primary_ip4: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        primary_ip6: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        status: v.picklist(['active', 'planned', 'offline']),
        tags: v.optional(v.array(NestedTagSchema)),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(VirtualDeviceContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
