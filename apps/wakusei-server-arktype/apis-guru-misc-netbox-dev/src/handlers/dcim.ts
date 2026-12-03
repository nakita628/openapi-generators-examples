import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'id?': type('string'),
      'cable?': type('string'),
      'cable_end?': type('string'),
      'termination_type?': type('string'),
      'termination_id?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'cable__n?': type('string'),
      'cable_end__n?': type('string'),
      'termination_type__n?': type('string'),
      'termination_id__n?': type('string'),
      'termination_id__lte?': type('string'),
      'termination_id__lt?': type('string'),
      'termination_id__gte?': type('string'),
      'termination_id__gt?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(CableTerminationSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(CableTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimCableTerminationsId = os
  .route({ method: 'PUT', path: '/dcim/cable-terminations/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cable: type('number.integer'),
      cable_end: type("'A' | 'B'"),
      'display?': type('string'),
      'termination?': type({}),
      termination_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
      termination_type: type('string'),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimCableTerminationsId = os
  .route({ method: 'PATCH', path: '/dcim/cable-terminations/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cable: type('number.integer'),
      cable_end: type("'A' | 'B'"),
      'display?': type('string'),
      'termination?': type({}),
      termination_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
      termination_type: type('string'),
      'url?': type('string.url'),
    }),
  )
  .output(CableTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimCables = os
  .route({ method: 'GET', path: '/dcim/cables/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'label?': type('string'),
      'length?': type('string'),
      'length_unit?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'termination_a_type?': type('string'),
      'termination_a_id?': type('string'),
      'termination_b_type?': type('string'),
      'termination_b_id?': type('string'),
      'type?': type('string'),
      'status?': type('string'),
      'color?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'rack_id?': type('string'),
      'rack?': type('string'),
      'location_id?': type('string'),
      'location?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'label__n?': type('string'),
      'label__ic?': type('string'),
      'label__nic?': type('string'),
      'label__iew?': type('string'),
      'label__niew?': type('string'),
      'label__isw?': type('string'),
      'label__nisw?': type('string'),
      'label__ie?': type('string'),
      'label__nie?': type('string'),
      'label__empty?': type('string'),
      'length__n?': type('string'),
      'length__lte?': type('string'),
      'length__lt?': type('string'),
      'length__gte?': type('string'),
      'length__gt?': type('string'),
      'length_unit__n?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'termination_a_type__n?': type('string'),
      'termination_a_id__n?': type('string'),
      'termination_a_id__lte?': type('string'),
      'termination_a_id__lt?': type('string'),
      'termination_a_id__gte?': type('string'),
      'termination_a_id__gt?': type('string'),
      'termination_b_type__n?': type('string'),
      'termination_b_id__n?': type('string'),
      'termination_b_id__lte?': type('string'),
      'termination_b_id__lt?': type('string'),
      'termination_b_id__gte?': type('string'),
      'termination_b_id__gt?': type('string'),
      'type__n?': type('string'),
      'status__n?': type('string'),
      'color__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(CableSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(CableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimCablesId = os
  .route({ method: 'PUT', path: '/dcim/cables/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'a_terminations?': type(GenericObjectSchema).array(),
      'b_terminations?': type(GenericObjectSchema).array(),
      'color?': type('string')
        .and(/^[0-9a-f]{6}$/)
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'label?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'length?': type('number | null'),
      'length_unit?': type("'km' | 'm' | 'cm' | 'mi' | 'ft' | 'in'"),
      'status?': type("'connected' | 'planned' | 'decommissioning'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'type?': type.enumerated(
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
      ),
      'url?': type('string.url'),
    }),
  )
  .output(CableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimCablesId = os
  .route({ method: 'DELETE', path: '/dcim/cables/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimCablesId = os
  .route({ method: 'PATCH', path: '/dcim/cables/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'a_terminations?': type(GenericObjectSchema).array(),
      'b_terminations?': type(GenericObjectSchema).array(),
      'color?': type('string')
        .and(/^[0-9a-f]{6}$/)
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'label?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'length?': type('number | null'),
      'length_unit?': type("'km' | 'm' | 'cm' | 'mi' | 'ft' | 'in'"),
      'status?': type("'connected' | 'planned' | 'decommissioning'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'type?': type.enumerated(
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
      ),
      'url?': type('string.url'),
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
  .input(type({ peer_device: type('string'), peer_interface: type('string') }))
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsolePortTemplates = os
  .route({ method: 'GET', path: '/dcim/console-port-templates/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'type?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'devicetype_id?': type('string'),
      'moduletype_id?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'type__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'devicetype_id__n?': type('string'),
      'moduletype_id__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ConsolePortTemplateSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ConsolePortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimConsolePortTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/console-port-templates/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_type?': type('number.integer | null'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'module_type?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        ),
      'type?': type(
        "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
      ),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimConsolePortTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/console-port-templates/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_type?': type('number.integer | null'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'module_type?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        ),
      'type?': type(
        "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
      ),
      'url?': type('string.url'),
    }),
  )
  .output(ConsolePortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsolePorts = os
  .route({ method: 'GET', path: '/dcim/console-ports/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'label?': type('string'),
      'description?': type('string'),
      'cable_end?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'location_id?': type('string'),
      'location?': type('string'),
      'rack_id?': type('string'),
      'rack?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'virtual_chassis_id?': type('string'),
      'virtual_chassis?': type('string'),
      'module_id?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'tag?': type('string'),
      'cabled?': type('string'),
      'occupied?': type('string'),
      'connected?': type('string'),
      'type?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'label__n?': type('string'),
      'label__ic?': type('string'),
      'label__nic?': type('string'),
      'label__iew?': type('string'),
      'label__niew?': type('string'),
      'label__isw?': type('string'),
      'label__nisw?': type('string'),
      'label__ie?': type('string'),
      'label__nie?': type('string'),
      'label__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'cable_end__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'location_id__n?': type('string'),
      'location__n?': type('string'),
      'rack_id__n?': type('string'),
      'rack__n?': type('string'),
      'device_id__n?': type('string'),
      'device__n?': type('string'),
      'virtual_chassis_id__n?': type('string'),
      'virtual_chassis__n?': type('string'),
      'module_id__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'type__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ConsolePortSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ConsolePortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimConsolePortsId = os
  .route({ method: 'PUT', path: '/dcim/console-ports/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_occupied?': type('boolean'),
      'cable?': NestedCableSchema,
      'cable_end?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'connected_endpoints?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
      'connected_endpoints_reachable?': type('boolean'),
      'connected_endpoints_type?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'link_peers?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the link termination model.\n'),
      'link_peers_type?': type('string'),
      'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
      'module?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'speed?': type('1200 | 2400 | 4800 | 9600 | 19200 | 38400 | 57600 | 115200 | null').describe(
        'Port speed in bits per second',
      ),
      'tags?': type(NestedTagSchema).array(),
      'type?': type(
        "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
      ).describe('Physical port type'),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimConsolePortsId = os
  .route({ method: 'PATCH', path: '/dcim/console-ports/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_occupied?': type('boolean'),
      'cable?': NestedCableSchema,
      'cable_end?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'connected_endpoints?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
      'connected_endpoints_reachable?': type('boolean'),
      'connected_endpoints_type?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'link_peers?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the link termination model.\n'),
      'link_peers_type?': type('string'),
      'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
      'module?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'speed?': type('1200 | 2400 | 4800 | 9600 | 19200 | 38400 | 57600 | 115200 | null').describe(
        'Port speed in bits per second',
      ),
      'tags?': type(NestedTagSchema).array(),
      'type?': type(
        "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
      ).describe('Physical port type'),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ConsolePortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsoleServerPortTemplates = os
  .route({ method: 'GET', path: '/dcim/console-server-port-templates/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'type?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'devicetype_id?': type('string'),
      'moduletype_id?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'type__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'devicetype_id__n?': type('string'),
      'moduletype_id__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ConsoleServerPortTemplateSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ConsoleServerPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimConsoleServerPortTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/console-server-port-templates/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_type?': type('number.integer | null'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'module_type?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        ),
      'type?': type(
        "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
      ),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimConsoleServerPortTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/console-server-port-templates/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_type?': type('number.integer | null'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'module_type?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        ),
      'type?': type(
        "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
      ),
      'url?': type('string.url'),
    }),
  )
  .output(ConsoleServerPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsoleServerPorts = os
  .route({ method: 'GET', path: '/dcim/console-server-ports/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'label?': type('string'),
      'description?': type('string'),
      'cable_end?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'location_id?': type('string'),
      'location?': type('string'),
      'rack_id?': type('string'),
      'rack?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'virtual_chassis_id?': type('string'),
      'virtual_chassis?': type('string'),
      'module_id?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'tag?': type('string'),
      'cabled?': type('string'),
      'occupied?': type('string'),
      'connected?': type('string'),
      'type?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'label__n?': type('string'),
      'label__ic?': type('string'),
      'label__nic?': type('string'),
      'label__iew?': type('string'),
      'label__niew?': type('string'),
      'label__isw?': type('string'),
      'label__nisw?': type('string'),
      'label__ie?': type('string'),
      'label__nie?': type('string'),
      'label__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'cable_end__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'location_id__n?': type('string'),
      'location__n?': type('string'),
      'rack_id__n?': type('string'),
      'rack__n?': type('string'),
      'device_id__n?': type('string'),
      'device__n?': type('string'),
      'virtual_chassis_id__n?': type('string'),
      'virtual_chassis__n?': type('string'),
      'module_id__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'type__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ConsoleServerPortSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ConsoleServerPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimConsoleServerPortsId = os
  .route({ method: 'PUT', path: '/dcim/console-server-ports/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_occupied?': type('boolean'),
      'cable?': NestedCableSchema,
      'cable_end?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'connected_endpoints?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
      'connected_endpoints_reachable?': type('boolean'),
      'connected_endpoints_type?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'link_peers?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the link termination model.\n'),
      'link_peers_type?': type('string'),
      'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
      'module?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'speed?': type('1200 | 2400 | 4800 | 9600 | 19200 | 38400 | 57600 | 115200 | null').describe(
        'Port speed in bits per second',
      ),
      'tags?': type(NestedTagSchema).array(),
      'type?': type(
        "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
      ).describe('Physical port type'),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimConsoleServerPortsId = os
  .route({ method: 'PATCH', path: '/dcim/console-server-ports/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_occupied?': type('boolean'),
      'cable?': NestedCableSchema,
      'cable_end?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'connected_endpoints?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
      'connected_endpoints_reachable?': type('boolean'),
      'connected_endpoints_type?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'link_peers?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the link termination model.\n'),
      'link_peers_type?': type('string'),
      'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
      'module?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'speed?': type('1200 | 2400 | 4800 | 9600 | 19200 | 38400 | 57600 | 115200 | null').describe(
        'Port speed in bits per second',
      ),
      'tags?': type(NestedTagSchema).array(),
      'type?': type(
        "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
      ).describe('Physical port type'),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ConsoleServerPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDeviceBayTemplates = os
  .route({ method: 'GET', path: '/dcim/device-bay-templates/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'devicetype_id?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'devicetype_id__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(DeviceBayTemplateSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DeviceBayTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimDeviceBayTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/device-bay-templates/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device_type: type('number.integer'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        ),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimDeviceBayTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/device-bay-templates/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device_type: type('number.integer'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        ),
      'url?': type('string.url'),
    }),
  )
  .output(DeviceBayTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDeviceBays = os
  .route({ method: 'GET', path: '/dcim/device-bays/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'label?': type('string'),
      'description?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'location_id?': type('string'),
      'location?': type('string'),
      'rack_id?': type('string'),
      'rack?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'virtual_chassis_id?': type('string'),
      'virtual_chassis?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'tag?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'label__n?': type('string'),
      'label__ic?': type('string'),
      'label__nic?': type('string'),
      'label__iew?': type('string'),
      'label__niew?': type('string'),
      'label__isw?': type('string'),
      'label__nisw?': type('string'),
      'label__ie?': type('string'),
      'label__nie?': type('string'),
      'label__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'location_id__n?': type('string'),
      'location__n?': type('string'),
      'rack_id__n?': type('string'),
      'rack__n?': type('string'),
      'device_id__n?': type('string'),
      'device__n?': type('string'),
      'virtual_chassis_id__n?': type('string'),
      'virtual_chassis__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(DeviceBaySchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DeviceBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimDeviceBaysId = os
  .route({ method: 'PUT', path: '/dcim/device-bays/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'display?': type('string'),
      'installed_device?': type('number.integer | null'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(DeviceBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimDeviceBaysId = os
  .route({ method: 'DELETE', path: '/dcim/device-bays/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimDeviceBaysId = os
  .route({ method: 'PATCH', path: '/dcim/device-bays/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'display?': type('string'),
      'installed_device?': type('number.integer | null'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(DeviceBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDeviceRoles = os
  .route({ method: 'GET', path: '/dcim/device-roles/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'color?': type('string'),
      'vm_role?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'slug__empty?': type('string'),
      'color__n?': type('string'),
      'color__ic?': type('string'),
      'color__nic?': type('string'),
      'color__iew?': type('string'),
      'color__niew?': type('string'),
      'color__isw?': type('string'),
      'color__nisw?': type('string'),
      'color__ie?': type('string'),
      'color__nie?': type('string'),
      'color__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(DeviceRoleSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DeviceRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimDeviceRolesId = os
  .route({ method: 'PUT', path: '/dcim/device-roles/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'color?': type('string')
        .and(/^[0-9a-f]{6}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
      'virtualmachine_count?': type('number.integer'),
      'vm_role?': type('boolean').describe('Virtual machines may be assigned to this role'),
    }),
  )
  .output(DeviceRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimDeviceRolesId = os
  .route({ method: 'DELETE', path: '/dcim/device-roles/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimDeviceRolesId = os
  .route({ method: 'PATCH', path: '/dcim/device-roles/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'color?': type('string')
        .and(/^[0-9a-f]{6}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
      'virtualmachine_count?': type('number.integer'),
      'vm_role?': type('boolean').describe('Virtual machines may be assigned to this role'),
    }),
  )
  .output(DeviceRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDeviceTypes = os
  .route({ method: 'GET', path: '/dcim/device-types/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'model?': type('string'),
      'slug?': type('string'),
      'part_number?': type('string'),
      'u_height?': type('string'),
      'is_full_depth?': type('string'),
      'subdevice_role?': type('string'),
      'airflow?': type('string'),
      'weight?': type('string'),
      'weight_unit?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'manufacturer_id?': type('string'),
      'manufacturer?': type('string'),
      'has_front_image?': type('string'),
      'has_rear_image?': type('string'),
      'console_ports?': type('string'),
      'console_server_ports?': type('string'),
      'power_ports?': type('string'),
      'power_outlets?': type('string'),
      'interfaces?': type('string'),
      'pass_through_ports?': type('string'),
      'module_bays?': type('string'),
      'device_bays?': type('string'),
      'inventory_items?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'model__n?': type('string'),
      'model__ic?': type('string'),
      'model__nic?': type('string'),
      'model__iew?': type('string'),
      'model__niew?': type('string'),
      'model__isw?': type('string'),
      'model__nisw?': type('string'),
      'model__ie?': type('string'),
      'model__nie?': type('string'),
      'model__empty?': type('string'),
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'slug__empty?': type('string'),
      'part_number__n?': type('string'),
      'part_number__ic?': type('string'),
      'part_number__nic?': type('string'),
      'part_number__iew?': type('string'),
      'part_number__niew?': type('string'),
      'part_number__isw?': type('string'),
      'part_number__nisw?': type('string'),
      'part_number__ie?': type('string'),
      'part_number__nie?': type('string'),
      'part_number__empty?': type('string'),
      'u_height__n?': type('string'),
      'u_height__lte?': type('string'),
      'u_height__lt?': type('string'),
      'u_height__gte?': type('string'),
      'u_height__gt?': type('string'),
      'subdevice_role__n?': type('string'),
      'airflow__n?': type('string'),
      'weight__n?': type('string'),
      'weight__lte?': type('string'),
      'weight__lt?': type('string'),
      'weight__gte?': type('string'),
      'weight__gt?': type('string'),
      'weight_unit__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'manufacturer_id__n?': type('string'),
      'manufacturer__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(DeviceTypeSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DeviceTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimDeviceTypesId = os
  .route({ method: 'PUT', path: '/dcim/device-types/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'airflow?': type(
        "'front-to-rear' | 'rear-to-front' | 'left-to-right' | 'right-to-left' | 'side-to-rear' | 'passive' | 'mixed'",
      ),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      'display?': type('string'),
      'front_image?': type('string.url'),
      'is_full_depth?': type('boolean').describe('Device consumes both front and rear rack faces'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      manufacturer: type('number.integer'),
      model: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'part_number?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Discrete part number (optional)'),
      'rear_image?': type('string.url'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'subdevice_role?': type("'parent' | 'child'").describe(
        'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
      ),
      'tags?': type(NestedTagSchema).array(),
      'u_height?': type('number >= 0'),
      'url?': type('string.url'),
      'weight?': type('number | null'),
      'weight_unit?': type("'kg' | 'g' | 'lb' | 'oz'"),
    }),
  )
  .output(DeviceTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimDeviceTypesId = os
  .route({ method: 'DELETE', path: '/dcim/device-types/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimDeviceTypesId = os
  .route({ method: 'PATCH', path: '/dcim/device-types/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'airflow?': type(
        "'front-to-rear' | 'rear-to-front' | 'left-to-right' | 'right-to-left' | 'side-to-rear' | 'passive' | 'mixed'",
      ),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      'display?': type('string'),
      'front_image?': type('string.url'),
      'is_full_depth?': type('boolean').describe('Device consumes both front and rear rack faces'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      manufacturer: type('number.integer'),
      model: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'part_number?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Discrete part number (optional)'),
      'rear_image?': type('string.url'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'subdevice_role?': type("'parent' | 'child'").describe(
        'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
      ),
      'tags?': type(NestedTagSchema).array(),
      'u_height?': type('number >= 0'),
      'url?': type('string.url'),
      'weight?': type('number | null'),
      'weight_unit?': type("'kg' | 'g' | 'lb' | 'oz'"),
    }),
  )
  .output(DeviceTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDevices = os
  .route({ method: 'GET', path: '/dcim/devices/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'asset_tag?': type('string'),
      'face?': type('string'),
      'position?': type('string'),
      'airflow?': type('string'),
      'vc_position?': type('string'),
      'vc_priority?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'contact?': type('string'),
      'contact_role?': type('string'),
      'contact_group?': type('string'),
      'local_context_data?': type('string'),
      'manufacturer_id?': type('string'),
      'manufacturer?': type('string'),
      'device_type?': type('string'),
      'device_type_id?': type('string'),
      'role_id?': type('string'),
      'role?': type('string'),
      'parent_device_id?': type('string'),
      'platform_id?': type('string'),
      'platform?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'location_id?': type('string'),
      'rack_id?': type('string'),
      'cluster_id?': type('string'),
      'model?': type('string'),
      'name?': type('string'),
      'status?': type('string'),
      'is_full_depth?': type('string'),
      'mac_address?': type('string'),
      'serial?': type('string'),
      'has_primary_ip?': type('string'),
      'virtual_chassis_id?': type('string'),
      'virtual_chassis_member?': type('string'),
      'console_ports?': type('string'),
      'console_server_ports?': type('string'),
      'power_ports?': type('string'),
      'power_outlets?': type('string'),
      'interfaces?': type('string'),
      'pass_through_ports?': type('string'),
      'module_bays?': type('string'),
      'device_bays?': type('string'),
      'primary_ip4_id?': type('string'),
      'primary_ip6_id?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'asset_tag__n?': type('string'),
      'asset_tag__ic?': type('string'),
      'asset_tag__nic?': type('string'),
      'asset_tag__iew?': type('string'),
      'asset_tag__niew?': type('string'),
      'asset_tag__isw?': type('string'),
      'asset_tag__nisw?': type('string'),
      'asset_tag__ie?': type('string'),
      'asset_tag__nie?': type('string'),
      'asset_tag__empty?': type('string'),
      'face__n?': type('string'),
      'position__n?': type('string'),
      'position__lte?': type('string'),
      'position__lt?': type('string'),
      'position__gte?': type('string'),
      'position__gt?': type('string'),
      'airflow__n?': type('string'),
      'vc_position__n?': type('string'),
      'vc_position__lte?': type('string'),
      'vc_position__lt?': type('string'),
      'vc_position__gte?': type('string'),
      'vc_position__gt?': type('string'),
      'vc_priority__n?': type('string'),
      'vc_priority__lte?': type('string'),
      'vc_priority__lt?': type('string'),
      'vc_priority__gte?': type('string'),
      'vc_priority__gt?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'contact__n?': type('string'),
      'contact_role__n?': type('string'),
      'contact_group__n?': type('string'),
      'manufacturer_id__n?': type('string'),
      'manufacturer__n?': type('string'),
      'device_type__n?': type('string'),
      'device_type_id__n?': type('string'),
      'role_id__n?': type('string'),
      'role__n?': type('string'),
      'parent_device_id__n?': type('string'),
      'platform_id__n?': type('string'),
      'platform__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'location_id__n?': type('string'),
      'rack_id__n?': type('string'),
      'cluster_id__n?': type('string'),
      'model__n?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'status__n?': type('string'),
      'mac_address__n?': type('string'),
      'mac_address__ic?': type('string'),
      'mac_address__nic?': type('string'),
      'mac_address__iew?': type('string'),
      'mac_address__niew?': type('string'),
      'mac_address__isw?': type('string'),
      'mac_address__nisw?': type('string'),
      'mac_address__ie?': type('string'),
      'mac_address__nie?': type('string'),
      'serial__n?': type('string'),
      'serial__ic?': type('string'),
      'serial__nic?': type('string'),
      'serial__iew?': type('string'),
      'serial__niew?': type('string'),
      'serial__isw?': type('string'),
      'serial__nisw?': type('string'),
      'serial__ie?': type('string'),
      'serial__nie?': type('string'),
      'serial__empty?': type('string'),
      'virtual_chassis_id__n?': type('string'),
      'primary_ip4_id__n?': type('string'),
      'primary_ip6_id__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(DeviceWithConfigContextSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DeviceWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimDevicesId = os
  .route({ method: 'PUT', path: '/dcim/devices/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'airflow?': type(
        "'front-to-rear' | 'rear-to-front' | 'left-to-right' | 'right-to-left' | 'side-to-rear' | 'passive' | 'mixed'",
      ),
      'asset_tag?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('A unique tag used to identify this device'),
      'cluster?': type('number.integer | null'),
      'comments?': type('string'),
      'config_context?': type({}),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device_role: type('number.integer'),
      device_type: type('number.integer'),
      'display?': type('string'),
      'face?': type("'front' | 'rear'"),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'local_context_data?': type(type({})).or('null'),
      'location?': type('number.integer | null'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      ).or('null'),
      'parent_device?': NestedDeviceSchema,
      'platform?': type('number.integer | null'),
      'position?': type('number >= 0.5 | null'),
      'primary_ip?': type('string'),
      'primary_ip4?': type('number.integer | null'),
      'primary_ip6?': type('number.integer | null'),
      'rack?': type('number.integer | null'),
      'serial?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      site: type('number.integer'),
      'status?': type(
        "'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'inventory' | 'decommissioning'",
      ),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
      'vc_position?': type('number.integer >= 0 & number.integer <= 255 | null'),
      'vc_priority?': type('number.integer >= 0 & number.integer <= 255 | null'),
      'virtual_chassis?': type('number.integer | null'),
    }),
  )
  .output(DeviceWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimDevicesId = os
  .route({ method: 'DELETE', path: '/dcim/devices/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimDevicesId = os
  .route({ method: 'PATCH', path: '/dcim/devices/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'airflow?': type(
        "'front-to-rear' | 'rear-to-front' | 'left-to-right' | 'right-to-left' | 'side-to-rear' | 'passive' | 'mixed'",
      ),
      'asset_tag?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('A unique tag used to identify this device'),
      'cluster?': type('number.integer | null'),
      'comments?': type('string'),
      'config_context?': type({}),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device_role: type('number.integer'),
      device_type: type('number.integer'),
      'display?': type('string'),
      'face?': type("'front' | 'rear'"),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'local_context_data?': type(type({})).or('null'),
      'location?': type('number.integer | null'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      ).or('null'),
      'parent_device?': NestedDeviceSchema,
      'platform?': type('number.integer | null'),
      'position?': type('number >= 0.5 | null'),
      'primary_ip?': type('string'),
      'primary_ip4?': type('number.integer | null'),
      'primary_ip6?': type('number.integer | null'),
      'rack?': type('number.integer | null'),
      'serial?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      site: type('number.integer'),
      'status?': type(
        "'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'inventory' | 'decommissioning'",
      ),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
      'vc_position?': type('number.integer >= 0 & number.integer <= 255 | null'),
      'vc_priority?': type('number.integer >= 0 & number.integer <= 255 | null'),
      'virtual_chassis?': type('number.integer | null'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      method: type('string'),
    }),
  )
  .output(DeviceNAPALMSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimFrontPortTemplates = os
  .route({ method: 'GET', path: '/dcim/front-port-templates/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'type?': type('string'),
      'color?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'devicetype_id?': type('string'),
      'moduletype_id?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'type__n?': type('string'),
      'color__n?': type('string'),
      'color__ic?': type('string'),
      'color__nic?': type('string'),
      'color__iew?': type('string'),
      'color__niew?': type('string'),
      'color__isw?': type('string'),
      'color__nisw?': type('string'),
      'color__ie?': type('string'),
      'color__nie?': type('string'),
      'color__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'devicetype_id__n?': type('string'),
      'moduletype_id__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(FrontPortTemplateSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(FrontPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimFrontPortTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/front-port-templates/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'color?': type('string')
        .and(/^[0-9a-f]{6}$/)
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_type?': type('number.integer | null'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'module_type?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        ),
      rear_port: type('number.integer'),
      'rear_port_position?': type('number.integer >= 1 & number.integer <= 1024'),
      type: type.enumerated(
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
      ),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimFrontPortTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/front-port-templates/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'color?': type('string')
        .and(/^[0-9a-f]{6}$/)
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_type?': type('number.integer | null'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'module_type?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        ),
      rear_port: type('number.integer'),
      'rear_port_position?': type('number.integer >= 1 & number.integer <= 1024'),
      type: type.enumerated(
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
      ),
      'url?': type('string.url'),
    }),
  )
  .output(FrontPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimFrontPorts = os
  .route({ method: 'GET', path: '/dcim/front-ports/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'label?': type('string'),
      'type?': type('string'),
      'color?': type('string'),
      'description?': type('string'),
      'cable_end?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'location_id?': type('string'),
      'location?': type('string'),
      'rack_id?': type('string'),
      'rack?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'virtual_chassis_id?': type('string'),
      'virtual_chassis?': type('string'),
      'module_id?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'tag?': type('string'),
      'cabled?': type('string'),
      'occupied?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'label__n?': type('string'),
      'label__ic?': type('string'),
      'label__nic?': type('string'),
      'label__iew?': type('string'),
      'label__niew?': type('string'),
      'label__isw?': type('string'),
      'label__nisw?': type('string'),
      'label__ie?': type('string'),
      'label__nie?': type('string'),
      'label__empty?': type('string'),
      'type__n?': type('string'),
      'color__n?': type('string'),
      'color__ic?': type('string'),
      'color__nic?': type('string'),
      'color__iew?': type('string'),
      'color__niew?': type('string'),
      'color__isw?': type('string'),
      'color__nisw?': type('string'),
      'color__ie?': type('string'),
      'color__nie?': type('string'),
      'color__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'cable_end__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'location_id__n?': type('string'),
      'location__n?': type('string'),
      'rack_id__n?': type('string'),
      'rack__n?': type('string'),
      'device_id__n?': type('string'),
      'device__n?': type('string'),
      'virtual_chassis_id__n?': type('string'),
      'virtual_chassis__n?': type('string'),
      'module_id__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(FrontPortSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(FrontPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimFrontPortsId = os
  .route({ method: 'PUT', path: '/dcim/front-ports/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_occupied?': type('boolean'),
      'cable?': NestedCableSchema,
      'cable_end?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'color?': type('string')
        .and(/^[0-9a-f]{6}$/)
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'link_peers?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the link termination model.\n'),
      'link_peers_type?': type('string'),
      'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
      'module?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      rear_port: type('number.integer'),
      'rear_port_position?': type('number.integer >= 1 & number.integer <= 1024'),
      'tags?': type(NestedTagSchema).array(),
      type: type.enumerated(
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
      ),
      'url?': type('string.url'),
    }),
  )
  .output(FrontPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimFrontPortsId = os
  .route({ method: 'DELETE', path: '/dcim/front-ports/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimFrontPortsId = os
  .route({ method: 'PATCH', path: '/dcim/front-ports/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_occupied?': type('boolean'),
      'cable?': NestedCableSchema,
      'cable_end?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'color?': type('string')
        .and(/^[0-9a-f]{6}$/)
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'link_peers?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the link termination model.\n'),
      'link_peers_type?': type('string'),
      'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
      'module?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      rear_port: type('number.integer'),
      'rear_port_position?': type('number.integer >= 1 & number.integer <= 1024'),
      'tags?': type(NestedTagSchema).array(),
      type: type.enumerated(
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
      ),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(FrontPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInterfaceTemplates = os
  .route({ method: 'GET', path: '/dcim/interface-templates/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'type?': type('string'),
      'mgmt_only?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'devicetype_id?': type('string'),
      'moduletype_id?': type('string'),
      'poe_mode?': type('string'),
      'poe_type?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'type__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'devicetype_id__n?': type('string'),
      'moduletype_id__n?': type('string'),
      'poe_mode__n?': type('string'),
      'poe_type__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(InterfaceTemplateSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(InterfaceTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInterfaceTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/interface-templates/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_type?': type('number.integer | null'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'mgmt_only?': type('boolean'),
      'module_type?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        ),
      'poe_mode?': type("'pd' | 'pse'"),
      'poe_type?': type(
        "'type1-ieee802.3af' | 'type2-ieee802.3at' | 'type2-ieee802.3az' | 'type3-ieee802.3bt' | 'type4-ieee802.3bt' | 'passive-24v-2pair' | 'passive-24v-4pair' | 'passive-48v-2pair' | 'passive-48v-4pair'",
      ),
      type: type.enumerated(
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
      ),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimInterfaceTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/interface-templates/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_type?': type('number.integer | null'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'mgmt_only?': type('boolean'),
      'module_type?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        ),
      'poe_mode?': type("'pd' | 'pse'"),
      'poe_type?': type(
        "'type1-ieee802.3af' | 'type2-ieee802.3at' | 'type2-ieee802.3az' | 'type3-ieee802.3bt' | 'type4-ieee802.3bt' | 'passive-24v-2pair' | 'passive-24v-4pair' | 'passive-48v-2pair' | 'passive-48v-4pair'",
      ),
      type: type.enumerated(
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
      ),
      'url?': type('string.url'),
    }),
  )
  .output(InterfaceTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInterfaces = os
  .route({ method: 'GET', path: '/dcim/interfaces/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'label?': type('string'),
      'type?': type('string'),
      'enabled?': type('string'),
      'mtu?': type('string'),
      'mgmt_only?': type('string'),
      'poe_mode?': type('string'),
      'poe_type?': type('string'),
      'mode?': type('string'),
      'rf_role?': type('string'),
      'rf_channel?': type('string'),
      'rf_channel_frequency?': type('string'),
      'rf_channel_width?': type('string'),
      'tx_power?': type('string'),
      'description?': type('string'),
      'cable_end?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'location_id?': type('string'),
      'location?': type('string'),
      'rack_id?': type('string'),
      'rack?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'virtual_chassis_id?': type('string'),
      'virtual_chassis?': type('string'),
      'module_id?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'tag?': type('string'),
      'cabled?': type('string'),
      'occupied?': type('string'),
      'connected?': type('string'),
      'kind?': type('string'),
      'parent_id?': type('string'),
      'bridge_id?': type('string'),
      'lag_id?': type('string'),
      'speed?': type('string'),
      'duplex?': type('string'),
      'mac_address?': type('string'),
      'wwn?': type('string'),
      'vlan_id?': type('string'),
      'vlan?': type('string'),
      'vrf_id?': type('string'),
      'vrf?': type('string'),
      'vdc_id?': type('string'),
      'vdc_identifier?': type('string'),
      'vdc?': type('string'),
      'l2vpn_id?': type('string'),
      'l2vpn?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'label__n?': type('string'),
      'label__ic?': type('string'),
      'label__nic?': type('string'),
      'label__iew?': type('string'),
      'label__niew?': type('string'),
      'label__isw?': type('string'),
      'label__nisw?': type('string'),
      'label__ie?': type('string'),
      'label__nie?': type('string'),
      'label__empty?': type('string'),
      'type__n?': type('string'),
      'mtu__n?': type('string'),
      'mtu__lte?': type('string'),
      'mtu__lt?': type('string'),
      'mtu__gte?': type('string'),
      'mtu__gt?': type('string'),
      'poe_mode__n?': type('string'),
      'poe_type__n?': type('string'),
      'mode__n?': type('string'),
      'rf_role__n?': type('string'),
      'rf_channel__n?': type('string'),
      'rf_channel_frequency__n?': type('string'),
      'rf_channel_frequency__lte?': type('string'),
      'rf_channel_frequency__lt?': type('string'),
      'rf_channel_frequency__gte?': type('string'),
      'rf_channel_frequency__gt?': type('string'),
      'rf_channel_width__n?': type('string'),
      'rf_channel_width__lte?': type('string'),
      'rf_channel_width__lt?': type('string'),
      'rf_channel_width__gte?': type('string'),
      'rf_channel_width__gt?': type('string'),
      'tx_power__n?': type('string'),
      'tx_power__lte?': type('string'),
      'tx_power__lt?': type('string'),
      'tx_power__gte?': type('string'),
      'tx_power__gt?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'cable_end__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'location_id__n?': type('string'),
      'location__n?': type('string'),
      'rack_id__n?': type('string'),
      'rack__n?': type('string'),
      'virtual_chassis_id__n?': type('string'),
      'virtual_chassis__n?': type('string'),
      'module_id__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'parent_id__n?': type('string'),
      'bridge_id__n?': type('string'),
      'lag_id__n?': type('string'),
      'speed__n?': type('string'),
      'speed__lte?': type('string'),
      'speed__lt?': type('string'),
      'speed__gte?': type('string'),
      'speed__gt?': type('string'),
      'duplex__n?': type('string'),
      'mac_address__n?': type('string'),
      'mac_address__ic?': type('string'),
      'mac_address__nic?': type('string'),
      'mac_address__iew?': type('string'),
      'mac_address__niew?': type('string'),
      'mac_address__isw?': type('string'),
      'mac_address__nisw?': type('string'),
      'mac_address__ie?': type('string'),
      'mac_address__nie?': type('string'),
      'wwn__n?': type('string'),
      'wwn__ic?': type('string'),
      'wwn__nic?': type('string'),
      'wwn__iew?': type('string'),
      'wwn__niew?': type('string'),
      'wwn__isw?': type('string'),
      'wwn__nisw?': type('string'),
      'wwn__ie?': type('string'),
      'wwn__nie?': type('string'),
      'vrf_id__n?': type('string'),
      'vrf__n?': type('string'),
      'vdc_id__n?': type('string'),
      'vdc_identifier__n?': type('string'),
      'vdc__n?': type('string'),
      'l2vpn_id__n?': type('string'),
      'l2vpn__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(InterfaceSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(InterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInterfacesId = os
  .route({ method: 'PUT', path: '/dcim/interfaces/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_occupied?': type('boolean'),
      'bridge?': type('number.integer | null'),
      'cable?': NestedCableSchema,
      'cable_end?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'connected_endpoints?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
      'connected_endpoints_reachable?': type('boolean'),
      'connected_endpoints_type?': type('string'),
      'count_fhrp_groups?': type('number.integer'),
      'count_ipaddresses?': type('number.integer'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'display?': type('string'),
      'duplex?': type("'half' | 'full' | 'auto' | null"),
      'enabled?': type('boolean'),
      'l2vpn_termination?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'lag?': type('number.integer | null'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'link_peers?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the link termination model.\n'),
      'link_peers_type?': type('string'),
      'mac_address?': type('string | null'),
      'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
      'mgmt_only?': type('boolean').describe(
        'This interface is used only for out-of-band management',
      ),
      'mode?': type("'access' | 'tagged' | 'tagged-all'"),
      'module?': type('number.integer | null'),
      'mtu?': type('number.integer >= 1 & number.integer <= 65536 | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'parent?': type('number.integer | null'),
      'poe_mode?': type("'pd' | 'pse'"),
      'poe_type?': type(
        "'type1-ieee802.3af' | 'type2-ieee802.3at' | 'type2-ieee802.3az' | 'type3-ieee802.3bt' | 'type4-ieee802.3bt' | 'passive-24v-2pair' | 'passive-24v-4pair' | 'passive-48v-2pair' | 'passive-48v-4pair'",
      ),
      'rf_channel?': type.enumerated(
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
      ),
      'rf_channel_frequency?': type('number | null'),
      'rf_channel_width?': type('number | null'),
      'rf_role?': type("'ap' | 'station'"),
      'speed?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
      'tagged_vlans?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'tags?': type(NestedTagSchema).array(),
      'tx_power?': type('number.integer >= 0 & number.integer <= 127 | null'),
      type: type.enumerated(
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
      ),
      'untagged_vlan?': type('number.integer | null'),
      'url?': type('string.url'),
      vdcs: type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'vrf?': type('number.integer | null'),
      'wireless_lans?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'wireless_link?': type('number.integer | null'),
      'wwn?': type('string | null').describe('64-bit World Wide Name'),
    }),
  )
  .output(InterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimInterfacesId = os
  .route({ method: 'DELETE', path: '/dcim/interfaces/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimInterfacesId = os
  .route({ method: 'PATCH', path: '/dcim/interfaces/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_occupied?': type('boolean'),
      'bridge?': type('number.integer | null'),
      'cable?': NestedCableSchema,
      'cable_end?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'connected_endpoints?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
      'connected_endpoints_reachable?': type('boolean'),
      'connected_endpoints_type?': type('string'),
      'count_fhrp_groups?': type('number.integer'),
      'count_ipaddresses?': type('number.integer'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'display?': type('string'),
      'duplex?': type("'half' | 'full' | 'auto' | null"),
      'enabled?': type('boolean'),
      'l2vpn_termination?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'lag?': type('number.integer | null'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'link_peers?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the link termination model.\n'),
      'link_peers_type?': type('string'),
      'mac_address?': type('string | null'),
      'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
      'mgmt_only?': type('boolean').describe(
        'This interface is used only for out-of-band management',
      ),
      'mode?': type("'access' | 'tagged' | 'tagged-all'"),
      'module?': type('number.integer | null'),
      'mtu?': type('number.integer >= 1 & number.integer <= 65536 | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'parent?': type('number.integer | null'),
      'poe_mode?': type("'pd' | 'pse'"),
      'poe_type?': type(
        "'type1-ieee802.3af' | 'type2-ieee802.3at' | 'type2-ieee802.3az' | 'type3-ieee802.3bt' | 'type4-ieee802.3bt' | 'passive-24v-2pair' | 'passive-24v-4pair' | 'passive-48v-2pair' | 'passive-48v-4pair'",
      ),
      'rf_channel?': type.enumerated(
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
      ),
      'rf_channel_frequency?': type('number | null'),
      'rf_channel_width?': type('number | null'),
      'rf_role?': type("'ap' | 'station'"),
      'speed?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
      'tagged_vlans?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'tags?': type(NestedTagSchema).array(),
      'tx_power?': type('number.integer >= 0 & number.integer <= 127 | null'),
      type: type.enumerated(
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
      ),
      'untagged_vlan?': type('number.integer | null'),
      'url?': type('string.url'),
      vdcs: type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'vrf?': type('number.integer | null'),
      'wireless_lans?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'wireless_link?': type('number.integer | null'),
      'wwn?': type('string | null').describe('64-bit World Wide Name'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(InterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInventoryItemRoles = os
  .route({ method: 'GET', path: '/dcim/inventory-item-roles/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'color?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'slug__empty?': type('string'),
      'color__n?': type('string'),
      'color__ic?': type('string'),
      'color__nic?': type('string'),
      'color__iew?': type('string'),
      'color__niew?': type('string'),
      'color__isw?': type('string'),
      'color__nisw?': type('string'),
      'color__ie?': type('string'),
      'color__nie?': type('string'),
      'color__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(InventoryItemRoleSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(InventoryItemRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInventoryItemRolesId = os
  .route({ method: 'PUT', path: '/dcim/inventory-item-roles/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'color?': type('string')
        .and(/^[0-9a-f]{6}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'inventoryitem_count?': type('number.integer'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimInventoryItemRolesId = os
  .route({ method: 'PATCH', path: '/dcim/inventory-item-roles/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'color?': type('string')
        .and(/^[0-9a-f]{6}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'inventoryitem_count?': type('number.integer'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(InventoryItemRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInventoryItemTemplates = os
  .route({ method: 'GET', path: '/dcim/inventory-item-templates/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'label?': type('string'),
      'part_id?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'devicetype_id?': type('string'),
      'parent_id?': type('string'),
      'manufacturer_id?': type('string'),
      'manufacturer?': type('string'),
      'role_id?': type('string'),
      'role?': type('string'),
      'component_type?': type('string'),
      'component_id?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'label__n?': type('string'),
      'label__ic?': type('string'),
      'label__nic?': type('string'),
      'label__iew?': type('string'),
      'label__niew?': type('string'),
      'label__isw?': type('string'),
      'label__nisw?': type('string'),
      'label__ie?': type('string'),
      'label__nie?': type('string'),
      'label__empty?': type('string'),
      'part_id__n?': type('string'),
      'part_id__ic?': type('string'),
      'part_id__nic?': type('string'),
      'part_id__iew?': type('string'),
      'part_id__niew?': type('string'),
      'part_id__isw?': type('string'),
      'part_id__nisw?': type('string'),
      'part_id__ie?': type('string'),
      'part_id__nie?': type('string'),
      'part_id__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'devicetype_id__n?': type('string'),
      'parent_id__n?': type('string'),
      'manufacturer_id__n?': type('string'),
      'manufacturer__n?': type('string'),
      'role_id__n?': type('string'),
      'role__n?': type('string'),
      'component_type__n?': type('string'),
      'component_id__n?': type('string'),
      'component_id__lte?': type('string'),
      'component_id__lt?': type('string'),
      'component_id__gte?': type('string'),
      'component_id__gt?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(InventoryItemTemplateSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(InventoryItemTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInventoryItemTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/inventory-item-templates/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_depth?': type('number.integer'),
      'component?': type({}),
      'component_id?': type('number.integer >= 0 & number.integer <= 9223372036854776000 | null'),
      'component_type?': type('string | null'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device_type: type('number.integer'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'manufacturer?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        ),
      'parent?': type('number.integer | null'),
      'part_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Manufacturer-assigned part identifier'),
      'role?': type('number.integer | null'),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimInventoryItemTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/inventory-item-templates/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_depth?': type('number.integer'),
      'component?': type({}),
      'component_id?': type('number.integer >= 0 & number.integer <= 9223372036854776000 | null'),
      'component_type?': type('string | null'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device_type: type('number.integer'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'manufacturer?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        ),
      'parent?': type('number.integer | null'),
      'part_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Manufacturer-assigned part identifier'),
      'role?': type('number.integer | null'),
      'url?': type('string.url'),
    }),
  )
  .output(InventoryItemTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInventoryItems = os
  .route({ method: 'GET', path: '/dcim/inventory-items/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'label?': type('string'),
      'part_id?': type('string'),
      'asset_tag?': type('string'),
      'discovered?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'location_id?': type('string'),
      'location?': type('string'),
      'rack_id?': type('string'),
      'rack?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'virtual_chassis_id?': type('string'),
      'virtual_chassis?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'tag?': type('string'),
      'parent_id?': type('string'),
      'manufacturer_id?': type('string'),
      'manufacturer?': type('string'),
      'role_id?': type('string'),
      'role?': type('string'),
      'component_type?': type('string'),
      'component_id?': type('string'),
      'serial?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'label__n?': type('string'),
      'label__ic?': type('string'),
      'label__nic?': type('string'),
      'label__iew?': type('string'),
      'label__niew?': type('string'),
      'label__isw?': type('string'),
      'label__nisw?': type('string'),
      'label__ie?': type('string'),
      'label__nie?': type('string'),
      'label__empty?': type('string'),
      'part_id__n?': type('string'),
      'part_id__ic?': type('string'),
      'part_id__nic?': type('string'),
      'part_id__iew?': type('string'),
      'part_id__niew?': type('string'),
      'part_id__isw?': type('string'),
      'part_id__nisw?': type('string'),
      'part_id__ie?': type('string'),
      'part_id__nie?': type('string'),
      'part_id__empty?': type('string'),
      'asset_tag__n?': type('string'),
      'asset_tag__ic?': type('string'),
      'asset_tag__nic?': type('string'),
      'asset_tag__iew?': type('string'),
      'asset_tag__niew?': type('string'),
      'asset_tag__isw?': type('string'),
      'asset_tag__nisw?': type('string'),
      'asset_tag__ie?': type('string'),
      'asset_tag__nie?': type('string'),
      'asset_tag__empty?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'location_id__n?': type('string'),
      'location__n?': type('string'),
      'rack_id__n?': type('string'),
      'rack__n?': type('string'),
      'device_id__n?': type('string'),
      'device__n?': type('string'),
      'virtual_chassis_id__n?': type('string'),
      'virtual_chassis__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'parent_id__n?': type('string'),
      'manufacturer_id__n?': type('string'),
      'manufacturer__n?': type('string'),
      'role_id__n?': type('string'),
      'role__n?': type('string'),
      'component_type__n?': type('string'),
      'component_id__n?': type('string'),
      'component_id__lte?': type('string'),
      'component_id__lt?': type('string'),
      'component_id__gte?': type('string'),
      'component_id__gt?': type('string'),
      'serial__n?': type('string'),
      'serial__ic?': type('string'),
      'serial__nic?': type('string'),
      'serial__iew?': type('string'),
      'serial__niew?': type('string'),
      'serial__isw?': type('string'),
      'serial__nisw?': type('string'),
      'serial__ie?': type('string'),
      'serial__nie?': type('string'),
      'serial__empty?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(InventoryItemSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(InventoryItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInventoryItemsId = os
  .route({ method: 'PUT', path: '/dcim/inventory-items/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_depth?': type('number.integer'),
      'asset_tag?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('A unique tag used to identify this item'),
      'component?': type({}),
      'component_id?': type('number.integer >= 0 & number.integer <= 9223372036854776000 | null'),
      'component_type?': type('string | null'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'discovered?': type('boolean').describe('This item was automatically discovered'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'manufacturer?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'parent?': type('number.integer | null'),
      'part_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Manufacturer-assigned part identifier'),
      'role?': type('number.integer | null'),
      'serial?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimInventoryItemsId = os
  .route({ method: 'PATCH', path: '/dcim/inventory-items/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_depth?': type('number.integer'),
      'asset_tag?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('A unique tag used to identify this item'),
      'component?': type({}),
      'component_id?': type('number.integer >= 0 & number.integer <= 9223372036854776000 | null'),
      'component_type?': type('string | null'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'discovered?': type('boolean').describe('This item was automatically discovered'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'manufacturer?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'parent?': type('number.integer | null'),
      'part_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Manufacturer-assigned part identifier'),
      'role?': type('number.integer | null'),
      'serial?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(InventoryItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimLocations = os
  .route({ method: 'GET', path: '/dcim/locations/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'status?': type('string'),
      'description?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'contact?': type('string'),
      'contact_role?': type('string'),
      'contact_group?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'parent_id?': type('string'),
      'parent?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'slug__empty?': type('string'),
      'status__n?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'contact__n?': type('string'),
      'contact_role__n?': type('string'),
      'contact_group__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'parent_id__n?': type('string'),
      'parent__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(LocationSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimLocationsId = os
  .route({ method: 'PUT', path: '/dcim/locations/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_depth?': type('number.integer'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'parent?': type('number.integer | null'),
      'rack_count?': type('number.integer'),
      site: type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'status?': type("'planned' | 'staging' | 'active' | 'decommissioning' | 'retired'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimLocationsId = os
  .route({ method: 'DELETE', path: '/dcim/locations/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimLocationsId = os
  .route({ method: 'PATCH', path: '/dcim/locations/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_depth?': type('number.integer'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'parent?': type('number.integer | null'),
      'rack_count?': type('number.integer'),
      site: type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'status?': type("'planned' | 'staging' | 'active' | 'decommissioning' | 'retired'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimManufacturers = os
  .route({ method: 'GET', path: '/dcim/manufacturers/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'contact?': type('string'),
      'contact_role?': type('string'),
      'contact_group?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'slug__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'contact__n?': type('string'),
      'contact_role__n?': type('string'),
      'contact_group__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ManufacturerSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ManufacturerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimManufacturersId = os
  .route({ method: 'PUT', path: '/dcim/manufacturers/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'devicetype_count?': type('number.integer'),
      'display?': type('string'),
      'inventoryitem_count?': type('number.integer'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'platform_count?': type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimManufacturersId = os
  .route({ method: 'PATCH', path: '/dcim/manufacturers/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'devicetype_count?': type('number.integer'),
      'display?': type('string'),
      'inventoryitem_count?': type('number.integer'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'platform_count?': type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(ManufacturerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimModuleBayTemplates = os
  .route({ method: 'GET', path: '/dcim/module-bay-templates/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'devicetype_id?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'devicetype_id__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ModuleBayTemplateSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ModuleBayTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimModuleBayTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/module-bay-templates/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device_type: type('number.integer'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        ),
      'position?': type('string')
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('Identifier to reference when renaming installed components'),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimModuleBayTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/module-bay-templates/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device_type: type('number.integer'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        ),
      'position?': type('string')
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('Identifier to reference when renaming installed components'),
      'url?': type('string.url'),
    }),
  )
  .output(ModuleBayTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimModuleBays = os
  .route({ method: 'GET', path: '/dcim/module-bays/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'label?': type('string'),
      'description?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'location_id?': type('string'),
      'location?': type('string'),
      'rack_id?': type('string'),
      'rack?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'virtual_chassis_id?': type('string'),
      'virtual_chassis?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'tag?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'label__n?': type('string'),
      'label__ic?': type('string'),
      'label__nic?': type('string'),
      'label__iew?': type('string'),
      'label__niew?': type('string'),
      'label__isw?': type('string'),
      'label__nisw?': type('string'),
      'label__ie?': type('string'),
      'label__nie?': type('string'),
      'label__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'location_id__n?': type('string'),
      'location__n?': type('string'),
      'rack_id__n?': type('string'),
      'rack__n?': type('string'),
      'device_id__n?': type('string'),
      'device__n?': type('string'),
      'virtual_chassis_id__n?': type('string'),
      'virtual_chassis__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ModuleBaySchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ModuleBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimModuleBaysId = os
  .route({ method: 'PUT', path: '/dcim/module-bays/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'display?': type('string'),
      installed_module: type('number.integer'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'position?': type('string')
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('Identifier to reference when renaming installed components'),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(ModuleBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimModuleBaysId = os
  .route({ method: 'DELETE', path: '/dcim/module-bays/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimModuleBaysId = os
  .route({ method: 'PATCH', path: '/dcim/module-bays/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'display?': type('string'),
      installed_module: type('number.integer'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'position?': type('string')
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('Identifier to reference when renaming installed components'),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(ModuleBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimModuleTypes = os
  .route({ method: 'GET', path: '/dcim/module-types/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'model?': type('string'),
      'part_number?': type('string'),
      'weight?': type('string'),
      'weight_unit?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'manufacturer_id?': type('string'),
      'manufacturer?': type('string'),
      'console_ports?': type('string'),
      'console_server_ports?': type('string'),
      'power_ports?': type('string'),
      'power_outlets?': type('string'),
      'interfaces?': type('string'),
      'pass_through_ports?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'model__n?': type('string'),
      'model__ic?': type('string'),
      'model__nic?': type('string'),
      'model__iew?': type('string'),
      'model__niew?': type('string'),
      'model__isw?': type('string'),
      'model__nisw?': type('string'),
      'model__ie?': type('string'),
      'model__nie?': type('string'),
      'model__empty?': type('string'),
      'part_number__n?': type('string'),
      'part_number__ic?': type('string'),
      'part_number__nic?': type('string'),
      'part_number__iew?': type('string'),
      'part_number__niew?': type('string'),
      'part_number__isw?': type('string'),
      'part_number__nisw?': type('string'),
      'part_number__ie?': type('string'),
      'part_number__nie?': type('string'),
      'part_number__empty?': type('string'),
      'weight__n?': type('string'),
      'weight__lte?': type('string'),
      'weight__lt?': type('string'),
      'weight__gte?': type('string'),
      'weight__gt?': type('string'),
      'weight_unit__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'manufacturer_id__n?': type('string'),
      'manufacturer__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ModuleTypeSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ModuleTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimModuleTypesId = os
  .route({ method: 'PUT', path: '/dcim/module-types/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      manufacturer: type('number.integer'),
      model: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'part_number?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Discrete part number (optional)'),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
      'weight?': type('number | null'),
      'weight_unit?': type("'kg' | 'g' | 'lb' | 'oz'"),
    }),
  )
  .output(ModuleTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimModuleTypesId = os
  .route({ method: 'DELETE', path: '/dcim/module-types/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimModuleTypesId = os
  .route({ method: 'PATCH', path: '/dcim/module-types/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      manufacturer: type('number.integer'),
      model: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'part_number?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Discrete part number (optional)'),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
      'weight?': type('number | null'),
      'weight_unit?': type("'kg' | 'g' | 'lb' | 'oz'"),
    }),
  )
  .output(ModuleTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimModules = os
  .route({ method: 'GET', path: '/dcim/modules/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'status?': type('string'),
      'asset_tag?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'manufacturer_id?': type('string'),
      'manufacturer?': type('string'),
      'module_type_id?': type('string'),
      'module_type?': type('string'),
      'module_bay_id?': type('string'),
      'device_id?': type('string'),
      'serial?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'status__n?': type('string'),
      'asset_tag__n?': type('string'),
      'asset_tag__ic?': type('string'),
      'asset_tag__nic?': type('string'),
      'asset_tag__iew?': type('string'),
      'asset_tag__niew?': type('string'),
      'asset_tag__isw?': type('string'),
      'asset_tag__nisw?': type('string'),
      'asset_tag__ie?': type('string'),
      'asset_tag__nie?': type('string'),
      'asset_tag__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'manufacturer_id__n?': type('string'),
      'manufacturer__n?': type('string'),
      'module_type_id__n?': type('string'),
      'module_type__n?': type('string'),
      'module_bay_id__n?': type('string'),
      'device_id__n?': type('string'),
      'serial__n?': type('string'),
      'serial__ic?': type('string'),
      'serial__nic?': type('string'),
      'serial__iew?': type('string'),
      'serial__niew?': type('string'),
      'serial__isw?': type('string'),
      'serial__nisw?': type('string'),
      'serial__ie?': type('string'),
      'serial__nie?': type('string'),
      'serial__empty?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ModuleSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ModuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimModulesId = os
  .route({ method: 'PUT', path: '/dcim/modules/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'asset_tag?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('A unique tag used to identify this device'),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      module_bay: type('number.integer'),
      module_type: type('number.integer'),
      'serial?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'status?': type("'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'decommissioning'"),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(ModuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimModulesId = os
  .route({ method: 'DELETE', path: '/dcim/modules/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimModulesId = os
  .route({ method: 'PATCH', path: '/dcim/modules/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'asset_tag?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('A unique tag used to identify this device'),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      module_bay: type('number.integer'),
      module_type: type('number.integer'),
      'serial?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'status?': type("'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'decommissioning'"),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(ModuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPlatforms = os
  .route({ method: 'GET', path: '/dcim/platforms/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'napalm_driver?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'manufacturer_id?': type('string'),
      'manufacturer?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'slug__empty?': type('string'),
      'napalm_driver__n?': type('string'),
      'napalm_driver__ic?': type('string'),
      'napalm_driver__nic?': type('string'),
      'napalm_driver__iew?': type('string'),
      'napalm_driver__niew?': type('string'),
      'napalm_driver__isw?': type('string'),
      'napalm_driver__nisw?': type('string'),
      'napalm_driver__ie?': type('string'),
      'napalm_driver__nie?': type('string'),
      'napalm_driver__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'manufacturer_id__n?': type('string'),
      'manufacturer__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PlatformSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PlatformSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPlatformsId = os
  .route({ method: 'PUT', path: '/dcim/platforms/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'manufacturer?': type('number.integer | null').describe(
        'Optionally limit this platform to devices of a certain manufacturer',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'napalm_args?': type(type({}))
        .or('null')
        .describe('Additional arguments to pass when initiating the NAPALM driver (JSON format)'),
      'napalm_driver?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The name of the NAPALM driver to use when interacting with devices'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
      'virtualmachine_count?': type('number.integer'),
    }),
  )
  .output(PlatformSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPlatformsId = os
  .route({ method: 'DELETE', path: '/dcim/platforms/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPlatformsId = os
  .route({ method: 'PATCH', path: '/dcim/platforms/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'manufacturer?': type('number.integer | null').describe(
        'Optionally limit this platform to devices of a certain manufacturer',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'napalm_args?': type(type({}))
        .or('null')
        .describe('Additional arguments to pass when initiating the NAPALM driver (JSON format)'),
      'napalm_driver?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The name of the NAPALM driver to use when interacting with devices'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
      'virtualmachine_count?': type('number.integer'),
    }),
  )
  .output(PlatformSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerFeeds = os
  .route({ method: 'GET', path: '/dcim/power-feeds/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'status?': type('string'),
      'type?': type('string'),
      'supply?': type('string'),
      'phase?': type('string'),
      'voltage?': type('string'),
      'amperage?': type('string'),
      'max_utilization?': type('string'),
      'cable_end?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'cabled?': type('string'),
      'occupied?': type('string'),
      'connected?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'power_panel_id?': type('string'),
      'rack_id?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'status__n?': type('string'),
      'type__n?': type('string'),
      'supply__n?': type('string'),
      'phase__n?': type('string'),
      'voltage__n?': type('string'),
      'voltage__lte?': type('string'),
      'voltage__lt?': type('string'),
      'voltage__gte?': type('string'),
      'voltage__gt?': type('string'),
      'amperage__n?': type('string'),
      'amperage__lte?': type('string'),
      'amperage__lt?': type('string'),
      'amperage__gte?': type('string'),
      'amperage__gt?': type('string'),
      'max_utilization__n?': type('string'),
      'max_utilization__lte?': type('string'),
      'max_utilization__lt?': type('string'),
      'max_utilization__gte?': type('string'),
      'max_utilization__gt?': type('string'),
      'cable_end__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'power_panel_id__n?': type('string'),
      'rack_id__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PowerFeedSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PowerFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerFeedsId = os
  .route({ method: 'PUT', path: '/dcim/power-feeds/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_occupied?': type('boolean'),
      'amperage?': type('number.integer >= 1 & number.integer <= 32767'),
      'cable?': NestedCableSchema,
      'cable_end?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'comments?': type('string'),
      'connected_endpoints?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
      'connected_endpoints_reachable?': type('boolean'),
      'connected_endpoints_type?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'link_peers?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the link termination model.\n'),
      'link_peers_type?': type('string'),
      'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
      'max_utilization?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum permissible draw (percentage)',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'phase?': type("'single-phase' | 'three-phase'"),
      power_panel: type('number.integer'),
      'rack?': type('number.integer | null'),
      'status?': type("'offline' | 'active' | 'planned' | 'failed'"),
      'supply?': type("'ac' | 'dc'"),
      'tags?': type(NestedTagSchema).array(),
      'type?': type("'primary' | 'redundant'"),
      'url?': type('string.url'),
      'voltage?': type('number.integer >= -32768 & number.integer <= 32767'),
    }),
  )
  .output(PowerFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPowerFeedsId = os
  .route({ method: 'DELETE', path: '/dcim/power-feeds/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerFeedsId = os
  .route({ method: 'PATCH', path: '/dcim/power-feeds/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_occupied?': type('boolean'),
      'amperage?': type('number.integer >= 1 & number.integer <= 32767'),
      'cable?': NestedCableSchema,
      'cable_end?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'comments?': type('string'),
      'connected_endpoints?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
      'connected_endpoints_reachable?': type('boolean'),
      'connected_endpoints_type?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'link_peers?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the link termination model.\n'),
      'link_peers_type?': type('string'),
      'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
      'max_utilization?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum permissible draw (percentage)',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'phase?': type("'single-phase' | 'three-phase'"),
      power_panel: type('number.integer'),
      'rack?': type('number.integer | null'),
      'status?': type("'offline' | 'active' | 'planned' | 'failed'"),
      'supply?': type("'ac' | 'dc'"),
      'tags?': type(NestedTagSchema).array(),
      'type?': type("'primary' | 'redundant'"),
      'url?': type('string.url'),
      'voltage?': type('number.integer >= -32768 & number.integer <= 32767'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PowerFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerOutletTemplates = os
  .route({ method: 'GET', path: '/dcim/power-outlet-templates/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'type?': type('string'),
      'feed_leg?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'devicetype_id?': type('string'),
      'moduletype_id?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'type__n?': type('string'),
      'feed_leg__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'devicetype_id__n?': type('string'),
      'moduletype_id__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PowerOutletTemplateSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PowerOutletTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerOutletTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/power-outlet-templates/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_type?': type('number.integer | null'),
      'display?': type('string'),
      'feed_leg?': type("'A' | 'B' | 'C'").describe('Phase (for three-phase feeds)'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'module_type?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        ),
      'power_port?': type('number.integer | null'),
      'type?': type.enumerated(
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
      ),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerOutletTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/power-outlet-templates/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_type?': type('number.integer | null'),
      'display?': type('string'),
      'feed_leg?': type("'A' | 'B' | 'C'").describe('Phase (for three-phase feeds)'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'module_type?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        ),
      'power_port?': type('number.integer | null'),
      'type?': type.enumerated(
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
      ),
      'url?': type('string.url'),
    }),
  )
  .output(PowerOutletTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerOutlets = os
  .route({ method: 'GET', path: '/dcim/power-outlets/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'label?': type('string'),
      'feed_leg?': type('string'),
      'description?': type('string'),
      'cable_end?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'location_id?': type('string'),
      'location?': type('string'),
      'rack_id?': type('string'),
      'rack?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'virtual_chassis_id?': type('string'),
      'virtual_chassis?': type('string'),
      'module_id?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'tag?': type('string'),
      'cabled?': type('string'),
      'occupied?': type('string'),
      'connected?': type('string'),
      'type?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'label__n?': type('string'),
      'label__ic?': type('string'),
      'label__nic?': type('string'),
      'label__iew?': type('string'),
      'label__niew?': type('string'),
      'label__isw?': type('string'),
      'label__nisw?': type('string'),
      'label__ie?': type('string'),
      'label__nie?': type('string'),
      'label__empty?': type('string'),
      'feed_leg__n?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'cable_end__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'location_id__n?': type('string'),
      'location__n?': type('string'),
      'rack_id__n?': type('string'),
      'rack__n?': type('string'),
      'device_id__n?': type('string'),
      'device__n?': type('string'),
      'virtual_chassis_id__n?': type('string'),
      'virtual_chassis__n?': type('string'),
      'module_id__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'type__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PowerOutletSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PowerOutletSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerOutletsId = os
  .route({ method: 'PUT', path: '/dcim/power-outlets/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_occupied?': type('boolean'),
      'cable?': NestedCableSchema,
      'cable_end?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'connected_endpoints?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
      'connected_endpoints_reachable?': type('boolean'),
      'connected_endpoints_type?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'display?': type('string'),
      'feed_leg?': type("'A' | 'B' | 'C'").describe('Phase (for three-phase feeds)'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'link_peers?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the link termination model.\n'),
      'link_peers_type?': type('string'),
      'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
      'module?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'power_port?': type('number.integer | null'),
      'tags?': type(NestedTagSchema).array(),
      'type?': type
        .enumerated(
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
        )
        .describe('Physical port type'),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerOutletsId = os
  .route({ method: 'PATCH', path: '/dcim/power-outlets/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_occupied?': type('boolean'),
      'cable?': NestedCableSchema,
      'cable_end?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'connected_endpoints?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
      'connected_endpoints_reachable?': type('boolean'),
      'connected_endpoints_type?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'display?': type('string'),
      'feed_leg?': type("'A' | 'B' | 'C'").describe('Phase (for three-phase feeds)'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'link_peers?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the link termination model.\n'),
      'link_peers_type?': type('string'),
      'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
      'module?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'power_port?': type('number.integer | null'),
      'tags?': type(NestedTagSchema).array(),
      'type?': type
        .enumerated(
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
        )
        .describe('Physical port type'),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PowerOutletSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerPanels = os
  .route({ method: 'GET', path: '/dcim/power-panels/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'contact?': type('string'),
      'contact_role?': type('string'),
      'contact_group?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'location_id?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'contact__n?': type('string'),
      'contact_role__n?': type('string'),
      'contact_group__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'location_id__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PowerPanelSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PowerPanelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerPanelsId = os
  .route({ method: 'PUT', path: '/dcim/power-panels/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'location?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'powerfeed_count?': type('number.integer'),
      site: type('number.integer'),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(PowerPanelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPowerPanelsId = os
  .route({ method: 'DELETE', path: '/dcim/power-panels/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerPanelsId = os
  .route({ method: 'PATCH', path: '/dcim/power-panels/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'location?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'powerfeed_count?': type('number.integer'),
      site: type('number.integer'),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(PowerPanelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerPortTemplates = os
  .route({ method: 'GET', path: '/dcim/power-port-templates/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'type?': type('string'),
      'maximum_draw?': type('string'),
      'allocated_draw?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'devicetype_id?': type('string'),
      'moduletype_id?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'type__n?': type('string'),
      'maximum_draw__n?': type('string'),
      'maximum_draw__lte?': type('string'),
      'maximum_draw__lt?': type('string'),
      'maximum_draw__gte?': type('string'),
      'maximum_draw__gt?': type('string'),
      'allocated_draw__n?': type('string'),
      'allocated_draw__lte?': type('string'),
      'allocated_draw__lt?': type('string'),
      'allocated_draw__gte?': type('string'),
      'allocated_draw__gt?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'devicetype_id__n?': type('string'),
      'moduletype_id__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PowerPortTemplateSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PowerPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerPortTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/power-port-templates/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'allocated_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
        'Allocated power draw (watts)',
      ),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_type?': type('number.integer | null'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
        'Maximum power draw (watts)',
      ),
      'module_type?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        ),
      'type?': type.enumerated(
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
      ),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerPortTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/power-port-templates/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'allocated_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
        'Allocated power draw (watts)',
      ),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_type?': type('number.integer | null'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
        'Maximum power draw (watts)',
      ),
      'module_type?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        ),
      'type?': type.enumerated(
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
      ),
      'url?': type('string.url'),
    }),
  )
  .output(PowerPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerPorts = os
  .route({ method: 'GET', path: '/dcim/power-ports/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'label?': type('string'),
      'maximum_draw?': type('string'),
      'allocated_draw?': type('string'),
      'description?': type('string'),
      'cable_end?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'location_id?': type('string'),
      'location?': type('string'),
      'rack_id?': type('string'),
      'rack?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'virtual_chassis_id?': type('string'),
      'virtual_chassis?': type('string'),
      'module_id?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'tag?': type('string'),
      'cabled?': type('string'),
      'occupied?': type('string'),
      'connected?': type('string'),
      'type?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'label__n?': type('string'),
      'label__ic?': type('string'),
      'label__nic?': type('string'),
      'label__iew?': type('string'),
      'label__niew?': type('string'),
      'label__isw?': type('string'),
      'label__nisw?': type('string'),
      'label__ie?': type('string'),
      'label__nie?': type('string'),
      'label__empty?': type('string'),
      'maximum_draw__n?': type('string'),
      'maximum_draw__lte?': type('string'),
      'maximum_draw__lt?': type('string'),
      'maximum_draw__gte?': type('string'),
      'maximum_draw__gt?': type('string'),
      'allocated_draw__n?': type('string'),
      'allocated_draw__lte?': type('string'),
      'allocated_draw__lt?': type('string'),
      'allocated_draw__gte?': type('string'),
      'allocated_draw__gt?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'cable_end__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'location_id__n?': type('string'),
      'location__n?': type('string'),
      'rack_id__n?': type('string'),
      'rack__n?': type('string'),
      'device_id__n?': type('string'),
      'device__n?': type('string'),
      'virtual_chassis_id__n?': type('string'),
      'virtual_chassis__n?': type('string'),
      'module_id__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'type__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PowerPortSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PowerPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerPortsId = os
  .route({ method: 'PUT', path: '/dcim/power-ports/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_occupied?': type('boolean'),
      'allocated_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
        'Allocated power draw (watts)',
      ),
      'cable?': NestedCableSchema,
      'cable_end?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'connected_endpoints?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
      'connected_endpoints_reachable?': type('boolean'),
      'connected_endpoints_type?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'link_peers?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the link termination model.\n'),
      'link_peers_type?': type('string'),
      'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
      'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
        'Maximum power draw (watts)',
      ),
      'module?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'tags?': type(NestedTagSchema).array(),
      'type?': type
        .enumerated(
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
        )
        .describe('Physical port type'),
      'url?': type('string.url'),
    }),
  )
  .output(PowerPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPowerPortsId = os
  .route({ method: 'DELETE', path: '/dcim/power-ports/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerPortsId = os
  .route({ method: 'PATCH', path: '/dcim/power-ports/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_occupied?': type('boolean'),
      'allocated_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
        'Allocated power draw (watts)',
      ),
      'cable?': NestedCableSchema,
      'cable_end?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'connected_endpoints?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
      'connected_endpoints_reachable?': type('boolean'),
      'connected_endpoints_type?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'link_peers?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the link termination model.\n'),
      'link_peers_type?': type('string'),
      'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
      'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
        'Maximum power draw (watts)',
      ),
      'module?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'tags?': type(NestedTagSchema).array(),
      'type?': type
        .enumerated(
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
        )
        .describe('Physical port type'),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PowerPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRackReservations = os
  .route({ method: 'GET', path: '/dcim/rack-reservations/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'created?': type('string'),
      'description?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'rack_id?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'location_id?': type('string'),
      'location?': type('string'),
      'user_id?': type('string'),
      'user?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'rack_id__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'location_id__n?': type('string'),
      'location__n?': type('string'),
      'user_id__n?': type('string'),
      'user__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(RackReservationSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(RackReservationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRackReservationsId = os
  .route({ method: 'PUT', path: '/dcim/rack-reservations/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      description: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      rack: type('number.integer'),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      units: type('number.integer >= 0 & number.integer <= 32767').array(),
      'url?': type('string.url'),
      user: type('number.integer'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRackReservationsId = os
  .route({ method: 'PATCH', path: '/dcim/rack-reservations/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      description: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      rack: type('number.integer'),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      units: type('number.integer >= 0 & number.integer <= 32767').array(),
      'url?': type('string.url'),
      user: type('number.integer'),
    }),
  )
  .output(RackReservationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRackRoles = os
  .route({ method: 'GET', path: '/dcim/rack-roles/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'color?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'slug__empty?': type('string'),
      'color__n?': type('string'),
      'color__ic?': type('string'),
      'color__nic?': type('string'),
      'color__iew?': type('string'),
      'color__niew?': type('string'),
      'color__isw?': type('string'),
      'color__nisw?': type('string'),
      'color__ie?': type('string'),
      'color__nie?': type('string'),
      'color__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(RackRoleSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(RackRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRackRolesId = os
  .route({ method: 'PUT', path: '/dcim/rack-roles/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'color?': type('string')
        .and(/^[0-9a-f]{6}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'rack_count?': type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(RackRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRackRolesId = os
  .route({ method: 'DELETE', path: '/dcim/rack-roles/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRackRolesId = os
  .route({ method: 'PATCH', path: '/dcim/rack-roles/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'color?': type('string')
        .and(/^[0-9a-f]{6}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'rack_count?': type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(RackRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRacks = os
  .route({ method: 'GET', path: '/dcim/racks/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'facility_id?': type('string'),
      'asset_tag?': type('string'),
      'u_height?': type('string'),
      'desc_units?': type('string'),
      'outer_width?': type('string'),
      'outer_depth?': type('string'),
      'outer_unit?': type('string'),
      'mounting_depth?': type('string'),
      'weight?': type('string'),
      'max_weight?': type('string'),
      'weight_unit?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'contact?': type('string'),
      'contact_role?': type('string'),
      'contact_group?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'location_id?': type('string'),
      'location?': type('string'),
      'status?': type('string'),
      'type?': type('string'),
      'width?': type('string'),
      'role_id?': type('string'),
      'role?': type('string'),
      'serial?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'facility_id__n?': type('string'),
      'facility_id__ic?': type('string'),
      'facility_id__nic?': type('string'),
      'facility_id__iew?': type('string'),
      'facility_id__niew?': type('string'),
      'facility_id__isw?': type('string'),
      'facility_id__nisw?': type('string'),
      'facility_id__ie?': type('string'),
      'facility_id__nie?': type('string'),
      'facility_id__empty?': type('string'),
      'asset_tag__n?': type('string'),
      'asset_tag__ic?': type('string'),
      'asset_tag__nic?': type('string'),
      'asset_tag__iew?': type('string'),
      'asset_tag__niew?': type('string'),
      'asset_tag__isw?': type('string'),
      'asset_tag__nisw?': type('string'),
      'asset_tag__ie?': type('string'),
      'asset_tag__nie?': type('string'),
      'asset_tag__empty?': type('string'),
      'u_height__n?': type('string'),
      'u_height__lte?': type('string'),
      'u_height__lt?': type('string'),
      'u_height__gte?': type('string'),
      'u_height__gt?': type('string'),
      'outer_width__n?': type('string'),
      'outer_width__lte?': type('string'),
      'outer_width__lt?': type('string'),
      'outer_width__gte?': type('string'),
      'outer_width__gt?': type('string'),
      'outer_depth__n?': type('string'),
      'outer_depth__lte?': type('string'),
      'outer_depth__lt?': type('string'),
      'outer_depth__gte?': type('string'),
      'outer_depth__gt?': type('string'),
      'outer_unit__n?': type('string'),
      'mounting_depth__n?': type('string'),
      'mounting_depth__lte?': type('string'),
      'mounting_depth__lt?': type('string'),
      'mounting_depth__gte?': type('string'),
      'mounting_depth__gt?': type('string'),
      'weight__n?': type('string'),
      'weight__lte?': type('string'),
      'weight__lt?': type('string'),
      'weight__gte?': type('string'),
      'weight__gt?': type('string'),
      'max_weight__n?': type('string'),
      'max_weight__lte?': type('string'),
      'max_weight__lt?': type('string'),
      'max_weight__gte?': type('string'),
      'max_weight__gt?': type('string'),
      'weight_unit__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'contact__n?': type('string'),
      'contact_role__n?': type('string'),
      'contact_group__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'location_id__n?': type('string'),
      'location__n?': type('string'),
      'status__n?': type('string'),
      'type__n?': type('string'),
      'width__n?': type('string'),
      'role_id__n?': type('string'),
      'role__n?': type('string'),
      'serial__n?': type('string'),
      'serial__ic?': type('string'),
      'serial__nic?': type('string'),
      'serial__iew?': type('string'),
      'serial__niew?': type('string'),
      'serial__isw?': type('string'),
      'serial__nisw?': type('string'),
      'serial__ie?': type('string'),
      'serial__nie?': type('string'),
      'serial__empty?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(RackSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(RackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRacksId = os
  .route({ method: 'PUT', path: '/dcim/racks/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'asset_tag?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('A unique tag used to identify this rack'),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'desc_units?': type('boolean').describe('Units are numbered top-to-bottom'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      'display?': type('string'),
      'facility_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      ).or('null'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'location?': type('number.integer | null'),
      'max_weight?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
        'Maximum load capacity for the rack',
      ),
      'mounting_depth?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
        'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'outer_depth?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
        'Outer dimension of rack (depth)',
      ),
      'outer_unit?': type("'mm' | 'in'"),
      'outer_width?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
        'Outer dimension of rack (width)',
      ),
      'powerfeed_count?': type('number.integer'),
      'role?': type('number.integer | null').describe('Functional role'),
      'serial?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      site: type('number.integer'),
      'status?': type("'reserved' | 'available' | 'planned' | 'active' | 'deprecated'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'type?': type(
        "'2-post-frame' | '4-post-frame' | '4-post-cabinet' | 'wall-frame' | 'wall-frame-vertical' | 'wall-cabinet' | 'wall-cabinet-vertical'",
      ),
      'u_height?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Height in rack units',
      ),
      'url?': type('string.url'),
      'weight?': type('number | null'),
      'weight_unit?': type("'kg' | 'g' | 'lb' | 'oz'"),
      'width?': type('10 | 19 | 21 | 23').describe('Rail-to-rail width'),
    }),
  )
  .output(RackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRacksId = os
  .route({ method: 'DELETE', path: '/dcim/racks/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRacksId = os
  .route({ method: 'PATCH', path: '/dcim/racks/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'asset_tag?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('A unique tag used to identify this rack'),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'desc_units?': type('boolean').describe('Units are numbered top-to-bottom'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      'display?': type('string'),
      'facility_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      ).or('null'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'location?': type('number.integer | null'),
      'max_weight?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
        'Maximum load capacity for the rack',
      ),
      'mounting_depth?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
        'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'outer_depth?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
        'Outer dimension of rack (depth)',
      ),
      'outer_unit?': type("'mm' | 'in'"),
      'outer_width?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
        'Outer dimension of rack (width)',
      ),
      'powerfeed_count?': type('number.integer'),
      'role?': type('number.integer | null').describe('Functional role'),
      'serial?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      site: type('number.integer'),
      'status?': type("'reserved' | 'available' | 'planned' | 'active' | 'deprecated'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'type?': type(
        "'2-post-frame' | '4-post-frame' | '4-post-cabinet' | 'wall-frame' | 'wall-frame-vertical' | 'wall-cabinet' | 'wall-cabinet-vertical'",
      ),
      'u_height?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Height in rack units',
      ),
      'url?': type('string.url'),
      'weight?': type('number | null'),
      'weight_unit?': type("'kg' | 'g' | 'lb' | 'oz'"),
      'width?': type('10 | 19 | 21 | 23').describe('Rail-to-rail width'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'face?': type("'front' | 'rear'"),
      'render?': type("'json' | 'svg'"),
      'unit_width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'unit_height?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'legend_width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'margin_width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'exclude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand_devices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_images?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(RackUnitSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRearPortTemplates = os
  .route({ method: 'GET', path: '/dcim/rear-port-templates/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'type?': type('string'),
      'color?': type('string'),
      'positions?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'devicetype_id?': type('string'),
      'moduletype_id?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'type__n?': type('string'),
      'color__n?': type('string'),
      'color__ic?': type('string'),
      'color__nic?': type('string'),
      'color__iew?': type('string'),
      'color__niew?': type('string'),
      'color__isw?': type('string'),
      'color__nisw?': type('string'),
      'color__ie?': type('string'),
      'color__nie?': type('string'),
      'color__empty?': type('string'),
      'positions__n?': type('string'),
      'positions__lte?': type('string'),
      'positions__lt?': type('string'),
      'positions__gte?': type('string'),
      'positions__gt?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'devicetype_id__n?': type('string'),
      'moduletype_id__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(RearPortTemplateSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(RearPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRearPortTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/rear-port-templates/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'color?': type('string')
        .and(/^[0-9a-f]{6}$/)
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_type?': type('number.integer | null'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'module_type?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        ),
      'positions?': type('number.integer >= 1 & number.integer <= 1024'),
      type: type.enumerated(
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
      ),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRearPortTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/rear-port-templates/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'color?': type('string')
        .and(/^[0-9a-f]{6}$/)
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_type?': type('number.integer | null'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'module_type?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        ),
      'positions?': type('number.integer >= 1 & number.integer <= 1024'),
      type: type.enumerated(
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
      ),
      'url?': type('string.url'),
    }),
  )
  .output(RearPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRearPorts = os
  .route({ method: 'GET', path: '/dcim/rear-ports/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'label?': type('string'),
      'type?': type('string'),
      'color?': type('string'),
      'positions?': type('string'),
      'description?': type('string'),
      'cable_end?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'location_id?': type('string'),
      'location?': type('string'),
      'rack_id?': type('string'),
      'rack?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'virtual_chassis_id?': type('string'),
      'virtual_chassis?': type('string'),
      'module_id?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'tag?': type('string'),
      'cabled?': type('string'),
      'occupied?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'label__n?': type('string'),
      'label__ic?': type('string'),
      'label__nic?': type('string'),
      'label__iew?': type('string'),
      'label__niew?': type('string'),
      'label__isw?': type('string'),
      'label__nisw?': type('string'),
      'label__ie?': type('string'),
      'label__nie?': type('string'),
      'label__empty?': type('string'),
      'type__n?': type('string'),
      'color__n?': type('string'),
      'color__ic?': type('string'),
      'color__nic?': type('string'),
      'color__iew?': type('string'),
      'color__niew?': type('string'),
      'color__isw?': type('string'),
      'color__nisw?': type('string'),
      'color__ie?': type('string'),
      'color__nie?': type('string'),
      'color__empty?': type('string'),
      'positions__n?': type('string'),
      'positions__lte?': type('string'),
      'positions__lt?': type('string'),
      'positions__gte?': type('string'),
      'positions__gt?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'cable_end__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'location_id__n?': type('string'),
      'location__n?': type('string'),
      'rack_id__n?': type('string'),
      'rack__n?': type('string'),
      'device_id__n?': type('string'),
      'device__n?': type('string'),
      'virtual_chassis_id__n?': type('string'),
      'virtual_chassis__n?': type('string'),
      'module_id__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(RearPortSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(RearPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRearPortsId = os
  .route({ method: 'PUT', path: '/dcim/rear-ports/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_occupied?': type('boolean'),
      'cable?': NestedCableSchema,
      'cable_end?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'color?': type('string')
        .and(/^[0-9a-f]{6}$/)
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'link_peers?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the link termination model.\n'),
      'link_peers_type?': type('string'),
      'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
      'module?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'positions?': type('number.integer >= 1 & number.integer <= 1024'),
      'tags?': type(NestedTagSchema).array(),
      type: type.enumerated(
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
      ),
      'url?': type('string.url'),
    }),
  )
  .output(RearPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRearPortsId = os
  .route({ method: 'DELETE', path: '/dcim/rear-ports/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRearPortsId = os
  .route({ method: 'PATCH', path: '/dcim/rear-ports/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_occupied?': type('boolean'),
      'cable?': NestedCableSchema,
      'cable_end?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'color?': type('string')
        .and(/^[0-9a-f]{6}$/)
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'display?': type('string'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Physical label'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'link_peers?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the link termination model.\n'),
      'link_peers_type?': type('string'),
      'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
      'module?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'positions?': type('number.integer >= 1 & number.integer <= 1024'),
      'tags?': type(NestedTagSchema).array(),
      type: type.enumerated(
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
      ),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(RearPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRegions = os
  .route({ method: 'GET', path: '/dcim/regions/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'contact?': type('string'),
      'contact_role?': type('string'),
      'contact_group?': type('string'),
      'parent_id?': type('string'),
      'parent?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'slug__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'contact__n?': type('string'),
      'contact_role__n?': type('string'),
      'contact_group__n?': type('string'),
      'parent_id__n?': type('string'),
      'parent__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(RegionSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(RegionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRegionsId = os
  .route({ method: 'PUT', path: '/dcim/regions/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_depth?': type('number.integer'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'parent?': type('number.integer | null'),
      'site_count?': type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(RegionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRegionsId = os
  .route({ method: 'DELETE', path: '/dcim/regions/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRegionsId = os
  .route({ method: 'PATCH', path: '/dcim/regions/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_depth?': type('number.integer'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'parent?': type('number.integer | null'),
      'site_count?': type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(RegionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimSiteGroups = os
  .route({ method: 'GET', path: '/dcim/site-groups/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'contact?': type('string'),
      'contact_role?': type('string'),
      'contact_group?': type('string'),
      'parent_id?': type('string'),
      'parent?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'slug__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'contact__n?': type('string'),
      'contact_role__n?': type('string'),
      'contact_group__n?': type('string'),
      'parent_id__n?': type('string'),
      'parent__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(SiteGroupSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(SiteGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimSiteGroupsId = os
  .route({ method: 'PUT', path: '/dcim/site-groups/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_depth?': type('number.integer'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'parent?': type('number.integer | null'),
      'site_count?': type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(SiteGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimSiteGroupsId = os
  .route({ method: 'DELETE', path: '/dcim/site-groups/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimSiteGroupsId = os
  .route({ method: 'PATCH', path: '/dcim/site-groups/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_depth?': type('number.integer'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'parent?': type('number.integer | null'),
      'site_count?': type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(SiteGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimSites = os
  .route({ method: 'GET', path: '/dcim/sites/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'facility?': type('string'),
      'latitude?': type('string'),
      'longitude?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'contact?': type('string'),
      'contact_role?': type('string'),
      'contact_group?': type('string'),
      'status?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'group_id?': type('string'),
      'group?': type('string'),
      'asn?': type('string'),
      'asn_id?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'slug__empty?': type('string'),
      'facility__n?': type('string'),
      'facility__ic?': type('string'),
      'facility__nic?': type('string'),
      'facility__iew?': type('string'),
      'facility__niew?': type('string'),
      'facility__isw?': type('string'),
      'facility__nisw?': type('string'),
      'facility__ie?': type('string'),
      'facility__nie?': type('string'),
      'facility__empty?': type('string'),
      'latitude__n?': type('string'),
      'latitude__lte?': type('string'),
      'latitude__lt?': type('string'),
      'latitude__gte?': type('string'),
      'latitude__gt?': type('string'),
      'longitude__n?': type('string'),
      'longitude__lte?': type('string'),
      'longitude__lt?': type('string'),
      'longitude__gte?': type('string'),
      'longitude__gt?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'contact__n?': type('string'),
      'contact_role__n?': type('string'),
      'contact_group__n?': type('string'),
      'status__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'group_id__n?': type('string'),
      'group__n?': type('string'),
      'asn__n?': type('string'),
      'asn_id__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(SiteSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimSitesId = os
  .route({ method: 'PUT', path: '/dcim/sites/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'asns?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'circuit_count?': type('number.integer'),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      'display?': type('string'),
      'facility?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Local facility ID or description'),
      'group?': type('number.integer | null'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'latitude?': type('number | null').describe('GPS coordinate (latitude)'),
      'longitude?': type('number | null').describe('GPS coordinate (longitude)'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'physical_address?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'prefix_count?': type('number.integer'),
      'rack_count?': type('number.integer'),
      'region?': type('number.integer | null'),
      'shipping_address?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'status?': type("'planned' | 'staging' | 'active' | 'decommissioning' | 'retired'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'time_zone?': type('string | null'),
      'url?': type('string.url'),
      'virtualmachine_count?': type('number.integer'),
      'vlan_count?': type('number.integer'),
    }),
  )
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimSitesId = os
  .route({ method: 'DELETE', path: '/dcim/sites/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimSitesId = os
  .route({ method: 'PATCH', path: '/dcim/sites/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'asns?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'circuit_count?': type('number.integer'),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      'display?': type('string'),
      'facility?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Local facility ID or description'),
      'group?': type('number.integer | null'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'latitude?': type('number | null').describe('GPS coordinate (latitude)'),
      'longitude?': type('number | null').describe('GPS coordinate (longitude)'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'physical_address?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'prefix_count?': type('number.integer'),
      'rack_count?': type('number.integer'),
      'region?': type('number.integer | null'),
      'shipping_address?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'status?': type("'planned' | 'staging' | 'active' | 'decommissioning' | 'retired'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'time_zone?': type('string | null'),
      'url?': type('string.url'),
      'virtualmachine_count?': type('number.integer'),
      'vlan_count?': type('number.integer'),
    }),
  )
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimVirtualChassis = os
  .route({ method: 'GET', path: '/dcim/virtual-chassis/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'domain?': type('string'),
      'name?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'master_id?': type('string'),
      'master?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'domain__n?': type('string'),
      'domain__ic?': type('string'),
      'domain__nic?': type('string'),
      'domain__iew?': type('string'),
      'domain__niew?': type('string'),
      'domain__isw?': type('string'),
      'domain__nisw?': type('string'),
      'domain__ie?': type('string'),
      'domain__nie?': type('string'),
      'domain__empty?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'master_id__n?': type('string'),
      'master__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(VirtualChassisSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(VirtualChassisSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimVirtualChassisId = os
  .route({ method: 'PUT', path: '/dcim/virtual-chassis/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'domain?': type('string').narrow(
        (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
      ),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'master?': type('number.integer | null'),
      'member_count?': type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimVirtualChassisId = os
  .route({ method: 'PATCH', path: '/dcim/virtual-chassis/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'domain?': type('string').narrow(
        (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
      ),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'master?': type('number.integer | null'),
      'member_count?': type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(VirtualChassisSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimVirtualDeviceContexts = os
  .route({ method: 'GET', path: '/dcim/virtual-device-contexts/', tags: ['dcim'] })
  .input(
    type({
      'id?': type('string'),
      'device?': type('string'),
      'name?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'device_id?': type('string'),
      'status?': type('string'),
      'has_primary_ip?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'device__n?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'device_id__n?': type('string'),
      'status__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(VirtualDeviceContextSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(VirtualDeviceContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimVirtualDeviceContextsId = os
  .route({ method: 'PUT', path: '/dcim/virtual-device-contexts/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device?': type('number.integer | null'),
      'display?': type('string'),
      'identifier?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
        'Numeric identifier unique to the parent device',
      ),
      'interface_count?': type('number.integer'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'primary_ip?': type('string'),
      'primary_ip4?': type('number.integer | null'),
      'primary_ip6?': type('number.integer | null'),
      status: type("'active' | 'planned' | 'offline'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimVirtualDeviceContextsId = os
  .route({ method: 'PATCH', path: '/dcim/virtual-device-contexts/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device?': type('number.integer | null'),
      'display?': type('string'),
      'identifier?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
        'Numeric identifier unique to the parent device',
      ),
      'interface_count?': type('number.integer'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'primary_ip?': type('string'),
      'primary_ip4?': type('number.integer | null'),
      'primary_ip6?': type('number.integer | null'),
      status: type("'active' | 'planned' | 'offline'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
    }),
  )
  .output(VirtualDeviceContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
