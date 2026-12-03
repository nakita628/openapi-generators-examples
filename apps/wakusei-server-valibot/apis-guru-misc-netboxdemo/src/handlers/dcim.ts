import { os } from '@orpc/server'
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

export const getDcimCables = os
  .route({
    method: 'GET',
    path: '/dcim/cables/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      label: v.optional(v.string()),
      length: v.optional(v.string()),
      length_unit: v.optional(v.string()),
      q: v.optional(v.string()),
      type: v.optional(v.string()),
      status: v.optional(v.string()),
      color: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      rack_id: v.optional(v.string()),
      rack: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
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
      length__n: v.optional(v.string()),
      length__lte: v.optional(v.string()),
      length__lt: v.optional(v.string()),
      length__gte: v.optional(v.string()),
      length__gt: v.optional(v.string()),
      length_unit__n: v.optional(v.string()),
      type__n: v.optional(v.string()),
      status__n: v.optional(v.string()),
      color__n: v.optional(v.string()),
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

export const getDcimCablesId = os
  .route({
    method: 'GET',
    path: '/dcim/cables/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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

export const getDcimConsoleConnections = os
  .route({ method: 'GET', path: '/dcim/console-connections/', tags: ['dcim'] })
  .input(
    v.object({
      name: v.optional(v.string()),
      connection_status: v.optional(v.string()),
      site: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      connection_status__n: v.optional(v.string()),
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

export const getDcimConsolePortTemplates = os
  .route({
    method: 'GET',
    path: '/dcim/console-port-templates/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(v.string()),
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
      type__n: v.optional(v.string()),
      devicetype_id__n: v.optional(v.string()),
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

export const getDcimConsolePortTemplatesId = os
  .route({
    method: 'GET',
    path: '/dcim/console-port-templates/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsolePorts = os
  .route({
    method: 'GET',
    path: '/dcim/console-ports/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      connection_status: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      tag: v.optional(v.string()),
      type: v.optional(v.string()),
      cabled: v.optional(v.string()),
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
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      connection_status__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      type__n: v.optional(v.string()),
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

export const getDcimConsolePortsId = os
  .route({
    method: 'GET',
    path: '/dcim/console-ports/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
      cable: v.optional(NestedCableSchema),
      connected_endpoint: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
      cable: v.optional(NestedCableSchema),
      connected_endpoint: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
  .route({
    method: 'GET',
    path: '/dcim/console-server-port-templates/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(v.string()),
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
      type__n: v.optional(v.string()),
      devicetype_id__n: v.optional(v.string()),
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

export const getDcimConsoleServerPortTemplatesId = os
  .route({
    method: 'GET',
    path: '/dcim/console-server-port-templates/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsoleServerPorts = os
  .route({
    method: 'GET',
    path: '/dcim/console-server-ports/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      connection_status: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      tag: v.optional(v.string()),
      type: v.optional(v.string()),
      cabled: v.optional(v.string()),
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
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      connection_status__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      type__n: v.optional(v.string()),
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

export const getDcimConsoleServerPortsId = os
  .route({
    method: 'GET',
    path: '/dcim/console-server-ports/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
      cable: v.optional(NestedCableSchema),
      connected_endpoint: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
      cable: v.optional(NestedCableSchema),
      connected_endpoint: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
  .route({
    method: 'GET',
    path: '/dcim/device-bay-templates/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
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
      devicetype_id__n: v.optional(v.string()),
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

export const getDcimDeviceBayTemplatesId = os
  .route({
    method: 'GET',
    path: '/dcim/device-bay-templates/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
      device_type: v.pipe(v.number(), v.integer()),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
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
      device_type: v.pipe(v.number(), v.integer()),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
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
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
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
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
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

export const getDcimDeviceBaysId = os
  .route({
    method: 'GET',
    path: '/dcim/device-bays/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      device: v.pipe(v.number(), v.integer()),
      installed_device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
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
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      device: v.pipe(v.number(), v.integer()),
      installed_device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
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
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      color: v.optional(v.string()),
      vm_role: v.optional(v.string()),
      q: v.optional(v.string()),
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
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      color__n: v.optional(v.string()),
      color__ic: v.optional(v.string()),
      color__nic: v.optional(v.string()),
      color__iew: v.optional(v.string()),
      color__niew: v.optional(v.string()),
      color__isw: v.optional(v.string()),
      color__nisw: v.optional(v.string()),
      color__ie: v.optional(v.string()),
      color__nie: v.optional(v.string()),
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

export const getDcimDeviceRolesId = os
  .route({
    method: 'GET',
    path: '/dcim/device-roles/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDeviceTypes = os
  .route({
    method: 'GET',
    path: '/dcim/device-types/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      model: v.optional(v.string()),
      slug: v.optional(v.string()),
      part_number: v.optional(v.string()),
      u_height: v.optional(v.string()),
      is_full_depth: v.optional(v.string()),
      subdevice_role: v.optional(v.string()),
      created: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      q: v.optional(v.string()),
      manufacturer_id: v.optional(v.string()),
      manufacturer: v.optional(v.string()),
      console_ports: v.optional(v.string()),
      console_server_ports: v.optional(v.string()),
      power_ports: v.optional(v.string()),
      power_outlets: v.optional(v.string()),
      interfaces: v.optional(v.string()),
      pass_through_ports: v.optional(v.string()),
      device_bays: v.optional(v.string()),
      tag: v.optional(v.string()),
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
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      part_number__n: v.optional(v.string()),
      part_number__ic: v.optional(v.string()),
      part_number__nic: v.optional(v.string()),
      part_number__iew: v.optional(v.string()),
      part_number__niew: v.optional(v.string()),
      part_number__isw: v.optional(v.string()),
      part_number__nisw: v.optional(v.string()),
      part_number__ie: v.optional(v.string()),
      part_number__nie: v.optional(v.string()),
      u_height__n: v.optional(v.string()),
      u_height__lte: v.optional(v.string()),
      u_height__lt: v.optional(v.string()),
      u_height__gte: v.optional(v.string()),
      u_height__gt: v.optional(v.string()),
      subdevice_role__n: v.optional(v.string()),
      manufacturer_id__n: v.optional(v.string()),
      manufacturer__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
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

export const getDcimDeviceTypesId = os
  .route({
    method: 'GET',
    path: '/dcim/device-types/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      device_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      front_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      device_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      front_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDevices = os
  .route({
    method: 'GET',
    path: '/dcim/devices/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      asset_tag: v.optional(v.string()),
      face: v.optional(v.string()),
      position: v.optional(v.string()),
      vc_position: v.optional(v.string()),
      vc_priority: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      local_context_data: v.optional(v.string()),
      created: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      q: v.optional(v.string()),
      manufacturer_id: v.optional(v.string()),
      manufacturer: v.optional(v.string()),
      device_type_id: v.optional(v.string()),
      role_id: v.optional(v.string()),
      role: v.optional(v.string()),
      platform_id: v.optional(v.string()),
      platform: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      rack_group_id: v.optional(v.string()),
      rack_id: v.optional(v.string()),
      cluster_id: v.optional(v.string()),
      model: v.optional(v.string()),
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
      device_bays: v.optional(v.string()),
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
      asset_tag__n: v.optional(v.string()),
      asset_tag__ic: v.optional(v.string()),
      asset_tag__nic: v.optional(v.string()),
      asset_tag__iew: v.optional(v.string()),
      asset_tag__niew: v.optional(v.string()),
      asset_tag__isw: v.optional(v.string()),
      asset_tag__nisw: v.optional(v.string()),
      asset_tag__ie: v.optional(v.string()),
      asset_tag__nie: v.optional(v.string()),
      face__n: v.optional(v.string()),
      position__n: v.optional(v.string()),
      position__lte: v.optional(v.string()),
      position__lt: v.optional(v.string()),
      position__gte: v.optional(v.string()),
      position__gt: v.optional(v.string()),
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
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      manufacturer_id__n: v.optional(v.string()),
      manufacturer__n: v.optional(v.string()),
      device_type_id__n: v.optional(v.string()),
      role_id__n: v.optional(v.string()),
      role__n: v.optional(v.string()),
      platform_id__n: v.optional(v.string()),
      platform__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      rack_group_id__n: v.optional(v.string()),
      rack_id__n: v.optional(v.string()),
      cluster_id__n: v.optional(v.string()),
      model__n: v.optional(v.string()),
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
      virtual_chassis_id__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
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

export const getDcimDevicesId = os
  .route({
    method: 'GET',
    path: '/dcim/devices/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDevicesIdGraphs = os
  .route({
    method: 'GET',
    path: '/dcim/devices/{id}/graphs/',
    tags: ['dcim'],
    description: 'A convenience method for rendering graphs for a particular Device.',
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
  .route({
    method: 'GET',
    path: '/dcim/front-port-templates/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(v.string()),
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
      type__n: v.optional(v.string()),
      devicetype_id__n: v.optional(v.string()),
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

export const getDcimFrontPortTemplatesId = os
  .route({
    method: 'GET',
    path: '/dcim/front-port-templates/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
      device_type: v.pipe(v.number(), v.integer()),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      rear_port: v.pipe(v.number(), v.integer()),
      rear_port_position: v.optional(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)), 1),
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
      device_type: v.pipe(v.number(), v.integer()),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      rear_port: v.pipe(v.number(), v.integer()),
      rear_port_position: v.optional(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)), 1),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimFrontPorts = os
  .route({
    method: 'GET',
    path: '/dcim/front-ports/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(v.string()),
      description: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      tag: v.optional(v.string()),
      cabled: v.optional(v.string()),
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
      type__n: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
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

export const getDcimFrontPortsId = os
  .route({
    method: 'GET',
    path: '/dcim/front-ports/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
      cable: v.optional(NestedCableSchema),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      device: v.pipe(v.number(), v.integer()),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      rear_port: v.pipe(v.number(), v.integer()),
      rear_port_position: v.optional(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)), 1),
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
      cable: v.optional(NestedCableSchema),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      device: v.pipe(v.number(), v.integer()),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      rear_port: v.pipe(v.number(), v.integer()),
      rear_port_position: v.optional(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)), 1),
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

export const getDcimInterfaceConnections = os
  .route({ method: 'GET', path: '/dcim/interface-connections/', tags: ['dcim'] })
  .input(
    v.object({
      connection_status: v.optional(v.string()),
      site: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      connection_status__n: v.optional(v.string()),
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
      results: v.array(InterfaceConnectionSchema),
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
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(v.string()),
      mgmt_only: v.optional(v.string()),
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
      type__n: v.optional(v.string()),
      devicetype_id__n: v.optional(v.string()),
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

export const getDcimInterfaceTemplatesId = os
  .route({
    method: 'GET',
    path: '/dcim/interface-templates/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInterfaces = os
  .route({
    method: 'GET',
    path: '/dcim/interfaces/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      connection_status: v.optional(v.string()),
      type: v.optional(v.string()),
      enabled: v.optional(v.string()),
      mtu: v.optional(v.string()),
      mgmt_only: v.optional(v.string()),
      mode: v.optional(v.string()),
      description: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      tag: v.optional(v.string()),
      cabled: v.optional(v.string()),
      kind: v.optional(v.string()),
      lag_id: v.optional(v.string()),
      mac_address: v.optional(v.string()),
      vlan_id: v.optional(v.string()),
      vlan: v.optional(v.string()),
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
      connection_status__n: v.optional(v.string()),
      type__n: v.optional(v.string()),
      mtu__n: v.optional(v.string()),
      mtu__lte: v.optional(v.string()),
      mtu__lt: v.optional(v.string()),
      mtu__gte: v.optional(v.string()),
      mtu__gt: v.optional(v.string()),
      mode__n: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      lag_id__n: v.optional(v.string()),
      mac_address__n: v.optional(v.string()),
      mac_address__ic: v.optional(v.string()),
      mac_address__nic: v.optional(v.string()),
      mac_address__iew: v.optional(v.string()),
      mac_address__niew: v.optional(v.string()),
      mac_address__isw: v.optional(v.string()),
      mac_address__nisw: v.optional(v.string()),
      mac_address__ie: v.optional(v.string()),
      mac_address__nie: v.optional(v.string()),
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
      results: v.array(DeviceInterfaceSchema),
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
  .output(DeviceInterfaceSchema)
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
      cable: v.optional(NestedCableSchema),
      connected_endpoint: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
      cable: v.optional(NestedCableSchema),
      connected_endpoint: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInterfacesIdGraphs = os
  .route({
    method: 'GET',
    path: '/dcim/interfaces/{id}/graphs/',
    tags: ['dcim'],
    description: 'A convenience method for rendering graphs for a particular interface.',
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
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      part_id: v.optional(v.string()),
      asset_tag: v.optional(v.string()),
      discovered: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      tag: v.optional(v.string()),
      parent_id: v.optional(v.string()),
      manufacturer_id: v.optional(v.string()),
      manufacturer: v.optional(v.string()),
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
      part_id__n: v.optional(v.string()),
      part_id__ic: v.optional(v.string()),
      part_id__nic: v.optional(v.string()),
      part_id__iew: v.optional(v.string()),
      part_id__niew: v.optional(v.string()),
      part_id__isw: v.optional(v.string()),
      part_id__nisw: v.optional(v.string()),
      part_id__ie: v.optional(v.string()),
      part_id__nie: v.optional(v.string()),
      asset_tag__n: v.optional(v.string()),
      asset_tag__ic: v.optional(v.string()),
      asset_tag__nic: v.optional(v.string()),
      asset_tag__iew: v.optional(v.string()),
      asset_tag__niew: v.optional(v.string()),
      asset_tag__isw: v.optional(v.string()),
      asset_tag__nisw: v.optional(v.string()),
      asset_tag__ie: v.optional(v.string()),
      asset_tag__nie: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      parent_id__n: v.optional(v.string()),
      manufacturer_id__n: v.optional(v.string()),
      manufacturer__n: v.optional(v.string()),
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

export const getDcimInventoryItemsId = os
  .route({
    method: 'GET',
    path: '/dcim/inventory-items/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimManufacturers = os
  .route({
    method: 'GET',
    path: '/dcim/manufacturers/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      description: v.optional(v.string()),
      q: v.optional(v.string()),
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
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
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

export const getDcimManufacturersId = os
  .route({
    method: 'GET',
    path: '/dcim/manufacturers/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPlatforms = os
  .route({
    method: 'GET',
    path: '/dcim/platforms/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      napalm_driver: v.optional(v.string()),
      description: v.optional(v.string()),
      q: v.optional(v.string()),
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
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      napalm_driver__n: v.optional(v.string()),
      napalm_driver__ic: v.optional(v.string()),
      napalm_driver__nic: v.optional(v.string()),
      napalm_driver__iew: v.optional(v.string()),
      napalm_driver__niew: v.optional(v.string()),
      napalm_driver__isw: v.optional(v.string()),
      napalm_driver__nisw: v.optional(v.string()),
      napalm_driver__ie: v.optional(v.string()),
      napalm_driver__nie: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      manufacturer_id__n: v.optional(v.string()),
      manufacturer__n: v.optional(v.string()),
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

export const getDcimPlatformsId = os
  .route({
    method: 'GET',
    path: '/dcim/platforms/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerConnections = os
  .route({ method: 'GET', path: '/dcim/power-connections/', tags: ['dcim'] })
  .input(
    v.object({
      name: v.optional(v.string()),
      connection_status: v.optional(v.string()),
      site: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      connection_status__n: v.optional(v.string()),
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

export const getDcimPowerFeeds = os
  .route({
    method: 'GET',
    path: '/dcim/power-feeds/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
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
      created: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      power_panel_id: v.optional(v.string()),
      rack_id: v.optional(v.string()),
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
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      power_panel_id__n: v.optional(v.string()),
      rack_id__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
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

export const getDcimPowerFeedsId = os
  .route({
    method: 'GET',
    path: '/dcim/power-feeds/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerOutletTemplates = os
  .route({
    method: 'GET',
    path: '/dcim/power-outlet-templates/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(v.string()),
      feed_leg: v.optional(v.string()),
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
      type__n: v.optional(v.string()),
      feed_leg__n: v.optional(v.string()),
      devicetype_id__n: v.optional(v.string()),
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

export const getDcimPowerOutletTemplatesId = os
  .route({
    method: 'GET',
    path: '/dcim/power-outlet-templates/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerOutlets = os
  .route({
    method: 'GET',
    path: '/dcim/power-outlets/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      feed_leg: v.optional(v.string()),
      description: v.optional(v.string()),
      connection_status: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      tag: v.optional(v.string()),
      type: v.optional(v.string()),
      cabled: v.optional(v.string()),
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
      connection_status__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      type__n: v.optional(v.string()),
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

export const getDcimPowerOutletsId = os
  .route({
    method: 'GET',
    path: '/dcim/power-outlets/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
      cable: v.optional(NestedCableSchema),
      connected_endpoint: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
      cable: v.optional(NestedCableSchema),
      connected_endpoint: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
  .route({
    method: 'GET',
    path: '/dcim/power-panels/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      rack_group_id: v.optional(v.string()),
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
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      rack_group_id__n: v.optional(v.string()),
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

export const getDcimPowerPanelsId = os
  .route({
    method: 'GET',
    path: '/dcim/power-panels/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      powerfeed_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      rack_group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      site: v.pipe(v.number(), v.integer()),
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
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      powerfeed_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      rack_group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      site: v.pipe(v.number(), v.integer()),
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
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(v.string()),
      maximum_draw: v.optional(v.string()),
      allocated_draw: v.optional(v.string()),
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
      devicetype_id__n: v.optional(v.string()),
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

export const getDcimPowerPortTemplatesId = os
  .route({
    method: 'GET',
    path: '/dcim/power-port-templates/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerPorts = os
  .route({
    method: 'GET',
    path: '/dcim/power-ports/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      maximum_draw: v.optional(v.string()),
      allocated_draw: v.optional(v.string()),
      description: v.optional(v.string()),
      connection_status: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      tag: v.optional(v.string()),
      type: v.optional(v.string()),
      cabled: v.optional(v.string()),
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
      connection_status__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      type__n: v.optional(v.string()),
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

export const getDcimPowerPortsId = os
  .route({
    method: 'GET',
    path: '/dcim/power-ports/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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
          v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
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

export const getDcimRackGroups = os
  .route({
    method: 'GET',
    path: '/dcim/rack-groups/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      description: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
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
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      parent_id__n: v.optional(v.string()),
      parent__n: v.optional(v.string()),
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
      results: v.array(RackGroupSchema),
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
  .output(RackGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRackGroupsId = os
  .route({ method: 'PUT', path: '/dcim/rack-groups/{id}/', tags: ['dcim'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRackGroupsId = os
  .route({ method: 'DELETE', path: '/dcim/rack-groups/{id}/', tags: ['dcim'], successStatus: 204 })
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

export const patchDcimRackGroupsId = os
  .route({ method: 'PATCH', path: '/dcim/rack-groups/{id}/', tags: ['dcim'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRackReservations = os
  .route({
    method: 'GET',
    path: '/dcim/rack-reservations/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      created: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      q: v.optional(v.string()),
      rack_id: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      group_id: v.optional(v.string()),
      group: v.optional(v.string()),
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
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      rack_id__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      group_id__n: v.optional(v.string()),
      group__n: v.optional(v.string()),
      user_id__n: v.optional(v.string()),
      user__n: v.optional(v.string()),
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

export const getDcimRackReservationsId = os
  .route({
    method: 'GET',
    path: '/dcim/rack-reservations/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRackRoles = os
  .route({
    method: 'GET',
    path: '/dcim/rack-roles/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      color: v.optional(v.string()),
      q: v.optional(v.string()),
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
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      color__n: v.optional(v.string()),
      color__ic: v.optional(v.string()),
      color__nic: v.optional(v.string()),
      color__iew: v.optional(v.string()),
      color__niew: v.optional(v.string()),
      color__isw: v.optional(v.string()),
      color__nisw: v.optional(v.string()),
      color__ie: v.optional(v.string()),
      color__nie: v.optional(v.string()),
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

export const getDcimRackRolesId = os
  .route({
    method: 'GET',
    path: '/dcim/rack-roles/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRacks = os
  .route({
    method: 'GET',
    path: '/dcim/racks/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      facility_id: v.optional(v.string()),
      asset_tag: v.optional(v.string()),
      type: v.optional(v.string()),
      width: v.optional(v.string()),
      u_height: v.optional(v.string()),
      desc_units: v.optional(v.string()),
      outer_width: v.optional(v.string()),
      outer_depth: v.optional(v.string()),
      outer_unit: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      created: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      group_id: v.optional(v.string()),
      group: v.optional(v.string()),
      status: v.optional(v.string()),
      role_id: v.optional(v.string()),
      role: v.optional(v.string()),
      serial: v.optional(v.string()),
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
      facility_id__n: v.optional(v.string()),
      facility_id__ic: v.optional(v.string()),
      facility_id__nic: v.optional(v.string()),
      facility_id__iew: v.optional(v.string()),
      facility_id__niew: v.optional(v.string()),
      facility_id__isw: v.optional(v.string()),
      facility_id__nisw: v.optional(v.string()),
      facility_id__ie: v.optional(v.string()),
      facility_id__nie: v.optional(v.string()),
      asset_tag__n: v.optional(v.string()),
      asset_tag__ic: v.optional(v.string()),
      asset_tag__nic: v.optional(v.string()),
      asset_tag__iew: v.optional(v.string()),
      asset_tag__niew: v.optional(v.string()),
      asset_tag__isw: v.optional(v.string()),
      asset_tag__nisw: v.optional(v.string()),
      asset_tag__ie: v.optional(v.string()),
      asset_tag__nie: v.optional(v.string()),
      type__n: v.optional(v.string()),
      width__n: v.optional(v.string()),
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
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      group_id__n: v.optional(v.string()),
      group__n: v.optional(v.string()),
      status__n: v.optional(v.string()),
      role_id__n: v.optional(v.string()),
      role__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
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

export const getDcimRacksId = os
  .route({
    method: 'GET',
    path: '/dcim/racks/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
      status: v.optional(v.picklist(['reserved', 'available', 'planned', 'active', 'deprecated'])),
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
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
      status: v.optional(v.picklist(['reserved', 'available', 'planned', 'active', 'deprecated'])),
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
  .route({
    method: 'GET',
    path: '/dcim/rear-port-templates/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(v.string()),
      positions: v.optional(v.string()),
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
      type__n: v.optional(v.string()),
      positions__n: v.optional(v.string()),
      positions__lte: v.optional(v.string()),
      positions__lt: v.optional(v.string()),
      positions__gte: v.optional(v.string()),
      positions__gt: v.optional(v.string()),
      devicetype_id__n: v.optional(v.string()),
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

export const getDcimRearPortTemplatesId = os
  .route({
    method: 'GET',
    path: '/dcim/rear-port-templates/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRearPorts = os
  .route({
    method: 'GET',
    path: '/dcim/rear-ports/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(v.string()),
      positions: v.optional(v.string()),
      description: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      tag: v.optional(v.string()),
      cabled: v.optional(v.string()),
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
      type__n: v.optional(v.string()),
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
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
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

export const getDcimRearPortsId = os
  .route({
    method: 'GET',
    path: '/dcim/rear-ports/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
  .route({
    method: 'GET',
    path: '/dcim/regions/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      description: v.optional(v.string()),
      q: v.optional(v.string()),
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
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      parent_id__n: v.optional(v.string()),
      parent__n: v.optional(v.string()),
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

export const getDcimRegionsId = os
  .route({
    method: 'GET',
    path: '/dcim/regions/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimSites = os
  .route({
    method: 'GET',
    path: '/dcim/sites/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      facility: v.optional(v.string()),
      asn: v.optional(v.string()),
      latitude: v.optional(v.string()),
      longitude: v.optional(v.string()),
      contact_name: v.optional(v.string()),
      contact_phone: v.optional(v.string()),
      contact_email: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      created: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      q: v.optional(v.string()),
      status: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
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
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      facility__n: v.optional(v.string()),
      facility__ic: v.optional(v.string()),
      facility__nic: v.optional(v.string()),
      facility__iew: v.optional(v.string()),
      facility__niew: v.optional(v.string()),
      facility__isw: v.optional(v.string()),
      facility__nisw: v.optional(v.string()),
      facility__ie: v.optional(v.string()),
      facility__nie: v.optional(v.string()),
      asn__n: v.optional(v.string()),
      asn__lte: v.optional(v.string()),
      asn__lt: v.optional(v.string()),
      asn__gte: v.optional(v.string()),
      asn__gt: v.optional(v.string()),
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
      contact_name__n: v.optional(v.string()),
      contact_name__ic: v.optional(v.string()),
      contact_name__nic: v.optional(v.string()),
      contact_name__iew: v.optional(v.string()),
      contact_name__niew: v.optional(v.string()),
      contact_name__isw: v.optional(v.string()),
      contact_name__nisw: v.optional(v.string()),
      contact_name__ie: v.optional(v.string()),
      contact_name__nie: v.optional(v.string()),
      contact_phone__n: v.optional(v.string()),
      contact_phone__ic: v.optional(v.string()),
      contact_phone__nic: v.optional(v.string()),
      contact_phone__iew: v.optional(v.string()),
      contact_phone__niew: v.optional(v.string()),
      contact_phone__isw: v.optional(v.string()),
      contact_phone__nisw: v.optional(v.string()),
      contact_phone__ie: v.optional(v.string()),
      contact_phone__nie: v.optional(v.string()),
      contact_email__n: v.optional(v.string()),
      contact_email__ic: v.optional(v.string()),
      contact_email__nic: v.optional(v.string()),
      contact_email__iew: v.optional(v.string()),
      contact_email__niew: v.optional(v.string()),
      contact_email__isw: v.optional(v.string()),
      contact_email__nisw: v.optional(v.string()),
      contact_email__ie: v.optional(v.string()),
      contact_email__nie: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      status__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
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

export const getDcimSitesId = os
  .route({
    method: 'GET',
    path: '/dcim/sites/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimSitesIdGraphs = os
  .route({
    method: 'GET',
    path: '/dcim/sites/{id}/graphs/',
    tags: ['dcim'],
    description: 'A convenience method for rendering graphs for a particular site.',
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
    v.object({
      id: v.optional(v.string()),
      domain: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      tag: v.optional(v.string()),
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
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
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

export const getDcimVirtualChassisId = os
  .route({
    method: 'GET',
    path: '/dcim/virtual-chassis/{id}/',
    tags: ['dcim'],
    description: 'Call to super to allow for caching',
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
      domain: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
      master: v.pipe(v.number(), v.integer()),
      member_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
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
      domain: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
      master: v.pipe(v.number(), v.integer()),
      member_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
    }),
  )
  .output(VirtualChassisSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
