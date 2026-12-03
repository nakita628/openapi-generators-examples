import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDevicesSerialCameraAnalyticsLive = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/analytics/live',
    tags: ['MV Sense'],
    summary: 'Returns live state from camera of analytics zones',
    description: 'Returns live state from camera of analytics zones',
    successDescription: 'Successful operation',
  })
  .input(v.object({ serial: v.string() }))
  .output(v.object({}))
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
    v.object({
      serial: v.string(),
      t0: v.optional(v.string()),
      t1: v.optional(v.string()),
      timespan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      ),
      objectType: v.optional(v.picklist(['person', 'vehicle'])),
    }),
  )
  .output(v.array(v.object({})))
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
  .input(
    v.object({ serial: v.string(), objectType: v.optional(v.picklist(['person', 'vehicle'])) }),
  )
  .output(v.array(v.object({})))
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
  .input(v.object({ serial: v.string() }))
  .output(v.array(v.object({})))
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
    v.object({
      serial: v.string(),
      zoneId: v.string(),
      t0: v.optional(v.string()),
      t1: v.optional(v.string()),
      timespan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      ),
      resolution: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      objectType: v.optional(v.picklist(['person', 'vehicle'])),
    }),
  )
  .output(v.array(v.object({})))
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
  .input(v.object({ serial: v.string() }))
  .output(v.object({}))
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
    v.object({
      serial: v.string(),
      audioRecordingEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
          ),
        ),
      ),
      motionBasedRetentionEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera',
          ),
        ),
      ),
      motionDetectorVersion: v.optional(
        v.pipe(
          v.union([v.literal(1), v.literal(2)]),
          v.description(
            'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
          ),
        ),
      ),
      profileId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
          ),
        ),
      ),
      quality: v.optional(
        v.pipe(
          v.picklist(['Enhanced', 'High', 'Standard']),
          v.description(
            "Quality of the camera. Can be one of 'Standard', 'High' or 'Enhanced'. Not all qualities are supported by every camera model.",
          ),
        ),
      ),
      resolution: v.optional(
        v.pipe(
          v.picklist(['1080x1080', '1280x720', '1920x1080', '2058x2058']),
          v.description(
            "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080' or '2058x2058'. Not all resolutions are supported by every camera model.",
          ),
        ),
      ),
      restrictedBandwidthModeEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
  .input(v.object({ serial: v.string() }))
  .output(v.object({}))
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
    v.object({
      serial: v.string(),
      externalRtspEnabled: v.optional(
        v.pipe(v.boolean(), v.description('Boolean indicating if external rtsp stream is exposed')),
      ),
    }),
  )
  .output(v.object({}))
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
  .input(v.object({ serial: v.string() }))
  .output(v.object({}))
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
    v.object({
      serial: v.string(),
      fixedIpAssignments: v.optional(
        v.pipe(
          v.array(
            v.object({
              ip: v.pipe(
                v.string(),
                v.description('The IP address you want to assign to a specific server or device'),
              ),
              mac: v.pipe(
                v.string(),
                v.description(
                  'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                ),
              ),
              name: v.optional(
                v.pipe(v.string(), v.description('A descriptive name of the assignment')),
              ),
            }),
          ),
          v.description('list of all fixed IP assignments for a single MG'),
        ),
      ),
      reservedIpRanges: v.optional(
        v.pipe(
          v.array(
            v.object({
              comment: v.pipe(
                v.string(),
                v.description('Comment explaining the reserved IP range'),
              ),
              end: v.pipe(
                v.string(),
                v.description('Ending IP included in the reserved range of IPs'),
              ),
              start: v.pipe(
                v.string(),
                v.description('Starting IP included in the reserved range of IPs'),
              ),
            }),
          ),
          v.description('list of all reserved IP ranges for a single MG'),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
  .input(v.object({ serial: v.string() }))
  .output(v.object({}))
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
    v.object({
      serial: v.string(),
      rules: v.optional(
        v.pipe(
          v.array(
            v.object({
              access: v.pipe(
                v.string(),
                v.description(
                  '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
                ),
              ),
              allowedIps: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                  ),
                ),
              ),
              lanIp: v.pipe(
                v.string(),
                v.description(
                  'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                ),
              ),
              localPort: v.pipe(
                v.string(),
                v.description(
                  'A port or port ranges that will receive the forwarded traffic from the WAN',
                ),
              ),
              name: v.optional(
                v.pipe(v.string(), v.description('A descriptive name for the rule')),
              ),
              protocol: v.pipe(v.string(), v.description('TCP or UDP')),
              publicPort: v.pipe(
                v.string(),
                v.description(
                  'A port or port ranges that will be forwarded to the host on the LAN',
                ),
              ),
            }),
          ),
          v.description('An array of port forwarding params'),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      serial: v.string(),
      t0: v.optional(v.string()),
      timespan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      ),
    }),
  )
  .output(v.array(v.object({})))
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
    v.object({
      serial: v.string(),
      ports: v.pipe(
        v.array(v.string()),
        v.description(
          'List of switch ports. Example: [1, 2-5, 1_MA-MOD-8X10G_1, 1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8]',
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      serial: v.string(),
      t0: v.optional(v.string()),
      timespan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      ),
    }),
  )
  .output(v.array(v.object({})))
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
    v.object({
      serial: v.string(),
      t0: v.optional(v.string()),
      timespan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      ),
    }),
  )
  .output(v.array(v.object({})))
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
    v.object({
      serial: v.string(),
      major: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
          ),
        ),
      ),
      minor: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
          ),
        ),
      ),
      uuid: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        major: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
          ),
        ),
        minor: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
          ),
        ),
        uuid: v.pipe(
          v.string(),
          v.description(
            "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
