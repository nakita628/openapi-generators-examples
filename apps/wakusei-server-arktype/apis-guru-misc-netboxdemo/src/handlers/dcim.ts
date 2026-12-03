import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getDcimCables = os
  .route({
    method: 'GET',
    path: '/dcim/cables/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'label?': type('string'),
      'length?': type('string'),
      'length_unit?': type('string'),
      'q?': type('string'),
      'type?': type('string'),
      'status?': type('string'),
      'color?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'rack_id?': type('string'),
      'rack?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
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
      'length__n?': type('string'),
      'length__lte?': type('string'),
      'length__lt?': type('string'),
      'length__gte?': type('string'),
      'length__gt?': type('string'),
      'length_unit__n?': type('string'),
      'type__n?': type('string'),
      'status__n?': type('string'),
      'color__n?': type('string'),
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

export const getDcimCablesId = os
  .route({
    method: 'GET',
    path: '/dcim/cables/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      'color?': type('string')
        .and(/^[0-9a-f]{6}$/)
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
      'label?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'length?': type('number.integer >= 0 & number.integer <= 32767 | null'),
      'length_unit?': type("'m' | 'cm' | 'ft' | 'in'"),
      'status?': type("'connected' | 'planned' | 'decommissioning'"),
      'termination_a?': type({ '[string]': 'string' }),
      termination_a_id: type('number.integer >= 0 & number.integer <= 2147483647'),
      termination_a_type: type('string'),
      'termination_b?': type({ '[string]': 'string' }),
      termination_b_id: type('number.integer >= 0 & number.integer <= 2147483647'),
      termination_b_type: type('string'),
      'type?': type.enumerated(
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
      ),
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
      'color?': type('string')
        .and(/^[0-9a-f]{6}$/)
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
      'label?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'length?': type('number.integer >= 0 & number.integer <= 32767 | null'),
      'length_unit?': type("'m' | 'cm' | 'ft' | 'in'"),
      'status?': type("'connected' | 'planned' | 'decommissioning'"),
      'termination_a?': type({ '[string]': 'string' }),
      termination_a_id: type('number.integer >= 0 & number.integer <= 2147483647'),
      termination_a_type: type('string'),
      'termination_b?': type({ '[string]': 'string' }),
      termination_b_id: type('number.integer >= 0 & number.integer <= 2147483647'),
      termination_b_type: type('string'),
      'type?': type.enumerated(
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
      ),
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

export const getDcimConsoleConnections = os
  .route({ method: 'GET', path: '/dcim/console-connections/', tags: ['dcim'] })
  .input(
    type({
      'name?': type('string'),
      'connection_status?': type('string'),
      'site?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'connection_status__n?': type('string'),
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

export const getDcimConsolePortTemplates = os
  .route({
    method: 'GET',
    path: '/dcim/console-port-templates/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'type?': type('string'),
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
      'type__n?': type('string'),
      'devicetype_id__n?': type('string'),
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

export const getDcimConsolePortTemplatesId = os
  .route({
    method: 'GET',
    path: '/dcim/console-port-templates/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      device_type: type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'type?': type(
        "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
      ),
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
      device_type: type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'type?': type(
        "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
      ),
    }),
  )
  .output(ConsolePortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsolePorts = os
  .route({
    method: 'GET',
    path: '/dcim/console-ports/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'description?': type('string'),
      'connection_status?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'tag?': type('string'),
      'type?': type('string'),
      'cabled?': type('string'),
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
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'connection_status__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'device_id__n?': type('string'),
      'device__n?': type('string'),
      'tag__n?': type('string'),
      'type__n?': type('string'),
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

export const getDcimConsolePortsId = os
  .route({
    method: 'GET',
    path: '/dcim/console-ports/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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

export const putDcimConsolePortsId = os
  .route({ method: 'PUT', path: '/dcim/console-ports/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cable?': NestedCableSchema,
      'connected_endpoint?': type({ '[string]': 'string' }).describe(
        '\nReturn the appropriate serializer for the type of connected object.\n',
      ),
      'connected_endpoint_type?': type('string'),
      'connection_status?': type('false | true'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'type?': type(
        "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
      ).describe('Physical port type'),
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
      'cable?': NestedCableSchema,
      'connected_endpoint?': type({ '[string]': 'string' }).describe(
        '\nReturn the appropriate serializer for the type of connected object.\n',
      ),
      'connected_endpoint_type?': type('string'),
      'connection_status?': type('false | true'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'type?': type(
        "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
      ).describe('Physical port type'),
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
  .route({
    method: 'GET',
    path: '/dcim/console-server-port-templates/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'type?': type('string'),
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
      'type__n?': type('string'),
      'devicetype_id__n?': type('string'),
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

export const getDcimConsoleServerPortTemplatesId = os
  .route({
    method: 'GET',
    path: '/dcim/console-server-port-templates/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      device_type: type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'type?': type(
        "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
      ),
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
      device_type: type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'type?': type(
        "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
      ),
    }),
  )
  .output(ConsoleServerPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsoleServerPorts = os
  .route({
    method: 'GET',
    path: '/dcim/console-server-ports/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'description?': type('string'),
      'connection_status?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'tag?': type('string'),
      'type?': type('string'),
      'cabled?': type('string'),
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
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'connection_status__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'device_id__n?': type('string'),
      'device__n?': type('string'),
      'tag__n?': type('string'),
      'type__n?': type('string'),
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

export const getDcimConsoleServerPortsId = os
  .route({
    method: 'GET',
    path: '/dcim/console-server-ports/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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

export const putDcimConsoleServerPortsId = os
  .route({ method: 'PUT', path: '/dcim/console-server-ports/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cable?': NestedCableSchema,
      'connected_endpoint?': type({ '[string]': 'string' }).describe(
        '\nReturn the appropriate serializer for the type of connected object.\n',
      ),
      'connected_endpoint_type?': type('string'),
      'connection_status?': type('false | true'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'type?': type(
        "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
      ).describe('Physical port type'),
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
      'cable?': NestedCableSchema,
      'connected_endpoint?': type({ '[string]': 'string' }).describe(
        '\nReturn the appropriate serializer for the type of connected object.\n',
      ),
      'connected_endpoint_type?': type('string'),
      'connection_status?': type('false | true'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'type?': type(
        "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
      ).describe('Physical port type'),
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
  .route({
    method: 'GET',
    path: '/dcim/device-bay-templates/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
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
      'devicetype_id__n?': type('string'),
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

export const getDcimDeviceBayTemplatesId = os
  .route({
    method: 'GET',
    path: '/dcim/device-bay-templates/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      device_type: type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
      device_type: type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(DeviceBayTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDeviceBays = os
  .route({
    method: 'GET',
    path: '/dcim/device-bays/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'description?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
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
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'device_id__n?': type('string'),
      'device__n?': type('string'),
      'tag__n?': type('string'),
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

export const getDcimDeviceBaysId = os
  .route({
    method: 'GET',
    path: '/dcim/device-bays/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'installed_device?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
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
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'installed_device?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
    }),
  )
  .output(DeviceBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDeviceRoles = os
  .route({
    method: 'GET',
    path: '/dcim/device-roles/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'color?': type('string'),
      'vm_role?': type('string'),
      'q?': type('string'),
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
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'color__n?': type('string'),
      'color__ic?': type('string'),
      'color__nic?': type('string'),
      'color__iew?': type('string'),
      'color__niew?': type('string'),
      'color__isw?': type('string'),
      'color__nisw?': type('string'),
      'color__ie?': type('string'),
      'color__nie?': type('string'),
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

export const getDcimDeviceRolesId = os
  .route({
    method: 'GET',
    path: '/dcim/device-roles/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'virtualmachine_count?': type('number.integer'),
      'vm_role?': type('boolean').describe('Virtual machines may be assigned to this role'),
    }),
  )
  .output(DeviceRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDeviceTypes = os
  .route({
    method: 'GET',
    path: '/dcim/device-types/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'model?': type('string'),
      'slug?': type('string'),
      'part_number?': type('string'),
      'u_height?': type('string'),
      'is_full_depth?': type('string'),
      'subdevice_role?': type('string'),
      'created?': type('string'),
      'created__gte?': type('string'),
      'created__lte?': type('string'),
      'last_updated?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__lte?': type('string'),
      'q?': type('string'),
      'manufacturer_id?': type('string'),
      'manufacturer?': type('string'),
      'console_ports?': type('string'),
      'console_server_ports?': type('string'),
      'power_ports?': type('string'),
      'power_outlets?': type('string'),
      'interfaces?': type('string'),
      'pass_through_ports?': type('string'),
      'device_bays?': type('string'),
      'tag?': type('string'),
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
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'part_number__n?': type('string'),
      'part_number__ic?': type('string'),
      'part_number__nic?': type('string'),
      'part_number__iew?': type('string'),
      'part_number__niew?': type('string'),
      'part_number__isw?': type('string'),
      'part_number__nisw?': type('string'),
      'part_number__ie?': type('string'),
      'part_number__nie?': type('string'),
      'u_height__n?': type('string'),
      'u_height__lte?': type('string'),
      'u_height__lt?': type('string'),
      'u_height__gte?': type('string'),
      'u_height__gt?': type('string'),
      'subdevice_role__n?': type('string'),
      'manufacturer_id__n?': type('string'),
      'manufacturer__n?': type('string'),
      'tag__n?': type('string'),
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

export const getDcimDeviceTypesId = os
  .route({
    method: 'GET',
    path: '/dcim/device-types/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      'comments?': type('string'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'device_count?': type('number.integer'),
      'display_name?': type('string'),
      'front_image?': type('string.url'),
      'is_full_depth?': type('boolean').describe('Device consumes both front and rear rack faces'),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      manufacturer: type('number.integer'),
      model: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'part_number?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Discrete part number (optional)'),
      'rear_image?': type('string.url'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'subdevice_role?': type("'parent' | 'child'").describe(
        'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
      ),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'u_height?': type('number.integer >= 0 & number.integer <= 32767'),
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
      'comments?': type('string'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'device_count?': type('number.integer'),
      'display_name?': type('string'),
      'front_image?': type('string.url'),
      'is_full_depth?': type('boolean').describe('Device consumes both front and rear rack faces'),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      manufacturer: type('number.integer'),
      model: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'part_number?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Discrete part number (optional)'),
      'rear_image?': type('string.url'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'subdevice_role?': type("'parent' | 'child'").describe(
        'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
      ),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'u_height?': type('number.integer >= 0 & number.integer <= 32767'),
    }),
  )
  .output(DeviceTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDevices = os
  .route({
    method: 'GET',
    path: '/dcim/devices/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'asset_tag?': type('string'),
      'face?': type('string'),
      'position?': type('string'),
      'vc_position?': type('string'),
      'vc_priority?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'local_context_data?': type('string'),
      'created?': type('string'),
      'created__gte?': type('string'),
      'created__lte?': type('string'),
      'last_updated?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__lte?': type('string'),
      'q?': type('string'),
      'manufacturer_id?': type('string'),
      'manufacturer?': type('string'),
      'device_type_id?': type('string'),
      'role_id?': type('string'),
      'role?': type('string'),
      'platform_id?': type('string'),
      'platform?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'rack_group_id?': type('string'),
      'rack_id?': type('string'),
      'cluster_id?': type('string'),
      'model?': type('string'),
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
      'device_bays?': type('string'),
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
      'asset_tag__n?': type('string'),
      'asset_tag__ic?': type('string'),
      'asset_tag__nic?': type('string'),
      'asset_tag__iew?': type('string'),
      'asset_tag__niew?': type('string'),
      'asset_tag__isw?': type('string'),
      'asset_tag__nisw?': type('string'),
      'asset_tag__ie?': type('string'),
      'asset_tag__nie?': type('string'),
      'face__n?': type('string'),
      'position__n?': type('string'),
      'position__lte?': type('string'),
      'position__lt?': type('string'),
      'position__gte?': type('string'),
      'position__gt?': type('string'),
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
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'manufacturer_id__n?': type('string'),
      'manufacturer__n?': type('string'),
      'device_type_id__n?': type('string'),
      'role_id__n?': type('string'),
      'role__n?': type('string'),
      'platform_id__n?': type('string'),
      'platform__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'rack_group_id__n?': type('string'),
      'rack_id__n?': type('string'),
      'cluster_id__n?': type('string'),
      'model__n?': type('string'),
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
      'virtual_chassis_id__n?': type('string'),
      'tag__n?': type('string'),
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

export const getDcimDevicesId = os
  .route({
    method: 'GET',
    path: '/dcim/devices/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      'asset_tag?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('A unique tag used to identify this device'),
      'cluster?': type('number.integer | null'),
      'comments?': type('string'),
      'config_context?': type({ '[string]': 'string' }),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      device_role: type('number.integer'),
      device_type: type('number.integer'),
      'display_name?': type('string'),
      'face?': type("'front' | 'rear'"),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'local_context_data?': type('string | null'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      ).or('null'),
      'parent_device?': NestedDeviceSchema,
      'platform?': type('number.integer | null'),
      'position?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
        'The lowest-numbered unit occupied by the device',
      ),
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
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'tenant?': type('number.integer | null'),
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
      'asset_tag?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('A unique tag used to identify this device'),
      'cluster?': type('number.integer | null'),
      'comments?': type('string'),
      'config_context?': type({ '[string]': 'string' }),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      device_role: type('number.integer'),
      device_type: type('number.integer'),
      'display_name?': type('string'),
      'face?': type("'front' | 'rear'"),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'local_context_data?': type('string | null'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      ).or('null'),
      'parent_device?': NestedDeviceSchema,
      'platform?': type('number.integer | null'),
      'position?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
        'The lowest-numbered unit occupied by the device',
      ),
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
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'tenant?': type('number.integer | null'),
      'vc_position?': type('number.integer >= 0 & number.integer <= 255 | null'),
      'vc_priority?': type('number.integer >= 0 & number.integer <= 255 | null'),
      'virtual_chassis?': type('number.integer | null'),
    }),
  )
  .output(DeviceWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDevicesIdGraphs = os
  .route({
    method: 'GET',
    path: '/dcim/devices/{id}/graphs/',
    tags: ['dcim'],
    description: 'A convenience method for rendering graphs for a particular Device.',
  })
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
  .route({
    method: 'GET',
    path: '/dcim/front-port-templates/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'type?': type('string'),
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
      'type__n?': type('string'),
      'devicetype_id__n?': type('string'),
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

export const getDcimFrontPortTemplatesId = os
  .route({
    method: 'GET',
    path: '/dcim/front-port-templates/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      device_type: type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      rear_port: type('number.integer'),
      'rear_port_position?': type('number.integer >= 1 & number.integer <= 64'),
      type: type(
        "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
      ),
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
      device_type: type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      rear_port: type('number.integer'),
      'rear_port_position?': type('number.integer >= 1 & number.integer <= 64'),
      type: type(
        "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
      ),
    }),
  )
  .output(FrontPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimFrontPorts = os
  .route({
    method: 'GET',
    path: '/dcim/front-ports/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'type?': type('string'),
      'description?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'tag?': type('string'),
      'cabled?': type('string'),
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
      'type__n?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'device_id__n?': type('string'),
      'device__n?': type('string'),
      'tag__n?': type('string'),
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

export const getDcimFrontPortsId = os
  .route({
    method: 'GET',
    path: '/dcim/front-ports/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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

export const putDcimFrontPortsId = os
  .route({ method: 'PUT', path: '/dcim/front-ports/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cable?': NestedCableSchema,
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      rear_port: type('number.integer'),
      'rear_port_position?': type('number.integer >= 1 & number.integer <= 64'),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      type: type(
        "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
      ),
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
      'cable?': NestedCableSchema,
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      rear_port: type('number.integer'),
      'rear_port_position?': type('number.integer >= 1 & number.integer <= 64'),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      type: type(
        "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
      ),
    }),
  )
  .output(FrontPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimFrontPortsIdTrace = os
  .route({
    method: 'GET',
    path: '/dcim/front-ports/{id}/trace/',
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
  .output(FrontPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInterfaceConnections = os
  .route({ method: 'GET', path: '/dcim/interface-connections/', tags: ['dcim'] })
  .input(
    type({
      'connection_status?': type('string'),
      'site?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'connection_status__n?': type('string'),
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
      results: type(InterfaceConnectionSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInterfaceTemplates = os
  .route({
    method: 'GET',
    path: '/dcim/interface-templates/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'type?': type('string'),
      'mgmt_only?': type('string'),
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
      'type__n?': type('string'),
      'devicetype_id__n?': type('string'),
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

export const getDcimInterfaceTemplatesId = os
  .route({
    method: 'GET',
    path: '/dcim/interface-templates/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      device_type: type('number.integer'),
      'mgmt_only?': type('boolean'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      type: type.enumerated(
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
      ),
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
      device_type: type('number.integer'),
      'mgmt_only?': type('boolean'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      type: type.enumerated(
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
      ),
    }),
  )
  .output(InterfaceTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInterfaces = os
  .route({
    method: 'GET',
    path: '/dcim/interfaces/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'connection_status?': type('string'),
      'type?': type('string'),
      'enabled?': type('string'),
      'mtu?': type('string'),
      'mgmt_only?': type('string'),
      'mode?': type('string'),
      'description?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'tag?': type('string'),
      'cabled?': type('string'),
      'kind?': type('string'),
      'lag_id?': type('string'),
      'mac_address?': type('string'),
      'vlan_id?': type('string'),
      'vlan?': type('string'),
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
      'connection_status__n?': type('string'),
      'type__n?': type('string'),
      'mtu__n?': type('string'),
      'mtu__lte?': type('string'),
      'mtu__lt?': type('string'),
      'mtu__gte?': type('string'),
      'mtu__gt?': type('string'),
      'mode__n?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'tag__n?': type('string'),
      'lag_id__n?': type('string'),
      'mac_address__n?': type('string'),
      'mac_address__ic?': type('string'),
      'mac_address__nic?': type('string'),
      'mac_address__iew?': type('string'),
      'mac_address__niew?': type('string'),
      'mac_address__isw?': type('string'),
      'mac_address__nisw?': type('string'),
      'mac_address__ie?': type('string'),
      'mac_address__nie?': type('string'),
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
      results: type(DeviceInterfaceSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimInterfaces = os
  .route({ method: 'POST', path: '/dcim/interfaces/', tags: ['dcim'], successStatus: 201 })
  .input(WritableDeviceInterfaceSchema)
  .output(DeviceInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInterfacesId = os
  .route({
    method: 'GET',
    path: '/dcim/interfaces/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DeviceInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInterfacesId = os
  .route({ method: 'PUT', path: '/dcim/interfaces/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cable?': NestedCableSchema,
      'connected_endpoint?': type({ '[string]': 'string' }).describe(
        '\nReturn the appropriate serializer for the type of connected object.\n',
      ),
      'connected_endpoint_type?': type('string'),
      'connection_status?': type('false | true'),
      'count_ipaddresses?': type('number.integer'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'enabled?': type('boolean'),
      'lag?': type('number.integer | null'),
      'mac_address?': type('string | null'),
      'mgmt_only?': type('boolean').describe(
        'This interface is used only for out-of-band management',
      ),
      'mode?': type("'access' | 'tagged' | 'tagged-all'"),
      'mtu?': type('number.integer >= 1 & number.integer <= 65536 | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'tagged_vlans?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      type: type.enumerated(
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
      ),
      'untagged_vlan?': type('number.integer | null'),
    }),
  )
  .output(DeviceInterfaceSchema)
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
      'cable?': NestedCableSchema,
      'connected_endpoint?': type({ '[string]': 'string' }).describe(
        '\nReturn the appropriate serializer for the type of connected object.\n',
      ),
      'connected_endpoint_type?': type('string'),
      'connection_status?': type('false | true'),
      'count_ipaddresses?': type('number.integer'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'enabled?': type('boolean'),
      'lag?': type('number.integer | null'),
      'mac_address?': type('string | null'),
      'mgmt_only?': type('boolean').describe(
        'This interface is used only for out-of-band management',
      ),
      'mode?': type("'access' | 'tagged' | 'tagged-all'"),
      'mtu?': type('number.integer >= 1 & number.integer <= 65536 | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'tagged_vlans?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      type: type.enumerated(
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
      ),
      'untagged_vlan?': type('number.integer | null'),
    }),
  )
  .output(DeviceInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInterfacesIdGraphs = os
  .route({
    method: 'GET',
    path: '/dcim/interfaces/{id}/graphs/',
    tags: ['dcim'],
    description: 'A convenience method for rendering graphs for a particular interface.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DeviceInterfaceSchema)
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
  .output(DeviceInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInventoryItems = os
  .route({
    method: 'GET',
    path: '/dcim/inventory-items/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'part_id?': type('string'),
      'asset_tag?': type('string'),
      'discovered?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'tag?': type('string'),
      'parent_id?': type('string'),
      'manufacturer_id?': type('string'),
      'manufacturer?': type('string'),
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
      'part_id__n?': type('string'),
      'part_id__ic?': type('string'),
      'part_id__nic?': type('string'),
      'part_id__iew?': type('string'),
      'part_id__niew?': type('string'),
      'part_id__isw?': type('string'),
      'part_id__nisw?': type('string'),
      'part_id__ie?': type('string'),
      'part_id__nie?': type('string'),
      'asset_tag__n?': type('string'),
      'asset_tag__ic?': type('string'),
      'asset_tag__nic?': type('string'),
      'asset_tag__iew?': type('string'),
      'asset_tag__niew?': type('string'),
      'asset_tag__isw?': type('string'),
      'asset_tag__nisw?': type('string'),
      'asset_tag__ie?': type('string'),
      'asset_tag__nie?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'device_id__n?': type('string'),
      'device__n?': type('string'),
      'tag__n?': type('string'),
      'parent_id__n?': type('string'),
      'manufacturer_id__n?': type('string'),
      'manufacturer__n?': type('string'),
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

export const getDcimInventoryItemsId = os
  .route({
    method: 'GET',
    path: '/dcim/inventory-items/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      'asset_tag?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('A unique tag used to identify this item'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'discovered?': type('boolean').describe('This item was automatically discovered'),
      'manufacturer?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'parent?': type('number.integer | null'),
      'part_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Manufacturer-assigned part identifier'),
      'serial?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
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
      'asset_tag?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('A unique tag used to identify this item'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'discovered?': type('boolean').describe('This item was automatically discovered'),
      'manufacturer?': type('number.integer | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'parent?': type('number.integer | null'),
      'part_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Manufacturer-assigned part identifier'),
      'serial?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
    }),
  )
  .output(InventoryItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimManufacturers = os
  .route({
    method: 'GET',
    path: '/dcim/manufacturers/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'description?': type('string'),
      'q?': type('string'),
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
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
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

export const getDcimManufacturersId = os
  .route({
    method: 'GET',
    path: '/dcim/manufacturers/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'devicetype_count?': type('number.integer'),
      'inventoryitem_count?': type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'platform_count?': type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'devicetype_count?': type('number.integer'),
      'inventoryitem_count?': type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'platform_count?': type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(ManufacturerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPlatforms = os
  .route({
    method: 'GET',
    path: '/dcim/platforms/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'napalm_driver?': type('string'),
      'description?': type('string'),
      'q?': type('string'),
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
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'napalm_driver__n?': type('string'),
      'napalm_driver__ic?': type('string'),
      'napalm_driver__nic?': type('string'),
      'napalm_driver__iew?': type('string'),
      'napalm_driver__niew?': type('string'),
      'napalm_driver__isw?': type('string'),
      'napalm_driver__nisw?': type('string'),
      'napalm_driver__ie?': type('string'),
      'napalm_driver__nie?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'manufacturer_id__n?': type('string'),
      'manufacturer__n?': type('string'),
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

export const getDcimPlatformsId = os
  .route({
    method: 'GET',
    path: '/dcim/platforms/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      'manufacturer?': type('number.integer | null').describe(
        'Optionally limit this platform to devices of a certain manufacturer',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'napalm_args?': type('string | null').describe(
        'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
      ),
      'napalm_driver?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The name of the NAPALM driver to use when interacting with devices'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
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
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      'manufacturer?': type('number.integer | null').describe(
        'Optionally limit this platform to devices of a certain manufacturer',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'napalm_args?': type('string | null').describe(
        'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
      ),
      'napalm_driver?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The name of the NAPALM driver to use when interacting with devices'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'virtualmachine_count?': type('number.integer'),
    }),
  )
  .output(PlatformSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerConnections = os
  .route({ method: 'GET', path: '/dcim/power-connections/', tags: ['dcim'] })
  .input(
    type({
      'name?': type('string'),
      'connection_status?': type('string'),
      'site?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'connection_status__n?': type('string'),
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

export const getDcimPowerFeeds = os
  .route({
    method: 'GET',
    path: '/dcim/power-feeds/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      'created?': type('string'),
      'created__gte?': type('string'),
      'created__lte?': type('string'),
      'last_updated?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__lte?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'power_panel_id?': type('string'),
      'rack_id?': type('string'),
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
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'power_panel_id__n?': type('string'),
      'rack_id__n?': type('string'),
      'tag__n?': type('string'),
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

export const getDcimPowerFeedsId = os
  .route({
    method: 'GET',
    path: '/dcim/power-feeds/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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

export const putDcimPowerFeedsId = os
  .route({ method: 'PUT', path: '/dcim/power-feeds/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'amperage?': type('number.integer >= 1 & number.integer <= 32767'),
      'comments?': type('string'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'max_utilization?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum permissible draw (percentage)',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'phase?': type("'single-phase' | 'three-phase'"),
      power_panel: type('number.integer'),
      'rack?': type('number.integer | null'),
      'status?': type("'offline' | 'active' | 'planned' | 'failed'"),
      'supply?': type("'ac' | 'dc'"),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'type?': type("'primary' | 'redundant'"),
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
      'amperage?': type('number.integer >= 1 & number.integer <= 32767'),
      'comments?': type('string'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'max_utilization?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum permissible draw (percentage)',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'phase?': type("'single-phase' | 'three-phase'"),
      power_panel: type('number.integer'),
      'rack?': type('number.integer | null'),
      'status?': type("'offline' | 'active' | 'planned' | 'failed'"),
      'supply?': type("'ac' | 'dc'"),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'type?': type("'primary' | 'redundant'"),
      'voltage?': type('number.integer >= -32768 & number.integer <= 32767'),
    }),
  )
  .output(PowerFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerOutletTemplates = os
  .route({
    method: 'GET',
    path: '/dcim/power-outlet-templates/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'type?': type('string'),
      'feed_leg?': type('string'),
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
      'type__n?': type('string'),
      'feed_leg__n?': type('string'),
      'devicetype_id__n?': type('string'),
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

export const getDcimPowerOutletTemplatesId = os
  .route({
    method: 'GET',
    path: '/dcim/power-outlet-templates/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      device_type: type('number.integer'),
      'feed_leg?': type("'A' | 'B' | 'C'").describe('Phase (for three-phase feeds)'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'power_port?': type('number.integer | null'),
      'type?': type.enumerated(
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
      ),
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
      device_type: type('number.integer'),
      'feed_leg?': type("'A' | 'B' | 'C'").describe('Phase (for three-phase feeds)'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'power_port?': type('number.integer | null'),
      'type?': type.enumerated(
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
      ),
    }),
  )
  .output(PowerOutletTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerOutlets = os
  .route({
    method: 'GET',
    path: '/dcim/power-outlets/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'feed_leg?': type('string'),
      'description?': type('string'),
      'connection_status?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'tag?': type('string'),
      'type?': type('string'),
      'cabled?': type('string'),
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
      'connection_status__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'device_id__n?': type('string'),
      'device__n?': type('string'),
      'tag__n?': type('string'),
      'type__n?': type('string'),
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

export const getDcimPowerOutletsId = os
  .route({
    method: 'GET',
    path: '/dcim/power-outlets/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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

export const putDcimPowerOutletsId = os
  .route({ method: 'PUT', path: '/dcim/power-outlets/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cable?': NestedCableSchema,
      'connected_endpoint?': type({ '[string]': 'string' }).describe(
        '\nReturn the appropriate serializer for the type of connected object.\n',
      ),
      'connected_endpoint_type?': type('string'),
      'connection_status?': type('false | true'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'feed_leg?': type("'A' | 'B' | 'C'").describe('Phase (for three-phase feeds)'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'power_port?': type('number.integer | null'),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'type?': type
        .enumerated(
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
        )
        .describe('Physical port type'),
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
      'cable?': NestedCableSchema,
      'connected_endpoint?': type({ '[string]': 'string' }).describe(
        '\nReturn the appropriate serializer for the type of connected object.\n',
      ),
      'connected_endpoint_type?': type('string'),
      'connection_status?': type('false | true'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'feed_leg?': type("'A' | 'B' | 'C'").describe('Phase (for three-phase feeds)'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'power_port?': type('number.integer | null'),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'type?': type
        .enumerated(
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
        )
        .describe('Physical port type'),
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
  .route({
    method: 'GET',
    path: '/dcim/power-panels/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'rack_group_id?': type('string'),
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
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'rack_group_id__n?': type('string'),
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

export const getDcimPowerPanelsId = os
  .route({
    method: 'GET',
    path: '/dcim/power-panels/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'powerfeed_count?': type('number.integer'),
      'rack_group?': type('number.integer | null'),
      site: type('number.integer'),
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
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'powerfeed_count?': type('number.integer'),
      'rack_group?': type('number.integer | null'),
      site: type('number.integer'),
    }),
  )
  .output(PowerPanelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerPortTemplates = os
  .route({
    method: 'GET',
    path: '/dcim/power-port-templates/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'type?': type('string'),
      'maximum_draw?': type('string'),
      'allocated_draw?': type('string'),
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
      'devicetype_id__n?': type('string'),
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

export const getDcimPowerPortTemplatesId = os
  .route({
    method: 'GET',
    path: '/dcim/power-port-templates/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      device_type: type('number.integer'),
      'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
        'Maximum power draw (watts)',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'type?': type.enumerated(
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
      ),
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
      device_type: type('number.integer'),
      'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
        'Maximum power draw (watts)',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'type?': type.enumerated(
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
      ),
    }),
  )
  .output(PowerPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerPorts = os
  .route({
    method: 'GET',
    path: '/dcim/power-ports/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'maximum_draw?': type('string'),
      'allocated_draw?': type('string'),
      'description?': type('string'),
      'connection_status?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'tag?': type('string'),
      'type?': type('string'),
      'cabled?': type('string'),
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
      'connection_status__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'device_id__n?': type('string'),
      'device__n?': type('string'),
      'tag__n?': type('string'),
      'type__n?': type('string'),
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

export const getDcimPowerPortsId = os
  .route({
    method: 'GET',
    path: '/dcim/power-ports/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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

export const putDcimPowerPortsId = os
  .route({ method: 'PUT', path: '/dcim/power-ports/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'allocated_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
        'Allocated power draw (watts)',
      ),
      'cable?': NestedCableSchema,
      'connected_endpoint?': type({ '[string]': 'string' }).describe(
        '\nReturn the appropriate serializer for the type of connected object.\n',
      ),
      'connected_endpoint_type?': type('string'),
      'connection_status?': type('false | true'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
        'Maximum power draw (watts)',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'type?': type
        .enumerated(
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
        )
        .describe('Physical port type'),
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
      'allocated_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
        'Allocated power draw (watts)',
      ),
      'cable?': NestedCableSchema,
      'connected_endpoint?': type({ '[string]': 'string' }).describe(
        '\nReturn the appropriate serializer for the type of connected object.\n',
      ),
      'connected_endpoint_type?': type('string'),
      'connection_status?': type('false | true'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
        'Maximum power draw (watts)',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'type?': type
        .enumerated(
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
        )
        .describe('Physical port type'),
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

export const getDcimRackGroups = os
  .route({
    method: 'GET',
    path: '/dcim/rack-groups/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'description?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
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
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'parent_id__n?': type('string'),
      'parent__n?': type('string'),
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
      results: type(RackGroupSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDcimRackGroups = os
  .route({ method: 'POST', path: '/dcim/rack-groups/', tags: ['dcim'], successStatus: 201 })
  .input(WritableRackGroupSchema)
  .output(RackGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRackGroupsId = os
  .route({
    method: 'GET',
    path: '/dcim/rack-groups/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(RackGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRackGroupsId = os
  .route({ method: 'PUT', path: '/dcim/rack-groups/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'parent?': type('number.integer | null'),
      'rack_count?': type('number.integer'),
      site: type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(RackGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRackGroupsId = os
  .route({ method: 'DELETE', path: '/dcim/rack-groups/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRackGroupsId = os
  .route({ method: 'PATCH', path: '/dcim/rack-groups/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'parent?': type('number.integer | null'),
      'rack_count?': type('number.integer'),
      site: type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(RackGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRackReservations = os
  .route({
    method: 'GET',
    path: '/dcim/rack-reservations/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'created?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'q?': type('string'),
      'rack_id?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'group_id?': type('string'),
      'group?': type('string'),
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
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'rack_id__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'group_id__n?': type('string'),
      'group__n?': type('string'),
      'user_id__n?': type('string'),
      'user__n?': type('string'),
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

export const getDcimRackReservationsId = os
  .route({
    method: 'GET',
    path: '/dcim/rack-reservations/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      description: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
      rack: type('number.integer'),
      'tenant?': type('number.integer | null'),
      units: type('number.integer >= 0 & number.integer <= 32767').array(),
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
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      description: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
      rack: type('number.integer'),
      'tenant?': type('number.integer | null'),
      units: type('number.integer >= 0 & number.integer <= 32767').array(),
      user: type('number.integer'),
    }),
  )
  .output(RackReservationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRackRoles = os
  .route({
    method: 'GET',
    path: '/dcim/rack-roles/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'color?': type('string'),
      'q?': type('string'),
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
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'color__n?': type('string'),
      'color__ic?': type('string'),
      'color__nic?': type('string'),
      'color__iew?': type('string'),
      'color__niew?': type('string'),
      'color__isw?': type('string'),
      'color__nisw?': type('string'),
      'color__ie?': type('string'),
      'color__nie?': type('string'),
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

export const getDcimRackRolesId = os
  .route({
    method: 'GET',
    path: '/dcim/rack-roles/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'rack_count?': type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'rack_count?': type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(RackRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRacks = os
  .route({
    method: 'GET',
    path: '/dcim/racks/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'facility_id?': type('string'),
      'asset_tag?': type('string'),
      'type?': type('string'),
      'width?': type('string'),
      'u_height?': type('string'),
      'desc_units?': type('string'),
      'outer_width?': type('string'),
      'outer_depth?': type('string'),
      'outer_unit?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'created?': type('string'),
      'created__gte?': type('string'),
      'created__lte?': type('string'),
      'last_updated?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__lte?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'group_id?': type('string'),
      'group?': type('string'),
      'status?': type('string'),
      'role_id?': type('string'),
      'role?': type('string'),
      'serial?': type('string'),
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
      'facility_id__n?': type('string'),
      'facility_id__ic?': type('string'),
      'facility_id__nic?': type('string'),
      'facility_id__iew?': type('string'),
      'facility_id__niew?': type('string'),
      'facility_id__isw?': type('string'),
      'facility_id__nisw?': type('string'),
      'facility_id__ie?': type('string'),
      'facility_id__nie?': type('string'),
      'asset_tag__n?': type('string'),
      'asset_tag__ic?': type('string'),
      'asset_tag__nic?': type('string'),
      'asset_tag__iew?': type('string'),
      'asset_tag__niew?': type('string'),
      'asset_tag__isw?': type('string'),
      'asset_tag__nisw?': type('string'),
      'asset_tag__ie?': type('string'),
      'asset_tag__nie?': type('string'),
      'type__n?': type('string'),
      'width__n?': type('string'),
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
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'group_id__n?': type('string'),
      'group__n?': type('string'),
      'status__n?': type('string'),
      'role_id__n?': type('string'),
      'role__n?': type('string'),
      'tag__n?': type('string'),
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

export const getDcimRacksId = os
  .route({
    method: 'GET',
    path: '/dcim/racks/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'desc_units?': type('boolean').describe('Units are numbered top-to-bottom'),
      'device_count?': type('number.integer'),
      'display_name?': type('string'),
      'facility_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('Locally-assigned identifier'),
      'group?': type('number.integer | null').describe('Assigned group'),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'tenant?': type('number.integer | null'),
      'type?': type(
        "'2-post-frame' | '4-post-frame' | '4-post-cabinet' | 'wall-frame' | 'wall-cabinet'",
      ),
      'u_height?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Height in rack units',
      ),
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
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'desc_units?': type('boolean').describe('Units are numbered top-to-bottom'),
      'device_count?': type('number.integer'),
      'display_name?': type('string'),
      'facility_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('Locally-assigned identifier'),
      'group?': type('number.integer | null').describe('Assigned group'),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'tenant?': type('number.integer | null'),
      'type?': type(
        "'2-post-frame' | '4-post-frame' | '4-post-cabinet' | 'wall-frame' | 'wall-cabinet'",
      ),
      'u_height?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Height in rack units',
      ),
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
  .route({
    method: 'GET',
    path: '/dcim/rear-port-templates/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'type?': type('string'),
      'positions?': type('string'),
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
      'type__n?': type('string'),
      'positions__n?': type('string'),
      'positions__lte?': type('string'),
      'positions__lt?': type('string'),
      'positions__gte?': type('string'),
      'positions__gt?': type('string'),
      'devicetype_id__n?': type('string'),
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

export const getDcimRearPortTemplatesId = os
  .route({
    method: 'GET',
    path: '/dcim/rear-port-templates/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      device_type: type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'positions?': type('number.integer >= 1 & number.integer <= 64'),
      type: type(
        "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
      ),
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
      device_type: type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'positions?': type('number.integer >= 1 & number.integer <= 64'),
      type: type(
        "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
      ),
    }),
  )
  .output(RearPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRearPorts = os
  .route({
    method: 'GET',
    path: '/dcim/rear-ports/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'type?': type('string'),
      'positions?': type('string'),
      'description?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'tag?': type('string'),
      'cabled?': type('string'),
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
      'type__n?': type('string'),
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
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'device_id__n?': type('string'),
      'device__n?': type('string'),
      'tag__n?': type('string'),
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

export const getDcimRearPortsId = os
  .route({
    method: 'GET',
    path: '/dcim/rear-ports/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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

export const putDcimRearPortsId = os
  .route({ method: 'PUT', path: '/dcim/rear-ports/{id}/', tags: ['dcim'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cable?': NestedCableSchema,
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'positions?': type('number.integer >= 1 & number.integer <= 64'),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      type: type(
        "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
      ),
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
      'cable?': NestedCableSchema,
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      device: type('number.integer'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'positions?': type('number.integer >= 1 & number.integer <= 64'),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      type: type(
        "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
      ),
    }),
  )
  .output(RearPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRearPortsIdTrace = os
  .route({
    method: 'GET',
    path: '/dcim/rear-ports/{id}/trace/',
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
  .output(RearPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRegions = os
  .route({
    method: 'GET',
    path: '/dcim/regions/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'description?': type('string'),
      'q?': type('string'),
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
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'parent_id__n?': type('string'),
      'parent__n?': type('string'),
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

export const getDcimRegionsId = os
  .route({
    method: 'GET',
    path: '/dcim/regions/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'parent?': type('number.integer | null'),
      'site_count?': type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'parent?': type('number.integer | null'),
      'site_count?': type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(RegionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimSites = os
  .route({
    method: 'GET',
    path: '/dcim/sites/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'facility?': type('string'),
      'asn?': type('string'),
      'latitude?': type('string'),
      'longitude?': type('string'),
      'contact_name?': type('string'),
      'contact_phone?': type('string'),
      'contact_email?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'created?': type('string'),
      'created__gte?': type('string'),
      'created__lte?': type('string'),
      'last_updated?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__lte?': type('string'),
      'q?': type('string'),
      'status?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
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
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'facility__n?': type('string'),
      'facility__ic?': type('string'),
      'facility__nic?': type('string'),
      'facility__iew?': type('string'),
      'facility__niew?': type('string'),
      'facility__isw?': type('string'),
      'facility__nisw?': type('string'),
      'facility__ie?': type('string'),
      'facility__nie?': type('string'),
      'asn__n?': type('string'),
      'asn__lte?': type('string'),
      'asn__lt?': type('string'),
      'asn__gte?': type('string'),
      'asn__gt?': type('string'),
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
      'contact_name__n?': type('string'),
      'contact_name__ic?': type('string'),
      'contact_name__nic?': type('string'),
      'contact_name__iew?': type('string'),
      'contact_name__niew?': type('string'),
      'contact_name__isw?': type('string'),
      'contact_name__nisw?': type('string'),
      'contact_name__ie?': type('string'),
      'contact_name__nie?': type('string'),
      'contact_phone__n?': type('string'),
      'contact_phone__ic?': type('string'),
      'contact_phone__nic?': type('string'),
      'contact_phone__iew?': type('string'),
      'contact_phone__niew?': type('string'),
      'contact_phone__isw?': type('string'),
      'contact_phone__nisw?': type('string'),
      'contact_phone__ie?': type('string'),
      'contact_phone__nie?': type('string'),
      'contact_email__n?': type('string'),
      'contact_email__ic?': type('string'),
      'contact_email__nic?': type('string'),
      'contact_email__iew?': type('string'),
      'contact_email__niew?': type('string'),
      'contact_email__isw?': type('string'),
      'contact_email__nisw?': type('string'),
      'contact_email__ie?': type('string'),
      'contact_email__nie?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'status__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'tag__n?': type('string'),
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

export const getDcimSitesId = os
  .route({
    method: 'GET',
    path: '/dcim/sites/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      'asn?': type('number.integer >= 1 & number.integer <= 4294967295 | null').describe(
        '32-bit autonomous system number',
      ),
      'circuit_count?': type('number.integer'),
      'comments?': type('string'),
      'contact_email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      'contact_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'contact_phone?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      'facility?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Local facility ID or description'),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'latitude?': type('string | null').describe('GPS coordinate (latitude)'),
      'longitude?': type('string | null').describe('GPS coordinate (longitude)'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'status?': type("'active' | 'planned' | 'retired'"),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'tenant?': type('number.integer | null'),
      'time_zone?': type('string'),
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
      'asn?': type('number.integer >= 1 & number.integer <= 4294967295 | null').describe(
        '32-bit autonomous system number',
      ),
      'circuit_count?': type('number.integer'),
      'comments?': type('string'),
      'contact_email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      'contact_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'contact_phone?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      'facility?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Local facility ID or description'),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'latitude?': type('string | null').describe('GPS coordinate (latitude)'),
      'longitude?': type('string | null').describe('GPS coordinate (longitude)'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'status?': type("'active' | 'planned' | 'retired'"),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'tenant?': type('number.integer | null'),
      'time_zone?': type('string'),
      'virtualmachine_count?': type('number.integer'),
      'vlan_count?': type('number.integer'),
    }),
  )
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimSitesIdGraphs = os
  .route({
    method: 'GET',
    path: '/dcim/sites/{id}/graphs/',
    tags: ['dcim'],
    description: 'A convenience method for rendering graphs for a particular site.',
  })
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

export const getDcimVirtualChassis = os
  .route({
    method: 'GET',
    path: '/dcim/virtual-chassis/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'domain?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'tag?': type('string'),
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
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'tag__n?': type('string'),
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

export const getDcimVirtualChassisId = os
  .route({
    method: 'GET',
    path: '/dcim/virtual-chassis/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      'domain?': type('string').narrow(
        (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
      ),
      master: type('number.integer'),
      'member_count?': type('number.integer'),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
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
      'domain?': type('string').narrow(
        (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
      ),
      master: type('number.integer'),
      'member_count?': type('number.integer'),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
    }),
  )
  .output(VirtualChassisSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
