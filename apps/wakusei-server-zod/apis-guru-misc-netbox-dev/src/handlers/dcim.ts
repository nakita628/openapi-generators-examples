import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.string().exactOptional(),
      cable: z.string().exactOptional(),
      cable_end: z.string().exactOptional(),
      termination_type: z.string().exactOptional(),
      termination_id: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      cable__n: z.string().exactOptional(),
      cable_end__n: z.string().exactOptional(),
      termination_type__n: z.string().exactOptional(),
      termination_id__n: z.string().exactOptional(),
      termination_id__lte: z.string().exactOptional(),
      termination_id__lt: z.string().exactOptional(),
      termination_id__gte: z.string().exactOptional(),
      termination_id__gt: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(CableTerminationSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(CableTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimCableTerminationsId = os
  .route({ method: 'PUT', path: '/dcim/cable-terminations/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cable: z.int(),
      cable_end: z.enum(['A', 'B']),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      termination: z.object({}).meta({ readOnly: true }).exactOptional(),
      termination_id: z.int().min(0).max(9223372036854776000),
      termination_type: z.string(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimCableTerminationsId = os
  .route({ method: 'PATCH', path: '/dcim/cable-terminations/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cable: z.int(),
      cable_end: z.enum(['A', 'B']),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      termination: z.object({}).meta({ readOnly: true }).exactOptional(),
      termination_id: z.int().min(0).max(9223372036854776000),
      termination_type: z.string(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(CableTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimCables = os
  .route({ method: 'GET', path: '/dcim/cables/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      label: z.string().exactOptional(),
      length: z.string().exactOptional(),
      length_unit: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      termination_a_type: z.string().exactOptional(),
      termination_a_id: z.string().exactOptional(),
      termination_b_type: z.string().exactOptional(),
      termination_b_id: z.string().exactOptional(),
      type: z.string().exactOptional(),
      status: z.string().exactOptional(),
      color: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      device: z.string().exactOptional(),
      rack_id: z.string().exactOptional(),
      rack: z.string().exactOptional(),
      location_id: z.string().exactOptional(),
      location: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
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
      label__empty: z.string().exactOptional(),
      length__n: z.string().exactOptional(),
      length__lte: z.string().exactOptional(),
      length__lt: z.string().exactOptional(),
      length__gte: z.string().exactOptional(),
      length__gt: z.string().exactOptional(),
      length_unit__n: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      termination_a_type__n: z.string().exactOptional(),
      termination_a_id__n: z.string().exactOptional(),
      termination_a_id__lte: z.string().exactOptional(),
      termination_a_id__lt: z.string().exactOptional(),
      termination_a_id__gte: z.string().exactOptional(),
      termination_a_id__gt: z.string().exactOptional(),
      termination_b_type__n: z.string().exactOptional(),
      termination_b_id__n: z.string().exactOptional(),
      termination_b_id__lte: z.string().exactOptional(),
      termination_b_id__lt: z.string().exactOptional(),
      termination_b_id__gte: z.string().exactOptional(),
      termination_b_id__gt: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
      status__n: z.string().exactOptional(),
      color__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(CableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimCablesId = os
  .route({ method: 'PUT', path: '/dcim/cables/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      a_terminations: z.array(GenericObjectSchema).exactOptional(),
      b_terminations: z.array(GenericObjectSchema).exactOptional(),
      color: z
        .string()
        .regex(/^[0-9a-f]{6}$/)
        .max(6)
        .exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(100).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      length: z.number().nullable().exactOptional(),
      length_unit: z.enum(['km', 'm', 'cm', 'mi', 'ft', 'in']).exactOptional(),
      status: z.enum(['connected', 'planned', 'decommissioning']).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      type: z
        .enum([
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
        ])
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(CableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimCablesId = os
  .route({ method: 'DELETE', path: '/dcim/cables/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimCablesId = os
  .route({ method: 'PATCH', path: '/dcim/cables/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      a_terminations: z.array(GenericObjectSchema).exactOptional(),
      b_terminations: z.array(GenericObjectSchema).exactOptional(),
      color: z
        .string()
        .regex(/^[0-9a-f]{6}$/)
        .max(6)
        .exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(100).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      length: z.number().nullable().exactOptional(),
      length_unit: z.enum(['km', 'm', 'cm', 'mi', 'ft', 'in']).exactOptional(),
      status: z.enum(['connected', 'planned', 'decommissioning']).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      type: z
        .enum([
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
        ])
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
  .input(z.object({ peer_device: z.string(), peer_interface: z.string() }))
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsolePortTemplates = os
  .route({ method: 'GET', path: '/dcim/console-port-templates/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      type: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      devicetype_id: z.string().exactOptional(),
      moduletype_id: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      devicetype_id__n: z.string().exactOptional(),
      moduletype_id__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ConsolePortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimConsolePortTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/console-port-templates/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_type: z.int().nullable().exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      module_type: z.int().nullable().exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        }),
      type: z
        .enum([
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
        ])
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimConsolePortTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/console-port-templates/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_type: z.int().nullable().exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      module_type: z.int().nullable().exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        }),
      type: z
        .enum([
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
        ])
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ConsolePortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsolePorts = os
  .route({ method: 'GET', path: '/dcim/console-ports/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      label: z.string().exactOptional(),
      description: z.string().exactOptional(),
      cable_end: z.string().exactOptional(),
      q: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      location_id: z.string().exactOptional(),
      location: z.string().exactOptional(),
      rack_id: z.string().exactOptional(),
      rack: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      device: z.string().exactOptional(),
      virtual_chassis_id: z.string().exactOptional(),
      virtual_chassis: z.string().exactOptional(),
      module_id: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      cabled: z.string().exactOptional(),
      occupied: z.string().exactOptional(),
      connected: z.string().exactOptional(),
      type: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      label__n: z.string().exactOptional(),
      label__ic: z.string().exactOptional(),
      label__nic: z.string().exactOptional(),
      label__iew: z.string().exactOptional(),
      label__niew: z.string().exactOptional(),
      label__isw: z.string().exactOptional(),
      label__nisw: z.string().exactOptional(),
      label__ie: z.string().exactOptional(),
      label__nie: z.string().exactOptional(),
      label__empty: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      cable_end__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      location_id__n: z.string().exactOptional(),
      location__n: z.string().exactOptional(),
      rack_id__n: z.string().exactOptional(),
      rack__n: z.string().exactOptional(),
      device_id__n: z.string().exactOptional(),
      device__n: z.string().exactOptional(),
      virtual_chassis_id__n: z.string().exactOptional(),
      virtual_chassis__n: z.string().exactOptional(),
      module_id__n: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ConsolePortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimConsolePortsId = os
  .route({ method: 'PUT', path: '/dcim/console-ports/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
      cable: NestedCableSchema.exactOptional(),
      cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      connected_endpoints: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the type of connected object.\n',
          readOnly: true,
        })
        .exactOptional(),
      connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
      connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      link_peers: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the link termination model.\n',
          readOnly: true,
        })
        .exactOptional(),
      link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
      mark_connected: z
        .boolean()
        .meta({ description: 'Treat as if a cable is connected' })
        .exactOptional(),
      module: z.int().nullable().exactOptional(),
      name: z.string().min(1).max(64),
      speed: z
        .union([
          z.literal(1200),
          z.literal(2400),
          z.literal(4800),
          z.literal(9600),
          z.literal(19200),
          z.literal(38400),
          z.literal(57600),
          z.literal(115200),
        ])
        .nullable()
        .meta({ description: 'Port speed in bits per second' })
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      type: z
        .enum([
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
        ])
        .meta({ description: 'Physical port type' })
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimConsolePortsId = os
  .route({ method: 'PATCH', path: '/dcim/console-ports/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
      cable: NestedCableSchema.exactOptional(),
      cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      connected_endpoints: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the type of connected object.\n',
          readOnly: true,
        })
        .exactOptional(),
      connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
      connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      link_peers: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the link termination model.\n',
          readOnly: true,
        })
        .exactOptional(),
      link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
      mark_connected: z
        .boolean()
        .meta({ description: 'Treat as if a cable is connected' })
        .exactOptional(),
      module: z.int().nullable().exactOptional(),
      name: z.string().min(1).max(64),
      speed: z
        .union([
          z.literal(1200),
          z.literal(2400),
          z.literal(4800),
          z.literal(9600),
          z.literal(19200),
          z.literal(38400),
          z.literal(57600),
          z.literal(115200),
        ])
        .nullable()
        .meta({ description: 'Port speed in bits per second' })
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      type: z
        .enum([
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
        ])
        .meta({ description: 'Physical port type' })
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ConsolePortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsoleServerPortTemplates = os
  .route({ method: 'GET', path: '/dcim/console-server-port-templates/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      type: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      devicetype_id: z.string().exactOptional(),
      moduletype_id: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      devicetype_id__n: z.string().exactOptional(),
      moduletype_id__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ConsoleServerPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimConsoleServerPortTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/console-server-port-templates/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_type: z.int().nullable().exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      module_type: z.int().nullable().exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        }),
      type: z
        .enum([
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
        ])
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimConsoleServerPortTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/console-server-port-templates/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_type: z.int().nullable().exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      module_type: z.int().nullable().exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        }),
      type: z
        .enum([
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
        ])
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ConsoleServerPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimConsoleServerPorts = os
  .route({ method: 'GET', path: '/dcim/console-server-ports/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      label: z.string().exactOptional(),
      description: z.string().exactOptional(),
      cable_end: z.string().exactOptional(),
      q: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      location_id: z.string().exactOptional(),
      location: z.string().exactOptional(),
      rack_id: z.string().exactOptional(),
      rack: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      device: z.string().exactOptional(),
      virtual_chassis_id: z.string().exactOptional(),
      virtual_chassis: z.string().exactOptional(),
      module_id: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      cabled: z.string().exactOptional(),
      occupied: z.string().exactOptional(),
      connected: z.string().exactOptional(),
      type: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      label__n: z.string().exactOptional(),
      label__ic: z.string().exactOptional(),
      label__nic: z.string().exactOptional(),
      label__iew: z.string().exactOptional(),
      label__niew: z.string().exactOptional(),
      label__isw: z.string().exactOptional(),
      label__nisw: z.string().exactOptional(),
      label__ie: z.string().exactOptional(),
      label__nie: z.string().exactOptional(),
      label__empty: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      cable_end__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      location_id__n: z.string().exactOptional(),
      location__n: z.string().exactOptional(),
      rack_id__n: z.string().exactOptional(),
      rack__n: z.string().exactOptional(),
      device_id__n: z.string().exactOptional(),
      device__n: z.string().exactOptional(),
      virtual_chassis_id__n: z.string().exactOptional(),
      virtual_chassis__n: z.string().exactOptional(),
      module_id__n: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ConsoleServerPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimConsoleServerPortsId = os
  .route({ method: 'PUT', path: '/dcim/console-server-ports/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
      cable: NestedCableSchema.exactOptional(),
      cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      connected_endpoints: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the type of connected object.\n',
          readOnly: true,
        })
        .exactOptional(),
      connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
      connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      link_peers: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the link termination model.\n',
          readOnly: true,
        })
        .exactOptional(),
      link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
      mark_connected: z
        .boolean()
        .meta({ description: 'Treat as if a cable is connected' })
        .exactOptional(),
      module: z.int().nullable().exactOptional(),
      name: z.string().min(1).max(64),
      speed: z
        .union([
          z.literal(1200),
          z.literal(2400),
          z.literal(4800),
          z.literal(9600),
          z.literal(19200),
          z.literal(38400),
          z.literal(57600),
          z.literal(115200),
        ])
        .nullable()
        .meta({ description: 'Port speed in bits per second' })
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      type: z
        .enum([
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
        ])
        .meta({ description: 'Physical port type' })
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimConsoleServerPortsId = os
  .route({ method: 'PATCH', path: '/dcim/console-server-ports/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
      cable: NestedCableSchema.exactOptional(),
      cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      connected_endpoints: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the type of connected object.\n',
          readOnly: true,
        })
        .exactOptional(),
      connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
      connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      link_peers: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the link termination model.\n',
          readOnly: true,
        })
        .exactOptional(),
      link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
      mark_connected: z
        .boolean()
        .meta({ description: 'Treat as if a cable is connected' })
        .exactOptional(),
      module: z.int().nullable().exactOptional(),
      name: z.string().min(1).max(64),
      speed: z
        .union([
          z.literal(1200),
          z.literal(2400),
          z.literal(4800),
          z.literal(9600),
          z.literal(19200),
          z.literal(38400),
          z.literal(57600),
          z.literal(115200),
        ])
        .nullable()
        .meta({ description: 'Port speed in bits per second' })
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      type: z
        .enum([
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
        ])
        .meta({ description: 'Physical port type' })
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ConsoleServerPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDeviceBayTemplates = os
  .route({ method: 'GET', path: '/dcim/device-bay-templates/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      devicetype_id__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(DeviceBayTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimDeviceBayTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/device-bay-templates/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_type: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        }),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimDeviceBayTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/device-bay-templates/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_type: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        }),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(DeviceBayTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDeviceBays = os
  .route({ method: 'GET', path: '/dcim/device-bays/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      label: z.string().exactOptional(),
      description: z.string().exactOptional(),
      q: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      location_id: z.string().exactOptional(),
      location: z.string().exactOptional(),
      rack_id: z.string().exactOptional(),
      rack: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      device: z.string().exactOptional(),
      virtual_chassis_id: z.string().exactOptional(),
      virtual_chassis: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      label__n: z.string().exactOptional(),
      label__ic: z.string().exactOptional(),
      label__nic: z.string().exactOptional(),
      label__iew: z.string().exactOptional(),
      label__niew: z.string().exactOptional(),
      label__isw: z.string().exactOptional(),
      label__nisw: z.string().exactOptional(),
      label__ie: z.string().exactOptional(),
      label__nie: z.string().exactOptional(),
      label__empty: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      location_id__n: z.string().exactOptional(),
      location__n: z.string().exactOptional(),
      rack_id__n: z.string().exactOptional(),
      rack__n: z.string().exactOptional(),
      device_id__n: z.string().exactOptional(),
      device__n: z.string().exactOptional(),
      virtual_chassis_id__n: z.string().exactOptional(),
      virtual_chassis__n: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(DeviceBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimDeviceBaysId = os
  .route({ method: 'PUT', path: '/dcim/device-bays/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      installed_device: z.int().nullable().exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(64),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(DeviceBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimDeviceBaysId = os
  .route({ method: 'DELETE', path: '/dcim/device-bays/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimDeviceBaysId = os
  .route({ method: 'PATCH', path: '/dcim/device-bays/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      installed_device: z.int().nullable().exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(64),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(DeviceBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDeviceRoles = os
  .route({ method: 'GET', path: '/dcim/device-roles/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      color: z.string().exactOptional(),
      vm_role: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      slug__n: z.string().exactOptional(),
      slug__ic: z.string().exactOptional(),
      slug__nic: z.string().exactOptional(),
      slug__iew: z.string().exactOptional(),
      slug__niew: z.string().exactOptional(),
      slug__isw: z.string().exactOptional(),
      slug__nisw: z.string().exactOptional(),
      slug__ie: z.string().exactOptional(),
      slug__nie: z.string().exactOptional(),
      slug__empty: z.string().exactOptional(),
      color__n: z.string().exactOptional(),
      color__ic: z.string().exactOptional(),
      color__nic: z.string().exactOptional(),
      color__iew: z.string().exactOptional(),
      color__niew: z.string().exactOptional(),
      color__isw: z.string().exactOptional(),
      color__nisw: z.string().exactOptional(),
      color__ie: z.string().exactOptional(),
      color__nie: z.string().exactOptional(),
      color__empty: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(DeviceRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimDeviceRolesId = os
  .route({ method: 'PUT', path: '/dcim/device-roles/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      color: z
        .string()
        .regex(/^[0-9a-f]{6}$/)
        .min(1)
        .max(6)
        .exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_count: z.int().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
      vm_role: z
        .boolean()
        .meta({ description: 'Virtual machines may be assigned to this role' })
        .exactOptional(),
    }),
  )
  .output(DeviceRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimDeviceRolesId = os
  .route({ method: 'DELETE', path: '/dcim/device-roles/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimDeviceRolesId = os
  .route({ method: 'PATCH', path: '/dcim/device-roles/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      color: z
        .string()
        .regex(/^[0-9a-f]{6}$/)
        .min(1)
        .max(6)
        .exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_count: z.int().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
      vm_role: z
        .boolean()
        .meta({ description: 'Virtual machines may be assigned to this role' })
        .exactOptional(),
    }),
  )
  .output(DeviceRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDeviceTypes = os
  .route({ method: 'GET', path: '/dcim/device-types/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      model: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      part_number: z.string().exactOptional(),
      u_height: z.string().exactOptional(),
      is_full_depth: z.string().exactOptional(),
      subdevice_role: z.string().exactOptional(),
      airflow: z.string().exactOptional(),
      weight: z.string().exactOptional(),
      weight_unit: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      manufacturer_id: z.string().exactOptional(),
      manufacturer: z.string().exactOptional(),
      has_front_image: z.string().exactOptional(),
      has_rear_image: z.string().exactOptional(),
      console_ports: z.string().exactOptional(),
      console_server_ports: z.string().exactOptional(),
      power_ports: z.string().exactOptional(),
      power_outlets: z.string().exactOptional(),
      interfaces: z.string().exactOptional(),
      pass_through_ports: z.string().exactOptional(),
      module_bays: z.string().exactOptional(),
      device_bays: z.string().exactOptional(),
      inventory_items: z.string().exactOptional(),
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
      model__empty: z.string().exactOptional(),
      slug__n: z.string().exactOptional(),
      slug__ic: z.string().exactOptional(),
      slug__nic: z.string().exactOptional(),
      slug__iew: z.string().exactOptional(),
      slug__niew: z.string().exactOptional(),
      slug__isw: z.string().exactOptional(),
      slug__nisw: z.string().exactOptional(),
      slug__ie: z.string().exactOptional(),
      slug__nie: z.string().exactOptional(),
      slug__empty: z.string().exactOptional(),
      part_number__n: z.string().exactOptional(),
      part_number__ic: z.string().exactOptional(),
      part_number__nic: z.string().exactOptional(),
      part_number__iew: z.string().exactOptional(),
      part_number__niew: z.string().exactOptional(),
      part_number__isw: z.string().exactOptional(),
      part_number__nisw: z.string().exactOptional(),
      part_number__ie: z.string().exactOptional(),
      part_number__nie: z.string().exactOptional(),
      part_number__empty: z.string().exactOptional(),
      u_height__n: z.string().exactOptional(),
      u_height__lte: z.string().exactOptional(),
      u_height__lt: z.string().exactOptional(),
      u_height__gte: z.string().exactOptional(),
      u_height__gt: z.string().exactOptional(),
      subdevice_role__n: z.string().exactOptional(),
      airflow__n: z.string().exactOptional(),
      weight__n: z.string().exactOptional(),
      weight__lte: z.string().exactOptional(),
      weight__lt: z.string().exactOptional(),
      weight__gte: z.string().exactOptional(),
      weight__gt: z.string().exactOptional(),
      weight_unit__n: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      manufacturer_id__n: z.string().exactOptional(),
      manufacturer__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(DeviceTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimDeviceTypesId = os
  .route({ method: 'PUT', path: '/dcim/device-types/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      airflow: z
        .enum([
          'front-to-rear',
          'rear-to-front',
          'left-to-right',
          'right-to-left',
          'side-to-rear',
          'passive',
          'mixed',
        ])
        .exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_count: z.int().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      front_image: z.url().meta({ readOnly: true }).exactOptional(),
      is_full_depth: z
        .boolean()
        .meta({ description: 'Device consumes both front and rear rack faces' })
        .exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      manufacturer: z.int(),
      model: z.string().min(1).max(100),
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
        .max(100),
      subdevice_role: z
        .enum(['parent', 'child'])
        .meta({
          description:
            'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
        })
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      u_height: z.number().min(0).default(1).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      weight: z.number().nullable().exactOptional(),
      weight_unit: z.enum(['kg', 'g', 'lb', 'oz']).exactOptional(),
    }),
  )
  .output(DeviceTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimDeviceTypesId = os
  .route({ method: 'DELETE', path: '/dcim/device-types/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimDeviceTypesId = os
  .route({ method: 'PATCH', path: '/dcim/device-types/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      airflow: z
        .enum([
          'front-to-rear',
          'rear-to-front',
          'left-to-right',
          'right-to-left',
          'side-to-rear',
          'passive',
          'mixed',
        ])
        .exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_count: z.int().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      front_image: z.url().meta({ readOnly: true }).exactOptional(),
      is_full_depth: z
        .boolean()
        .meta({ description: 'Device consumes both front and rear rack faces' })
        .exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      manufacturer: z.int(),
      model: z.string().min(1).max(100),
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
        .max(100),
      subdevice_role: z
        .enum(['parent', 'child'])
        .meta({
          description:
            'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
        })
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      u_height: z.number().min(0).default(1).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      weight: z.number().nullable().exactOptional(),
      weight_unit: z.enum(['kg', 'g', 'lb', 'oz']).exactOptional(),
    }),
  )
  .output(DeviceTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimDevices = os
  .route({ method: 'GET', path: '/dcim/devices/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      asset_tag: z.string().exactOptional(),
      face: z.string().exactOptional(),
      position: z.string().exactOptional(),
      airflow: z.string().exactOptional(),
      vc_position: z.string().exactOptional(),
      vc_priority: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      contact: z.string().exactOptional(),
      contact_role: z.string().exactOptional(),
      contact_group: z.string().exactOptional(),
      local_context_data: z.string().exactOptional(),
      manufacturer_id: z.string().exactOptional(),
      manufacturer: z.string().exactOptional(),
      device_type: z.string().exactOptional(),
      device_type_id: z.string().exactOptional(),
      role_id: z.string().exactOptional(),
      role: z.string().exactOptional(),
      parent_device_id: z.string().exactOptional(),
      platform_id: z.string().exactOptional(),
      platform: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      location_id: z.string().exactOptional(),
      rack_id: z.string().exactOptional(),
      cluster_id: z.string().exactOptional(),
      model: z.string().exactOptional(),
      name: z.string().exactOptional(),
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
      module_bays: z.string().exactOptional(),
      device_bays: z.string().exactOptional(),
      primary_ip4_id: z.string().exactOptional(),
      primary_ip6_id: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      asset_tag__n: z.string().exactOptional(),
      asset_tag__ic: z.string().exactOptional(),
      asset_tag__nic: z.string().exactOptional(),
      asset_tag__iew: z.string().exactOptional(),
      asset_tag__niew: z.string().exactOptional(),
      asset_tag__isw: z.string().exactOptional(),
      asset_tag__nisw: z.string().exactOptional(),
      asset_tag__ie: z.string().exactOptional(),
      asset_tag__nie: z.string().exactOptional(),
      asset_tag__empty: z.string().exactOptional(),
      face__n: z.string().exactOptional(),
      position__n: z.string().exactOptional(),
      position__lte: z.string().exactOptional(),
      position__lt: z.string().exactOptional(),
      position__gte: z.string().exactOptional(),
      position__gt: z.string().exactOptional(),
      airflow__n: z.string().exactOptional(),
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
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      contact__n: z.string().exactOptional(),
      contact_role__n: z.string().exactOptional(),
      contact_group__n: z.string().exactOptional(),
      manufacturer_id__n: z.string().exactOptional(),
      manufacturer__n: z.string().exactOptional(),
      device_type__n: z.string().exactOptional(),
      device_type_id__n: z.string().exactOptional(),
      role_id__n: z.string().exactOptional(),
      role__n: z.string().exactOptional(),
      parent_device_id__n: z.string().exactOptional(),
      platform_id__n: z.string().exactOptional(),
      platform__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      location_id__n: z.string().exactOptional(),
      rack_id__n: z.string().exactOptional(),
      cluster_id__n: z.string().exactOptional(),
      model__n: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      name__empty: z.string().exactOptional(),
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
      serial__n: z.string().exactOptional(),
      serial__ic: z.string().exactOptional(),
      serial__nic: z.string().exactOptional(),
      serial__iew: z.string().exactOptional(),
      serial__niew: z.string().exactOptional(),
      serial__isw: z.string().exactOptional(),
      serial__nisw: z.string().exactOptional(),
      serial__ie: z.string().exactOptional(),
      serial__nie: z.string().exactOptional(),
      serial__empty: z.string().exactOptional(),
      virtual_chassis_id__n: z.string().exactOptional(),
      primary_ip4_id__n: z.string().exactOptional(),
      primary_ip6_id__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(DeviceWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimDevicesId = os
  .route({ method: 'PUT', path: '/dcim/devices/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      airflow: z
        .enum([
          'front-to-rear',
          'rear-to-front',
          'left-to-right',
          'right-to-left',
          'side-to-rear',
          'passive',
          'mixed',
        ])
        .exactOptional(),
      asset_tag: z
        .string()
        .max(50)
        .nullable()
        .meta({ description: 'A unique tag used to identify this device' })
        .exactOptional(),
      cluster: z.int().nullable().exactOptional(),
      comments: z.string().exactOptional(),
      config_context: z.object({}).meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_role: z.int(),
      device_type: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      face: z.enum(['front', 'rear']).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      local_context_data: z.object({}).nullable().exactOptional(),
      location: z.int().nullable().exactOptional(),
      name: z.string().max(64).nullable().exactOptional(),
      parent_device: NestedDeviceSchema.exactOptional(),
      platform: z.int().nullable().exactOptional(),
      position: z.number().min(0.5).nullable().exactOptional(),
      primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
      primary_ip4: z.int().nullable().exactOptional(),
      primary_ip6: z.int().nullable().exactOptional(),
      rack: z.int().nullable().exactOptional(),
      serial: z.string().max(50).exactOptional(),
      site: z.int(),
      status: z
        .enum(['offline', 'active', 'planned', 'staged', 'failed', 'inventory', 'decommissioning'])
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      vc_position: z.int().min(0).max(255).nullable().exactOptional(),
      vc_priority: z.int().min(0).max(255).nullable().exactOptional(),
      virtual_chassis: z.int().nullable().exactOptional(),
    }),
  )
  .output(DeviceWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimDevicesId = os
  .route({ method: 'DELETE', path: '/dcim/devices/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimDevicesId = os
  .route({ method: 'PATCH', path: '/dcim/devices/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      airflow: z
        .enum([
          'front-to-rear',
          'rear-to-front',
          'left-to-right',
          'right-to-left',
          'side-to-rear',
          'passive',
          'mixed',
        ])
        .exactOptional(),
      asset_tag: z
        .string()
        .max(50)
        .nullable()
        .meta({ description: 'A unique tag used to identify this device' })
        .exactOptional(),
      cluster: z.int().nullable().exactOptional(),
      comments: z.string().exactOptional(),
      config_context: z.object({}).meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_role: z.int(),
      device_type: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      face: z.enum(['front', 'rear']).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      local_context_data: z.object({}).nullable().exactOptional(),
      location: z.int().nullable().exactOptional(),
      name: z.string().max(64).nullable().exactOptional(),
      parent_device: NestedDeviceSchema.exactOptional(),
      platform: z.int().nullable().exactOptional(),
      position: z.number().min(0.5).nullable().exactOptional(),
      primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
      primary_ip4: z.int().nullable().exactOptional(),
      primary_ip6: z.int().nullable().exactOptional(),
      rack: z.int().nullable().exactOptional(),
      serial: z.string().max(50).exactOptional(),
      site: z.int(),
      status: z
        .enum(['offline', 'active', 'planned', 'staged', 'failed', 'inventory', 'decommissioning'])
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      vc_position: z.int().min(0).max(255).nullable().exactOptional(),
      vc_priority: z.int().min(0).max(255).nullable().exactOptional(),
      virtual_chassis: z.int().nullable().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      method: z.string(),
    }),
  )
  .output(DeviceNAPALMSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimFrontPortTemplates = os
  .route({ method: 'GET', path: '/dcim/front-port-templates/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      type: z.string().exactOptional(),
      color: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      devicetype_id: z.string().exactOptional(),
      moduletype_id: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
      color__n: z.string().exactOptional(),
      color__ic: z.string().exactOptional(),
      color__nic: z.string().exactOptional(),
      color__iew: z.string().exactOptional(),
      color__niew: z.string().exactOptional(),
      color__isw: z.string().exactOptional(),
      color__nisw: z.string().exactOptional(),
      color__ie: z.string().exactOptional(),
      color__nie: z.string().exactOptional(),
      color__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      devicetype_id__n: z.string().exactOptional(),
      moduletype_id__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(FrontPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimFrontPortTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/front-port-templates/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      color: z
        .string()
        .regex(/^[0-9a-f]{6}$/)
        .max(6)
        .exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_type: z.int().nullable().exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      module_type: z.int().nullable().exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        }),
      rear_port: z.int(),
      rear_port_position: z.int().min(1).max(1024).exactOptional(),
      type: z.enum([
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
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimFrontPortTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/front-port-templates/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      color: z
        .string()
        .regex(/^[0-9a-f]{6}$/)
        .max(6)
        .exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_type: z.int().nullable().exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      module_type: z.int().nullable().exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        }),
      rear_port: z.int(),
      rear_port_position: z.int().min(1).max(1024).exactOptional(),
      type: z.enum([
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
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(FrontPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimFrontPorts = os
  .route({ method: 'GET', path: '/dcim/front-ports/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      label: z.string().exactOptional(),
      type: z.string().exactOptional(),
      color: z.string().exactOptional(),
      description: z.string().exactOptional(),
      cable_end: z.string().exactOptional(),
      q: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      location_id: z.string().exactOptional(),
      location: z.string().exactOptional(),
      rack_id: z.string().exactOptional(),
      rack: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      device: z.string().exactOptional(),
      virtual_chassis_id: z.string().exactOptional(),
      virtual_chassis: z.string().exactOptional(),
      module_id: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      cabled: z.string().exactOptional(),
      occupied: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      label__n: z.string().exactOptional(),
      label__ic: z.string().exactOptional(),
      label__nic: z.string().exactOptional(),
      label__iew: z.string().exactOptional(),
      label__niew: z.string().exactOptional(),
      label__isw: z.string().exactOptional(),
      label__nisw: z.string().exactOptional(),
      label__ie: z.string().exactOptional(),
      label__nie: z.string().exactOptional(),
      label__empty: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
      color__n: z.string().exactOptional(),
      color__ic: z.string().exactOptional(),
      color__nic: z.string().exactOptional(),
      color__iew: z.string().exactOptional(),
      color__niew: z.string().exactOptional(),
      color__isw: z.string().exactOptional(),
      color__nisw: z.string().exactOptional(),
      color__ie: z.string().exactOptional(),
      color__nie: z.string().exactOptional(),
      color__empty: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      cable_end__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      location_id__n: z.string().exactOptional(),
      location__n: z.string().exactOptional(),
      rack_id__n: z.string().exactOptional(),
      rack__n: z.string().exactOptional(),
      device_id__n: z.string().exactOptional(),
      device__n: z.string().exactOptional(),
      virtual_chassis_id__n: z.string().exactOptional(),
      virtual_chassis__n: z.string().exactOptional(),
      module_id__n: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(FrontPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimFrontPortsId = os
  .route({ method: 'PUT', path: '/dcim/front-ports/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
      cable: NestedCableSchema.exactOptional(),
      cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      color: z
        .string()
        .regex(/^[0-9a-f]{6}$/)
        .max(6)
        .exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      link_peers: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the link termination model.\n',
          readOnly: true,
        })
        .exactOptional(),
      link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
      mark_connected: z
        .boolean()
        .meta({ description: 'Treat as if a cable is connected' })
        .exactOptional(),
      module: z.int().nullable().exactOptional(),
      name: z.string().min(1).max(64),
      rear_port: z.int(),
      rear_port_position: z.int().min(1).max(1024).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      type: z.enum([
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
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(FrontPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimFrontPortsId = os
  .route({ method: 'DELETE', path: '/dcim/front-ports/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimFrontPortsId = os
  .route({ method: 'PATCH', path: '/dcim/front-ports/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
      cable: NestedCableSchema.exactOptional(),
      cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      color: z
        .string()
        .regex(/^[0-9a-f]{6}$/)
        .max(6)
        .exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      link_peers: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the link termination model.\n',
          readOnly: true,
        })
        .exactOptional(),
      link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
      mark_connected: z
        .boolean()
        .meta({ description: 'Treat as if a cable is connected' })
        .exactOptional(),
      module: z.int().nullable().exactOptional(),
      name: z.string().min(1).max(64),
      rear_port: z.int(),
      rear_port_position: z.int().min(1).max(1024).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      type: z.enum([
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
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(FrontPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInterfaceTemplates = os
  .route({ method: 'GET', path: '/dcim/interface-templates/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      type: z.string().exactOptional(),
      mgmt_only: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      devicetype_id: z.string().exactOptional(),
      moduletype_id: z.string().exactOptional(),
      poe_mode: z.string().exactOptional(),
      poe_type: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      devicetype_id__n: z.string().exactOptional(),
      moduletype_id__n: z.string().exactOptional(),
      poe_mode__n: z.string().exactOptional(),
      poe_type__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(InterfaceTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInterfaceTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/interface-templates/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_type: z.int().nullable().exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      mgmt_only: z.boolean().exactOptional(),
      module_type: z.int().nullable().exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        }),
      poe_mode: z.enum(['pd', 'pse']).exactOptional(),
      poe_type: z
        .enum([
          'type1-ieee802.3af',
          'type2-ieee802.3at',
          'type2-ieee802.3az',
          'type3-ieee802.3bt',
          'type4-ieee802.3bt',
          'passive-24v-2pair',
          'passive-24v-4pair',
          'passive-48v-2pair',
          'passive-48v-4pair',
        ])
        .exactOptional(),
      type: z.enum([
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
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimInterfaceTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/interface-templates/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_type: z.int().nullable().exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      mgmt_only: z.boolean().exactOptional(),
      module_type: z.int().nullable().exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        }),
      poe_mode: z.enum(['pd', 'pse']).exactOptional(),
      poe_type: z
        .enum([
          'type1-ieee802.3af',
          'type2-ieee802.3at',
          'type2-ieee802.3az',
          'type3-ieee802.3bt',
          'type4-ieee802.3bt',
          'passive-24v-2pair',
          'passive-24v-4pair',
          'passive-48v-2pair',
          'passive-48v-4pair',
        ])
        .exactOptional(),
      type: z.enum([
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
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(InterfaceTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInterfaces = os
  .route({ method: 'GET', path: '/dcim/interfaces/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      label: z.string().exactOptional(),
      type: z.string().exactOptional(),
      enabled: z.string().exactOptional(),
      mtu: z.string().exactOptional(),
      mgmt_only: z.string().exactOptional(),
      poe_mode: z.string().exactOptional(),
      poe_type: z.string().exactOptional(),
      mode: z.string().exactOptional(),
      rf_role: z.string().exactOptional(),
      rf_channel: z.string().exactOptional(),
      rf_channel_frequency: z.string().exactOptional(),
      rf_channel_width: z.string().exactOptional(),
      tx_power: z.string().exactOptional(),
      description: z.string().exactOptional(),
      cable_end: z.string().exactOptional(),
      q: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      location_id: z.string().exactOptional(),
      location: z.string().exactOptional(),
      rack_id: z.string().exactOptional(),
      rack: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      device: z.string().exactOptional(),
      virtual_chassis_id: z.string().exactOptional(),
      virtual_chassis: z.string().exactOptional(),
      module_id: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      cabled: z.string().exactOptional(),
      occupied: z.string().exactOptional(),
      connected: z.string().exactOptional(),
      kind: z.string().exactOptional(),
      parent_id: z.string().exactOptional(),
      bridge_id: z.string().exactOptional(),
      lag_id: z.string().exactOptional(),
      speed: z.string().exactOptional(),
      duplex: z.string().exactOptional(),
      mac_address: z.string().exactOptional(),
      wwn: z.string().exactOptional(),
      vlan_id: z.string().exactOptional(),
      vlan: z.string().exactOptional(),
      vrf_id: z.string().exactOptional(),
      vrf: z.string().exactOptional(),
      vdc_id: z.string().exactOptional(),
      vdc_identifier: z.string().exactOptional(),
      vdc: z.string().exactOptional(),
      l2vpn_id: z.string().exactOptional(),
      l2vpn: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      label__n: z.string().exactOptional(),
      label__ic: z.string().exactOptional(),
      label__nic: z.string().exactOptional(),
      label__iew: z.string().exactOptional(),
      label__niew: z.string().exactOptional(),
      label__isw: z.string().exactOptional(),
      label__nisw: z.string().exactOptional(),
      label__ie: z.string().exactOptional(),
      label__nie: z.string().exactOptional(),
      label__empty: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
      mtu__n: z.string().exactOptional(),
      mtu__lte: z.string().exactOptional(),
      mtu__lt: z.string().exactOptional(),
      mtu__gte: z.string().exactOptional(),
      mtu__gt: z.string().exactOptional(),
      poe_mode__n: z.string().exactOptional(),
      poe_type__n: z.string().exactOptional(),
      mode__n: z.string().exactOptional(),
      rf_role__n: z.string().exactOptional(),
      rf_channel__n: z.string().exactOptional(),
      rf_channel_frequency__n: z.string().exactOptional(),
      rf_channel_frequency__lte: z.string().exactOptional(),
      rf_channel_frequency__lt: z.string().exactOptional(),
      rf_channel_frequency__gte: z.string().exactOptional(),
      rf_channel_frequency__gt: z.string().exactOptional(),
      rf_channel_width__n: z.string().exactOptional(),
      rf_channel_width__lte: z.string().exactOptional(),
      rf_channel_width__lt: z.string().exactOptional(),
      rf_channel_width__gte: z.string().exactOptional(),
      rf_channel_width__gt: z.string().exactOptional(),
      tx_power__n: z.string().exactOptional(),
      tx_power__lte: z.string().exactOptional(),
      tx_power__lt: z.string().exactOptional(),
      tx_power__gte: z.string().exactOptional(),
      tx_power__gt: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      cable_end__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      location_id__n: z.string().exactOptional(),
      location__n: z.string().exactOptional(),
      rack_id__n: z.string().exactOptional(),
      rack__n: z.string().exactOptional(),
      virtual_chassis_id__n: z.string().exactOptional(),
      virtual_chassis__n: z.string().exactOptional(),
      module_id__n: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      parent_id__n: z.string().exactOptional(),
      bridge_id__n: z.string().exactOptional(),
      lag_id__n: z.string().exactOptional(),
      speed__n: z.string().exactOptional(),
      speed__lte: z.string().exactOptional(),
      speed__lt: z.string().exactOptional(),
      speed__gte: z.string().exactOptional(),
      speed__gt: z.string().exactOptional(),
      duplex__n: z.string().exactOptional(),
      mac_address__n: z.string().exactOptional(),
      mac_address__ic: z.string().exactOptional(),
      mac_address__nic: z.string().exactOptional(),
      mac_address__iew: z.string().exactOptional(),
      mac_address__niew: z.string().exactOptional(),
      mac_address__isw: z.string().exactOptional(),
      mac_address__nisw: z.string().exactOptional(),
      mac_address__ie: z.string().exactOptional(),
      mac_address__nie: z.string().exactOptional(),
      wwn__n: z.string().exactOptional(),
      wwn__ic: z.string().exactOptional(),
      wwn__nic: z.string().exactOptional(),
      wwn__iew: z.string().exactOptional(),
      wwn__niew: z.string().exactOptional(),
      wwn__isw: z.string().exactOptional(),
      wwn__nisw: z.string().exactOptional(),
      wwn__ie: z.string().exactOptional(),
      wwn__nie: z.string().exactOptional(),
      vrf_id__n: z.string().exactOptional(),
      vrf__n: z.string().exactOptional(),
      vdc_id__n: z.string().exactOptional(),
      vdc_identifier__n: z.string().exactOptional(),
      vdc__n: z.string().exactOptional(),
      l2vpn_id__n: z.string().exactOptional(),
      l2vpn__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(InterfaceSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(InterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInterfacesId = os
  .route({ method: 'PUT', path: '/dcim/interfaces/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
      bridge: z.int().nullable().exactOptional(),
      cable: NestedCableSchema.exactOptional(),
      cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      connected_endpoints: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the type of connected object.\n',
          readOnly: true,
        })
        .exactOptional(),
      connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
      connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
      count_fhrp_groups: z.int().meta({ readOnly: true }).exactOptional(),
      count_ipaddresses: z.int().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      duplex: z.enum(['half', 'full', 'auto']).nullable().exactOptional(),
      enabled: z.boolean().exactOptional(),
      l2vpn_termination: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      lag: z.int().nullable().exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      link_peers: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the link termination model.\n',
          readOnly: true,
        })
        .exactOptional(),
      link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
      mac_address: z.string().nullable().exactOptional(),
      mark_connected: z
        .boolean()
        .meta({ description: 'Treat as if a cable is connected' })
        .exactOptional(),
      mgmt_only: z
        .boolean()
        .meta({ description: 'This interface is used only for out-of-band management' })
        .exactOptional(),
      mode: z.enum(['access', 'tagged', 'tagged-all']).exactOptional(),
      module: z.int().nullable().exactOptional(),
      mtu: z.int().min(1).max(65536).nullable().exactOptional(),
      name: z.string().min(1).max(64),
      parent: z.int().nullable().exactOptional(),
      poe_mode: z.enum(['pd', 'pse']).exactOptional(),
      poe_type: z
        .enum([
          'type1-ieee802.3af',
          'type2-ieee802.3at',
          'type2-ieee802.3az',
          'type3-ieee802.3bt',
          'type4-ieee802.3bt',
          'passive-24v-2pair',
          'passive-24v-4pair',
          'passive-48v-2pair',
          'passive-48v-4pair',
        ])
        .exactOptional(),
      rf_channel: z
        .enum([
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
        ])
        .exactOptional(),
      rf_channel_frequency: z.number().nullable().exactOptional(),
      rf_channel_width: z.number().nullable().exactOptional(),
      rf_role: z.enum(['ap', 'station']).exactOptional(),
      speed: z.int().min(0).max(2147483647).nullable().exactOptional(),
      tagged_vlans: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tx_power: z.int().min(0).max(127).nullable().exactOptional(),
      type: z.enum([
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
      untagged_vlan: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      vdcs: z.array(z.int()).refine((val) => new Set(val).size === val.length),
      vrf: z.int().nullable().exactOptional(),
      wireless_lans: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      wireless_link: z.int().nullable().exactOptional(),
      wwn: z.string().nullable().meta({ description: '64-bit World Wide Name' }).exactOptional(),
    }),
  )
  .output(InterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimInterfacesId = os
  .route({ method: 'DELETE', path: '/dcim/interfaces/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimInterfacesId = os
  .route({ method: 'PATCH', path: '/dcim/interfaces/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
      bridge: z.int().nullable().exactOptional(),
      cable: NestedCableSchema.exactOptional(),
      cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      connected_endpoints: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the type of connected object.\n',
          readOnly: true,
        })
        .exactOptional(),
      connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
      connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
      count_fhrp_groups: z.int().meta({ readOnly: true }).exactOptional(),
      count_ipaddresses: z.int().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      duplex: z.enum(['half', 'full', 'auto']).nullable().exactOptional(),
      enabled: z.boolean().exactOptional(),
      l2vpn_termination: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      lag: z.int().nullable().exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      link_peers: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the link termination model.\n',
          readOnly: true,
        })
        .exactOptional(),
      link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
      mac_address: z.string().nullable().exactOptional(),
      mark_connected: z
        .boolean()
        .meta({ description: 'Treat as if a cable is connected' })
        .exactOptional(),
      mgmt_only: z
        .boolean()
        .meta({ description: 'This interface is used only for out-of-band management' })
        .exactOptional(),
      mode: z.enum(['access', 'tagged', 'tagged-all']).exactOptional(),
      module: z.int().nullable().exactOptional(),
      mtu: z.int().min(1).max(65536).nullable().exactOptional(),
      name: z.string().min(1).max(64),
      parent: z.int().nullable().exactOptional(),
      poe_mode: z.enum(['pd', 'pse']).exactOptional(),
      poe_type: z
        .enum([
          'type1-ieee802.3af',
          'type2-ieee802.3at',
          'type2-ieee802.3az',
          'type3-ieee802.3bt',
          'type4-ieee802.3bt',
          'passive-24v-2pair',
          'passive-24v-4pair',
          'passive-48v-2pair',
          'passive-48v-4pair',
        ])
        .exactOptional(),
      rf_channel: z
        .enum([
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
        ])
        .exactOptional(),
      rf_channel_frequency: z.number().nullable().exactOptional(),
      rf_channel_width: z.number().nullable().exactOptional(),
      rf_role: z.enum(['ap', 'station']).exactOptional(),
      speed: z.int().min(0).max(2147483647).nullable().exactOptional(),
      tagged_vlans: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tx_power: z.int().min(0).max(127).nullable().exactOptional(),
      type: z.enum([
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
      untagged_vlan: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      vdcs: z.array(z.int()).refine((val) => new Set(val).size === val.length),
      vrf: z.int().nullable().exactOptional(),
      wireless_lans: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      wireless_link: z.int().nullable().exactOptional(),
      wwn: z.string().nullable().meta({ description: '64-bit World Wide Name' }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(InterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInventoryItemRoles = os
  .route({ method: 'GET', path: '/dcim/inventory-item-roles/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      color: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      slug__n: z.string().exactOptional(),
      slug__ic: z.string().exactOptional(),
      slug__nic: z.string().exactOptional(),
      slug__iew: z.string().exactOptional(),
      slug__niew: z.string().exactOptional(),
      slug__isw: z.string().exactOptional(),
      slug__nisw: z.string().exactOptional(),
      slug__ie: z.string().exactOptional(),
      slug__nie: z.string().exactOptional(),
      slug__empty: z.string().exactOptional(),
      color__n: z.string().exactOptional(),
      color__ic: z.string().exactOptional(),
      color__nic: z.string().exactOptional(),
      color__iew: z.string().exactOptional(),
      color__niew: z.string().exactOptional(),
      color__isw: z.string().exactOptional(),
      color__nisw: z.string().exactOptional(),
      color__ie: z.string().exactOptional(),
      color__nie: z.string().exactOptional(),
      color__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(InventoryItemRoleSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(InventoryItemRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInventoryItemRolesId = os
  .route({ method: 'PUT', path: '/dcim/inventory-item-roles/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      color: z
        .string()
        .regex(/^[0-9a-f]{6}$/)
        .min(1)
        .max(6)
        .exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      inventoryitem_count: z.int().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimInventoryItemRolesId = os
  .route({ method: 'PATCH', path: '/dcim/inventory-item-roles/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      color: z
        .string()
        .regex(/^[0-9a-f]{6}$/)
        .min(1)
        .max(6)
        .exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      inventoryitem_count: z.int().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(InventoryItemRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInventoryItemTemplates = os
  .route({ method: 'GET', path: '/dcim/inventory-item-templates/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      label: z.string().exactOptional(),
      part_id: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      devicetype_id: z.string().exactOptional(),
      parent_id: z.string().exactOptional(),
      manufacturer_id: z.string().exactOptional(),
      manufacturer: z.string().exactOptional(),
      role_id: z.string().exactOptional(),
      role: z.string().exactOptional(),
      component_type: z.string().exactOptional(),
      component_id: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      label__n: z.string().exactOptional(),
      label__ic: z.string().exactOptional(),
      label__nic: z.string().exactOptional(),
      label__iew: z.string().exactOptional(),
      label__niew: z.string().exactOptional(),
      label__isw: z.string().exactOptional(),
      label__nisw: z.string().exactOptional(),
      label__ie: z.string().exactOptional(),
      label__nie: z.string().exactOptional(),
      label__empty: z.string().exactOptional(),
      part_id__n: z.string().exactOptional(),
      part_id__ic: z.string().exactOptional(),
      part_id__nic: z.string().exactOptional(),
      part_id__iew: z.string().exactOptional(),
      part_id__niew: z.string().exactOptional(),
      part_id__isw: z.string().exactOptional(),
      part_id__nisw: z.string().exactOptional(),
      part_id__ie: z.string().exactOptional(),
      part_id__nie: z.string().exactOptional(),
      part_id__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      devicetype_id__n: z.string().exactOptional(),
      parent_id__n: z.string().exactOptional(),
      manufacturer_id__n: z.string().exactOptional(),
      manufacturer__n: z.string().exactOptional(),
      role_id__n: z.string().exactOptional(),
      role__n: z.string().exactOptional(),
      component_type__n: z.string().exactOptional(),
      component_id__n: z.string().exactOptional(),
      component_id__lte: z.string().exactOptional(),
      component_id__lt: z.string().exactOptional(),
      component_id__gte: z.string().exactOptional(),
      component_id__gt: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(InventoryItemTemplateSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(InventoryItemTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInventoryItemTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/inventory-item-templates/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _depth: z.int().meta({ readOnly: true }).exactOptional(),
      component: z.object({}).meta({ readOnly: true }).exactOptional(),
      component_id: z.int().min(0).max(9223372036854776000).nullable().exactOptional(),
      component_type: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_type: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      manufacturer: z.int().nullable().exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        }),
      parent: z.int().nullable().exactOptional(),
      part_id: z
        .string()
        .max(50)
        .meta({ description: 'Manufacturer-assigned part identifier' })
        .exactOptional(),
      role: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimInventoryItemTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/inventory-item-templates/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _depth: z.int().meta({ readOnly: true }).exactOptional(),
      component: z.object({}).meta({ readOnly: true }).exactOptional(),
      component_id: z.int().min(0).max(9223372036854776000).nullable().exactOptional(),
      component_type: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_type: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      manufacturer: z.int().nullable().exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        }),
      parent: z.int().nullable().exactOptional(),
      part_id: z
        .string()
        .max(50)
        .meta({ description: 'Manufacturer-assigned part identifier' })
        .exactOptional(),
      role: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(InventoryItemTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimInventoryItems = os
  .route({ method: 'GET', path: '/dcim/inventory-items/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      label: z.string().exactOptional(),
      part_id: z.string().exactOptional(),
      asset_tag: z.string().exactOptional(),
      discovered: z.string().exactOptional(),
      q: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      location_id: z.string().exactOptional(),
      location: z.string().exactOptional(),
      rack_id: z.string().exactOptional(),
      rack: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      device: z.string().exactOptional(),
      virtual_chassis_id: z.string().exactOptional(),
      virtual_chassis: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      parent_id: z.string().exactOptional(),
      manufacturer_id: z.string().exactOptional(),
      manufacturer: z.string().exactOptional(),
      role_id: z.string().exactOptional(),
      role: z.string().exactOptional(),
      component_type: z.string().exactOptional(),
      component_id: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      label__n: z.string().exactOptional(),
      label__ic: z.string().exactOptional(),
      label__nic: z.string().exactOptional(),
      label__iew: z.string().exactOptional(),
      label__niew: z.string().exactOptional(),
      label__isw: z.string().exactOptional(),
      label__nisw: z.string().exactOptional(),
      label__ie: z.string().exactOptional(),
      label__nie: z.string().exactOptional(),
      label__empty: z.string().exactOptional(),
      part_id__n: z.string().exactOptional(),
      part_id__ic: z.string().exactOptional(),
      part_id__nic: z.string().exactOptional(),
      part_id__iew: z.string().exactOptional(),
      part_id__niew: z.string().exactOptional(),
      part_id__isw: z.string().exactOptional(),
      part_id__nisw: z.string().exactOptional(),
      part_id__ie: z.string().exactOptional(),
      part_id__nie: z.string().exactOptional(),
      part_id__empty: z.string().exactOptional(),
      asset_tag__n: z.string().exactOptional(),
      asset_tag__ic: z.string().exactOptional(),
      asset_tag__nic: z.string().exactOptional(),
      asset_tag__iew: z.string().exactOptional(),
      asset_tag__niew: z.string().exactOptional(),
      asset_tag__isw: z.string().exactOptional(),
      asset_tag__nisw: z.string().exactOptional(),
      asset_tag__ie: z.string().exactOptional(),
      asset_tag__nie: z.string().exactOptional(),
      asset_tag__empty: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      location_id__n: z.string().exactOptional(),
      location__n: z.string().exactOptional(),
      rack_id__n: z.string().exactOptional(),
      rack__n: z.string().exactOptional(),
      device_id__n: z.string().exactOptional(),
      device__n: z.string().exactOptional(),
      virtual_chassis_id__n: z.string().exactOptional(),
      virtual_chassis__n: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      parent_id__n: z.string().exactOptional(),
      manufacturer_id__n: z.string().exactOptional(),
      manufacturer__n: z.string().exactOptional(),
      role_id__n: z.string().exactOptional(),
      role__n: z.string().exactOptional(),
      component_type__n: z.string().exactOptional(),
      component_id__n: z.string().exactOptional(),
      component_id__lte: z.string().exactOptional(),
      component_id__lt: z.string().exactOptional(),
      component_id__gte: z.string().exactOptional(),
      component_id__gt: z.string().exactOptional(),
      serial__n: z.string().exactOptional(),
      serial__ic: z.string().exactOptional(),
      serial__nic: z.string().exactOptional(),
      serial__iew: z.string().exactOptional(),
      serial__niew: z.string().exactOptional(),
      serial__isw: z.string().exactOptional(),
      serial__nisw: z.string().exactOptional(),
      serial__ie: z.string().exactOptional(),
      serial__nie: z.string().exactOptional(),
      serial__empty: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(InventoryItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimInventoryItemsId = os
  .route({ method: 'PUT', path: '/dcim/inventory-items/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _depth: z.int().meta({ readOnly: true }).exactOptional(),
      asset_tag: z
        .string()
        .max(50)
        .nullable()
        .meta({ description: 'A unique tag used to identify this item' })
        .exactOptional(),
      component: z.object({}).meta({ readOnly: true }).exactOptional(),
      component_id: z.int().min(0).max(9223372036854776000).nullable().exactOptional(),
      component_type: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      discovered: z
        .boolean()
        .meta({ description: 'This item was automatically discovered' })
        .exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      manufacturer: z.int().nullable().exactOptional(),
      name: z.string().min(1).max(64),
      parent: z.int().nullable().exactOptional(),
      part_id: z
        .string()
        .max(50)
        .meta({ description: 'Manufacturer-assigned part identifier' })
        .exactOptional(),
      role: z.int().nullable().exactOptional(),
      serial: z.string().max(50).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimInventoryItemsId = os
  .route({ method: 'PATCH', path: '/dcim/inventory-items/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _depth: z.int().meta({ readOnly: true }).exactOptional(),
      asset_tag: z
        .string()
        .max(50)
        .nullable()
        .meta({ description: 'A unique tag used to identify this item' })
        .exactOptional(),
      component: z.object({}).meta({ readOnly: true }).exactOptional(),
      component_id: z.int().min(0).max(9223372036854776000).nullable().exactOptional(),
      component_type: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      discovered: z
        .boolean()
        .meta({ description: 'This item was automatically discovered' })
        .exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      manufacturer: z.int().nullable().exactOptional(),
      name: z.string().min(1).max(64),
      parent: z.int().nullable().exactOptional(),
      part_id: z
        .string()
        .max(50)
        .meta({ description: 'Manufacturer-assigned part identifier' })
        .exactOptional(),
      role: z.int().nullable().exactOptional(),
      serial: z.string().max(50).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(InventoryItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimLocations = os
  .route({ method: 'GET', path: '/dcim/locations/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      status: z.string().exactOptional(),
      description: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      contact: z.string().exactOptional(),
      contact_role: z.string().exactOptional(),
      contact_group: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      slug__n: z.string().exactOptional(),
      slug__ic: z.string().exactOptional(),
      slug__nic: z.string().exactOptional(),
      slug__iew: z.string().exactOptional(),
      slug__niew: z.string().exactOptional(),
      slug__isw: z.string().exactOptional(),
      slug__nisw: z.string().exactOptional(),
      slug__ie: z.string().exactOptional(),
      slug__nie: z.string().exactOptional(),
      slug__empty: z.string().exactOptional(),
      status__n: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      contact__n: z.string().exactOptional(),
      contact_role__n: z.string().exactOptional(),
      contact_group__n: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      parent_id__n: z.string().exactOptional(),
      parent__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(LocationSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimLocationsId = os
  .route({ method: 'PUT', path: '/dcim/locations/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _depth: z.int().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_count: z.int().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      parent: z.int().nullable().exactOptional(),
      rack_count: z.int().meta({ readOnly: true }).exactOptional(),
      site: z.int(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      status: z
        .enum(['planned', 'staging', 'active', 'decommissioning', 'retired'])
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimLocationsId = os
  .route({ method: 'DELETE', path: '/dcim/locations/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimLocationsId = os
  .route({ method: 'PATCH', path: '/dcim/locations/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _depth: z.int().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_count: z.int().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      parent: z.int().nullable().exactOptional(),
      rack_count: z.int().meta({ readOnly: true }).exactOptional(),
      site: z.int(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      status: z
        .enum(['planned', 'staging', 'active', 'decommissioning', 'retired'])
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimManufacturers = os
  .route({ method: 'GET', path: '/dcim/manufacturers/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      contact: z.string().exactOptional(),
      contact_role: z.string().exactOptional(),
      contact_group: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      slug__n: z.string().exactOptional(),
      slug__ic: z.string().exactOptional(),
      slug__nic: z.string().exactOptional(),
      slug__iew: z.string().exactOptional(),
      slug__niew: z.string().exactOptional(),
      slug__isw: z.string().exactOptional(),
      slug__nisw: z.string().exactOptional(),
      slug__ie: z.string().exactOptional(),
      slug__nie: z.string().exactOptional(),
      slug__empty: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      contact__n: z.string().exactOptional(),
      contact_role__n: z.string().exactOptional(),
      contact_group__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ManufacturerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimManufacturersId = os
  .route({ method: 'PUT', path: '/dcim/manufacturers/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      devicetype_count: z.int().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      inventoryitem_count: z.int().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      platform_count: z.int().meta({ readOnly: true }).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimManufacturersId = os
  .route({ method: 'PATCH', path: '/dcim/manufacturers/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      devicetype_count: z.int().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      inventoryitem_count: z.int().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      platform_count: z.int().meta({ readOnly: true }).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ManufacturerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimModuleBayTemplates = os
  .route({ method: 'GET', path: '/dcim/module-bay-templates/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      devicetype_id__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(ModuleBayTemplateSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ModuleBayTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimModuleBayTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/module-bay-templates/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_type: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        }),
      position: z
        .string()
        .max(30)
        .meta({ description: 'Identifier to reference when renaming installed components' })
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimModuleBayTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/module-bay-templates/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_type: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        }),
      position: z
        .string()
        .max(30)
        .meta({ description: 'Identifier to reference when renaming installed components' })
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ModuleBayTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimModuleBays = os
  .route({ method: 'GET', path: '/dcim/module-bays/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      label: z.string().exactOptional(),
      description: z.string().exactOptional(),
      q: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      location_id: z.string().exactOptional(),
      location: z.string().exactOptional(),
      rack_id: z.string().exactOptional(),
      rack: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      device: z.string().exactOptional(),
      virtual_chassis_id: z.string().exactOptional(),
      virtual_chassis: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      label__n: z.string().exactOptional(),
      label__ic: z.string().exactOptional(),
      label__nic: z.string().exactOptional(),
      label__iew: z.string().exactOptional(),
      label__niew: z.string().exactOptional(),
      label__isw: z.string().exactOptional(),
      label__nisw: z.string().exactOptional(),
      label__ie: z.string().exactOptional(),
      label__nie: z.string().exactOptional(),
      label__empty: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      location_id__n: z.string().exactOptional(),
      location__n: z.string().exactOptional(),
      rack_id__n: z.string().exactOptional(),
      rack__n: z.string().exactOptional(),
      device_id__n: z.string().exactOptional(),
      device__n: z.string().exactOptional(),
      virtual_chassis_id__n: z.string().exactOptional(),
      virtual_chassis__n: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(ModuleBaySchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ModuleBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimModuleBaysId = os
  .route({ method: 'PUT', path: '/dcim/module-bays/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      installed_module: z.int(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(64),
      position: z
        .string()
        .max(30)
        .meta({ description: 'Identifier to reference when renaming installed components' })
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ModuleBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimModuleBaysId = os
  .route({ method: 'DELETE', path: '/dcim/module-bays/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimModuleBaysId = os
  .route({ method: 'PATCH', path: '/dcim/module-bays/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      installed_module: z.int(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(64),
      position: z
        .string()
        .max(30)
        .meta({ description: 'Identifier to reference when renaming installed components' })
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ModuleBaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimModuleTypes = os
  .route({ method: 'GET', path: '/dcim/module-types/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      model: z.string().exactOptional(),
      part_number: z.string().exactOptional(),
      weight: z.string().exactOptional(),
      weight_unit: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      manufacturer_id: z.string().exactOptional(),
      manufacturer: z.string().exactOptional(),
      console_ports: z.string().exactOptional(),
      console_server_ports: z.string().exactOptional(),
      power_ports: z.string().exactOptional(),
      power_outlets: z.string().exactOptional(),
      interfaces: z.string().exactOptional(),
      pass_through_ports: z.string().exactOptional(),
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
      model__empty: z.string().exactOptional(),
      part_number__n: z.string().exactOptional(),
      part_number__ic: z.string().exactOptional(),
      part_number__nic: z.string().exactOptional(),
      part_number__iew: z.string().exactOptional(),
      part_number__niew: z.string().exactOptional(),
      part_number__isw: z.string().exactOptional(),
      part_number__nisw: z.string().exactOptional(),
      part_number__ie: z.string().exactOptional(),
      part_number__nie: z.string().exactOptional(),
      part_number__empty: z.string().exactOptional(),
      weight__n: z.string().exactOptional(),
      weight__lte: z.string().exactOptional(),
      weight__lt: z.string().exactOptional(),
      weight__gte: z.string().exactOptional(),
      weight__gt: z.string().exactOptional(),
      weight_unit__n: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      manufacturer_id__n: z.string().exactOptional(),
      manufacturer__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(ModuleTypeSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ModuleTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimModuleTypesId = os
  .route({ method: 'PUT', path: '/dcim/module-types/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      manufacturer: z.int(),
      model: z.string().min(1).max(100),
      part_number: z
        .string()
        .max(50)
        .meta({ description: 'Discrete part number (optional)' })
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      weight: z.number().nullable().exactOptional(),
      weight_unit: z.enum(['kg', 'g', 'lb', 'oz']).exactOptional(),
    }),
  )
  .output(ModuleTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimModuleTypesId = os
  .route({ method: 'DELETE', path: '/dcim/module-types/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimModuleTypesId = os
  .route({ method: 'PATCH', path: '/dcim/module-types/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      manufacturer: z.int(),
      model: z.string().min(1).max(100),
      part_number: z
        .string()
        .max(50)
        .meta({ description: 'Discrete part number (optional)' })
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      weight: z.number().nullable().exactOptional(),
      weight_unit: z.enum(['kg', 'g', 'lb', 'oz']).exactOptional(),
    }),
  )
  .output(ModuleTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimModules = os
  .route({ method: 'GET', path: '/dcim/modules/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      status: z.string().exactOptional(),
      asset_tag: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      manufacturer_id: z.string().exactOptional(),
      manufacturer: z.string().exactOptional(),
      module_type_id: z.string().exactOptional(),
      module_type: z.string().exactOptional(),
      module_bay_id: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      serial: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      status__n: z.string().exactOptional(),
      asset_tag__n: z.string().exactOptional(),
      asset_tag__ic: z.string().exactOptional(),
      asset_tag__nic: z.string().exactOptional(),
      asset_tag__iew: z.string().exactOptional(),
      asset_tag__niew: z.string().exactOptional(),
      asset_tag__isw: z.string().exactOptional(),
      asset_tag__nisw: z.string().exactOptional(),
      asset_tag__ie: z.string().exactOptional(),
      asset_tag__nie: z.string().exactOptional(),
      asset_tag__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      manufacturer_id__n: z.string().exactOptional(),
      manufacturer__n: z.string().exactOptional(),
      module_type_id__n: z.string().exactOptional(),
      module_type__n: z.string().exactOptional(),
      module_bay_id__n: z.string().exactOptional(),
      device_id__n: z.string().exactOptional(),
      serial__n: z.string().exactOptional(),
      serial__ic: z.string().exactOptional(),
      serial__nic: z.string().exactOptional(),
      serial__iew: z.string().exactOptional(),
      serial__niew: z.string().exactOptional(),
      serial__isw: z.string().exactOptional(),
      serial__nisw: z.string().exactOptional(),
      serial__ie: z.string().exactOptional(),
      serial__nie: z.string().exactOptional(),
      serial__empty: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(ModuleSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ModuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimModulesId = os
  .route({ method: 'PUT', path: '/dcim/modules/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      asset_tag: z
        .string()
        .max(50)
        .nullable()
        .meta({ description: 'A unique tag used to identify this device' })
        .exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      module_bay: z.int(),
      module_type: z.int(),
      serial: z.string().max(50).exactOptional(),
      status: z
        .enum(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning'])
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ModuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimModulesId = os
  .route({ method: 'DELETE', path: '/dcim/modules/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimModulesId = os
  .route({ method: 'PATCH', path: '/dcim/modules/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      asset_tag: z
        .string()
        .max(50)
        .nullable()
        .meta({ description: 'A unique tag used to identify this device' })
        .exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      module_bay: z.int(),
      module_type: z.int(),
      serial: z.string().max(50).exactOptional(),
      status: z
        .enum(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning'])
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ModuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPlatforms = os
  .route({ method: 'GET', path: '/dcim/platforms/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      napalm_driver: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      slug__n: z.string().exactOptional(),
      slug__ic: z.string().exactOptional(),
      slug__nic: z.string().exactOptional(),
      slug__iew: z.string().exactOptional(),
      slug__niew: z.string().exactOptional(),
      slug__isw: z.string().exactOptional(),
      slug__nisw: z.string().exactOptional(),
      slug__ie: z.string().exactOptional(),
      slug__nie: z.string().exactOptional(),
      slug__empty: z.string().exactOptional(),
      napalm_driver__n: z.string().exactOptional(),
      napalm_driver__ic: z.string().exactOptional(),
      napalm_driver__nic: z.string().exactOptional(),
      napalm_driver__iew: z.string().exactOptional(),
      napalm_driver__niew: z.string().exactOptional(),
      napalm_driver__isw: z.string().exactOptional(),
      napalm_driver__nisw: z.string().exactOptional(),
      napalm_driver__ie: z.string().exactOptional(),
      napalm_driver__nie: z.string().exactOptional(),
      napalm_driver__empty: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      manufacturer_id__n: z.string().exactOptional(),
      manufacturer__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PlatformSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPlatformsId = os
  .route({ method: 'PUT', path: '/dcim/platforms/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_count: z.int().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      manufacturer: z
        .int()
        .nullable()
        .meta({
          description: 'Optionally limit this platform to devices of a certain manufacturer',
        })
        .exactOptional(),
      name: z.string().min(1).max(100),
      napalm_args: z
        .object({})
        .nullable()
        .meta({
          description:
            'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
        })
        .exactOptional(),
      napalm_driver: z
        .string()
        .max(50)
        .meta({ description: 'The name of the NAPALM driver to use when interacting with devices' })
        .exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(PlatformSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPlatformsId = os
  .route({ method: 'DELETE', path: '/dcim/platforms/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPlatformsId = os
  .route({ method: 'PATCH', path: '/dcim/platforms/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_count: z.int().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      manufacturer: z
        .int()
        .nullable()
        .meta({
          description: 'Optionally limit this platform to devices of a certain manufacturer',
        })
        .exactOptional(),
      name: z.string().min(1).max(100),
      napalm_args: z
        .object({})
        .nullable()
        .meta({
          description:
            'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
        })
        .exactOptional(),
      napalm_driver: z
        .string()
        .max(50)
        .meta({ description: 'The name of the NAPALM driver to use when interacting with devices' })
        .exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(PlatformSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerFeeds = os
  .route({ method: 'GET', path: '/dcim/power-feeds/', tags: ['dcim'] })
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
      cable_end: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      cabled: z.string().exactOptional(),
      occupied: z.string().exactOptional(),
      connected: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      power_panel_id: z.string().exactOptional(),
      rack_id: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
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
      cable_end__n: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      power_panel_id__n: z.string().exactOptional(),
      rack_id__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PowerFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerFeedsId = os
  .route({ method: 'PUT', path: '/dcim/power-feeds/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
      amperage: z.int().min(1).max(32767).exactOptional(),
      cable: NestedCableSchema.exactOptional(),
      cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      comments: z.string().exactOptional(),
      connected_endpoints: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the type of connected object.\n',
          readOnly: true,
        })
        .exactOptional(),
      connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
      connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      link_peers: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the link termination model.\n',
          readOnly: true,
        })
        .exactOptional(),
      link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
      mark_connected: z
        .boolean()
        .meta({ description: 'Treat as if a cable is connected' })
        .exactOptional(),
      max_utilization: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'Maximum permissible draw (percentage)' })
        .exactOptional(),
      name: z.string().min(1).max(100),
      phase: z.enum(['single-phase', 'three-phase']).exactOptional(),
      power_panel: z.int(),
      rack: z.int().nullable().exactOptional(),
      status: z.enum(['offline', 'active', 'planned', 'failed']).exactOptional(),
      supply: z.enum(['ac', 'dc']).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      type: z.enum(['primary', 'redundant']).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      voltage: z.int().min(-32768).max(32767).exactOptional(),
    }),
  )
  .output(PowerFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPowerFeedsId = os
  .route({ method: 'DELETE', path: '/dcim/power-feeds/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerFeedsId = os
  .route({ method: 'PATCH', path: '/dcim/power-feeds/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
      amperage: z.int().min(1).max(32767).exactOptional(),
      cable: NestedCableSchema.exactOptional(),
      cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      comments: z.string().exactOptional(),
      connected_endpoints: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the type of connected object.\n',
          readOnly: true,
        })
        .exactOptional(),
      connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
      connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      link_peers: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the link termination model.\n',
          readOnly: true,
        })
        .exactOptional(),
      link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
      mark_connected: z
        .boolean()
        .meta({ description: 'Treat as if a cable is connected' })
        .exactOptional(),
      max_utilization: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'Maximum permissible draw (percentage)' })
        .exactOptional(),
      name: z.string().min(1).max(100),
      phase: z.enum(['single-phase', 'three-phase']).exactOptional(),
      power_panel: z.int(),
      rack: z.int().nullable().exactOptional(),
      status: z.enum(['offline', 'active', 'planned', 'failed']).exactOptional(),
      supply: z.enum(['ac', 'dc']).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      type: z.enum(['primary', 'redundant']).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      voltage: z.int().min(-32768).max(32767).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PowerFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerOutletTemplates = os
  .route({ method: 'GET', path: '/dcim/power-outlet-templates/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      type: z.string().exactOptional(),
      feed_leg: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      devicetype_id: z.string().exactOptional(),
      moduletype_id: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
      feed_leg__n: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      devicetype_id__n: z.string().exactOptional(),
      moduletype_id__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PowerOutletTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerOutletTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/power-outlet-templates/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_type: z.int().nullable().exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      feed_leg: z
        .enum(['A', 'B', 'C'])
        .meta({ description: 'Phase (for three-phase feeds)' })
        .exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      module_type: z.int().nullable().exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        }),
      power_port: z.int().nullable().exactOptional(),
      type: z
        .enum([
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
        ])
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerOutletTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/power-outlet-templates/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_type: z.int().nullable().exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      feed_leg: z
        .enum(['A', 'B', 'C'])
        .meta({ description: 'Phase (for three-phase feeds)' })
        .exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      module_type: z.int().nullable().exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        }),
      power_port: z.int().nullable().exactOptional(),
      type: z
        .enum([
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
        ])
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(PowerOutletTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerOutlets = os
  .route({ method: 'GET', path: '/dcim/power-outlets/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      label: z.string().exactOptional(),
      feed_leg: z.string().exactOptional(),
      description: z.string().exactOptional(),
      cable_end: z.string().exactOptional(),
      q: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      location_id: z.string().exactOptional(),
      location: z.string().exactOptional(),
      rack_id: z.string().exactOptional(),
      rack: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      device: z.string().exactOptional(),
      virtual_chassis_id: z.string().exactOptional(),
      virtual_chassis: z.string().exactOptional(),
      module_id: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      cabled: z.string().exactOptional(),
      occupied: z.string().exactOptional(),
      connected: z.string().exactOptional(),
      type: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      label__n: z.string().exactOptional(),
      label__ic: z.string().exactOptional(),
      label__nic: z.string().exactOptional(),
      label__iew: z.string().exactOptional(),
      label__niew: z.string().exactOptional(),
      label__isw: z.string().exactOptional(),
      label__nisw: z.string().exactOptional(),
      label__ie: z.string().exactOptional(),
      label__nie: z.string().exactOptional(),
      label__empty: z.string().exactOptional(),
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
      description__empty: z.string().exactOptional(),
      cable_end__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      location_id__n: z.string().exactOptional(),
      location__n: z.string().exactOptional(),
      rack_id__n: z.string().exactOptional(),
      rack__n: z.string().exactOptional(),
      device_id__n: z.string().exactOptional(),
      device__n: z.string().exactOptional(),
      virtual_chassis_id__n: z.string().exactOptional(),
      virtual_chassis__n: z.string().exactOptional(),
      module_id__n: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PowerOutletSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerOutletsId = os
  .route({ method: 'PUT', path: '/dcim/power-outlets/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
      cable: NestedCableSchema.exactOptional(),
      cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      connected_endpoints: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the type of connected object.\n',
          readOnly: true,
        })
        .exactOptional(),
      connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
      connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      feed_leg: z
        .enum(['A', 'B', 'C'])
        .meta({ description: 'Phase (for three-phase feeds)' })
        .exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      link_peers: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the link termination model.\n',
          readOnly: true,
        })
        .exactOptional(),
      link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
      mark_connected: z
        .boolean()
        .meta({ description: 'Treat as if a cable is connected' })
        .exactOptional(),
      module: z.int().nullable().exactOptional(),
      name: z.string().min(1).max(64),
      power_port: z.int().nullable().exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      type: z
        .enum([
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
        ])
        .meta({ description: 'Physical port type' })
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerOutletsId = os
  .route({ method: 'PATCH', path: '/dcim/power-outlets/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
      cable: NestedCableSchema.exactOptional(),
      cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      connected_endpoints: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the type of connected object.\n',
          readOnly: true,
        })
        .exactOptional(),
      connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
      connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      feed_leg: z
        .enum(['A', 'B', 'C'])
        .meta({ description: 'Phase (for three-phase feeds)' })
        .exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      link_peers: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the link termination model.\n',
          readOnly: true,
        })
        .exactOptional(),
      link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
      mark_connected: z
        .boolean()
        .meta({ description: 'Treat as if a cable is connected' })
        .exactOptional(),
      module: z.int().nullable().exactOptional(),
      name: z.string().min(1).max(64),
      power_port: z.int().nullable().exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      type: z
        .enum([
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
        ])
        .meta({ description: 'Physical port type' })
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PowerOutletSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerPanels = os
  .route({ method: 'GET', path: '/dcim/power-panels/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      contact: z.string().exactOptional(),
      contact_role: z.string().exactOptional(),
      contact_group: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      location_id: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      contact__n: z.string().exactOptional(),
      contact_role__n: z.string().exactOptional(),
      contact_group__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      location_id__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PowerPanelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerPanelsId = os
  .route({ method: 'PUT', path: '/dcim/power-panels/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      location: z.int().nullable().exactOptional(),
      name: z.string().min(1).max(100),
      powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
      site: z.int(),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(PowerPanelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPowerPanelsId = os
  .route({ method: 'DELETE', path: '/dcim/power-panels/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerPanelsId = os
  .route({ method: 'PATCH', path: '/dcim/power-panels/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      location: z.int().nullable().exactOptional(),
      name: z.string().min(1).max(100),
      powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
      site: z.int(),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(PowerPanelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerPortTemplates = os
  .route({ method: 'GET', path: '/dcim/power-port-templates/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      type: z.string().exactOptional(),
      maximum_draw: z.string().exactOptional(),
      allocated_draw: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      devicetype_id: z.string().exactOptional(),
      moduletype_id: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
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
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      devicetype_id__n: z.string().exactOptional(),
      moduletype_id__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PowerPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerPortTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/power-port-templates/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      allocated_draw: z
        .int()
        .min(1)
        .max(32767)
        .nullable()
        .meta({ description: 'Allocated power draw (watts)' })
        .exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_type: z.int().nullable().exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      maximum_draw: z
        .int()
        .min(1)
        .max(32767)
        .nullable()
        .meta({ description: 'Maximum power draw (watts)' })
        .exactOptional(),
      module_type: z.int().nullable().exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        }),
      type: z
        .enum([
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
        ])
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerPortTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/power-port-templates/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      allocated_draw: z
        .int()
        .min(1)
        .max(32767)
        .nullable()
        .meta({ description: 'Allocated power draw (watts)' })
        .exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_type: z.int().nullable().exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      maximum_draw: z
        .int()
        .min(1)
        .max(32767)
        .nullable()
        .meta({ description: 'Maximum power draw (watts)' })
        .exactOptional(),
      module_type: z.int().nullable().exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        }),
      type: z
        .enum([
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
        ])
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(PowerPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimPowerPorts = os
  .route({ method: 'GET', path: '/dcim/power-ports/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      label: z.string().exactOptional(),
      maximum_draw: z.string().exactOptional(),
      allocated_draw: z.string().exactOptional(),
      description: z.string().exactOptional(),
      cable_end: z.string().exactOptional(),
      q: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      location_id: z.string().exactOptional(),
      location: z.string().exactOptional(),
      rack_id: z.string().exactOptional(),
      rack: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      device: z.string().exactOptional(),
      virtual_chassis_id: z.string().exactOptional(),
      virtual_chassis: z.string().exactOptional(),
      module_id: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      cabled: z.string().exactOptional(),
      occupied: z.string().exactOptional(),
      connected: z.string().exactOptional(),
      type: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      label__n: z.string().exactOptional(),
      label__ic: z.string().exactOptional(),
      label__nic: z.string().exactOptional(),
      label__iew: z.string().exactOptional(),
      label__niew: z.string().exactOptional(),
      label__isw: z.string().exactOptional(),
      label__nisw: z.string().exactOptional(),
      label__ie: z.string().exactOptional(),
      label__nie: z.string().exactOptional(),
      label__empty: z.string().exactOptional(),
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
      description__empty: z.string().exactOptional(),
      cable_end__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      location_id__n: z.string().exactOptional(),
      location__n: z.string().exactOptional(),
      rack_id__n: z.string().exactOptional(),
      rack__n: z.string().exactOptional(),
      device_id__n: z.string().exactOptional(),
      device__n: z.string().exactOptional(),
      virtual_chassis_id__n: z.string().exactOptional(),
      virtual_chassis__n: z.string().exactOptional(),
      module_id__n: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PowerPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimPowerPortsId = os
  .route({ method: 'PUT', path: '/dcim/power-ports/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
      allocated_draw: z
        .int()
        .min(1)
        .max(32767)
        .nullable()
        .meta({ description: 'Allocated power draw (watts)' })
        .exactOptional(),
      cable: NestedCableSchema.exactOptional(),
      cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      connected_endpoints: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the type of connected object.\n',
          readOnly: true,
        })
        .exactOptional(),
      connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
      connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      link_peers: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the link termination model.\n',
          readOnly: true,
        })
        .exactOptional(),
      link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
      mark_connected: z
        .boolean()
        .meta({ description: 'Treat as if a cable is connected' })
        .exactOptional(),
      maximum_draw: z
        .int()
        .min(1)
        .max(32767)
        .nullable()
        .meta({ description: 'Maximum power draw (watts)' })
        .exactOptional(),
      module: z.int().nullable().exactOptional(),
      name: z.string().min(1).max(64),
      tags: z.array(NestedTagSchema).exactOptional(),
      type: z
        .enum([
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
        ])
        .meta({ description: 'Physical port type' })
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(PowerPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimPowerPortsId = os
  .route({ method: 'DELETE', path: '/dcim/power-ports/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimPowerPortsId = os
  .route({ method: 'PATCH', path: '/dcim/power-ports/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
      allocated_draw: z
        .int()
        .min(1)
        .max(32767)
        .nullable()
        .meta({ description: 'Allocated power draw (watts)' })
        .exactOptional(),
      cable: NestedCableSchema.exactOptional(),
      cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      connected_endpoints: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the type of connected object.\n',
          readOnly: true,
        })
        .exactOptional(),
      connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
      connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      link_peers: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the link termination model.\n',
          readOnly: true,
        })
        .exactOptional(),
      link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
      mark_connected: z
        .boolean()
        .meta({ description: 'Treat as if a cable is connected' })
        .exactOptional(),
      maximum_draw: z
        .int()
        .min(1)
        .max(32767)
        .nullable()
        .meta({ description: 'Maximum power draw (watts)' })
        .exactOptional(),
      module: z.int().nullable().exactOptional(),
      name: z.string().min(1).max(64),
      tags: z.array(NestedTagSchema).exactOptional(),
      type: z
        .enum([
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
        ])
        .meta({ description: 'Physical port type' })
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PowerPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRackReservations = os
  .route({ method: 'GET', path: '/dcim/rack-reservations/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      created: z.string().exactOptional(),
      description: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      rack_id: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      location_id: z.string().exactOptional(),
      location: z.string().exactOptional(),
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
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      rack_id__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      location_id__n: z.string().exactOptional(),
      location__n: z.string().exactOptional(),
      user_id__n: z.string().exactOptional(),
      user__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(RackReservationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRackReservationsId = os
  .route({ method: 'PUT', path: '/dcim/rack-reservations/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().min(1).max(200),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      rack: z.int(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      units: z.array(z.int().min(0).max(32767)),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      user: z.int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRackReservationsId = os
  .route({ method: 'PATCH', path: '/dcim/rack-reservations/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().min(1).max(200),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      rack: z.int(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      units: z.array(z.int().min(0).max(32767)),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      user: z.int(),
    }),
  )
  .output(RackReservationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRackRoles = os
  .route({ method: 'GET', path: '/dcim/rack-roles/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      color: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      slug__n: z.string().exactOptional(),
      slug__ic: z.string().exactOptional(),
      slug__nic: z.string().exactOptional(),
      slug__iew: z.string().exactOptional(),
      slug__niew: z.string().exactOptional(),
      slug__isw: z.string().exactOptional(),
      slug__nisw: z.string().exactOptional(),
      slug__ie: z.string().exactOptional(),
      slug__nie: z.string().exactOptional(),
      slug__empty: z.string().exactOptional(),
      color__n: z.string().exactOptional(),
      color__ic: z.string().exactOptional(),
      color__nic: z.string().exactOptional(),
      color__iew: z.string().exactOptional(),
      color__niew: z.string().exactOptional(),
      color__isw: z.string().exactOptional(),
      color__nisw: z.string().exactOptional(),
      color__ie: z.string().exactOptional(),
      color__nie: z.string().exactOptional(),
      color__empty: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(RackRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRackRolesId = os
  .route({ method: 'PUT', path: '/dcim/rack-roles/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      color: z
        .string()
        .regex(/^[0-9a-f]{6}$/)
        .min(1)
        .max(6)
        .exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      rack_count: z.int().meta({ readOnly: true }).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(RackRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRackRolesId = os
  .route({ method: 'DELETE', path: '/dcim/rack-roles/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRackRolesId = os
  .route({ method: 'PATCH', path: '/dcim/rack-roles/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      color: z
        .string()
        .regex(/^[0-9a-f]{6}$/)
        .min(1)
        .max(6)
        .exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      rack_count: z.int().meta({ readOnly: true }).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(RackRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRacks = os
  .route({ method: 'GET', path: '/dcim/racks/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      facility_id: z.string().exactOptional(),
      asset_tag: z.string().exactOptional(),
      u_height: z.string().exactOptional(),
      desc_units: z.string().exactOptional(),
      outer_width: z.string().exactOptional(),
      outer_depth: z.string().exactOptional(),
      outer_unit: z.string().exactOptional(),
      mounting_depth: z.string().exactOptional(),
      weight: z.string().exactOptional(),
      max_weight: z.string().exactOptional(),
      weight_unit: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      contact: z.string().exactOptional(),
      contact_role: z.string().exactOptional(),
      contact_group: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      location_id: z.string().exactOptional(),
      location: z.string().exactOptional(),
      status: z.string().exactOptional(),
      type: z.string().exactOptional(),
      width: z.string().exactOptional(),
      role_id: z.string().exactOptional(),
      role: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      facility_id__n: z.string().exactOptional(),
      facility_id__ic: z.string().exactOptional(),
      facility_id__nic: z.string().exactOptional(),
      facility_id__iew: z.string().exactOptional(),
      facility_id__niew: z.string().exactOptional(),
      facility_id__isw: z.string().exactOptional(),
      facility_id__nisw: z.string().exactOptional(),
      facility_id__ie: z.string().exactOptional(),
      facility_id__nie: z.string().exactOptional(),
      facility_id__empty: z.string().exactOptional(),
      asset_tag__n: z.string().exactOptional(),
      asset_tag__ic: z.string().exactOptional(),
      asset_tag__nic: z.string().exactOptional(),
      asset_tag__iew: z.string().exactOptional(),
      asset_tag__niew: z.string().exactOptional(),
      asset_tag__isw: z.string().exactOptional(),
      asset_tag__nisw: z.string().exactOptional(),
      asset_tag__ie: z.string().exactOptional(),
      asset_tag__nie: z.string().exactOptional(),
      asset_tag__empty: z.string().exactOptional(),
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
      mounting_depth__n: z.string().exactOptional(),
      mounting_depth__lte: z.string().exactOptional(),
      mounting_depth__lt: z.string().exactOptional(),
      mounting_depth__gte: z.string().exactOptional(),
      mounting_depth__gt: z.string().exactOptional(),
      weight__n: z.string().exactOptional(),
      weight__lte: z.string().exactOptional(),
      weight__lt: z.string().exactOptional(),
      weight__gte: z.string().exactOptional(),
      weight__gt: z.string().exactOptional(),
      max_weight__n: z.string().exactOptional(),
      max_weight__lte: z.string().exactOptional(),
      max_weight__lt: z.string().exactOptional(),
      max_weight__gte: z.string().exactOptional(),
      max_weight__gt: z.string().exactOptional(),
      weight_unit__n: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      contact__n: z.string().exactOptional(),
      contact_role__n: z.string().exactOptional(),
      contact_group__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      location_id__n: z.string().exactOptional(),
      location__n: z.string().exactOptional(),
      status__n: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
      width__n: z.string().exactOptional(),
      role_id__n: z.string().exactOptional(),
      role__n: z.string().exactOptional(),
      serial__n: z.string().exactOptional(),
      serial__ic: z.string().exactOptional(),
      serial__nic: z.string().exactOptional(),
      serial__iew: z.string().exactOptional(),
      serial__niew: z.string().exactOptional(),
      serial__isw: z.string().exactOptional(),
      serial__nisw: z.string().exactOptional(),
      serial__ie: z.string().exactOptional(),
      serial__nie: z.string().exactOptional(),
      serial__empty: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(RackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRacksId = os
  .route({ method: 'PUT', path: '/dcim/racks/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      asset_tag: z
        .string()
        .max(50)
        .nullable()
        .meta({ description: 'A unique tag used to identify this rack' })
        .exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      desc_units: z
        .boolean()
        .meta({ description: 'Units are numbered top-to-bottom' })
        .exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_count: z.int().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      facility_id: z.string().max(50).nullable().exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      location: z.int().nullable().exactOptional(),
      max_weight: z
        .int()
        .min(0)
        .max(2147483647)
        .nullable()
        .meta({ description: 'Maximum load capacity for the rack' })
        .exactOptional(),
      mounting_depth: z
        .int()
        .min(0)
        .max(32767)
        .nullable()
        .meta({
          description:
            'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
        })
        .exactOptional(),
      name: z.string().min(1).max(100),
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
      status: z.enum(['reserved', 'available', 'planned', 'active', 'deprecated']).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      type: z
        .enum([
          '2-post-frame',
          '4-post-frame',
          '4-post-cabinet',
          'wall-frame',
          'wall-frame-vertical',
          'wall-cabinet',
          'wall-cabinet-vertical',
        ])
        .exactOptional(),
      u_height: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'Height in rack units' })
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      weight: z.number().nullable().exactOptional(),
      weight_unit: z.enum(['kg', 'g', 'lb', 'oz']).exactOptional(),
      width: z
        .union([z.literal(10), z.literal(19), z.literal(21), z.literal(23)])
        .meta({ description: 'Rail-to-rail width' })
        .exactOptional(),
    }),
  )
  .output(RackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRacksId = os
  .route({ method: 'DELETE', path: '/dcim/racks/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRacksId = os
  .route({ method: 'PATCH', path: '/dcim/racks/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      asset_tag: z
        .string()
        .max(50)
        .nullable()
        .meta({ description: 'A unique tag used to identify this rack' })
        .exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      desc_units: z
        .boolean()
        .meta({ description: 'Units are numbered top-to-bottom' })
        .exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_count: z.int().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      facility_id: z.string().max(50).nullable().exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      location: z.int().nullable().exactOptional(),
      max_weight: z
        .int()
        .min(0)
        .max(2147483647)
        .nullable()
        .meta({ description: 'Maximum load capacity for the rack' })
        .exactOptional(),
      mounting_depth: z
        .int()
        .min(0)
        .max(32767)
        .nullable()
        .meta({
          description:
            'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
        })
        .exactOptional(),
      name: z.string().min(1).max(100),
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
      status: z.enum(['reserved', 'available', 'planned', 'active', 'deprecated']).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      type: z
        .enum([
          '2-post-frame',
          '4-post-frame',
          '4-post-cabinet',
          'wall-frame',
          'wall-frame-vertical',
          'wall-cabinet',
          'wall-cabinet-vertical',
        ])
        .exactOptional(),
      u_height: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'Height in rack units' })
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      weight: z.number().nullable().exactOptional(),
      weight_unit: z.enum(['kg', 'g', 'lb', 'oz']).exactOptional(),
      width: z
        .union([z.literal(10), z.literal(19), z.literal(21), z.literal(23)])
        .meta({ description: 'Rail-to-rail width' })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      q: z.string().min(1).exactOptional(),
      face: z.enum(['front', 'rear']).default('front').exactOptional(),
      render: z.enum(['json', 'svg']).default('json').exactOptional(),
      unit_width: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(220)
        .exactOptional(),
      unit_height: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(22)
        .exactOptional(),
      legend_width: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(30)
        .exactOptional(),
      margin_width: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(15)
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      expand_devices: z.stringbool().default(true).exactOptional(),
      include_images: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(z.array(RackUnitSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRearPortTemplates = os
  .route({ method: 'GET', path: '/dcim/rear-port-templates/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      type: z.string().exactOptional(),
      color: z.string().exactOptional(),
      positions: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      devicetype_id: z.string().exactOptional(),
      moduletype_id: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
      color__n: z.string().exactOptional(),
      color__ic: z.string().exactOptional(),
      color__nic: z.string().exactOptional(),
      color__iew: z.string().exactOptional(),
      color__niew: z.string().exactOptional(),
      color__isw: z.string().exactOptional(),
      color__nisw: z.string().exactOptional(),
      color__ie: z.string().exactOptional(),
      color__nie: z.string().exactOptional(),
      color__empty: z.string().exactOptional(),
      positions__n: z.string().exactOptional(),
      positions__lte: z.string().exactOptional(),
      positions__lt: z.string().exactOptional(),
      positions__gte: z.string().exactOptional(),
      positions__gt: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      devicetype_id__n: z.string().exactOptional(),
      moduletype_id__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(RearPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRearPortTemplatesId = os
  .route({ method: 'PUT', path: '/dcim/rear-port-templates/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      color: z
        .string()
        .regex(/^[0-9a-f]{6}$/)
        .max(6)
        .exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_type: z.int().nullable().exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      module_type: z.int().nullable().exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        }),
      positions: z.int().min(1).max(1024).exactOptional(),
      type: z.enum([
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
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRearPortTemplatesId = os
  .route({ method: 'PATCH', path: '/dcim/rear-port-templates/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      color: z
        .string()
        .regex(/^[0-9a-f]{6}$/)
        .max(6)
        .exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_type: z.int().nullable().exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      module_type: z.int().nullable().exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
        }),
      positions: z.int().min(1).max(1024).exactOptional(),
      type: z.enum([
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
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(RearPortTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRearPorts = os
  .route({ method: 'GET', path: '/dcim/rear-ports/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      label: z.string().exactOptional(),
      type: z.string().exactOptional(),
      color: z.string().exactOptional(),
      positions: z.string().exactOptional(),
      description: z.string().exactOptional(),
      cable_end: z.string().exactOptional(),
      q: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      location_id: z.string().exactOptional(),
      location: z.string().exactOptional(),
      rack_id: z.string().exactOptional(),
      rack: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      device: z.string().exactOptional(),
      virtual_chassis_id: z.string().exactOptional(),
      virtual_chassis: z.string().exactOptional(),
      module_id: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      cabled: z.string().exactOptional(),
      occupied: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      label__n: z.string().exactOptional(),
      label__ic: z.string().exactOptional(),
      label__nic: z.string().exactOptional(),
      label__iew: z.string().exactOptional(),
      label__niew: z.string().exactOptional(),
      label__isw: z.string().exactOptional(),
      label__nisw: z.string().exactOptional(),
      label__ie: z.string().exactOptional(),
      label__nie: z.string().exactOptional(),
      label__empty: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
      color__n: z.string().exactOptional(),
      color__ic: z.string().exactOptional(),
      color__nic: z.string().exactOptional(),
      color__iew: z.string().exactOptional(),
      color__niew: z.string().exactOptional(),
      color__isw: z.string().exactOptional(),
      color__nisw: z.string().exactOptional(),
      color__ie: z.string().exactOptional(),
      color__nie: z.string().exactOptional(),
      color__empty: z.string().exactOptional(),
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
      description__empty: z.string().exactOptional(),
      cable_end__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      location_id__n: z.string().exactOptional(),
      location__n: z.string().exactOptional(),
      rack_id__n: z.string().exactOptional(),
      rack__n: z.string().exactOptional(),
      device_id__n: z.string().exactOptional(),
      device__n: z.string().exactOptional(),
      virtual_chassis_id__n: z.string().exactOptional(),
      virtual_chassis__n: z.string().exactOptional(),
      module_id__n: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(RearPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRearPortsId = os
  .route({ method: 'PUT', path: '/dcim/rear-ports/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
      cable: NestedCableSchema.exactOptional(),
      cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      color: z
        .string()
        .regex(/^[0-9a-f]{6}$/)
        .max(6)
        .exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      link_peers: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the link termination model.\n',
          readOnly: true,
        })
        .exactOptional(),
      link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
      mark_connected: z
        .boolean()
        .meta({ description: 'Treat as if a cable is connected' })
        .exactOptional(),
      module: z.int().nullable().exactOptional(),
      name: z.string().min(1).max(64),
      positions: z.int().min(1).max(1024).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      type: z.enum([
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
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(RearPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRearPortsId = os
  .route({ method: 'DELETE', path: '/dcim/rear-ports/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRearPortsId = os
  .route({ method: 'PATCH', path: '/dcim/rear-ports/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
      cable: NestedCableSchema.exactOptional(),
      cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      color: z
        .string()
        .regex(/^[0-9a-f]{6}$/)
        .max(6)
        .exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      link_peers: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the link termination model.\n',
          readOnly: true,
        })
        .exactOptional(),
      link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
      mark_connected: z
        .boolean()
        .meta({ description: 'Treat as if a cable is connected' })
        .exactOptional(),
      module: z.int().nullable().exactOptional(),
      name: z.string().min(1).max(64),
      positions: z.int().min(1).max(1024).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      type: z.enum([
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
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(RearPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimRegions = os
  .route({ method: 'GET', path: '/dcim/regions/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      contact: z.string().exactOptional(),
      contact_role: z.string().exactOptional(),
      contact_group: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      slug__n: z.string().exactOptional(),
      slug__ic: z.string().exactOptional(),
      slug__nic: z.string().exactOptional(),
      slug__iew: z.string().exactOptional(),
      slug__niew: z.string().exactOptional(),
      slug__isw: z.string().exactOptional(),
      slug__nisw: z.string().exactOptional(),
      slug__ie: z.string().exactOptional(),
      slug__nie: z.string().exactOptional(),
      slug__empty: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      contact__n: z.string().exactOptional(),
      contact_role__n: z.string().exactOptional(),
      contact_group__n: z.string().exactOptional(),
      parent_id__n: z.string().exactOptional(),
      parent__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(RegionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimRegionsId = os
  .route({ method: 'PUT', path: '/dcim/regions/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _depth: z.int().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      parent: z.int().nullable().exactOptional(),
      site_count: z.int().meta({ readOnly: true }).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(RegionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimRegionsId = os
  .route({ method: 'DELETE', path: '/dcim/regions/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimRegionsId = os
  .route({ method: 'PATCH', path: '/dcim/regions/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _depth: z.int().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      parent: z.int().nullable().exactOptional(),
      site_count: z.int().meta({ readOnly: true }).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(RegionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimSiteGroups = os
  .route({ method: 'GET', path: '/dcim/site-groups/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      contact: z.string().exactOptional(),
      contact_role: z.string().exactOptional(),
      contact_group: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      slug__n: z.string().exactOptional(),
      slug__ic: z.string().exactOptional(),
      slug__nic: z.string().exactOptional(),
      slug__iew: z.string().exactOptional(),
      slug__niew: z.string().exactOptional(),
      slug__isw: z.string().exactOptional(),
      slug__nisw: z.string().exactOptional(),
      slug__ie: z.string().exactOptional(),
      slug__nie: z.string().exactOptional(),
      slug__empty: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      contact__n: z.string().exactOptional(),
      contact_role__n: z.string().exactOptional(),
      contact_group__n: z.string().exactOptional(),
      parent_id__n: z.string().exactOptional(),
      parent__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(SiteGroupSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(SiteGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimSiteGroupsId = os
  .route({ method: 'PUT', path: '/dcim/site-groups/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _depth: z.int().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      parent: z.int().nullable().exactOptional(),
      site_count: z.int().meta({ readOnly: true }).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(SiteGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimSiteGroupsId = os
  .route({ method: 'DELETE', path: '/dcim/site-groups/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimSiteGroupsId = os
  .route({ method: 'PATCH', path: '/dcim/site-groups/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _depth: z.int().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      parent: z.int().nullable().exactOptional(),
      site_count: z.int().meta({ readOnly: true }).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(SiteGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimSites = os
  .route({ method: 'GET', path: '/dcim/sites/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      facility: z.string().exactOptional(),
      latitude: z.string().exactOptional(),
      longitude: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      contact: z.string().exactOptional(),
      contact_role: z.string().exactOptional(),
      contact_group: z.string().exactOptional(),
      status: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      group_id: z.string().exactOptional(),
      group: z.string().exactOptional(),
      asn: z.string().exactOptional(),
      asn_id: z.string().exactOptional(),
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
      name__empty: z.string().exactOptional(),
      slug__n: z.string().exactOptional(),
      slug__ic: z.string().exactOptional(),
      slug__nic: z.string().exactOptional(),
      slug__iew: z.string().exactOptional(),
      slug__niew: z.string().exactOptional(),
      slug__isw: z.string().exactOptional(),
      slug__nisw: z.string().exactOptional(),
      slug__ie: z.string().exactOptional(),
      slug__nie: z.string().exactOptional(),
      slug__empty: z.string().exactOptional(),
      facility__n: z.string().exactOptional(),
      facility__ic: z.string().exactOptional(),
      facility__nic: z.string().exactOptional(),
      facility__iew: z.string().exactOptional(),
      facility__niew: z.string().exactOptional(),
      facility__isw: z.string().exactOptional(),
      facility__nisw: z.string().exactOptional(),
      facility__ie: z.string().exactOptional(),
      facility__nie: z.string().exactOptional(),
      facility__empty: z.string().exactOptional(),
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
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      contact__n: z.string().exactOptional(),
      contact_role__n: z.string().exactOptional(),
      contact_group__n: z.string().exactOptional(),
      status__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      group_id__n: z.string().exactOptional(),
      group__n: z.string().exactOptional(),
      asn__n: z.string().exactOptional(),
      asn_id__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimSitesId = os
  .route({ method: 'PUT', path: '/dcim/sites/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      asns: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_count: z.int().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      facility: z
        .string()
        .max(50)
        .meta({ description: 'Local facility ID or description' })
        .exactOptional(),
      group: z.int().nullable().exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      latitude: z
        .number()
        .nullable()
        .meta({ description: 'GPS coordinate (latitude)' })
        .exactOptional(),
      longitude: z
        .number()
        .nullable()
        .meta({ description: 'GPS coordinate (longitude)' })
        .exactOptional(),
      name: z.string().min(1).max(100),
      physical_address: z.string().max(200).exactOptional(),
      prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
      rack_count: z.int().meta({ readOnly: true }).exactOptional(),
      region: z.int().nullable().exactOptional(),
      shipping_address: z.string().max(200).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      status: z
        .enum(['planned', 'staging', 'active', 'decommissioning', 'retired'])
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      time_zone: z.string().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
      vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDcimSitesId = os
  .route({ method: 'DELETE', path: '/dcim/sites/{id}/', tags: ['dcim'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimSitesId = os
  .route({ method: 'PATCH', path: '/dcim/sites/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      asns: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_count: z.int().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      facility: z
        .string()
        .max(50)
        .meta({ description: 'Local facility ID or description' })
        .exactOptional(),
      group: z.int().nullable().exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      latitude: z
        .number()
        .nullable()
        .meta({ description: 'GPS coordinate (latitude)' })
        .exactOptional(),
      longitude: z
        .number()
        .nullable()
        .meta({ description: 'GPS coordinate (longitude)' })
        .exactOptional(),
      name: z.string().min(1).max(100),
      physical_address: z.string().max(200).exactOptional(),
      prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
      rack_count: z.int().meta({ readOnly: true }).exactOptional(),
      region: z.int().nullable().exactOptional(),
      shipping_address: z.string().max(200).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      status: z
        .enum(['planned', 'staging', 'active', 'decommissioning', 'retired'])
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      time_zone: z.string().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
      vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimVirtualChassis = os
  .route({ method: 'GET', path: '/dcim/virtual-chassis/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      domain: z.string().exactOptional(),
      name: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      master_id: z.string().exactOptional(),
      master: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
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
      domain__empty: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      name__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      master_id__n: z.string().exactOptional(),
      master__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(VirtualChassisSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimVirtualChassisId = os
  .route({ method: 'PUT', path: '/dcim/virtual-chassis/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      domain: z.string().max(30).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      master: z.int().nullable().exactOptional(),
      member_count: z.int().meta({ readOnly: true }).exactOptional(),
      name: z.string().min(1).max(64),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimVirtualChassisId = os
  .route({ method: 'PATCH', path: '/dcim/virtual-chassis/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      domain: z.string().max(30).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      master: z.int().nullable().exactOptional(),
      member_count: z.int().meta({ readOnly: true }).exactOptional(),
      name: z.string().min(1).max(64),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(VirtualChassisSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDcimVirtualDeviceContexts = os
  .route({ method: 'GET', path: '/dcim/virtual-device-contexts/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      device: z.string().exactOptional(),
      name: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      status: z.string().exactOptional(),
      has_primary_ip: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      device__n: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      name__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      device_id__n: z.string().exactOptional(),
      status__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(VirtualDeviceContextSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(VirtualDeviceContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDcimVirtualDeviceContextsId = os
  .route({ method: 'PUT', path: '/dcim/virtual-device-contexts/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int().nullable().exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      identifier: z
        .int()
        .min(0)
        .max(32767)
        .nullable()
        .meta({ description: 'Numeric identifier unique to the parent device' })
        .exactOptional(),
      interface_count: z.int().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(64),
      primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
      primary_ip4: z.int().nullable().exactOptional(),
      primary_ip6: z.int().nullable().exactOptional(),
      status: z.enum(['active', 'planned', 'offline']),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDcimVirtualDeviceContextsId = os
  .route({ method: 'PATCH', path: '/dcim/virtual-device-contexts/{id}/', tags: ['dcim'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int().nullable().exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      identifier: z
        .int()
        .min(0)
        .max(32767)
        .nullable()
        .meta({ description: 'Numeric identifier unique to the parent device' })
        .exactOptional(),
      interface_count: z.int().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(64),
      primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
      primary_ip4: z.int().nullable().exactOptional(),
      primary_ip6: z.int().nullable().exactOptional(),
      status: z.enum(['active', 'planned', 'offline']),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(VirtualDeviceContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
