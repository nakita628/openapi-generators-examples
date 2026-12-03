import { os } from '@orpc/server'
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

export const getDcimCableTerminations = os
  .route({ method: 'GET', path: '/dcim/cable-terminations/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      cable: v.optional(v.string()),
      cable_end: v.optional(v.string()),
      termination_type: v.optional(v.string()),
      termination_id: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      cable__n: v.optional(v.string()),
      cable_end__n: v.optional(v.string()),
      termination_type__n: v.optional(v.string()),
      termination_id__n: v.optional(v.string()),
      termination_id__lte: v.optional(v.string()),
      termination_id__lt: v.optional(v.string()),
      termination_id__gte: v.optional(v.string()),
      termination_id__gt: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(CableTerminationSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimCableTerminations = os
  .route({ method: 'POST', path: '/dcim/cable-terminations/', tags: ['dcim'], successStatus: 201 })
  .input(CableTerminationSchema)
  .output(CableTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimCableTerminations = os
  .route({ method: 'PUT', path: '/dcim/cable-terminations/', tags: ['dcim'] })
  .input(CableTerminationSchema)
  .output(CableTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimCableTerminations = os
  .route({
    method: 'DELETE',
    path: '/dcim/cable-terminations/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimCableTerminations = os
  .route({ method: 'PATCH', path: '/dcim/cable-terminations/', tags: ['dcim'] })
  .input(CableTerminationSchema)
  .output(CableTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimCableTerminationsId = os
  .route({ method: 'GET', path: '/dcim/cable-terminations/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(CableTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimCableTerminationsId = os
  .route({ method: 'PUT', path: '/dcim/cable-terminations/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimCableTerminationsId = os
  .route({
    method: 'DELETE',
    path: '/dcim/cable-terminations/{id}/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimCableTerminationsId = os
  .route({ method: 'PATCH', path: '/dcim/cable-terminations/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimCables = os
  .route({ method: 'GET', path: '/dcim/cables/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      label: v.optional(v.string()),
      length: v.optional(v.string()),
      length_unit: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      termination_a_type: v.optional(v.string()),
      termination_a_id: v.optional(v.string()),
      termination_b_type: v.optional(v.string()),
      termination_b_id: v.optional(v.string()),
      type: v.optional(v.string()),
      status: v.optional(v.string()),
      color: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      rack_id: v.optional(v.string()),
      rack: v.optional(v.string()),
      location_id: v.optional(v.string()),
      location: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      label__n: v.optional(v.string()),
      label__ic: v.optional(v.string()),
      label__nic: v.optional(v.string()),
      label__iew: v.optional(v.string()),
      label__niew: v.optional(v.string()),
      label__isw: v.optional(v.string()),
      label__nisw: v.optional(v.string()),
      label__ie: v.optional(v.string()),
      label__nie: v.optional(v.string()),
      label__empty: v.optional(v.string()),
      length__n: v.optional(v.string()),
      length__lte: v.optional(v.string()),
      length__lt: v.optional(v.string()),
      length__gte: v.optional(v.string()),
      length__gt: v.optional(v.string()),
      length_unit__n: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      termination_a_type__n: v.optional(v.string()),
      termination_a_id__n: v.optional(v.string()),
      termination_a_id__lte: v.optional(v.string()),
      termination_a_id__lt: v.optional(v.string()),
      termination_a_id__gte: v.optional(v.string()),
      termination_a_id__gt: v.optional(v.string()),
      termination_b_type__n: v.optional(v.string()),
      termination_b_id__n: v.optional(v.string()),
      termination_b_id__lte: v.optional(v.string()),
      termination_b_id__lt: v.optional(v.string()),
      termination_b_id__gte: v.optional(v.string()),
      termination_b_id__gt: v.optional(v.string()),
      type__n: v.optional(v.string()),
      status__n: v.optional(v.string()),
      color__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(CableSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimCables = os
  .route({ method: 'POST', path: '/dcim/cables/', tags: ['dcim'], successStatus: 201 })
  .input(WritableCableSchema)
  .output(CableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimCables = os
  .route({ method: 'PUT', path: '/dcim/cables/', tags: ['dcim'] })
  .input(WritableCableSchema)
  .output(CableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimCables = os
  .route({ method: 'DELETE', path: '/dcim/cables/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimCables = os
  .route({ method: 'PATCH', path: '/dcim/cables/', tags: ['dcim'] })
  .input(WritableCableSchema)
  .output(CableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimCablesId = os
  .route({ method: 'GET', path: '/dcim/cables/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(CableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimCablesId = os
  .route({ method: 'PUT', path: '/dcim/cables/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimCablesId = os
  .route({ method: 'DELETE', path: '/dcim/cables/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimCablesId = os
  .route({ method: 'PATCH', path: '/dcim/cables/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConnectedDevice = os
  .route({
    method: 'GET',
    path: '/dcim/connected-device/',
    tags: ['dcim'],
    description:
      'This endpoint allows a user to determine what device (if any) is connected to a given peer device and peer\ninterface. This is useful in a situation where a device boots with no configuration, but can detect its neighbors\nvia a protocol such as LLDP. Two query parameters must be included in the request:\n\n* `peer_device`: The name of the peer device\n* `peer_interface`: The name of the peer interface',
  })
  .input(v.object({ peer_device: v.string(), peer_interface: v.string() }))
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsolePortTemplates = os
  .route({ method: 'GET', path: '/dcim/console-port-templates/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      devicetype_id: v.optional(v.string()),
      moduletype_id: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      type__n: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      devicetype_id__n: v.optional(v.string()),
      moduletype_id__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(ConsolePortTemplateSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimConsolePortTemplates = os
  .route({
    method: 'POST',
    path: '/dcim/console-port-templates/',
    tags: ['dcim'],
    successStatus: 201,
  })
  .input(WritableConsolePortTemplateSchema)
  .output(ConsolePortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimConsolePortTemplates = os
  .route({ method: 'PUT', path: '/dcim/console-port-templates/', tags: ['dcim'] })
  .input(WritableConsolePortTemplateSchema)
  .output(ConsolePortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimConsolePortTemplates = os
  .route({
    method: 'DELETE',
    path: '/dcim/console-port-templates/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimConsolePortTemplates = os
  .route({ method: 'PATCH', path: '/dcim/console-port-templates/', tags: ['dcim'] })
  .input(WritableConsolePortTemplateSchema)
  .output(ConsolePortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsolePortTemplatesId = os
  .route({ method: 'GET', path: '/dcim/console-port-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ConsolePortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimConsolePortTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/console-port-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimConsolePortTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/dcim/console-port-templates/{id}/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimConsolePortTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/console-port-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsolePorts = os
  .route({ method: 'GET', path: '/dcim/console-ports/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      label: v.optional(v.string()),
      description: v.optional(v.string()),
      cable_end: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      location_id: v.optional(v.string()),
      location: v.optional(v.string()),
      rack_id: v.optional(v.string()),
      rack: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      virtual_chassis_id: v.optional(v.string()),
      virtual_chassis: v.optional(v.string()),
      module_id: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      tag: v.optional(v.string()),
      cabled: v.optional(v.string()),
      occupied: v.optional(v.string()),
      connected: v.optional(v.string()),
      type: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      label__n: v.optional(v.string()),
      label__ic: v.optional(v.string()),
      label__nic: v.optional(v.string()),
      label__iew: v.optional(v.string()),
      label__niew: v.optional(v.string()),
      label__isw: v.optional(v.string()),
      label__nisw: v.optional(v.string()),
      label__ie: v.optional(v.string()),
      label__nie: v.optional(v.string()),
      label__empty: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      cable_end__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      location_id__n: v.optional(v.string()),
      location__n: v.optional(v.string()),
      rack_id__n: v.optional(v.string()),
      rack__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      virtual_chassis_id__n: v.optional(v.string()),
      virtual_chassis__n: v.optional(v.string()),
      module_id__n: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      type__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(ConsolePortSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimConsolePorts = os
  .route({ method: 'POST', path: '/dcim/console-ports/', tags: ['dcim'], successStatus: 201 })
  .input(WritableConsolePortSchema)
  .output(ConsolePortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimConsolePorts = os
  .route({ method: 'PUT', path: '/dcim/console-ports/', tags: ['dcim'] })
  .input(WritableConsolePortSchema)
  .output(ConsolePortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimConsolePorts = os
  .route({ method: 'DELETE', path: '/dcim/console-ports/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimConsolePorts = os
  .route({ method: 'PATCH', path: '/dcim/console-ports/', tags: ['dcim'] })
  .input(WritableConsolePortSchema)
  .output(ConsolePortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsolePortsId = os
  .route({ method: 'GET', path: '/dcim/console-ports/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ConsolePortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimConsolePortsId = os
  .route({ method: 'PUT', path: '/dcim/console-ports/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
      cable: v.optional(NestedCableSchema),
      cable_end: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      ),
      connected_endpoints: v.optional(
        v.pipe(
          v.array(v.nullable(v.string())),
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimConsolePortsId = os
  .route({
    method: 'DELETE',
    path: '/dcim/console-ports/{id}/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimConsolePortsId = os
  .route({ method: 'PATCH', path: '/dcim/console-ports/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
      cable: v.optional(NestedCableSchema),
      cable_end: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      ),
      connected_endpoints: v.optional(
        v.pipe(
          v.array(v.nullable(v.string())),
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsolePortsIdTrace = os
  .route({
    method: 'GET',
    path: '/dcim/console-ports/{id}/trace/',
    tags: ['dcim'],
    description:
      'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ConsolePortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsoleServerPortTemplates = os
  .route({ method: 'GET', path: '/dcim/console-server-port-templates/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      devicetype_id: v.optional(v.string()),
      moduletype_id: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      type__n: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      devicetype_id__n: v.optional(v.string()),
      moduletype_id__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(ConsoleServerPortTemplateSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimConsoleServerPortTemplates = os
  .route({
    method: 'POST',
    path: '/dcim/console-server-port-templates/',
    tags: ['dcim'],
    successStatus: 201,
  })
  .input(WritableConsoleServerPortTemplateSchema)
  .output(ConsoleServerPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimConsoleServerPortTemplates = os
  .route({ method: 'PUT', path: '/dcim/console-server-port-templates/', tags: ['dcim'] })
  .input(WritableConsoleServerPortTemplateSchema)
  .output(ConsoleServerPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimConsoleServerPortTemplates = os
  .route({
    method: 'DELETE',
    path: '/dcim/console-server-port-templates/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimConsoleServerPortTemplates = os
  .route({ method: 'PATCH', path: '/dcim/console-server-port-templates/', tags: ['dcim'] })
  .input(WritableConsoleServerPortTemplateSchema)
  .output(ConsoleServerPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsoleServerPortTemplatesId = os
  .route({ method: 'GET', path: '/dcim/console-server-port-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ConsoleServerPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimConsoleServerPortTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/console-server-port-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimConsoleServerPortTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/dcim/console-server-port-templates/{id}/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimConsoleServerPortTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/console-server-port-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsoleServerPorts = os
  .route({ method: 'GET', path: '/dcim/console-server-ports/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      label: v.optional(v.string()),
      description: v.optional(v.string()),
      cable_end: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      location_id: v.optional(v.string()),
      location: v.optional(v.string()),
      rack_id: v.optional(v.string()),
      rack: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      virtual_chassis_id: v.optional(v.string()),
      virtual_chassis: v.optional(v.string()),
      module_id: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      tag: v.optional(v.string()),
      cabled: v.optional(v.string()),
      occupied: v.optional(v.string()),
      connected: v.optional(v.string()),
      type: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      label__n: v.optional(v.string()),
      label__ic: v.optional(v.string()),
      label__nic: v.optional(v.string()),
      label__iew: v.optional(v.string()),
      label__niew: v.optional(v.string()),
      label__isw: v.optional(v.string()),
      label__nisw: v.optional(v.string()),
      label__ie: v.optional(v.string()),
      label__nie: v.optional(v.string()),
      label__empty: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      cable_end__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      location_id__n: v.optional(v.string()),
      location__n: v.optional(v.string()),
      rack_id__n: v.optional(v.string()),
      rack__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      virtual_chassis_id__n: v.optional(v.string()),
      virtual_chassis__n: v.optional(v.string()),
      module_id__n: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      type__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(ConsoleServerPortSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimConsoleServerPorts = os
  .route({
    method: 'POST',
    path: '/dcim/console-server-ports/',
    tags: ['dcim'],
    successStatus: 201,
  })
  .input(WritableConsoleServerPortSchema)
  .output(ConsoleServerPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimConsoleServerPorts = os
  .route({ method: 'PUT', path: '/dcim/console-server-ports/', tags: ['dcim'] })
  .input(WritableConsoleServerPortSchema)
  .output(ConsoleServerPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimConsoleServerPorts = os
  .route({
    method: 'DELETE',
    path: '/dcim/console-server-ports/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimConsoleServerPorts = os
  .route({ method: 'PATCH', path: '/dcim/console-server-ports/', tags: ['dcim'] })
  .input(WritableConsoleServerPortSchema)
  .output(ConsoleServerPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsoleServerPortsId = os
  .route({ method: 'GET', path: '/dcim/console-server-ports/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ConsoleServerPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimConsoleServerPortsId = os
  .route({ method: 'PUT', path: '/dcim/console-server-ports/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
      cable: v.optional(NestedCableSchema),
      cable_end: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      ),
      connected_endpoints: v.optional(
        v.pipe(
          v.array(v.nullable(v.string())),
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimConsoleServerPortsId = os
  .route({
    method: 'DELETE',
    path: '/dcim/console-server-ports/{id}/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimConsoleServerPortsId = os
  .route({ method: 'PATCH', path: '/dcim/console-server-ports/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
      cable: v.optional(NestedCableSchema),
      cable_end: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      ),
      connected_endpoints: v.optional(
        v.pipe(
          v.array(v.nullable(v.string())),
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsoleServerPortsIdTrace = os
  .route({
    method: 'GET',
    path: '/dcim/console-server-ports/{id}/trace/',
    tags: ['dcim'],
    description:
      'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ConsoleServerPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDeviceBayTemplates = os
  .route({ method: 'GET', path: '/dcim/device-bay-templates/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      devicetype_id: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      devicetype_id__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(DeviceBayTemplateSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimDeviceBayTemplates = os
  .route({
    method: 'POST',
    path: '/dcim/device-bay-templates/',
    tags: ['dcim'],
    successStatus: 201,
  })
  .input(WritableDeviceBayTemplateSchema)
  .output(DeviceBayTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimDeviceBayTemplates = os
  .route({ method: 'PUT', path: '/dcim/device-bay-templates/', tags: ['dcim'] })
  .input(WritableDeviceBayTemplateSchema)
  .output(DeviceBayTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimDeviceBayTemplates = os
  .route({
    method: 'DELETE',
    path: '/dcim/device-bay-templates/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimDeviceBayTemplates = os
  .route({ method: 'PATCH', path: '/dcim/device-bay-templates/', tags: ['dcim'] })
  .input(WritableDeviceBayTemplateSchema)
  .output(DeviceBayTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDeviceBayTemplatesId = os
  .route({ method: 'GET', path: '/dcim/device-bay-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(DeviceBayTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimDeviceBayTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/device-bay-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimDeviceBayTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/dcim/device-bay-templates/{id}/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimDeviceBayTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/device-bay-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDeviceBays = os
  .route({ method: 'GET', path: '/dcim/device-bays/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      label: v.optional(v.string()),
      description: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      location_id: v.optional(v.string()),
      location: v.optional(v.string()),
      rack_id: v.optional(v.string()),
      rack: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      virtual_chassis_id: v.optional(v.string()),
      virtual_chassis: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      tag: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      label__n: v.optional(v.string()),
      label__ic: v.optional(v.string()),
      label__nic: v.optional(v.string()),
      label__iew: v.optional(v.string()),
      label__niew: v.optional(v.string()),
      label__isw: v.optional(v.string()),
      label__nisw: v.optional(v.string()),
      label__ie: v.optional(v.string()),
      label__nie: v.optional(v.string()),
      label__empty: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      location_id__n: v.optional(v.string()),
      location__n: v.optional(v.string()),
      rack_id__n: v.optional(v.string()),
      rack__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      virtual_chassis_id__n: v.optional(v.string()),
      virtual_chassis__n: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(DeviceBaySchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimDeviceBays = os
  .route({ method: 'POST', path: '/dcim/device-bays/', tags: ['dcim'], successStatus: 201 })
  .input(WritableDeviceBaySchema)
  .output(DeviceBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimDeviceBays = os
  .route({ method: 'PUT', path: '/dcim/device-bays/', tags: ['dcim'] })
  .input(WritableDeviceBaySchema)
  .output(DeviceBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimDeviceBays = os
  .route({ method: 'DELETE', path: '/dcim/device-bays/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimDeviceBays = os
  .route({ method: 'PATCH', path: '/dcim/device-bays/', tags: ['dcim'] })
  .input(WritableDeviceBaySchema)
  .output(DeviceBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDeviceBaysId = os
  .route({ method: 'GET', path: '/dcim/device-bays/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(DeviceBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimDeviceBaysId = os
  .route({ method: 'PUT', path: '/dcim/device-bays/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimDeviceBaysId = os
  .route({ method: 'DELETE', path: '/dcim/device-bays/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimDeviceBaysId = os
  .route({ method: 'PATCH', path: '/dcim/device-bays/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDeviceRoles = os
  .route({ method: 'GET', path: '/dcim/device-roles/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      color: v.optional(v.string()),
      vm_role: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      slug__empty: v.optional(v.string()),
      color__n: v.optional(v.string()),
      color__ic: v.optional(v.string()),
      color__nic: v.optional(v.string()),
      color__iew: v.optional(v.string()),
      color__niew: v.optional(v.string()),
      color__isw: v.optional(v.string()),
      color__nisw: v.optional(v.string()),
      color__ie: v.optional(v.string()),
      color__nie: v.optional(v.string()),
      color__empty: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(DeviceRoleSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimDeviceRoles = os
  .route({ method: 'POST', path: '/dcim/device-roles/', tags: ['dcim'], successStatus: 201 })
  .input(DeviceRoleSchema)
  .output(DeviceRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimDeviceRoles = os
  .route({ method: 'PUT', path: '/dcim/device-roles/', tags: ['dcim'] })
  .input(DeviceRoleSchema)
  .output(DeviceRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimDeviceRoles = os
  .route({ method: 'DELETE', path: '/dcim/device-roles/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimDeviceRoles = os
  .route({ method: 'PATCH', path: '/dcim/device-roles/', tags: ['dcim'] })
  .input(DeviceRoleSchema)
  .output(DeviceRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDeviceRolesId = os
  .route({ method: 'GET', path: '/dcim/device-roles/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(DeviceRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimDeviceRolesId = os
  .route({ method: 'PUT', path: '/dcim/device-roles/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimDeviceRolesId = os
  .route({ method: 'DELETE', path: '/dcim/device-roles/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimDeviceRolesId = os
  .route({ method: 'PATCH', path: '/dcim/device-roles/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDeviceTypes = os
  .route({ method: 'GET', path: '/dcim/device-types/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      model: v.optional(v.string()),
      slug: v.optional(v.string()),
      part_number: v.optional(v.string()),
      u_height: v.optional(v.string()),
      is_full_depth: v.optional(v.string()),
      subdevice_role: v.optional(v.string()),
      airflow: v.optional(v.string()),
      weight: v.optional(v.string()),
      weight_unit: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      manufacturer_id: v.optional(v.string()),
      manufacturer: v.optional(v.string()),
      has_front_image: v.optional(v.string()),
      has_rear_image: v.optional(v.string()),
      console_ports: v.optional(v.string()),
      console_server_ports: v.optional(v.string()),
      power_ports: v.optional(v.string()),
      power_outlets: v.optional(v.string()),
      interfaces: v.optional(v.string()),
      pass_through_ports: v.optional(v.string()),
      module_bays: v.optional(v.string()),
      device_bays: v.optional(v.string()),
      inventory_items: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      model__n: v.optional(v.string()),
      model__ic: v.optional(v.string()),
      model__nic: v.optional(v.string()),
      model__iew: v.optional(v.string()),
      model__niew: v.optional(v.string()),
      model__isw: v.optional(v.string()),
      model__nisw: v.optional(v.string()),
      model__ie: v.optional(v.string()),
      model__nie: v.optional(v.string()),
      model__empty: v.optional(v.string()),
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      slug__empty: v.optional(v.string()),
      part_number__n: v.optional(v.string()),
      part_number__ic: v.optional(v.string()),
      part_number__nic: v.optional(v.string()),
      part_number__iew: v.optional(v.string()),
      part_number__niew: v.optional(v.string()),
      part_number__isw: v.optional(v.string()),
      part_number__nisw: v.optional(v.string()),
      part_number__ie: v.optional(v.string()),
      part_number__nie: v.optional(v.string()),
      part_number__empty: v.optional(v.string()),
      u_height__n: v.optional(v.string()),
      u_height__lte: v.optional(v.string()),
      u_height__lt: v.optional(v.string()),
      u_height__gte: v.optional(v.string()),
      u_height__gt: v.optional(v.string()),
      subdevice_role__n: v.optional(v.string()),
      airflow__n: v.optional(v.string()),
      weight__n: v.optional(v.string()),
      weight__lte: v.optional(v.string()),
      weight__lt: v.optional(v.string()),
      weight__gte: v.optional(v.string()),
      weight__gt: v.optional(v.string()),
      weight_unit__n: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      manufacturer_id__n: v.optional(v.string()),
      manufacturer__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(DeviceTypeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimDeviceTypes = os
  .route({ method: 'POST', path: '/dcim/device-types/', tags: ['dcim'], successStatus: 201 })
  .input(WritableDeviceTypeSchema)
  .output(DeviceTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimDeviceTypes = os
  .route({ method: 'PUT', path: '/dcim/device-types/', tags: ['dcim'] })
  .input(WritableDeviceTypeSchema)
  .output(DeviceTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimDeviceTypes = os
  .route({ method: 'DELETE', path: '/dcim/device-types/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimDeviceTypes = os
  .route({ method: 'PATCH', path: '/dcim/device-types/', tags: ['dcim'] })
  .input(WritableDeviceTypeSchema)
  .output(DeviceTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDeviceTypesId = os
  .route({ method: 'GET', path: '/dcim/device-types/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(DeviceTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimDeviceTypesId = os
  .route({ method: 'PUT', path: '/dcim/device-types/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      device_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      front_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
      u_height: v.optional(v.optional(v.pipe(v.number(), v.minValue(0)), 1)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      weight: v.optional(v.nullable(v.number())),
      weight_unit: v.optional(v.picklist(['kg', 'g', 'lb', 'oz'])),
    }),
  )
  .output(DeviceTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimDeviceTypesId = os
  .route({ method: 'DELETE', path: '/dcim/device-types/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimDeviceTypesId = os
  .route({ method: 'PATCH', path: '/dcim/device-types/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      device_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      front_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
      u_height: v.optional(v.optional(v.pipe(v.number(), v.minValue(0)), 1)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      weight: v.optional(v.nullable(v.number())),
      weight_unit: v.optional(v.picklist(['kg', 'g', 'lb', 'oz'])),
    }),
  )
  .output(DeviceTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDevices = os
  .route({ method: 'GET', path: '/dcim/devices/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      asset_tag: v.optional(v.string()),
      face: v.optional(v.string()),
      position: v.optional(v.string()),
      airflow: v.optional(v.string()),
      vc_position: v.optional(v.string()),
      vc_priority: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      contact: v.optional(v.string()),
      contact_role: v.optional(v.string()),
      contact_group: v.optional(v.string()),
      local_context_data: v.optional(v.string()),
      manufacturer_id: v.optional(v.string()),
      manufacturer: v.optional(v.string()),
      device_type: v.optional(v.string()),
      device_type_id: v.optional(v.string()),
      role_id: v.optional(v.string()),
      role: v.optional(v.string()),
      parent_device_id: v.optional(v.string()),
      platform_id: v.optional(v.string()),
      platform: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      location_id: v.optional(v.string()),
      rack_id: v.optional(v.string()),
      cluster_id: v.optional(v.string()),
      model: v.optional(v.string()),
      name: v.optional(v.string()),
      status: v.optional(v.string()),
      is_full_depth: v.optional(v.string()),
      mac_address: v.optional(v.string()),
      serial: v.optional(v.string()),
      has_primary_ip: v.optional(v.string()),
      virtual_chassis_id: v.optional(v.string()),
      virtual_chassis_member: v.optional(v.string()),
      console_ports: v.optional(v.string()),
      console_server_ports: v.optional(v.string()),
      power_ports: v.optional(v.string()),
      power_outlets: v.optional(v.string()),
      interfaces: v.optional(v.string()),
      pass_through_ports: v.optional(v.string()),
      module_bays: v.optional(v.string()),
      device_bays: v.optional(v.string()),
      primary_ip4_id: v.optional(v.string()),
      primary_ip6_id: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      asset_tag__n: v.optional(v.string()),
      asset_tag__ic: v.optional(v.string()),
      asset_tag__nic: v.optional(v.string()),
      asset_tag__iew: v.optional(v.string()),
      asset_tag__niew: v.optional(v.string()),
      asset_tag__isw: v.optional(v.string()),
      asset_tag__nisw: v.optional(v.string()),
      asset_tag__ie: v.optional(v.string()),
      asset_tag__nie: v.optional(v.string()),
      asset_tag__empty: v.optional(v.string()),
      face__n: v.optional(v.string()),
      position__n: v.optional(v.string()),
      position__lte: v.optional(v.string()),
      position__lt: v.optional(v.string()),
      position__gte: v.optional(v.string()),
      position__gt: v.optional(v.string()),
      airflow__n: v.optional(v.string()),
      vc_position__n: v.optional(v.string()),
      vc_position__lte: v.optional(v.string()),
      vc_position__lt: v.optional(v.string()),
      vc_position__gte: v.optional(v.string()),
      vc_position__gt: v.optional(v.string()),
      vc_priority__n: v.optional(v.string()),
      vc_priority__lte: v.optional(v.string()),
      vc_priority__lt: v.optional(v.string()),
      vc_priority__gte: v.optional(v.string()),
      vc_priority__gt: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      contact__n: v.optional(v.string()),
      contact_role__n: v.optional(v.string()),
      contact_group__n: v.optional(v.string()),
      manufacturer_id__n: v.optional(v.string()),
      manufacturer__n: v.optional(v.string()),
      device_type__n: v.optional(v.string()),
      device_type_id__n: v.optional(v.string()),
      role_id__n: v.optional(v.string()),
      role__n: v.optional(v.string()),
      parent_device_id__n: v.optional(v.string()),
      platform_id__n: v.optional(v.string()),
      platform__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      location_id__n: v.optional(v.string()),
      rack_id__n: v.optional(v.string()),
      cluster_id__n: v.optional(v.string()),
      model__n: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      status__n: v.optional(v.string()),
      mac_address__n: v.optional(v.string()),
      mac_address__ic: v.optional(v.string()),
      mac_address__nic: v.optional(v.string()),
      mac_address__iew: v.optional(v.string()),
      mac_address__niew: v.optional(v.string()),
      mac_address__isw: v.optional(v.string()),
      mac_address__nisw: v.optional(v.string()),
      mac_address__ie: v.optional(v.string()),
      mac_address__nie: v.optional(v.string()),
      serial__n: v.optional(v.string()),
      serial__ic: v.optional(v.string()),
      serial__nic: v.optional(v.string()),
      serial__iew: v.optional(v.string()),
      serial__niew: v.optional(v.string()),
      serial__isw: v.optional(v.string()),
      serial__nisw: v.optional(v.string()),
      serial__ie: v.optional(v.string()),
      serial__nie: v.optional(v.string()),
      serial__empty: v.optional(v.string()),
      virtual_chassis_id__n: v.optional(v.string()),
      primary_ip4_id__n: v.optional(v.string()),
      primary_ip6_id__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(DeviceWithConfigContextSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimDevices = os
  .route({ method: 'POST', path: '/dcim/devices/', tags: ['dcim'], successStatus: 201 })
  .input(WritableDeviceWithConfigContextSchema)
  .output(DeviceWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimDevices = os
  .route({ method: 'PUT', path: '/dcim/devices/', tags: ['dcim'] })
  .input(WritableDeviceWithConfigContextSchema)
  .output(DeviceWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimDevices = os
  .route({ method: 'DELETE', path: '/dcim/devices/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimDevices = os
  .route({ method: 'PATCH', path: '/dcim/devices/', tags: ['dcim'] })
  .input(WritableDeviceWithConfigContextSchema)
  .output(DeviceWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDevicesId = os
  .route({ method: 'GET', path: '/dcim/devices/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(DeviceWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimDevicesId = os
  .route({ method: 'PUT', path: '/dcim/devices/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimDevicesId = os
  .route({ method: 'DELETE', path: '/dcim/devices/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimDevicesId = os
  .route({ method: 'PATCH', path: '/dcim/devices/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDevicesIdNapalm = os
  .route({
    method: 'GET',
    path: '/dcim/devices/{id}/napalm/',
    tags: ['dcim'],
    description: 'Execute a NAPALM method on a Device',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      method: v.string(),
    }),
  )
  .output(DeviceNAPALMSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimFrontPortTemplates = os
  .route({ method: 'GET', path: '/dcim/front-port-templates/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(v.string()),
      color: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      devicetype_id: v.optional(v.string()),
      moduletype_id: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      type__n: v.optional(v.string()),
      color__n: v.optional(v.string()),
      color__ic: v.optional(v.string()),
      color__nic: v.optional(v.string()),
      color__iew: v.optional(v.string()),
      color__niew: v.optional(v.string()),
      color__isw: v.optional(v.string()),
      color__nisw: v.optional(v.string()),
      color__ie: v.optional(v.string()),
      color__nie: v.optional(v.string()),
      color__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      devicetype_id__n: v.optional(v.string()),
      moduletype_id__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(FrontPortTemplateSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimFrontPortTemplates = os
  .route({
    method: 'POST',
    path: '/dcim/front-port-templates/',
    tags: ['dcim'],
    successStatus: 201,
  })
  .input(WritableFrontPortTemplateSchema)
  .output(FrontPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimFrontPortTemplates = os
  .route({ method: 'PUT', path: '/dcim/front-port-templates/', tags: ['dcim'] })
  .input(WritableFrontPortTemplateSchema)
  .output(FrontPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimFrontPortTemplates = os
  .route({
    method: 'DELETE',
    path: '/dcim/front-port-templates/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimFrontPortTemplates = os
  .route({ method: 'PATCH', path: '/dcim/front-port-templates/', tags: ['dcim'] })
  .input(WritableFrontPortTemplateSchema)
  .output(FrontPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimFrontPortTemplatesId = os
  .route({ method: 'GET', path: '/dcim/front-port-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(FrontPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimFrontPortTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/front-port-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimFrontPortTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/dcim/front-port-templates/{id}/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimFrontPortTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/front-port-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimFrontPorts = os
  .route({ method: 'GET', path: '/dcim/front-ports/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      label: v.optional(v.string()),
      type: v.optional(v.string()),
      color: v.optional(v.string()),
      description: v.optional(v.string()),
      cable_end: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      location_id: v.optional(v.string()),
      location: v.optional(v.string()),
      rack_id: v.optional(v.string()),
      rack: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      virtual_chassis_id: v.optional(v.string()),
      virtual_chassis: v.optional(v.string()),
      module_id: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      tag: v.optional(v.string()),
      cabled: v.optional(v.string()),
      occupied: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      label__n: v.optional(v.string()),
      label__ic: v.optional(v.string()),
      label__nic: v.optional(v.string()),
      label__iew: v.optional(v.string()),
      label__niew: v.optional(v.string()),
      label__isw: v.optional(v.string()),
      label__nisw: v.optional(v.string()),
      label__ie: v.optional(v.string()),
      label__nie: v.optional(v.string()),
      label__empty: v.optional(v.string()),
      type__n: v.optional(v.string()),
      color__n: v.optional(v.string()),
      color__ic: v.optional(v.string()),
      color__nic: v.optional(v.string()),
      color__iew: v.optional(v.string()),
      color__niew: v.optional(v.string()),
      color__isw: v.optional(v.string()),
      color__nisw: v.optional(v.string()),
      color__ie: v.optional(v.string()),
      color__nie: v.optional(v.string()),
      color__empty: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      cable_end__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      location_id__n: v.optional(v.string()),
      location__n: v.optional(v.string()),
      rack_id__n: v.optional(v.string()),
      rack__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      virtual_chassis_id__n: v.optional(v.string()),
      virtual_chassis__n: v.optional(v.string()),
      module_id__n: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(FrontPortSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimFrontPorts = os
  .route({ method: 'POST', path: '/dcim/front-ports/', tags: ['dcim'], successStatus: 201 })
  .input(WritableFrontPortSchema)
  .output(FrontPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimFrontPorts = os
  .route({ method: 'PUT', path: '/dcim/front-ports/', tags: ['dcim'] })
  .input(WritableFrontPortSchema)
  .output(FrontPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimFrontPorts = os
  .route({ method: 'DELETE', path: '/dcim/front-ports/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimFrontPorts = os
  .route({ method: 'PATCH', path: '/dcim/front-ports/', tags: ['dcim'] })
  .input(WritableFrontPortSchema)
  .output(FrontPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimFrontPortsId = os
  .route({ method: 'GET', path: '/dcim/front-ports/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(FrontPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimFrontPortsId = os
  .route({ method: 'PUT', path: '/dcim/front-ports/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimFrontPortsId = os
  .route({ method: 'DELETE', path: '/dcim/front-ports/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimFrontPortsId = os
  .route({ method: 'PATCH', path: '/dcim/front-ports/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimFrontPortsIdPaths = os
  .route({
    method: 'GET',
    path: '/dcim/front-ports/{id}/paths/',
    tags: ['dcim'],
    description: 'Return all CablePaths which traverse a given pass-through port.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(FrontPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInterfaceTemplates = os
  .route({ method: 'GET', path: '/dcim/interface-templates/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(v.string()),
      mgmt_only: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      devicetype_id: v.optional(v.string()),
      moduletype_id: v.optional(v.string()),
      poe_mode: v.optional(v.string()),
      poe_type: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      type__n: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      devicetype_id__n: v.optional(v.string()),
      moduletype_id__n: v.optional(v.string()),
      poe_mode__n: v.optional(v.string()),
      poe_type__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(InterfaceTemplateSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimInterfaceTemplates = os
  .route({ method: 'POST', path: '/dcim/interface-templates/', tags: ['dcim'], successStatus: 201 })
  .input(WritableInterfaceTemplateSchema)
  .output(InterfaceTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInterfaceTemplates = os
  .route({ method: 'PUT', path: '/dcim/interface-templates/', tags: ['dcim'] })
  .input(WritableInterfaceTemplateSchema)
  .output(InterfaceTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimInterfaceTemplates = os
  .route({
    method: 'DELETE',
    path: '/dcim/interface-templates/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimInterfaceTemplates = os
  .route({ method: 'PATCH', path: '/dcim/interface-templates/', tags: ['dcim'] })
  .input(WritableInterfaceTemplateSchema)
  .output(InterfaceTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInterfaceTemplatesId = os
  .route({ method: 'GET', path: '/dcim/interface-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(InterfaceTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInterfaceTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/interface-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimInterfaceTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/dcim/interface-templates/{id}/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimInterfaceTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/interface-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInterfaces = os
  .route({ method: 'GET', path: '/dcim/interfaces/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      label: v.optional(v.string()),
      type: v.optional(v.string()),
      enabled: v.optional(v.string()),
      mtu: v.optional(v.string()),
      mgmt_only: v.optional(v.string()),
      poe_mode: v.optional(v.string()),
      poe_type: v.optional(v.string()),
      mode: v.optional(v.string()),
      rf_role: v.optional(v.string()),
      rf_channel: v.optional(v.string()),
      rf_channel_frequency: v.optional(v.string()),
      rf_channel_width: v.optional(v.string()),
      tx_power: v.optional(v.string()),
      description: v.optional(v.string()),
      cable_end: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      location_id: v.optional(v.string()),
      location: v.optional(v.string()),
      rack_id: v.optional(v.string()),
      rack: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      virtual_chassis_id: v.optional(v.string()),
      virtual_chassis: v.optional(v.string()),
      module_id: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      tag: v.optional(v.string()),
      cabled: v.optional(v.string()),
      occupied: v.optional(v.string()),
      connected: v.optional(v.string()),
      kind: v.optional(v.string()),
      parent_id: v.optional(v.string()),
      bridge_id: v.optional(v.string()),
      lag_id: v.optional(v.string()),
      speed: v.optional(v.string()),
      duplex: v.optional(v.string()),
      mac_address: v.optional(v.string()),
      wwn: v.optional(v.string()),
      vlan_id: v.optional(v.string()),
      vlan: v.optional(v.string()),
      vrf_id: v.optional(v.string()),
      vrf: v.optional(v.string()),
      vdc_id: v.optional(v.string()),
      vdc_identifier: v.optional(v.string()),
      vdc: v.optional(v.string()),
      l2vpn_id: v.optional(v.string()),
      l2vpn: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      label__n: v.optional(v.string()),
      label__ic: v.optional(v.string()),
      label__nic: v.optional(v.string()),
      label__iew: v.optional(v.string()),
      label__niew: v.optional(v.string()),
      label__isw: v.optional(v.string()),
      label__nisw: v.optional(v.string()),
      label__ie: v.optional(v.string()),
      label__nie: v.optional(v.string()),
      label__empty: v.optional(v.string()),
      type__n: v.optional(v.string()),
      mtu__n: v.optional(v.string()),
      mtu__lte: v.optional(v.string()),
      mtu__lt: v.optional(v.string()),
      mtu__gte: v.optional(v.string()),
      mtu__gt: v.optional(v.string()),
      poe_mode__n: v.optional(v.string()),
      poe_type__n: v.optional(v.string()),
      mode__n: v.optional(v.string()),
      rf_role__n: v.optional(v.string()),
      rf_channel__n: v.optional(v.string()),
      rf_channel_frequency__n: v.optional(v.string()),
      rf_channel_frequency__lte: v.optional(v.string()),
      rf_channel_frequency__lt: v.optional(v.string()),
      rf_channel_frequency__gte: v.optional(v.string()),
      rf_channel_frequency__gt: v.optional(v.string()),
      rf_channel_width__n: v.optional(v.string()),
      rf_channel_width__lte: v.optional(v.string()),
      rf_channel_width__lt: v.optional(v.string()),
      rf_channel_width__gte: v.optional(v.string()),
      rf_channel_width__gt: v.optional(v.string()),
      tx_power__n: v.optional(v.string()),
      tx_power__lte: v.optional(v.string()),
      tx_power__lt: v.optional(v.string()),
      tx_power__gte: v.optional(v.string()),
      tx_power__gt: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      cable_end__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      location_id__n: v.optional(v.string()),
      location__n: v.optional(v.string()),
      rack_id__n: v.optional(v.string()),
      rack__n: v.optional(v.string()),
      virtual_chassis_id__n: v.optional(v.string()),
      virtual_chassis__n: v.optional(v.string()),
      module_id__n: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      parent_id__n: v.optional(v.string()),
      bridge_id__n: v.optional(v.string()),
      lag_id__n: v.optional(v.string()),
      speed__n: v.optional(v.string()),
      speed__lte: v.optional(v.string()),
      speed__lt: v.optional(v.string()),
      speed__gte: v.optional(v.string()),
      speed__gt: v.optional(v.string()),
      duplex__n: v.optional(v.string()),
      mac_address__n: v.optional(v.string()),
      mac_address__ic: v.optional(v.string()),
      mac_address__nic: v.optional(v.string()),
      mac_address__iew: v.optional(v.string()),
      mac_address__niew: v.optional(v.string()),
      mac_address__isw: v.optional(v.string()),
      mac_address__nisw: v.optional(v.string()),
      mac_address__ie: v.optional(v.string()),
      mac_address__nie: v.optional(v.string()),
      wwn__n: v.optional(v.string()),
      wwn__ic: v.optional(v.string()),
      wwn__nic: v.optional(v.string()),
      wwn__iew: v.optional(v.string()),
      wwn__niew: v.optional(v.string()),
      wwn__isw: v.optional(v.string()),
      wwn__nisw: v.optional(v.string()),
      wwn__ie: v.optional(v.string()),
      wwn__nie: v.optional(v.string()),
      vrf_id__n: v.optional(v.string()),
      vrf__n: v.optional(v.string()),
      vdc_id__n: v.optional(v.string()),
      vdc_identifier__n: v.optional(v.string()),
      vdc__n: v.optional(v.string()),
      l2vpn_id__n: v.optional(v.string()),
      l2vpn__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(InterfaceSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimInterfaces = os
  .route({ method: 'POST', path: '/dcim/interfaces/', tags: ['dcim'], successStatus: 201 })
  .input(WritableInterfaceSchema)
  .output(InterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInterfaces = os
  .route({ method: 'PUT', path: '/dcim/interfaces/', tags: ['dcim'] })
  .input(WritableInterfaceSchema)
  .output(InterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimInterfaces = os
  .route({ method: 'DELETE', path: '/dcim/interfaces/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimInterfaces = os
  .route({ method: 'PATCH', path: '/dcim/interfaces/', tags: ['dcim'] })
  .input(WritableInterfaceSchema)
  .output(InterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInterfacesId = os
  .route({ method: 'GET', path: '/dcim/interfaces/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(InterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInterfacesId = os
  .route({ method: 'PUT', path: '/dcim/interfaces/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
      bridge: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      cable: v.optional(NestedCableSchema),
      cable_end: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      ),
      connected_endpoints: v.optional(
        v.pipe(
          v.array(v.nullable(v.string())),
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimInterfacesId = os
  .route({ method: 'DELETE', path: '/dcim/interfaces/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimInterfacesId = os
  .route({ method: 'PATCH', path: '/dcim/interfaces/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
      bridge: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      cable: v.optional(NestedCableSchema),
      cable_end: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      ),
      connected_endpoints: v.optional(
        v.pipe(
          v.array(v.nullable(v.string())),
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInterfacesIdTrace = os
  .route({
    method: 'GET',
    path: '/dcim/interfaces/{id}/trace/',
    tags: ['dcim'],
    description:
      'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(InterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInventoryItemRoles = os
  .route({ method: 'GET', path: '/dcim/inventory-item-roles/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      color: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      slug__empty: v.optional(v.string()),
      color__n: v.optional(v.string()),
      color__ic: v.optional(v.string()),
      color__nic: v.optional(v.string()),
      color__iew: v.optional(v.string()),
      color__niew: v.optional(v.string()),
      color__isw: v.optional(v.string()),
      color__nisw: v.optional(v.string()),
      color__ie: v.optional(v.string()),
      color__nie: v.optional(v.string()),
      color__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(InventoryItemRoleSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimInventoryItemRoles = os
  .route({
    method: 'POST',
    path: '/dcim/inventory-item-roles/',
    tags: ['dcim'],
    successStatus: 201,
  })
  .input(InventoryItemRoleSchema)
  .output(InventoryItemRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInventoryItemRoles = os
  .route({ method: 'PUT', path: '/dcim/inventory-item-roles/', tags: ['dcim'] })
  .input(InventoryItemRoleSchema)
  .output(InventoryItemRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimInventoryItemRoles = os
  .route({
    method: 'DELETE',
    path: '/dcim/inventory-item-roles/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimInventoryItemRoles = os
  .route({ method: 'PATCH', path: '/dcim/inventory-item-roles/', tags: ['dcim'] })
  .input(InventoryItemRoleSchema)
  .output(InventoryItemRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInventoryItemRolesId = os
  .route({ method: 'GET', path: '/dcim/inventory-item-roles/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(InventoryItemRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInventoryItemRolesId = os
  .route({ method: 'PUT', path: '/dcim/inventory-item-roles/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimInventoryItemRolesId = os
  .route({
    method: 'DELETE',
    path: '/dcim/inventory-item-roles/{id}/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimInventoryItemRolesId = os
  .route({ method: 'PATCH', path: '/dcim/inventory-item-roles/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInventoryItemTemplates = os
  .route({ method: 'GET', path: '/dcim/inventory-item-templates/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      label: v.optional(v.string()),
      part_id: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      devicetype_id: v.optional(v.string()),
      parent_id: v.optional(v.string()),
      manufacturer_id: v.optional(v.string()),
      manufacturer: v.optional(v.string()),
      role_id: v.optional(v.string()),
      role: v.optional(v.string()),
      component_type: v.optional(v.string()),
      component_id: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      label__n: v.optional(v.string()),
      label__ic: v.optional(v.string()),
      label__nic: v.optional(v.string()),
      label__iew: v.optional(v.string()),
      label__niew: v.optional(v.string()),
      label__isw: v.optional(v.string()),
      label__nisw: v.optional(v.string()),
      label__ie: v.optional(v.string()),
      label__nie: v.optional(v.string()),
      label__empty: v.optional(v.string()),
      part_id__n: v.optional(v.string()),
      part_id__ic: v.optional(v.string()),
      part_id__nic: v.optional(v.string()),
      part_id__iew: v.optional(v.string()),
      part_id__niew: v.optional(v.string()),
      part_id__isw: v.optional(v.string()),
      part_id__nisw: v.optional(v.string()),
      part_id__ie: v.optional(v.string()),
      part_id__nie: v.optional(v.string()),
      part_id__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      devicetype_id__n: v.optional(v.string()),
      parent_id__n: v.optional(v.string()),
      manufacturer_id__n: v.optional(v.string()),
      manufacturer__n: v.optional(v.string()),
      role_id__n: v.optional(v.string()),
      role__n: v.optional(v.string()),
      component_type__n: v.optional(v.string()),
      component_id__n: v.optional(v.string()),
      component_id__lte: v.optional(v.string()),
      component_id__lt: v.optional(v.string()),
      component_id__gte: v.optional(v.string()),
      component_id__gt: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(InventoryItemTemplateSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimInventoryItemTemplates = os
  .route({
    method: 'POST',
    path: '/dcim/inventory-item-templates/',
    tags: ['dcim'],
    successStatus: 201,
  })
  .input(WritableInventoryItemTemplateSchema)
  .output(InventoryItemTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInventoryItemTemplates = os
  .route({ method: 'PUT', path: '/dcim/inventory-item-templates/', tags: ['dcim'] })
  .input(WritableInventoryItemTemplateSchema)
  .output(InventoryItemTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimInventoryItemTemplates = os
  .route({
    method: 'DELETE',
    path: '/dcim/inventory-item-templates/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimInventoryItemTemplates = os
  .route({ method: 'PATCH', path: '/dcim/inventory-item-templates/', tags: ['dcim'] })
  .input(WritableInventoryItemTemplateSchema)
  .output(InventoryItemTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInventoryItemTemplatesId = os
  .route({ method: 'GET', path: '/dcim/inventory-item-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(InventoryItemTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInventoryItemTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/inventory-item-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      component: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
      component_id: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimInventoryItemTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/dcim/inventory-item-templates/{id}/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimInventoryItemTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/inventory-item-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      component: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
      component_id: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInventoryItems = os
  .route({ method: 'GET', path: '/dcim/inventory-items/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      label: v.optional(v.string()),
      part_id: v.optional(v.string()),
      asset_tag: v.optional(v.string()),
      discovered: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      location_id: v.optional(v.string()),
      location: v.optional(v.string()),
      rack_id: v.optional(v.string()),
      rack: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      virtual_chassis_id: v.optional(v.string()),
      virtual_chassis: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      tag: v.optional(v.string()),
      parent_id: v.optional(v.string()),
      manufacturer_id: v.optional(v.string()),
      manufacturer: v.optional(v.string()),
      role_id: v.optional(v.string()),
      role: v.optional(v.string()),
      component_type: v.optional(v.string()),
      component_id: v.optional(v.string()),
      serial: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      label__n: v.optional(v.string()),
      label__ic: v.optional(v.string()),
      label__nic: v.optional(v.string()),
      label__iew: v.optional(v.string()),
      label__niew: v.optional(v.string()),
      label__isw: v.optional(v.string()),
      label__nisw: v.optional(v.string()),
      label__ie: v.optional(v.string()),
      label__nie: v.optional(v.string()),
      label__empty: v.optional(v.string()),
      part_id__n: v.optional(v.string()),
      part_id__ic: v.optional(v.string()),
      part_id__nic: v.optional(v.string()),
      part_id__iew: v.optional(v.string()),
      part_id__niew: v.optional(v.string()),
      part_id__isw: v.optional(v.string()),
      part_id__nisw: v.optional(v.string()),
      part_id__ie: v.optional(v.string()),
      part_id__nie: v.optional(v.string()),
      part_id__empty: v.optional(v.string()),
      asset_tag__n: v.optional(v.string()),
      asset_tag__ic: v.optional(v.string()),
      asset_tag__nic: v.optional(v.string()),
      asset_tag__iew: v.optional(v.string()),
      asset_tag__niew: v.optional(v.string()),
      asset_tag__isw: v.optional(v.string()),
      asset_tag__nisw: v.optional(v.string()),
      asset_tag__ie: v.optional(v.string()),
      asset_tag__nie: v.optional(v.string()),
      asset_tag__empty: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      location_id__n: v.optional(v.string()),
      location__n: v.optional(v.string()),
      rack_id__n: v.optional(v.string()),
      rack__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      virtual_chassis_id__n: v.optional(v.string()),
      virtual_chassis__n: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      parent_id__n: v.optional(v.string()),
      manufacturer_id__n: v.optional(v.string()),
      manufacturer__n: v.optional(v.string()),
      role_id__n: v.optional(v.string()),
      role__n: v.optional(v.string()),
      component_type__n: v.optional(v.string()),
      component_id__n: v.optional(v.string()),
      component_id__lte: v.optional(v.string()),
      component_id__lt: v.optional(v.string()),
      component_id__gte: v.optional(v.string()),
      component_id__gt: v.optional(v.string()),
      serial__n: v.optional(v.string()),
      serial__ic: v.optional(v.string()),
      serial__nic: v.optional(v.string()),
      serial__iew: v.optional(v.string()),
      serial__niew: v.optional(v.string()),
      serial__isw: v.optional(v.string()),
      serial__nisw: v.optional(v.string()),
      serial__ie: v.optional(v.string()),
      serial__nie: v.optional(v.string()),
      serial__empty: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(InventoryItemSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimInventoryItems = os
  .route({ method: 'POST', path: '/dcim/inventory-items/', tags: ['dcim'], successStatus: 201 })
  .input(WritableInventoryItemSchema)
  .output(InventoryItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInventoryItems = os
  .route({ method: 'PUT', path: '/dcim/inventory-items/', tags: ['dcim'] })
  .input(WritableInventoryItemSchema)
  .output(InventoryItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimInventoryItems = os
  .route({ method: 'DELETE', path: '/dcim/inventory-items/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimInventoryItems = os
  .route({ method: 'PATCH', path: '/dcim/inventory-items/', tags: ['dcim'] })
  .input(WritableInventoryItemSchema)
  .output(InventoryItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInventoryItemsId = os
  .route({ method: 'GET', path: '/dcim/inventory-items/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(InventoryItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInventoryItemsId = os
  .route({ method: 'PUT', path: '/dcim/inventory-items/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      asset_tag: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
          v.description('A unique tag used to identify this item'),
        ),
      ),
      component: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
      component_id: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000))),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimInventoryItemsId = os
  .route({
    method: 'DELETE',
    path: '/dcim/inventory-items/{id}/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimInventoryItemsId = os
  .route({ method: 'PATCH', path: '/dcim/inventory-items/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      asset_tag: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
          v.description('A unique tag used to identify this item'),
        ),
      ),
      component: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
      component_id: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000))),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimLocations = os
  .route({ method: 'GET', path: '/dcim/locations/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      status: v.optional(v.string()),
      description: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      contact: v.optional(v.string()),
      contact_role: v.optional(v.string()),
      contact_group: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      parent_id: v.optional(v.string()),
      parent: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      slug__empty: v.optional(v.string()),
      status__n: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      contact__n: v.optional(v.string()),
      contact_role__n: v.optional(v.string()),
      contact_group__n: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      parent_id__n: v.optional(v.string()),
      parent__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(LocationSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimLocations = os
  .route({ method: 'POST', path: '/dcim/locations/', tags: ['dcim'], successStatus: 201 })
  .input(WritableLocationSchema)
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimLocations = os
  .route({ method: 'PUT', path: '/dcim/locations/', tags: ['dcim'] })
  .input(WritableLocationSchema)
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimLocations = os
  .route({ method: 'DELETE', path: '/dcim/locations/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimLocations = os
  .route({ method: 'PATCH', path: '/dcim/locations/', tags: ['dcim'] })
  .input(WritableLocationSchema)
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimLocationsId = os
  .route({ method: 'GET', path: '/dcim/locations/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimLocationsId = os
  .route({ method: 'PUT', path: '/dcim/locations/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimLocationsId = os
  .route({ method: 'DELETE', path: '/dcim/locations/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimLocationsId = os
  .route({ method: 'PATCH', path: '/dcim/locations/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimManufacturers = os
  .route({ method: 'GET', path: '/dcim/manufacturers/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      contact: v.optional(v.string()),
      contact_role: v.optional(v.string()),
      contact_group: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      slug__empty: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      contact__n: v.optional(v.string()),
      contact_role__n: v.optional(v.string()),
      contact_group__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(ManufacturerSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimManufacturers = os
  .route({ method: 'POST', path: '/dcim/manufacturers/', tags: ['dcim'], successStatus: 201 })
  .input(ManufacturerSchema)
  .output(ManufacturerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimManufacturers = os
  .route({ method: 'PUT', path: '/dcim/manufacturers/', tags: ['dcim'] })
  .input(ManufacturerSchema)
  .output(ManufacturerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimManufacturers = os
  .route({ method: 'DELETE', path: '/dcim/manufacturers/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimManufacturers = os
  .route({ method: 'PATCH', path: '/dcim/manufacturers/', tags: ['dcim'] })
  .input(ManufacturerSchema)
  .output(ManufacturerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimManufacturersId = os
  .route({ method: 'GET', path: '/dcim/manufacturers/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ManufacturerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimManufacturersId = os
  .route({ method: 'PUT', path: '/dcim/manufacturers/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimManufacturersId = os
  .route({
    method: 'DELETE',
    path: '/dcim/manufacturers/{id}/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimManufacturersId = os
  .route({ method: 'PATCH', path: '/dcim/manufacturers/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimModuleBayTemplates = os
  .route({ method: 'GET', path: '/dcim/module-bay-templates/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      devicetype_id: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      devicetype_id__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(ModuleBayTemplateSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimModuleBayTemplates = os
  .route({
    method: 'POST',
    path: '/dcim/module-bay-templates/',
    tags: ['dcim'],
    successStatus: 201,
  })
  .input(WritableModuleBayTemplateSchema)
  .output(ModuleBayTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimModuleBayTemplates = os
  .route({ method: 'PUT', path: '/dcim/module-bay-templates/', tags: ['dcim'] })
  .input(WritableModuleBayTemplateSchema)
  .output(ModuleBayTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimModuleBayTemplates = os
  .route({
    method: 'DELETE',
    path: '/dcim/module-bay-templates/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimModuleBayTemplates = os
  .route({ method: 'PATCH', path: '/dcim/module-bay-templates/', tags: ['dcim'] })
  .input(WritableModuleBayTemplateSchema)
  .output(ModuleBayTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimModuleBayTemplatesId = os
  .route({ method: 'GET', path: '/dcim/module-bay-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ModuleBayTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimModuleBayTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/module-bay-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimModuleBayTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/dcim/module-bay-templates/{id}/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimModuleBayTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/module-bay-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimModuleBays = os
  .route({ method: 'GET', path: '/dcim/module-bays/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      label: v.optional(v.string()),
      description: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      location_id: v.optional(v.string()),
      location: v.optional(v.string()),
      rack_id: v.optional(v.string()),
      rack: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      virtual_chassis_id: v.optional(v.string()),
      virtual_chassis: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      tag: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      label__n: v.optional(v.string()),
      label__ic: v.optional(v.string()),
      label__nic: v.optional(v.string()),
      label__iew: v.optional(v.string()),
      label__niew: v.optional(v.string()),
      label__isw: v.optional(v.string()),
      label__nisw: v.optional(v.string()),
      label__ie: v.optional(v.string()),
      label__nie: v.optional(v.string()),
      label__empty: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      location_id__n: v.optional(v.string()),
      location__n: v.optional(v.string()),
      rack_id__n: v.optional(v.string()),
      rack__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      virtual_chassis_id__n: v.optional(v.string()),
      virtual_chassis__n: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(ModuleBaySchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimModuleBays = os
  .route({ method: 'POST', path: '/dcim/module-bays/', tags: ['dcim'], successStatus: 201 })
  .input(WritableModuleBaySchema)
  .output(ModuleBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimModuleBays = os
  .route({ method: 'PUT', path: '/dcim/module-bays/', tags: ['dcim'] })
  .input(WritableModuleBaySchema)
  .output(ModuleBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimModuleBays = os
  .route({ method: 'DELETE', path: '/dcim/module-bays/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimModuleBays = os
  .route({ method: 'PATCH', path: '/dcim/module-bays/', tags: ['dcim'] })
  .input(WritableModuleBaySchema)
  .output(ModuleBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimModuleBaysId = os
  .route({ method: 'GET', path: '/dcim/module-bays/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ModuleBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimModuleBaysId = os
  .route({ method: 'PUT', path: '/dcim/module-bays/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimModuleBaysId = os
  .route({ method: 'DELETE', path: '/dcim/module-bays/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimModuleBaysId = os
  .route({ method: 'PATCH', path: '/dcim/module-bays/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimModuleTypes = os
  .route({ method: 'GET', path: '/dcim/module-types/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      model: v.optional(v.string()),
      part_number: v.optional(v.string()),
      weight: v.optional(v.string()),
      weight_unit: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      manufacturer_id: v.optional(v.string()),
      manufacturer: v.optional(v.string()),
      console_ports: v.optional(v.string()),
      console_server_ports: v.optional(v.string()),
      power_ports: v.optional(v.string()),
      power_outlets: v.optional(v.string()),
      interfaces: v.optional(v.string()),
      pass_through_ports: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      model__n: v.optional(v.string()),
      model__ic: v.optional(v.string()),
      model__nic: v.optional(v.string()),
      model__iew: v.optional(v.string()),
      model__niew: v.optional(v.string()),
      model__isw: v.optional(v.string()),
      model__nisw: v.optional(v.string()),
      model__ie: v.optional(v.string()),
      model__nie: v.optional(v.string()),
      model__empty: v.optional(v.string()),
      part_number__n: v.optional(v.string()),
      part_number__ic: v.optional(v.string()),
      part_number__nic: v.optional(v.string()),
      part_number__iew: v.optional(v.string()),
      part_number__niew: v.optional(v.string()),
      part_number__isw: v.optional(v.string()),
      part_number__nisw: v.optional(v.string()),
      part_number__ie: v.optional(v.string()),
      part_number__nie: v.optional(v.string()),
      part_number__empty: v.optional(v.string()),
      weight__n: v.optional(v.string()),
      weight__lte: v.optional(v.string()),
      weight__lt: v.optional(v.string()),
      weight__gte: v.optional(v.string()),
      weight__gt: v.optional(v.string()),
      weight_unit__n: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      manufacturer_id__n: v.optional(v.string()),
      manufacturer__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(ModuleTypeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimModuleTypes = os
  .route({ method: 'POST', path: '/dcim/module-types/', tags: ['dcim'], successStatus: 201 })
  .input(WritableModuleTypeSchema)
  .output(ModuleTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimModuleTypes = os
  .route({ method: 'PUT', path: '/dcim/module-types/', tags: ['dcim'] })
  .input(WritableModuleTypeSchema)
  .output(ModuleTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimModuleTypes = os
  .route({ method: 'DELETE', path: '/dcim/module-types/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimModuleTypes = os
  .route({ method: 'PATCH', path: '/dcim/module-types/', tags: ['dcim'] })
  .input(WritableModuleTypeSchema)
  .output(ModuleTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimModuleTypesId = os
  .route({ method: 'GET', path: '/dcim/module-types/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ModuleTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimModuleTypesId = os
  .route({ method: 'PUT', path: '/dcim/module-types/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimModuleTypesId = os
  .route({ method: 'DELETE', path: '/dcim/module-types/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimModuleTypesId = os
  .route({ method: 'PATCH', path: '/dcim/module-types/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimModules = os
  .route({ method: 'GET', path: '/dcim/modules/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      status: v.optional(v.string()),
      asset_tag: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      manufacturer_id: v.optional(v.string()),
      manufacturer: v.optional(v.string()),
      module_type_id: v.optional(v.string()),
      module_type: v.optional(v.string()),
      module_bay_id: v.optional(v.string()),
      device_id: v.optional(v.string()),
      serial: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      status__n: v.optional(v.string()),
      asset_tag__n: v.optional(v.string()),
      asset_tag__ic: v.optional(v.string()),
      asset_tag__nic: v.optional(v.string()),
      asset_tag__iew: v.optional(v.string()),
      asset_tag__niew: v.optional(v.string()),
      asset_tag__isw: v.optional(v.string()),
      asset_tag__nisw: v.optional(v.string()),
      asset_tag__ie: v.optional(v.string()),
      asset_tag__nie: v.optional(v.string()),
      asset_tag__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      manufacturer_id__n: v.optional(v.string()),
      manufacturer__n: v.optional(v.string()),
      module_type_id__n: v.optional(v.string()),
      module_type__n: v.optional(v.string()),
      module_bay_id__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      serial__n: v.optional(v.string()),
      serial__ic: v.optional(v.string()),
      serial__nic: v.optional(v.string()),
      serial__iew: v.optional(v.string()),
      serial__niew: v.optional(v.string()),
      serial__isw: v.optional(v.string()),
      serial__nisw: v.optional(v.string()),
      serial__ie: v.optional(v.string()),
      serial__nie: v.optional(v.string()),
      serial__empty: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(ModuleSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimModules = os
  .route({ method: 'POST', path: '/dcim/modules/', tags: ['dcim'], successStatus: 201 })
  .input(WritableModuleSchema)
  .output(ModuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimModules = os
  .route({ method: 'PUT', path: '/dcim/modules/', tags: ['dcim'] })
  .input(WritableModuleSchema)
  .output(ModuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimModules = os
  .route({ method: 'DELETE', path: '/dcim/modules/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimModules = os
  .route({ method: 'PATCH', path: '/dcim/modules/', tags: ['dcim'] })
  .input(WritableModuleSchema)
  .output(ModuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimModulesId = os
  .route({ method: 'GET', path: '/dcim/modules/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ModuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimModulesId = os
  .route({ method: 'PUT', path: '/dcim/modules/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimModulesId = os
  .route({ method: 'DELETE', path: '/dcim/modules/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimModulesId = os
  .route({ method: 'PATCH', path: '/dcim/modules/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPlatforms = os
  .route({ method: 'GET', path: '/dcim/platforms/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      napalm_driver: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      manufacturer_id: v.optional(v.string()),
      manufacturer: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      slug__empty: v.optional(v.string()),
      napalm_driver__n: v.optional(v.string()),
      napalm_driver__ic: v.optional(v.string()),
      napalm_driver__nic: v.optional(v.string()),
      napalm_driver__iew: v.optional(v.string()),
      napalm_driver__niew: v.optional(v.string()),
      napalm_driver__isw: v.optional(v.string()),
      napalm_driver__nisw: v.optional(v.string()),
      napalm_driver__ie: v.optional(v.string()),
      napalm_driver__nie: v.optional(v.string()),
      napalm_driver__empty: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      manufacturer_id__n: v.optional(v.string()),
      manufacturer__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(PlatformSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimPlatforms = os
  .route({ method: 'POST', path: '/dcim/platforms/', tags: ['dcim'], successStatus: 201 })
  .input(WritablePlatformSchema)
  .output(PlatformSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPlatforms = os
  .route({ method: 'PUT', path: '/dcim/platforms/', tags: ['dcim'] })
  .input(WritablePlatformSchema)
  .output(PlatformSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPlatforms = os
  .route({ method: 'DELETE', path: '/dcim/platforms/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPlatforms = os
  .route({ method: 'PATCH', path: '/dcim/platforms/', tags: ['dcim'] })
  .input(WritablePlatformSchema)
  .output(PlatformSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPlatformsId = os
  .route({ method: 'GET', path: '/dcim/platforms/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PlatformSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPlatformsId = os
  .route({ method: 'PUT', path: '/dcim/platforms/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPlatformsId = os
  .route({ method: 'DELETE', path: '/dcim/platforms/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPlatformsId = os
  .route({ method: 'PATCH', path: '/dcim/platforms/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerFeeds = os
  .route({ method: 'GET', path: '/dcim/power-feeds/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      status: v.optional(v.string()),
      type: v.optional(v.string()),
      supply: v.optional(v.string()),
      phase: v.optional(v.string()),
      voltage: v.optional(v.string()),
      amperage: v.optional(v.string()),
      max_utilization: v.optional(v.string()),
      cable_end: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      cabled: v.optional(v.string()),
      occupied: v.optional(v.string()),
      connected: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      power_panel_id: v.optional(v.string()),
      rack_id: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      status__n: v.optional(v.string()),
      type__n: v.optional(v.string()),
      supply__n: v.optional(v.string()),
      phase__n: v.optional(v.string()),
      voltage__n: v.optional(v.string()),
      voltage__lte: v.optional(v.string()),
      voltage__lt: v.optional(v.string()),
      voltage__gte: v.optional(v.string()),
      voltage__gt: v.optional(v.string()),
      amperage__n: v.optional(v.string()),
      amperage__lte: v.optional(v.string()),
      amperage__lt: v.optional(v.string()),
      amperage__gte: v.optional(v.string()),
      amperage__gt: v.optional(v.string()),
      max_utilization__n: v.optional(v.string()),
      max_utilization__lte: v.optional(v.string()),
      max_utilization__lt: v.optional(v.string()),
      max_utilization__gte: v.optional(v.string()),
      max_utilization__gt: v.optional(v.string()),
      cable_end__n: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      power_panel_id__n: v.optional(v.string()),
      rack_id__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(PowerFeedSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimPowerFeeds = os
  .route({ method: 'POST', path: '/dcim/power-feeds/', tags: ['dcim'], successStatus: 201 })
  .input(WritablePowerFeedSchema)
  .output(PowerFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerFeeds = os
  .route({ method: 'PUT', path: '/dcim/power-feeds/', tags: ['dcim'] })
  .input(WritablePowerFeedSchema)
  .output(PowerFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPowerFeeds = os
  .route({ method: 'DELETE', path: '/dcim/power-feeds/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerFeeds = os
  .route({ method: 'PATCH', path: '/dcim/power-feeds/', tags: ['dcim'] })
  .input(WritablePowerFeedSchema)
  .output(PowerFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerFeedsId = os
  .route({ method: 'GET', path: '/dcim/power-feeds/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PowerFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerFeedsId = os
  .route({ method: 'PUT', path: '/dcim/power-feeds/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPowerFeedsId = os
  .route({ method: 'DELETE', path: '/dcim/power-feeds/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerFeedsId = os
  .route({ method: 'PATCH', path: '/dcim/power-feeds/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerFeedsIdTrace = os
  .route({
    method: 'GET',
    path: '/dcim/power-feeds/{id}/trace/',
    tags: ['dcim'],
    description:
      'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PowerFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerOutletTemplates = os
  .route({ method: 'GET', path: '/dcim/power-outlet-templates/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(v.string()),
      feed_leg: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      devicetype_id: v.optional(v.string()),
      moduletype_id: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      type__n: v.optional(v.string()),
      feed_leg__n: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      devicetype_id__n: v.optional(v.string()),
      moduletype_id__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(PowerOutletTemplateSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimPowerOutletTemplates = os
  .route({
    method: 'POST',
    path: '/dcim/power-outlet-templates/',
    tags: ['dcim'],
    successStatus: 201,
  })
  .input(WritablePowerOutletTemplateSchema)
  .output(PowerOutletTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerOutletTemplates = os
  .route({ method: 'PUT', path: '/dcim/power-outlet-templates/', tags: ['dcim'] })
  .input(WritablePowerOutletTemplateSchema)
  .output(PowerOutletTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPowerOutletTemplates = os
  .route({
    method: 'DELETE',
    path: '/dcim/power-outlet-templates/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerOutletTemplates = os
  .route({ method: 'PATCH', path: '/dcim/power-outlet-templates/', tags: ['dcim'] })
  .input(WritablePowerOutletTemplateSchema)
  .output(PowerOutletTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerOutletTemplatesId = os
  .route({ method: 'GET', path: '/dcim/power-outlet-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PowerOutletTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerOutletTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/power-outlet-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPowerOutletTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/dcim/power-outlet-templates/{id}/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerOutletTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/power-outlet-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerOutlets = os
  .route({ method: 'GET', path: '/dcim/power-outlets/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      label: v.optional(v.string()),
      feed_leg: v.optional(v.string()),
      description: v.optional(v.string()),
      cable_end: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      location_id: v.optional(v.string()),
      location: v.optional(v.string()),
      rack_id: v.optional(v.string()),
      rack: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      virtual_chassis_id: v.optional(v.string()),
      virtual_chassis: v.optional(v.string()),
      module_id: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      tag: v.optional(v.string()),
      cabled: v.optional(v.string()),
      occupied: v.optional(v.string()),
      connected: v.optional(v.string()),
      type: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      label__n: v.optional(v.string()),
      label__ic: v.optional(v.string()),
      label__nic: v.optional(v.string()),
      label__iew: v.optional(v.string()),
      label__niew: v.optional(v.string()),
      label__isw: v.optional(v.string()),
      label__nisw: v.optional(v.string()),
      label__ie: v.optional(v.string()),
      label__nie: v.optional(v.string()),
      label__empty: v.optional(v.string()),
      feed_leg__n: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      cable_end__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      location_id__n: v.optional(v.string()),
      location__n: v.optional(v.string()),
      rack_id__n: v.optional(v.string()),
      rack__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      virtual_chassis_id__n: v.optional(v.string()),
      virtual_chassis__n: v.optional(v.string()),
      module_id__n: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      type__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(PowerOutletSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimPowerOutlets = os
  .route({ method: 'POST', path: '/dcim/power-outlets/', tags: ['dcim'], successStatus: 201 })
  .input(WritablePowerOutletSchema)
  .output(PowerOutletSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerOutlets = os
  .route({ method: 'PUT', path: '/dcim/power-outlets/', tags: ['dcim'] })
  .input(WritablePowerOutletSchema)
  .output(PowerOutletSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPowerOutlets = os
  .route({ method: 'DELETE', path: '/dcim/power-outlets/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerOutlets = os
  .route({ method: 'PATCH', path: '/dcim/power-outlets/', tags: ['dcim'] })
  .input(WritablePowerOutletSchema)
  .output(PowerOutletSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerOutletsId = os
  .route({ method: 'GET', path: '/dcim/power-outlets/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PowerOutletSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerOutletsId = os
  .route({ method: 'PUT', path: '/dcim/power-outlets/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
      cable: v.optional(NestedCableSchema),
      cable_end: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      ),
      connected_endpoints: v.optional(
        v.pipe(
          v.array(v.nullable(v.string())),
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPowerOutletsId = os
  .route({
    method: 'DELETE',
    path: '/dcim/power-outlets/{id}/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerOutletsId = os
  .route({ method: 'PATCH', path: '/dcim/power-outlets/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      _occupied: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
      cable: v.optional(NestedCableSchema),
      cable_end: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      ),
      connected_endpoints: v.optional(
        v.pipe(
          v.array(v.nullable(v.string())),
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerOutletsIdTrace = os
  .route({
    method: 'GET',
    path: '/dcim/power-outlets/{id}/trace/',
    tags: ['dcim'],
    description:
      'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PowerOutletSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerPanels = os
  .route({ method: 'GET', path: '/dcim/power-panels/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      contact: v.optional(v.string()),
      contact_role: v.optional(v.string()),
      contact_group: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      location_id: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      contact__n: v.optional(v.string()),
      contact_role__n: v.optional(v.string()),
      contact_group__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      location_id__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(PowerPanelSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimPowerPanels = os
  .route({ method: 'POST', path: '/dcim/power-panels/', tags: ['dcim'], successStatus: 201 })
  .input(WritablePowerPanelSchema)
  .output(PowerPanelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerPanels = os
  .route({ method: 'PUT', path: '/dcim/power-panels/', tags: ['dcim'] })
  .input(WritablePowerPanelSchema)
  .output(PowerPanelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPowerPanels = os
  .route({ method: 'DELETE', path: '/dcim/power-panels/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerPanels = os
  .route({ method: 'PATCH', path: '/dcim/power-panels/', tags: ['dcim'] })
  .input(WritablePowerPanelSchema)
  .output(PowerPanelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerPanelsId = os
  .route({ method: 'GET', path: '/dcim/power-panels/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PowerPanelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerPanelsId = os
  .route({ method: 'PUT', path: '/dcim/power-panels/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPowerPanelsId = os
  .route({ method: 'DELETE', path: '/dcim/power-panels/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerPanelsId = os
  .route({ method: 'PATCH', path: '/dcim/power-panels/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerPortTemplates = os
  .route({ method: 'GET', path: '/dcim/power-port-templates/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(v.string()),
      maximum_draw: v.optional(v.string()),
      allocated_draw: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      devicetype_id: v.optional(v.string()),
      moduletype_id: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      type__n: v.optional(v.string()),
      maximum_draw__n: v.optional(v.string()),
      maximum_draw__lte: v.optional(v.string()),
      maximum_draw__lt: v.optional(v.string()),
      maximum_draw__gte: v.optional(v.string()),
      maximum_draw__gt: v.optional(v.string()),
      allocated_draw__n: v.optional(v.string()),
      allocated_draw__lte: v.optional(v.string()),
      allocated_draw__lt: v.optional(v.string()),
      allocated_draw__gte: v.optional(v.string()),
      allocated_draw__gt: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      devicetype_id__n: v.optional(v.string()),
      moduletype_id__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(PowerPortTemplateSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimPowerPortTemplates = os
  .route({
    method: 'POST',
    path: '/dcim/power-port-templates/',
    tags: ['dcim'],
    successStatus: 201,
  })
  .input(WritablePowerPortTemplateSchema)
  .output(PowerPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerPortTemplates = os
  .route({ method: 'PUT', path: '/dcim/power-port-templates/', tags: ['dcim'] })
  .input(WritablePowerPortTemplateSchema)
  .output(PowerPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPowerPortTemplates = os
  .route({
    method: 'DELETE',
    path: '/dcim/power-port-templates/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerPortTemplates = os
  .route({ method: 'PATCH', path: '/dcim/power-port-templates/', tags: ['dcim'] })
  .input(WritablePowerPortTemplateSchema)
  .output(PowerPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerPortTemplatesId = os
  .route({ method: 'GET', path: '/dcim/power-port-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PowerPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerPortTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/power-port-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPowerPortTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/dcim/power-port-templates/{id}/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerPortTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/power-port-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerPorts = os
  .route({ method: 'GET', path: '/dcim/power-ports/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      label: v.optional(v.string()),
      maximum_draw: v.optional(v.string()),
      allocated_draw: v.optional(v.string()),
      description: v.optional(v.string()),
      cable_end: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      location_id: v.optional(v.string()),
      location: v.optional(v.string()),
      rack_id: v.optional(v.string()),
      rack: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      virtual_chassis_id: v.optional(v.string()),
      virtual_chassis: v.optional(v.string()),
      module_id: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      tag: v.optional(v.string()),
      cabled: v.optional(v.string()),
      occupied: v.optional(v.string()),
      connected: v.optional(v.string()),
      type: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      label__n: v.optional(v.string()),
      label__ic: v.optional(v.string()),
      label__nic: v.optional(v.string()),
      label__iew: v.optional(v.string()),
      label__niew: v.optional(v.string()),
      label__isw: v.optional(v.string()),
      label__nisw: v.optional(v.string()),
      label__ie: v.optional(v.string()),
      label__nie: v.optional(v.string()),
      label__empty: v.optional(v.string()),
      maximum_draw__n: v.optional(v.string()),
      maximum_draw__lte: v.optional(v.string()),
      maximum_draw__lt: v.optional(v.string()),
      maximum_draw__gte: v.optional(v.string()),
      maximum_draw__gt: v.optional(v.string()),
      allocated_draw__n: v.optional(v.string()),
      allocated_draw__lte: v.optional(v.string()),
      allocated_draw__lt: v.optional(v.string()),
      allocated_draw__gte: v.optional(v.string()),
      allocated_draw__gt: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      cable_end__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      location_id__n: v.optional(v.string()),
      location__n: v.optional(v.string()),
      rack_id__n: v.optional(v.string()),
      rack__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      virtual_chassis_id__n: v.optional(v.string()),
      virtual_chassis__n: v.optional(v.string()),
      module_id__n: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      type__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(PowerPortSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimPowerPorts = os
  .route({ method: 'POST', path: '/dcim/power-ports/', tags: ['dcim'], successStatus: 201 })
  .input(WritablePowerPortSchema)
  .output(PowerPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerPorts = os
  .route({ method: 'PUT', path: '/dcim/power-ports/', tags: ['dcim'] })
  .input(WritablePowerPortSchema)
  .output(PowerPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPowerPorts = os
  .route({ method: 'DELETE', path: '/dcim/power-ports/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerPorts = os
  .route({ method: 'PATCH', path: '/dcim/power-ports/', tags: ['dcim'] })
  .input(WritablePowerPortSchema)
  .output(PowerPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerPortsId = os
  .route({ method: 'GET', path: '/dcim/power-ports/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PowerPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerPortsId = os
  .route({ method: 'PUT', path: '/dcim/power-ports/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPowerPortsId = os
  .route({ method: 'DELETE', path: '/dcim/power-ports/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerPortsId = os
  .route({ method: 'PATCH', path: '/dcim/power-ports/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerPortsIdTrace = os
  .route({
    method: 'GET',
    path: '/dcim/power-ports/{id}/trace/',
    tags: ['dcim'],
    description:
      'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PowerPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRackReservations = os
  .route({ method: 'GET', path: '/dcim/rack-reservations/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      created: v.optional(v.string()),
      description: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      rack_id: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      location_id: v.optional(v.string()),
      location: v.optional(v.string()),
      user_id: v.optional(v.string()),
      user: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      rack_id__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      location_id__n: v.optional(v.string()),
      location__n: v.optional(v.string()),
      user_id__n: v.optional(v.string()),
      user__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(RackReservationSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimRackReservations = os
  .route({ method: 'POST', path: '/dcim/rack-reservations/', tags: ['dcim'], successStatus: 201 })
  .input(WritableRackReservationSchema)
  .output(RackReservationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRackReservations = os
  .route({ method: 'PUT', path: '/dcim/rack-reservations/', tags: ['dcim'] })
  .input(WritableRackReservationSchema)
  .output(RackReservationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRackReservations = os
  .route({ method: 'DELETE', path: '/dcim/rack-reservations/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRackReservations = os
  .route({ method: 'PATCH', path: '/dcim/rack-reservations/', tags: ['dcim'] })
  .input(WritableRackReservationSchema)
  .output(RackReservationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRackReservationsId = os
  .route({ method: 'GET', path: '/dcim/rack-reservations/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(RackReservationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRackReservationsId = os
  .route({ method: 'PUT', path: '/dcim/rack-reservations/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRackReservationsId = os
  .route({
    method: 'DELETE',
    path: '/dcim/rack-reservations/{id}/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRackReservationsId = os
  .route({ method: 'PATCH', path: '/dcim/rack-reservations/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRackRoles = os
  .route({ method: 'GET', path: '/dcim/rack-roles/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      color: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      slug__empty: v.optional(v.string()),
      color__n: v.optional(v.string()),
      color__ic: v.optional(v.string()),
      color__nic: v.optional(v.string()),
      color__iew: v.optional(v.string()),
      color__niew: v.optional(v.string()),
      color__isw: v.optional(v.string()),
      color__nisw: v.optional(v.string()),
      color__ie: v.optional(v.string()),
      color__nie: v.optional(v.string()),
      color__empty: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(RackRoleSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimRackRoles = os
  .route({ method: 'POST', path: '/dcim/rack-roles/', tags: ['dcim'], successStatus: 201 })
  .input(RackRoleSchema)
  .output(RackRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRackRoles = os
  .route({ method: 'PUT', path: '/dcim/rack-roles/', tags: ['dcim'] })
  .input(RackRoleSchema)
  .output(RackRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRackRoles = os
  .route({ method: 'DELETE', path: '/dcim/rack-roles/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRackRoles = os
  .route({ method: 'PATCH', path: '/dcim/rack-roles/', tags: ['dcim'] })
  .input(RackRoleSchema)
  .output(RackRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRackRolesId = os
  .route({ method: 'GET', path: '/dcim/rack-roles/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(RackRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRackRolesId = os
  .route({ method: 'PUT', path: '/dcim/rack-roles/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRackRolesId = os
  .route({ method: 'DELETE', path: '/dcim/rack-roles/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRackRolesId = os
  .route({ method: 'PATCH', path: '/dcim/rack-roles/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRacks = os
  .route({ method: 'GET', path: '/dcim/racks/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      facility_id: v.optional(v.string()),
      asset_tag: v.optional(v.string()),
      u_height: v.optional(v.string()),
      desc_units: v.optional(v.string()),
      outer_width: v.optional(v.string()),
      outer_depth: v.optional(v.string()),
      outer_unit: v.optional(v.string()),
      mounting_depth: v.optional(v.string()),
      weight: v.optional(v.string()),
      max_weight: v.optional(v.string()),
      weight_unit: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      contact: v.optional(v.string()),
      contact_role: v.optional(v.string()),
      contact_group: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      location_id: v.optional(v.string()),
      location: v.optional(v.string()),
      status: v.optional(v.string()),
      type: v.optional(v.string()),
      width: v.optional(v.string()),
      role_id: v.optional(v.string()),
      role: v.optional(v.string()),
      serial: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      facility_id__n: v.optional(v.string()),
      facility_id__ic: v.optional(v.string()),
      facility_id__nic: v.optional(v.string()),
      facility_id__iew: v.optional(v.string()),
      facility_id__niew: v.optional(v.string()),
      facility_id__isw: v.optional(v.string()),
      facility_id__nisw: v.optional(v.string()),
      facility_id__ie: v.optional(v.string()),
      facility_id__nie: v.optional(v.string()),
      facility_id__empty: v.optional(v.string()),
      asset_tag__n: v.optional(v.string()),
      asset_tag__ic: v.optional(v.string()),
      asset_tag__nic: v.optional(v.string()),
      asset_tag__iew: v.optional(v.string()),
      asset_tag__niew: v.optional(v.string()),
      asset_tag__isw: v.optional(v.string()),
      asset_tag__nisw: v.optional(v.string()),
      asset_tag__ie: v.optional(v.string()),
      asset_tag__nie: v.optional(v.string()),
      asset_tag__empty: v.optional(v.string()),
      u_height__n: v.optional(v.string()),
      u_height__lte: v.optional(v.string()),
      u_height__lt: v.optional(v.string()),
      u_height__gte: v.optional(v.string()),
      u_height__gt: v.optional(v.string()),
      outer_width__n: v.optional(v.string()),
      outer_width__lte: v.optional(v.string()),
      outer_width__lt: v.optional(v.string()),
      outer_width__gte: v.optional(v.string()),
      outer_width__gt: v.optional(v.string()),
      outer_depth__n: v.optional(v.string()),
      outer_depth__lte: v.optional(v.string()),
      outer_depth__lt: v.optional(v.string()),
      outer_depth__gte: v.optional(v.string()),
      outer_depth__gt: v.optional(v.string()),
      outer_unit__n: v.optional(v.string()),
      mounting_depth__n: v.optional(v.string()),
      mounting_depth__lte: v.optional(v.string()),
      mounting_depth__lt: v.optional(v.string()),
      mounting_depth__gte: v.optional(v.string()),
      mounting_depth__gt: v.optional(v.string()),
      weight__n: v.optional(v.string()),
      weight__lte: v.optional(v.string()),
      weight__lt: v.optional(v.string()),
      weight__gte: v.optional(v.string()),
      weight__gt: v.optional(v.string()),
      max_weight__n: v.optional(v.string()),
      max_weight__lte: v.optional(v.string()),
      max_weight__lt: v.optional(v.string()),
      max_weight__gte: v.optional(v.string()),
      max_weight__gt: v.optional(v.string()),
      weight_unit__n: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      contact__n: v.optional(v.string()),
      contact_role__n: v.optional(v.string()),
      contact_group__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      location_id__n: v.optional(v.string()),
      location__n: v.optional(v.string()),
      status__n: v.optional(v.string()),
      type__n: v.optional(v.string()),
      width__n: v.optional(v.string()),
      role_id__n: v.optional(v.string()),
      role__n: v.optional(v.string()),
      serial__n: v.optional(v.string()),
      serial__ic: v.optional(v.string()),
      serial__nic: v.optional(v.string()),
      serial__iew: v.optional(v.string()),
      serial__niew: v.optional(v.string()),
      serial__isw: v.optional(v.string()),
      serial__nisw: v.optional(v.string()),
      serial__ie: v.optional(v.string()),
      serial__nie: v.optional(v.string()),
      serial__empty: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(RackSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimRacks = os
  .route({ method: 'POST', path: '/dcim/racks/', tags: ['dcim'], successStatus: 201 })
  .input(WritableRackSchema)
  .output(RackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRacks = os
  .route({ method: 'PUT', path: '/dcim/racks/', tags: ['dcim'] })
  .input(WritableRackSchema)
  .output(RackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRacks = os
  .route({ method: 'DELETE', path: '/dcim/racks/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRacks = os
  .route({ method: 'PATCH', path: '/dcim/racks/', tags: ['dcim'] })
  .input(WritableRackSchema)
  .output(RackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRacksId = os
  .route({ method: 'GET', path: '/dcim/racks/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(RackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRacksId = os
  .route({ method: 'PUT', path: '/dcim/racks/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
      status: v.optional(v.picklist(['reserved', 'available', 'planned', 'active', 'deprecated'])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRacksId = os
  .route({ method: 'DELETE', path: '/dcim/racks/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRacksId = os
  .route({ method: 'PATCH', path: '/dcim/racks/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
      status: v.optional(v.picklist(['reserved', 'available', 'planned', 'active', 'deprecated'])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRacksIdElevation = os
  .route({
    method: 'GET',
    path: '/dcim/racks/{id}/elevation/',
    tags: ['dcim'],
    description:
      'Rack elevation representing the list of rack units. Also supports rendering the elevation as an SVG.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      face: v.optional(v.optional(v.picklist(['front', 'rear']), 'front')),
      render: v.optional(v.optional(v.picklist(['json', 'svg']), 'json')),
      unit_width: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '220',
          ),
          v.metadata({ default: 220 }),
        ),
      ),
      unit_height: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '22',
          ),
          v.metadata({ default: 22 }),
        ),
      ),
      legend_width: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      margin_width: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      exclude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      expand_devices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      include_images: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.array(RackUnitSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRearPortTemplates = os
  .route({ method: 'GET', path: '/dcim/rear-port-templates/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(v.string()),
      color: v.optional(v.string()),
      positions: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      devicetype_id: v.optional(v.string()),
      moduletype_id: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      type__n: v.optional(v.string()),
      color__n: v.optional(v.string()),
      color__ic: v.optional(v.string()),
      color__nic: v.optional(v.string()),
      color__iew: v.optional(v.string()),
      color__niew: v.optional(v.string()),
      color__isw: v.optional(v.string()),
      color__nisw: v.optional(v.string()),
      color__ie: v.optional(v.string()),
      color__nie: v.optional(v.string()),
      color__empty: v.optional(v.string()),
      positions__n: v.optional(v.string()),
      positions__lte: v.optional(v.string()),
      positions__lt: v.optional(v.string()),
      positions__gte: v.optional(v.string()),
      positions__gt: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      devicetype_id__n: v.optional(v.string()),
      moduletype_id__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(RearPortTemplateSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimRearPortTemplates = os
  .route({ method: 'POST', path: '/dcim/rear-port-templates/', tags: ['dcim'], successStatus: 201 })
  .input(WritableRearPortTemplateSchema)
  .output(RearPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRearPortTemplates = os
  .route({ method: 'PUT', path: '/dcim/rear-port-templates/', tags: ['dcim'] })
  .input(WritableRearPortTemplateSchema)
  .output(RearPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRearPortTemplates = os
  .route({
    method: 'DELETE',
    path: '/dcim/rear-port-templates/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRearPortTemplates = os
  .route({ method: 'PATCH', path: '/dcim/rear-port-templates/', tags: ['dcim'] })
  .input(WritableRearPortTemplateSchema)
  .output(RearPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRearPortTemplatesId = os
  .route({ method: 'GET', path: '/dcim/rear-port-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(RearPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRearPortTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/rear-port-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRearPortTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/dcim/rear-port-templates/{id}/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRearPortTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/rear-port-templates/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRearPorts = os
  .route({ method: 'GET', path: '/dcim/rear-ports/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      label: v.optional(v.string()),
      type: v.optional(v.string()),
      color: v.optional(v.string()),
      positions: v.optional(v.string()),
      description: v.optional(v.string()),
      cable_end: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      location_id: v.optional(v.string()),
      location: v.optional(v.string()),
      rack_id: v.optional(v.string()),
      rack: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      virtual_chassis_id: v.optional(v.string()),
      virtual_chassis: v.optional(v.string()),
      module_id: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      tag: v.optional(v.string()),
      cabled: v.optional(v.string()),
      occupied: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      label__n: v.optional(v.string()),
      label__ic: v.optional(v.string()),
      label__nic: v.optional(v.string()),
      label__iew: v.optional(v.string()),
      label__niew: v.optional(v.string()),
      label__isw: v.optional(v.string()),
      label__nisw: v.optional(v.string()),
      label__ie: v.optional(v.string()),
      label__nie: v.optional(v.string()),
      label__empty: v.optional(v.string()),
      type__n: v.optional(v.string()),
      color__n: v.optional(v.string()),
      color__ic: v.optional(v.string()),
      color__nic: v.optional(v.string()),
      color__iew: v.optional(v.string()),
      color__niew: v.optional(v.string()),
      color__isw: v.optional(v.string()),
      color__nisw: v.optional(v.string()),
      color__ie: v.optional(v.string()),
      color__nie: v.optional(v.string()),
      color__empty: v.optional(v.string()),
      positions__n: v.optional(v.string()),
      positions__lte: v.optional(v.string()),
      positions__lt: v.optional(v.string()),
      positions__gte: v.optional(v.string()),
      positions__gt: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      cable_end__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      location_id__n: v.optional(v.string()),
      location__n: v.optional(v.string()),
      rack_id__n: v.optional(v.string()),
      rack__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      virtual_chassis_id__n: v.optional(v.string()),
      virtual_chassis__n: v.optional(v.string()),
      module_id__n: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(RearPortSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimRearPorts = os
  .route({ method: 'POST', path: '/dcim/rear-ports/', tags: ['dcim'], successStatus: 201 })
  .input(WritableRearPortSchema)
  .output(RearPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRearPorts = os
  .route({ method: 'PUT', path: '/dcim/rear-ports/', tags: ['dcim'] })
  .input(WritableRearPortSchema)
  .output(RearPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRearPorts = os
  .route({ method: 'DELETE', path: '/dcim/rear-ports/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRearPorts = os
  .route({ method: 'PATCH', path: '/dcim/rear-ports/', tags: ['dcim'] })
  .input(WritableRearPortSchema)
  .output(RearPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRearPortsId = os
  .route({ method: 'GET', path: '/dcim/rear-ports/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(RearPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRearPortsId = os
  .route({ method: 'PUT', path: '/dcim/rear-ports/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRearPortsId = os
  .route({ method: 'DELETE', path: '/dcim/rear-ports/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRearPortsId = os
  .route({ method: 'PATCH', path: '/dcim/rear-ports/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRearPortsIdPaths = os
  .route({
    method: 'GET',
    path: '/dcim/rear-ports/{id}/paths/',
    tags: ['dcim'],
    description: 'Return all CablePaths which traverse a given pass-through port.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(RearPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRegions = os
  .route({ method: 'GET', path: '/dcim/regions/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      contact: v.optional(v.string()),
      contact_role: v.optional(v.string()),
      contact_group: v.optional(v.string()),
      parent_id: v.optional(v.string()),
      parent: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      slug__empty: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      contact__n: v.optional(v.string()),
      contact_role__n: v.optional(v.string()),
      contact_group__n: v.optional(v.string()),
      parent_id__n: v.optional(v.string()),
      parent__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(RegionSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimRegions = os
  .route({ method: 'POST', path: '/dcim/regions/', tags: ['dcim'], successStatus: 201 })
  .input(WritableRegionSchema)
  .output(RegionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRegions = os
  .route({ method: 'PUT', path: '/dcim/regions/', tags: ['dcim'] })
  .input(WritableRegionSchema)
  .output(RegionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRegions = os
  .route({ method: 'DELETE', path: '/dcim/regions/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRegions = os
  .route({ method: 'PATCH', path: '/dcim/regions/', tags: ['dcim'] })
  .input(WritableRegionSchema)
  .output(RegionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRegionsId = os
  .route({ method: 'GET', path: '/dcim/regions/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(RegionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRegionsId = os
  .route({ method: 'PUT', path: '/dcim/regions/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRegionsId = os
  .route({ method: 'DELETE', path: '/dcim/regions/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRegionsId = os
  .route({ method: 'PATCH', path: '/dcim/regions/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimSiteGroups = os
  .route({ method: 'GET', path: '/dcim/site-groups/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      contact: v.optional(v.string()),
      contact_role: v.optional(v.string()),
      contact_group: v.optional(v.string()),
      parent_id: v.optional(v.string()),
      parent: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      slug__empty: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      contact__n: v.optional(v.string()),
      contact_role__n: v.optional(v.string()),
      contact_group__n: v.optional(v.string()),
      parent_id__n: v.optional(v.string()),
      parent__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(SiteGroupSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimSiteGroups = os
  .route({ method: 'POST', path: '/dcim/site-groups/', tags: ['dcim'], successStatus: 201 })
  .input(WritableSiteGroupSchema)
  .output(SiteGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimSiteGroups = os
  .route({ method: 'PUT', path: '/dcim/site-groups/', tags: ['dcim'] })
  .input(WritableSiteGroupSchema)
  .output(SiteGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimSiteGroups = os
  .route({ method: 'DELETE', path: '/dcim/site-groups/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimSiteGroups = os
  .route({ method: 'PATCH', path: '/dcim/site-groups/', tags: ['dcim'] })
  .input(WritableSiteGroupSchema)
  .output(SiteGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimSiteGroupsId = os
  .route({ method: 'GET', path: '/dcim/site-groups/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(SiteGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimSiteGroupsId = os
  .route({ method: 'PUT', path: '/dcim/site-groups/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimSiteGroupsId = os
  .route({ method: 'DELETE', path: '/dcim/site-groups/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimSiteGroupsId = os
  .route({ method: 'PATCH', path: '/dcim/site-groups/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimSites = os
  .route({ method: 'GET', path: '/dcim/sites/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      facility: v.optional(v.string()),
      latitude: v.optional(v.string()),
      longitude: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      contact: v.optional(v.string()),
      contact_role: v.optional(v.string()),
      contact_group: v.optional(v.string()),
      status: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      group_id: v.optional(v.string()),
      group: v.optional(v.string()),
      asn: v.optional(v.string()),
      asn_id: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      slug__empty: v.optional(v.string()),
      facility__n: v.optional(v.string()),
      facility__ic: v.optional(v.string()),
      facility__nic: v.optional(v.string()),
      facility__iew: v.optional(v.string()),
      facility__niew: v.optional(v.string()),
      facility__isw: v.optional(v.string()),
      facility__nisw: v.optional(v.string()),
      facility__ie: v.optional(v.string()),
      facility__nie: v.optional(v.string()),
      facility__empty: v.optional(v.string()),
      latitude__n: v.optional(v.string()),
      latitude__lte: v.optional(v.string()),
      latitude__lt: v.optional(v.string()),
      latitude__gte: v.optional(v.string()),
      latitude__gt: v.optional(v.string()),
      longitude__n: v.optional(v.string()),
      longitude__lte: v.optional(v.string()),
      longitude__lt: v.optional(v.string()),
      longitude__gte: v.optional(v.string()),
      longitude__gt: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      contact__n: v.optional(v.string()),
      contact_role__n: v.optional(v.string()),
      contact_group__n: v.optional(v.string()),
      status__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      group_id__n: v.optional(v.string()),
      group__n: v.optional(v.string()),
      asn__n: v.optional(v.string()),
      asn_id__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(SiteSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimSites = os
  .route({ method: 'POST', path: '/dcim/sites/', tags: ['dcim'], successStatus: 201 })
  .input(WritableSiteSchema)
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimSites = os
  .route({ method: 'PUT', path: '/dcim/sites/', tags: ['dcim'] })
  .input(WritableSiteSchema)
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimSites = os
  .route({ method: 'DELETE', path: '/dcim/sites/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimSites = os
  .route({ method: 'PATCH', path: '/dcim/sites/', tags: ['dcim'] })
  .input(WritableSiteSchema)
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimSitesId = os
  .route({ method: 'GET', path: '/dcim/sites/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimSitesId = os
  .route({ method: 'PUT', path: '/dcim/sites/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimSitesId = os
  .route({ method: 'DELETE', path: '/dcim/sites/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimSitesId = os
  .route({ method: 'PATCH', path: '/dcim/sites/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimVirtualChassis = os
  .route({ method: 'GET', path: '/dcim/virtual-chassis/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      domain: v.optional(v.string()),
      name: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      master_id: v.optional(v.string()),
      master: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      domain__n: v.optional(v.string()),
      domain__ic: v.optional(v.string()),
      domain__nic: v.optional(v.string()),
      domain__iew: v.optional(v.string()),
      domain__niew: v.optional(v.string()),
      domain__isw: v.optional(v.string()),
      domain__nisw: v.optional(v.string()),
      domain__ie: v.optional(v.string()),
      domain__nie: v.optional(v.string()),
      domain__empty: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      master_id__n: v.optional(v.string()),
      master__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(VirtualChassisSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimVirtualChassis = os
  .route({ method: 'POST', path: '/dcim/virtual-chassis/', tags: ['dcim'], successStatus: 201 })
  .input(WritableVirtualChassisSchema)
  .output(VirtualChassisSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimVirtualChassis = os
  .route({ method: 'PUT', path: '/dcim/virtual-chassis/', tags: ['dcim'] })
  .input(WritableVirtualChassisSchema)
  .output(VirtualChassisSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimVirtualChassis = os
  .route({ method: 'DELETE', path: '/dcim/virtual-chassis/', tags: ['dcim'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimVirtualChassis = os
  .route({ method: 'PATCH', path: '/dcim/virtual-chassis/', tags: ['dcim'] })
  .input(WritableVirtualChassisSchema)
  .output(VirtualChassisSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimVirtualChassisId = os
  .route({ method: 'GET', path: '/dcim/virtual-chassis/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(VirtualChassisSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimVirtualChassisId = os
  .route({ method: 'PUT', path: '/dcim/virtual-chassis/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimVirtualChassisId = os
  .route({
    method: 'DELETE',
    path: '/dcim/virtual-chassis/{id}/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimVirtualChassisId = os
  .route({ method: 'PATCH', path: '/dcim/virtual-chassis/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimVirtualDeviceContexts = os
  .route({ method: 'GET', path: '/dcim/virtual-device-contexts/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      device: v.optional(v.string()),
      name: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      device_id: v.optional(v.string()),
      status: v.optional(v.string()),
      has_primary_ip: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      device__n: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      status__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(VirtualDeviceContextSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimVirtualDeviceContexts = os
  .route({
    method: 'POST',
    path: '/dcim/virtual-device-contexts/',
    tags: ['dcim'],
    successStatus: 201,
  })
  .input(WritableVirtualDeviceContextSchema)
  .output(VirtualDeviceContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimVirtualDeviceContexts = os
  .route({ method: 'PUT', path: '/dcim/virtual-device-contexts/', tags: ['dcim'] })
  .input(WritableVirtualDeviceContextSchema)
  .output(VirtualDeviceContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimVirtualDeviceContexts = os
  .route({
    method: 'DELETE',
    path: '/dcim/virtual-device-contexts/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimVirtualDeviceContexts = os
  .route({ method: 'PATCH', path: '/dcim/virtual-device-contexts/', tags: ['dcim'] })
  .input(WritableVirtualDeviceContextSchema)
  .output(VirtualDeviceContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimVirtualDeviceContextsId = os
  .route({ method: 'GET', path: '/dcim/virtual-device-contexts/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(VirtualDeviceContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimVirtualDeviceContextsId = os
  .route({ method: 'PUT', path: '/dcim/virtual-device-contexts/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimVirtualDeviceContextsId = os
  .route({
    method: 'DELETE',
    path: '/dcim/virtual-device-contexts/{id}/',
    tags: ['dcim'],
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimVirtualDeviceContextsId = os
  .route({ method: 'PATCH', path: '/dcim/virtual-device-contexts/{id}/', tags: ['dcim'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
