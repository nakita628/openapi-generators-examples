import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          cable: Schema.optionalKey(Schema.String),
          cable_end: Schema.optionalKey(Schema.String),
          termination_type: Schema.optionalKey(Schema.String),
          termination_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          cable__n: Schema.optionalKey(Schema.String),
          cable_end__n: Schema.optionalKey(Schema.String),
          termination_type__n: Schema.optionalKey(Schema.String),
          termination_id__n: Schema.optionalKey(Schema.String),
          termination_id__lte: Schema.optionalKey(Schema.String),
          termination_id__lt: Schema.optionalKey(Schema.String),
          termination_id__gte: Schema.optionalKey(Schema.String),
          termination_id__gt: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(CableTerminationSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimCableTerminations: t.procedure
    .input(Schema.toStandardSchemaV1(CableTerminationSchema))
    .output(Schema.toStandardSchemaV1(CableTerminationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimCableTerminations: t.procedure
    .input(Schema.toStandardSchemaV1(CableTerminationSchema))
    .output(Schema.toStandardSchemaV1(CableTerminationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimCableTerminations: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimCableTerminations: t.procedure
    .input(Schema.toStandardSchemaV1(CableTerminationSchema))
    .output(Schema.toStandardSchemaV1(CableTerminationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimCableTerminationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(CableTerminationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimCableTerminationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          cable: Schema.Number.check(Schema.isInt()),
          cable_end: Schema.Literals(['A', 'B']),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          termination: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
          termination_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
          termination_type: Schema.String,
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CableTerminationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimCableTerminationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimCableTerminationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          cable: Schema.Number.check(Schema.isInt()),
          cable_end: Schema.Literals(['A', 'B']),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          termination: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
          termination_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
          termination_type: Schema.String,
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CableTerminationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimCables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          length: Schema.optionalKey(Schema.String),
          length_unit: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          termination_a_type: Schema.optionalKey(Schema.String),
          termination_a_id: Schema.optionalKey(Schema.String),
          termination_b_type: Schema.optionalKey(Schema.String),
          termination_b_id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          length__n: Schema.optionalKey(Schema.String),
          length__lte: Schema.optionalKey(Schema.String),
          length__lt: Schema.optionalKey(Schema.String),
          length__gte: Schema.optionalKey(Schema.String),
          length__gt: Schema.optionalKey(Schema.String),
          length_unit__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          termination_a_type__n: Schema.optionalKey(Schema.String),
          termination_a_id__n: Schema.optionalKey(Schema.String),
          termination_a_id__lte: Schema.optionalKey(Schema.String),
          termination_a_id__lt: Schema.optionalKey(Schema.String),
          termination_a_id__gte: Schema.optionalKey(Schema.String),
          termination_a_id__gt: Schema.optionalKey(Schema.String),
          termination_b_type__n: Schema.optionalKey(Schema.String),
          termination_b_id__n: Schema.optionalKey(Schema.String),
          termination_b_id__lte: Schema.optionalKey(Schema.String),
          termination_b_id__lt: Schema.optionalKey(Schema.String),
          termination_b_id__gte: Schema.optionalKey(Schema.String),
          termination_b_id__gt: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          color__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(CableSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimCables: t.procedure
    .input(Schema.toStandardSchemaV1(WritableCableSchema))
    .output(Schema.toStandardSchemaV1(CableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimCables: t.procedure
    .input(Schema.toStandardSchemaV1(WritableCableSchema))
    .output(Schema.toStandardSchemaV1(CableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimCables: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimCables: t.procedure
    .input(Schema.toStandardSchemaV1(WritableCableSchema))
    .output(Schema.toStandardSchemaV1(CableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimCablesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(CableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimCablesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          a_terminations: Schema.optionalKey(Schema.Array(GenericObjectSchema)),
          b_terminations: Schema.optionalKey(Schema.Array(GenericObjectSchema)),
          color: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{6}$/),
              Schema.makeFilter((input) => [...input].length <= 6, {
                expected: 'a string of at most 6 characters',
              }),
            ),
          ),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          length: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          length_unit: Schema.optionalKey(Schema.Literals(['km', 'm', 'cm', 'mi', 'ft', 'in'])),
          status: Schema.optionalKey(Schema.Literals(['connected', 'planned', 'decommissioning'])),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          type: Schema.optionalKey(
            Schema.Literals([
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
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimCablesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimCablesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          a_terminations: Schema.optionalKey(Schema.Array(GenericObjectSchema)),
          b_terminations: Schema.optionalKey(Schema.Array(GenericObjectSchema)),
          color: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{6}$/),
              Schema.makeFilter((input) => [...input].length <= 6, {
                expected: 'a string of at most 6 characters',
              }),
            ),
          ),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          length: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          length_unit: Schema.optionalKey(Schema.Literals(['km', 'm', 'cm', 'mi', 'ft', 'in'])),
          status: Schema.optionalKey(Schema.Literals(['connected', 'planned', 'decommissioning'])),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          type: Schema.optionalKey(
            Schema.Literals([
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
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConnectedDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ peer_device: Schema.String, peer_interface: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsolePortTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          devicetype_id: Schema.optionalKey(Schema.String),
          moduletype_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
          moduletype_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(ConsolePortTemplateSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimConsolePortTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableConsolePortTemplateSchema))
    .output(Schema.toStandardSchemaV1(ConsolePortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimConsolePortTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableConsolePortTemplateSchema))
    .output(Schema.toStandardSchemaV1(ConsolePortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimConsolePortTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimConsolePortTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableConsolePortTemplateSchema))
    .output(Schema.toStandardSchemaV1(ConsolePortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsolePortTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ConsolePortTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimConsolePortTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
          type: Schema.optionalKey(
            Schema.Literals([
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
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsolePortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimConsolePortTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimConsolePortTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
          type: Schema.optionalKey(
            Schema.Literals([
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
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsolePortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsolePorts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          cable_end: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis: Schema.optionalKey(Schema.String),
          module_id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
          occupied: Schema.optionalKey(Schema.String),
          connected: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          cable_end__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          rack__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          virtual_chassis__n: Schema.optionalKey(Schema.String),
          module_id__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(ConsolePortSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimConsolePorts: t.procedure
    .input(Schema.toStandardSchemaV1(WritableConsolePortSchema))
    .output(Schema.toStandardSchemaV1(ConsolePortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimConsolePorts: t.procedure
    .input(Schema.toStandardSchemaV1(WritableConsolePortSchema))
    .output(Schema.toStandardSchemaV1(ConsolePortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimConsolePorts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimConsolePorts: t.procedure
    .input(Schema.toStandardSchemaV1(WritableConsolePortSchema))
    .output(Schema.toStandardSchemaV1(ConsolePortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsolePortsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ConsolePortSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimConsolePortsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          cable: Schema.optionalKey(NestedCableSchema),
          cable_end: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ readOnly: true }),
          ),
          connected_endpoints: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description:
                '\nReturn the appropriate serializer for the type of connected object.\n',
              readOnly: true,
            }),
          ),
          connected_endpoints_reachable: Schema.optionalKey(
            Schema.Boolean.annotate({ readOnly: true }),
          ),
          connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          link_peers: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description: '\nReturn the appropriate serializer for the link termination model.\n',
              readOnly: true,
            }),
          ),
          link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          mark_connected: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
          ),
          module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          speed: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200]),
            ).annotate({ description: 'Port speed in bits per second' }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          type: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'Physical port type' }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsolePortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimConsolePortsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimConsolePortsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          cable: Schema.optionalKey(NestedCableSchema),
          cable_end: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ readOnly: true }),
          ),
          connected_endpoints: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description:
                '\nReturn the appropriate serializer for the type of connected object.\n',
              readOnly: true,
            }),
          ),
          connected_endpoints_reachable: Schema.optionalKey(
            Schema.Boolean.annotate({ readOnly: true }),
          ),
          connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          link_peers: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description: '\nReturn the appropriate serializer for the link termination model.\n',
              readOnly: true,
            }),
          ),
          link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          mark_connected: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
          ),
          module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          speed: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200]),
            ).annotate({ description: 'Port speed in bits per second' }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          type: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'Physical port type' }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsolePortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsolePortsIdTrace: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ConsolePortSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsoleServerPortTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          devicetype_id: Schema.optionalKey(Schema.String),
          moduletype_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
          moduletype_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(ConsoleServerPortTemplateSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimConsoleServerPortTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableConsoleServerPortTemplateSchema))
    .output(Schema.toStandardSchemaV1(ConsoleServerPortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimConsoleServerPortTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableConsoleServerPortTemplateSchema))
    .output(Schema.toStandardSchemaV1(ConsoleServerPortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimConsoleServerPortTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimConsoleServerPortTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableConsoleServerPortTemplateSchema))
    .output(Schema.toStandardSchemaV1(ConsoleServerPortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsoleServerPortTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ConsoleServerPortTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimConsoleServerPortTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
          type: Schema.optionalKey(
            Schema.Literals([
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
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsoleServerPortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimConsoleServerPortTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimConsoleServerPortTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
          type: Schema.optionalKey(
            Schema.Literals([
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
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsoleServerPortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsoleServerPorts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          cable_end: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis: Schema.optionalKey(Schema.String),
          module_id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
          occupied: Schema.optionalKey(Schema.String),
          connected: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          cable_end__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          rack__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          virtual_chassis__n: Schema.optionalKey(Schema.String),
          module_id__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(ConsoleServerPortSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimConsoleServerPorts: t.procedure
    .input(Schema.toStandardSchemaV1(WritableConsoleServerPortSchema))
    .output(Schema.toStandardSchemaV1(ConsoleServerPortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimConsoleServerPorts: t.procedure
    .input(Schema.toStandardSchemaV1(WritableConsoleServerPortSchema))
    .output(Schema.toStandardSchemaV1(ConsoleServerPortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimConsoleServerPorts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimConsoleServerPorts: t.procedure
    .input(Schema.toStandardSchemaV1(WritableConsoleServerPortSchema))
    .output(Schema.toStandardSchemaV1(ConsoleServerPortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsoleServerPortsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ConsoleServerPortSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimConsoleServerPortsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          cable: Schema.optionalKey(NestedCableSchema),
          cable_end: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ readOnly: true }),
          ),
          connected_endpoints: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description:
                '\nReturn the appropriate serializer for the type of connected object.\n',
              readOnly: true,
            }),
          ),
          connected_endpoints_reachable: Schema.optionalKey(
            Schema.Boolean.annotate({ readOnly: true }),
          ),
          connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          link_peers: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description: '\nReturn the appropriate serializer for the link termination model.\n',
              readOnly: true,
            }),
          ),
          link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          mark_connected: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
          ),
          module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          speed: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200]),
            ).annotate({ description: 'Port speed in bits per second' }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          type: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'Physical port type' }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsoleServerPortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimConsoleServerPortsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimConsoleServerPortsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          cable: Schema.optionalKey(NestedCableSchema),
          cable_end: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ readOnly: true }),
          ),
          connected_endpoints: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description:
                '\nReturn the appropriate serializer for the type of connected object.\n',
              readOnly: true,
            }),
          ),
          connected_endpoints_reachable: Schema.optionalKey(
            Schema.Boolean.annotate({ readOnly: true }),
          ),
          connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          link_peers: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description: '\nReturn the appropriate serializer for the link termination model.\n',
              readOnly: true,
            }),
          ),
          link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          mark_connected: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
          ),
          module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          speed: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200]),
            ).annotate({ description: 'Port speed in bits per second' }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          type: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'Physical port type' }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsoleServerPortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimConsoleServerPortsIdTrace: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ConsoleServerPortSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDeviceBayTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          devicetype_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(DeviceBayTemplateSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimDeviceBayTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableDeviceBayTemplateSchema))
    .output(Schema.toStandardSchemaV1(DeviceBayTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimDeviceBayTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableDeviceBayTemplateSchema))
    .output(Schema.toStandardSchemaV1(DeviceBayTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDeviceBayTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimDeviceBayTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableDeviceBayTemplateSchema))
    .output(Schema.toStandardSchemaV1(DeviceBayTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDeviceBayTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(DeviceBayTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimDeviceBayTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_type: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceBayTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDeviceBayTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimDeviceBayTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_type: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceBayTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDeviceBays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          rack__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          virtual_chassis__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(DeviceBaySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimDeviceBays: t.procedure
    .input(Schema.toStandardSchemaV1(WritableDeviceBaySchema))
    .output(Schema.toStandardSchemaV1(DeviceBaySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimDeviceBays: t.procedure
    .input(Schema.toStandardSchemaV1(WritableDeviceBaySchema))
    .output(Schema.toStandardSchemaV1(DeviceBaySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDeviceBays: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimDeviceBays: t.procedure
    .input(Schema.toStandardSchemaV1(WritableDeviceBaySchema))
    .output(Schema.toStandardSchemaV1(DeviceBaySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDeviceBaysId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(DeviceBaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimDeviceBaysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          installed_device: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceBaySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDeviceBaysId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimDeviceBaysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          installed_device: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceBaySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDeviceRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          vm_role: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          color__n: Schema.optionalKey(Schema.String),
          color__ic: Schema.optionalKey(Schema.String),
          color__nic: Schema.optionalKey(Schema.String),
          color__iew: Schema.optionalKey(Schema.String),
          color__niew: Schema.optionalKey(Schema.String),
          color__isw: Schema.optionalKey(Schema.String),
          color__nisw: Schema.optionalKey(Schema.String),
          color__ie: Schema.optionalKey(Schema.String),
          color__nie: Schema.optionalKey(Schema.String),
          color__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(DeviceRoleSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimDeviceRoles: t.procedure
    .input(Schema.toStandardSchemaV1(DeviceRoleSchema))
    .output(Schema.toStandardSchemaV1(DeviceRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimDeviceRoles: t.procedure
    .input(Schema.toStandardSchemaV1(DeviceRoleSchema))
    .output(Schema.toStandardSchemaV1(DeviceRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDeviceRoles: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimDeviceRoles: t.procedure
    .input(Schema.toStandardSchemaV1(DeviceRoleSchema))
    .output(Schema.toStandardSchemaV1(DeviceRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDeviceRolesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(DeviceRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimDeviceRolesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          color: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{6}$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 6, {
                expected: 'a string of at most 6 characters',
              }),
            ),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          virtualmachine_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          vm_role: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Virtual machines may be assigned to this role',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDeviceRolesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimDeviceRolesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          color: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{6}$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 6, {
                expected: 'a string of at most 6 characters',
              }),
            ),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          virtualmachine_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          vm_role: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Virtual machines may be assigned to this role',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDeviceTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          part_number: Schema.optionalKey(Schema.String),
          u_height: Schema.optionalKey(Schema.String),
          is_full_depth: Schema.optionalKey(Schema.String),
          subdevice_role: Schema.optionalKey(Schema.String),
          airflow: Schema.optionalKey(Schema.String),
          weight: Schema.optionalKey(Schema.String),
          weight_unit: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          manufacturer_id: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          has_front_image: Schema.optionalKey(Schema.String),
          has_rear_image: Schema.optionalKey(Schema.String),
          console_ports: Schema.optionalKey(Schema.String),
          console_server_ports: Schema.optionalKey(Schema.String),
          power_ports: Schema.optionalKey(Schema.String),
          power_outlets: Schema.optionalKey(Schema.String),
          interfaces: Schema.optionalKey(Schema.String),
          pass_through_ports: Schema.optionalKey(Schema.String),
          module_bays: Schema.optionalKey(Schema.String),
          device_bays: Schema.optionalKey(Schema.String),
          inventory_items: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          model__n: Schema.optionalKey(Schema.String),
          model__ic: Schema.optionalKey(Schema.String),
          model__nic: Schema.optionalKey(Schema.String),
          model__iew: Schema.optionalKey(Schema.String),
          model__niew: Schema.optionalKey(Schema.String),
          model__isw: Schema.optionalKey(Schema.String),
          model__nisw: Schema.optionalKey(Schema.String),
          model__ie: Schema.optionalKey(Schema.String),
          model__nie: Schema.optionalKey(Schema.String),
          model__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          part_number__n: Schema.optionalKey(Schema.String),
          part_number__ic: Schema.optionalKey(Schema.String),
          part_number__nic: Schema.optionalKey(Schema.String),
          part_number__iew: Schema.optionalKey(Schema.String),
          part_number__niew: Schema.optionalKey(Schema.String),
          part_number__isw: Schema.optionalKey(Schema.String),
          part_number__nisw: Schema.optionalKey(Schema.String),
          part_number__ie: Schema.optionalKey(Schema.String),
          part_number__nie: Schema.optionalKey(Schema.String),
          part_number__empty: Schema.optionalKey(Schema.String),
          u_height__n: Schema.optionalKey(Schema.String),
          u_height__lte: Schema.optionalKey(Schema.String),
          u_height__lt: Schema.optionalKey(Schema.String),
          u_height__gte: Schema.optionalKey(Schema.String),
          u_height__gt: Schema.optionalKey(Schema.String),
          subdevice_role__n: Schema.optionalKey(Schema.String),
          airflow__n: Schema.optionalKey(Schema.String),
          weight__n: Schema.optionalKey(Schema.String),
          weight__lte: Schema.optionalKey(Schema.String),
          weight__lt: Schema.optionalKey(Schema.String),
          weight__gte: Schema.optionalKey(Schema.String),
          weight__gt: Schema.optionalKey(Schema.String),
          weight_unit__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          manufacturer_id__n: Schema.optionalKey(Schema.String),
          manufacturer__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(DeviceTypeSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimDeviceTypes: t.procedure
    .input(Schema.toStandardSchemaV1(WritableDeviceTypeSchema))
    .output(Schema.toStandardSchemaV1(DeviceTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimDeviceTypes: t.procedure
    .input(Schema.toStandardSchemaV1(WritableDeviceTypeSchema))
    .output(Schema.toStandardSchemaV1(DeviceTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDeviceTypes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimDeviceTypes: t.procedure
    .input(Schema.toStandardSchemaV1(WritableDeviceTypeSchema))
    .output(Schema.toStandardSchemaV1(DeviceTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDeviceTypesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(DeviceTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimDeviceTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          airflow: Schema.optionalKey(
            Schema.Literals([
              'front-to-rear',
              'rear-to-front',
              'left-to-right',
              'right-to-left',
              'side-to-rear',
              'passive',
              'mixed',
            ]),
          ),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          front_image: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          is_full_depth: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Device consumes both front and rear rack faces',
            }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          manufacturer: Schema.Number.check(Schema.isInt()),
          model: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          part_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Discrete part number (optional)' }),
          ),
          rear_image: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          subdevice_role: Schema.optionalKey(
            Schema.Literals(['parent', 'child']).annotate({
              description:
                'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          u_height: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          weight: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          weight_unit: Schema.optionalKey(Schema.Literals(['kg', 'g', 'lb', 'oz'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDeviceTypesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimDeviceTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          airflow: Schema.optionalKey(
            Schema.Literals([
              'front-to-rear',
              'rear-to-front',
              'left-to-right',
              'right-to-left',
              'side-to-rear',
              'passive',
              'mixed',
            ]),
          ),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          front_image: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          is_full_depth: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Device consumes both front and rear rack faces',
            }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          manufacturer: Schema.Number.check(Schema.isInt()),
          model: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          part_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Discrete part number (optional)' }),
          ),
          rear_image: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          subdevice_role: Schema.optionalKey(
            Schema.Literals(['parent', 'child']).annotate({
              description:
                'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          u_height: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          weight: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          weight_unit: Schema.optionalKey(Schema.Literals(['kg', 'g', 'lb', 'oz'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          asset_tag: Schema.optionalKey(Schema.String),
          face: Schema.optionalKey(Schema.String),
          position: Schema.optionalKey(Schema.String),
          airflow: Schema.optionalKey(Schema.String),
          vc_position: Schema.optionalKey(Schema.String),
          vc_priority: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          contact: Schema.optionalKey(Schema.String),
          contact_role: Schema.optionalKey(Schema.String),
          contact_group: Schema.optionalKey(Schema.String),
          local_context_data: Schema.optionalKey(Schema.String),
          manufacturer_id: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          device_type: Schema.optionalKey(Schema.String),
          device_type_id: Schema.optionalKey(Schema.String),
          role_id: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          parent_device_id: Schema.optionalKey(Schema.String),
          platform_id: Schema.optionalKey(Schema.String),
          platform: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          cluster_id: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          is_full_depth: Schema.optionalKey(Schema.String),
          mac_address: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          has_primary_ip: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis_member: Schema.optionalKey(Schema.String),
          console_ports: Schema.optionalKey(Schema.String),
          console_server_ports: Schema.optionalKey(Schema.String),
          power_ports: Schema.optionalKey(Schema.String),
          power_outlets: Schema.optionalKey(Schema.String),
          interfaces: Schema.optionalKey(Schema.String),
          pass_through_ports: Schema.optionalKey(Schema.String),
          module_bays: Schema.optionalKey(Schema.String),
          device_bays: Schema.optionalKey(Schema.String),
          primary_ip4_id: Schema.optionalKey(Schema.String),
          primary_ip6_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          asset_tag__n: Schema.optionalKey(Schema.String),
          asset_tag__ic: Schema.optionalKey(Schema.String),
          asset_tag__nic: Schema.optionalKey(Schema.String),
          asset_tag__iew: Schema.optionalKey(Schema.String),
          asset_tag__niew: Schema.optionalKey(Schema.String),
          asset_tag__isw: Schema.optionalKey(Schema.String),
          asset_tag__nisw: Schema.optionalKey(Schema.String),
          asset_tag__ie: Schema.optionalKey(Schema.String),
          asset_tag__nie: Schema.optionalKey(Schema.String),
          asset_tag__empty: Schema.optionalKey(Schema.String),
          face__n: Schema.optionalKey(Schema.String),
          position__n: Schema.optionalKey(Schema.String),
          position__lte: Schema.optionalKey(Schema.String),
          position__lt: Schema.optionalKey(Schema.String),
          position__gte: Schema.optionalKey(Schema.String),
          position__gt: Schema.optionalKey(Schema.String),
          airflow__n: Schema.optionalKey(Schema.String),
          vc_position__n: Schema.optionalKey(Schema.String),
          vc_position__lte: Schema.optionalKey(Schema.String),
          vc_position__lt: Schema.optionalKey(Schema.String),
          vc_position__gte: Schema.optionalKey(Schema.String),
          vc_position__gt: Schema.optionalKey(Schema.String),
          vc_priority__n: Schema.optionalKey(Schema.String),
          vc_priority__lte: Schema.optionalKey(Schema.String),
          vc_priority__lt: Schema.optionalKey(Schema.String),
          vc_priority__gte: Schema.optionalKey(Schema.String),
          vc_priority__gt: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          contact__n: Schema.optionalKey(Schema.String),
          contact_role__n: Schema.optionalKey(Schema.String),
          contact_group__n: Schema.optionalKey(Schema.String),
          manufacturer_id__n: Schema.optionalKey(Schema.String),
          manufacturer__n: Schema.optionalKey(Schema.String),
          device_type__n: Schema.optionalKey(Schema.String),
          device_type_id__n: Schema.optionalKey(Schema.String),
          role_id__n: Schema.optionalKey(Schema.String),
          role__n: Schema.optionalKey(Schema.String),
          parent_device_id__n: Schema.optionalKey(Schema.String),
          platform_id__n: Schema.optionalKey(Schema.String),
          platform__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          cluster_id__n: Schema.optionalKey(Schema.String),
          model__n: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          mac_address__n: Schema.optionalKey(Schema.String),
          mac_address__ic: Schema.optionalKey(Schema.String),
          mac_address__nic: Schema.optionalKey(Schema.String),
          mac_address__iew: Schema.optionalKey(Schema.String),
          mac_address__niew: Schema.optionalKey(Schema.String),
          mac_address__isw: Schema.optionalKey(Schema.String),
          mac_address__nisw: Schema.optionalKey(Schema.String),
          mac_address__ie: Schema.optionalKey(Schema.String),
          mac_address__nie: Schema.optionalKey(Schema.String),
          serial__n: Schema.optionalKey(Schema.String),
          serial__ic: Schema.optionalKey(Schema.String),
          serial__nic: Schema.optionalKey(Schema.String),
          serial__iew: Schema.optionalKey(Schema.String),
          serial__niew: Schema.optionalKey(Schema.String),
          serial__isw: Schema.optionalKey(Schema.String),
          serial__nisw: Schema.optionalKey(Schema.String),
          serial__ie: Schema.optionalKey(Schema.String),
          serial__nie: Schema.optionalKey(Schema.String),
          serial__empty: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          primary_ip4_id__n: Schema.optionalKey(Schema.String),
          primary_ip6_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(DeviceWithConfigContextSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimDevices: t.procedure
    .input(Schema.toStandardSchemaV1(WritableDeviceWithConfigContextSchema))
    .output(Schema.toStandardSchemaV1(DeviceWithConfigContextSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimDevices: t.procedure
    .input(Schema.toStandardSchemaV1(WritableDeviceWithConfigContextSchema))
    .output(Schema.toStandardSchemaV1(DeviceWithConfigContextSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDevices: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimDevices: t.procedure
    .input(Schema.toStandardSchemaV1(WritableDeviceWithConfigContextSchema))
    .output(Schema.toStandardSchemaV1(DeviceWithConfigContextSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDevicesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(DeviceWithConfigContextSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimDevicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          airflow: Schema.optionalKey(
            Schema.Literals([
              'front-to-rear',
              'rear-to-front',
              'left-to-right',
              'right-to-left',
              'side-to-rear',
              'passive',
              'mixed',
            ]),
          ),
          asset_tag: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ description: 'A unique tag used to identify this device' }),
          ),
          cluster: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          comments: Schema.optionalKey(Schema.String),
          config_context: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_role: Schema.Number.check(Schema.isInt()),
          device_type: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          face: Schema.optionalKey(Schema.Literals(['front', 'rear'])),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          local_context_data: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          location: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ),
            ),
          ),
          parent_device: Schema.optionalKey(NestedDeviceSchema),
          platform: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          position: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0.5))),
          ),
          primary_ip: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          primary_ip4: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          primary_ip6: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          rack: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          serial: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
          site: Schema.Number.check(Schema.isInt()),
          status: Schema.optionalKey(
            Schema.Literals([
              'offline',
              'active',
              'planned',
              'staged',
              'failed',
              'inventory',
              'decommissioning',
            ]),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          vc_position: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(255),
              ),
            ),
          ),
          vc_priority: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(255),
              ),
            ),
          ),
          virtual_chassis: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceWithConfigContextSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimDevicesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimDevicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          airflow: Schema.optionalKey(
            Schema.Literals([
              'front-to-rear',
              'rear-to-front',
              'left-to-right',
              'right-to-left',
              'side-to-rear',
              'passive',
              'mixed',
            ]),
          ),
          asset_tag: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ description: 'A unique tag used to identify this device' }),
          ),
          cluster: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          comments: Schema.optionalKey(Schema.String),
          config_context: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_role: Schema.Number.check(Schema.isInt()),
          device_type: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          face: Schema.optionalKey(Schema.Literals(['front', 'rear'])),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          local_context_data: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          location: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ),
            ),
          ),
          parent_device: Schema.optionalKey(NestedDeviceSchema),
          platform: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          position: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0.5))),
          ),
          primary_ip: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          primary_ip4: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          primary_ip6: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          rack: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          serial: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
          site: Schema.Number.check(Schema.isInt()),
          status: Schema.optionalKey(
            Schema.Literals([
              'offline',
              'active',
              'planned',
              'staged',
              'failed',
              'inventory',
              'decommissioning',
            ]),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          vc_position: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(255),
              ),
            ),
          ),
          vc_priority: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(255),
              ),
            ),
          ),
          virtual_chassis: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceWithConfigContextSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimDevicesIdNapalm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.check(Schema.isInt()), method: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceNAPALMSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimFrontPortTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          devicetype_id: Schema.optionalKey(Schema.String),
          moduletype_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          color__n: Schema.optionalKey(Schema.String),
          color__ic: Schema.optionalKey(Schema.String),
          color__nic: Schema.optionalKey(Schema.String),
          color__iew: Schema.optionalKey(Schema.String),
          color__niew: Schema.optionalKey(Schema.String),
          color__isw: Schema.optionalKey(Schema.String),
          color__nisw: Schema.optionalKey(Schema.String),
          color__ie: Schema.optionalKey(Schema.String),
          color__nie: Schema.optionalKey(Schema.String),
          color__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
          moduletype_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(FrontPortTemplateSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimFrontPortTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableFrontPortTemplateSchema))
    .output(Schema.toStandardSchemaV1(FrontPortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimFrontPortTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableFrontPortTemplateSchema))
    .output(Schema.toStandardSchemaV1(FrontPortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimFrontPortTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimFrontPortTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableFrontPortTemplateSchema))
    .output(Schema.toStandardSchemaV1(FrontPortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimFrontPortTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(FrontPortTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimFrontPortTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          color: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{6}$/),
              Schema.makeFilter((input) => [...input].length <= 6, {
                expected: 'a string of at most 6 characters',
              }),
            ),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
          rear_port: Schema.Number.check(Schema.isInt()),
          rear_port_position: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          type: Schema.Literals([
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
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FrontPortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimFrontPortTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimFrontPortTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          color: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{6}$/),
              Schema.makeFilter((input) => [...input].length <= 6, {
                expected: 'a string of at most 6 characters',
              }),
            ),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
          rear_port: Schema.Number.check(Schema.isInt()),
          rear_port_position: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          type: Schema.Literals([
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
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FrontPortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimFrontPorts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          cable_end: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis: Schema.optionalKey(Schema.String),
          module_id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
          occupied: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          color__n: Schema.optionalKey(Schema.String),
          color__ic: Schema.optionalKey(Schema.String),
          color__nic: Schema.optionalKey(Schema.String),
          color__iew: Schema.optionalKey(Schema.String),
          color__niew: Schema.optionalKey(Schema.String),
          color__isw: Schema.optionalKey(Schema.String),
          color__nisw: Schema.optionalKey(Schema.String),
          color__ie: Schema.optionalKey(Schema.String),
          color__nie: Schema.optionalKey(Schema.String),
          color__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          cable_end__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          rack__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          virtual_chassis__n: Schema.optionalKey(Schema.String),
          module_id__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(FrontPortSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimFrontPorts: t.procedure
    .input(Schema.toStandardSchemaV1(WritableFrontPortSchema))
    .output(Schema.toStandardSchemaV1(FrontPortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimFrontPorts: t.procedure
    .input(Schema.toStandardSchemaV1(WritableFrontPortSchema))
    .output(Schema.toStandardSchemaV1(FrontPortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimFrontPorts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimFrontPorts: t.procedure
    .input(Schema.toStandardSchemaV1(WritableFrontPortSchema))
    .output(Schema.toStandardSchemaV1(FrontPortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimFrontPortsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(FrontPortSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimFrontPortsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          cable: Schema.optionalKey(NestedCableSchema),
          cable_end: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ readOnly: true }),
          ),
          color: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{6}$/),
              Schema.makeFilter((input) => [...input].length <= 6, {
                expected: 'a string of at most 6 characters',
              }),
            ),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          link_peers: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description: '\nReturn the appropriate serializer for the link termination model.\n',
              readOnly: true,
            }),
          ),
          link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          mark_connected: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
          ),
          module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          rear_port: Schema.Number.check(Schema.isInt()),
          rear_port_position: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          type: Schema.Literals([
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
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FrontPortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimFrontPortsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimFrontPortsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          cable: Schema.optionalKey(NestedCableSchema),
          cable_end: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ readOnly: true }),
          ),
          color: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{6}$/),
              Schema.makeFilter((input) => [...input].length <= 6, {
                expected: 'a string of at most 6 characters',
              }),
            ),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          link_peers: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description: '\nReturn the appropriate serializer for the link termination model.\n',
              readOnly: true,
            }),
          ),
          link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          mark_connected: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
          ),
          module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          rear_port: Schema.Number.check(Schema.isInt()),
          rear_port_position: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          type: Schema.Literals([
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
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FrontPortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimFrontPortsIdPaths: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(FrontPortSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInterfaceTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          mgmt_only: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          devicetype_id: Schema.optionalKey(Schema.String),
          moduletype_id: Schema.optionalKey(Schema.String),
          poe_mode: Schema.optionalKey(Schema.String),
          poe_type: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
          moduletype_id__n: Schema.optionalKey(Schema.String),
          poe_mode__n: Schema.optionalKey(Schema.String),
          poe_type__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(InterfaceTemplateSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInterfaceTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableInterfaceTemplateSchema))
    .output(Schema.toStandardSchemaV1(InterfaceTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimInterfaceTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableInterfaceTemplateSchema))
    .output(Schema.toStandardSchemaV1(InterfaceTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInterfaceTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimInterfaceTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableInterfaceTemplateSchema))
    .output(Schema.toStandardSchemaV1(InterfaceTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInterfaceTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(InterfaceTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInterfaceTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          mgmt_only: Schema.optionalKey(Schema.Boolean),
          module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
          poe_mode: Schema.optionalKey(Schema.Literals(['pd', 'pse'])),
          poe_type: Schema.optionalKey(
            Schema.Literals([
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
          type: Schema.Literals([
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
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InterfaceTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInterfaceTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimInterfaceTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          mgmt_only: Schema.optionalKey(Schema.Boolean),
          module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
          poe_mode: Schema.optionalKey(Schema.Literals(['pd', 'pse'])),
          poe_type: Schema.optionalKey(
            Schema.Literals([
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
          type: Schema.Literals([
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
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InterfaceTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInterfaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.String),
          mtu: Schema.optionalKey(Schema.String),
          mgmt_only: Schema.optionalKey(Schema.String),
          poe_mode: Schema.optionalKey(Schema.String),
          poe_type: Schema.optionalKey(Schema.String),
          mode: Schema.optionalKey(Schema.String),
          rf_role: Schema.optionalKey(Schema.String),
          rf_channel: Schema.optionalKey(Schema.String),
          rf_channel_frequency: Schema.optionalKey(Schema.String),
          rf_channel_width: Schema.optionalKey(Schema.String),
          tx_power: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          cable_end: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis: Schema.optionalKey(Schema.String),
          module_id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
          occupied: Schema.optionalKey(Schema.String),
          connected: Schema.optionalKey(Schema.String),
          kind: Schema.optionalKey(Schema.String),
          parent_id: Schema.optionalKey(Schema.String),
          bridge_id: Schema.optionalKey(Schema.String),
          lag_id: Schema.optionalKey(Schema.String),
          speed: Schema.optionalKey(Schema.String),
          duplex: Schema.optionalKey(Schema.String),
          mac_address: Schema.optionalKey(Schema.String),
          wwn: Schema.optionalKey(Schema.String),
          vlan_id: Schema.optionalKey(Schema.String),
          vlan: Schema.optionalKey(Schema.String),
          vrf_id: Schema.optionalKey(Schema.String),
          vrf: Schema.optionalKey(Schema.String),
          vdc_id: Schema.optionalKey(Schema.String),
          vdc_identifier: Schema.optionalKey(Schema.String),
          vdc: Schema.optionalKey(Schema.String),
          l2vpn_id: Schema.optionalKey(Schema.String),
          l2vpn: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          mtu__n: Schema.optionalKey(Schema.String),
          mtu__lte: Schema.optionalKey(Schema.String),
          mtu__lt: Schema.optionalKey(Schema.String),
          mtu__gte: Schema.optionalKey(Schema.String),
          mtu__gt: Schema.optionalKey(Schema.String),
          poe_mode__n: Schema.optionalKey(Schema.String),
          poe_type__n: Schema.optionalKey(Schema.String),
          mode__n: Schema.optionalKey(Schema.String),
          rf_role__n: Schema.optionalKey(Schema.String),
          rf_channel__n: Schema.optionalKey(Schema.String),
          rf_channel_frequency__n: Schema.optionalKey(Schema.String),
          rf_channel_frequency__lte: Schema.optionalKey(Schema.String),
          rf_channel_frequency__lt: Schema.optionalKey(Schema.String),
          rf_channel_frequency__gte: Schema.optionalKey(Schema.String),
          rf_channel_frequency__gt: Schema.optionalKey(Schema.String),
          rf_channel_width__n: Schema.optionalKey(Schema.String),
          rf_channel_width__lte: Schema.optionalKey(Schema.String),
          rf_channel_width__lt: Schema.optionalKey(Schema.String),
          rf_channel_width__gte: Schema.optionalKey(Schema.String),
          rf_channel_width__gt: Schema.optionalKey(Schema.String),
          tx_power__n: Schema.optionalKey(Schema.String),
          tx_power__lte: Schema.optionalKey(Schema.String),
          tx_power__lt: Schema.optionalKey(Schema.String),
          tx_power__gte: Schema.optionalKey(Schema.String),
          tx_power__gt: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          cable_end__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          rack__n: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          virtual_chassis__n: Schema.optionalKey(Schema.String),
          module_id__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          parent_id__n: Schema.optionalKey(Schema.String),
          bridge_id__n: Schema.optionalKey(Schema.String),
          lag_id__n: Schema.optionalKey(Schema.String),
          speed__n: Schema.optionalKey(Schema.String),
          speed__lte: Schema.optionalKey(Schema.String),
          speed__lt: Schema.optionalKey(Schema.String),
          speed__gte: Schema.optionalKey(Schema.String),
          speed__gt: Schema.optionalKey(Schema.String),
          duplex__n: Schema.optionalKey(Schema.String),
          mac_address__n: Schema.optionalKey(Schema.String),
          mac_address__ic: Schema.optionalKey(Schema.String),
          mac_address__nic: Schema.optionalKey(Schema.String),
          mac_address__iew: Schema.optionalKey(Schema.String),
          mac_address__niew: Schema.optionalKey(Schema.String),
          mac_address__isw: Schema.optionalKey(Schema.String),
          mac_address__nisw: Schema.optionalKey(Schema.String),
          mac_address__ie: Schema.optionalKey(Schema.String),
          mac_address__nie: Schema.optionalKey(Schema.String),
          wwn__n: Schema.optionalKey(Schema.String),
          wwn__ic: Schema.optionalKey(Schema.String),
          wwn__nic: Schema.optionalKey(Schema.String),
          wwn__iew: Schema.optionalKey(Schema.String),
          wwn__niew: Schema.optionalKey(Schema.String),
          wwn__isw: Schema.optionalKey(Schema.String),
          wwn__nisw: Schema.optionalKey(Schema.String),
          wwn__ie: Schema.optionalKey(Schema.String),
          wwn__nie: Schema.optionalKey(Schema.String),
          vrf_id__n: Schema.optionalKey(Schema.String),
          vrf__n: Schema.optionalKey(Schema.String),
          vdc_id__n: Schema.optionalKey(Schema.String),
          vdc_identifier__n: Schema.optionalKey(Schema.String),
          vdc__n: Schema.optionalKey(Schema.String),
          l2vpn_id__n: Schema.optionalKey(Schema.String),
          l2vpn__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(InterfaceSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInterfaces: t.procedure
    .input(Schema.toStandardSchemaV1(WritableInterfaceSchema))
    .output(Schema.toStandardSchemaV1(InterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimInterfaces: t.procedure
    .input(Schema.toStandardSchemaV1(WritableInterfaceSchema))
    .output(Schema.toStandardSchemaV1(InterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInterfaces: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimInterfaces: t.procedure
    .input(Schema.toStandardSchemaV1(WritableInterfaceSchema))
    .output(Schema.toStandardSchemaV1(InterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInterfacesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(InterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInterfacesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          bridge: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          cable: Schema.optionalKey(NestedCableSchema),
          cable_end: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ readOnly: true }),
          ),
          connected_endpoints: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description:
                '\nReturn the appropriate serializer for the type of connected object.\n',
              readOnly: true,
            }),
          ),
          connected_endpoints_reachable: Schema.optionalKey(
            Schema.Boolean.annotate({ readOnly: true }),
          ),
          connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          count_fhrp_groups: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          count_ipaddresses: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          duplex: Schema.optionalKey(Schema.NullOr(Schema.Literals(['half', 'full', 'auto']))),
          enabled: Schema.optionalKey(Schema.Boolean),
          l2vpn_termination: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          lag: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          link_peers: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description: '\nReturn the appropriate serializer for the link termination model.\n',
              readOnly: true,
            }),
          ),
          link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          mac_address: Schema.optionalKey(Schema.NullOr(Schema.String)),
          mark_connected: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
          ),
          mgmt_only: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'This interface is used only for out-of-band management',
            }),
          ),
          mode: Schema.optionalKey(Schema.Literals(['access', 'tagged', 'tagged-all'])),
          module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          mtu: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65536),
              ),
            ),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          poe_mode: Schema.optionalKey(Schema.Literals(['pd', 'pse'])),
          poe_type: Schema.optionalKey(
            Schema.Literals([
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
          rf_channel: Schema.optionalKey(
            Schema.Literals([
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
          rf_channel_frequency: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          rf_channel_width: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          rf_role: Schema.optionalKey(Schema.Literals(['ap', 'station'])),
          speed: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          tagged_vlans: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tx_power: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(127),
              ),
            ),
          ),
          type: Schema.Literals([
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
          untagged_vlan: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          vdcs: Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          vrf: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          wireless_lans: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          wireless_link: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          wwn: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: '64-bit World Wide Name' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInterfacesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimInterfacesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          bridge: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          cable: Schema.optionalKey(NestedCableSchema),
          cable_end: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ readOnly: true }),
          ),
          connected_endpoints: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description:
                '\nReturn the appropriate serializer for the type of connected object.\n',
              readOnly: true,
            }),
          ),
          connected_endpoints_reachable: Schema.optionalKey(
            Schema.Boolean.annotate({ readOnly: true }),
          ),
          connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          count_fhrp_groups: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          count_ipaddresses: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          duplex: Schema.optionalKey(Schema.NullOr(Schema.Literals(['half', 'full', 'auto']))),
          enabled: Schema.optionalKey(Schema.Boolean),
          l2vpn_termination: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          lag: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          link_peers: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description: '\nReturn the appropriate serializer for the link termination model.\n',
              readOnly: true,
            }),
          ),
          link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          mac_address: Schema.optionalKey(Schema.NullOr(Schema.String)),
          mark_connected: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
          ),
          mgmt_only: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'This interface is used only for out-of-band management',
            }),
          ),
          mode: Schema.optionalKey(Schema.Literals(['access', 'tagged', 'tagged-all'])),
          module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          mtu: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65536),
              ),
            ),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          poe_mode: Schema.optionalKey(Schema.Literals(['pd', 'pse'])),
          poe_type: Schema.optionalKey(
            Schema.Literals([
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
          rf_channel: Schema.optionalKey(
            Schema.Literals([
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
          rf_channel_frequency: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          rf_channel_width: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          rf_role: Schema.optionalKey(Schema.Literals(['ap', 'station'])),
          speed: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          tagged_vlans: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tx_power: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(127),
              ),
            ),
          ),
          type: Schema.Literals([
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
          untagged_vlan: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          vdcs: Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          vrf: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          wireless_lans: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          wireless_link: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          wwn: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: '64-bit World Wide Name' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInterfacesIdTrace: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(InterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInventoryItemRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          color__n: Schema.optionalKey(Schema.String),
          color__ic: Schema.optionalKey(Schema.String),
          color__nic: Schema.optionalKey(Schema.String),
          color__iew: Schema.optionalKey(Schema.String),
          color__niew: Schema.optionalKey(Schema.String),
          color__isw: Schema.optionalKey(Schema.String),
          color__nisw: Schema.optionalKey(Schema.String),
          color__ie: Schema.optionalKey(Schema.String),
          color__nie: Schema.optionalKey(Schema.String),
          color__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(InventoryItemRoleSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInventoryItemRoles: t.procedure
    .input(Schema.toStandardSchemaV1(InventoryItemRoleSchema))
    .output(Schema.toStandardSchemaV1(InventoryItemRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimInventoryItemRoles: t.procedure
    .input(Schema.toStandardSchemaV1(InventoryItemRoleSchema))
    .output(Schema.toStandardSchemaV1(InventoryItemRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInventoryItemRoles: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimInventoryItemRoles: t.procedure
    .input(Schema.toStandardSchemaV1(InventoryItemRoleSchema))
    .output(Schema.toStandardSchemaV1(InventoryItemRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInventoryItemRolesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(InventoryItemRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInventoryItemRolesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          color: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{6}$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 6, {
                expected: 'a string of at most 6 characters',
              }),
            ),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          inventoryitem_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InventoryItemRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInventoryItemRolesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimInventoryItemRolesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          color: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{6}$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 6, {
                expected: 'a string of at most 6 characters',
              }),
            ),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          inventoryitem_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InventoryItemRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInventoryItemTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          part_id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          devicetype_id: Schema.optionalKey(Schema.String),
          parent_id: Schema.optionalKey(Schema.String),
          manufacturer_id: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          role_id: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          component_type: Schema.optionalKey(Schema.String),
          component_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          part_id__n: Schema.optionalKey(Schema.String),
          part_id__ic: Schema.optionalKey(Schema.String),
          part_id__nic: Schema.optionalKey(Schema.String),
          part_id__iew: Schema.optionalKey(Schema.String),
          part_id__niew: Schema.optionalKey(Schema.String),
          part_id__isw: Schema.optionalKey(Schema.String),
          part_id__nisw: Schema.optionalKey(Schema.String),
          part_id__ie: Schema.optionalKey(Schema.String),
          part_id__nie: Schema.optionalKey(Schema.String),
          part_id__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
          parent_id__n: Schema.optionalKey(Schema.String),
          manufacturer_id__n: Schema.optionalKey(Schema.String),
          manufacturer__n: Schema.optionalKey(Schema.String),
          role_id__n: Schema.optionalKey(Schema.String),
          role__n: Schema.optionalKey(Schema.String),
          component_type__n: Schema.optionalKey(Schema.String),
          component_id__n: Schema.optionalKey(Schema.String),
          component_id__lte: Schema.optionalKey(Schema.String),
          component_id__lt: Schema.optionalKey(Schema.String),
          component_id__gte: Schema.optionalKey(Schema.String),
          component_id__gt: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(InventoryItemTemplateSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInventoryItemTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableInventoryItemTemplateSchema))
    .output(Schema.toStandardSchemaV1(InventoryItemTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimInventoryItemTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableInventoryItemTemplateSchema))
    .output(Schema.toStandardSchemaV1(InventoryItemTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInventoryItemTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimInventoryItemTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableInventoryItemTemplateSchema))
    .output(Schema.toStandardSchemaV1(InventoryItemTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInventoryItemTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(InventoryItemTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInventoryItemTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _depth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          component: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
          component_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
            ),
          ),
          component_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_type: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          manufacturer: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
          parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          part_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Manufacturer-assigned part identifier' }),
          ),
          role: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InventoryItemTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInventoryItemTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimInventoryItemTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _depth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          component: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
          component_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
            ),
          ),
          component_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_type: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          manufacturer: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
          parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          part_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Manufacturer-assigned part identifier' }),
          ),
          role: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InventoryItemTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInventoryItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          part_id: Schema.optionalKey(Schema.String),
          asset_tag: Schema.optionalKey(Schema.String),
          discovered: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          parent_id: Schema.optionalKey(Schema.String),
          manufacturer_id: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          role_id: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          component_type: Schema.optionalKey(Schema.String),
          component_id: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          part_id__n: Schema.optionalKey(Schema.String),
          part_id__ic: Schema.optionalKey(Schema.String),
          part_id__nic: Schema.optionalKey(Schema.String),
          part_id__iew: Schema.optionalKey(Schema.String),
          part_id__niew: Schema.optionalKey(Schema.String),
          part_id__isw: Schema.optionalKey(Schema.String),
          part_id__nisw: Schema.optionalKey(Schema.String),
          part_id__ie: Schema.optionalKey(Schema.String),
          part_id__nie: Schema.optionalKey(Schema.String),
          part_id__empty: Schema.optionalKey(Schema.String),
          asset_tag__n: Schema.optionalKey(Schema.String),
          asset_tag__ic: Schema.optionalKey(Schema.String),
          asset_tag__nic: Schema.optionalKey(Schema.String),
          asset_tag__iew: Schema.optionalKey(Schema.String),
          asset_tag__niew: Schema.optionalKey(Schema.String),
          asset_tag__isw: Schema.optionalKey(Schema.String),
          asset_tag__nisw: Schema.optionalKey(Schema.String),
          asset_tag__ie: Schema.optionalKey(Schema.String),
          asset_tag__nie: Schema.optionalKey(Schema.String),
          asset_tag__empty: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          rack__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          virtual_chassis__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          parent_id__n: Schema.optionalKey(Schema.String),
          manufacturer_id__n: Schema.optionalKey(Schema.String),
          manufacturer__n: Schema.optionalKey(Schema.String),
          role_id__n: Schema.optionalKey(Schema.String),
          role__n: Schema.optionalKey(Schema.String),
          component_type__n: Schema.optionalKey(Schema.String),
          component_id__n: Schema.optionalKey(Schema.String),
          component_id__lte: Schema.optionalKey(Schema.String),
          component_id__lt: Schema.optionalKey(Schema.String),
          component_id__gte: Schema.optionalKey(Schema.String),
          component_id__gt: Schema.optionalKey(Schema.String),
          serial__n: Schema.optionalKey(Schema.String),
          serial__ic: Schema.optionalKey(Schema.String),
          serial__nic: Schema.optionalKey(Schema.String),
          serial__iew: Schema.optionalKey(Schema.String),
          serial__niew: Schema.optionalKey(Schema.String),
          serial__isw: Schema.optionalKey(Schema.String),
          serial__nisw: Schema.optionalKey(Schema.String),
          serial__ie: Schema.optionalKey(Schema.String),
          serial__nie: Schema.optionalKey(Schema.String),
          serial__empty: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(InventoryItemSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInventoryItems: t.procedure
    .input(Schema.toStandardSchemaV1(WritableInventoryItemSchema))
    .output(Schema.toStandardSchemaV1(InventoryItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimInventoryItems: t.procedure
    .input(Schema.toStandardSchemaV1(WritableInventoryItemSchema))
    .output(Schema.toStandardSchemaV1(InventoryItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInventoryItems: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimInventoryItems: t.procedure
    .input(Schema.toStandardSchemaV1(WritableInventoryItemSchema))
    .output(Schema.toStandardSchemaV1(InventoryItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimInventoryItemsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(InventoryItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimInventoryItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _depth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          asset_tag: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ description: 'A unique tag used to identify this item' }),
          ),
          component: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
          component_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
            ),
          ),
          component_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          discovered: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'This item was automatically discovered' }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          manufacturer: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          part_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Manufacturer-assigned part identifier' }),
          ),
          role: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          serial: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InventoryItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimInventoryItemsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimInventoryItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _depth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          asset_tag: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ description: 'A unique tag used to identify this item' }),
          ),
          component: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
          component_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
            ),
          ),
          component_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          discovered: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'This item was automatically discovered' }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          manufacturer: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          part_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Manufacturer-assigned part identifier' }),
          ),
          role: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          serial: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InventoryItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          contact: Schema.optionalKey(Schema.String),
          contact_role: Schema.optionalKey(Schema.String),
          contact_group: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          parent_id: Schema.optionalKey(Schema.String),
          parent: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          contact__n: Schema.optionalKey(Schema.String),
          contact_role__n: Schema.optionalKey(Schema.String),
          contact_group__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          parent_id__n: Schema.optionalKey(Schema.String),
          parent__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(LocationSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimLocations: t.procedure
    .input(Schema.toStandardSchemaV1(WritableLocationSchema))
    .output(Schema.toStandardSchemaV1(LocationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimLocations: t.procedure
    .input(Schema.toStandardSchemaV1(WritableLocationSchema))
    .output(Schema.toStandardSchemaV1(LocationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimLocations: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimLocations: t.procedure
    .input(Schema.toStandardSchemaV1(WritableLocationSchema))
    .output(Schema.toStandardSchemaV1(LocationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimLocationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(LocationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimLocationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _depth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          rack_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          site: Schema.Number.check(Schema.isInt()),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['planned', 'staging', 'active', 'decommissioning', 'retired']),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimLocationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimLocationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _depth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          rack_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          site: Schema.Number.check(Schema.isInt()),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['planned', 'staging', 'active', 'decommissioning', 'retired']),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimManufacturers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          contact: Schema.optionalKey(Schema.String),
          contact_role: Schema.optionalKey(Schema.String),
          contact_group: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          contact__n: Schema.optionalKey(Schema.String),
          contact_role__n: Schema.optionalKey(Schema.String),
          contact_group__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(ManufacturerSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimManufacturers: t.procedure
    .input(Schema.toStandardSchemaV1(ManufacturerSchema))
    .output(Schema.toStandardSchemaV1(ManufacturerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimManufacturers: t.procedure
    .input(Schema.toStandardSchemaV1(ManufacturerSchema))
    .output(Schema.toStandardSchemaV1(ManufacturerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimManufacturers: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimManufacturers: t.procedure
    .input(Schema.toStandardSchemaV1(ManufacturerSchema))
    .output(Schema.toStandardSchemaV1(ManufacturerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimManufacturersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ManufacturerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimManufacturersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          devicetype_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          inventoryitem_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          platform_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManufacturerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimManufacturersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimManufacturersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          devicetype_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          inventoryitem_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          platform_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManufacturerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimModuleBayTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          devicetype_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(ModuleBayTemplateSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimModuleBayTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableModuleBayTemplateSchema))
    .output(Schema.toStandardSchemaV1(ModuleBayTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimModuleBayTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableModuleBayTemplateSchema))
    .output(Schema.toStandardSchemaV1(ModuleBayTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimModuleBayTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimModuleBayTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableModuleBayTemplateSchema))
    .output(Schema.toStandardSchemaV1(ModuleBayTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimModuleBayTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ModuleBayTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimModuleBayTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_type: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
          position: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({
              description: 'Identifier to reference when renaming installed components',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModuleBayTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimModuleBayTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimModuleBayTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_type: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
          position: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({
              description: 'Identifier to reference when renaming installed components',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModuleBayTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimModuleBays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          rack__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          virtual_chassis__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(ModuleBaySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimModuleBays: t.procedure
    .input(Schema.toStandardSchemaV1(WritableModuleBaySchema))
    .output(Schema.toStandardSchemaV1(ModuleBaySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimModuleBays: t.procedure
    .input(Schema.toStandardSchemaV1(WritableModuleBaySchema))
    .output(Schema.toStandardSchemaV1(ModuleBaySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimModuleBays: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimModuleBays: t.procedure
    .input(Schema.toStandardSchemaV1(WritableModuleBaySchema))
    .output(Schema.toStandardSchemaV1(ModuleBaySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimModuleBaysId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ModuleBaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimModuleBaysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          installed_module: Schema.Number.check(Schema.isInt()),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          position: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({
              description: 'Identifier to reference when renaming installed components',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModuleBaySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimModuleBaysId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimModuleBaysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          installed_module: Schema.Number.check(Schema.isInt()),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          position: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({
              description: 'Identifier to reference when renaming installed components',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModuleBaySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimModuleTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          part_number: Schema.optionalKey(Schema.String),
          weight: Schema.optionalKey(Schema.String),
          weight_unit: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          manufacturer_id: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          console_ports: Schema.optionalKey(Schema.String),
          console_server_ports: Schema.optionalKey(Schema.String),
          power_ports: Schema.optionalKey(Schema.String),
          power_outlets: Schema.optionalKey(Schema.String),
          interfaces: Schema.optionalKey(Schema.String),
          pass_through_ports: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          model__n: Schema.optionalKey(Schema.String),
          model__ic: Schema.optionalKey(Schema.String),
          model__nic: Schema.optionalKey(Schema.String),
          model__iew: Schema.optionalKey(Schema.String),
          model__niew: Schema.optionalKey(Schema.String),
          model__isw: Schema.optionalKey(Schema.String),
          model__nisw: Schema.optionalKey(Schema.String),
          model__ie: Schema.optionalKey(Schema.String),
          model__nie: Schema.optionalKey(Schema.String),
          model__empty: Schema.optionalKey(Schema.String),
          part_number__n: Schema.optionalKey(Schema.String),
          part_number__ic: Schema.optionalKey(Schema.String),
          part_number__nic: Schema.optionalKey(Schema.String),
          part_number__iew: Schema.optionalKey(Schema.String),
          part_number__niew: Schema.optionalKey(Schema.String),
          part_number__isw: Schema.optionalKey(Schema.String),
          part_number__nisw: Schema.optionalKey(Schema.String),
          part_number__ie: Schema.optionalKey(Schema.String),
          part_number__nie: Schema.optionalKey(Schema.String),
          part_number__empty: Schema.optionalKey(Schema.String),
          weight__n: Schema.optionalKey(Schema.String),
          weight__lte: Schema.optionalKey(Schema.String),
          weight__lt: Schema.optionalKey(Schema.String),
          weight__gte: Schema.optionalKey(Schema.String),
          weight__gt: Schema.optionalKey(Schema.String),
          weight_unit__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          manufacturer_id__n: Schema.optionalKey(Schema.String),
          manufacturer__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(ModuleTypeSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimModuleTypes: t.procedure
    .input(Schema.toStandardSchemaV1(WritableModuleTypeSchema))
    .output(Schema.toStandardSchemaV1(ModuleTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimModuleTypes: t.procedure
    .input(Schema.toStandardSchemaV1(WritableModuleTypeSchema))
    .output(Schema.toStandardSchemaV1(ModuleTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimModuleTypes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimModuleTypes: t.procedure
    .input(Schema.toStandardSchemaV1(WritableModuleTypeSchema))
    .output(Schema.toStandardSchemaV1(ModuleTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimModuleTypesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ModuleTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimModuleTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          manufacturer: Schema.Number.check(Schema.isInt()),
          model: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          part_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Discrete part number (optional)' }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          weight: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          weight_unit: Schema.optionalKey(Schema.Literals(['kg', 'g', 'lb', 'oz'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModuleTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimModuleTypesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimModuleTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          manufacturer: Schema.Number.check(Schema.isInt()),
          model: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          part_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Discrete part number (optional)' }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          weight: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          weight_unit: Schema.optionalKey(Schema.Literals(['kg', 'g', 'lb', 'oz'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModuleTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimModules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          asset_tag: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          manufacturer_id: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          module_type_id: Schema.optionalKey(Schema.String),
          module_type: Schema.optionalKey(Schema.String),
          module_bay_id: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          asset_tag__n: Schema.optionalKey(Schema.String),
          asset_tag__ic: Schema.optionalKey(Schema.String),
          asset_tag__nic: Schema.optionalKey(Schema.String),
          asset_tag__iew: Schema.optionalKey(Schema.String),
          asset_tag__niew: Schema.optionalKey(Schema.String),
          asset_tag__isw: Schema.optionalKey(Schema.String),
          asset_tag__nisw: Schema.optionalKey(Schema.String),
          asset_tag__ie: Schema.optionalKey(Schema.String),
          asset_tag__nie: Schema.optionalKey(Schema.String),
          asset_tag__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          manufacturer_id__n: Schema.optionalKey(Schema.String),
          manufacturer__n: Schema.optionalKey(Schema.String),
          module_type_id__n: Schema.optionalKey(Schema.String),
          module_type__n: Schema.optionalKey(Schema.String),
          module_bay_id__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          serial__n: Schema.optionalKey(Schema.String),
          serial__ic: Schema.optionalKey(Schema.String),
          serial__nic: Schema.optionalKey(Schema.String),
          serial__iew: Schema.optionalKey(Schema.String),
          serial__niew: Schema.optionalKey(Schema.String),
          serial__isw: Schema.optionalKey(Schema.String),
          serial__nisw: Schema.optionalKey(Schema.String),
          serial__ie: Schema.optionalKey(Schema.String),
          serial__nie: Schema.optionalKey(Schema.String),
          serial__empty: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(ModuleSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimModules: t.procedure
    .input(Schema.toStandardSchemaV1(WritableModuleSchema))
    .output(Schema.toStandardSchemaV1(ModuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimModules: t.procedure
    .input(Schema.toStandardSchemaV1(WritableModuleSchema))
    .output(Schema.toStandardSchemaV1(ModuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimModules: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimModules: t.procedure
    .input(Schema.toStandardSchemaV1(WritableModuleSchema))
    .output(Schema.toStandardSchemaV1(ModuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimModulesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ModuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimModulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          asset_tag: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ description: 'A unique tag used to identify this device' }),
          ),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          module_bay: Schema.Number.check(Schema.isInt()),
          module_type: Schema.Number.check(Schema.isInt()),
          serial: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'offline',
              'active',
              'planned',
              'staged',
              'failed',
              'decommissioning',
            ]),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimModulesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimModulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          asset_tag: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ description: 'A unique tag used to identify this device' }),
          ),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          module_bay: Schema.Number.check(Schema.isInt()),
          module_type: Schema.Number.check(Schema.isInt()),
          serial: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'offline',
              'active',
              'planned',
              'staged',
              'failed',
              'decommissioning',
            ]),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPlatforms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          napalm_driver: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          manufacturer_id: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          napalm_driver__n: Schema.optionalKey(Schema.String),
          napalm_driver__ic: Schema.optionalKey(Schema.String),
          napalm_driver__nic: Schema.optionalKey(Schema.String),
          napalm_driver__iew: Schema.optionalKey(Schema.String),
          napalm_driver__niew: Schema.optionalKey(Schema.String),
          napalm_driver__isw: Schema.optionalKey(Schema.String),
          napalm_driver__nisw: Schema.optionalKey(Schema.String),
          napalm_driver__ie: Schema.optionalKey(Schema.String),
          napalm_driver__nie: Schema.optionalKey(Schema.String),
          napalm_driver__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          manufacturer_id__n: Schema.optionalKey(Schema.String),
          manufacturer__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(PlatformSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPlatforms: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePlatformSchema))
    .output(Schema.toStandardSchemaV1(PlatformSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPlatforms: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePlatformSchema))
    .output(Schema.toStandardSchemaV1(PlatformSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPlatforms: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPlatforms: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePlatformSchema))
    .output(Schema.toStandardSchemaV1(PlatformSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPlatformsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(PlatformSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPlatformsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          manufacturer: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Optionally limit this platform to devices of a certain manufacturer',
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          napalm_args: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description:
                'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
            }),
          ),
          napalm_driver: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'The name of the NAPALM driver to use when interacting with devices',
            }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          virtualmachine_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlatformSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPlatformsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimPlatformsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          manufacturer: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Optionally limit this platform to devices of a certain manufacturer',
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          napalm_args: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description:
                'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
            }),
          ),
          napalm_driver: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'The name of the NAPALM driver to use when interacting with devices',
            }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          virtualmachine_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlatformSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerFeeds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          supply: Schema.optionalKey(Schema.String),
          phase: Schema.optionalKey(Schema.String),
          voltage: Schema.optionalKey(Schema.String),
          amperage: Schema.optionalKey(Schema.String),
          max_utilization: Schema.optionalKey(Schema.String),
          cable_end: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
          occupied: Schema.optionalKey(Schema.String),
          connected: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          power_panel_id: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          supply__n: Schema.optionalKey(Schema.String),
          phase__n: Schema.optionalKey(Schema.String),
          voltage__n: Schema.optionalKey(Schema.String),
          voltage__lte: Schema.optionalKey(Schema.String),
          voltage__lt: Schema.optionalKey(Schema.String),
          voltage__gte: Schema.optionalKey(Schema.String),
          voltage__gt: Schema.optionalKey(Schema.String),
          amperage__n: Schema.optionalKey(Schema.String),
          amperage__lte: Schema.optionalKey(Schema.String),
          amperage__lt: Schema.optionalKey(Schema.String),
          amperage__gte: Schema.optionalKey(Schema.String),
          amperage__gt: Schema.optionalKey(Schema.String),
          max_utilization__n: Schema.optionalKey(Schema.String),
          max_utilization__lte: Schema.optionalKey(Schema.String),
          max_utilization__lt: Schema.optionalKey(Schema.String),
          max_utilization__gte: Schema.optionalKey(Schema.String),
          max_utilization__gt: Schema.optionalKey(Schema.String),
          cable_end__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          power_panel_id__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(PowerFeedSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerFeeds: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePowerFeedSchema))
    .output(Schema.toStandardSchemaV1(PowerFeedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPowerFeeds: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePowerFeedSchema))
    .output(Schema.toStandardSchemaV1(PowerFeedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerFeeds: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPowerFeeds: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePowerFeedSchema))
    .output(Schema.toStandardSchemaV1(PowerFeedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerFeedsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(PowerFeedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerFeedsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          amperage: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(32767),
            ),
          ),
          cable: Schema.optionalKey(NestedCableSchema),
          cable_end: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ readOnly: true }),
          ),
          comments: Schema.optionalKey(Schema.String),
          connected_endpoints: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description:
                '\nReturn the appropriate serializer for the type of connected object.\n',
              readOnly: true,
            }),
          ),
          connected_endpoints_reachable: Schema.optionalKey(
            Schema.Boolean.annotate({ readOnly: true }),
          ),
          connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          link_peers: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description: '\nReturn the appropriate serializer for the link termination model.\n',
              readOnly: true,
            }),
          ),
          link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          mark_connected: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
          ),
          max_utilization: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'Maximum permissible draw (percentage)' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          phase: Schema.optionalKey(Schema.Literals(['single-phase', 'three-phase'])),
          power_panel: Schema.Number.check(Schema.isInt()),
          rack: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          status: Schema.optionalKey(Schema.Literals(['offline', 'active', 'planned', 'failed'])),
          supply: Schema.optionalKey(Schema.Literals(['ac', 'dc'])),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          type: Schema.optionalKey(Schema.Literals(['primary', 'redundant'])),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          voltage: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-32768),
              Schema.isLessThanOrEqualTo(32767),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PowerFeedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerFeedsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimPowerFeedsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          amperage: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(32767),
            ),
          ),
          cable: Schema.optionalKey(NestedCableSchema),
          cable_end: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ readOnly: true }),
          ),
          comments: Schema.optionalKey(Schema.String),
          connected_endpoints: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description:
                '\nReturn the appropriate serializer for the type of connected object.\n',
              readOnly: true,
            }),
          ),
          connected_endpoints_reachable: Schema.optionalKey(
            Schema.Boolean.annotate({ readOnly: true }),
          ),
          connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          link_peers: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description: '\nReturn the appropriate serializer for the link termination model.\n',
              readOnly: true,
            }),
          ),
          link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          mark_connected: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
          ),
          max_utilization: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'Maximum permissible draw (percentage)' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          phase: Schema.optionalKey(Schema.Literals(['single-phase', 'three-phase'])),
          power_panel: Schema.Number.check(Schema.isInt()),
          rack: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          status: Schema.optionalKey(Schema.Literals(['offline', 'active', 'planned', 'failed'])),
          supply: Schema.optionalKey(Schema.Literals(['ac', 'dc'])),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          type: Schema.optionalKey(Schema.Literals(['primary', 'redundant'])),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          voltage: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-32768),
              Schema.isLessThanOrEqualTo(32767),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PowerFeedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerFeedsIdTrace: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(PowerFeedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerOutletTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          feed_leg: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          devicetype_id: Schema.optionalKey(Schema.String),
          moduletype_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          feed_leg__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
          moduletype_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(PowerOutletTemplateSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerOutletTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePowerOutletTemplateSchema))
    .output(Schema.toStandardSchemaV1(PowerOutletTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPowerOutletTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePowerOutletTemplateSchema))
    .output(Schema.toStandardSchemaV1(PowerOutletTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerOutletTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPowerOutletTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePowerOutletTemplateSchema))
    .output(Schema.toStandardSchemaV1(PowerOutletTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerOutletTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(PowerOutletTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerOutletTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          feed_leg: Schema.optionalKey(
            Schema.Literals(['A', 'B', 'C']).annotate({
              description: 'Phase (for three-phase feeds)',
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
          power_port: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          type: Schema.optionalKey(
            Schema.Literals([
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
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PowerOutletTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerOutletTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimPowerOutletTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          feed_leg: Schema.optionalKey(
            Schema.Literals(['A', 'B', 'C']).annotate({
              description: 'Phase (for three-phase feeds)',
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
          power_port: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          type: Schema.optionalKey(
            Schema.Literals([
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
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PowerOutletTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerOutlets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          feed_leg: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          cable_end: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis: Schema.optionalKey(Schema.String),
          module_id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
          occupied: Schema.optionalKey(Schema.String),
          connected: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          feed_leg__n: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          cable_end__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          rack__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          virtual_chassis__n: Schema.optionalKey(Schema.String),
          module_id__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(PowerOutletSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerOutlets: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePowerOutletSchema))
    .output(Schema.toStandardSchemaV1(PowerOutletSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPowerOutlets: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePowerOutletSchema))
    .output(Schema.toStandardSchemaV1(PowerOutletSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerOutlets: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPowerOutlets: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePowerOutletSchema))
    .output(Schema.toStandardSchemaV1(PowerOutletSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerOutletsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(PowerOutletSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerOutletsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          cable: Schema.optionalKey(NestedCableSchema),
          cable_end: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ readOnly: true }),
          ),
          connected_endpoints: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description:
                '\nReturn the appropriate serializer for the type of connected object.\n',
              readOnly: true,
            }),
          ),
          connected_endpoints_reachable: Schema.optionalKey(
            Schema.Boolean.annotate({ readOnly: true }),
          ),
          connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          feed_leg: Schema.optionalKey(
            Schema.Literals(['A', 'B', 'C']).annotate({
              description: 'Phase (for three-phase feeds)',
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          link_peers: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description: '\nReturn the appropriate serializer for the link termination model.\n',
              readOnly: true,
            }),
          ),
          link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          mark_connected: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
          ),
          module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          power_port: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          type: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'Physical port type' }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PowerOutletSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerOutletsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimPowerOutletsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          cable: Schema.optionalKey(NestedCableSchema),
          cable_end: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ readOnly: true }),
          ),
          connected_endpoints: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description:
                '\nReturn the appropriate serializer for the type of connected object.\n',
              readOnly: true,
            }),
          ),
          connected_endpoints_reachable: Schema.optionalKey(
            Schema.Boolean.annotate({ readOnly: true }),
          ),
          connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          feed_leg: Schema.optionalKey(
            Schema.Literals(['A', 'B', 'C']).annotate({
              description: 'Phase (for three-phase feeds)',
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          link_peers: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description: '\nReturn the appropriate serializer for the link termination model.\n',
              readOnly: true,
            }),
          ),
          link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          mark_connected: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
          ),
          module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          power_port: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          type: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'Physical port type' }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PowerOutletSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerOutletsIdTrace: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(PowerOutletSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerPanels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          contact: Schema.optionalKey(Schema.String),
          contact_role: Schema.optionalKey(Schema.String),
          contact_group: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          contact__n: Schema.optionalKey(Schema.String),
          contact_role__n: Schema.optionalKey(Schema.String),
          contact_group__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(PowerPanelSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerPanels: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePowerPanelSchema))
    .output(Schema.toStandardSchemaV1(PowerPanelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPowerPanels: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePowerPanelSchema))
    .output(Schema.toStandardSchemaV1(PowerPanelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerPanels: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPowerPanels: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePowerPanelSchema))
    .output(Schema.toStandardSchemaV1(PowerPanelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerPanelsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(PowerPanelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerPanelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          location: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          powerfeed_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          site: Schema.Number.check(Schema.isInt()),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PowerPanelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerPanelsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimPowerPanelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          location: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          powerfeed_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          site: Schema.Number.check(Schema.isInt()),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PowerPanelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerPortTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          maximum_draw: Schema.optionalKey(Schema.String),
          allocated_draw: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          devicetype_id: Schema.optionalKey(Schema.String),
          moduletype_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          maximum_draw__n: Schema.optionalKey(Schema.String),
          maximum_draw__lte: Schema.optionalKey(Schema.String),
          maximum_draw__lt: Schema.optionalKey(Schema.String),
          maximum_draw__gte: Schema.optionalKey(Schema.String),
          maximum_draw__gt: Schema.optionalKey(Schema.String),
          allocated_draw__n: Schema.optionalKey(Schema.String),
          allocated_draw__lte: Schema.optionalKey(Schema.String),
          allocated_draw__lt: Schema.optionalKey(Schema.String),
          allocated_draw__gte: Schema.optionalKey(Schema.String),
          allocated_draw__gt: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
          moduletype_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(PowerPortTemplateSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerPortTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePowerPortTemplateSchema))
    .output(Schema.toStandardSchemaV1(PowerPortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPowerPortTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePowerPortTemplateSchema))
    .output(Schema.toStandardSchemaV1(PowerPortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerPortTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPowerPortTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePowerPortTemplateSchema))
    .output(Schema.toStandardSchemaV1(PowerPortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerPortTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(PowerPortTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerPortTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          allocated_draw: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(32767),
              ),
            ).annotate({ description: 'Allocated power draw (watts)' }),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          maximum_draw: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(32767),
              ),
            ).annotate({ description: 'Maximum power draw (watts)' }),
          ),
          module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
          type: Schema.optionalKey(
            Schema.Literals([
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
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PowerPortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerPortTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimPowerPortTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          allocated_draw: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(32767),
              ),
            ).annotate({ description: 'Allocated power draw (watts)' }),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          maximum_draw: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(32767),
              ),
            ).annotate({ description: 'Maximum power draw (watts)' }),
          ),
          module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
          type: Schema.optionalKey(
            Schema.Literals([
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
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PowerPortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerPorts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          maximum_draw: Schema.optionalKey(Schema.String),
          allocated_draw: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          cable_end: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis: Schema.optionalKey(Schema.String),
          module_id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
          occupied: Schema.optionalKey(Schema.String),
          connected: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          maximum_draw__n: Schema.optionalKey(Schema.String),
          maximum_draw__lte: Schema.optionalKey(Schema.String),
          maximum_draw__lt: Schema.optionalKey(Schema.String),
          maximum_draw__gte: Schema.optionalKey(Schema.String),
          maximum_draw__gt: Schema.optionalKey(Schema.String),
          allocated_draw__n: Schema.optionalKey(Schema.String),
          allocated_draw__lte: Schema.optionalKey(Schema.String),
          allocated_draw__lt: Schema.optionalKey(Schema.String),
          allocated_draw__gte: Schema.optionalKey(Schema.String),
          allocated_draw__gt: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          cable_end__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          rack__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          virtual_chassis__n: Schema.optionalKey(Schema.String),
          module_id__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(PowerPortSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerPorts: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePowerPortSchema))
    .output(Schema.toStandardSchemaV1(PowerPortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimPowerPorts: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePowerPortSchema))
    .output(Schema.toStandardSchemaV1(PowerPortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerPorts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimPowerPorts: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePowerPortSchema))
    .output(Schema.toStandardSchemaV1(PowerPortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerPortsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(PowerPortSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimPowerPortsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          allocated_draw: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(32767),
              ),
            ).annotate({ description: 'Allocated power draw (watts)' }),
          ),
          cable: Schema.optionalKey(NestedCableSchema),
          cable_end: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ readOnly: true }),
          ),
          connected_endpoints: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description:
                '\nReturn the appropriate serializer for the type of connected object.\n',
              readOnly: true,
            }),
          ),
          connected_endpoints_reachable: Schema.optionalKey(
            Schema.Boolean.annotate({ readOnly: true }),
          ),
          connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          link_peers: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description: '\nReturn the appropriate serializer for the link termination model.\n',
              readOnly: true,
            }),
          ),
          link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          mark_connected: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
          ),
          maximum_draw: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(32767),
              ),
            ).annotate({ description: 'Maximum power draw (watts)' }),
          ),
          module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          type: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'Physical port type' }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PowerPortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimPowerPortsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimPowerPortsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          allocated_draw: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(32767),
              ),
            ).annotate({ description: 'Allocated power draw (watts)' }),
          ),
          cable: Schema.optionalKey(NestedCableSchema),
          cable_end: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ readOnly: true }),
          ),
          connected_endpoints: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description:
                '\nReturn the appropriate serializer for the type of connected object.\n',
              readOnly: true,
            }),
          ),
          connected_endpoints_reachable: Schema.optionalKey(
            Schema.Boolean.annotate({ readOnly: true }),
          ),
          connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          link_peers: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description: '\nReturn the appropriate serializer for the link termination model.\n',
              readOnly: true,
            }),
          ),
          link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          mark_connected: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
          ),
          maximum_draw: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(32767),
              ),
            ).annotate({ description: 'Maximum power draw (watts)' }),
          ),
          module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          type: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'Physical port type' }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PowerPortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimPowerPortsIdTrace: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(PowerPortSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRackReservations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          user_id__n: Schema.optionalKey(Schema.String),
          user__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(RackReservationSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRackReservations: t.procedure
    .input(Schema.toStandardSchemaV1(WritableRackReservationSchema))
    .output(Schema.toStandardSchemaV1(RackReservationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimRackReservations: t.procedure
    .input(Schema.toStandardSchemaV1(WritableRackReservationSchema))
    .output(Schema.toStandardSchemaV1(RackReservationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRackReservations: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimRackReservations: t.procedure
    .input(Schema.toStandardSchemaV1(WritableRackReservationSchema))
    .output(Schema.toStandardSchemaV1(RackReservationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRackReservationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(RackReservationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRackReservationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 200, {
              expected: 'a string of at most 200 characters',
            }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          rack: Schema.Number.check(Schema.isInt()),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          units: Schema.Array(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(32767),
            ),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          user: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RackReservationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRackReservationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimRackReservationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 200, {
              expected: 'a string of at most 200 characters',
            }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          rack: Schema.Number.check(Schema.isInt()),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          units: Schema.Array(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(32767),
            ),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          user: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RackReservationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRackRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          color__n: Schema.optionalKey(Schema.String),
          color__ic: Schema.optionalKey(Schema.String),
          color__nic: Schema.optionalKey(Schema.String),
          color__iew: Schema.optionalKey(Schema.String),
          color__niew: Schema.optionalKey(Schema.String),
          color__isw: Schema.optionalKey(Schema.String),
          color__nisw: Schema.optionalKey(Schema.String),
          color__ie: Schema.optionalKey(Schema.String),
          color__nie: Schema.optionalKey(Schema.String),
          color__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(RackRoleSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRackRoles: t.procedure
    .input(Schema.toStandardSchemaV1(RackRoleSchema))
    .output(Schema.toStandardSchemaV1(RackRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimRackRoles: t.procedure
    .input(Schema.toStandardSchemaV1(RackRoleSchema))
    .output(Schema.toStandardSchemaV1(RackRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRackRoles: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimRackRoles: t.procedure
    .input(Schema.toStandardSchemaV1(RackRoleSchema))
    .output(Schema.toStandardSchemaV1(RackRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRackRolesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(RackRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRackRolesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          color: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{6}$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 6, {
                expected: 'a string of at most 6 characters',
              }),
            ),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          rack_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RackRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRackRolesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimRackRolesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          color: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{6}$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 6, {
                expected: 'a string of at most 6 characters',
              }),
            ),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          rack_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RackRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRacks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          facility_id: Schema.optionalKey(Schema.String),
          asset_tag: Schema.optionalKey(Schema.String),
          u_height: Schema.optionalKey(Schema.String),
          desc_units: Schema.optionalKey(Schema.String),
          outer_width: Schema.optionalKey(Schema.String),
          outer_depth: Schema.optionalKey(Schema.String),
          outer_unit: Schema.optionalKey(Schema.String),
          mounting_depth: Schema.optionalKey(Schema.String),
          weight: Schema.optionalKey(Schema.String),
          max_weight: Schema.optionalKey(Schema.String),
          weight_unit: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          contact: Schema.optionalKey(Schema.String),
          contact_role: Schema.optionalKey(Schema.String),
          contact_group: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          width: Schema.optionalKey(Schema.String),
          role_id: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          facility_id__n: Schema.optionalKey(Schema.String),
          facility_id__ic: Schema.optionalKey(Schema.String),
          facility_id__nic: Schema.optionalKey(Schema.String),
          facility_id__iew: Schema.optionalKey(Schema.String),
          facility_id__niew: Schema.optionalKey(Schema.String),
          facility_id__isw: Schema.optionalKey(Schema.String),
          facility_id__nisw: Schema.optionalKey(Schema.String),
          facility_id__ie: Schema.optionalKey(Schema.String),
          facility_id__nie: Schema.optionalKey(Schema.String),
          facility_id__empty: Schema.optionalKey(Schema.String),
          asset_tag__n: Schema.optionalKey(Schema.String),
          asset_tag__ic: Schema.optionalKey(Schema.String),
          asset_tag__nic: Schema.optionalKey(Schema.String),
          asset_tag__iew: Schema.optionalKey(Schema.String),
          asset_tag__niew: Schema.optionalKey(Schema.String),
          asset_tag__isw: Schema.optionalKey(Schema.String),
          asset_tag__nisw: Schema.optionalKey(Schema.String),
          asset_tag__ie: Schema.optionalKey(Schema.String),
          asset_tag__nie: Schema.optionalKey(Schema.String),
          asset_tag__empty: Schema.optionalKey(Schema.String),
          u_height__n: Schema.optionalKey(Schema.String),
          u_height__lte: Schema.optionalKey(Schema.String),
          u_height__lt: Schema.optionalKey(Schema.String),
          u_height__gte: Schema.optionalKey(Schema.String),
          u_height__gt: Schema.optionalKey(Schema.String),
          outer_width__n: Schema.optionalKey(Schema.String),
          outer_width__lte: Schema.optionalKey(Schema.String),
          outer_width__lt: Schema.optionalKey(Schema.String),
          outer_width__gte: Schema.optionalKey(Schema.String),
          outer_width__gt: Schema.optionalKey(Schema.String),
          outer_depth__n: Schema.optionalKey(Schema.String),
          outer_depth__lte: Schema.optionalKey(Schema.String),
          outer_depth__lt: Schema.optionalKey(Schema.String),
          outer_depth__gte: Schema.optionalKey(Schema.String),
          outer_depth__gt: Schema.optionalKey(Schema.String),
          outer_unit__n: Schema.optionalKey(Schema.String),
          mounting_depth__n: Schema.optionalKey(Schema.String),
          mounting_depth__lte: Schema.optionalKey(Schema.String),
          mounting_depth__lt: Schema.optionalKey(Schema.String),
          mounting_depth__gte: Schema.optionalKey(Schema.String),
          mounting_depth__gt: Schema.optionalKey(Schema.String),
          weight__n: Schema.optionalKey(Schema.String),
          weight__lte: Schema.optionalKey(Schema.String),
          weight__lt: Schema.optionalKey(Schema.String),
          weight__gte: Schema.optionalKey(Schema.String),
          weight__gt: Schema.optionalKey(Schema.String),
          max_weight__n: Schema.optionalKey(Schema.String),
          max_weight__lte: Schema.optionalKey(Schema.String),
          max_weight__lt: Schema.optionalKey(Schema.String),
          max_weight__gte: Schema.optionalKey(Schema.String),
          max_weight__gt: Schema.optionalKey(Schema.String),
          weight_unit__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          contact__n: Schema.optionalKey(Schema.String),
          contact_role__n: Schema.optionalKey(Schema.String),
          contact_group__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          width__n: Schema.optionalKey(Schema.String),
          role_id__n: Schema.optionalKey(Schema.String),
          role__n: Schema.optionalKey(Schema.String),
          serial__n: Schema.optionalKey(Schema.String),
          serial__ic: Schema.optionalKey(Schema.String),
          serial__nic: Schema.optionalKey(Schema.String),
          serial__iew: Schema.optionalKey(Schema.String),
          serial__niew: Schema.optionalKey(Schema.String),
          serial__isw: Schema.optionalKey(Schema.String),
          serial__nisw: Schema.optionalKey(Schema.String),
          serial__ie: Schema.optionalKey(Schema.String),
          serial__nie: Schema.optionalKey(Schema.String),
          serial__empty: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(RackSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRacks: t.procedure
    .input(Schema.toStandardSchemaV1(WritableRackSchema))
    .output(Schema.toStandardSchemaV1(RackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimRacks: t.procedure
    .input(Schema.toStandardSchemaV1(WritableRackSchema))
    .output(Schema.toStandardSchemaV1(RackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRacks: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimRacks: t.procedure
    .input(Schema.toStandardSchemaV1(WritableRackSchema))
    .output(Schema.toStandardSchemaV1(RackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRacksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(RackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRacksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          asset_tag: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ description: 'A unique tag used to identify this rack' }),
          ),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          desc_units: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Units are numbered top-to-bottom' }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          facility_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          location: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          max_weight: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({ description: 'Maximum load capacity for the rack' }),
          ),
          mounting_depth: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(32767),
              ),
            ).annotate({
              description:
                'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          outer_depth: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(32767),
              ),
            ).annotate({ description: 'Outer dimension of rack (depth)' }),
          ),
          outer_unit: Schema.optionalKey(Schema.Literals(['mm', 'in'])),
          outer_width: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(32767),
              ),
            ).annotate({ description: 'Outer dimension of rack (width)' }),
          ),
          powerfeed_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          role: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Functional role',
            }),
          ),
          serial: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
          site: Schema.Number.check(Schema.isInt()),
          status: Schema.optionalKey(
            Schema.Literals(['reserved', 'available', 'planned', 'active', 'deprecated']),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          type: Schema.optionalKey(
            Schema.Literals([
              '2-post-frame',
              '4-post-frame',
              '4-post-cabinet',
              'wall-frame',
              'wall-frame-vertical',
              'wall-cabinet',
              'wall-cabinet-vertical',
            ]),
          ),
          u_height: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'Height in rack units' }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          weight: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          weight_unit: Schema.optionalKey(Schema.Literals(['kg', 'g', 'lb', 'oz'])),
          width: Schema.optionalKey(
            Schema.Literals([10, 19, 21, 23]).annotate({ description: 'Rail-to-rail width' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRacksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimRacksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          asset_tag: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ description: 'A unique tag used to identify this rack' }),
          ),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          desc_units: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Units are numbered top-to-bottom' }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          facility_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          location: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          max_weight: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({ description: 'Maximum load capacity for the rack' }),
          ),
          mounting_depth: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(32767),
              ),
            ).annotate({
              description:
                'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          outer_depth: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(32767),
              ),
            ).annotate({ description: 'Outer dimension of rack (depth)' }),
          ),
          outer_unit: Schema.optionalKey(Schema.Literals(['mm', 'in'])),
          outer_width: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(32767),
              ),
            ).annotate({ description: 'Outer dimension of rack (width)' }),
          ),
          powerfeed_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          role: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Functional role',
            }),
          ),
          serial: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
          site: Schema.Number.check(Schema.isInt()),
          status: Schema.optionalKey(
            Schema.Literals(['reserved', 'available', 'planned', 'active', 'deprecated']),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          type: Schema.optionalKey(
            Schema.Literals([
              '2-post-frame',
              '4-post-frame',
              '4-post-cabinet',
              'wall-frame',
              'wall-frame-vertical',
              'wall-cabinet',
              'wall-cabinet-vertical',
            ]),
          ),
          u_height: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'Height in rack units' }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          weight: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          weight_unit: Schema.optionalKey(Schema.Literals(['kg', 'g', 'lb', 'oz'])),
          width: Schema.optionalKey(
            Schema.Literals([10, 19, 21, 23]).annotate({ description: 'Rail-to-rail width' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRacksIdElevation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          face: Schema.Literals(['front', 'rear']).pipe(
            Schema.withDecodingDefault(Effect.succeed('front')),
          ),
          render: Schema.Literals(['json', 'svg']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          unit_width: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(220)),
          ),
          unit_height: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(22)),
          ),
          legend_width: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          margin_width: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(15)),
          ),
          exclude: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          expand_devices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          include_images: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RackUnitSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRearPortTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          positions: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          devicetype_id: Schema.optionalKey(Schema.String),
          moduletype_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          color__n: Schema.optionalKey(Schema.String),
          color__ic: Schema.optionalKey(Schema.String),
          color__nic: Schema.optionalKey(Schema.String),
          color__iew: Schema.optionalKey(Schema.String),
          color__niew: Schema.optionalKey(Schema.String),
          color__isw: Schema.optionalKey(Schema.String),
          color__nisw: Schema.optionalKey(Schema.String),
          color__ie: Schema.optionalKey(Schema.String),
          color__nie: Schema.optionalKey(Schema.String),
          color__empty: Schema.optionalKey(Schema.String),
          positions__n: Schema.optionalKey(Schema.String),
          positions__lte: Schema.optionalKey(Schema.String),
          positions__lt: Schema.optionalKey(Schema.String),
          positions__gte: Schema.optionalKey(Schema.String),
          positions__gt: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
          moduletype_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(RearPortTemplateSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRearPortTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableRearPortTemplateSchema))
    .output(Schema.toStandardSchemaV1(RearPortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimRearPortTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableRearPortTemplateSchema))
    .output(Schema.toStandardSchemaV1(RearPortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRearPortTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimRearPortTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableRearPortTemplateSchema))
    .output(Schema.toStandardSchemaV1(RearPortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRearPortTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(RearPortTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRearPortTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          color: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{6}$/),
              Schema.makeFilter((input) => [...input].length <= 6, {
                expected: 'a string of at most 6 characters',
              }),
            ),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
          positions: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          type: Schema.Literals([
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
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RearPortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRearPortTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimRearPortTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          color: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{6}$/),
              Schema.makeFilter((input) => [...input].length <= 6, {
                expected: 'a string of at most 6 characters',
              }),
            ),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
          positions: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          type: Schema.Literals([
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
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RearPortTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRearPorts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          positions: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          cable_end: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis: Schema.optionalKey(Schema.String),
          module_id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
          occupied: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          color__n: Schema.optionalKey(Schema.String),
          color__ic: Schema.optionalKey(Schema.String),
          color__nic: Schema.optionalKey(Schema.String),
          color__iew: Schema.optionalKey(Schema.String),
          color__niew: Schema.optionalKey(Schema.String),
          color__isw: Schema.optionalKey(Schema.String),
          color__nisw: Schema.optionalKey(Schema.String),
          color__ie: Schema.optionalKey(Schema.String),
          color__nie: Schema.optionalKey(Schema.String),
          color__empty: Schema.optionalKey(Schema.String),
          positions__n: Schema.optionalKey(Schema.String),
          positions__lte: Schema.optionalKey(Schema.String),
          positions__lt: Schema.optionalKey(Schema.String),
          positions__gte: Schema.optionalKey(Schema.String),
          positions__gt: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          cable_end__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          rack__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          virtual_chassis__n: Schema.optionalKey(Schema.String),
          module_id__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(RearPortSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRearPorts: t.procedure
    .input(Schema.toStandardSchemaV1(WritableRearPortSchema))
    .output(Schema.toStandardSchemaV1(RearPortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimRearPorts: t.procedure
    .input(Schema.toStandardSchemaV1(WritableRearPortSchema))
    .output(Schema.toStandardSchemaV1(RearPortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRearPorts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimRearPorts: t.procedure
    .input(Schema.toStandardSchemaV1(WritableRearPortSchema))
    .output(Schema.toStandardSchemaV1(RearPortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRearPortsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(RearPortSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRearPortsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          cable: Schema.optionalKey(NestedCableSchema),
          cable_end: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ readOnly: true }),
          ),
          color: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{6}$/),
              Schema.makeFilter((input) => [...input].length <= 6, {
                expected: 'a string of at most 6 characters',
              }),
            ),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          link_peers: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description: '\nReturn the appropriate serializer for the link termination model.\n',
              readOnly: true,
            }),
          ),
          link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          mark_connected: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
          ),
          module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          positions: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          type: Schema.Literals([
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
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RearPortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRearPortsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimRearPortsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          cable: Schema.optionalKey(NestedCableSchema),
          cable_end: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ readOnly: true }),
          ),
          color: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{6}$/),
              Schema.makeFilter((input) => [...input].length <= 6, {
                expected: 'a string of at most 6 characters',
              }),
            ),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.Number.check(Schema.isInt()),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Physical label' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          link_peers: Schema.optionalKey(
            Schema.Array(Schema.NullOr(Schema.String)).annotate({
              description: '\nReturn the appropriate serializer for the link termination model.\n',
              readOnly: true,
            }),
          ),
          link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          mark_connected: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
          ),
          module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          positions: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          type: Schema.Literals([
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
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RearPortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRearPortsIdPaths: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(RearPortSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRegions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          contact: Schema.optionalKey(Schema.String),
          contact_role: Schema.optionalKey(Schema.String),
          contact_group: Schema.optionalKey(Schema.String),
          parent_id: Schema.optionalKey(Schema.String),
          parent: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          contact__n: Schema.optionalKey(Schema.String),
          contact_role__n: Schema.optionalKey(Schema.String),
          contact_group__n: Schema.optionalKey(Schema.String),
          parent_id__n: Schema.optionalKey(Schema.String),
          parent__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(RegionSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRegions: t.procedure
    .input(Schema.toStandardSchemaV1(WritableRegionSchema))
    .output(Schema.toStandardSchemaV1(RegionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimRegions: t.procedure
    .input(Schema.toStandardSchemaV1(WritableRegionSchema))
    .output(Schema.toStandardSchemaV1(RegionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRegions: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimRegions: t.procedure
    .input(Schema.toStandardSchemaV1(WritableRegionSchema))
    .output(Schema.toStandardSchemaV1(RegionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimRegionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(RegionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimRegionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _depth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          site_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimRegionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimRegionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _depth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          site_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimSiteGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          contact: Schema.optionalKey(Schema.String),
          contact_role: Schema.optionalKey(Schema.String),
          contact_group: Schema.optionalKey(Schema.String),
          parent_id: Schema.optionalKey(Schema.String),
          parent: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          contact__n: Schema.optionalKey(Schema.String),
          contact_role__n: Schema.optionalKey(Schema.String),
          contact_group__n: Schema.optionalKey(Schema.String),
          parent_id__n: Schema.optionalKey(Schema.String),
          parent__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(SiteGroupSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimSiteGroups: t.procedure
    .input(Schema.toStandardSchemaV1(WritableSiteGroupSchema))
    .output(Schema.toStandardSchemaV1(SiteGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimSiteGroups: t.procedure
    .input(Schema.toStandardSchemaV1(WritableSiteGroupSchema))
    .output(Schema.toStandardSchemaV1(SiteGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimSiteGroups: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimSiteGroups: t.procedure
    .input(Schema.toStandardSchemaV1(WritableSiteGroupSchema))
    .output(Schema.toStandardSchemaV1(SiteGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimSiteGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SiteGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimSiteGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _depth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          site_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimSiteGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimSiteGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _depth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          site_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimSites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          facility: Schema.optionalKey(Schema.String),
          latitude: Schema.optionalKey(Schema.String),
          longitude: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          contact: Schema.optionalKey(Schema.String),
          contact_role: Schema.optionalKey(Schema.String),
          contact_group: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          group_id: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.String),
          asn: Schema.optionalKey(Schema.String),
          asn_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          facility__n: Schema.optionalKey(Schema.String),
          facility__ic: Schema.optionalKey(Schema.String),
          facility__nic: Schema.optionalKey(Schema.String),
          facility__iew: Schema.optionalKey(Schema.String),
          facility__niew: Schema.optionalKey(Schema.String),
          facility__isw: Schema.optionalKey(Schema.String),
          facility__nisw: Schema.optionalKey(Schema.String),
          facility__ie: Schema.optionalKey(Schema.String),
          facility__nie: Schema.optionalKey(Schema.String),
          facility__empty: Schema.optionalKey(Schema.String),
          latitude__n: Schema.optionalKey(Schema.String),
          latitude__lte: Schema.optionalKey(Schema.String),
          latitude__lt: Schema.optionalKey(Schema.String),
          latitude__gte: Schema.optionalKey(Schema.String),
          latitude__gt: Schema.optionalKey(Schema.String),
          longitude__n: Schema.optionalKey(Schema.String),
          longitude__lte: Schema.optionalKey(Schema.String),
          longitude__lt: Schema.optionalKey(Schema.String),
          longitude__gte: Schema.optionalKey(Schema.String),
          longitude__gt: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          contact__n: Schema.optionalKey(Schema.String),
          contact_role__n: Schema.optionalKey(Schema.String),
          contact_group__n: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          group_id__n: Schema.optionalKey(Schema.String),
          group__n: Schema.optionalKey(Schema.String),
          asn__n: Schema.optionalKey(Schema.String),
          asn_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(SiteSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimSites: t.procedure
    .input(Schema.toStandardSchemaV1(WritableSiteSchema))
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimSites: t.procedure
    .input(Schema.toStandardSchemaV1(WritableSiteSchema))
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimSites: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimSites: t.procedure
    .input(Schema.toStandardSchemaV1(WritableSiteSchema))
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimSitesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimSitesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          asns: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          circuit_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          facility: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Local facility ID or description' }),
          ),
          group: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          latitude: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ description: 'GPS coordinate (latitude)' }),
          ),
          longitude: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ description: 'GPS coordinate (longitude)' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          physical_address: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          prefix_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          rack_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          region: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          shipping_address: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['planned', 'staging', 'active', 'decommissioning', 'retired']),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          time_zone: Schema.optionalKey(Schema.NullOr(Schema.String)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          virtualmachine_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          vlan_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimSitesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimSitesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          asns: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          circuit_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          facility: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Local facility ID or description' }),
          ),
          group: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          latitude: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ description: 'GPS coordinate (latitude)' }),
          ),
          longitude: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ description: 'GPS coordinate (longitude)' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          physical_address: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          prefix_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          rack_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          region: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          shipping_address: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['planned', 'staging', 'active', 'decommissioning', 'retired']),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          time_zone: Schema.optionalKey(Schema.NullOr(Schema.String)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          virtualmachine_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          vlan_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimVirtualChassis: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          master_id: Schema.optionalKey(Schema.String),
          master: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          domain__n: Schema.optionalKey(Schema.String),
          domain__ic: Schema.optionalKey(Schema.String),
          domain__nic: Schema.optionalKey(Schema.String),
          domain__iew: Schema.optionalKey(Schema.String),
          domain__niew: Schema.optionalKey(Schema.String),
          domain__isw: Schema.optionalKey(Schema.String),
          domain__nisw: Schema.optionalKey(Schema.String),
          domain__ie: Schema.optionalKey(Schema.String),
          domain__nie: Schema.optionalKey(Schema.String),
          domain__empty: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          master_id__n: Schema.optionalKey(Schema.String),
          master__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(VirtualChassisSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimVirtualChassis: t.procedure
    .input(Schema.toStandardSchemaV1(WritableVirtualChassisSchema))
    .output(Schema.toStandardSchemaV1(VirtualChassisSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimVirtualChassis: t.procedure
    .input(Schema.toStandardSchemaV1(WritableVirtualChassisSchema))
    .output(Schema.toStandardSchemaV1(VirtualChassisSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimVirtualChassis: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimVirtualChassis: t.procedure
    .input(Schema.toStandardSchemaV1(WritableVirtualChassisSchema))
    .output(Schema.toStandardSchemaV1(VirtualChassisSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimVirtualChassisId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(VirtualChassisSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimVirtualChassisId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          domain: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          master: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          member_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VirtualChassisSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimVirtualChassisId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimVirtualChassisId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          domain: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          master: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          member_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VirtualChassisSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimVirtualDeviceContexts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          has_primary_ip: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(VirtualDeviceContextSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimVirtualDeviceContexts: t.procedure
    .input(Schema.toStandardSchemaV1(WritableVirtualDeviceContextSchema))
    .output(Schema.toStandardSchemaV1(VirtualDeviceContextSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDcimVirtualDeviceContexts: t.procedure
    .input(Schema.toStandardSchemaV1(WritableVirtualDeviceContextSchema))
    .output(Schema.toStandardSchemaV1(VirtualDeviceContextSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimVirtualDeviceContexts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDcimVirtualDeviceContexts: t.procedure
    .input(Schema.toStandardSchemaV1(WritableVirtualDeviceContextSchema))
    .output(Schema.toStandardSchemaV1(VirtualDeviceContextSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDcimVirtualDeviceContextsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(VirtualDeviceContextSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDcimVirtualDeviceContextsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          identifier: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(32767),
              ),
            ).annotate({ description: 'Numeric identifier unique to the parent device' }),
          ),
          interface_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          primary_ip: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          primary_ip4: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          primary_ip6: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          status: Schema.Literals(['active', 'planned', 'offline']),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VirtualDeviceContextSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDcimVirtualDeviceContextsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDcimVirtualDeviceContextsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          identifier: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(32767),
              ),
            ).annotate({ description: 'Numeric identifier unique to the parent device' }),
          ),
          interface_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          primary_ip: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          primary_ip4: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          primary_ip6: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          status: Schema.Literals(['active', 'planned', 'offline']),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VirtualDeviceContextSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
