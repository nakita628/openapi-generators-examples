import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getDevicesSerialCameraAnalyticsLive: oc
    .route({
      method: 'GET',
      path: '/devices/{serial}/camera/analytics/live',
      tags: ['MV Sense'],
      summary: 'Returns live state from camera of analytics zones',
      description: 'Returns live state from camera of analytics zones',
      successDescription: 'Successful operation',
    })
    .input(z.object({ serial: z.string() }))
    .output(z.object({})),
  getDevicesSerialCameraAnalyticsOverview: oc
    .route({
      method: 'GET',
      path: '/devices/{serial}/camera/analytics/overview',
      tags: ['MV Sense'],
      summary: 'Returns an overview of aggregate analytics data for a timespan',
      description: 'Returns an overview of aggregate analytics data for a timespan',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        serial: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        objectType: z.enum(['person', 'vehicle']).exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getDevicesSerialCameraAnalyticsRecent: oc
    .route({
      method: 'GET',
      path: '/devices/{serial}/camera/analytics/recent',
      tags: ['MV Sense'],
      summary: 'Returns most recent record for analytics zones',
      description: 'Returns most recent record for analytics zones',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({ serial: z.string(), objectType: z.enum(['person', 'vehicle']).exactOptional() }),
    )
    .output(z.array(z.object({}))),
  getDevicesSerialCameraAnalyticsZones: oc
    .route({
      method: 'GET',
      path: '/devices/{serial}/camera/analytics/zones',
      tags: ['MV Sense'],
      summary: 'Returns all configured analytic zones for this camera',
      description: 'Returns all configured analytic zones for this camera',
      successDescription: 'Successful operation',
    })
    .input(z.object({ serial: z.string() }))
    .output(z.array(z.object({}))),
  getDevicesSerialCameraAnalyticsZonesZoneIdHistory: oc
    .route({
      method: 'GET',
      path: '/devices/{serial}/camera/analytics/zones/{zoneId}/history',
      tags: ['MV Sense'],
      summary: 'Return historical records for analytic zones',
      description: 'Return historical records for analytic zones',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        serial: z.string(),
        zoneId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        resolution: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        objectType: z.enum(['person', 'vehicle']).exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getDevicesSerialCameraQualityAndRetentionSettings: oc
    .route({
      method: 'GET',
      path: '/devices/{serial}/camera/qualityAndRetentionSettings',
      tags: ['Cameras'],
      summary: 'Returns quality and retention settings for the given camera',
      description: 'Returns quality and retention settings for the given camera',
      successDescription: 'Successful operation',
    })
    .input(z.object({ serial: z.string() }))
    .output(z.object({})),
  putDevicesSerialCameraQualityAndRetentionSettings: oc
    .route({
      method: 'PUT',
      path: '/devices/{serial}/camera/qualityAndRetentionSettings',
      tags: ['Cameras'],
      summary: 'Update quality and retention settings for the given camera',
      description: 'Update quality and retention settings for the given camera',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        serial: z.string(),
        audioRecordingEnabled: z
          .boolean()
          .meta({
            description:
              'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
          })
          .exactOptional(),
        motionBasedRetentionEnabled: z
          .boolean()
          .meta({
            description:
              'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera',
          })
          .exactOptional(),
        motionDetectorVersion: z
          .union([z.literal(1), z.literal(2)])
          .meta({
            description:
              'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
          })
          .exactOptional(),
        profileId: z
          .string()
          .meta({
            description:
              "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
          })
          .exactOptional(),
        quality: z
          .enum(['Enhanced', 'High', 'Standard'])
          .meta({
            description:
              "Quality of the camera. Can be one of 'Standard', 'High' or 'Enhanced'. Not all qualities are supported by every camera model.",
          })
          .exactOptional(),
        resolution: z
          .enum(['1080x1080', '1280x720', '1920x1080', '2058x2058'])
          .meta({
            description:
              "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080' or '2058x2058'. Not all resolutions are supported by every camera model.",
          })
          .exactOptional(),
        restrictedBandwidthModeEnabled: z
          .boolean()
          .meta({
            description:
              'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getDevicesSerialCameraVideoSettings: oc
    .route({
      method: 'GET',
      path: '/devices/{serial}/camera/video/settings',
      tags: ['Cameras'],
      summary: 'Returns video settings for the given camera',
      description: 'Returns video settings for the given camera',
      successDescription: 'Successful operation',
    })
    .input(z.object({ serial: z.string() }))
    .output(z.object({})),
  putDevicesSerialCameraVideoSettings: oc
    .route({
      method: 'PUT',
      path: '/devices/{serial}/camera/video/settings',
      tags: ['Cameras'],
      summary: 'Update video settings for the given camera',
      description: 'Update video settings for the given camera',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        serial: z.string(),
        externalRtspEnabled: z
          .boolean()
          .meta({ description: 'Boolean indicating if external rtsp stream is exposed' })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getDevicesSerialCellularGatewaySettings: oc
    .route({
      method: 'GET',
      path: '/devices/{serial}/cellularGateway/settings',
      tags: ['MG LAN settings'],
      summary: 'Show the LAN Settings of a MG',
      description: 'Show the LAN Settings of a MG',
      successDescription: 'Successful operation',
    })
    .input(z.object({ serial: z.string() }))
    .output(z.object({})),
  putDevicesSerialCellularGatewaySettings: oc
    .route({
      method: 'PUT',
      path: '/devices/{serial}/cellularGateway/settings',
      tags: ['MG LAN settings'],
      summary: 'Update the LAN Settings for a single MG.',
      description: 'Update the LAN Settings for a single MG.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        serial: z.string(),
        fixedIpAssignments: z
          .array(
            z.object({
              ip: z
                .string()
                .meta({
                  description: 'The IP address you want to assign to a specific server or device',
                }),
              mac: z
                .string()
                .meta({
                  description:
                    'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                }),
              name: z
                .string()
                .meta({ description: 'A descriptive name of the assignment' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'list of all fixed IP assignments for a single MG' })
          .exactOptional(),
        reservedIpRanges: z
          .array(
            z.object({
              comment: z.string().meta({ description: 'Comment explaining the reserved IP range' }),
              end: z
                .string()
                .meta({ description: 'Ending IP included in the reserved range of IPs' }),
              start: z
                .string()
                .meta({ description: 'Starting IP included in the reserved range of IPs' }),
            }),
          )
          .meta({ description: 'list of all reserved IP ranges for a single MG' })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getDevicesSerialCellularGatewaySettingsPortForwardingRules: oc
    .route({
      method: 'GET',
      path: '/devices/{serial}/cellularGateway/settings/portForwardingRules',
      tags: ['MG port forwarding rules'],
      summary: 'Returns the port forwarding rules for a single MG.',
      description: 'Returns the port forwarding rules for a single MG.',
      successDescription: 'Successful operation',
    })
    .input(z.object({ serial: z.string() }))
    .output(z.object({})),
  putDevicesSerialCellularGatewaySettingsPortForwardingRules: oc
    .route({
      method: 'PUT',
      path: '/devices/{serial}/cellularGateway/settings/portForwardingRules',
      tags: ['MG port forwarding rules'],
      summary: 'Updates the port forwarding rules for a single MG.',
      description: 'Updates the port forwarding rules for a single MG.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        serial: z.string(),
        rules: z
          .array(
            z.object({
              access: z
                .string()
                .meta({
                  description:
                    '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
                }),
              allowedIps: z
                .array(z.string())
                .meta({
                  description:
                    'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                })
                .exactOptional(),
              lanIp: z
                .string()
                .meta({
                  description:
                    'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                }),
              localPort: z
                .string()
                .meta({
                  description:
                    'A port or port ranges that will receive the forwarded traffic from the WAN',
                }),
              name: z
                .string()
                .meta({ description: 'A descriptive name for the rule' })
                .exactOptional(),
              protocol: z.string().meta({ description: 'TCP or UDP' }),
              publicPort: z
                .string()
                .meta({
                  description:
                    'A port or port ranges that will be forwarded to the host on the LAN',
                }),
            }),
          )
          .meta({ description: 'An array of port forwarding params' })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getDevicesSerialClients: oc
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
      z.object({
        serial: z.string(),
        t0: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  postDevicesSerialSwitchPortsCycle: oc
    .route({
      method: 'POST',
      path: '/devices/{serial}/switch/ports/cycle',
      tags: ['Devices'],
      summary: 'Cycle a set of switch ports',
      description: 'Cycle a set of switch ports',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        serial: z.string(),
        ports: z
          .array(z.string())
          .meta({
            description:
              'List of switch ports. Example: [1, 2-5, 1_MA-MOD-8X10G_1, 1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8]',
          }),
      }),
    )
    .output(z.object({})),
  getDevicesSerialSwitchPortStatuses: oc
    .route({
      method: 'GET',
      path: '/devices/{serial}/switchPortStatuses',
      tags: ['Switch ports'],
      summary: 'Return the status for all the ports of a switch',
      description: 'Return the status for all the ports of a switch',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        serial: z.string(),
        t0: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getDevicesSerialSwitchPortStatusesPackets: oc
    .route({
      method: 'GET',
      path: '/devices/{serial}/switchPortStatuses/packets',
      tags: ['Switch ports'],
      summary: 'Return the packet counters for all the ports of a switch',
      description: 'Return the packet counters for all the ports of a switch',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        serial: z.string(),
        t0: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  putDevicesSerialWirelessBluetoothSettings: oc
    .route({
      method: 'PUT',
      path: '/devices/{serial}/wireless/bluetooth/settings',
      tags: ['Bluetooth settings'],
      summary: 'Update the bluetooth settings for a wireless device',
      description: 'Update the bluetooth settings for a wireless device',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        serial: z.string(),
        major: z
          .int()
          .meta({
            description:
              "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
          })
          .exactOptional(),
        minor: z
          .int()
          .meta({
            description:
              "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
          })
          .exactOptional(),
        uuid: z
          .string()
          .meta({
            description:
              "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        major: z
          .int()
          .meta({
            description:
              "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
          })
          .exactOptional(),
        minor: z
          .int()
          .meta({
            description:
              "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
          })
          .exactOptional(),
        uuid: z
          .string()
          .meta({
            description:
              "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
          })
          .exactOptional(),
      }),
    ),
  getNetworksNetworkId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}',
      tags: ['Networks'],
      summary: 'Return a network',
      description: 'Return a network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkId: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}',
      tags: ['Networks'],
      summary: 'Update a network',
      description: 'Update a network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        disableMyMerakiCom: z
          .boolean()
          .meta({
            description:
              "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
          })
          .exactOptional(),
        disableRemoteStatusPage: z
          .boolean()
          .meta({
            description:
              "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
          })
          .exactOptional(),
        enrollmentString: z
          .string()
          .meta({
            description:
              'A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the network' }).exactOptional(),
        tags: z
          .string()
          .meta({ description: 'A space-separated list of tags to be applied to the network' })
          .exactOptional(),
        timeZone: z
          .string()
          .meta({
            description:
              "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  deleteNetworksNetworkId: oc
    .route({
      method: 'DELETE',
      path: '/networks/{networkId}',
      tags: ['Networks'],
      summary: 'Delete a network',
      description: 'Delete a network',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() })),
  getNetworksNetworkIdAccessPolicies: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/accessPolicies',
      tags: ['Switch access policies'],
      summary: 'List the access policies for this network',
      description: 'List the access policies for this network. Only valid for MS networks.',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({}))),
  getNetworksNetworkIdAirMarshal: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/airMarshal',
      tags: ['Networks'],
      summary: 'List Air Marshal scan results from a network',
      description: 'List Air Marshal scan results from a network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getNetworksNetworkIdAlertSettings: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/alertSettings',
      tags: ['Alert settings'],
      summary: 'Return the alert configuration for this network',
      description: 'Return the alert configuration for this network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdAlertSettings: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/alertSettings',
      tags: ['Alert settings'],
      summary: 'Update the alert configuration for this network',
      description: 'Update the alert configuration for this network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        alerts: z
          .array(
            z.object({
              alertDestinations: z
                .object({
                  allAdmins: z
                    .boolean()
                    .meta({
                      description:
                        'If true, then all network admins will receive emails for this alert',
                    })
                    .exactOptional(),
                  emails: z
                    .array(z.string())
                    .meta({
                      description: 'A list of emails that will receive information about the alert',
                    })
                    .exactOptional(),
                  httpServerIds: z
                    .array(z.string())
                    .meta({
                      description: 'A list of HTTP server IDs to send a Webhook to for this alert',
                    })
                    .exactOptional(),
                  snmp: z
                    .boolean()
                    .meta({
                      description:
                        'If true, then an SNMP trap will be sent for this alert if there is an SNMP trap server configured for this network',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'A hash of destinations for this specific alert' })
                .exactOptional(),
              enabled: z
                .boolean()
                .meta({ description: 'A boolean depicting if the alert is turned on or off' })
                .exactOptional(),
              filters: z
                .object({})
                .meta({
                  description:
                    'A hash of specific configuration data for the alert. Only filters specific to the alert will be updated.',
                })
                .exactOptional(),
              type: z.string().meta({ description: 'The type of alert' }),
            }),
          )
          .meta({
            description:
              'Alert-specific configuration for each type. Only alerts that pertain to the network can be updated.',
          })
          .exactOptional(),
        defaultDestinations: z
          .object({
            allAdmins: z
              .boolean()
              .meta({ description: 'If true, then all network admins will receive emails.' })
              .exactOptional(),
            emails: z
              .array(z.string())
              .meta({ description: 'A list of emails that will recieve the alert(s).' })
              .exactOptional(),
            httpServerIds: z
              .array(z.string())
              .meta({ description: 'A list of HTTP server IDs to send a Webhook to' })
              .exactOptional(),
            snmp: z
              .boolean()
              .meta({
                description:
                  'If true, then an SNMP trap will be sent if there is an SNMP trap server configured for this network.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The network-wide destinations for all alerts on the network.' })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdApplianceFirewallInboundFirewallRules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/appliance/firewall/inboundFirewallRules',
      tags: ['MX L3 inbound firewall'],
      summary: 'Return the inbound firewall rules for an MX network',
      description: 'Return the inbound firewall rules for an MX network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdApplianceFirewallInboundFirewallRules: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/appliance/firewall/inboundFirewallRules',
      tags: ['MX L3 inbound firewall'],
      summary: 'Update the inbound firewall rules of an MX network',
      description: 'Update the inbound firewall rules of an MX network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        rules: z
          .array(
            z.object({
              comment: z
                .string()
                .meta({ description: 'Description of the rule (optional)' })
                .exactOptional(),
              destCidr: z
                .string()
                .meta({
                  description:
                    "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                }),
              destPort: z
                .string()
                .meta({
                  description:
                    "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                })
                .exactOptional(),
              policy: z
                .enum(['allow', 'deny'])
                .meta({ description: "'allow' or 'deny' traffic specified by this rule" }),
              protocol: z
                .enum(['any', 'icmp', 'icmp6', 'tcp', 'udp'])
                .meta({
                  description:
                    "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                }),
              srcCidr: z
                .string()
                .meta({
                  description:
                    "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                }),
              srcPort: z
                .string()
                .meta({
                  description:
                    "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                })
                .exactOptional(),
              syslogEnabled: z
                .boolean()
                .meta({
                  description:
                    'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'An ordered array of the firewall rules (not including the default rule)',
          })
          .exactOptional(),
        syslogDefaultRule: z
          .boolean()
          .meta({
            description:
              "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdAppliancePorts: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/appliancePorts',
      tags: ['MX VLAN ports'],
      summary: 'List per-port VLAN settings for all ports of a MX.',
      description: 'List per-port VLAN settings for all ports of a MX.',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({}))),
  getNetworksNetworkIdAppliancePortsAppliancePortId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/appliancePorts/{appliancePortId}',
      tags: ['MX VLAN ports'],
      summary: 'Return per-port VLAN settings for a single MX port.',
      description: 'Return per-port VLAN settings for a single MX port.',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), appliancePortId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdAppliancePortsAppliancePortId: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/appliancePorts/{appliancePortId}',
      tags: ['MX VLAN ports'],
      summary: 'Update the per-port VLAN settings for a single MX port.',
      description: 'Update the per-port VLAN settings for a single MX port.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        appliancePortId: z.string(),
        accessPolicy: z
          .string()
          .meta({
            description:
              "The name of the policy. Only applicable to Access ports. Valid values are: 'open', '8021x-radius', 'mac-radius', 'hybris-radius' for MX64 or Z3 or any MX supporting the per port authentication feature. Otherwise, 'open' is the only valid value and 'open' is the default value if the field is missing.",
          })
          .exactOptional(),
        allowedVlans: z
          .string()
          .meta({
            description:
              "Comma-delimited list of the VLAN ID's allowed on the port, or 'all' to permit all VLAN's on the port.",
          })
          .exactOptional(),
        dropUntaggedTraffic: z
          .boolean()
          .meta({
            description:
              'Trunk port can Drop all Untagged traffic. When true, no VLAN is required. Access ports cannot have dropUntaggedTraffic set to true.',
          })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'The status of the port' }).exactOptional(),
        type: z
          .string()
          .meta({ description: "The type of the port: 'access' or 'trunk'." })
          .exactOptional(),
        vlan: z
          .int()
          .meta({
            description:
              'Native VLAN when the port is in Trunk mode. Access VLAN when the port is in Access mode.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  postNetworksNetworkIdBind: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/bind',
      tags: ['Networks'],
      summary: 'Bind a network to a template.',
      description: 'Bind a network to a template.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        autoBind: z
          .boolean()
          .meta({
            description:
              "Optional boolean indicating whether the network's switches should automatically bind to profiles of the same model. Defaults to false if left unspecified. This option only affects switch networks and switch templates. Auto-bind is not valid unless the switch template has at least one profile and has at most one profile per switch model.",
          })
          .exactOptional(),
        configTemplateId: z
          .string()
          .meta({ description: 'The ID of the template to which the network should be bound.' }),
      }),
    ),
  getNetworksNetworkIdBluetoothClients: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/bluetoothClients',
      tags: ['Bluetooth clients'],
      summary: 'List the Bluetooth clients seen by APs in this network',
      description: 'List the Bluetooth clients seen by APs in this network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        includeConnectivityHistory: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getNetworksNetworkIdBluetoothClientsBluetoothClientId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/bluetoothClients/{bluetoothClientId}',
      tags: ['Bluetooth clients'],
      summary: 'Return a Bluetooth client',
      description:
        'Return a Bluetooth client. Bluetooth clients can be identified by their ID or their MAC.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        bluetoothClientId: z.string(),
        includeConnectivityHistory: z.stringbool().exactOptional(),
        connectivityHistoryTimespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdBluetoothSettings: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/bluetoothSettings',
      tags: ['Bluetooth settings'],
      summary:
        'Return the Bluetooth settings for a network. <a href="https://documentation.meraki.com/MR/Bluetooth/Bluetooth_Low_Energy_(BLE)">Bluetooth settings</a> must be enabled on the network.',
      description:
        'Return the Bluetooth settings for a network. <a href="https://documentation.meraki.com/MR/Bluetooth/Bluetooth_Low_Energy_(BLE)">Bluetooth settings</a> must be enabled on the network.',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(
      z.object({
        advertisingEnabled: z
          .boolean()
          .meta({ description: 'Whether APs will advertise beacons.' })
          .exactOptional(),
        major: z
          .int()
          .meta({
            description:
              "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
          })
          .exactOptional(),
        majorMinorAssignmentMode: z
          .string()
          .meta({
            description:
              "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
          })
          .exactOptional(),
        minor: z
          .int()
          .meta({
            description:
              "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
          })
          .exactOptional(),
        scanningEnabled: z
          .boolean()
          .meta({ description: 'Whether APs will scan for Bluetooth enabled clients.' })
          .exactOptional(),
        uuid: z
          .string()
          .meta({ description: 'The UUID to be used in the beacon identifier.' })
          .exactOptional(),
      }),
    ),
  putNetworksNetworkIdBluetoothSettings: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/bluetoothSettings',
      tags: ['Bluetooth settings'],
      summary: 'Update the Bluetooth settings for a network',
      description:
        'Update the Bluetooth settings for a network. See the docs page for <a href="https://documentation.meraki.com/MR/Bluetooth/Bluetooth_Low_Energy_(BLE)">Bluetooth settings</a>.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        advertisingEnabled: z
          .boolean()
          .meta({ description: 'Whether APs will advertise beacons.' })
          .exactOptional(),
        major: z
          .int()
          .meta({
            description:
              "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
          })
          .exactOptional(),
        majorMinorAssignmentMode: z
          .enum(['Non-unique', 'Unique'])
          .meta({
            description:
              "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
          })
          .exactOptional(),
        minor: z
          .int()
          .meta({
            description:
              "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
          })
          .exactOptional(),
        scanningEnabled: z
          .boolean()
          .meta({ description: 'Whether APs will scan for Bluetooth enabled clients.' })
          .exactOptional(),
        uuid: z
          .string()
          .meta({ description: 'The UUID to be used in the beacon identifier.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        advertisingEnabled: z
          .boolean()
          .meta({ description: 'Whether APs will advertise beacons.' })
          .exactOptional(),
        major: z
          .int()
          .meta({
            description:
              "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
          })
          .exactOptional(),
        majorMinorAssignmentMode: z
          .string()
          .meta({
            description:
              "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
          })
          .exactOptional(),
        minor: z
          .int()
          .meta({
            description:
              "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
          })
          .exactOptional(),
        scanningEnabled: z
          .boolean()
          .meta({ description: 'Whether APs will scan for Bluetooth enabled clients.' })
          .exactOptional(),
        uuid: z
          .string()
          .meta({ description: 'The UUID to be used in the beacon identifier.' })
          .exactOptional(),
      }),
    ),
  getNetworksNetworkIdCameraQualityRetentionProfiles: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/camera/qualityRetentionProfiles',
      tags: ['Camera quality retention profiles'],
      summary: 'List the quality retention profiles for this network',
      description: 'List the quality retention profiles for this network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({}))),
  postNetworksNetworkIdCameraQualityRetentionProfiles: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/camera/qualityRetentionProfiles',
      tags: ['Camera quality retention profiles'],
      summary: 'Creates new quality retention profile for this network.',
      description: 'Creates new quality retention profile for this network.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        audioRecordingEnabled: z
          .boolean()
          .meta({
            description:
              'Whether or not to record audio. Can be either true or false. Defaults to false.',
          })
          .exactOptional(),
        cloudArchiveEnabled: z
          .boolean()
          .meta({
            description:
              'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
          })
          .exactOptional(),
        maxRetentionDays: z
          .int()
          .meta({
            description:
              "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be one of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 30, 60, 90] days.",
          })
          .exactOptional(),
        motionBasedRetentionEnabled: z
          .boolean()
          .meta({
            description:
              'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
          })
          .exactOptional(),
        motionDetectorVersion: z
          .int()
          .meta({
            description:
              'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the new profile. Must be unique. This parameter is required.',
          }),
        restrictedBandwidthModeEnabled: z
          .boolean()
          .meta({
            description:
              'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
          })
          .exactOptional(),
        scheduleId: z
          .string()
          .meta({
            description:
              "Schedule for which this camera will record video, or 'null' to always record.",
          })
          .exactOptional(),
        videoSettings: z
          .object({
            'MV12/MV22/MV72': z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1280x720', '1920x1080'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV12/MV22/MV72 camera models.' })
              .exactOptional(),
            MV12WE: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1280x720', '1920x1080'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV12WE camera models.' })
              .exactOptional(),
            MV13: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1080x1080', '2688x1512'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2688x1512'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV13 camera models.' })
              .exactOptional(),
            'MV21/MV71': z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .literal('1280x720')
                  .meta({ description: "Resolution of the camera. Can be one of '1280x720'." }),
              })
              .meta({ description: 'Quality and resolution for MV21/MV71 camera models.' })
              .exactOptional(),
            'MV22X/MV72X': z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1280x720', '1920x1080', '2688x1512'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1280x720', '1920x1080' or '2688x1512'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV22X/MV72X camera models.' })
              .exactOptional(),
            MV32: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1080x1080', '2058x2058'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2058x2058'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV32 camera models.' })
              .exactOptional(),
            MV33: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1080x1080', '2112x2112'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV33 camera models.' })
              .exactOptional(),
            MV52: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1280x720', '1920x1080', '2688x1512', '3840x2160'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1280x720', '1920x1080', '2688x1512' or '3840x2160'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV52 camera models.' })
              .exactOptional(),
            MV63: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1920x1080', '2688x1512'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1920x1080' or '2688x1512'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV63 camera models.' })
              .exactOptional(),
            MV63X: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1920x1080', '2688x1512', '3840x2160'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV63X camera models.' })
              .exactOptional(),
            MV93: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1080x1080', '2112x2112'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV93 camera models.' })
              .exactOptional(),
            MV93X: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1080x1080', '2112x2112', '2880x2880'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV93X camera models.' })
              .exactOptional(),
          })
          .meta({ description: 'Video quality and resolution settings for all the camera models.' })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/camera/qualityRetentionProfiles/{qualityRetentionProfileId}',
      tags: ['Camera quality retention profiles'],
      summary: 'Retrieve a single quality retention profile',
      description: 'Retrieve a single quality retention profile',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), qualityRetentionProfileId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileId: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/camera/qualityRetentionProfiles/{qualityRetentionProfileId}',
      tags: ['Camera quality retention profiles'],
      summary: 'Update an existing quality retention profile for this network.',
      description: 'Update an existing quality retention profile for this network.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        qualityRetentionProfileId: z.string(),
        audioRecordingEnabled: z
          .boolean()
          .meta({
            description:
              'Whether or not to record audio. Can be either true or false. Defaults to false.',
          })
          .exactOptional(),
        cloudArchiveEnabled: z
          .boolean()
          .meta({
            description:
              'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
          })
          .exactOptional(),
        maxRetentionDays: z
          .int()
          .meta({
            description:
              "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be one of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 30, 60, 90] days.",
          })
          .exactOptional(),
        motionBasedRetentionEnabled: z
          .boolean()
          .meta({
            description:
              'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
          })
          .exactOptional(),
        motionDetectorVersion: z
          .int()
          .meta({
            description:
              'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the new profile. Must be unique.' })
          .exactOptional(),
        restrictedBandwidthModeEnabled: z
          .boolean()
          .meta({
            description:
              'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
          })
          .exactOptional(),
        scheduleId: z
          .string()
          .meta({
            description:
              "Schedule for which this camera will record video, or 'null' to always record.",
          })
          .exactOptional(),
        videoSettings: z
          .object({
            'MV12/MV22/MV72': z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1280x720', '1920x1080'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV12/MV22/MV72 camera models.' })
              .exactOptional(),
            MV12WE: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1280x720', '1920x1080'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV12WE camera models.' })
              .exactOptional(),
            MV13: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1080x1080', '2688x1512'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2688x1512'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV13 camera models.' })
              .exactOptional(),
            'MV21/MV71': z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .literal('1280x720')
                  .meta({ description: "Resolution of the camera. Can be one of '1280x720'." }),
              })
              .meta({ description: 'Quality and resolution for MV21/MV71 camera models.' })
              .exactOptional(),
            'MV22X/MV72X': z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1280x720', '1920x1080', '2688x1512'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1280x720', '1920x1080' or '2688x1512'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV22X/MV72X camera models.' })
              .exactOptional(),
            MV32: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1080x1080', '2058x2058'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2058x2058'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV32 camera models.' })
              .exactOptional(),
            MV33: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1080x1080', '2112x2112'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV33 camera models.' })
              .exactOptional(),
            MV52: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1280x720', '1920x1080', '2688x1512', '3840x2160'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1280x720', '1920x1080', '2688x1512' or '3840x2160'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV52 camera models.' })
              .exactOptional(),
            MV63: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1920x1080', '2688x1512'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1920x1080' or '2688x1512'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV63 camera models.' })
              .exactOptional(),
            MV63X: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1920x1080', '2688x1512', '3840x2160'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV63X camera models.' })
              .exactOptional(),
            MV93: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1080x1080', '2112x2112'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV93 camera models.' })
              .exactOptional(),
            MV93X: z
              .object({
                quality: z
                  .enum(['Enhanced', 'High', 'Standard'])
                  .meta({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                resolution: z
                  .enum(['1080x1080', '2112x2112', '2880x2880'])
                  .meta({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
                  }),
              })
              .meta({ description: 'Quality and resolution for MV93X camera models.' })
              .exactOptional(),
          })
          .meta({ description: 'Video quality and resolution settings for all the camera models.' })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  deleteNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileId: oc
    .route({
      method: 'DELETE',
      path: '/networks/{networkId}/camera/qualityRetentionProfiles/{qualityRetentionProfileId}',
      tags: ['Camera quality retention profiles'],
      summary: 'Delete an existing quality retention profile for this network.',
      description: 'Delete an existing quality retention profile for this network.',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), qualityRetentionProfileId: z.string() })),
  getNetworksNetworkIdCameraSchedules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/camera/schedules',
      tags: ['Cameras'],
      summary: 'Returns a list of all camera recording schedules.',
      description: 'Returns a list of all camera recording schedules.',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({}))),
  postNetworksNetworkIdCamerasSerialSnapshot: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/cameras/{serial}/snapshot',
      tags: ['Cameras'],
      summary:
        'Generate a snapshot of what the camera sees at the specified time and return a link to that image.',
      description:
        'Generate a snapshot of what the camera sees at the specified time and return a link to that image.',
      successStatus: 202,
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        serial: z.string(),
        fullframe: z
          .boolean()
          .meta({
            description:
              '[optional] If set to "true" the snapshot will be taken at full sensor resolution. This will error if used with timestamp.',
          })
          .exactOptional(),
        timestamp: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              '[optional] The snapshot will be taken from this time on the camera. The timestamp is expected to be in ISO 8601 format. If no timestamp is specified, we will assume current time.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdCamerasSerialVideoLink: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/cameras/{serial}/videoLink',
      tags: ['Cameras'],
      summary: 'Returns video link to the specified camera',
      description:
        'Returns video link to the specified camera. If a timestamp is supplied, it links to that timestamp.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        serial: z.string(),
        timestamp: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdCellularFirewallRules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/cellularFirewallRules',
      tags: ['MX cellular firewall'],
      summary: 'Return the cellular firewall rules for an MX network',
      description: 'Return the cellular firewall rules for an MX network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({}))),
  putNetworksNetworkIdCellularFirewallRules: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/cellularFirewallRules',
      tags: ['MX cellular firewall'],
      summary: 'Update the cellular firewall rules of an MX network',
      description: 'Update the cellular firewall rules of an MX network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        rules: z
          .array(
            z.object({
              comment: z
                .string()
                .meta({ description: 'Description of the rule (optional)' })
                .exactOptional(),
              destCidr: z
                .string()
                .meta({
                  description:
                    "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                }),
              destPort: z
                .string()
                .meta({
                  description:
                    "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                })
                .exactOptional(),
              policy: z
                .enum(['allow', 'deny'])
                .meta({ description: "'allow' or 'deny' traffic specified by this rule" }),
              protocol: z
                .enum(['any', 'icmp', 'icmp6', 'tcp', 'udp'])
                .meta({
                  description:
                    "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                }),
              srcCidr: z
                .string()
                .meta({
                  description:
                    "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                }),
              srcPort: z
                .string()
                .meta({
                  description:
                    "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                })
                .exactOptional(),
              syslogEnabled: z
                .boolean()
                .meta({
                  description:
                    'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'An ordered array of the firewall rules (not including the default rule)',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getNetworksNetworkIdClients: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/clients',
      tags: ['Clients'],
      summary: 'List the clients that have used this network in the timespan',
      description: 'List the clients that have used this network in the timespan',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        description: z
          .string()
          .meta({ description: 'Short description of the client' })
          .exactOptional(),
        firstSeen: z
          .int()
          .meta({ description: 'Timestamp client was first seen in the network' })
          .exactOptional(),
        groupPolicy8021x: z
          .string()
          .meta({ description: '802.1x group policy of the client' })
          .exactOptional(),
        id: z.string().meta({ description: 'The ID of the client' }).exactOptional(),
        ip: z.string().meta({ description: 'The IP address of the client' }).exactOptional(),
        ip6: z.string().meta({ description: 'The IPv6 address of the client' }).exactOptional(),
        ip6Local: z
          .string()
          .meta({ description: 'Local IPv6 address of the client' })
          .exactOptional(),
        lastSeen: z
          .int()
          .meta({ description: 'Timestamp client was last seen in the network' })
          .exactOptional(),
        mac: z.string().meta({ description: 'The MAC address of the client' }).exactOptional(),
        manufacturer: z
          .string()
          .meta({ description: 'Manufacturer of the client' })
          .exactOptional(),
        notes: z.string().meta({ description: 'Notes on the client' }).exactOptional(),
        os: z.string().meta({ description: 'The operating system of the client' }).exactOptional(),
        recentDeviceMac: z
          .string()
          .meta({
            description: 'The MAC address of the node that the device was last connected to',
          })
          .exactOptional(),
        recentDeviceName: z
          .string()
          .meta({ description: 'The name of the node the device was last connected to' })
          .exactOptional(),
        recentDeviceSerial: z
          .string()
          .meta({ description: 'The serial of the node the device was last connected to' })
          .exactOptional(),
        smInstalled: z
          .boolean()
          .meta({ description: 'Status of SM for the client' })
          .exactOptional(),
        ssid: z
          .string()
          .meta({ description: 'The name of the SSID that the client is connected to' })
          .exactOptional(),
        status: z
          .enum(['Offline', 'Online'])
          .meta({ description: 'The connection status of the client' })
          .exactOptional(),
        switchport: z
          .string()
          .meta({ description: 'The switch port that the client is connected to' })
          .exactOptional(),
        usage: z
          .object({
            recv: z.float32().meta({ description: 'Usage received by the client' }).exactOptional(),
            sent: z.float32().meta({ description: 'Usage sent by the client' }).exactOptional(),
          })
          .meta({ description: 'Usage, sent and received' })
          .exactOptional(),
        user: z
          .string()
          .meta({ description: 'The username of the user of the client' })
          .exactOptional(),
        vlan: z
          .string()
          .meta({ description: 'The name of the VLAN that the client is connected to' })
          .exactOptional(),
      }),
    ),
  getNetworksNetworkIdClientsConnectionStats: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/clients/connectionStats',
      tags: ['Wireless health'],
      summary: 'Aggregated connectivity info for this network, grouped by clients',
      description: 'Aggregated connectivity info for this network, grouped by clients',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        vlan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        apTag: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getNetworksNetworkIdClientsLatencyStats: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/clients/latencyStats',
      tags: ['Wireless health'],
      summary: 'Aggregated latency info for this network, grouped by clients',
      description: 'Aggregated latency info for this network, grouped by clients',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        vlan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        apTag: z.string().exactOptional(),
        fields: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  postNetworksNetworkIdClientsProvision: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/clients/provision',
      tags: ['Clients'],
      summary: 'Provisions a client with a name and policy',
      description:
        'Provisions a client with a name and policy. Clients can be provisioned before they associate to the network.',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        devicePolicy: z
          .enum(['Allowed', 'Blocked', 'Group policy', 'Normal', 'Per connection', 'Whitelisted'])
          .meta({
            description:
              "The policy to apply to the specified client. Can be 'Group policy', 'Whitelisted', 'Allowed', 'Blocked', 'Per connection' or 'Normal'. Required.",
          }),
        groupPolicyId: z
          .string()
          .meta({
            description:
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
          })
          .exactOptional(),
        mac: z.string().meta({ description: 'The MAC address of the client. Required.' }),
        name: z
          .string()
          .meta({ description: 'The display name for the client. Optional. Limited to 255 bytes.' })
          .exactOptional(),
        policiesBySecurityAppliance: z
          .object({
            devicePolicy: z
              .enum(['Blocked', 'Normal', 'Whitelisted'])
              .meta({
                description:
                  "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked' or 'Normal'. Required.",
              })
              .exactOptional(),
          })
          .meta({
            description:
              'An object, describing what the policy-connection association is for the security appliance. (Only relevant if the security appliance is actually within the network)',
          })
          .exactOptional(),
        policiesBySsid: z
          .object({
            '0': z
              .object({
                devicePolicy: z
                  .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                  .meta({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                groupPolicyId: z
                  .string()
                  .meta({
                    description:
                      'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The number for the SSID' })
              .exactOptional(),
            '1': z
              .object({
                devicePolicy: z
                  .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                  .meta({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                groupPolicyId: z
                  .string()
                  .meta({
                    description:
                      'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The number for the SSID' })
              .exactOptional(),
            '2': z
              .object({
                devicePolicy: z
                  .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                  .meta({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                groupPolicyId: z
                  .string()
                  .meta({
                    description:
                      'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The number for the SSID' })
              .exactOptional(),
            '3': z
              .object({
                devicePolicy: z
                  .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                  .meta({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                groupPolicyId: z
                  .string()
                  .meta({
                    description:
                      'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The number for the SSID' })
              .exactOptional(),
            '4': z
              .object({
                devicePolicy: z
                  .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                  .meta({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                groupPolicyId: z
                  .string()
                  .meta({
                    description:
                      'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The number for the SSID' })
              .exactOptional(),
            '5': z
              .object({
                devicePolicy: z
                  .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                  .meta({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                groupPolicyId: z
                  .string()
                  .meta({
                    description:
                      'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The number for the SSID' })
              .exactOptional(),
            '6': z
              .object({
                devicePolicy: z
                  .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                  .meta({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                groupPolicyId: z
                  .string()
                  .meta({
                    description:
                      'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The number for the SSID' })
              .exactOptional(),
            '7': z
              .object({
                devicePolicy: z
                  .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                  .meta({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                groupPolicyId: z
                  .string()
                  .meta({
                    description:
                      'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The number for the SSID' })
              .exactOptional(),
            '8': z
              .object({
                devicePolicy: z
                  .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                  .meta({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                groupPolicyId: z
                  .string()
                  .meta({
                    description:
                      'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The number for the SSID' })
              .exactOptional(),
            '9': z
              .object({
                devicePolicy: z
                  .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                  .meta({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                groupPolicyId: z
                  .string()
                  .meta({
                    description:
                      'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The number for the SSID' })
              .exactOptional(),
            '10': z
              .object({
                devicePolicy: z
                  .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                  .meta({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                groupPolicyId: z
                  .string()
                  .meta({
                    description:
                      'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The number for the SSID' })
              .exactOptional(),
            '11': z
              .object({
                devicePolicy: z
                  .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                  .meta({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                groupPolicyId: z
                  .string()
                  .meta({
                    description:
                      'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The number for the SSID' })
              .exactOptional(),
            '12': z
              .object({
                devicePolicy: z
                  .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                  .meta({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                groupPolicyId: z
                  .string()
                  .meta({
                    description:
                      'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The number for the SSID' })
              .exactOptional(),
            '13': z
              .object({
                devicePolicy: z
                  .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                  .meta({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                groupPolicyId: z
                  .string()
                  .meta({
                    description:
                      'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The number for the SSID' })
              .exactOptional(),
            '14': z
              .object({
                devicePolicy: z
                  .enum(['Blocked', 'Group policy', 'Normal', 'Whitelisted'])
                  .meta({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                groupPolicyId: z
                  .string()
                  .meta({
                    description:
                      'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The number for the SSID' })
              .exactOptional(),
          })
          .meta({
            description:
              "An object, describing the policy-connection associations for each active SSID within the network. Keys should be the number of enabled SSIDs, mapping to an object describing the client's policy",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdClientsClientId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/clients/{clientId}',
      tags: ['Clients'],
      summary: 'Return the client associated with the given identifier',
      description:
        'Return the client associated with the given identifier. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), clientId: z.string() }))
    .output(z.object({})),
  getNetworksNetworkIdClientsClientIdConnectionStats: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/clients/{clientId}/connectionStats',
      tags: ['Wireless health'],
      summary: 'Aggregated connectivity info for a given client on this network',
      description:
        'Aggregated connectivity info for a given client on this network. Clients are identified by their MAC.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        clientId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        vlan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        apTag: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdClientsClientIdEvents: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/clients/{clientId}/events',
      tags: ['Clients'],
      summary: 'Return the events associated with this client',
      description:
        'Return the events associated with this client. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        clientId: z.string(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getNetworksNetworkIdClientsClientIdLatencyHistory: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/clients/{clientId}/latencyHistory',
      tags: ['Clients'],
      summary: 'Return the latency history for a client',
      description:
        'Return the latency history for a client. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP. The latency data is from a sample of 2% of packets and is grouped into 4 traffic categories: background, best effort, video, voice. Within these categories the sampled packet counters are bucketed by latency in milliseconds.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        clientId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        resolution: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getNetworksNetworkIdClientsClientIdLatencyStats: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/clients/{clientId}/latencyStats',
      tags: ['Wireless health'],
      summary: 'Aggregated latency info for a given client on this network',
      description:
        'Aggregated latency info for a given client on this network. Clients are identified by their MAC.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        clientId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        vlan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        apTag: z.string().exactOptional(),
        fields: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdClientsClientIdPolicy: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/clients/{clientId}/policy',
      tags: ['Clients'],
      summary: 'Return the policy assigned to a client on the network',
      description:
        'Return the policy assigned to a client on the network. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), clientId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdClientsClientIdPolicy: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/clients/{clientId}/policy',
      tags: ['Clients'],
      summary: 'Update the policy assigned to a client on the network',
      description:
        'Update the policy assigned to a client on the network. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        clientId: z.string(),
        devicePolicy: z
          .string()
          .meta({
            description:
              "The policy to assign. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
          }),
        groupPolicyId: z
          .string()
          .meta({
            description:
              "[optional] If 'devicePolicy' is set to 'Group policy' this param is used to specify the group policy ID.",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdClientsClientIdSplashAuthorizationStatus: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/clients/{clientId}/splashAuthorizationStatus',
      tags: ['Clients'],
      summary:
        "Return the splash authorization for a client, for each SSID they've associated with through splash",
      description:
        "Return the splash authorization for a client, for each SSID they've associated with through splash. Only enabled SSIDs with Click-through splash enabled will be included. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.",
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), clientId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdClientsClientIdSplashAuthorizationStatus: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/clients/{clientId}/splashAuthorizationStatus',
      tags: ['Clients'],
      summary: "Update a client's splash authorization",
      description:
        "Update a client's splash authorization. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.",
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        clientId: z.string(),
        ssids: z
          .object({
            '0': z
              .object({
                isAuthorized: z
                  .boolean()
                  .meta({ description: 'New authorization status for the SSID (true, false).' })
                  .exactOptional(),
              })
              .meta({ description: 'Splash authorization for SSID 0' })
              .exactOptional(),
            '1': z
              .object({
                isAuthorized: z
                  .boolean()
                  .meta({ description: 'New authorization status for the SSID (true, false).' })
                  .exactOptional(),
              })
              .meta({ description: 'Splash authorization for SSID 1' })
              .exactOptional(),
            '2': z
              .object({
                isAuthorized: z
                  .boolean()
                  .meta({ description: 'New authorization status for the SSID (true, false).' })
                  .exactOptional(),
              })
              .meta({ description: 'Splash authorization for SSID 2' })
              .exactOptional(),
            '3': z
              .object({
                isAuthorized: z
                  .boolean()
                  .meta({ description: 'New authorization status for the SSID (true, false).' })
                  .exactOptional(),
              })
              .meta({ description: 'Splash authorization for SSID 3' })
              .exactOptional(),
            '4': z
              .object({
                isAuthorized: z
                  .boolean()
                  .meta({ description: 'New authorization status for the SSID (true, false).' })
                  .exactOptional(),
              })
              .meta({ description: 'Splash authorization for SSID 4' })
              .exactOptional(),
            '5': z
              .object({
                isAuthorized: z
                  .boolean()
                  .meta({ description: 'New authorization status for the SSID (true, false).' })
                  .exactOptional(),
              })
              .meta({ description: 'Splash authorization for SSID 5' })
              .exactOptional(),
            '6': z
              .object({
                isAuthorized: z
                  .boolean()
                  .meta({ description: 'New authorization status for the SSID (true, false).' })
                  .exactOptional(),
              })
              .meta({ description: 'Splash authorization for SSID 6' })
              .exactOptional(),
            '7': z
              .object({
                isAuthorized: z
                  .boolean()
                  .meta({ description: 'New authorization status for the SSID (true, false).' })
                  .exactOptional(),
              })
              .meta({ description: 'Splash authorization for SSID 7' })
              .exactOptional(),
            '8': z
              .object({
                isAuthorized: z
                  .boolean()
                  .meta({ description: 'New authorization status for the SSID (true, false).' })
                  .exactOptional(),
              })
              .meta({ description: 'Splash authorization for SSID 8' })
              .exactOptional(),
            '9': z
              .object({
                isAuthorized: z
                  .boolean()
                  .meta({ description: 'New authorization status for the SSID (true, false).' })
                  .exactOptional(),
              })
              .meta({ description: 'Splash authorization for SSID 9' })
              .exactOptional(),
            '10': z
              .object({
                isAuthorized: z
                  .boolean()
                  .meta({ description: 'New authorization status for the SSID (true, false).' })
                  .exactOptional(),
              })
              .meta({ description: 'Splash authorization for SSID 10' })
              .exactOptional(),
            '11': z
              .object({
                isAuthorized: z
                  .boolean()
                  .meta({ description: 'New authorization status for the SSID (true, false).' })
                  .exactOptional(),
              })
              .meta({ description: 'Splash authorization for SSID 11' })
              .exactOptional(),
            '12': z
              .object({
                isAuthorized: z
                  .boolean()
                  .meta({ description: 'New authorization status for the SSID (true, false).' })
                  .exactOptional(),
              })
              .meta({ description: 'Splash authorization for SSID 12' })
              .exactOptional(),
            '13': z
              .object({
                isAuthorized: z
                  .boolean()
                  .meta({ description: 'New authorization status for the SSID (true, false).' })
                  .exactOptional(),
              })
              .meta({ description: 'Splash authorization for SSID 13' })
              .exactOptional(),
            '14': z
              .object({
                isAuthorized: z
                  .boolean()
                  .meta({ description: 'New authorization status for the SSID (true, false).' })
                  .exactOptional(),
              })
              .meta({ description: 'Splash authorization for SSID 14' })
              .exactOptional(),
          })
          .meta({
            description:
              "The target SSIDs. Each SSID must be enabled and must have Click-through splash enabled. For each SSID where isAuthorized is true, the expiration time will automatically be set according to the SSID's splash frequency. Not all networks support configuring all SSIDs",
          }),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdClientsClientIdUsageHistory: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/clients/{clientId}/usageHistory',
      tags: ['Clients'],
      summary: "Return the client's daily usage history",
      description:
        "Return the client's daily usage history. Usage data is in kilobytes. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.",
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), clientId: z.string() }))
    .output(z.array(z.object({}))),
  getNetworksNetworkIdConnectionStats: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/connectionStats',
      tags: ['Wireless health'],
      summary: 'Aggregated connectivity info for this network',
      description: 'Aggregated connectivity info for this network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        vlan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        apTag: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdContentFiltering: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/contentFiltering',
      tags: ['Content filtering rules'],
      summary: 'Return the content filtering settings for an MX network',
      description: 'Return the content filtering settings for an MX network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdContentFiltering: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/contentFiltering',
      tags: ['Content filtering rules'],
      summary: 'Update the content filtering settings for an MX network',
      description: 'Update the content filtering settings for an MX network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        allowedUrlPatterns: z
          .array(z.string())
          .meta({ description: 'A list of URL patterns that are allowed' })
          .exactOptional(),
        blockedUrlCategories: z
          .array(z.string())
          .meta({ description: 'A list of URL categories to block' })
          .exactOptional(),
        blockedUrlPatterns: z
          .array(z.string())
          .meta({ description: 'A list of URL patterns that are blocked' })
          .exactOptional(),
        urlCategoryListSize: z
          .enum(['fullList', 'topSites'])
          .meta({ description: "URL category list size which is either 'topSites' or 'fullList'" })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdContentFilteringCategories: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/contentFiltering/categories',
      tags: ['Content filtering categories'],
      summary: 'List all available content filtering categories for an MX network',
      description: 'List all available content filtering categories for an MX network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  getNetworksNetworkIdDevices: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/devices',
      tags: ['Devices'],
      summary: 'List the devices in a network',
      description: 'List the devices in a network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({}))),
  postNetworksNetworkIdDevicesClaim: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/devices/claim',
      tags: ['Devices'],
      summary:
        'Claim devices into a network. (Note: for recently claimed devices, it may take a few minutes for API requests against that device to succeed)',
      description:
        'Claim devices into a network. (Note: for recently claimed devices, it may take a few minutes for API requests against that device to succeed)',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        serial: z
          .string()
          .meta({ description: '[DEPRECATED] The serial of a device to claim' })
          .exactOptional(),
        serials: z
          .array(z.string())
          .meta({ description: 'A list of serials of devices to claim' })
          .exactOptional(),
      }),
    ),
  getNetworksNetworkIdDevicesConnectionStats: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/devices/connectionStats',
      tags: ['Wireless health'],
      summary: 'Aggregated connectivity info for this network, grouped by node',
      description: 'Aggregated connectivity info for this network, grouped by node',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        vlan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        apTag: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getNetworksNetworkIdDevicesLatencyStats: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/devices/latencyStats',
      tags: ['Wireless health'],
      summary: 'Aggregated latency info for this network, grouped by node',
      description: 'Aggregated latency info for this network, grouped by node',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        vlan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        apTag: z.string().exactOptional(),
        fields: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getNetworksNetworkIdDevicesSerial: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/devices/{serial}',
      tags: ['Devices'],
      summary: 'Return a single device',
      description: 'Return a single device',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), serial: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdDevicesSerial: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/devices/{serial}',
      tags: ['Devices'],
      summary: 'Update the attributes of a device',
      description: 'Update the attributes of a device',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        serial: z.string(),
        address: z.string().meta({ description: 'The address of a device' }).exactOptional(),
        floorPlanId: z
          .string()
          .meta({
            description:
              'The floor plan to associate to this device. null disassociates the device from the floorplan.',
          })
          .exactOptional(),
        lat: z.float32().meta({ description: 'The latitude of a device' }).exactOptional(),
        lng: z.float32().meta({ description: 'The longitude of a device' }).exactOptional(),
        moveMapMarker: z
          .boolean()
          .meta({
            description:
              'Whether or not to set the latitude and longitude of a device based on the new address. Only applies when lat and lng are not specified.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of a device' }).exactOptional(),
        notes: z
          .string()
          .meta({ description: 'The notes for the device. String. Limited to 255 characters.' })
          .exactOptional(),
        switchProfileId: z
          .string()
          .meta({
            description:
              "The ID of a switch profile to bind to the device (for available switch profiles, see the 'Switch Profiles' endpoint). Use null to unbind the switch device from the current profile. For a device to be bindable to a switch profile, it must (1) be a switch, and (2) belong to a network that is bound to a configuration template.",
          })
          .exactOptional(),
        tags: z.string().meta({ description: 'The tags of a device' }).exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdDevicesSerialConnectionStats: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/devices/{serial}/connectionStats',
      tags: ['Wireless health'],
      summary: 'Aggregated connectivity info for a given AP on this network',
      description: 'Aggregated connectivity info for a given AP on this network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        serial: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        vlan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        apTag: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdDevicesSerialLatencyStats: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/devices/{serial}/latencyStats',
      tags: ['Wireless health'],
      summary: 'Aggregated latency info for a given AP on this network',
      description: 'Aggregated latency info for a given AP on this network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        serial: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        vlan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        apTag: z.string().exactOptional(),
        fields: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdDevicesSerialLossAndLatencyHistory: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/devices/{serial}/lossAndLatencyHistory',
      tags: ['Devices'],
      summary:
        'Get the uplink loss percentage and latency in milliseconds for a wired network device.',
      description:
        'Get the uplink loss percentage and latency in milliseconds for a wired network device.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        serial: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        resolution: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        uplink: z.enum(['cellular', 'wan1', 'wan2']).exactOptional(),
        ip: z.string(),
      }),
    )
    .output(z.array(z.object({}))),
  getNetworksNetworkIdDevicesSerialPerformance: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/devices/{serial}/performance',
      tags: ['Devices'],
      summary: 'Return the performance score for a single MX',
      description:
        'Return the performance score for a single MX. Only primary MX devices supported. If no data is available, a 204 error code is returned.',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), serial: z.string() }))
    .output(z.object({})),
  postNetworksNetworkIdDevicesSerialReboot: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/devices/{serial}/reboot',
      tags: ['Devices'],
      summary: 'Reboot a device',
      description: 'Reboot a device',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), serial: z.string() }))
    .output(z.object({})),
  postNetworksNetworkIdDevicesSerialRemove: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/devices/{serial}/remove',
      tags: ['Devices'],
      summary: 'Remove a single device',
      description: 'Remove a single device',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), serial: z.string() })),
  getNetworksNetworkIdDevicesSerialUplink: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/devices/{serial}/uplink',
      tags: ['Devices'],
      summary: 'Return the uplink information for a device.',
      description: 'Return the uplink information for a device.',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), serial: z.string() }))
    .output(z.array(z.object({}))),
  getNetworksNetworkIdDevicesSerialWirelessStatus: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/devices/{serial}/wireless/status',
      tags: ['SSIDs'],
      summary: 'Return the SSID statuses of an access point',
      description: 'Return the SSID statuses of an access point',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), serial: z.string() }))
    .output(z.object({})),
  getNetworksNetworkIdEvents: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/events',
      tags: ['Events'],
      summary: 'List the events for the network',
      description: 'List the events for the network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        productType: z.string().exactOptional(),
        includedEventTypes: z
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
        excludedEventTypes: z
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
        deviceMac: z.string().exactOptional(),
        deviceSerial: z.string().exactOptional(),
        deviceName: z.string().exactOptional(),
        clientIp: z.string().exactOptional(),
        clientMac: z.string().exactOptional(),
        clientName: z.string().exactOptional(),
        smDeviceMac: z.string().exactOptional(),
        smDeviceName: z.string().exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdEventsEventTypes: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/events/eventTypes',
      tags: ['Events'],
      summary: 'List the event type to human-readable description',
      description: 'List the event type to human-readable description',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({}))),
  getNetworksNetworkIdFailedConnections: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/failedConnections',
      tags: ['Wireless health'],
      summary: 'List of all failed client connection events on this network in a given time range',
      description:
        'List of all failed client connection events on this network in a given time range',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        vlan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        apTag: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getNetworksNetworkIdFirewalledServices: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/firewalledServices',
      tags: ['Firewalled services'],
      summary: 'List the appliance services and their accessibility rules',
      description: 'List the appliance services and their accessibility rules',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({}))),
  getNetworksNetworkIdFirewalledServicesService: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/firewalledServices/{service}',
      tags: ['Firewalled services'],
      summary: "Return the accessibility settings of the given service ('ICMP', 'web', or 'SNMP')",
      description:
        "Return the accessibility settings of the given service ('ICMP', 'web', or 'SNMP')",
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), service: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdFirewalledServicesService: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/firewalledServices/{service}',
      tags: ['Firewalled services'],
      summary:
        "Updates the accessibility settings for the given service ('ICMP', 'web', or 'SNMP')",
      description:
        "Updates the accessibility settings for the given service ('ICMP', 'web', or 'SNMP')",
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        service: z.string(),
        access: z
          .enum(['blocked', 'restricted', 'unrestricted'])
          .meta({
            description:
              'A string indicating the rule for which IPs are allowed to use the specified service. Acceptable values are "blocked" (no remote IPs can access the service), "restricted" (only whitelisted IPs can access the service), and "unrestriced" (any remote IP can access the service). This field is required',
          }),
        allowedIps: z
          .array(z.string())
          .meta({
            description:
              'An array of whitelisted IPs that can access the service. This field is required if "access" is set to "restricted". Otherwise this field is ignored',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdFloorPlans: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/floorPlans',
      tags: ['Floor plans'],
      summary: 'List the floor plans that belong to your network',
      description: 'List the floor plans that belong to your network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({}))),
  postNetworksNetworkIdFloorPlans: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/floorPlans',
      tags: ['Floor plans'],
      summary: 'Upload a floor plan',
      description: 'Upload a floor plan',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        bottomLeftCorner: z
          .object({
            lat: z.float32().meta({ description: 'Latitude' }).exactOptional(),
            lng: z.float32().meta({ description: 'Longitude' }).exactOptional(),
          })
          .meta({
            description: 'The longitude and latitude of the bottom left corner of your floor plan.',
          })
          .exactOptional(),
        bottomRightCorner: z
          .object({
            lat: z.float32().meta({ description: 'Latitude' }).exactOptional(),
            lng: z.float32().meta({ description: 'Longitude' }).exactOptional(),
          })
          .meta({
            description:
              'The longitude and latitude of the bottom right corner of your floor plan.',
          })
          .exactOptional(),
        center: z
          .object({
            lat: z.float32().meta({ description: 'Latitude' }).exactOptional(),
            lng: z.float32().meta({ description: 'Longitude' }).exactOptional(),
          })
          .meta({
            description:
              "The longitude and latitude of the center of your floor plan. The 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
          })
          .exactOptional(),
        imageContents: z
          .string()
          .meta({
            description:
              'The file contents (a base 64 encoded string) of your image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in.',
          }),
        name: z.string().meta({ description: 'The name of your floor plan.' }),
        topLeftCorner: z
          .object({
            lat: z.float32().meta({ description: 'Latitude' }).exactOptional(),
            lng: z.float32().meta({ description: 'Longitude' }).exactOptional(),
          })
          .meta({
            description: 'The longitude and latitude of the top left corner of your floor plan.',
          })
          .exactOptional(),
        topRightCorner: z
          .object({
            lat: z.float32().meta({ description: 'Latitude' }).exactOptional(),
            lng: z.float32().meta({ description: 'Longitude' }).exactOptional(),
          })
          .meta({
            description: 'The longitude and latitude of the top right corner of your floor plan.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdFloorPlansFloorPlanId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/floorPlans/{floorPlanId}',
      tags: ['Floor plans'],
      summary: 'Find a floor plan by ID',
      description: 'Find a floor plan by ID',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), floorPlanId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdFloorPlansFloorPlanId: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/floorPlans/{floorPlanId}',
      tags: ['Floor plans'],
      summary: "Update a floor plan's geolocation and other meta data",
      description: "Update a floor plan's geolocation and other meta data",
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        floorPlanId: z.string(),
        bottomLeftCorner: z
          .object({
            lat: z.float32().meta({ description: 'Latitude' }).exactOptional(),
            lng: z.float32().meta({ description: 'Longitude' }).exactOptional(),
          })
          .meta({
            description: 'The longitude and latitude of the bottom left corner of your floor plan.',
          })
          .exactOptional(),
        bottomRightCorner: z
          .object({
            lat: z.float32().meta({ description: 'Latitude' }).exactOptional(),
            lng: z.float32().meta({ description: 'Longitude' }).exactOptional(),
          })
          .meta({
            description:
              'The longitude and latitude of the bottom right corner of your floor plan.',
          })
          .exactOptional(),
        center: z
          .object({
            lat: z.float32().meta({ description: 'Latitude' }).exactOptional(),
            lng: z.float32().meta({ description: 'Longitude' }).exactOptional(),
          })
          .meta({
            description:
              "The longitude and latitude of the center of your floor plan. If you want to change the geolocation data of your floor plan, either the 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
          })
          .exactOptional(),
        imageContents: z
          .string()
          .meta({
            description:
              "The file contents (a base 64 encoded string) of your new image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in. If you upload a new image, and you do NOT specify any new geolocation fields ('center, 'topLeftCorner', etc), the floor plan will be recentered with no rotation in order to maintain the aspect ratio of your new image.",
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of your floor plan.' }).exactOptional(),
        topLeftCorner: z
          .object({
            lat: z.float32().meta({ description: 'Latitude' }).exactOptional(),
            lng: z.float32().meta({ description: 'Longitude' }).exactOptional(),
          })
          .meta({
            description: 'The longitude and latitude of the top left corner of your floor plan.',
          })
          .exactOptional(),
        topRightCorner: z
          .object({
            lat: z.float32().meta({ description: 'Latitude' }).exactOptional(),
            lng: z.float32().meta({ description: 'Longitude' }).exactOptional(),
          })
          .meta({
            description: 'The longitude and latitude of the top right corner of your floor plan.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  deleteNetworksNetworkIdFloorPlansFloorPlanId: oc
    .route({
      method: 'DELETE',
      path: '/networks/{networkId}/floorPlans/{floorPlanId}',
      tags: ['Floor plans'],
      summary: 'Destroy a floor plan',
      description: 'Destroy a floor plan',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), floorPlanId: z.string() })),
  getNetworksNetworkIdL3FirewallRules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/l3FirewallRules',
      tags: ['MX L3 outbound firewall'],
      summary: 'Return the L3 firewall rules for an MX network',
      description: 'Return the L3 firewall rules for an MX network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({}))),
  putNetworksNetworkIdL3FirewallRules: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/l3FirewallRules',
      tags: ['MX L3 outbound firewall'],
      summary: 'Update the L3 firewall rules of an MX network',
      description: 'Update the L3 firewall rules of an MX network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        rules: z
          .array(
            z.object({
              comment: z
                .string()
                .meta({ description: 'Description of the rule (optional)' })
                .exactOptional(),
              destCidr: z
                .string()
                .meta({
                  description:
                    "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                }),
              destPort: z
                .string()
                .meta({
                  description:
                    "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                })
                .exactOptional(),
              policy: z
                .enum(['allow', 'deny'])
                .meta({ description: "'allow' or 'deny' traffic specified by this rule" }),
              protocol: z
                .enum(['any', 'icmp', 'icmp6', 'tcp', 'udp'])
                .meta({
                  description:
                    "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                }),
              srcCidr: z
                .string()
                .meta({
                  description:
                    "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                }),
              srcPort: z
                .string()
                .meta({
                  description:
                    "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                })
                .exactOptional(),
              syslogEnabled: z
                .boolean()
                .meta({
                  description:
                    'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'An ordered array of the firewall rules (not including the default rule)',
          })
          .exactOptional(),
        syslogDefaultRule: z
          .boolean()
          .meta({
            description:
              "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
          })
          .exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getNetworksNetworkIdL7FirewallRules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/l7FirewallRules',
      tags: ['MX L7 firewall'],
      summary: 'List the MX L7 firewall rules for an MX network',
      description: 'List the MX L7 firewall rules for an MX network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdL7FirewallRules: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/l7FirewallRules',
      tags: ['MX L7 firewall'],
      summary: 'Update the MX L7 firewall rules for an MX network',
      description: 'Update the MX L7 firewall rules for an MX network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        rules: z
          .array(
            z.object({
              policy: z
                .literal('deny')
                .meta({ description: "'Deny' traffic specified by this rule" })
                .exactOptional(),
              type: z
                .enum(['application', 'applicationCategory', 'host', 'ipRange', 'port'])
                .meta({
                  description:
                    "Type of the L7 rule. One of: 'application', 'applicationCategory', 'host', 'port', 'ipRange'",
                })
                .exactOptional(),
              value: z
                .string()
                .meta({
                  description:
                    "The 'value' of what you want to block. Format of 'value' varies depending on type of the rule. The application categories and application ids can be retrieved from the the 'MX L7 application categories' endpoint. The countries follow the two-letter ISO 3166-1 alpha-2 format.",
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'An ordered array of the MX L7 firewall rules' })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdL7FirewallRulesApplicationCategories: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/l7FirewallRules/applicationCategories',
      tags: ['MX L7 application categories'],
      summary:
        'Return the L7 firewall application categories and their associated applications for an MX network',
      description:
        'Return the L7 firewall application categories and their associated applications for an MX network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  getNetworksNetworkIdLatencyStats: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/latencyStats',
      tags: ['Wireless health'],
      summary: 'Aggregated latency info for this network',
      description: 'Aggregated latency info for this network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        vlan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        apTag: z.string().exactOptional(),
        fields: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdMerakiAuthUsers: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/merakiAuthUsers',
      tags: ['Meraki auth users'],
      summary:
        'List the splash or RADIUS users configured under Meraki Authentication for a network',
      description:
        'List the splash or RADIUS users configured under Meraki Authentication for a network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({}))),
  getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/merakiAuthUsers/{merakiAuthUserId}',
      tags: ['Meraki auth users'],
      summary: 'Return the Meraki Auth splash or RADIUS user',
      description: 'Return the Meraki Auth splash or RADIUS user',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), merakiAuthUserId: z.string() }))
    .output(z.object({})),
  getNetworksNetworkIdOneToManyNatRules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/oneToManyNatRules',
      tags: ['MX 1:Many NAT rules'],
      summary: 'Return the 1:Many NAT mapping rules for an MX network',
      description: 'Return the 1:Many NAT mapping rules for an MX network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdOneToManyNatRules: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/oneToManyNatRules',
      tags: ['MX 1:Many NAT rules'],
      summary: 'Set the 1:Many NAT mapping rules for an MX network',
      description: 'Set the 1:Many NAT mapping rules for an MX network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        rules: z
          .array(
            z.object({
              portRules: z
                .array(
                  z.object({
                    allowedIps: z
                      .array(z.string())
                      .meta({
                        description:
                          "Remote IP addresses or ranges that are permitted to access the internal resource via this port forwarding rule, or 'any'",
                      })
                      .exactOptional(),
                    localIp: z
                      .string()
                      .meta({ description: 'Local IP address to which traffic will be forwarded' })
                      .exactOptional(),
                    localPort: z
                      .string()
                      .meta({
                        description:
                          'Destination port of the forwarded traffic that will be sent from the MX to the specified host on the LAN. If you simply wish to forward the traffic without translating the port, this should be the same as the Public port',
                      })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'A description of the rule' })
                      .exactOptional(),
                    protocol: z
                      .enum(['tcp', 'udp'])
                      .meta({ description: "'tcp' or 'udp'" })
                      .exactOptional(),
                    publicPort: z
                      .string()
                      .meta({
                        description: 'Destination port of the traffic that is arriving on the WAN',
                      })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'An array of associated forwarding rules' }),
              publicIp: z
                .string()
                .meta({
                  description:
                    'The IP address that will be used to access the internal resource from the WAN',
                }),
              uplink: z
                .enum(['internet1', 'internet2'])
                .meta({
                  description:
                    "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2')",
                }),
            }),
          )
          .meta({ description: 'An array of 1:Many nat rules' }),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdOneToOneNatRules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/oneToOneNatRules',
      tags: ['MX 1:1 NAT rules'],
      summary: 'Return the 1:1 NAT mapping rules for an MX network',
      description: 'Return the 1:1 NAT mapping rules for an MX network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdOneToOneNatRules: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/oneToOneNatRules',
      tags: ['MX 1:1 NAT rules'],
      summary: 'Set the 1:1 NAT mapping rules for an MX network',
      description: 'Set the 1:1 NAT mapping rules for an MX network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        rules: z
          .array(
            z.object({
              allowedInbound: z
                .array(
                  z.object({
                    allowedIps: z
                      .array(z.string())
                      .meta({
                        description:
                          "An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges, or 'any'",
                      })
                      .exactOptional(),
                    destinationPorts: z
                      .array(z.string())
                      .meta({
                        description:
                          'An array of ports or port ranges that will be forwarded to the host on the LAN',
                      })
                      .exactOptional(),
                    protocol: z
                      .enum(['any', 'icmp-ping', 'tcp', 'udp'])
                      .meta({
                        description: "Either of the following: 'tcp', 'udp', 'icmp-ping' or 'any'",
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    'The ports this mapping will provide access on, and the remote IPs that will be allowed access to the resource',
                })
                .exactOptional(),
              lanIp: z
                .string()
                .meta({
                  description:
                    'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                }),
              name: z
                .string()
                .meta({ description: 'A descriptive name for the rule' })
                .exactOptional(),
              publicIp: z
                .string()
                .meta({
                  description:
                    'The IP address that will be used to access the internal resource from the WAN',
                })
                .exactOptional(),
              uplink: z
                .enum(['internet1', 'internet2'])
                .meta({
                  description:
                    "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2')",
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'An array of 1:1 nat rules' }),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdPiiPiiKeys: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/pii/piiKeys',
      tags: ['PII'],
      summary:
        'List the keys required to access Personally Identifiable Information (PII) for a given identifier',
      description:
        'List the keys required to access Personally Identifiable Information (PII) for a given identifier. Exactly one identifier will be accepted. If the organization contains org-wide Systems Manager users matching the key provided then there will be an entry with the key "0" containing the applicable keys.\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/piiKeys\n```',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        username: z.string().exactOptional(),
        email: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        imei: z.string().exactOptional(),
        bluetoothMac: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdPiiRequests: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/pii/requests',
      tags: ['PII'],
      summary: 'List the PII requests for this network or organization',
      description:
        'List the PII requests for this network or organization\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/requests\n```',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({}))),
  postNetworksNetworkIdPiiRequests: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/pii/requests',
      tags: ['PII'],
      summary: 'Submit a new delete or restrict processing PII request',
      description:
        'Submit a new delete or restrict processing PII request\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/requests\n```',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        datasets: z
          .array(z.string())
          .meta({
            description:
              'The datasets related to the provided key that should be deleted. Only applies to "delete" requests. The value "all" will be expanded to all datasets applicable to this type. The datasets by applicable to each type are: mac (usage, events, traffic), email (users, loginAttempts), username (users, loginAttempts), bluetoothMac (client, connectivity), smDeviceId (device), smUserId (user)',
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description: 'The email of a network user account. Only applies to "delete" requests.',
          })
          .exactOptional(),
        mac: z
          .string()
          .meta({
            description:
              'The MAC of a network client device. Applies to both "restrict processing" and "delete" requests.',
          })
          .exactOptional(),
        smDeviceId: z
          .string()
          .meta({
            description:
              'The sm_device_id of a Systems Manager device. The only way to "restrict processing" or "delete" a Systems Manager device. Must include "device" in the dataset for a "delete" request to destroy the device.',
          })
          .exactOptional(),
        smUserId: z
          .string()
          .meta({
            description:
              'The sm_user_id of a Systems Manager user. The only way to "restrict processing" or "delete" a Systems Manager user. Must include "user" in the dataset for a "delete" request to destroy the user.',
          })
          .exactOptional(),
        type: z
          .enum(['delete', 'restrict processing'])
          .meta({ description: 'One of "delete" or "restrict processing"' })
          .exactOptional(),
        username: z
          .string()
          .meta({
            description: 'The username of a network log in. Only applies to "delete" requests.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdPiiRequestsRequestId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/pii/requests/{requestId}',
      tags: ['PII'],
      summary: 'Return a PII request',
      description:
        'Return a PII request\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/requests/{requestId}\n```',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), requestId: z.string() }))
    .output(z.object({})),
  deleteNetworksNetworkIdPiiRequestsRequestId: oc
    .route({
      method: 'DELETE',
      path: '/networks/{networkId}/pii/requests/{requestId}',
      tags: ['PII'],
      summary: 'Delete a restrict processing PII request',
      description:
        'Delete a restrict processing PII request\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/requests/{requestId}\n```',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), requestId: z.string() })),
  getNetworksNetworkIdPiiSmDevicesForKey: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/pii/smDevicesForKey',
      tags: ['PII'],
      summary:
        'Given a piece of Personally Identifiable Information (PII), return the Systems Manager device ID(s) associated with that identifier',
      description:
        'Given a piece of Personally Identifiable Information (PII), return the Systems Manager device ID(s) associated with that identifier. These device IDs can be used with the Systems Manager API endpoints to retrieve device details. Exactly one identifier will be accepted.\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/smDevicesForKey\n```',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        username: z.string().exactOptional(),
        email: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        imei: z.string().exactOptional(),
        bluetoothMac: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdPiiSmOwnersForKey: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/pii/smOwnersForKey',
      tags: ['PII'],
      summary:
        'Given a piece of Personally Identifiable Information (PII), return the Systems Manager owner ID(s) associated with that identifier',
      description:
        'Given a piece of Personally Identifiable Information (PII), return the Systems Manager owner ID(s) associated with that identifier. These owner IDs can be used with the Systems Manager API endpoints to retrieve owner details. Exactly one identifier will be accepted.\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/smOwnersForKey\n```',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        username: z.string().exactOptional(),
        email: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        imei: z.string().exactOptional(),
        bluetoothMac: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdPortForwardingRules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/portForwardingRules',
      tags: ['MX port forwarding rules'],
      summary: 'Return the port forwarding rules for an MX network',
      description: 'Return the port forwarding rules for an MX network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdPortForwardingRules: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/portForwardingRules',
      tags: ['MX port forwarding rules'],
      summary: 'Update the port forwarding rules for an MX network',
      description: 'Update the port forwarding rules for an MX network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        rules: z
          .array(
            z.object({
              allowedIps: z
                .array(z.string())
                .meta({
                  description:
                    'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges (or any)',
                }),
              lanIp: z
                .string()
                .meta({
                  description:
                    'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                }),
              localPort: z
                .string()
                .meta({
                  description:
                    'A port or port ranges that will receive the forwarded traffic from the WAN',
                }),
              name: z
                .string()
                .meta({ description: 'A descriptive name for the rule' })
                .exactOptional(),
              protocol: z.enum(['tcp', 'udp']).meta({ description: 'TCP or UDP' }),
              publicPort: z
                .string()
                .meta({
                  description:
                    'A port or port ranges that will be forwarded to the host on the LAN',
                }),
              uplink: z
                .enum(['both', 'internet1', 'internet2'])
                .meta({
                  description:
                    "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2' or 'both')",
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'An array of port forwarding params' }),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdSecurityIntrusionSettings: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/security/intrusionSettings',
      tags: ['Intrusion settings'],
      summary: 'Returns all supported intrusion settings for an MX network',
      description: 'Returns all supported intrusion settings for an MX network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdSecurityIntrusionSettings: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/security/intrusionSettings',
      tags: ['Intrusion settings'],
      summary: 'Set the supported intrusion settings for an MX network',
      description: 'Set the supported intrusion settings for an MX network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        idsRulesets: z
          .enum(['balanced', 'connectivity', 'security'])
          .meta({
            description:
              "Set the detection ruleset 'connectivity'/'balanced'/'security' (optional - omitting will leave current config unchanged). Default value is 'balanced' if none currently saved",
          })
          .exactOptional(),
        mode: z
          .enum(['detection', 'disabled', 'prevention'])
          .meta({
            description:
              "Set mode to 'disabled'/'detection'/'prevention' (optional - omitting will leave current config unchanged)",
          })
          .exactOptional(),
        protectedNetworks: z
          .object({
            excludedCidr: z
              .array(z.string())
              .meta({
                description:
                  "list of IP addresses or subnets being excluded from protection (required if 'useDefault' is false)",
              })
              .exactOptional(),
            includedCidr: z
              .array(z.string())
              .meta({
                description:
                  "list of IP addresses or subnets being protected (required if 'useDefault' is false)",
              })
              .exactOptional(),
            useDefault: z
              .boolean()
              .meta({
                description:
                  'true/false whether to use special IPv4 addresses: https://tools.ietf.org/html/rfc5735 (required). Default value is true if none currently saved',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "Set the included/excluded networks from the intrusion engine (optional - omitting will leave current config unchanged). This is available only in 'passthrough' mode",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdSecurityMalwareSettings: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/security/malwareSettings',
      tags: ['Malware settings'],
      summary: 'Returns all supported malware settings for an MX network',
      description: 'Returns all supported malware settings for an MX network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdSecurityMalwareSettings: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/security/malwareSettings',
      tags: ['Malware settings'],
      summary: 'Set the supported malware settings for an MX network',
      description: 'Set the supported malware settings for an MX network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        allowedFiles: z
          .array(
            z.object({
              comment: z.string().meta({ description: 'Comment about the allowed entity' }),
              sha256: z.string().meta({ description: 'The file sha256 hash to allow' }),
            }),
          )
          .meta({
            description:
              'The sha256 digests of files that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
          })
          .exactOptional(),
        allowedUrls: z
          .array(
            z.object({
              comment: z.string().meta({ description: 'Comment about the allowed entity' }),
              url: z.string().meta({ description: 'The url to allow' }),
            }),
          )
          .meta({
            description:
              'The urls that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
          })
          .exactOptional(),
        mode: z
          .enum(['disabled', 'enabled'])
          .meta({
            description: "Set mode to 'enabled' to enable malware prevention, otherwise 'disabled'",
          }),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdSecurityEvents: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/securityEvents',
      tags: ['Security events'],
      summary: 'List the security events (intrusion detection only) for a network',
      description: 'List the security events (intrusion detection only) for a network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getNetworksNetworkIdSiteToSiteVpn: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/siteToSiteVpn',
      tags: ['Networks'],
      summary: 'Return the site-to-site VPN settings of a network',
      description: 'Return the site-to-site VPN settings of a network. Only valid for MX networks.',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdSiteToSiteVpn: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/siteToSiteVpn',
      tags: ['Networks'],
      summary: 'Update the site-to-site VPN settings of a network',
      description:
        'Update the site-to-site VPN settings of a network. Only valid for MX networks in NAT mode.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        hubs: z
          .array(
            z.object({
              hubId: z.string().meta({ description: 'The network ID of the hub.' }),
              useDefaultRoute: z
                .boolean()
                .meta({
                  description:
                    "Only valid in 'spoke' mode. Indicates whether default route traffic should be sent to this hub.",
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'The list of VPN hubs, in order of preference. In spoke mode, at least 1 hub is required.',
          })
          .exactOptional(),
        mode: z
          .enum(['hub', 'none', 'spoke'])
          .meta({
            description: "The site-to-site VPN mode. Can be one of 'none', 'spoke' or 'hub'",
          }),
        subnets: z
          .array(
            z.object({
              localSubnet: z
                .string()
                .meta({ description: 'The CIDR notation subnet used within the VPN' }),
              useVpn: z
                .boolean()
                .meta({ description: 'Indicates the presence of the subnet in the VPN' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The list of subnets and their VPN presence.' })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  postNetworksNetworkIdSmBypassActivationLockAttempts: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/sm/bypassActivationLockAttempts',
      tags: ['SM'],
      summary: 'Bypass activation lock attempt',
      description: 'Bypass activation lock attempt',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        ids: z
          .array(z.string())
          .meta({ description: 'The ids of the devices to attempt activation lock bypass.' }),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/bypassActivationLockAttempts/{attemptId}',
      tags: ['SM'],
      summary: 'Bypass activation lock attempt status',
      description: 'Bypass activation lock attempt status',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), attemptId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdSmDeviceFields: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/sm/device/fields',
      tags: ['SM'],
      summary: 'Modify the fields of a device',
      description: 'Modify the fields of a device',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        deviceFields: z
          .object({
            name: z.string().meta({ description: 'New name for the device' }).exactOptional(),
            notes: z.string().meta({ description: 'New notes for the device' }).exactOptional(),
          })
          .meta({
            description: 'The new fields of the device. Each field of this object is optional.',
          }),
        id: z
          .string()
          .meta({ description: 'The id of the device to be modified.' })
          .exactOptional(),
        serial: z
          .string()
          .meta({ description: 'The serial of the device to be modified.' })
          .exactOptional(),
        wifiMac: z
          .string()
          .meta({ description: 'The wifiMac of the device to be modified.' })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  putNetworksNetworkIdSmDeviceWipe: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/sm/device/wipe',
      tags: ['SM'],
      summary: 'Wipe a device',
      description: 'Wipe a device',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        id: z.string().meta({ description: 'The id of the device to be wiped.' }).exactOptional(),
        pin: z
          .int()
          .meta({
            description:
              'The pin number (a six digit value) for wiping a macOS device. Required only for macOS devices.',
          })
          .exactOptional(),
        serial: z
          .string()
          .meta({ description: 'The serial of the device to be wiped.' })
          .exactOptional(),
        wifiMac: z
          .string()
          .meta({ description: 'The wifiMac of the device to be wiped.' })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  postNetworksNetworkIdSmDeviceDeviceIdRefreshDetails: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/sm/device/{deviceId}/refreshDetails',
      tags: ['SM'],
      summary: 'Refresh the details of a device',
      description: 'Refresh the details of a device',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), deviceId: z.string() })),
  getNetworksNetworkIdSmDevices: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/devices',
      tags: ['SM'],
      summary:
        'List the devices enrolled in an SM network with various specified fields and filters',
      description:
        'List the devices enrolled in an SM network with various specified fields and filters',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        fields: z.string().exactOptional(),
        wifiMacs: z.string().exactOptional(),
        serials: z.string().exactOptional(),
        ids: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        batchSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        batchToken: z.string().exactOptional(),
      }),
    )
    .output(z.object({})),
  putNetworksNetworkIdSmDevicesCheckin: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/sm/devices/checkin',
      tags: ['SM'],
      summary: 'Force check-in a set of devices',
      description: 'Force check-in a set of devices',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        ids: z
          .string()
          .meta({ description: 'The ids of the devices to be checked-in.' })
          .exactOptional(),
        scope: z
          .string()
          .meta({
            description:
              'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be checked-in.',
          })
          .exactOptional(),
        serials: z
          .string()
          .meta({ description: 'The serials of the devices to be checked-in.' })
          .exactOptional(),
        wifiMacs: z
          .string()
          .meta({ description: 'The wifiMacs of the devices to be checked-in.' })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  putNetworksNetworkIdSmDevicesTags: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/sm/devices/tags',
      tags: ['SM'],
      summary: 'Add, delete, or update the tags of a set of devices',
      description: 'Add, delete, or update the tags of a set of devices',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        ids: z
          .string()
          .meta({ description: 'The ids of the devices to be modified.' })
          .exactOptional(),
        scope: z
          .string()
          .meta({
            description:
              'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be modified.',
          })
          .exactOptional(),
        serials: z
          .string()
          .meta({ description: 'The serials of the devices to be modified.' })
          .exactOptional(),
        tags: z.string().meta({ description: 'The tags to be added, deleted, or updated.' }),
        updateAction: z
          .string()
          .meta({
            description:
              'One of add, delete, or update. Only devices that have been modified will be returned.',
          }),
        wifiMacs: z
          .string()
          .meta({ description: 'The wifiMacs of the devices to be modified.' })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  postNetworksNetworkIdSmDevicesDeviceIdUnenroll: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/sm/devices/{deviceId}/unenroll',
      tags: ['SM'],
      summary: 'Unenroll a device',
      description: 'Unenroll a device',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), deviceId: z.string() }))
    .output(z.object({})),
  getNetworksNetworkIdSmProfiles: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/profiles',
      tags: ['SM'],
      summary: 'List all the profiles in the network',
      description: 'List all the profiles in the network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  getNetworksNetworkIdSmTargetGroups: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/targetGroups',
      tags: ['Named tag scope'],
      summary: 'List the target groups in this network',
      description: 'List the target groups in this network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), withDetails: z.stringbool().exactOptional() }))
    .output(z.array(z.object({}))),
  postNetworksNetworkIdSmTargetGroups: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/sm/targetGroups',
      tags: ['Named tag scope'],
      summary: 'Add a target group',
      description: 'Add a target group',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        name: z.string().meta({ description: 'The name of this target group' }).exactOptional(),
        scope: z
          .string()
          .meta({
            description:
              'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdSmTargetGroupsTargetGroupId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/targetGroups/{targetGroupId}',
      tags: ['Named tag scope'],
      summary: 'Return a target group',
      description: 'Return a target group',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        targetGroupId: z.string(),
        withDetails: z.stringbool().exactOptional(),
      }),
    )
    .output(z.object({})),
  putNetworksNetworkIdSmTargetGroupsTargetGroupId: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/sm/targetGroups/{targetGroupId}',
      tags: ['Named tag scope'],
      summary: 'Update a target group',
      description: 'Update a target group',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        targetGroupId: z.string(),
        name: z.string().meta({ description: 'The name of this target group' }).exactOptional(),
        scope: z
          .string()
          .meta({
            description:
              'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  deleteNetworksNetworkIdSmTargetGroupsTargetGroupId: oc
    .route({
      method: 'DELETE',
      path: '/networks/{networkId}/sm/targetGroups/{targetGroupId}',
      tags: ['Named tag scope'],
      summary: 'Delete a target group from a network',
      description: 'Delete a target group from a network',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), targetGroupId: z.string() })),
  getNetworksNetworkIdSmUserUserIdDeviceProfiles: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/user/{userId}/deviceProfiles',
      tags: ['SM'],
      summary: 'Get the profiles associated with a user',
      description: 'Get the profiles associated with a user',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), userId: z.string() }))
    .output(z.array(z.object({}))),
  getNetworksNetworkIdSmUserUserIdSoftwares: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/user/{userId}/softwares',
      tags: ['SM'],
      summary: 'Get a list of softwares associated with a user',
      description: 'Get a list of softwares associated with a user',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), userId: z.string() }))
    .output(z.array(z.object({}))),
  getNetworksNetworkIdSmUsers: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/users',
      tags: ['SM'],
      summary: 'List the owners in an SM network with various specified fields and filters',
      description: 'List the owners in an SM network with various specified fields and filters',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        ids: z.string().exactOptional(),
        usernames: z.string().exactOptional(),
        emails: z.string().exactOptional(),
        scope: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getNetworksNetworkIdSmDeviceIdCellularUsageHistory: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/{deviceId}/cellularUsageHistory',
      tags: ['SM'],
      summary: "Return the client's daily cellular data usage history",
      description:
        "Return the client's daily cellular data usage history. Usage data is in kilobytes.",
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), deviceId: z.string() }))
    .output(z.array(z.object({}))),
  getNetworksNetworkIdSmDeviceIdCerts: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/{deviceId}/certs',
      tags: ['SM'],
      summary: 'List the certs on a device',
      description: 'List the certs on a device',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), deviceId: z.string() }))
    .output(z.array(z.object({}))),
  getNetworksNetworkIdSmDeviceIdDeviceProfiles: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/{deviceId}/deviceProfiles',
      tags: ['SM'],
      summary: 'Get the profiles associated with a device',
      description: 'Get the profiles associated with a device',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), deviceId: z.string() }))
    .output(z.array(z.object({}))),
  getNetworksNetworkIdSmDeviceIdNetworkAdapters: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/{deviceId}/networkAdapters',
      tags: ['SM'],
      summary: 'List the network adapters of a device',
      description: 'List the network adapters of a device',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), deviceId: z.string() }))
    .output(z.array(z.object({}))),
  getNetworksNetworkIdSmDeviceIdRestrictions: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/{deviceId}/restrictions',
      tags: ['SM'],
      summary: 'List the restrictions on a device',
      description: 'List the restrictions on a device',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), deviceId: z.string() }))
    .output(z.array(z.object({}))),
  getNetworksNetworkIdSmDeviceIdSecurityCenters: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/{deviceId}/securityCenters',
      tags: ['SM'],
      summary: 'List the security centers on a device',
      description: 'List the security centers on a device',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), deviceId: z.string() }))
    .output(z.array(z.object({}))),
  getNetworksNetworkIdSmDeviceIdSoftwares: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/{deviceId}/softwares',
      tags: ['SM'],
      summary: 'Get a list of softwares associated with a device',
      description: 'Get a list of softwares associated with a device',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), deviceId: z.string() }))
    .output(z.array(z.object({}))),
  getNetworksNetworkIdSmDeviceIdWlanLists: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/{deviceId}/wlanLists',
      tags: ['SM'],
      summary: 'List the saved SSID names on a device',
      description: 'List the saved SSID names on a device',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), deviceId: z.string() }))
    .output(z.array(z.object({}))),
  getNetworksNetworkIdSnmpSettings: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/snmpSettings',
      tags: ['SNMP settings'],
      summary: 'Return the SNMP settings for a network',
      description: 'Return the SNMP settings for a network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  getNetworksNetworkIdSplashLoginAttempts: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/splashLoginAttempts',
      tags: ['Splash login attempts'],
      summary: 'List the splash login attempts for a network',
      description: 'List the splash login attempts for a network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        ssidNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
              z.literal(8),
              z.literal(9),
              z.literal(10),
              z.literal(11),
              z.literal(12),
              z.literal(13),
              z.literal(14),
            ]),
          )
          .exactOptional(),
        loginIdentifier: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  postNetworksNetworkIdSplit: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/split',
      tags: ['Networks'],
      summary: 'Split a combined network into individual networks for each type of device',
      description: 'Split a combined network into individual networks for each type of device',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  getNetworksNetworkIdSsids: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/ssids',
      tags: ['SSIDs'],
      summary: 'List the SSIDs in a network',
      description:
        'List the SSIDs in a network. Supports networks with access points or wireless-enabled security appliances and teleworker gateways.',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({}))),
  getNetworksNetworkIdSsidsNumber: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/ssids/{number}',
      tags: ['SSIDs'],
      summary: 'Return a single SSID',
      description: 'Return a single SSID',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), number: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdSsidsNumber: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/ssids/{number}',
      tags: ['SSIDs'],
      summary: 'Update the attributes of an SSID',
      description: 'Update the attributes of an SSID',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        number: z.string(),
        apTagsAndVlanIds: z
          .array(
            z.object({
              tags: z
                .string()
                .meta({ description: 'Comma-separated list of AP tags' })
                .exactOptional(),
              vlanId: z
                .int()
                .meta({ description: 'Numerical identifier that is assigned to the VLAN' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              "The list of tags and VLAN IDs used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
          })
          .exactOptional(),
        authMode: z
          .enum([
            '8021x-google',
            '8021x-localradius',
            '8021x-meraki',
            '8021x-nac',
            '8021x-radius',
            'ipsk-with-radius',
            'ipsk-without-radius',
            'open',
            'open-enhanced',
            'open-with-nac',
            'open-with-radius',
            'psk',
          ])
          .meta({
            description:
              "The association control method for the SSID ('open', 'open-enhanced', 'psk', 'open-with-radius', 'open-with-nac', '8021x-meraki', '8021x-nac', '8021x-radius', '8021x-google', '8021x-localradius', 'ipsk-with-radius' or 'ipsk-without-radius')",
          })
          .exactOptional(),
        availabilityTags: z
          .array(z.string())
          .meta({
            description:
              'Accepts a list of tags for this SSID. If availableOnAllAps is false, then the SSID will only be broadcast by APs with tags matching any of the tags in this list.',
          })
          .exactOptional(),
        availableOnAllAps: z
          .boolean()
          .meta({
            description:
              'Boolean indicating whether all APs should broadcast the SSID or if it should be restricted to APs matching any availability tags. Can only be false if the SSID has availability tags.',
          })
          .exactOptional(),
        bandSelection: z
          .string()
          .meta({
            description:
              "The client-serving radio frequencies of this SSID in the default indoor RF profile. ('Dual band operation', '5 GHz band only' or 'Dual band operation with Band Steering')",
          })
          .exactOptional(),
        concentratorNetworkId: z
          .string()
          .meta({
            description:
              "The concentrator to use when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'.",
          })
          .exactOptional(),
        defaultVlanId: z
          .int()
          .meta({
            description:
              "The default VLAN ID used for 'all other APs'. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
          })
          .exactOptional(),
        disassociateClientsOnVpnFailover: z
          .boolean()
          .meta({
            description:
              "Disassociate clients when 'VPN' concentrator failover occurs in order to trigger clients to re-associate and generate new DHCP requests. This param is only valid if ipAssignmentMode is 'VPN'.",
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'Whether or not the SSID is enabled' })
          .exactOptional(),
        encryptionMode: z
          .enum(['wep', 'wpa'])
          .meta({
            description:
              "The psk encryption mode for the SSID ('wep' or 'wpa'). This param is only valid if the authMode is 'psk'",
          })
          .exactOptional(),
        enterpriseAdminAccess: z
          .enum(['access disabled', 'access enabled'])
          .meta({
            description:
              "Whether or not an SSID is accessible by 'enterprise' administrators ('access disabled' or 'access enabled')",
          })
          .exactOptional(),
        ipAssignmentMode: z
          .string()
          .meta({
            description:
              "The client IP assignment mode ('NAT mode', 'Bridge mode', 'Layer 3 roaming', 'Ethernet over GRE', 'Layer 3 roaming with a concentrator' or 'VPN')",
          })
          .exactOptional(),
        lanIsolationEnabled: z
          .boolean()
          .meta({
            description:
              "Boolean indicating whether Layer 2 LAN isolation should be enabled or disabled. Only configurable when ipAssignmentMode is 'Bridge mode'.",
          })
          .exactOptional(),
        minBitrate: z
          .float32()
          .meta({
            description:
              "The minimum bitrate in Mbps of this SSID in the default indoor RF profile. ('1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54')",
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the SSID' }).exactOptional(),
        perClientBandwidthLimitDown: z
          .int()
          .meta({ description: 'The download bandwidth limit in Kbps. (0 represents no limit.)' })
          .exactOptional(),
        perClientBandwidthLimitUp: z
          .int()
          .meta({ description: 'The upload bandwidth limit in Kbps. (0 represents no limit.)' })
          .exactOptional(),
        psk: z
          .string()
          .meta({
            description:
              "The passkey for the SSID. This param is only valid if the authMode is 'psk'",
          })
          .exactOptional(),
        radiusAccountingEnabled: z
          .boolean()
          .meta({
            description:
              "Whether or not RADIUS accounting is enabled. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
          })
          .exactOptional(),
        radiusAccountingServers: z
          .array(
            z.object({
              host: z
                .string()
                .meta({
                  description: 'IP address to which the APs will send RADIUS accounting messages',
                }),
              port: z
                .int()
                .meta({
                  description:
                    'Port on the RADIUS server that is listening for accounting messages',
                })
                .exactOptional(),
              secret: z
                .string()
                .meta({
                  description:
                    'Shared key used to authenticate messages between the APs and RADIUS server',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              "The RADIUS accounting 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius' and radiusAccountingEnabled is 'true'",
          })
          .exactOptional(),
        radiusAttributeForGroupPolicies: z
          .string()
          .meta({
            description:
              "Specify the RADIUS attribute used to look up group policies ('Filter-Id', 'Reply-Message', 'Airespace-ACL-Name' or 'Aruba-User-Role'). Access points must receive this attribute in the RADIUS Access-Accept message",
          })
          .exactOptional(),
        radiusCoaEnabled: z
          .boolean()
          .meta({
            description:
              'If true, Meraki devices will act as a RADIUS Dynamic Authorization Server and will respond to RADIUS Change-of-Authorization and Disconnect messages sent by the RADIUS server.',
          })
          .exactOptional(),
        radiusFailoverPolicy: z
          .enum(['Allow access', 'Deny access'])
          .meta({
            description:
              "This policy determines how authentication requests should be handled in the event that all of the configured RADIUS servers are unreachable ('Deny access' or 'Allow access')",
          })
          .exactOptional(),
        radiusLoadBalancingPolicy: z
          .enum(['Round robin', 'Strict priority order'])
          .meta({
            description:
              "This policy determines which RADIUS server will be contacted first in an authentication attempt and the ordering of any necessary retry attempts ('Strict priority order' or 'Round robin')",
          })
          .exactOptional(),
        radiusOverride: z
          .boolean()
          .meta({
            description:
              "If true, the RADIUS response can override VLAN tag. This is not valid when ipAssignmentMode is 'NAT mode'.",
          })
          .exactOptional(),
        radiusServers: z
          .array(
            z.object({
              host: z.string().meta({ description: 'IP address of your RADIUS server' }),
              port: z
                .int()
                .meta({ description: 'UDP port the RADIUS server listens on for Access-requests' })
                .exactOptional(),
              secret: z
                .string()
                .meta({ description: 'RADIUS client shared secret' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              "The RADIUS 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
          })
          .exactOptional(),
        secondaryConcentratorNetworkId: z
          .string()
          .meta({
            description:
              "The secondary concentrator to use when the ipAssignmentMode is 'VPN'. If configured, the APs will switch to using this concentrator if the primary concentrator is unreachable. This param is optional. ('disabled' represents no secondary concentrator.)",
          })
          .exactOptional(),
        splashPage: z
          .enum([
            'Billing',
            'Cisco ISE',
            'Click-through splash page',
            'Facebook Wi-Fi',
            'Google Apps domain',
            'Google OAuth',
            'None',
            'Password-protected with Active Directory',
            'Password-protected with LDAP',
            'Password-protected with Meraki RADIUS',
            'Password-protected with custom RADIUS',
            'SMS authentication',
            'Sponsored guest',
            'Systems Manager Sentry',
          ])
          .meta({
            description:
              "The type of splash page for the SSID ('None', 'Click-through splash page', 'Billing', 'Password-protected with Meraki RADIUS', 'Password-protected with custom RADIUS', 'Password-protected with Active Directory', 'Password-protected with LDAP', 'SMS authentication', 'Systems Manager Sentry', 'Facebook Wi-Fi', 'Google OAuth', 'Sponsored guest', 'Cisco ISE' or 'Google Apps domain'). This attribute is not supported for template children.",
          })
          .exactOptional(),
        useVlanTagging: z
          .boolean()
          .meta({
            description:
              "Whether or not traffic should be directed to use specific VLANs. This param is only valid if the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
          })
          .exactOptional(),
        visible: z
          .boolean()
          .meta({
            description:
              'Boolean indicating whether APs should advertise or hide this SSID. APs will only broadcast this SSID if set to true',
          })
          .exactOptional(),
        vlanId: z
          .int()
          .meta({
            description:
              "The VLAN ID used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'",
          })
          .exactOptional(),
        walledGardenEnabled: z
          .boolean()
          .meta({
            description:
              'Allow access to a configurable list of IP ranges, which users may access prior to sign-on.',
          })
          .exactOptional(),
        walledGardenRanges: z
          .string()
          .meta({
            description:
              "Specify your walled garden by entering space-separated addresses, ranges using CIDR notation, domain names, and domain wildcards (e.g. 192.168.1.1/24 192.168.37.10/32 www.yahoo.com *.google.com). Meraki's splash page is automatically included in your walled garden.",
          })
          .exactOptional(),
        wpaEncryptionMode: z
          .enum(['WPA1 and WPA2', 'WPA1 only', 'WPA2 only', 'WPA3 Transition Mode', 'WPA3 only'])
          .meta({
            description:
              "The types of WPA encryption. ('WPA1 only', 'WPA1 and WPA2', 'WPA2 only', 'WPA3 Transition Mode' or 'WPA3 only')",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdSsidsNumberL3FirewallRules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/ssids/{number}/l3FirewallRules',
      tags: ['MR L3 firewall'],
      summary: 'Return the L3 firewall rules for an SSID on an MR network',
      description: 'Return the L3 firewall rules for an SSID on an MR network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), number: z.string() }))
    .output(z.array(z.object({}))),
  putNetworksNetworkIdSsidsNumberL3FirewallRules: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/ssids/{number}/l3FirewallRules',
      tags: ['MR L3 firewall'],
      summary: 'Update the L3 firewall rules of an SSID on an MR network',
      description: 'Update the L3 firewall rules of an SSID on an MR network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        number: z.string(),
        allowLanAccess: z
          .boolean()
          .meta({
            description:
              'Allow wireless client access to local LAN (boolean value - true allows access and false denies access) (optional)',
          })
          .exactOptional(),
        rules: z
          .array(
            z.object({
              comment: z
                .string()
                .meta({ description: 'Description of the rule (optional)' })
                .exactOptional(),
              destCidr: z
                .string()
                .meta({
                  description:
                    "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                }),
              destPort: z
                .string()
                .meta({
                  description:
                    "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                })
                .exactOptional(),
              policy: z
                .enum(['allow', 'deny'])
                .meta({ description: "'allow' or 'deny' traffic specified by this rule" }),
              protocol: z
                .enum(['any', 'icmp', 'icmp6', 'tcp', 'udp'])
                .meta({
                  description:
                    "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                }),
            }),
          )
          .meta({
            description:
              'An ordered array of the firewall rules for this SSID (not including the local LAN access rule or the default rule)',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getNetworksNetworkIdSsidsNumberSplashSettings: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/ssids/{number}/splashSettings',
      tags: ['Splash settings'],
      summary: 'Display the splash page settings for the given SSID',
      description: 'Display the splash page settings for the given SSID',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), number: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdSsidsNumberSplashSettings: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/ssids/{number}/splashSettings',
      tags: ['Splash settings'],
      summary: 'Modify the splash page settings for the given SSID',
      description: 'Modify the splash page settings for the given SSID',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        number: z.string(),
        splashUrl: z
          .string()
          .meta({
            description:
              "[optional] The custom splash URL of the click-through splash page. Note that the URL can be configured without necessarily being used. In order to enable the custom URL, see 'useSplashUrl'",
          })
          .exactOptional(),
        useSplashUrl: z
          .boolean()
          .meta({
            description:
              "[optional] Boolean indicating whether the user will be redirected to the custom splash url. A custom splash URL must be set if this is true. Note that depending on your SSID's access control settings, it may not be possible to use the custom splash URL.",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdStaticRoutes: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/staticRoutes',
      tags: ['MX static routes'],
      summary: 'List the static routes for an MX or teleworker network',
      description: 'List the static routes for an MX or teleworker network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({}))),
  postNetworksNetworkIdStaticRoutes: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/staticRoutes',
      tags: ['MX static routes'],
      summary: 'Add a static route for an MX or teleworker network',
      description: 'Add a static route for an MX or teleworker network',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        gatewayIp: z
          .string()
          .meta({ description: 'The gateway IP (next hop) of the static route' }),
        name: z.string().meta({ description: 'The name of the new static route' }),
        subnet: z.string().meta({ description: 'The subnet of the static route' }),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdStaticRoutesStaticRouteId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/staticRoutes/{staticRouteId}',
      tags: ['MX static routes'],
      summary: 'Return a static route for an MX or teleworker network',
      description: 'Return a static route for an MX or teleworker network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), staticRouteId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdStaticRoutesStaticRouteId: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/staticRoutes/{staticRouteId}',
      tags: ['MX static routes'],
      summary: 'Update a static route for an MX or teleworker network',
      description: 'Update a static route for an MX or teleworker network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        staticRouteId: z.string(),
        enabled: z
          .boolean()
          .meta({ description: 'The enabled state of the static route' })
          .exactOptional(),
        fixedIpAssignments: z
          .object({})
          .meta({
            description:
              'The DHCP fixed IP assignments on the static route. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
          })
          .exactOptional(),
        gatewayIp: z
          .string()
          .meta({ description: 'The gateway IP (next hop) of the static route' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the static route' }).exactOptional(),
        reservedIpRanges: z
          .array(
            z.object({
              comment: z.string().meta({ description: 'A text comment for the reserved range' }),
              end: z.string().meta({ description: 'The last IP in the reserved range' }),
              start: z.string().meta({ description: 'The first IP in the reserved range' }),
            }),
          )
          .meta({ description: 'The DHCP reserved IP ranges on the static route' })
          .exactOptional(),
        subnet: z.string().meta({ description: 'The subnet of the static route' }).exactOptional(),
      }),
    )
    .output(z.object({})),
  deleteNetworksNetworkIdStaticRoutesStaticRouteId: oc
    .route({
      method: 'DELETE',
      path: '/networks/{networkId}/staticRoutes/{staticRouteId}',
      tags: ['MX static routes'],
      summary: 'Delete a static route from an MX or teleworker network',
      description: 'Delete a static route from an MX or teleworker network',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), staticRouteId: z.string() })),
  postNetworksNetworkIdSwapWarmSpare: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/swapWarmSpare',
      tags: ['MX warm spare settings'],
      summary: 'Swap MX primary and warm spare appliances',
      description: 'Swap MX primary and warm spare appliances',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  getNetworksNetworkIdSwitchLinkAggregations: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switch/linkAggregations',
      tags: ['Link aggregations'],
      summary: 'List link aggregation groups',
      description: 'List link aggregation groups',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({}))),
  postNetworksNetworkIdSwitchLinkAggregations: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/switch/linkAggregations',
      tags: ['Link aggregations'],
      summary: 'Create a link aggregation group',
      description: 'Create a link aggregation group',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        switchPorts: z
          .array(
            z.object({
              portId: z
                .string()
                .meta({
                  description:
                    'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                }),
              serial: z.string().meta({ description: 'Serial number of the switch.' }),
            }),
          )
          .meta({
            description:
              'Array of switch or stack ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          })
          .exactOptional(),
        switchProfilePorts: z
          .array(
            z.object({
              portId: z
                .string()
                .meta({
                  description:
                    'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                }),
              profile: z.string().meta({ description: 'Profile identifier.' }),
            }),
          )
          .meta({
            description:
              'Array of switch profile ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  putNetworksNetworkIdSwitchLinkAggregationsLinkAggregationId: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/switch/linkAggregations/{linkAggregationId}',
      tags: ['Link aggregations'],
      summary: 'Update a link aggregation group',
      description: 'Update a link aggregation group',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        linkAggregationId: z.string(),
        switchPorts: z
          .array(
            z.object({
              portId: z
                .string()
                .meta({
                  description:
                    'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                }),
              serial: z.string().meta({ description: 'Serial number of the switch.' }),
            }),
          )
          .meta({
            description:
              'Array of switch or stack ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          })
          .exactOptional(),
        switchProfilePorts: z
          .array(
            z.object({
              portId: z
                .string()
                .meta({
                  description:
                    'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                }),
              profile: z.string().meta({ description: 'Profile identifier.' }),
            }),
          )
          .meta({
            description:
              'Array of switch profile ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  deleteNetworksNetworkIdSwitchLinkAggregationsLinkAggregationId: oc
    .route({
      method: 'DELETE',
      path: '/networks/{networkId}/switch/linkAggregations/{linkAggregationId}',
      tags: ['Link aggregations'],
      summary: 'Split a link aggregation group into separate ports',
      description: 'Split a link aggregation group into separate ports',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), linkAggregationId: z.string() })),
  getNetworksNetworkIdSwitchPortSchedules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switch/portSchedules',
      tags: ['Switch port schedules'],
      summary: 'List switch port schedules',
      description: 'List switch port schedules',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({}))),
  postNetworksNetworkIdSwitchPortSchedules: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/switch/portSchedules',
      tags: ['Switch port schedules'],
      summary: 'Add a switch port schedule',
      description: 'Add a switch port schedule',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        name: z.string().meta({ description: 'The name for your port schedule. Required' }),
        portSchedule: z
          .object({
            friday: z
              .object({
                active: z
                  .boolean()
                  .meta({
                    description:
                      "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                  })
                  .exactOptional(),
                from: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
                to: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The schedule object for Friday.' })
              .exactOptional(),
            monday: z
              .object({
                active: z
                  .boolean()
                  .meta({
                    description:
                      "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                  })
                  .exactOptional(),
                from: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
                to: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The schedule object for Monday.' })
              .exactOptional(),
            saturday: z
              .object({
                active: z
                  .boolean()
                  .meta({
                    description:
                      "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                  })
                  .exactOptional(),
                from: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
                to: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The schedule object for Saturday.' })
              .exactOptional(),
            sunday: z
              .object({
                active: z
                  .boolean()
                  .meta({
                    description:
                      "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                  })
                  .exactOptional(),
                from: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
                to: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The schedule object for Sunday.' })
              .exactOptional(),
            thursday: z
              .object({
                active: z
                  .boolean()
                  .meta({
                    description:
                      "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                  })
                  .exactOptional(),
                from: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
                to: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The schedule object for Thursday.' })
              .exactOptional(),
            tuesday: z
              .object({
                active: z
                  .boolean()
                  .meta({
                    description:
                      "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                  })
                  .exactOptional(),
                from: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
                to: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The schedule object for Tuesday.' })
              .exactOptional(),
            wednesday: z
              .object({
                active: z
                  .boolean()
                  .meta({
                    description:
                      "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                  })
                  .exactOptional(),
                from: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
                to: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The schedule object for Wednesday.' })
              .exactOptional(),
          })
          .meta({
            description:
              "    The schedule for switch port scheduling. Schedules are applied to days of the week.\n    When it's empty, default schedule with all days of a week are configured.\n    Any unspecified day in the schedule is added as a default schedule configuration of the day.\n",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  putNetworksNetworkIdSwitchPortSchedulesPortScheduleId: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/switch/portSchedules/{portScheduleId}',
      tags: ['Switch port schedules'],
      summary: 'Update a switch port schedule',
      description: 'Update a switch port schedule',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        portScheduleId: z.string(),
        name: z.string().meta({ description: 'The name for your port schedule.' }).exactOptional(),
        portSchedule: z
          .object({
            friday: z
              .object({
                active: z
                  .boolean()
                  .meta({
                    description:
                      "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                  })
                  .exactOptional(),
                from: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
                to: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The schedule object for Friday.' })
              .exactOptional(),
            monday: z
              .object({
                active: z
                  .boolean()
                  .meta({
                    description:
                      "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                  })
                  .exactOptional(),
                from: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
                to: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The schedule object for Monday.' })
              .exactOptional(),
            saturday: z
              .object({
                active: z
                  .boolean()
                  .meta({
                    description:
                      "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                  })
                  .exactOptional(),
                from: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
                to: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The schedule object for Saturday.' })
              .exactOptional(),
            sunday: z
              .object({
                active: z
                  .boolean()
                  .meta({
                    description:
                      "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                  })
                  .exactOptional(),
                from: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
                to: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The schedule object for Sunday.' })
              .exactOptional(),
            thursday: z
              .object({
                active: z
                  .boolean()
                  .meta({
                    description:
                      "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                  })
                  .exactOptional(),
                from: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
                to: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The schedule object for Thursday.' })
              .exactOptional(),
            tuesday: z
              .object({
                active: z
                  .boolean()
                  .meta({
                    description:
                      "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                  })
                  .exactOptional(),
                from: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
                to: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The schedule object for Tuesday.' })
              .exactOptional(),
            wednesday: z
              .object({
                active: z
                  .boolean()
                  .meta({
                    description:
                      "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                  })
                  .exactOptional(),
                from: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
                to: z
                  .string()
                  .meta({
                    description:
                      "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The schedule object for Wednesday.' })
              .exactOptional(),
          })
          .meta({
            description:
              "    The schedule for switch port scheduling. Schedules are applied to days of the week.\n    When it's empty, default schedule with all days of a week are configured.\n    Any unspecified day in the schedule is added as a default schedule configuration of the day.\n",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  deleteNetworksNetworkIdSwitchPortSchedulesPortScheduleId: oc
    .route({
      method: 'DELETE',
      path: '/networks/{networkId}/switch/portSchedules/{portScheduleId}',
      tags: ['Switch port schedules'],
      summary: 'Delete a switch port schedule',
      description: 'Delete a switch port schedule',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), portScheduleId: z.string() })),
  getNetworksNetworkIdSwitchSettings: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switch/settings',
      tags: ['Switch settings'],
      summary: 'Returns the switch network settings',
      description: 'Returns the switch network settings',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdSwitchSettings: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/switch/settings',
      tags: ['Switch settings'],
      summary: 'Update switch network settings',
      description: 'Update switch network settings',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        powerExceptions: z
          .array(
            z.object({
              powerType: z
                .enum(['combined', 'redundant', 'useNetworkSetting'])
                .meta({
                  description: 'Per switch exception (combined, redundant, useNetworkSetting)',
                }),
              serial: z.string().meta({ description: 'Serial number of the switch' }),
            }),
          )
          .meta({ description: 'Exceptions on a per switch basis to "useCombinedPower"' })
          .exactOptional(),
        useCombinedPower: z
          .boolean()
          .meta({
            description:
              'The use Combined Power as the default behavior of secondary power supplies on supported devices.',
          })
          .exactOptional(),
        vlan: z.int().meta({ description: 'Management VLAN' }).exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdSwitchSettingsMtu: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switch/settings/mtu',
      tags: ['Switch settings'],
      summary: 'Return the MTU configuration',
      description: 'Return the MTU configuration',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdSwitchSettingsMtu: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/switch/settings/mtu',
      tags: ['Switch settings'],
      summary: 'Update the MTU configuration',
      description: 'Update the MTU configuration',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        defaultMtuSize: z
          .int()
          .meta({ description: 'MTU size for the entire network. Default value is 9578.' })
          .exactOptional(),
        overrides: z
          .array(
            z.object({
              mtuSize: z
                .int()
                .meta({ description: 'MTU size for the switches or switch profiles.' }),
              switchProfiles: z
                .array(z.string())
                .meta({
                  description: 'List of switch profile IDs. Applicable only for template network.',
                })
                .exactOptional(),
              switches: z
                .array(z.string())
                .meta({
                  description: 'List of switch serials. Applicable only for switch network.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Override MTU size for individual switches or switch profiles. An empty array will clear overrides.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdSwitchSettingsMulticast: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switch/settings/multicast',
      tags: ['Switch settings'],
      summary: 'Return multicast settings for a network',
      description: 'Return multicast settings for a network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdSwitchSettingsMulticast: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/switch/settings/multicast',
      tags: ['Switch settings'],
      summary: 'Update multicast settings for a network',
      description: 'Update multicast settings for a network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        defaultSettings: z
          .object({
            floodUnknownMulticastTrafficEnabled: z
              .boolean()
              .meta({ description: 'Flood unknown multicast traffic setting for entire network' })
              .exactOptional(),
            igmpSnoopingEnabled: z
              .boolean()
              .meta({ description: 'IGMP snooping setting for entire network' })
              .exactOptional(),
          })
          .meta({
            description:
              'Default multicast setting for entire network. IGMP snooping and Flood unknown multicast traffic settings are enabled by default.',
          })
          .exactOptional(),
        overrides: z
          .array(
            z.object({
              floodUnknownMulticastTrafficEnabled: z
                .boolean()
                .meta({
                  description:
                    'Flood unknown multicast traffic setting for switches, switch stacks or switch profiles',
                }),
              igmpSnoopingEnabled: z
                .boolean()
                .meta({
                  description:
                    'IGMP snooping setting for switches, switch stacks or switch profiles',
                }),
              stacks: z
                .array(z.string())
                .meta({ description: 'List of switch stack ids for non-template network' })
                .exactOptional(),
              switchProfiles: z
                .array(z.string())
                .meta({ description: 'List of switch profiles ids for template network' })
                .exactOptional(),
              switches: z
                .array(z.string())
                .meta({ description: 'List of switch serials for non-template network' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Array of paired switches/stacks/profiles and corresponding multicast settings. An empty array will clear the multicast settings.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdSwitchSettingsQosRules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switch/settings/qosRules',
      tags: ['Switch settings'],
      summary: 'List quality of service rules',
      description: 'List quality of service rules',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({}))),
  postNetworksNetworkIdSwitchSettingsQosRules: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/switch/settings/qosRules',
      tags: ['Switch settings'],
      summary: 'Add a quality of service rule',
      description: 'Add a quality of service rule',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        dscp: z
          .int()
          .meta({
            description: 'DSCP tag. Set this to -1 to trust incoming DSCP. Default value is 0',
          })
          .exactOptional(),
        dstPort: z
          .int()
          .meta({
            description:
              'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
          })
          .exactOptional(),
        dstPortRange: z
          .string()
          .meta({
            description:
              'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
          })
          .exactOptional(),
        protocol: z
          .enum(['ANY', 'TCP', 'UDP'])
          .meta({
            description:
              'The protocol of the incoming packet. Can be one of "ANY", "TCP" or "UDP". Default value is "ANY"',
          })
          .exactOptional(),
        srcPort: z
          .int()
          .meta({
            description:
              'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
          })
          .exactOptional(),
        srcPortRange: z
          .string()
          .meta({
            description:
              'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
          })
          .exactOptional(),
        vlan: z
          .int()
          .meta({
            description: 'The VLAN of the incoming packet. A null value will match any VLAN.',
          }),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdSwitchSettingsQosRulesOrder: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switch/settings/qosRules/order',
      tags: ['Switch settings'],
      summary:
        'Return the quality of service rule IDs by order in which they will be processed by the switch',
      description:
        'Return the quality of service rule IDs by order in which they will be processed by the switch',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdSwitchSettingsQosRulesOrder: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/switch/settings/qosRules/order',
      tags: ['Switch settings'],
      summary: 'Update the order in which the rules should be processed by the switch',
      description: 'Update the order in which the rules should be processed by the switch',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        ruleIds: z
          .array(z.string())
          .meta({
            description:
              'A list of quality of service rule IDs arranged in order in which they should be processed by the switch.',
          }),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdSwitchSettingsQosRulesQosRuleId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switch/settings/qosRules/{qosRuleId}',
      tags: ['Switch settings'],
      summary: 'Return a quality of service rule',
      description: 'Return a quality of service rule',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), qosRuleId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdSwitchSettingsQosRulesQosRuleId: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/switch/settings/qosRules/{qosRuleId}',
      tags: ['Switch settings'],
      summary: 'Update a quality of service rule',
      description: 'Update a quality of service rule',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        qosRuleId: z.string(),
        dscp: z
          .int()
          .meta({
            description:
              'DSCP tag that should be assigned to incoming packet. Set this to -1 to trust incoming DSCP. Default value is 0.',
          })
          .exactOptional(),
        dstPort: z
          .int()
          .meta({
            description:
              'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
          })
          .exactOptional(),
        dstPortRange: z
          .string()
          .meta({
            description:
              'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
          })
          .exactOptional(),
        protocol: z
          .enum(['ANY', 'TCP', 'UDP'])
          .meta({
            description:
              'The protocol of the incoming packet. Can be one of "ANY", "TCP" or "UDP". Default value is "ANY".',
          })
          .exactOptional(),
        srcPort: z
          .int()
          .meta({
            description:
              'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
          })
          .exactOptional(),
        srcPortRange: z
          .string()
          .meta({
            description:
              'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
          })
          .exactOptional(),
        vlan: z
          .int()
          .meta({
            description: 'The VLAN of the incoming packet. A null value will match any VLAN.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  deleteNetworksNetworkIdSwitchSettingsQosRulesQosRuleId: oc
    .route({
      method: 'DELETE',
      path: '/networks/{networkId}/switch/settings/qosRules/{qosRuleId}',
      tags: ['Switch settings'],
      summary: 'Delete a quality of service rule',
      description: 'Delete a quality of service rule',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), qosRuleId: z.string() })),
  getNetworksNetworkIdSwitchSettingsStormControl: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switch/settings/stormControl',
      tags: ['Switch settings'],
      summary: 'Return the storm control configuration for a switch network',
      description: 'Return the storm control configuration for a switch network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdSwitchSettingsStormControl: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/switch/settings/stormControl',
      tags: ['Switch settings'],
      summary: 'Update the storm control configuration for a switch network',
      description: 'Update the storm control configuration for a switch network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        broadcastThreshold: z
          .int()
          .meta({
            description:
              'Percentage (1 to 99) of total available port bandwidth for broadcast traffic type. Default value 100 percent rate is to clear the configuration.',
          })
          .exactOptional(),
        multicastThreshold: z
          .int()
          .meta({
            description:
              'Percentage (1 to 99) of total available port bandwidth for multicast traffic type. Default value 100 percent rate is to clear the configuration.',
          })
          .exactOptional(),
        unknownUnicastThreshold: z
          .int()
          .meta({
            description:
              'Percentage (1 to 99) of total available port bandwidth for unknown unicast (dlf-destination lookup failure) traffic type. Default value 100 percent rate is to clear the configuration.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdSwitchStacks: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switchStacks',
      tags: ['Switch stacks'],
      summary: 'List the switch stacks in a network',
      description: 'List the switch stacks in a network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({}))),
  postNetworksNetworkIdSwitchStacks: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/switchStacks',
      tags: ['Switch stacks'],
      summary: 'Create a stack',
      description: 'Create a stack',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        name: z.string().meta({ description: 'The name of the new stack' }),
        serials: z
          .array(z.string())
          .meta({ description: 'An array of switch serials to be added into the new stack' }),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdSwitchStacksSwitchStackId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switchStacks/{switchStackId}',
      tags: ['Switch stacks'],
      summary: 'Show a switch stack',
      description: 'Show a switch stack',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), switchStackId: z.string() }))
    .output(z.object({})),
  deleteNetworksNetworkIdSwitchStacksSwitchStackId: oc
    .route({
      method: 'DELETE',
      path: '/networks/{networkId}/switchStacks/{switchStackId}',
      tags: ['Switch stacks'],
      summary: 'Delete a stack',
      description: 'Delete a stack',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), switchStackId: z.string() })),
  postNetworksNetworkIdSwitchStacksSwitchStackIdAdd: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/switchStacks/{switchStackId}/add',
      tags: ['Switch stacks'],
      summary: 'Add a switch to a stack',
      description: 'Add a switch to a stack',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        switchStackId: z.string(),
        serial: z.string().meta({ description: 'The serial of the switch to be added' }),
      }),
    )
    .output(z.object({})),
  postNetworksNetworkIdSwitchStacksSwitchStackIdRemove: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/switchStacks/{switchStackId}/remove',
      tags: ['Switch stacks'],
      summary: 'Remove a switch from a stack',
      description: 'Remove a switch from a stack',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        switchStackId: z.string(),
        serial: z.string().meta({ description: 'The serial of the switch to be removed' }),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdSyslogServers: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/syslogServers',
      tags: ['Syslog servers'],
      summary: 'List the syslog servers for a network',
      description: 'List the syslog servers for a network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({}))),
  putNetworksNetworkIdSyslogServers: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/syslogServers',
      tags: ['Syslog servers'],
      summary: 'Update the syslog servers for a network',
      description: 'Update the syslog servers for a network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        servers: z
          .array(
            z.object({
              host: z.string().meta({ description: 'The IP address of the syslog server' }),
              port: z.int().meta({ description: 'The port of the syslog server' }),
              roles: z
                .array(z.string())
                .meta({
                  description:
                    "A list of roles for the syslog server. Options (case-insensitive): 'Wireless event log', 'Appliance event log', 'Switch event log', 'Air Marshal events', 'Flows', 'URLs', 'IDS alerts', 'Security events'",
                }),
            }),
          )
          .meta({ description: 'A list of the syslog servers for this network' }),
      }),
    )
    .output(z.array(z.object({}))),
  getNetworksNetworkIdTraffic: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/traffic',
      tags: ['Networks'],
      summary: 'Return the traffic analysis data for this network',
      description:
        'Return the traffic analysis data for this network. Traffic analysis with hostname visibility must be enabled on the network.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        deviceType: z.enum(['appliance', 'combined', 'switch', 'wireless']).exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  postNetworksNetworkIdUnbind: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/unbind',
      tags: ['Networks'],
      summary: 'Unbind a network from a template.',
      description: 'Unbind a network from a template.',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() })),
  getNetworksNetworkIdUplinkSettings: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/uplinkSettings',
      tags: ['Traffic shaping uplink settings'],
      summary: 'Returns the uplink settings for your MX network.',
      description: 'Returns the uplink settings for your MX network.',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdUplinkSettings: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/uplinkSettings',
      tags: ['Traffic shaping uplink settings'],
      summary: 'Updates the uplink settings for your MX network.',
      description: 'Updates the uplink settings for your MX network.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        bandwidthLimits: z
          .object({
            cellular: z
              .object({
                limitDown: z
                  .int()
                  .meta({
                    description:
                      'The maximum download limit (integer, in Kbps). null indicates no limit',
                  })
                  .exactOptional(),
                limitUp: z
                  .int()
                  .meta({
                    description:
                      'The maximum upload limit (integer, in Kbps). null indicates no limit',
                  })
                  .exactOptional(),
              })
              .meta({ description: "The bandwidth settings for the 'cellular' uplink" })
              .exactOptional(),
            wan1: z
              .object({
                limitDown: z
                  .int()
                  .meta({
                    description:
                      'The maximum download limit (integer, in Kbps). null indicates no limit',
                  })
                  .exactOptional(),
                limitUp: z
                  .int()
                  .meta({
                    description:
                      'The maximum upload limit (integer, in Kbps). null indicates no limit',
                  })
                  .exactOptional(),
              })
              .meta({ description: "The bandwidth settings for the 'wan1' uplink" })
              .exactOptional(),
            wan2: z
              .object({
                limitDown: z
                  .int()
                  .meta({
                    description:
                      'The maximum download limit (integer, in Kbps). null indicates no limit',
                  })
                  .exactOptional(),
                limitUp: z
                  .int()
                  .meta({
                    description:
                      'The maximum upload limit (integer, in Kbps). null indicates no limit',
                  })
                  .exactOptional(),
              })
              .meta({ description: "The bandwidth settings for the 'wan2' uplink" })
              .exactOptional(),
          })
          .meta({
            description:
              'A mapping of uplinks to their bandwidth settings (be sure to check which uplinks are supported for your network)',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdVlans: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/vlans',
      tags: ['VLANs'],
      summary: 'List the VLANs for an MX network',
      description: 'List the VLANs for an MX network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({}))),
  postNetworksNetworkIdVlans: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/vlans',
      tags: ['VLANs'],
      summary: 'Add a VLAN',
      description: 'Add a VLAN',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        applianceIp: z.string().meta({ description: 'The local IP of the appliance on the VLAN' }),
        groupPolicyId: z
          .string()
          .meta({ description: 'The id of the desired group policy to apply to the VLAN' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The VLAN ID of the new VLAN (must be between 1 and 4094)' }),
        name: z.string().meta({ description: 'The name of the new VLAN' }),
        subnet: z.string().meta({ description: 'The subnet of the VLAN' }),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdVlansVlanId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/vlans/{vlanId}',
      tags: ['VLANs'],
      summary: 'Return a VLAN',
      description: 'Return a VLAN',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), vlanId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdVlansVlanId: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/vlans/{vlanId}',
      tags: ['VLANs'],
      summary: 'Update a VLAN',
      description: 'Update a VLAN',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        vlanId: z.string(),
        applianceIp: z
          .string()
          .meta({ description: 'The local IP of the appliance on the VLAN' })
          .exactOptional(),
        dhcpBootFilename: z
          .string()
          .meta({ description: 'DHCP boot option for boot filename' })
          .exactOptional(),
        dhcpBootNextServer: z
          .string()
          .meta({
            description:
              'DHCP boot option to direct boot clients to the server to load the boot file from',
          })
          .exactOptional(),
        dhcpBootOptionsEnabled: z
          .boolean()
          .meta({ description: 'Use DHCP boot options specified in other properties' })
          .exactOptional(),
        dhcpHandling: z
          .enum([
            'Do not respond to DHCP requests',
            'Relay DHCP to another server',
            'Run a DHCP server',
          ])
          .meta({
            description:
              "The appliance's handling of DHCP requests on this VLAN. One of: 'Run a DHCP server', 'Relay DHCP to another server' or 'Do not respond to DHCP requests'",
          })
          .exactOptional(),
        dhcpLeaseTime: z
          .enum(['1 day', '1 hour', '1 week', '12 hours', '30 minutes', '4 hours'])
          .meta({
            description:
              "The term of DHCP leases if the appliance is running a DHCP server on this VLAN. One of: '30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week'",
          })
          .exactOptional(),
        dhcpOptions: z
          .array(
            z.object({
              code: z
                .string()
                .meta({
                  description:
                    'The code for the DHCP option. This should be an integer between 2 and 254.',
                }),
              type: z
                .enum(['hex', 'integer', 'ip', 'text'])
                .meta({
                  description:
                    "The type for the DHCP option. One of: 'text', 'ip', 'hex' or 'integer'",
                }),
              value: z.string().meta({ description: 'The value for the DHCP option' }),
            }),
          )
          .meta({
            description:
              'The list of DHCP options that will be included in DHCP responses. Each object in the list should have "code", "type", and "value" properties.',
          })
          .exactOptional(),
        dhcpRelayServerIps: z
          .array(z.string())
          .meta({
            description: 'The IPs of the DHCP servers that DHCP requests should be relayed to',
          })
          .exactOptional(),
        dnsNameservers: z
          .string()
          .meta({
            description:
              'The DNS nameservers used for DHCP responses, either "upstream_dns", "google_dns", "opendns", or a newline seperated string of IP addresses or domain names',
          })
          .exactOptional(),
        fixedIpAssignments: z
          .object({})
          .meta({
            description:
              'The DHCP fixed IP assignments on the VLAN. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
          })
          .exactOptional(),
        groupPolicyId: z
          .string()
          .meta({ description: 'The id of the desired group policy to apply to the VLAN' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the VLAN' }).exactOptional(),
        reservedIpRanges: z
          .array(
            z.object({
              comment: z.string().meta({ description: 'A text comment for the reserved range' }),
              end: z.string().meta({ description: 'The last IP in the reserved range' }),
              start: z.string().meta({ description: 'The first IP in the reserved range' }),
            }),
          )
          .meta({ description: 'The DHCP reserved IP ranges on the VLAN' })
          .exactOptional(),
        subnet: z.string().meta({ description: 'The subnet of the VLAN' }).exactOptional(),
        vpnNatSubnet: z
          .string()
          .meta({
            description:
              'The translated VPN subnet if VPN and VPN subnet translation are enabled on the VLAN',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  deleteNetworksNetworkIdVlansVlanId: oc
    .route({
      method: 'DELETE',
      path: '/networks/{networkId}/vlans/{vlanId}',
      tags: ['VLANs'],
      summary: 'Delete a VLAN from a network',
      description: 'Delete a VLAN from a network',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), vlanId: z.string() })),
  getNetworksNetworkIdVlansEnabledState: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/vlansEnabledState',
      tags: ['VLANs'],
      summary: 'Returns the enabled status of VLANs for the network',
      description: 'Returns the enabled status of VLANs for the network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdVlansEnabledState: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/vlansEnabledState',
      tags: ['VLANs'],
      summary: 'Enable/Disable VLANs for the given network',
      description: 'Enable/Disable VLANs for the given network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        enabled: z
          .boolean()
          .meta({
            description:
              'Boolean indicating whether to enable (true) or disable (false) VLANs for the network',
          }),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdWarmSpareSettings: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/warmSpareSettings',
      tags: ['MX warm spare settings'],
      summary: 'Return MX warm spare settings',
      description: 'Return MX warm spare settings',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdWarmSpareSettings: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/warmSpareSettings',
      tags: ['MX warm spare settings'],
      summary: 'Update MX warm spare settings',
      description: 'Update MX warm spare settings',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        enabled: z.boolean().meta({ description: 'Enable warm spare' }),
        spareSerial: z
          .string()
          .meta({ description: 'Serial number of the warm spare appliance' })
          .exactOptional(),
        uplinkMode: z
          .string()
          .meta({ description: 'Uplink mode, either virtual or public' })
          .exactOptional(),
        virtualIp1: z.string().meta({ description: 'The WAN 1 shared IP' }).exactOptional(),
        virtualIp2: z.string().meta({ description: 'The WAN 2 shared IP' }).exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdWirelessRfProfiles: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/wireless/rfProfiles',
      tags: ['Radio settings'],
      summary: 'List the non-basic RF profiles for this network',
      description: 'List the non-basic RF profiles for this network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({ networkId: z.string(), includeTemplateProfiles: z.stringbool().exactOptional() }),
    )
    .output(z.array(z.object({}))),
  postNetworksNetworkIdWirelessRfProfiles: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/wireless/rfProfiles',
      tags: ['Radio settings'],
      summary: 'Creates new RF profile for this network',
      description: 'Creates new RF profile for this network',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        apBandSettings: z
          .object({
            bandOperationMode: z
              .enum(['2.4ghz', '5ghz', 'dual'])
              .meta({ description: "Choice between 'dual', '2.4ghz' or '5ghz'. Defaults to dual." })
              .exactOptional(),
            bandSteeringEnabled: z
              .boolean()
              .meta({
                description:
                  'Steers client to most open band. Can be either true or false. Defaults to true.',
              })
              .exactOptional(),
          })
          .meta({ description: "Settings that will be enabled if selectionType is set to 'ap'." })
          .exactOptional(),
        bandSelectionType: z
          .enum(['ap', 'ssid'])
          .meta({
            description:
              "Band selection can be set to either 'ssid' or 'ap'. This param is required on creation.",
          }),
        clientBalancingEnabled: z
          .boolean()
          .meta({
            description:
              'Steers client to best available access point. Can be either true or false. Defaults to true.',
          })
          .exactOptional(),
        fiveGhzSettings: z
          .object({
            channelWidth: z
              .string()
              .meta({
                description:
                  "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'. Defaults to auto.",
              })
              .exactOptional(),
            maxPower: z
              .int()
              .meta({
                description:
                  'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 30.',
              })
              .exactOptional(),
            minBitrate: z
              .int()
              .meta({
                description:
                  "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'. Defaults to 12.",
              })
              .exactOptional(),
            minPower: z
              .int()
              .meta({
                description:
                  'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 8.',
              })
              .exactOptional(),
            rxsop: z
              .int()
              .meta({
                description:
                  'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
              })
              .exactOptional(),
            validAutoChannels: z
              .array(z.int())
              .meta({
                description:
                  "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.Defaults to [36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 144, 149, 153, 157, 161, 165].",
              })
              .exactOptional(),
          })
          .meta({ description: 'Settings related to 5Ghz band' })
          .exactOptional(),
        minBitrateType: z
          .enum(['band', 'ssid'])
          .meta({
            description: "Minimum bitrate can be set to either 'band' or 'ssid'. Defaults to band.",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the new profile. Must be unique. This param is required on creation.',
          }),
        twoFourGhzSettings: z
          .object({
            axEnabled: z
              .boolean()
              .meta({
                description:
                  'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering. Defaults to true.',
              })
              .exactOptional(),
            maxPower: z
              .int()
              .meta({
                description:
                  'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 30.',
              })
              .exactOptional(),
            minBitrate: z
              .float32()
              .meta({
                description:
                  "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'. Defaults to 11.",
              })
              .exactOptional(),
            minPower: z
              .int()
              .meta({
                description:
                  'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 5.',
              })
              .exactOptional(),
            rxsop: z
              .int()
              .meta({
                description:
                  'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
              })
              .exactOptional(),
            validAutoChannels: z
              .array(z.int())
              .meta({
                description:
                  "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'. Defaults to [1, 6, 11].",
              })
              .exactOptional(),
          })
          .meta({ description: 'Settings related to 2.4Ghz band' })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdWirelessRfProfilesRfProfileId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/wireless/rfProfiles/{rfProfileId}',
      tags: ['Radio settings'],
      summary: 'Return a RF profile',
      description: 'Return a RF profile',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), rfProfileId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdWirelessRfProfilesRfProfileId: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/wireless/rfProfiles/{rfProfileId}',
      tags: ['Radio settings'],
      summary: 'Updates specified RF profile for this network',
      description: 'Updates specified RF profile for this network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        rfProfileId: z.string(),
        apBandSettings: z
          .object({
            bandOperationMode: z
              .enum(['2.4ghz', '5ghz', 'dual'])
              .meta({ description: "Choice between 'dual', '2.4ghz' or '5ghz'." })
              .exactOptional(),
            bandSteeringEnabled: z
              .boolean()
              .meta({
                description: 'Steers client to most open band. Can be either true or false.',
              })
              .exactOptional(),
          })
          .meta({ description: "Settings that will be enabled if selectionType is set to 'ap'." })
          .exactOptional(),
        bandSelectionType: z
          .enum(['ap', 'ssid'])
          .meta({ description: "Band selection can be set to either 'ssid' or 'ap'." })
          .exactOptional(),
        clientBalancingEnabled: z
          .boolean()
          .meta({
            description:
              'Steers client to best available access point. Can be either true or false.',
          })
          .exactOptional(),
        fiveGhzSettings: z
          .object({
            channelWidth: z
              .string()
              .meta({
                description:
                  "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'.",
              })
              .exactOptional(),
            maxPower: z
              .int()
              .meta({
                description: 'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
              })
              .exactOptional(),
            minBitrate: z
              .int()
              .meta({
                description:
                  "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'.",
              })
              .exactOptional(),
            minPower: z
              .int()
              .meta({
                description: 'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
              })
              .exactOptional(),
            rxsop: z
              .int()
              .meta({
                description:
                  'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
              })
              .exactOptional(),
            validAutoChannels: z
              .array(z.int())
              .meta({
                description:
                  "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.",
              })
              .exactOptional(),
          })
          .meta({ description: 'Settings related to 5Ghz band' })
          .exactOptional(),
        minBitrateType: z
          .enum(['band', 'ssid'])
          .meta({ description: "Minimum bitrate can be set to either 'band' or 'ssid'." })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the new profile. Must be unique.' })
          .exactOptional(),
        twoFourGhzSettings: z
          .object({
            axEnabled: z
              .boolean()
              .meta({
                description:
                  'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering.',
              })
              .exactOptional(),
            maxPower: z
              .int()
              .meta({
                description:
                  'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
              })
              .exactOptional(),
            minBitrate: z
              .float32()
              .meta({
                description:
                  "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
              })
              .exactOptional(),
            minPower: z
              .int()
              .meta({
                description:
                  'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
              })
              .exactOptional(),
            rxsop: z
              .int()
              .meta({
                description:
                  'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
              })
              .exactOptional(),
            validAutoChannels: z
              .array(z.int())
              .meta({
                description:
                  "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'.",
              })
              .exactOptional(),
          })
          .meta({ description: 'Settings related to 2.4Ghz band' })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  deleteNetworksNetworkIdWirelessRfProfilesRfProfileId: oc
    .route({
      method: 'DELETE',
      path: '/networks/{networkId}/wireless/rfProfiles/{rfProfileId}',
      tags: ['Radio settings'],
      summary: 'Delete a RF Profile',
      description: 'Delete a RF Profile',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string(), rfProfileId: z.string() })),
  getNetworksNetworkIdWirelessSettings: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/wireless/settings',
      tags: ['Wireless settings'],
      summary: 'Return the wireless settings for a network',
      description: 'Return the wireless settings for a network',
      successDescription: 'Successful operation',
    })
    .input(z.object({ networkId: z.string() }))
    .output(z.object({})),
  putNetworksNetworkIdWirelessSettings: oc
    .route({
      method: 'PUT',
      path: '/networks/{networkId}/wireless/settings',
      tags: ['Wireless settings'],
      summary: 'Update the wireless settings for a network',
      description: 'Update the wireless settings for a network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        networkId: z.string(),
        ipv6BridgeEnabled: z
          .boolean()
          .meta({
            description:
              'Toggle for enabling or disabling IPv6 bridging in a network (Note: if enabled, SSIDs must also be configured to use bridge mode)',
          })
          .exactOptional(),
        ledLightsOn: z
          .boolean()
          .meta({
            description:
              'Toggle for enabling or disabling LED lights on all APs in the network (making them run dark)',
          })
          .exactOptional(),
        locationAnalyticsEnabled: z
          .boolean()
          .meta({
            description: 'Toggle for enabling or disabling location analytics for your network',
          })
          .exactOptional(),
        meshingEnabled: z
          .boolean()
          .meta({ description: 'Toggle for enabling or disabling meshing in a network' })
          .exactOptional(),
        upgradeStrategy: z
          .enum(['minimizeClientDowntime', 'minimizeUpgradeTime'])
          .meta({
            description:
              "The upgrade strategy to apply to the network. Must be one of 'minimizeUpgradeTime' or 'minimizeClientDowntime'. Requires firmware version MR 26.8 or higher'",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  putNetworksNetworkIdSmDevicesLock: oc
    .route({
      method: 'PUT',
      path: '/networks/{network_id}/sm/devices/lock',
      tags: ['SM'],
      summary: 'Lock a set of devices',
      description: 'Lock a set of devices',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        network_id: z.string(),
        ids: z
          .string()
          .meta({ description: 'The ids of the devices to be locked.' })
          .exactOptional(),
        pin: z
          .int()
          .meta({
            description:
              'The pin number for locking macOS devices (a six digit number). Required only for macOS devices.',
          })
          .exactOptional(),
        scope: z
          .string()
          .meta({
            description:
              'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be wiped.',
          })
          .exactOptional(),
        serials: z
          .string()
          .meta({ description: 'The serials of the devices to be locked.' })
          .exactOptional(),
        wifiMacs: z
          .string()
          .meta({ description: 'The wifiMacs of the devices to be locked.' })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getNetworksNetworkIdSmIdConnectivity: oc
    .route({
      method: 'GET',
      path: '/networks/{network_id}/sm/{id}/connectivity',
      tags: ['SM'],
      summary:
        'Returns historical connectivity data (whether a device is regularly checking in to Dashboard).',
      description:
        'Returns historical connectivity data (whether a device is regularly checking in to Dashboard).',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        network_id: z.string(),
        id: z.string(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getNetworksNetworkIdSmIdDesktopLogs: oc
    .route({
      method: 'GET',
      path: '/networks/{network_id}/sm/{id}/desktopLogs',
      tags: ['SM'],
      summary:
        'Return historical records of various Systems Manager network connection details for desktop devices.',
      description:
        'Return historical records of various Systems Manager network connection details for desktop devices.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        network_id: z.string(),
        id: z.string(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getNetworksNetworkIdSmIdDeviceCommandLogs: oc
    .route({
      method: 'GET',
      path: '/networks/{network_id}/sm/{id}/deviceCommandLogs',
      tags: ['SM'],
      summary: 'Return historical records of commands sent to Systems Manager devices',
      description:
        'Return historical records of commands sent to Systems Manager devices. Note that this will include the name of the Dashboard user who initiated the command if it was generated by a Dashboard admin rather than the automatic behavior of the system; you may wish to filter this out of any reports.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        network_id: z.string(),
        id: z.string(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getNetworksNetworkIdSmIdPerformanceHistory: oc
    .route({
      method: 'GET',
      path: '/networks/{network_id}/sm/{id}/performanceHistory',
      tags: ['SM'],
      summary:
        'Return historical records of various Systems Manager client metrics for desktop devices.',
      description:
        'Return historical records of various Systems Manager client metrics for desktop devices.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        network_id: z.string(),
        id: z.string(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getOrganizations: oc
    .route({
      method: 'GET',
      path: '/organizations',
      tags: ['Organizations'],
      summary: 'List the organizations that the user has privileges on',
      description: 'List the organizations that the user has privileges on',
      successDescription: 'Successful operation',
    })
    .output(z.array(z.object({}))),
  getOrganizationsOrganizationId: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}',
      tags: ['Organizations'],
      summary: 'Return an organization',
      description: 'Return an organization',
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string() }))
    .output(z.object({})),
  getOrganizationsOrganizationIdActionBatches: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/actionBatches',
      tags: ['Action batches'],
      summary: 'Return the list of action batches in the organization',
      description: 'Return the list of action batches in the organization',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        status: z.enum(['completed', 'failed', 'pending']).exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  postOrganizationsOrganizationIdActionBatches: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/actionBatches',
      tags: ['Action batches'],
      summary: 'Create an action batch',
      description: 'Create an action batch',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        actions: z
          .array(
            z.object({
              body: z
                .object({})
                .default({})
                .meta({ description: 'The body of the action' })
                .exactOptional(),
              operation: z.string().meta({ description: 'The operation to be used' }),
              resource: z
                .string()
                .meta({ description: 'Unique identifier for the resource to be acted on' }),
            }),
          )
          .meta({
            description:
              "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
          }),
        confirmed: z
          .boolean()
          .meta({
            description:
              'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
          })
          .exactOptional(),
        synchronous: z
          .boolean()
          .meta({
            description:
              'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  putOrganizationsOrganizationIdActionBatchesActionBatchId: oc
    .route({
      method: 'PUT',
      path: '/organizations/{organizationId}/actionBatches/{actionBatchId}',
      tags: ['Action batches'],
      summary: 'Update an action batch',
      description: 'Update an action batch',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        actionBatchId: z.string(),
        confirmed: z
          .boolean()
          .meta({
            description:
              'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
          })
          .exactOptional(),
        synchronous: z
          .boolean()
          .meta({
            description:
              'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  deleteOrganizationsOrganizationIdActionBatchesActionBatchId: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{organizationId}/actionBatches/{actionBatchId}',
      tags: ['Action batches'],
      summary: 'Delete an action batch',
      description: 'Delete an action batch',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string(), actionBatchId: z.string() })),
  getOrganizationsOrganizationIdAdmins: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/admins',
      tags: ['Admins'],
      summary: 'List the dashboard administrators in this organization',
      description: 'List the dashboard administrators in this organization',
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string() }))
    .output(z.array(z.object({}))),
  postOrganizationsOrganizationIdAdmins: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/admins',
      tags: ['Admins'],
      summary: 'Create a new dashboard administrator',
      description: 'Create a new dashboard administrator',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        authenticationMethod: z
          .enum(['Cisco SecureX Sign-On', 'Email'])
          .meta({
            description:
              "The method of authentication the user will use to sign in to the Meraki dashboard. Can be one of 'Email' or 'Cisco SecureX Sign-On'. The default is Email authentication",
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description:
              'The email of the dashboard administrator. This attribute can not be updated.',
          }),
        name: z.string().meta({ description: 'The name of the dashboard administrator' }),
        networks: z
          .array(
            z.object({
              access: z
                .string()
                .meta({
                  description: 'The privilege of the dashboard administrator on the network',
                }),
              id: z.string().meta({ description: 'The network ID' }),
            }),
          )
          .meta({
            description: 'The list of networks that the dashboard administrator has privileges on',
          })
          .exactOptional(),
        orgAccess: z
          .enum(['enterprise', 'full', 'none', 'read-only'])
          .meta({
            description:
              "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
          }),
        tags: z
          .array(
            z.object({
              access: z
                .string()
                .meta({ description: 'The privilege of the dashboard administrator on the tag' }),
              tag: z.string().meta({ description: 'The name of the tag' }),
            }),
          )
          .meta({
            description: 'The list of tags that the dashboard administrator has privileges on',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  putOrganizationsOrganizationIdAdminsAdminId: oc
    .route({
      method: 'PUT',
      path: '/organizations/{organizationId}/admins/{adminId}',
      tags: ['Admins'],
      summary: 'Update an administrator',
      description: 'Update an administrator',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        adminId: z.string(),
        name: z
          .string()
          .meta({ description: 'The name of the dashboard administrator' })
          .exactOptional(),
        networks: z
          .array(
            z.object({
              access: z
                .string()
                .meta({
                  description: 'The privilege of the dashboard administrator on the network',
                }),
              id: z.string().meta({ description: 'The network ID' }),
            }),
          )
          .meta({
            description: 'The list of networks that the dashboard administrator has privileges on',
          })
          .exactOptional(),
        orgAccess: z
          .enum(['enterprise', 'full', 'none', 'read-only'])
          .meta({
            description:
              "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
          })
          .exactOptional(),
        tags: z
          .array(
            z.object({
              access: z
                .string()
                .meta({ description: 'The privilege of the dashboard administrator on the tag' }),
              tag: z.string().meta({ description: 'The name of the tag' }),
            }),
          )
          .meta({
            description: 'The list of tags that the dashboard administrator has privileges on',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  deleteOrganizationsOrganizationIdAdminsAdminId: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{organizationId}/admins/{adminId}',
      tags: ['Admins'],
      summary: 'Revoke all access for a dashboard administrator within this organization',
      description: 'Revoke all access for a dashboard administrator within this organization',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string(), adminId: z.string() })),
  getOrganizationsOrganizationIdApiRequests: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/apiRequests',
      tags: ['API usage'],
      summary: 'List the API requests made by an organization',
      description: 'List the API requests made by an organization',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        adminId: z.string().exactOptional(),
        path: z.string().exactOptional(),
        method: z.string().exactOptional(),
        responseCode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sourceIp: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getOrganizationsOrganizationIdApiRequestsOverview: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/apiRequests/overview',
      tags: ['API usage'],
      summary: 'Return an aggregated overview of API requests data',
      description: 'Return an aggregated overview of API requests data',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  postOrganizationsOrganizationIdClaim: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/claim',
      tags: ['Organizations'],
      summary: 'Claim a list of devices, licenses, and/or orders into an organization',
      description:
        "Claim a list of devices, licenses, and/or orders into an organization. When claiming by order, all devices and licenses in the order will be claimed; licenses will be added to the organization and devices will be placed in the organization's inventory.",
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        licenses: z
          .array(
            z.object({
              key: z.string().meta({ description: 'The key of the license' }),
              mode: z
                .enum(['addDevices', 'renew'])
                .meta({
                  description:
                    "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The licenses that should be claimed' })
          .exactOptional(),
        orders: z
          .array(z.string())
          .meta({ description: 'The numbers of the orders that should be claimed' })
          .exactOptional(),
        serials: z
          .array(z.string())
          .meta({ description: 'The serials of the devices that should be claimed' })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  postOrganizationsOrganizationIdClone: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/clone',
      tags: ['Organizations'],
      summary: 'Create a new organization by cloning the addressed organization',
      description: 'Create a new organization by cloning the addressed organization',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        name: z.string().meta({ description: 'The name of the new organization' }),
      }),
    )
    .output(z.object({})),
  getOrganizationsOrganizationIdConfigTemplates: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/configTemplates',
      tags: ['Config templates'],
      summary: 'List the configuration templates for this organization',
      description: 'List the configuration templates for this organization',
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string() }))
    .output(z.array(z.object({}))),
  deleteOrganizationsOrganizationIdConfigTemplatesConfigTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{organizationId}/configTemplates/{configTemplateId}',
      tags: ['Config templates'],
      summary: 'Remove a configuration template',
      description: 'Remove a configuration template',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string(), configTemplateId: z.string() })),
  getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfiles: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/configTemplates/{configTemplateId}/switchProfiles',
      tags: ['Switch profiles'],
      summary: 'List the switch profiles for your switch template configuration',
      description: 'List the switch profiles for your switch template configuration',
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string(), configTemplateId: z.string() }))
    .output(z.array(z.object({}))),
  getOrganizationsOrganizationIdConfigurationChanges: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/configurationChanges',
      tags: ['Change log'],
      summary: 'View the Change Log for your organization',
      description: 'View the Change Log for your organization',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkId: z.string().exactOptional(),
        adminId: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getOrganizationsOrganizationIdDeviceStatuses: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/deviceStatuses',
      tags: ['Organizations'],
      summary: 'List the status of every Meraki device in the organization',
      description: 'List the status of every Meraki device in the organization',
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string() }))
    .output(z.array(z.object({}))),
  getOrganizationsOrganizationIdDevices: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/devices',
      tags: ['Devices'],
      summary: 'List the devices in an organization',
      description: 'List the devices in an organization',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        configurationUpdatedAfter: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getOrganizationsOrganizationIdInsightMonitoredMediaServers: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/insight/monitoredMediaServers',
      tags: ['Monitored media servers'],
      summary: 'List the monitored media servers for this organization',
      description:
        'List the monitored media servers for this organization. Only valid for organizations with Meraki Insight.',
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string() }))
    .output(z.array(z.object({}))),
  postOrganizationsOrganizationIdInsightMonitoredMediaServers: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/insight/monitoredMediaServers',
      tags: ['Monitored media servers'],
      summary: 'Add a media server to be monitored for this organization',
      description:
        'Add a media server to be monitored for this organization. Only valid for organizations with Meraki Insight.',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        address: z
          .string()
          .meta({
            description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
          }),
        name: z.string().meta({ description: 'The name of the VoIP provider' }),
      }),
    )
    .output(z.object({})),
  getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerId: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/insight/monitoredMediaServers/{monitoredMediaServerId}',
      tags: ['Monitored media servers'],
      summary: 'Return a monitored media server for this organization',
      description:
        'Return a monitored media server for this organization. Only valid for organizations with Meraki Insight.',
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string(), monitoredMediaServerId: z.string() }))
    .output(z.object({})),
  putOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerId: oc
    .route({
      method: 'PUT',
      path: '/organizations/{organizationId}/insight/monitoredMediaServers/{monitoredMediaServerId}',
      tags: ['Monitored media servers'],
      summary: 'Update a monitored media server for this organization',
      description:
        'Update a monitored media server for this organization. Only valid for organizations with Meraki Insight.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        monitoredMediaServerId: z.string(),
        address: z
          .string()
          .meta({
            description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the VoIP provider' }).exactOptional(),
      }),
    )
    .output(z.object({})),
  deleteOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerId: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{organizationId}/insight/monitoredMediaServers/{monitoredMediaServerId}',
      tags: ['Monitored media servers'],
      summary: 'Delete a monitored media server from this organization',
      description:
        'Delete a monitored media server from this organization. Only valid for organizations with Meraki Insight.',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string(), monitoredMediaServerId: z.string() })),
  getOrganizationsOrganizationIdInventory: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/inventory',
      tags: ['Organizations'],
      summary: 'Return the inventory for an organization',
      description: 'Return the inventory for an organization',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({ organizationId: z.string(), includeLicenseInfo: z.stringbool().exactOptional() }),
    )
    .output(z.array(z.object({}))),
  getOrganizationsOrganizationIdLicenseState: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/licenseState',
      tags: ['Licenses'],
      summary: 'Return an overview of the license state for an organization',
      description: 'Return an overview of the license state for an organization',
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string() }))
    .output(z.object({})),
  getOrganizationsOrganizationIdLicenses: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/licenses',
      tags: ['Licenses'],
      summary: 'List the licenses for an organization',
      description: 'List the licenses for an organization',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        deviceSerial: z.string().exactOptional(),
        networkId: z.string().exactOptional(),
        state: z
          .enum(['active', 'expired', 'expiring', 'recentlyQueued', 'unused', 'unusedActive'])
          .exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  postOrganizationsOrganizationIdLicensesAssignSeats: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/licenses/assignSeats',
      tags: ['Licenses'],
      summary: 'Assign SM seats to a network',
      description:
        'Assign SM seats to a network. This will increase the managed SM device limit of the network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        licenseId: z
          .string()
          .meta({ description: 'The ID of the SM license to assign seats from' }),
        networkId: z
          .string()
          .meta({ description: 'The ID of the SM network to assign the seats to' }),
        seatCount: z
          .int()
          .meta({
            description:
              'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
          }),
      }),
    )
    .output(z.object({})),
  postOrganizationsOrganizationIdLicensesMoveSeats: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/licenses/moveSeats',
      tags: ['Licenses'],
      summary: 'Move SM seats to another organization',
      description: 'Move SM seats to another organization',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        destOrganizationId: z
          .string()
          .meta({ description: 'The ID of the organization to move the SM seats to' }),
        licenseId: z
          .string()
          .meta({ description: 'The ID of the SM license to move the seats from' }),
        seatCount: z
          .int()
          .meta({
            description:
              'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
          }),
      }),
    )
    .output(z.object({})),
  postOrganizationsOrganizationIdLicensesRenewSeats: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/licenses/renewSeats',
      tags: ['Licenses'],
      summary: 'Renew SM seats of a license',
      description:
        'Renew SM seats of a license. This will extend the license expiration date of managed SM devices covered by this license',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        licenseIdToRenew: z
          .string()
          .meta({
            description:
              'The ID of the SM license to renew. This license must already be assigned to an SM network',
          }),
        unusedLicenseId: z
          .string()
          .meta({
            description:
              "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
          }),
      }),
    )
    .output(z.object({})),
  getOrganizationsOrganizationIdLicensesLicenseId: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/licenses/{licenseId}',
      tags: ['Licenses'],
      summary: 'Display a license',
      description: 'Display a license',
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string(), licenseId: z.string() }))
    .output(z.object({})),
  getOrganizationsOrganizationIdNetworks: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/networks',
      tags: ['Networks'],
      summary: 'List the networks in an organization',
      description: 'List the networks in an organization',
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string(), configTemplateId: z.string().exactOptional() }))
    .output(z.array(z.object({}))),
  postOrganizationsOrganizationIdNetworks: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/networks',
      tags: ['Networks'],
      summary: 'Create a network',
      description: 'Create a network',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        copyFromNetworkId: z
          .string()
          .meta({
            description:
              "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
          })
          .exactOptional(),
        disableMyMerakiCom: z
          .boolean()
          .meta({
            description:
              "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
          })
          .exactOptional(),
        disableRemoteStatusPage: z
          .boolean()
          .meta({
            description:
              "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the new network' }),
        tags: z
          .string()
          .meta({ description: 'A space-separated list of tags to be applied to the network' })
          .exactOptional(),
        timeZone: z
          .string()
          .meta({
            description:
              "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The type of the new network. Valid types are wireless, appliance, switch, systemsManager, camera, cellularGateway, environmental, or a space-separated list of those for a combined network.',
          }),
      }),
    )
    .output(z.object({})),
  postOrganizationsOrganizationIdNetworksCombine: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/networks/combine',
      tags: ['Networks'],
      summary: 'Combine multiple networks into a single network',
      description: 'Combine multiple networks into a single network',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        enrollmentString: z
          .string()
          .meta({
            description:
              "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the combined network' }),
        networkIds: z
          .array(z.string())
          .meta({
            description:
              'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
          }),
      }),
    )
    .output(z.object({})),
  getOrganizationsOrganizationIdOpenapiSpec: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/openapiSpec',
      tags: ['OpenAPI Spec'],
      summary:
        "Return the OpenAPI 2.0 Specification of the organization's API documentation in JSON",
      description:
        "Return the OpenAPI 2.0 Specification of the organization's API documentation in JSON",
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string() }))
    .output(z.object({})),
  getOrganizationsOrganizationIdSamlRoles: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/samlRoles',
      tags: ['SAML roles'],
      summary: 'List the SAML roles for this organization',
      description: 'List the SAML roles for this organization',
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string() }))
    .output(z.array(z.object({}))),
  postOrganizationsOrganizationIdSamlRoles: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/samlRoles',
      tags: ['SAML roles'],
      summary: 'Create a SAML role',
      description: 'Create a SAML role',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        networks: z
          .array(
            z.object({
              access: z
                .string()
                .meta({ description: 'The privilege of the SAML administrator on the network' }),
              id: z.string().meta({ description: 'The network ID' }),
            }),
          )
          .meta({
            description: 'The list of networks that the SAML administrator has privileges on',
          })
          .exactOptional(),
        orgAccess: z
          .string()
          .meta({ description: 'The privilege of the SAML administrator on the organization' }),
        role: z.string().meta({ description: 'The role of the SAML administrator' }),
        tags: z
          .array(
            z.object({
              access: z
                .string()
                .meta({ description: 'The privilege of the SAML administrator on the tag' }),
              tag: z.string().meta({ description: 'The name of the tag' }),
            }),
          )
          .meta({ description: 'The list of tags that the SAML administrator has privleges on' })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getOrganizationsOrganizationIdSamlRolesSamlRoleId: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/samlRoles/{samlRoleId}',
      tags: ['SAML roles'],
      summary: 'Return a SAML role',
      description: 'Return a SAML role',
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string(), samlRoleId: z.string() }))
    .output(z.object({})),
  putOrganizationsOrganizationIdSamlRolesSamlRoleId: oc
    .route({
      method: 'PUT',
      path: '/organizations/{organizationId}/samlRoles/{samlRoleId}',
      tags: ['SAML roles'],
      summary: 'Update a SAML role',
      description: 'Update a SAML role',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        samlRoleId: z.string(),
        networks: z
          .array(
            z.object({
              access: z
                .string()
                .meta({ description: 'The privilege of the SAML administrator on the network' }),
              id: z.string().meta({ description: 'The network ID' }),
            }),
          )
          .meta({
            description: 'The list of networks that the SAML administrator has privileges on',
          })
          .exactOptional(),
        orgAccess: z
          .string()
          .meta({ description: 'The privilege of the SAML administrator on the organization' })
          .exactOptional(),
        role: z
          .string()
          .meta({ description: 'The role of the SAML administrator' })
          .exactOptional(),
        tags: z
          .array(
            z.object({
              access: z
                .string()
                .meta({ description: 'The privilege of the SAML administrator on the tag' }),
              tag: z.string().meta({ description: 'The name of the tag' }),
            }),
          )
          .meta({ description: 'The list of tags that the SAML administrator has privleges on' })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getOrganizationsOrganizationIdSecurityIntrusionSettings: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/security/intrusionSettings',
      tags: ['Intrusion settings'],
      summary: 'Returns all supported intrusion settings for an organization',
      description: 'Returns all supported intrusion settings for an organization',
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string() }))
    .output(z.object({})),
  putOrganizationsOrganizationIdSecurityIntrusionSettings: oc
    .route({
      method: 'PUT',
      path: '/organizations/{organizationId}/security/intrusionSettings',
      tags: ['Intrusion settings'],
      summary: 'Sets supported intrusion settings for an organization',
      description: 'Sets supported intrusion settings for an organization',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        whitelistedRules: z
          .array(
            z.object({
              message: z
                .string()
                .meta({
                  description:
                    'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
                })
                .exactOptional(),
              ruleId: z
                .string()
                .meta({
                  description:
                    'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
                }),
            }),
          )
          .meta({ description: 'Sets a list of specific SNORT signatures to allow' }),
      }),
    )
    .output(z.object({})),
  getOrganizationsOrganizationIdSecurityEvents: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/securityEvents',
      tags: ['Security events'],
      summary: 'List the security events (intrusion detection only) for an organization',
      description: 'List the security events (intrusion detection only) for an organization',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getOrganizationsOrganizationIdSnmp: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/snmp',
      tags: ['SNMP settings'],
      summary: 'Return the SNMP settings for an organization',
      description: 'Return the SNMP settings for an organization',
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string() }))
    .output(z.object({})),
  getOrganizationsOrganizationIdThirdPartyVPNPeers: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/thirdPartyVPNPeers',
      tags: ['Organizations'],
      summary: 'Return the third party VPN peers for an organization',
      description: 'Return the third party VPN peers for an organization',
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string() }))
    .output(z.array(z.object({}))),
  putOrganizationsOrganizationIdThirdPartyVPNPeers: oc
    .route({
      method: 'PUT',
      path: '/organizations/{organizationId}/thirdPartyVPNPeers',
      tags: ['Organizations'],
      summary: 'Update the third party VPN peers for an organization',
      description: 'Update the third party VPN peers for an organization',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        peers: z
          .array(
            z.object({
              ikeVersion: z
                .enum(['1', '2'])
                .default('1')
                .meta({
                  description:
                    "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
                })
                .exactOptional(),
              ipsecPolicies: z
                .object({
                  childAuthAlgo: z
                    .array(z.string())
                    .meta({
                      description:
                        "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                    })
                    .exactOptional(),
                  childCipherAlgo: z
                    .array(z.string())
                    .meta({
                      description:
                        "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
                    })
                    .exactOptional(),
                  childLifetime: z
                    .int()
                    .meta({ description: 'The lifetime of the Phase 2 SA in seconds.' })
                    .exactOptional(),
                  childPfsGroup: z
                    .array(z.string())
                    .meta({
                      description:
                        "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
                    })
                    .exactOptional(),
                  ikeAuthAlgo: z
                    .array(z.string())
                    .meta({
                      description:
                        "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                    })
                    .exactOptional(),
                  ikeCipherAlgo: z
                    .array(z.string())
                    .meta({
                      description:
                        "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
                    })
                    .exactOptional(),
                  ikeDiffieHellmanGroup: z
                    .array(z.string())
                    .meta({
                      description:
                        "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
                    })
                    .exactOptional(),
                  ikeLifetime: z
                    .int()
                    .meta({ description: 'The lifetime of the Phase 1 SA in seconds.' })
                    .exactOptional(),
                  ikePrfAlgo: z
                    .array(z.enum(['default', 'prfmd5', 'prfsha1', 'prfsha256']))
                    .meta({
                      description:
                        "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
                })
                .exactOptional(),
              ipsecPoliciesPreset: z
                .string()
                .meta({
                  description:
                    "One of the following available presets: 'default', 'aws', 'azure'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
                })
                .exactOptional(),
              name: z.string().meta({ description: 'The name of the VPN peer' }),
              networkTags: z
                .array(z.string())
                .meta({
                  description:
                    "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
                })
                .exactOptional(),
              privateSubnets: z
                .array(z.string())
                .meta({ description: 'The list of the private subnets of the VPN peer' }),
              publicIp: z.string().meta({ description: 'The public IP of the VPN peer' }),
              remoteId: z
                .string()
                .meta({
                  description:
                    '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
                })
                .exactOptional(),
              secret: z.string().meta({ description: 'The shared secret with the VPN peer' }),
            }),
          )
          .meta({ description: 'The list of VPN peers' }),
      }),
    )
    .output(z.array(z.object({}))),
  getOrganizationsOrganizationIdUplinksLossAndLatency: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/uplinksLossAndLatency',
      tags: ['Organizations'],
      summary:
        'Return the uplink loss and latency for every MX in the organization from at latest 2 minutes ago',
      description:
        'Return the uplink loss and latency for every MX in the organization from at latest 2 minutes ago',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        uplink: z.enum(['cellular', 'wan1', 'wan2']).exactOptional(),
        ip: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
  getOrganizationsOrganizationIdVpnFirewallRules: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/vpnFirewallRules',
      tags: ['MX VPN firewall'],
      summary: "Return the firewall rules for an organization's site-to-site VPN",
      description: "Return the firewall rules for an organization's site-to-site VPN",
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string() }))
    .output(z.array(z.object({}))),
  putOrganizationsOrganizationIdVpnFirewallRules: oc
    .route({
      method: 'PUT',
      path: '/organizations/{organizationId}/vpnFirewallRules',
      tags: ['MX VPN firewall'],
      summary: "Update the firewall rules of an organization's site-to-site VPN",
      description: "Update the firewall rules of an organization's site-to-site VPN",
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        organizationId: z.string(),
        rules: z
          .array(
            z.object({
              comment: z
                .string()
                .meta({ description: 'Description of the rule (optional)' })
                .exactOptional(),
              destCidr: z
                .string()
                .meta({
                  description:
                    "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
                }),
              destPort: z
                .string()
                .meta({
                  description:
                    "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                })
                .exactOptional(),
              policy: z
                .enum(['allow', 'deny'])
                .meta({ description: "'allow' or 'deny' traffic specified by this rule" }),
              protocol: z
                .enum(['any', 'icmp', 'icmp6', 'tcp', 'udp'])
                .meta({
                  description:
                    "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                }),
              srcCidr: z
                .string()
                .meta({
                  description:
                    "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
                }),
              srcPort: z
                .string()
                .meta({
                  description:
                    "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                })
                .exactOptional(),
              syslogEnabled: z
                .boolean()
                .meta({
                  description:
                    'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'An ordered array of the firewall rules (not including the default rule)',
          })
          .exactOptional(),
        syslogDefaultRule: z
          .boolean()
          .meta({
            description:
              "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
          })
          .exactOptional(),
      }),
    )
    .output(z.array(z.object({}))),
}
