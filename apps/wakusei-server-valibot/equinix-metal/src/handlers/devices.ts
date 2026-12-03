import { os } from '@orpc/server'
import * as v from 'valibot'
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

export const getDevicesId = os
  .route({
    method: 'GET',
    path: '/devices/{id}',
    tags: ['Devices'],
    summary: 'Retrieve a device',
    description:
      'Type-specific options (such as facility for baremetal devices) will be included as part of the main data structure.\n                         State value can be one of: active inactive queued or provisioning',
    successDescription: 'ok',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      exclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesId = os
  .route({
    method: 'PUT',
    path: '/devices/{id}',
    tags: ['Devices'],
    summary: 'Update the device',
    description: 'Updates the device.',
    successDescription: 'ok',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      exclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      always_pxe: v.optional(v.boolean()),
      billing_cycle: v.optional(v.string()),
      customdata: v.optional(v.optional(v.any(), {})),
      description: v.optional(v.string()),
      hostname: v.optional(v.string()),
      firmware_set_id: v.optional(v.string()),
      ipxe_script_url: v.optional(v.string()),
      locked: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the device should be locked, preventing accidental deletion.'),
        ),
      ),
      network_frozen: v.optional(
        v.pipe(
          v.boolean(),
          v.description('If true, this instance can not be converted to a different network type.'),
        ),
      ),
      spot_instance: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Can be set to false to convert a spot-market instance to on-demand.'),
          v.metadata({
            externalDocs: {
              url: 'https://metal.equinix.com/developers/docs/deploy/spot-market/#converting-a-spot-market-server-to-on-demand',
            },
          }),
        ),
      ),
      tags: v.optional(v.array(v.string())),
      userdata: v.optional(v.string()),
    }),
  )
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDevicesId = os
  .route({
    method: 'DELETE',
    path: '/devices/{id}',
    tags: ['Devices'],
    summary: 'Delete the device',
    description: 'Deletes a device and deprovisions it in our datacenter.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      force_delete: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesIdActions = os
  .route({
    method: 'POST',
    path: '/devices/{id}/actions',
    tags: ['Devices'],
    summary: 'Perform an action',
    description:
      'Performs an action for the given device.  Possible actions include: power_on, power_off, reboot, reinstall, and rescue (reboot the device into rescue OS.)',
    successStatus: 202,
    successDescription: 'accepted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: DeviceActionInputTypeSchema,
      force_delete: v.optional(
        v.pipe(
          v.boolean(),
          v.description('May be required to perform actions under certain conditions'),
        ),
      ),
      deprovision_fast: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When type is `reinstall`, enabling fast deprovisioning will bypass full disk wiping.',
          ),
        ),
      ),
      preserve_data: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When type is `reinstall`, preserve the existing data on all disks except the operating-system disk.',
          ),
        ),
      ),
      operating_system: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'When type is `reinstall`, use this `operating_system` (defaults to the current `operating system`)',
          ),
          v.metadata({ examples: ['ubuntu_22_04'] }),
        ),
      ),
      ipxe_script_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'When type is `reinstall`, use this `ipxe_script_url` (`operating_system` must be `custom_ipxe`, defaults to the current `ipxe_script_url`)',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesIdBandwidth = os
  .route({
    method: 'GET',
    path: '/devices/{id}/bandwidth',
    tags: ['Devices'],
    summary: 'Retrieve an instance bandwidth',
    description: 'Retrieve an instance bandwidth for a given period of time.',
    successDescription: 'ok',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      from: v.string(),
      until: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesIdBgpNeighbors = os
  .route({
    method: 'GET',
    path: '/devices/{id}/bgp/neighbors',
    tags: ['Devices'],
    summary: 'Retrieve BGP neighbor data for this device',
    description:
      'Provides a summary of the BGP neighbor data associated to the BGP sessions for this device.',
    successDescription: 'ok',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(BgpSessionNeighborsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesIdBgpSessions = os
  .route({
    method: 'GET',
    path: '/devices/{id}/bgp/sessions',
    tags: ['Devices'],
    summary: 'Retrieve all BGP sessions',
    description: 'Provides a listing of available BGP sessions for the device.',
    successDescription: 'ok',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(BgpSessionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesIdBgpSessions = os
  .route({
    method: 'POST',
    path: '/devices/{id}/bgp/sessions',
    tags: ['Devices'],
    summary: 'Create a BGP session',
    description: 'Creates a BGP session.',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      address_family: v.optional(BGPSessionInputAddressFamilySchema),
      default_route: v.optional(
        v.pipe(v.optional(v.boolean(), false), v.description('Set the default route policy.')),
      ),
    }),
  )
  .output(BgpSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesIdCustomdata = os
  .route({
    method: 'GET',
    path: '/devices/{id}/customdata',
    tags: ['Devices'],
    summary: 'Retrieve the custom metadata of an instance',
    description: 'Provides the custom metadata stored for this instance in json format',
    successDescription: 'ok',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesIdDiagnosticsScreenshot = os
  .route({
    method: 'GET',
    path: '/devices/{id}/diagnostics/screenshot',
    tags: ['Console Log Details'],
    description: 'Capture a screenshot from the device, if supported, via the BMC.',
    successDescription: 'An image file',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesIdDiagnosticsHealthRollup = os
  .route({
    method: 'GET',
    path: '/devices/{id}/diagnostics/health/rollup',
    tags: ['Devices'],
    summary: "Get Device's Health Status",
    description: 'Returns the health rollup status of the device.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(DeviceHealthRollupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesIdEvents = os
  .route({
    method: 'GET',
    path: '/devices/{id}/events',
    tags: ['Events'],
    summary: "Retrieve device's events",
    description: 'Returns a list of events pertaining to a specific device',
    successDescription: 'ok',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      exclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100000),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
    }),
  )
  .output(EventListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesIdFirmwareSets = os
  .route({
    method: 'GET',
    path: '/devices/{id}/firmware-sets',
    tags: ['Devices'],
    summary: "Get Device's associated Firmware Set",
    description:
      'Returns the firmware set associated with the device. If a custom firmware set is associated with the device, then it is returned. Otherwise, if a default firmware set is available it is returned.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(FirmwareSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesIdIps = os
  .route({
    method: 'GET',
    path: '/devices/{id}/ips',
    tags: ['Devices'],
    summary: 'Retrieve all ip assignments',
    description: 'Returns all ip assignments for a device.',
    successDescription: 'ok',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      exclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(IPAssignmentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesIdIps = os
  .route({
    method: 'POST',
    path: '/devices/{id}/ips',
    tags: ['Devices'],
    summary: 'Create an ip assignment',
    description: 'Creates an ip assignment for a device.',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      exclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      address: v.string(),
      customdata: v.optional(v.object({})),
    }),
  )
  .output(IPAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesIdMetadata = os
  .route({
    method: 'GET',
    path: '/devices/{id}/metadata',
    tags: ['Devices'],
    summary: 'Retrieve metadata',
    description: 'Retrieve device metadata',
    successDescription: 'ok',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(MetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesIdSshKeys = os
  .route({
    method: 'GET',
    path: '/devices/{id}/ssh-keys',
    tags: ['SSHKeys'],
    summary: "Retrieve a device's ssh keys",
    description: "Returns a collection of the device's ssh keys.",
    successDescription: 'ok',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'Search string': v.optional(v.string()),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(SSHKeyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesIdTraffic = os
  .route({
    method: 'GET',
    path: '/devices/{id}/traffic',
    tags: ['Devices'],
    summary: 'Retrieve device traffic',
    description: 'Returns traffic for a specific device.',
    successDescription: 'ok',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      direction: FindTrafficDirectionParameterSchema,
      interval: v.optional(FindTrafficIntervalParameterSchema),
      bucket: v.optional(FindTrafficBucketParameterSchema),
      timeframe: v.optional(FindTrafficTimeframeParameterSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesIdUsages = os
  .route({
    method: 'GET',
    path: '/devices/{id}/usages',
    tags: ['Usages'],
    summary: 'Retrieve all usages for device',
    description: 'Returns all usages for a device.',
    successDescription: 'ok',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'created[after]': v.optional(v.string()),
      'created[before]': v.optional(v.string()),
    }),
  )
  .output(DeviceUsageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesIdUserdata = os
  .route({
    method: 'GET',
    path: '/devices/{id}/userdata',
    tags: ['Devices'],
    summary: 'Retrieve userdata',
    description: 'Retrieve device userdata',
    successDescription: 'ok',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(UserdataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesInstanceIdIpsIdCustomdata = os
  .route({
    method: 'GET',
    path: '/devices/{instance_id}/ips/{id}/customdata',
    tags: ['Devices'],
    summary: 'Retrieve the custom metadata of an IP Assignment',
    description: 'Provides the custom metadata stored for this IP Assignment in json format',
    successDescription: 'ok',
  })
  .input(
    v.object({
      instance_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
