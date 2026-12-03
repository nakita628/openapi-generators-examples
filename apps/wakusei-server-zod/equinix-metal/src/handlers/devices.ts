import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      always_pxe: z.boolean().exactOptional(),
      billing_cycle: z.string().exactOptional(),
      customdata: z.any().default({}).exactOptional(),
      description: z.string().exactOptional(),
      hostname: z.string().exactOptional(),
      firmware_set_id: z.string().exactOptional(),
      ipxe_script_url: z.string().exactOptional(),
      locked: z
        .boolean()
        .meta({
          description: 'Whether the device should be locked, preventing accidental deletion.',
        })
        .exactOptional(),
      network_frozen: z
        .boolean()
        .meta({
          description: 'If true, this instance can not be converted to a different network type.',
        })
        .exactOptional(),
      spot_instance: z
        .boolean()
        .meta({
          description: 'Can be set to false to convert a spot-market instance to on-demand.',
          externalDocs: {
            url: 'https://metal.equinix.com/developers/docs/deploy/spot-market/#converting-a-spot-market-server-to-on-demand',
          },
        })
        .exactOptional(),
      tags: z.array(z.string()).exactOptional(),
      userdata: z.string().exactOptional(),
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
  .input(z.object({ id: z.uuid(), force_delete: z.stringbool().exactOptional() }))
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
    z.object({
      id: z.uuid(),
      type: DeviceActionInputTypeSchema,
      force_delete: z
        .boolean()
        .meta({ description: 'May be required to perform actions under certain conditions' })
        .exactOptional(),
      deprovision_fast: z
        .boolean()
        .meta({
          description:
            'When type is `reinstall`, enabling fast deprovisioning will bypass full disk wiping.',
        })
        .exactOptional(),
      preserve_data: z
        .boolean()
        .meta({
          description:
            'When type is `reinstall`, preserve the existing data on all disks except the operating-system disk.',
        })
        .exactOptional(),
      operating_system: z
        .string()
        .meta({
          description:
            'When type is `reinstall`, use this `operating_system` (defaults to the current `operating system`)',
          examples: ['ubuntu_22_04'],
        })
        .exactOptional(),
      ipxe_script_url: z
        .string()
        .meta({
          description:
            'When type is `reinstall`, use this `ipxe_script_url` (`operating_system` must be `custom_ipxe`, defaults to the current `ipxe_script_url`)',
        })
        .exactOptional(),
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
  .input(z.object({ id: z.uuid(), from: z.string(), until: z.string() }))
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      address_family: BGPSessionInputAddressFamilySchema.exactOptional(),
      default_route: z
        .boolean()
        .default(false)
        .meta({ description: 'Set the default route policy.' })
        .exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesIdDiagnosticsScreenshot = os
  .route({
    method: 'GET',
    path: '/devices/{id}/diagnostics/screenshot',
    tags: ['Console Log Details'],
    description: 'Capture a screenshot from the device, if supported, via the BMC.',
    successDescription: 'An image file',
  })
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid() }))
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100000),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(10)
        .exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      address: z.string(),
      customdata: z.object({}).exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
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
    z.object({
      id: z.uuid(),
      'Search string': z.string().exactOptional(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      direction: FindTrafficDirectionParameterSchema,
      interval: FindTrafficIntervalParameterSchema.exactOptional(),
      bucket: FindTrafficBucketParameterSchema.exactOptional(),
      timeframe: FindTrafficTimeframeParameterSchema.exactOptional(),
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
    z.object({
      id: z.uuid(),
      'created[after]': z.string().exactOptional(),
      'created[before]': z.string().exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ instance_id: z.uuid(), id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
