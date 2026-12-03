import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'always_pxe?': type('boolean'),
      'billing_cycle?': type('string'),
      'customdata?': type('unknown'),
      'description?': type('string'),
      'hostname?': type('string'),
      'firmware_set_id?': type('string'),
      'ipxe_script_url?': type('string'),
      'locked?': type('boolean').describe(
        'Whether the device should be locked, preventing accidental deletion.',
      ),
      'network_frozen?': type('boolean').describe(
        'If true, this instance can not be converted to a different network type.',
      ),
      'spot_instance?': type('boolean').describe(
        'Can be set to false to convert a spot-market instance to on-demand.',
      ),
      'tags?': type('string[]'),
      'userdata?': type('string'),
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
    type({
      id: type('string.uuid'),
      'force_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      id: type('string.uuid'),
      type: DeviceActionInputTypeSchema,
      'force_delete?': type('boolean').describe(
        'May be required to perform actions under certain conditions',
      ),
      'deprovision_fast?': type('boolean').describe(
        'When type is `reinstall`, enabling fast deprovisioning will bypass full disk wiping.',
      ),
      'preserve_data?': type('boolean').describe(
        'When type is `reinstall`, preserve the existing data on all disks except the operating-system disk.',
      ),
      'operating_system?': type('string').describe(
        'When type is `reinstall`, use this `operating_system` (defaults to the current `operating system`)',
      ),
      'ipxe_script_url?': type('string').describe(
        'When type is `reinstall`, use this `ipxe_script_url` (`operating_system` must be `custom_ipxe`, defaults to the current `ipxe_script_url`)',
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
  .input(type({ id: type('string.uuid'), from: type('string'), until: type('string') }))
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
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'address_family?': BGPSessionInputAddressFamilySchema,
      'default_route?': type('boolean').describe('Set the default route policy.'),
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
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesIdDiagnosticsScreenshot = os
  .route({
    method: 'GET',
    path: '/devices/{id}/diagnostics/screenshot',
    tags: ['Console Log Details'],
    description: 'Capture a screenshot from the device, if supported, via the BMC.',
    successDescription: 'An image file',
  })
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      address: type('string'),
      'customdata?': type({}),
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'Search string?': type('string'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    type({
      id: type('string.uuid'),
      direction: FindTrafficDirectionParameterSchema,
      'interval?': FindTrafficIntervalParameterSchema,
      'bucket?': FindTrafficBucketParameterSchema,
      'timeframe?': FindTrafficTimeframeParameterSchema,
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
    type({
      id: type('string.uuid'),
      'created[after]?': type('string'),
      'created[before]?': type('string'),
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ instance_id: type('string.uuid'), id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
