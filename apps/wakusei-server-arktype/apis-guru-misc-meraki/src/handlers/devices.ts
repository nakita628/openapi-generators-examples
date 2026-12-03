import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDevicesSerialCameraAnalyticsLive = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/analytics/live',
    tags: ['MV Sense'],
    summary: 'Returns live state from camera of analytics zones',
    description: 'Returns live state from camera of analytics zones',
    successDescription: 'Successful operation',
  })
  .input(type({ serial: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCameraAnalyticsOverview = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/analytics/overview',
    tags: ['MV Sense'],
    summary: 'Returns an overview of aggregate analytics data for a timespan',
    description: 'Returns an overview of aggregate analytics data for a timespan',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      serial: type('string'),
      't0?': type('string'),
      't1?': type('string'),
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'objectType?': type("'person' | 'vehicle'"),
    }),
  )
  .output(type(type({})).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCameraAnalyticsRecent = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/analytics/recent',
    tags: ['MV Sense'],
    summary: 'Returns most recent record for analytics zones',
    description: 'Returns most recent record for analytics zones',
    successDescription: 'Successful operation',
  })
  .input(type({ serial: type('string'), 'objectType?': type("'person' | 'vehicle'") }))
  .output(type(type({})).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCameraAnalyticsZones = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/analytics/zones',
    tags: ['MV Sense'],
    summary: 'Returns all configured analytic zones for this camera',
    description: 'Returns all configured analytic zones for this camera',
    successDescription: 'Successful operation',
  })
  .input(type({ serial: type('string') }))
  .output(type(type({})).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCameraAnalyticsZonesZoneIdHistory = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/analytics/zones/{zoneId}/history',
    tags: ['MV Sense'],
    summary: 'Return historical records for analytic zones',
    description: 'Return historical records for analytic zones',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      serial: type('string'),
      zoneId: type('string'),
      't0?': type('string'),
      't1?': type('string'),
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'resolution?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'objectType?': type("'person' | 'vehicle'"),
    }),
  )
  .output(type(type({})).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCameraQualityAndRetentionSettings = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/qualityAndRetentionSettings',
    tags: ['Cameras'],
    summary: 'Returns quality and retention settings for the given camera',
    description: 'Returns quality and retention settings for the given camera',
    successDescription: 'Successful operation',
  })
  .input(type({ serial: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialCameraQualityAndRetentionSettings = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/camera/qualityAndRetentionSettings',
    tags: ['Cameras'],
    summary: 'Update quality and retention settings for the given camera',
    description: 'Update quality and retention settings for the given camera',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      serial: type('string'),
      'audioRecordingEnabled?': type('boolean').describe(
        'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
      ),
      'motionBasedRetentionEnabled?': type('boolean').describe(
        'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera',
      ),
      'motionDetectorVersion?': type('1 | 2').describe(
        'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
      ),
      'profileId?': type('string').describe(
        "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
      ),
      'quality?': type("'Enhanced' | 'High' | 'Standard'").describe(
        "Quality of the camera. Can be one of 'Standard', 'High' or 'Enhanced'. Not all qualities are supported by every camera model.",
      ),
      'resolution?': type("'1080x1080' | '1280x720' | '1920x1080' | '2058x2058'").describe(
        "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080' or '2058x2058'. Not all resolutions are supported by every camera model.",
      ),
      'restrictedBandwidthModeEnabled?': type('boolean').describe(
        'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCameraVideoSettings = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/video/settings',
    tags: ['Cameras'],
    summary: 'Returns video settings for the given camera',
    description: 'Returns video settings for the given camera',
    successDescription: 'Successful operation',
  })
  .input(type({ serial: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialCameraVideoSettings = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/camera/video/settings',
    tags: ['Cameras'],
    summary: 'Update video settings for the given camera',
    description: 'Update video settings for the given camera',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      serial: type('string'),
      'externalRtspEnabled?': type('boolean').describe(
        'Boolean indicating if external rtsp stream is exposed',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCellularGatewaySettings = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/cellularGateway/settings',
    tags: ['MG LAN settings'],
    summary: 'Show the LAN Settings of a MG',
    description: 'Show the LAN Settings of a MG',
    successDescription: 'Successful operation',
  })
  .input(type({ serial: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialCellularGatewaySettings = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/cellularGateway/settings',
    tags: ['MG LAN settings'],
    summary: 'Update the LAN Settings for a single MG.',
    description: 'Update the LAN Settings for a single MG.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      serial: type('string'),
      'fixedIpAssignments?': type(
        type({
          ip: type('string').describe(
            'The IP address you want to assign to a specific server or device',
          ),
          mac: type('string').describe(
            'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
          ),
          'name?': type('string').describe('A descriptive name of the assignment'),
        }),
      )
        .array()
        .describe('list of all fixed IP assignments for a single MG'),
      'reservedIpRanges?': type(
        type({
          comment: type('string').describe('Comment explaining the reserved IP range'),
          end: type('string').describe('Ending IP included in the reserved range of IPs'),
          start: type('string').describe('Starting IP included in the reserved range of IPs'),
        }),
      )
        .array()
        .describe('list of all reserved IP ranges for a single MG'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCellularGatewaySettingsPortForwardingRules = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/cellularGateway/settings/portForwardingRules',
    tags: ['MG port forwarding rules'],
    summary: 'Returns the port forwarding rules for a single MG.',
    description: 'Returns the port forwarding rules for a single MG.',
    successDescription: 'Successful operation',
  })
  .input(type({ serial: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialCellularGatewaySettingsPortForwardingRules = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/cellularGateway/settings/portForwardingRules',
    tags: ['MG port forwarding rules'],
    summary: 'Updates the port forwarding rules for a single MG.',
    description: 'Updates the port forwarding rules for a single MG.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      serial: type('string'),
      'rules?': type(
        type({
          access: type('string').describe(
            '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
          ),
          'allowedIps?': type('string[]').describe(
            'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
          ),
          lanIp: type('string').describe(
            'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
          ),
          localPort: type('string').describe(
            'A port or port ranges that will receive the forwarded traffic from the WAN',
          ),
          'name?': type('string').describe('A descriptive name for the rule'),
          protocol: type('string').describe('TCP or UDP'),
          publicPort: type('string').describe(
            'A port or port ranges that will be forwarded to the host on the LAN',
          ),
        }),
      )
        .array()
        .describe('An array of port forwarding params'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialClients = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/clients',
    tags: ['Clients'],
    summary: 'List the clients of a device, up to a maximum of a month ago',
    description:
      'List the clients of a device, up to a maximum of a month ago. The usage of each client is returned in kilobytes. If the device is a switch, the switchport is returned; otherwise the switchport field is null.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      serial: type('string'),
      't0?': type('string'),
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
    }),
  )
  .output(type(type({})).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialSwitchPortsCycle = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/switch/ports/cycle',
    tags: ['Devices'],
    summary: 'Cycle a set of switch ports',
    description: 'Cycle a set of switch ports',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      serial: type('string'),
      ports: type('string[]').describe(
        'List of switch ports. Example: [1, 2-5, 1_MA-MOD-8X10G_1, 1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8]',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialSwitchPortStatuses = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/switchPortStatuses',
    tags: ['Switch ports'],
    summary: 'Return the status for all the ports of a switch',
    description: 'Return the status for all the ports of a switch',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      serial: type('string'),
      't0?': type('string'),
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
    }),
  )
  .output(type(type({})).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialSwitchPortStatusesPackets = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/switchPortStatuses/packets',
    tags: ['Switch ports'],
    summary: 'Return the packet counters for all the ports of a switch',
    description: 'Return the packet counters for all the ports of a switch',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      serial: type('string'),
      't0?': type('string'),
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
    }),
  )
  .output(type(type({})).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialWirelessBluetoothSettings = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/wireless/bluetooth/settings',
    tags: ['Bluetooth settings'],
    summary: 'Update the bluetooth settings for a wireless device',
    description: 'Update the bluetooth settings for a wireless device',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      serial: type('string'),
      'major?': type('number.integer').describe(
        "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
      ),
      'minor?': type('number.integer').describe(
        "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
      ),
      'uuid?': type('string').describe(
        "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
      ),
    }),
  )
  .output(
    type({
      'major?': type('number.integer').describe(
        "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
      ),
      'minor?': type('number.integer').describe(
        "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
      ),
      'uuid?': type('string').describe(
        "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
