import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
    .input(type({ serial: type('string') }))
    .output(type({})),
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
    .output(type(type({})).array()),
  getDevicesSerialCameraAnalyticsRecent: oc
    .route({
      method: 'GET',
      path: '/devices/{serial}/camera/analytics/recent',
      tags: ['MV Sense'],
      summary: 'Returns most recent record for analytics zones',
      description: 'Returns most recent record for analytics zones',
      successDescription: 'Successful operation',
    })
    .input(type({ serial: type('string'), 'objectType?': type("'person' | 'vehicle'") }))
    .output(type(type({})).array()),
  getDevicesSerialCameraAnalyticsZones: oc
    .route({
      method: 'GET',
      path: '/devices/{serial}/camera/analytics/zones',
      tags: ['MV Sense'],
      summary: 'Returns all configured analytic zones for this camera',
      description: 'Returns all configured analytic zones for this camera',
      successDescription: 'Successful operation',
    })
    .input(type({ serial: type('string') }))
    .output(type(type({})).array()),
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
    .output(type(type({})).array()),
  getDevicesSerialCameraQualityAndRetentionSettings: oc
    .route({
      method: 'GET',
      path: '/devices/{serial}/camera/qualityAndRetentionSettings',
      tags: ['Cameras'],
      summary: 'Returns quality and retention settings for the given camera',
      description: 'Returns quality and retention settings for the given camera',
      successDescription: 'Successful operation',
    })
    .input(type({ serial: type('string') }))
    .output(type({})),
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
    .output(type({})),
  getDevicesSerialCameraVideoSettings: oc
    .route({
      method: 'GET',
      path: '/devices/{serial}/camera/video/settings',
      tags: ['Cameras'],
      summary: 'Returns video settings for the given camera',
      description: 'Returns video settings for the given camera',
      successDescription: 'Successful operation',
    })
    .input(type({ serial: type('string') }))
    .output(type({})),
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
      type({
        serial: type('string'),
        'externalRtspEnabled?': type('boolean').describe(
          'Boolean indicating if external rtsp stream is exposed',
        ),
      }),
    )
    .output(type({})),
  getDevicesSerialCellularGatewaySettings: oc
    .route({
      method: 'GET',
      path: '/devices/{serial}/cellularGateway/settings',
      tags: ['MG LAN settings'],
      summary: 'Show the LAN Settings of a MG',
      description: 'Show the LAN Settings of a MG',
      successDescription: 'Successful operation',
    })
    .input(type({ serial: type('string') }))
    .output(type({})),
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
    .output(type({})),
  getDevicesSerialCellularGatewaySettingsPortForwardingRules: oc
    .route({
      method: 'GET',
      path: '/devices/{serial}/cellularGateway/settings/portForwardingRules',
      tags: ['MG port forwarding rules'],
      summary: 'Returns the port forwarding rules for a single MG.',
      description: 'Returns the port forwarding rules for a single MG.',
      successDescription: 'Successful operation',
    })
    .input(type({ serial: type('string') }))
    .output(type({})),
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
    .output(type({})),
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
    .output(type(type({})).array()),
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
      type({
        serial: type('string'),
        ports: type('string[]').describe(
          'List of switch ports. Example: [1, 2-5, 1_MA-MOD-8X10G_1, 1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8]',
        ),
      }),
    )
    .output(type({})),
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
    .output(type(type({})).array()),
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
    .output(type(type({})).array()),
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
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        'disableMyMerakiCom?': type('boolean').describe(
          "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
        ),
        'disableRemoteStatusPage?': type('boolean').describe(
          "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
        ),
        'enrollmentString?': type('string').describe(
          'A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break.',
        ),
        'name?': type('string').describe('The name of the network'),
        'tags?': type('string').describe(
          'A space-separated list of tags to be applied to the network',
        ),
        'timeZone?': type('string').describe(
          "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
        ),
      }),
    )
    .output(type({})),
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
    .input(type({ networkId: type('string') })),
  getNetworksNetworkIdAccessPolicies: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/accessPolicies',
      tags: ['Switch access policies'],
      summary: 'List the access policies for this network',
      description: 'List the access policies for this network. Only valid for MS networks.',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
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
    .output(type(type({})).array()),
  getNetworksNetworkIdAlertSettings: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/alertSettings',
      tags: ['Alert settings'],
      summary: 'Return the alert configuration for this network',
      description: 'Return the alert configuration for this network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        'alerts?': type(
          type({
            'alertDestinations?': type({
              'allAdmins?': type('boolean').describe(
                'If true, then all network admins will receive emails for this alert',
              ),
              'emails?': type('string[]').describe(
                'A list of emails that will receive information about the alert',
              ),
              'httpServerIds?': type('string[]').describe(
                'A list of HTTP server IDs to send a Webhook to for this alert',
              ),
              'snmp?': type('boolean').describe(
                'If true, then an SNMP trap will be sent for this alert if there is an SNMP trap server configured for this network',
              ),
            }).describe('A hash of destinations for this specific alert'),
            'enabled?': type('boolean').describe(
              'A boolean depicting if the alert is turned on or off',
            ),
            'filters?': type({}).describe(
              'A hash of specific configuration data for the alert. Only filters specific to the alert will be updated.',
            ),
            type: type('string').describe('The type of alert'),
          }),
        )
          .array()
          .describe(
            'Alert-specific configuration for each type. Only alerts that pertain to the network can be updated.',
          ),
        'defaultDestinations?': type({
          'allAdmins?': type('boolean').describe(
            'If true, then all network admins will receive emails.',
          ),
          'emails?': type('string[]').describe('A list of emails that will recieve the alert(s).'),
          'httpServerIds?': type('string[]').describe(
            'A list of HTTP server IDs to send a Webhook to',
          ),
          'snmp?': type('boolean').describe(
            'If true, then an SNMP trap will be sent if there is an SNMP trap server configured for this network.',
          ),
        }).describe('The network-wide destinations for all alerts on the network.'),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdApplianceFirewallInboundFirewallRules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/appliance/firewall/inboundFirewallRules',
      tags: ['MX L3 inbound firewall'],
      summary: 'Return the inbound firewall rules for an MX network',
      description: 'Return the inbound firewall rules for an MX network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        'rules?': type(
          type({
            'comment?': type('string').describe('Description of the rule (optional)'),
            destCidr: type('string').describe(
              "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
            ),
            'destPort?': type('string').describe(
              "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
            ),
            policy: type("'allow' | 'deny'").describe(
              "'allow' or 'deny' traffic specified by this rule",
            ),
            protocol: type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
              "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
            ),
            srcCidr: type('string').describe(
              "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
            ),
            'srcPort?': type('string').describe(
              "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
            ),
            'syslogEnabled?': type('boolean').describe(
              'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
            ),
          }),
        )
          .array()
          .describe('An ordered array of the firewall rules (not including the default rule)'),
        'syslogDefaultRule?': type('boolean').describe(
          "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
        ),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdAppliancePorts: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/appliancePorts',
      tags: ['MX VLAN ports'],
      summary: 'List per-port VLAN settings for all ports of a MX.',
      description: 'List per-port VLAN settings for all ports of a MX.',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type(type({})).array()),
  getNetworksNetworkIdAppliancePortsAppliancePortId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/appliancePorts/{appliancePortId}',
      tags: ['MX VLAN ports'],
      summary: 'Return per-port VLAN settings for a single MX port.',
      description: 'Return per-port VLAN settings for a single MX port.',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), appliancePortId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        appliancePortId: type('string'),
        'accessPolicy?': type('string').describe(
          "The name of the policy. Only applicable to Access ports. Valid values are: 'open', '8021x-radius', 'mac-radius', 'hybris-radius' for MX64 or Z3 or any MX supporting the per port authentication feature. Otherwise, 'open' is the only valid value and 'open' is the default value if the field is missing.",
        ),
        'allowedVlans?': type('string').describe(
          "Comma-delimited list of the VLAN ID's allowed on the port, or 'all' to permit all VLAN's on the port.",
        ),
        'dropUntaggedTraffic?': type('boolean').describe(
          'Trunk port can Drop all Untagged traffic. When true, no VLAN is required. Access ports cannot have dropUntaggedTraffic set to true.',
        ),
        'enabled?': type('boolean').describe('The status of the port'),
        'type?': type('string').describe("The type of the port: 'access' or 'trunk'."),
        'vlan?': type('number.integer').describe(
          'Native VLAN when the port is in Trunk mode. Access VLAN when the port is in Access mode.',
        ),
      }),
    )
    .output(type({})),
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
      type({
        networkId: type('string'),
        'autoBind?': type('boolean').describe(
          "Optional boolean indicating whether the network's switches should automatically bind to profiles of the same model. Defaults to false if left unspecified. This option only affects switch networks and switch templates. Auto-bind is not valid unless the switch template has at least one profile and has at most one profile per switch model.",
        ),
        configTemplateId: type('string').describe(
          'The ID of the template to which the network should be bound.',
        ),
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
      type({
        networkId: type('string'),
        't0?': type('string'),
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': type('string'),
        'endingBefore?': type('string'),
        'includeConnectivityHistory?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        bluetoothClientId: type('string'),
        'includeConnectivityHistory?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'connectivityHistoryTimespan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({})),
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
    .input(type({ networkId: type('string') }))
    .output(
      type({
        'advertisingEnabled?': type('boolean').describe('Whether APs will advertise beacons.'),
        'major?': type('number.integer').describe(
          "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        ),
        'majorMinorAssignmentMode?': type('string').describe(
          "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
        ),
        'minor?': type('number.integer').describe(
          "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        ),
        'scanningEnabled?': type('boolean').describe(
          'Whether APs will scan for Bluetooth enabled clients.',
        ),
        'uuid?': type('string').describe('The UUID to be used in the beacon identifier.'),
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
      type({
        networkId: type('string'),
        'advertisingEnabled?': type('boolean').describe('Whether APs will advertise beacons.'),
        'major?': type('number.integer').describe(
          "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        ),
        'majorMinorAssignmentMode?': type("'Non-unique' | 'Unique'").describe(
          "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
        ),
        'minor?': type('number.integer').describe(
          "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        ),
        'scanningEnabled?': type('boolean').describe(
          'Whether APs will scan for Bluetooth enabled clients.',
        ),
        'uuid?': type('string').describe('The UUID to be used in the beacon identifier.'),
      }),
    )
    .output(
      type({
        'advertisingEnabled?': type('boolean').describe('Whether APs will advertise beacons.'),
        'major?': type('number.integer').describe(
          "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        ),
        'majorMinorAssignmentMode?': type('string').describe(
          "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
        ),
        'minor?': type('number.integer').describe(
          "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
        ),
        'scanningEnabled?': type('boolean').describe(
          'Whether APs will scan for Bluetooth enabled clients.',
        ),
        'uuid?': type('string').describe('The UUID to be used in the beacon identifier.'),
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
    .input(type({ networkId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        'audioRecordingEnabled?': type('boolean').describe(
          'Whether or not to record audio. Can be either true or false. Defaults to false.',
        ),
        'cloudArchiveEnabled?': type('boolean').describe(
          'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
        ),
        'maxRetentionDays?': type('number.integer').describe(
          "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be one of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 30, 60, 90] days.",
        ),
        'motionBasedRetentionEnabled?': type('boolean').describe(
          'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
        ),
        'motionDetectorVersion?': type('number.integer').describe(
          'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
        ),
        name: type('string').describe(
          'The name of the new profile. Must be unique. This parameter is required.',
        ),
        'restrictedBandwidthModeEnabled?': type('boolean').describe(
          'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
        ),
        'scheduleId?': type('string').describe(
          "Schedule for which this camera will record video, or 'null' to always record.",
        ),
        'videoSettings?': type({
          'MV12/MV22/MV72?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1280x720' | '1920x1080'").describe(
              "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
            ),
          }).describe('Quality and resolution for MV12/MV22/MV72 camera models.'),
          'MV12WE?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1280x720' | '1920x1080'").describe(
              "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
            ),
          }).describe('Quality and resolution for MV12WE camera models.'),
          'MV13?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2688x1512'").describe(
              "Resolution of the camera. Can be one of '1080x1080' or '2688x1512'.",
            ),
          }).describe('Quality and resolution for MV13 camera models.'),
          'MV21/MV71?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1280x720'").describe(
              "Resolution of the camera. Can be one of '1280x720'.",
            ),
          }).describe('Quality and resolution for MV21/MV71 camera models.'),
          'MV22X/MV72X?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1280x720' | '1920x1080' | '2688x1512'").describe(
              "Resolution of the camera. Can be one of '1280x720', '1920x1080' or '2688x1512'.",
            ),
          }).describe('Quality and resolution for MV22X/MV72X camera models.'),
          'MV32?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2058x2058'").describe(
              "Resolution of the camera. Can be one of '1080x1080' or '2058x2058'.",
            ),
          }).describe('Quality and resolution for MV32 camera models.'),
          'MV33?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112'").describe(
              "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
            ),
          }).describe('Quality and resolution for MV33 camera models.'),
          'MV52?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1280x720' | '1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1280x720', '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV52 camera models.'),
          'MV63?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512'").describe(
              "Resolution of the camera. Can be one of '1920x1080' or '2688x1512'.",
            ),
          }).describe('Quality and resolution for MV63 camera models.'),
          'MV63X?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV63X camera models.'),
          'MV93?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112'").describe(
              "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
            ),
          }).describe('Quality and resolution for MV93 camera models.'),
          'MV93X?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112' | '2880x2880'").describe(
              "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
            ),
          }).describe('Quality and resolution for MV93X camera models.'),
        }).describe('Video quality and resolution settings for all the camera models.'),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/camera/qualityRetentionProfiles/{qualityRetentionProfileId}',
      tags: ['Camera quality retention profiles'],
      summary: 'Retrieve a single quality retention profile',
      description: 'Retrieve a single quality retention profile',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), qualityRetentionProfileId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        qualityRetentionProfileId: type('string'),
        'audioRecordingEnabled?': type('boolean').describe(
          'Whether or not to record audio. Can be either true or false. Defaults to false.',
        ),
        'cloudArchiveEnabled?': type('boolean').describe(
          'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
        ),
        'maxRetentionDays?': type('number.integer').describe(
          "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be one of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 30, 60, 90] days.",
        ),
        'motionBasedRetentionEnabled?': type('boolean').describe(
          'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
        ),
        'motionDetectorVersion?': type('number.integer').describe(
          'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
        ),
        'name?': type('string').describe('The name of the new profile. Must be unique.'),
        'restrictedBandwidthModeEnabled?': type('boolean').describe(
          'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
        ),
        'scheduleId?': type('string').describe(
          "Schedule for which this camera will record video, or 'null' to always record.",
        ),
        'videoSettings?': type({
          'MV12/MV22/MV72?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1280x720' | '1920x1080'").describe(
              "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
            ),
          }).describe('Quality and resolution for MV12/MV22/MV72 camera models.'),
          'MV12WE?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1280x720' | '1920x1080'").describe(
              "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
            ),
          }).describe('Quality and resolution for MV12WE camera models.'),
          'MV13?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2688x1512'").describe(
              "Resolution of the camera. Can be one of '1080x1080' or '2688x1512'.",
            ),
          }).describe('Quality and resolution for MV13 camera models.'),
          'MV21/MV71?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1280x720'").describe(
              "Resolution of the camera. Can be one of '1280x720'.",
            ),
          }).describe('Quality and resolution for MV21/MV71 camera models.'),
          'MV22X/MV72X?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1280x720' | '1920x1080' | '2688x1512'").describe(
              "Resolution of the camera. Can be one of '1280x720', '1920x1080' or '2688x1512'.",
            ),
          }).describe('Quality and resolution for MV22X/MV72X camera models.'),
          'MV32?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2058x2058'").describe(
              "Resolution of the camera. Can be one of '1080x1080' or '2058x2058'.",
            ),
          }).describe('Quality and resolution for MV32 camera models.'),
          'MV33?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112'").describe(
              "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
            ),
          }).describe('Quality and resolution for MV33 camera models.'),
          'MV52?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1280x720' | '1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1280x720', '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV52 camera models.'),
          'MV63?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512'").describe(
              "Resolution of the camera. Can be one of '1920x1080' or '2688x1512'.",
            ),
          }).describe('Quality and resolution for MV63 camera models.'),
          'MV63X?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1920x1080' | '2688x1512' | '3840x2160'").describe(
              "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
            ),
          }).describe('Quality and resolution for MV63X camera models.'),
          'MV93?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112'").describe(
              "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
            ),
          }).describe('Quality and resolution for MV93 camera models.'),
          'MV93X?': type({
            quality: type("'Enhanced' | 'High' | 'Standard'").describe(
              "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
            ),
            resolution: type("'1080x1080' | '2112x2112' | '2880x2880'").describe(
              "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
            ),
          }).describe('Quality and resolution for MV93X camera models.'),
        }).describe('Video quality and resolution settings for all the camera models.'),
      }),
    )
    .output(type({})),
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
    .input(type({ networkId: type('string'), qualityRetentionProfileId: type('string') })),
  getNetworksNetworkIdCameraSchedules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/camera/schedules',
      tags: ['Cameras'],
      summary: 'Returns a list of all camera recording schedules.',
      description: 'Returns a list of all camera recording schedules.',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        serial: type('string'),
        'fullframe?': type('boolean').describe(
          '[optional] If set to "true" the snapshot will be taken at full sensor resolution. This will error if used with timestamp.',
        ),
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          '[optional] The snapshot will be taken from this time on the camera. The timestamp is expected to be in ISO 8601 format. If no timestamp is specified, we will assume current time.',
        ),
      }),
    )
    .output(type({})),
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
      type({ networkId: type('string'), serial: type('string'), 'timestamp?': type('string') }),
    )
    .output(type({})),
  getNetworksNetworkIdCellularFirewallRules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/cellularFirewallRules',
      tags: ['MX cellular firewall'],
      summary: 'Return the cellular firewall rules for an MX network',
      description: 'Return the cellular firewall rules for an MX network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        'rules?': type(
          type({
            'comment?': type('string').describe('Description of the rule (optional)'),
            destCidr: type('string').describe(
              "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
            ),
            'destPort?': type('string').describe(
              "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
            ),
            policy: type("'allow' | 'deny'").describe(
              "'allow' or 'deny' traffic specified by this rule",
            ),
            protocol: type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
              "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
            ),
            srcCidr: type('string').describe(
              "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
            ),
            'srcPort?': type('string').describe(
              "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
            ),
            'syslogEnabled?': type('boolean').describe(
              'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
            ),
          }),
        )
          .array()
          .describe('An ordered array of the firewall rules (not including the default rule)'),
      }),
    )
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        't0?': type('string'),
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': type('string'),
        'endingBefore?': type('string'),
      }),
    )
    .output(
      type({
        'description?': type('string').describe('Short description of the client'),
        'firstSeen?': type('number.integer').describe(
          'Timestamp client was first seen in the network',
        ),
        'groupPolicy8021x?': type('string').describe('802.1x group policy of the client'),
        'id?': type('string').describe('The ID of the client'),
        'ip?': type('string').describe('The IP address of the client'),
        'ip6?': type('string').describe('The IPv6 address of the client'),
        'ip6Local?': type('string').describe('Local IPv6 address of the client'),
        'lastSeen?': type('number.integer').describe(
          'Timestamp client was last seen in the network',
        ),
        'mac?': type('string').describe('The MAC address of the client'),
        'manufacturer?': type('string').describe('Manufacturer of the client'),
        'notes?': type('string').describe('Notes on the client'),
        'os?': type('string').describe('The operating system of the client'),
        'recentDeviceMac?': type('string').describe(
          'The MAC address of the node that the device was last connected to',
        ),
        'recentDeviceName?': type('string').describe(
          'The name of the node the device was last connected to',
        ),
        'recentDeviceSerial?': type('string').describe(
          'The serial of the node the device was last connected to',
        ),
        'smInstalled?': type('boolean').describe('Status of SM for the client'),
        'ssid?': type('string').describe('The name of the SSID that the client is connected to'),
        'status?': type("'Offline' | 'Online'").describe('The connection status of the client'),
        'switchport?': type('string').describe('The switch port that the client is connected to'),
        'usage?': type({
          'recv?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Usage received by the client'),
          'sent?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Usage sent by the client'),
        }).describe('Usage, sent and received'),
        'user?': type('string').describe('The username of the user of the client'),
        'vlan?': type('string').describe('The name of the VLAN that the client is connected to'),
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
      type({
        networkId: type('string'),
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
        'band?': type("'2.4' | '5'"),
        'ssid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'vlan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'apTag?': type('string'),
      }),
    )
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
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
        'band?': type("'2.4' | '5'"),
        'ssid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'vlan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'apTag?': type('string'),
        'fields?': type('string'),
      }),
    )
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        devicePolicy: type(
          "'Allowed' | 'Blocked' | 'Group policy' | 'Normal' | 'Per connection' | 'Whitelisted'",
        ).describe(
          "The policy to apply to the specified client. Can be 'Group policy', 'Whitelisted', 'Allowed', 'Blocked', 'Per connection' or 'Normal'. Required.",
        ),
        'groupPolicyId?': type('string').describe(
          'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
        ),
        mac: type('string').describe('The MAC address of the client. Required.'),
        'name?': type('string').describe(
          'The display name for the client. Optional. Limited to 255 bytes.',
        ),
        'policiesBySecurityAppliance?': type({
          'devicePolicy?': type("'Blocked' | 'Normal' | 'Whitelisted'").describe(
            "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked' or 'Normal'. Required.",
          ),
        }).describe(
          'An object, describing what the policy-connection association is for the security appliance. (Only relevant if the security appliance is actually within the network)',
        ),
        'policiesBySsid?': type({
          '0?': type({
            devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
              "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '1?': type({
            devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
              "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '2?': type({
            devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
              "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '3?': type({
            devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
              "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '4?': type({
            devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
              "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '5?': type({
            devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
              "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '6?': type({
            devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
              "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '7?': type({
            devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
              "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '8?': type({
            devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
              "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '9?': type({
            devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
              "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '10?': type({
            devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
              "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '11?': type({
            devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
              "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '12?': type({
            devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
              "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '13?': type({
            devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
              "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
          '14?': type({
            devicePolicy: type("'Blocked' | 'Group policy' | 'Normal' | 'Whitelisted'").describe(
              "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
            ),
            'groupPolicyId?': type('string').describe(
              'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            ),
          }).describe('The number for the SSID'),
        }).describe(
          "An object, describing the policy-connection associations for each active SSID within the network. Keys should be the number of enabled SSIDs, mapping to an object describing the client's policy",
        ),
      }),
    )
    .output(type({})),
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
    .input(type({ networkId: type('string'), clientId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        clientId: type('string'),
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
        'band?': type("'2.4' | '5'"),
        'ssid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'vlan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'apTag?': type('string'),
      }),
    )
    .output(type({})),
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
      type({
        networkId: type('string'),
        clientId: type('string'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': type('string'),
        'endingBefore?': type('string'),
      }),
    )
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        clientId: type('string'),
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
      }),
    )
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        clientId: type('string'),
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
        'band?': type("'2.4' | '5'"),
        'ssid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'vlan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'apTag?': type('string'),
        'fields?': type('string'),
      }),
    )
    .output(type({})),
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
    .input(type({ networkId: type('string'), clientId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        clientId: type('string'),
        devicePolicy: type('string').describe(
          "The policy to assign. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
        ),
        'groupPolicyId?': type('string').describe(
          "[optional] If 'devicePolicy' is set to 'Group policy' this param is used to specify the group policy ID.",
        ),
      }),
    )
    .output(type({})),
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
    .input(type({ networkId: type('string'), clientId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        clientId: type('string'),
        ssids: type({
          '0?': type({
            'isAuthorized?': type('boolean').describe(
              'New authorization status for the SSID (true, false).',
            ),
          }).describe('Splash authorization for SSID 0'),
          '1?': type({
            'isAuthorized?': type('boolean').describe(
              'New authorization status for the SSID (true, false).',
            ),
          }).describe('Splash authorization for SSID 1'),
          '2?': type({
            'isAuthorized?': type('boolean').describe(
              'New authorization status for the SSID (true, false).',
            ),
          }).describe('Splash authorization for SSID 2'),
          '3?': type({
            'isAuthorized?': type('boolean').describe(
              'New authorization status for the SSID (true, false).',
            ),
          }).describe('Splash authorization for SSID 3'),
          '4?': type({
            'isAuthorized?': type('boolean').describe(
              'New authorization status for the SSID (true, false).',
            ),
          }).describe('Splash authorization for SSID 4'),
          '5?': type({
            'isAuthorized?': type('boolean').describe(
              'New authorization status for the SSID (true, false).',
            ),
          }).describe('Splash authorization for SSID 5'),
          '6?': type({
            'isAuthorized?': type('boolean').describe(
              'New authorization status for the SSID (true, false).',
            ),
          }).describe('Splash authorization for SSID 6'),
          '7?': type({
            'isAuthorized?': type('boolean').describe(
              'New authorization status for the SSID (true, false).',
            ),
          }).describe('Splash authorization for SSID 7'),
          '8?': type({
            'isAuthorized?': type('boolean').describe(
              'New authorization status for the SSID (true, false).',
            ),
          }).describe('Splash authorization for SSID 8'),
          '9?': type({
            'isAuthorized?': type('boolean').describe(
              'New authorization status for the SSID (true, false).',
            ),
          }).describe('Splash authorization for SSID 9'),
          '10?': type({
            'isAuthorized?': type('boolean').describe(
              'New authorization status for the SSID (true, false).',
            ),
          }).describe('Splash authorization for SSID 10'),
          '11?': type({
            'isAuthorized?': type('boolean').describe(
              'New authorization status for the SSID (true, false).',
            ),
          }).describe('Splash authorization for SSID 11'),
          '12?': type({
            'isAuthorized?': type('boolean').describe(
              'New authorization status for the SSID (true, false).',
            ),
          }).describe('Splash authorization for SSID 12'),
          '13?': type({
            'isAuthorized?': type('boolean').describe(
              'New authorization status for the SSID (true, false).',
            ),
          }).describe('Splash authorization for SSID 13'),
          '14?': type({
            'isAuthorized?': type('boolean').describe(
              'New authorization status for the SSID (true, false).',
            ),
          }).describe('Splash authorization for SSID 14'),
        }).describe(
          "The target SSIDs. Each SSID must be enabled and must have Click-through splash enabled. For each SSID where isAuthorized is true, the expiration time will automatically be set according to the SSID's splash frequency. Not all networks support configuring all SSIDs",
        ),
      }),
    )
    .output(type({})),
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
    .input(type({ networkId: type('string'), clientId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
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
        'band?': type("'2.4' | '5'"),
        'ssid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'vlan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'apTag?': type('string'),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdContentFiltering: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/contentFiltering',
      tags: ['Content filtering rules'],
      summary: 'Return the content filtering settings for an MX network',
      description: 'Return the content filtering settings for an MX network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        'allowedUrlPatterns?': type('string[]').describe('A list of URL patterns that are allowed'),
        'blockedUrlCategories?': type('string[]').describe('A list of URL categories to block'),
        'blockedUrlPatterns?': type('string[]').describe('A list of URL patterns that are blocked'),
        'urlCategoryListSize?': type("'fullList' | 'topSites'").describe(
          "URL category list size which is either 'topSites' or 'fullList'",
        ),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdContentFilteringCategories: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/contentFiltering/categories',
      tags: ['Content filtering categories'],
      summary: 'List all available content filtering categories for an MX network',
      description: 'List all available content filtering categories for an MX network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
  getNetworksNetworkIdDevices: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/devices',
      tags: ['Devices'],
      summary: 'List the devices in a network',
      description: 'List the devices in a network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        'serial?': type('string').describe('[DEPRECATED] The serial of a device to claim'),
        'serials?': type('string[]').describe('A list of serials of devices to claim'),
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
      type({
        networkId: type('string'),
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
        'band?': type("'2.4' | '5'"),
        'ssid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'vlan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'apTag?': type('string'),
      }),
    )
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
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
        'band?': type("'2.4' | '5'"),
        'ssid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'vlan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'apTag?': type('string'),
        'fields?': type('string'),
      }),
    )
    .output(type(type({})).array()),
  getNetworksNetworkIdDevicesSerial: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/devices/{serial}',
      tags: ['Devices'],
      summary: 'Return a single device',
      description: 'Return a single device',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), serial: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        serial: type('string'),
        'address?': type('string').describe('The address of a device'),
        'floorPlanId?': type('string').describe(
          'The floor plan to associate to this device. null disassociates the device from the floorplan.',
        ),
        'lat?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The latitude of a device'),
        'lng?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The longitude of a device'),
        'moveMapMarker?': type('boolean').describe(
          'Whether or not to set the latitude and longitude of a device based on the new address. Only applies when lat and lng are not specified.',
        ),
        'name?': type('string').describe('The name of a device'),
        'notes?': type('string').describe(
          'The notes for the device. String. Limited to 255 characters.',
        ),
        'switchProfileId?': type('string').describe(
          "The ID of a switch profile to bind to the device (for available switch profiles, see the 'Switch Profiles' endpoint). Use null to unbind the switch device from the current profile. For a device to be bindable to a switch profile, it must (1) be a switch, and (2) belong to a network that is bound to a configuration template.",
        ),
        'tags?': type('string').describe('The tags of a device'),
      }),
    )
    .output(type({})),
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
      type({
        networkId: type('string'),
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
        'band?': type("'2.4' | '5'"),
        'ssid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'vlan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'apTag?': type('string'),
      }),
    )
    .output(type({})),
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
      type({
        networkId: type('string'),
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
        'band?': type("'2.4' | '5'"),
        'ssid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'vlan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'apTag?': type('string'),
        'fields?': type('string'),
      }),
    )
    .output(type({})),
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
      type({
        networkId: type('string'),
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
        'resolution?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'uplink?': type("'cellular' | 'wan1' | 'wan2'"),
        ip: type('string'),
      }),
    )
    .output(type(type({})).array()),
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
    .input(type({ networkId: type('string'), serial: type('string') }))
    .output(type({})),
  postNetworksNetworkIdDevicesSerialReboot: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/devices/{serial}/reboot',
      tags: ['Devices'],
      summary: 'Reboot a device',
      description: 'Reboot a device',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), serial: type('string') }))
    .output(type({})),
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
    .input(type({ networkId: type('string'), serial: type('string') })),
  getNetworksNetworkIdDevicesSerialUplink: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/devices/{serial}/uplink',
      tags: ['Devices'],
      summary: 'Return the uplink information for a device.',
      description: 'Return the uplink information for a device.',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), serial: type('string') }))
    .output(type(type({})).array()),
  getNetworksNetworkIdDevicesSerialWirelessStatus: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/devices/{serial}/wireless/status',
      tags: ['SSIDs'],
      summary: 'Return the SSID statuses of an access point',
      description: 'Return the SSID statuses of an access point',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), serial: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        'productType?': type('string'),
        'includedEventTypes?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'excludedEventTypes?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'deviceMac?': type('string'),
        'deviceSerial?': type('string'),
        'deviceName?': type('string'),
        'clientIp?': type('string'),
        'clientMac?': type('string'),
        'clientName?': type('string'),
        'smDeviceMac?': type('string'),
        'smDeviceName?': type('string'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': type('string'),
        'endingBefore?': type('string'),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdEventsEventTypes: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/events/eventTypes',
      tags: ['Events'],
      summary: 'List the event type to human-readable description',
      description: 'List the event type to human-readable description',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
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
        'band?': type("'2.4' | '5'"),
        'ssid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'vlan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'apTag?': type('string'),
        'serial?': type('string'),
        'clientId?': type('string'),
      }),
    )
    .output(type(type({})).array()),
  getNetworksNetworkIdFirewalledServices: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/firewalledServices',
      tags: ['Firewalled services'],
      summary: 'List the appliance services and their accessibility rules',
      description: 'List the appliance services and their accessibility rules',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type(type({})).array()),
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
    .input(type({ networkId: type('string'), service: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        service: type('string'),
        access: type("'blocked' | 'restricted' | 'unrestricted'").describe(
          'A string indicating the rule for which IPs are allowed to use the specified service. Acceptable values are "blocked" (no remote IPs can access the service), "restricted" (only whitelisted IPs can access the service), and "unrestriced" (any remote IP can access the service). This field is required',
        ),
        'allowedIps?': type('string[]').describe(
          'An array of whitelisted IPs that can access the service. This field is required if "access" is set to "restricted". Otherwise this field is ignored',
        ),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdFloorPlans: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/floorPlans',
      tags: ['Floor plans'],
      summary: 'List the floor plans that belong to your network',
      description: 'List the floor plans that belong to your network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        'bottomLeftCorner?': type({
          'lat?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latitude'),
          'lng?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Longitude'),
        }).describe('The longitude and latitude of the bottom left corner of your floor plan.'),
        'bottomRightCorner?': type({
          'lat?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latitude'),
          'lng?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Longitude'),
        }).describe('The longitude and latitude of the bottom right corner of your floor plan.'),
        'center?': type({
          'lat?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latitude'),
          'lng?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Longitude'),
        }).describe(
          "The longitude and latitude of the center of your floor plan. The 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
        ),
        imageContents: type('string').describe(
          'The file contents (a base 64 encoded string) of your image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in.',
        ),
        name: type('string').describe('The name of your floor plan.'),
        'topLeftCorner?': type({
          'lat?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latitude'),
          'lng?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Longitude'),
        }).describe('The longitude and latitude of the top left corner of your floor plan.'),
        'topRightCorner?': type({
          'lat?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latitude'),
          'lng?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Longitude'),
        }).describe('The longitude and latitude of the top right corner of your floor plan.'),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdFloorPlansFloorPlanId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/floorPlans/{floorPlanId}',
      tags: ['Floor plans'],
      summary: 'Find a floor plan by ID',
      description: 'Find a floor plan by ID',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), floorPlanId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        floorPlanId: type('string'),
        'bottomLeftCorner?': type({
          'lat?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latitude'),
          'lng?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Longitude'),
        }).describe('The longitude and latitude of the bottom left corner of your floor plan.'),
        'bottomRightCorner?': type({
          'lat?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latitude'),
          'lng?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Longitude'),
        }).describe('The longitude and latitude of the bottom right corner of your floor plan.'),
        'center?': type({
          'lat?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latitude'),
          'lng?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Longitude'),
        }).describe(
          "The longitude and latitude of the center of your floor plan. If you want to change the geolocation data of your floor plan, either the 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
        ),
        'imageContents?': type('string').describe(
          "The file contents (a base 64 encoded string) of your new image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in. If you upload a new image, and you do NOT specify any new geolocation fields ('center, 'topLeftCorner', etc), the floor plan will be recentered with no rotation in order to maintain the aspect ratio of your new image.",
        ),
        'name?': type('string').describe('The name of your floor plan.'),
        'topLeftCorner?': type({
          'lat?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latitude'),
          'lng?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Longitude'),
        }).describe('The longitude and latitude of the top left corner of your floor plan.'),
        'topRightCorner?': type({
          'lat?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Latitude'),
          'lng?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Longitude'),
        }).describe('The longitude and latitude of the top right corner of your floor plan.'),
      }),
    )
    .output(type({})),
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
    .input(type({ networkId: type('string'), floorPlanId: type('string') })),
  getNetworksNetworkIdL3FirewallRules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/l3FirewallRules',
      tags: ['MX L3 outbound firewall'],
      summary: 'Return the L3 firewall rules for an MX network',
      description: 'Return the L3 firewall rules for an MX network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        'rules?': type(
          type({
            'comment?': type('string').describe('Description of the rule (optional)'),
            destCidr: type('string').describe(
              "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
            ),
            'destPort?': type('string').describe(
              "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
            ),
            policy: type("'allow' | 'deny'").describe(
              "'allow' or 'deny' traffic specified by this rule",
            ),
            protocol: type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
              "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
            ),
            srcCidr: type('string').describe(
              "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
            ),
            'srcPort?': type('string').describe(
              "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
            ),
            'syslogEnabled?': type('boolean').describe(
              'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
            ),
          }),
        )
          .array()
          .describe('An ordered array of the firewall rules (not including the default rule)'),
        'syslogDefaultRule?': type('boolean').describe(
          "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
        ),
      }),
    )
    .output(type(type({})).array()),
  getNetworksNetworkIdL7FirewallRules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/l7FirewallRules',
      tags: ['MX L7 firewall'],
      summary: 'List the MX L7 firewall rules for an MX network',
      description: 'List the MX L7 firewall rules for an MX network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        'rules?': type(
          type({
            'policy?': type("'deny'").describe("'Deny' traffic specified by this rule"),
            'type?': type(
              "'application' | 'applicationCategory' | 'host' | 'ipRange' | 'port'",
            ).describe(
              "Type of the L7 rule. One of: 'application', 'applicationCategory', 'host', 'port', 'ipRange'",
            ),
            'value?': type('string').describe(
              "The 'value' of what you want to block. Format of 'value' varies depending on type of the rule. The application categories and application ids can be retrieved from the the 'MX L7 application categories' endpoint. The countries follow the two-letter ISO 3166-1 alpha-2 format.",
            ),
          }),
        )
          .array()
          .describe('An ordered array of the MX L7 firewall rules'),
      }),
    )
    .output(type({})),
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
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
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
        'band?': type("'2.4' | '5'"),
        'ssid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'vlan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'apTag?': type('string'),
        'fields?': type('string'),
      }),
    )
    .output(type({})),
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
    .input(type({ networkId: type('string') }))
    .output(type(type({})).array()),
  getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/merakiAuthUsers/{merakiAuthUserId}',
      tags: ['Meraki auth users'],
      summary: 'Return the Meraki Auth splash or RADIUS user',
      description: 'Return the Meraki Auth splash or RADIUS user',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), merakiAuthUserId: type('string') }))
    .output(type({})),
  getNetworksNetworkIdOneToManyNatRules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/oneToManyNatRules',
      tags: ['MX 1:Many NAT rules'],
      summary: 'Return the 1:Many NAT mapping rules for an MX network',
      description: 'Return the 1:Many NAT mapping rules for an MX network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        rules: type(
          type({
            portRules: type(
              type({
                'allowedIps?': type('string[]').describe(
                  "Remote IP addresses or ranges that are permitted to access the internal resource via this port forwarding rule, or 'any'",
                ),
                'localIp?': type('string').describe(
                  'Local IP address to which traffic will be forwarded',
                ),
                'localPort?': type('string').describe(
                  'Destination port of the forwarded traffic that will be sent from the MX to the specified host on the LAN. If you simply wish to forward the traffic without translating the port, this should be the same as the Public port',
                ),
                'name?': type('string').describe('A description of the rule'),
                'protocol?': type("'tcp' | 'udp'").describe("'tcp' or 'udp'"),
                'publicPort?': type('string').describe(
                  'Destination port of the traffic that is arriving on the WAN',
                ),
              }),
            )
              .array()
              .describe('An array of associated forwarding rules'),
            publicIp: type('string').describe(
              'The IP address that will be used to access the internal resource from the WAN',
            ),
            uplink: type("'internet1' | 'internet2'").describe(
              "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2')",
            ),
          }),
        )
          .array()
          .describe('An array of 1:Many nat rules'),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdOneToOneNatRules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/oneToOneNatRules',
      tags: ['MX 1:1 NAT rules'],
      summary: 'Return the 1:1 NAT mapping rules for an MX network',
      description: 'Return the 1:1 NAT mapping rules for an MX network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        rules: type(
          type({
            'allowedInbound?': type(
              type({
                'allowedIps?': type('string[]').describe(
                  "An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges, or 'any'",
                ),
                'destinationPorts?': type('string[]').describe(
                  'An array of ports or port ranges that will be forwarded to the host on the LAN',
                ),
                'protocol?': type("'any' | 'icmp-ping' | 'tcp' | 'udp'").describe(
                  "Either of the following: 'tcp', 'udp', 'icmp-ping' or 'any'",
                ),
              }),
            )
              .array()
              .describe(
                'The ports this mapping will provide access on, and the remote IPs that will be allowed access to the resource',
              ),
            lanIp: type('string').describe(
              'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
            ),
            'name?': type('string').describe('A descriptive name for the rule'),
            'publicIp?': type('string').describe(
              'The IP address that will be used to access the internal resource from the WAN',
            ),
            'uplink?': type("'internet1' | 'internet2'").describe(
              "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2')",
            ),
          }),
        )
          .array()
          .describe('An array of 1:1 nat rules'),
      }),
    )
    .output(type({})),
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
      type({
        networkId: type('string'),
        'username?': type('string'),
        'email?': type('string'),
        'mac?': type('string'),
        'serial?': type('string'),
        'imei?': type('string'),
        'bluetoothMac?': type('string'),
      }),
    )
    .output(type({})),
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
    .input(type({ networkId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        'datasets?': type('string[]').describe(
          'The datasets related to the provided key that should be deleted. Only applies to "delete" requests. The value "all" will be expanded to all datasets applicable to this type. The datasets by applicable to each type are: mac (usage, events, traffic), email (users, loginAttempts), username (users, loginAttempts), bluetoothMac (client, connectivity), smDeviceId (device), smUserId (user)',
        ),
        'email?': type('string').describe(
          'The email of a network user account. Only applies to "delete" requests.',
        ),
        'mac?': type('string').describe(
          'The MAC of a network client device. Applies to both "restrict processing" and "delete" requests.',
        ),
        'smDeviceId?': type('string').describe(
          'The sm_device_id of a Systems Manager device. The only way to "restrict processing" or "delete" a Systems Manager device. Must include "device" in the dataset for a "delete" request to destroy the device.',
        ),
        'smUserId?': type('string').describe(
          'The sm_user_id of a Systems Manager user. The only way to "restrict processing" or "delete" a Systems Manager user. Must include "user" in the dataset for a "delete" request to destroy the user.',
        ),
        'type?': type("'delete' | 'restrict processing'").describe(
          'One of "delete" or "restrict processing"',
        ),
        'username?': type('string').describe(
          'The username of a network log in. Only applies to "delete" requests.',
        ),
      }),
    )
    .output(type({})),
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
    .input(type({ networkId: type('string'), requestId: type('string') }))
    .output(type({})),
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
    .input(type({ networkId: type('string'), requestId: type('string') })),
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
      type({
        networkId: type('string'),
        'username?': type('string'),
        'email?': type('string'),
        'mac?': type('string'),
        'serial?': type('string'),
        'imei?': type('string'),
        'bluetoothMac?': type('string'),
      }),
    )
    .output(type({})),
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
      type({
        networkId: type('string'),
        'username?': type('string'),
        'email?': type('string'),
        'mac?': type('string'),
        'serial?': type('string'),
        'imei?': type('string'),
        'bluetoothMac?': type('string'),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdPortForwardingRules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/portForwardingRules',
      tags: ['MX port forwarding rules'],
      summary: 'Return the port forwarding rules for an MX network',
      description: 'Return the port forwarding rules for an MX network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        rules: type(
          type({
            allowedIps: type('string[]').describe(
              'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges (or any)',
            ),
            lanIp: type('string').describe(
              'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
            ),
            localPort: type('string').describe(
              'A port or port ranges that will receive the forwarded traffic from the WAN',
            ),
            'name?': type('string').describe('A descriptive name for the rule'),
            protocol: type("'tcp' | 'udp'").describe('TCP or UDP'),
            publicPort: type('string').describe(
              'A port or port ranges that will be forwarded to the host on the LAN',
            ),
            'uplink?': type("'both' | 'internet1' | 'internet2'").describe(
              "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2' or 'both')",
            ),
          }),
        )
          .array()
          .describe('An array of port forwarding params'),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdSecurityIntrusionSettings: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/security/intrusionSettings',
      tags: ['Intrusion settings'],
      summary: 'Returns all supported intrusion settings for an MX network',
      description: 'Returns all supported intrusion settings for an MX network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        'idsRulesets?': type("'balanced' | 'connectivity' | 'security'").describe(
          "Set the detection ruleset 'connectivity'/'balanced'/'security' (optional - omitting will leave current config unchanged). Default value is 'balanced' if none currently saved",
        ),
        'mode?': type("'detection' | 'disabled' | 'prevention'").describe(
          "Set mode to 'disabled'/'detection'/'prevention' (optional - omitting will leave current config unchanged)",
        ),
        'protectedNetworks?': type({
          'excludedCidr?': type('string[]').describe(
            "list of IP addresses or subnets being excluded from protection (required if 'useDefault' is false)",
          ),
          'includedCidr?': type('string[]').describe(
            "list of IP addresses or subnets being protected (required if 'useDefault' is false)",
          ),
          'useDefault?': type('boolean').describe(
            'true/false whether to use special IPv4 addresses: https://tools.ietf.org/html/rfc5735 (required). Default value is true if none currently saved',
          ),
        }).describe(
          "Set the included/excluded networks from the intrusion engine (optional - omitting will leave current config unchanged). This is available only in 'passthrough' mode",
        ),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdSecurityMalwareSettings: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/security/malwareSettings',
      tags: ['Malware settings'],
      summary: 'Returns all supported malware settings for an MX network',
      description: 'Returns all supported malware settings for an MX network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        'allowedFiles?': type(
          type({
            comment: type('string').describe('Comment about the allowed entity'),
            sha256: type('string').describe('The file sha256 hash to allow'),
          }),
        )
          .array()
          .describe(
            'The sha256 digests of files that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
          ),
        'allowedUrls?': type(
          type({
            comment: type('string').describe('Comment about the allowed entity'),
            url: type('string').describe('The url to allow'),
          }),
        )
          .array()
          .describe(
            'The urls that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
          ),
        mode: type("'disabled' | 'enabled'").describe(
          "Set mode to 'enabled' to enable malware prevention, otherwise 'disabled'",
        ),
      }),
    )
    .output(type({})),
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
      type({
        networkId: type('string'),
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
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': type('string'),
        'endingBefore?': type('string'),
      }),
    )
    .output(type(type({})).array()),
  getNetworksNetworkIdSiteToSiteVpn: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/siteToSiteVpn',
      tags: ['Networks'],
      summary: 'Return the site-to-site VPN settings of a network',
      description: 'Return the site-to-site VPN settings of a network. Only valid for MX networks.',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        'hubs?': type(
          type({
            hubId: type('string').describe('The network ID of the hub.'),
            'useDefaultRoute?': type('boolean').describe(
              "Only valid in 'spoke' mode. Indicates whether default route traffic should be sent to this hub.",
            ),
          }),
        )
          .array()
          .describe(
            'The list of VPN hubs, in order of preference. In spoke mode, at least 1 hub is required.',
          ),
        mode: type("'hub' | 'none' | 'spoke'").describe(
          "The site-to-site VPN mode. Can be one of 'none', 'spoke' or 'hub'",
        ),
        'subnets?': type(
          type({
            localSubnet: type('string').describe('The CIDR notation subnet used within the VPN'),
            'useVpn?': type('boolean').describe('Indicates the presence of the subnet in the VPN'),
          }),
        )
          .array()
          .describe('The list of subnets and their VPN presence.'),
      }),
    )
    .output(type({})),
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
      type({
        networkId: type('string'),
        ids: type('string[]').describe('The ids of the devices to attempt activation lock bypass.'),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/bypassActivationLockAttempts/{attemptId}',
      tags: ['SM'],
      summary: 'Bypass activation lock attempt status',
      description: 'Bypass activation lock attempt status',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), attemptId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        deviceFields: type({
          'name?': type('string').describe('New name for the device'),
          'notes?': type('string').describe('New notes for the device'),
        }).describe('The new fields of the device. Each field of this object is optional.'),
        'id?': type('string').describe('The id of the device to be modified.'),
        'serial?': type('string').describe('The serial of the device to be modified.'),
        'wifiMac?': type('string').describe('The wifiMac of the device to be modified.'),
      }),
    )
    .output(type({})),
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
      type({
        networkId: type('string'),
        'id?': type('string').describe('The id of the device to be wiped.'),
        'pin?': type('number.integer').describe(
          'The pin number (a six digit value) for wiping a macOS device. Required only for macOS devices.',
        ),
        'serial?': type('string').describe('The serial of the device to be wiped.'),
        'wifiMac?': type('string').describe('The wifiMac of the device to be wiped.'),
      }),
    )
    .output(type({})),
  postNetworksNetworkIdSmDeviceDeviceIdRefreshDetails: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/sm/device/{deviceId}/refreshDetails',
      tags: ['SM'],
      summary: 'Refresh the details of a device',
      description: 'Refresh the details of a device',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), deviceId: type('string') })),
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
      type({
        networkId: type('string'),
        'fields?': type('string'),
        'wifiMacs?': type('string'),
        'serials?': type('string'),
        'ids?': type('string'),
        'scope?': type('string'),
        'batchSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'batchToken?': type('string'),
      }),
    )
    .output(type({})),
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
      type({
        networkId: type('string'),
        'ids?': type('string').describe('The ids of the devices to be checked-in.'),
        'scope?': type('string').describe(
          'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be checked-in.',
        ),
        'serials?': type('string').describe('The serials of the devices to be checked-in.'),
        'wifiMacs?': type('string').describe('The wifiMacs of the devices to be checked-in.'),
      }),
    )
    .output(type({})),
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
      type({
        networkId: type('string'),
        'ids?': type('string').describe('The ids of the devices to be modified.'),
        'scope?': type('string').describe(
          'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be modified.',
        ),
        'serials?': type('string').describe('The serials of the devices to be modified.'),
        tags: type('string').describe('The tags to be added, deleted, or updated.'),
        updateAction: type('string').describe(
          'One of add, delete, or update. Only devices that have been modified will be returned.',
        ),
        'wifiMacs?': type('string').describe('The wifiMacs of the devices to be modified.'),
      }),
    )
    .output(type({})),
  postNetworksNetworkIdSmDevicesDeviceIdUnenroll: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/sm/devices/{deviceId}/unenroll',
      tags: ['SM'],
      summary: 'Unenroll a device',
      description: 'Unenroll a device',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), deviceId: type('string') }))
    .output(type({})),
  getNetworksNetworkIdSmProfiles: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/profiles',
      tags: ['SM'],
      summary: 'List all the profiles in the network',
      description: 'List all the profiles in the network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
  getNetworksNetworkIdSmTargetGroups: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/targetGroups',
      tags: ['Named tag scope'],
      summary: 'List the target groups in this network',
      description: 'List the target groups in this network',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        networkId: type('string'),
        'withDetails?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        'name?': type('string').describe('The name of this target group'),
        'scope?': type('string').describe(
          'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
        ),
      }),
    )
    .output(type({})),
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
      type({
        networkId: type('string'),
        targetGroupId: type('string'),
        'withDetails?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({})),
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
      type({
        networkId: type('string'),
        targetGroupId: type('string'),
        'name?': type('string').describe('The name of this target group'),
        'scope?': type('string').describe(
          'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
        ),
      }),
    )
    .output(type({})),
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
    .input(type({ networkId: type('string'), targetGroupId: type('string') })),
  getNetworksNetworkIdSmUserUserIdDeviceProfiles: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/user/{userId}/deviceProfiles',
      tags: ['SM'],
      summary: 'Get the profiles associated with a user',
      description: 'Get the profiles associated with a user',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), userId: type('string') }))
    .output(type(type({})).array()),
  getNetworksNetworkIdSmUserUserIdSoftwares: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/user/{userId}/softwares',
      tags: ['SM'],
      summary: 'Get a list of softwares associated with a user',
      description: 'Get a list of softwares associated with a user',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), userId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        'ids?': type('string'),
        'usernames?': type('string'),
        'emails?': type('string'),
        'scope?': type('string'),
      }),
    )
    .output(type(type({})).array()),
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
    .input(type({ networkId: type('string'), deviceId: type('string') }))
    .output(type(type({})).array()),
  getNetworksNetworkIdSmDeviceIdCerts: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/{deviceId}/certs',
      tags: ['SM'],
      summary: 'List the certs on a device',
      description: 'List the certs on a device',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), deviceId: type('string') }))
    .output(type(type({})).array()),
  getNetworksNetworkIdSmDeviceIdDeviceProfiles: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/{deviceId}/deviceProfiles',
      tags: ['SM'],
      summary: 'Get the profiles associated with a device',
      description: 'Get the profiles associated with a device',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), deviceId: type('string') }))
    .output(type(type({})).array()),
  getNetworksNetworkIdSmDeviceIdNetworkAdapters: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/{deviceId}/networkAdapters',
      tags: ['SM'],
      summary: 'List the network adapters of a device',
      description: 'List the network adapters of a device',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), deviceId: type('string') }))
    .output(type(type({})).array()),
  getNetworksNetworkIdSmDeviceIdRestrictions: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/{deviceId}/restrictions',
      tags: ['SM'],
      summary: 'List the restrictions on a device',
      description: 'List the restrictions on a device',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), deviceId: type('string') }))
    .output(type(type({})).array()),
  getNetworksNetworkIdSmDeviceIdSecurityCenters: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/{deviceId}/securityCenters',
      tags: ['SM'],
      summary: 'List the security centers on a device',
      description: 'List the security centers on a device',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), deviceId: type('string') }))
    .output(type(type({})).array()),
  getNetworksNetworkIdSmDeviceIdSoftwares: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/{deviceId}/softwares',
      tags: ['SM'],
      summary: 'Get a list of softwares associated with a device',
      description: 'Get a list of softwares associated with a device',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), deviceId: type('string') }))
    .output(type(type({})).array()),
  getNetworksNetworkIdSmDeviceIdWlanLists: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/sm/{deviceId}/wlanLists',
      tags: ['SM'],
      summary: 'List the saved SSID names on a device',
      description: 'List the saved SSID names on a device',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), deviceId: type('string') }))
    .output(type(type({})).array()),
  getNetworksNetworkIdSnmpSettings: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/snmpSettings',
      tags: ['SNMP settings'],
      summary: 'Return the SNMP settings for a network',
      description: 'Return the SNMP settings for a network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        'ssidNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)),
        'loginIdentifier?': type('string'),
        'timespan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(type({})).array()),
  postNetworksNetworkIdSplit: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/split',
      tags: ['Networks'],
      summary: 'Split a combined network into individual networks for each type of device',
      description: 'Split a combined network into individual networks for each type of device',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
    .input(type({ networkId: type('string') }))
    .output(type(type({})).array()),
  getNetworksNetworkIdSsidsNumber: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/ssids/{number}',
      tags: ['SSIDs'],
      summary: 'Return a single SSID',
      description: 'Return a single SSID',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), number: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        number: type('string'),
        'apTagsAndVlanIds?': type(
          type({
            'tags?': type('string').describe('Comma-separated list of AP tags'),
            'vlanId?': type('number.integer').describe(
              'Numerical identifier that is assigned to the VLAN',
            ),
          }),
        )
          .array()
          .describe(
            "The list of tags and VLAN IDs used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
          ),
        'authMode?': type(
          "'8021x-google' | '8021x-localradius' | '8021x-meraki' | '8021x-nac' | '8021x-radius' | 'ipsk-with-radius' | 'ipsk-without-radius' | 'open' | 'open-enhanced' | 'open-with-nac' | 'open-with-radius' | 'psk'",
        ).describe(
          "The association control method for the SSID ('open', 'open-enhanced', 'psk', 'open-with-radius', 'open-with-nac', '8021x-meraki', '8021x-nac', '8021x-radius', '8021x-google', '8021x-localradius', 'ipsk-with-radius' or 'ipsk-without-radius')",
        ),
        'availabilityTags?': type('string[]').describe(
          'Accepts a list of tags for this SSID. If availableOnAllAps is false, then the SSID will only be broadcast by APs with tags matching any of the tags in this list.',
        ),
        'availableOnAllAps?': type('boolean').describe(
          'Boolean indicating whether all APs should broadcast the SSID or if it should be restricted to APs matching any availability tags. Can only be false if the SSID has availability tags.',
        ),
        'bandSelection?': type('string').describe(
          "The client-serving radio frequencies of this SSID in the default indoor RF profile. ('Dual band operation', '5 GHz band only' or 'Dual band operation with Band Steering')",
        ),
        'concentratorNetworkId?': type('string').describe(
          "The concentrator to use when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'.",
        ),
        'defaultVlanId?': type('number.integer').describe(
          "The default VLAN ID used for 'all other APs'. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
        ),
        'disassociateClientsOnVpnFailover?': type('boolean').describe(
          "Disassociate clients when 'VPN' concentrator failover occurs in order to trigger clients to re-associate and generate new DHCP requests. This param is only valid if ipAssignmentMode is 'VPN'.",
        ),
        'enabled?': type('boolean').describe('Whether or not the SSID is enabled'),
        'encryptionMode?': type("'wep' | 'wpa'").describe(
          "The psk encryption mode for the SSID ('wep' or 'wpa'). This param is only valid if the authMode is 'psk'",
        ),
        'enterpriseAdminAccess?': type("'access disabled' | 'access enabled'").describe(
          "Whether or not an SSID is accessible by 'enterprise' administrators ('access disabled' or 'access enabled')",
        ),
        'ipAssignmentMode?': type('string').describe(
          "The client IP assignment mode ('NAT mode', 'Bridge mode', 'Layer 3 roaming', 'Ethernet over GRE', 'Layer 3 roaming with a concentrator' or 'VPN')",
        ),
        'lanIsolationEnabled?': type('boolean').describe(
          "Boolean indicating whether Layer 2 LAN isolation should be enabled or disabled. Only configurable when ipAssignmentMode is 'Bridge mode'.",
        ),
        'minBitrate?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            "The minimum bitrate in Mbps of this SSID in the default indoor RF profile. ('1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54')",
          ),
        'name?': type('string').describe('The name of the SSID'),
        'perClientBandwidthLimitDown?': type('number.integer').describe(
          'The download bandwidth limit in Kbps. (0 represents no limit.)',
        ),
        'perClientBandwidthLimitUp?': type('number.integer').describe(
          'The upload bandwidth limit in Kbps. (0 represents no limit.)',
        ),
        'psk?': type('string').describe(
          "The passkey for the SSID. This param is only valid if the authMode is 'psk'",
        ),
        'radiusAccountingEnabled?': type('boolean').describe(
          "Whether or not RADIUS accounting is enabled. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
        ),
        'radiusAccountingServers?': type(
          type({
            host: type('string').describe(
              'IP address to which the APs will send RADIUS accounting messages',
            ),
            'port?': type('number.integer').describe(
              'Port on the RADIUS server that is listening for accounting messages',
            ),
            'secret?': type('string').describe(
              'Shared key used to authenticate messages between the APs and RADIUS server',
            ),
          }),
        )
          .array()
          .describe(
            "The RADIUS accounting 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius' and radiusAccountingEnabled is 'true'",
          ),
        'radiusAttributeForGroupPolicies?': type('string').describe(
          "Specify the RADIUS attribute used to look up group policies ('Filter-Id', 'Reply-Message', 'Airespace-ACL-Name' or 'Aruba-User-Role'). Access points must receive this attribute in the RADIUS Access-Accept message",
        ),
        'radiusCoaEnabled?': type('boolean').describe(
          'If true, Meraki devices will act as a RADIUS Dynamic Authorization Server and will respond to RADIUS Change-of-Authorization and Disconnect messages sent by the RADIUS server.',
        ),
        'radiusFailoverPolicy?': type("'Allow access' | 'Deny access'").describe(
          "This policy determines how authentication requests should be handled in the event that all of the configured RADIUS servers are unreachable ('Deny access' or 'Allow access')",
        ),
        'radiusLoadBalancingPolicy?': type("'Round robin' | 'Strict priority order'").describe(
          "This policy determines which RADIUS server will be contacted first in an authentication attempt and the ordering of any necessary retry attempts ('Strict priority order' or 'Round robin')",
        ),
        'radiusOverride?': type('boolean').describe(
          "If true, the RADIUS response can override VLAN tag. This is not valid when ipAssignmentMode is 'NAT mode'.",
        ),
        'radiusServers?': type(
          type({
            host: type('string').describe('IP address of your RADIUS server'),
            'port?': type('number.integer').describe(
              'UDP port the RADIUS server listens on for Access-requests',
            ),
            'secret?': type('string').describe('RADIUS client shared secret'),
          }),
        )
          .array()
          .describe(
            "The RADIUS 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
          ),
        'secondaryConcentratorNetworkId?': type('string').describe(
          "The secondary concentrator to use when the ipAssignmentMode is 'VPN'. If configured, the APs will switch to using this concentrator if the primary concentrator is unreachable. This param is optional. ('disabled' represents no secondary concentrator.)",
        ),
        'splashPage?': type(
          "'Billing' | 'Cisco ISE' | 'Click-through splash page' | 'Facebook Wi-Fi' | 'Google Apps domain' | 'Google OAuth' | 'None' | 'Password-protected with Active Directory' | 'Password-protected with LDAP' | 'Password-protected with Meraki RADIUS' | 'Password-protected with custom RADIUS' | 'SMS authentication' | 'Sponsored guest' | 'Systems Manager Sentry'",
        ).describe(
          "The type of splash page for the SSID ('None', 'Click-through splash page', 'Billing', 'Password-protected with Meraki RADIUS', 'Password-protected with custom RADIUS', 'Password-protected with Active Directory', 'Password-protected with LDAP', 'SMS authentication', 'Systems Manager Sentry', 'Facebook Wi-Fi', 'Google OAuth', 'Sponsored guest', 'Cisco ISE' or 'Google Apps domain'). This attribute is not supported for template children.",
        ),
        'useVlanTagging?': type('boolean').describe(
          "Whether or not traffic should be directed to use specific VLANs. This param is only valid if the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
        ),
        'visible?': type('boolean').describe(
          'Boolean indicating whether APs should advertise or hide this SSID. APs will only broadcast this SSID if set to true',
        ),
        'vlanId?': type('number.integer').describe(
          "The VLAN ID used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'",
        ),
        'walledGardenEnabled?': type('boolean').describe(
          'Allow access to a configurable list of IP ranges, which users may access prior to sign-on.',
        ),
        'walledGardenRanges?': type('string').describe(
          "Specify your walled garden by entering space-separated addresses, ranges using CIDR notation, domain names, and domain wildcards (e.g. 192.168.1.1/24 192.168.37.10/32 www.yahoo.com *.google.com). Meraki's splash page is automatically included in your walled garden.",
        ),
        'wpaEncryptionMode?': type(
          "'WPA1 and WPA2' | 'WPA1 only' | 'WPA2 only' | 'WPA3 Transition Mode' | 'WPA3 only'",
        ).describe(
          "The types of WPA encryption. ('WPA1 only', 'WPA1 and WPA2', 'WPA2 only', 'WPA3 Transition Mode' or 'WPA3 only')",
        ),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdSsidsNumberL3FirewallRules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/ssids/{number}/l3FirewallRules',
      tags: ['MR L3 firewall'],
      summary: 'Return the L3 firewall rules for an SSID on an MR network',
      description: 'Return the L3 firewall rules for an SSID on an MR network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), number: type('string') }))
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        number: type('string'),
        'allowLanAccess?': type('boolean').describe(
          'Allow wireless client access to local LAN (boolean value - true allows access and false denies access) (optional)',
        ),
        'rules?': type(
          type({
            'comment?': type('string').describe('Description of the rule (optional)'),
            destCidr: type('string').describe(
              "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
            ),
            'destPort?': type('string').describe(
              "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
            ),
            policy: type("'allow' | 'deny'").describe(
              "'allow' or 'deny' traffic specified by this rule",
            ),
            protocol: type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
              "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
            ),
          }),
        )
          .array()
          .describe(
            'An ordered array of the firewall rules for this SSID (not including the local LAN access rule or the default rule)',
          ),
      }),
    )
    .output(type(type({})).array()),
  getNetworksNetworkIdSsidsNumberSplashSettings: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/ssids/{number}/splashSettings',
      tags: ['Splash settings'],
      summary: 'Display the splash page settings for the given SSID',
      description: 'Display the splash page settings for the given SSID',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), number: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        number: type('string'),
        'splashUrl?': type('string').describe(
          "[optional] The custom splash URL of the click-through splash page. Note that the URL can be configured without necessarily being used. In order to enable the custom URL, see 'useSplashUrl'",
        ),
        'useSplashUrl?': type('boolean').describe(
          "[optional] Boolean indicating whether the user will be redirected to the custom splash url. A custom splash URL must be set if this is true. Note that depending on your SSID's access control settings, it may not be possible to use the custom splash URL.",
        ),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdStaticRoutes: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/staticRoutes',
      tags: ['MX static routes'],
      summary: 'List the static routes for an MX or teleworker network',
      description: 'List the static routes for an MX or teleworker network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        gatewayIp: type('string').describe('The gateway IP (next hop) of the static route'),
        name: type('string').describe('The name of the new static route'),
        subnet: type('string').describe('The subnet of the static route'),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdStaticRoutesStaticRouteId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/staticRoutes/{staticRouteId}',
      tags: ['MX static routes'],
      summary: 'Return a static route for an MX or teleworker network',
      description: 'Return a static route for an MX or teleworker network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), staticRouteId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        staticRouteId: type('string'),
        'enabled?': type('boolean').describe('The enabled state of the static route'),
        'fixedIpAssignments?': type({}).describe(
          'The DHCP fixed IP assignments on the static route. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
        ),
        'gatewayIp?': type('string').describe('The gateway IP (next hop) of the static route'),
        'name?': type('string').describe('The name of the static route'),
        'reservedIpRanges?': type(
          type({
            comment: type('string').describe('A text comment for the reserved range'),
            end: type('string').describe('The last IP in the reserved range'),
            start: type('string').describe('The first IP in the reserved range'),
          }),
        )
          .array()
          .describe('The DHCP reserved IP ranges on the static route'),
        'subnet?': type('string').describe('The subnet of the static route'),
      }),
    )
    .output(type({})),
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
    .input(type({ networkId: type('string'), staticRouteId: type('string') })),
  postNetworksNetworkIdSwapWarmSpare: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/swapWarmSpare',
      tags: ['MX warm spare settings'],
      summary: 'Swap MX primary and warm spare appliances',
      description: 'Swap MX primary and warm spare appliances',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
  getNetworksNetworkIdSwitchLinkAggregations: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switch/linkAggregations',
      tags: ['Link aggregations'],
      summary: 'List link aggregation groups',
      description: 'List link aggregation groups',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        'switchPorts?': type(
          type({
            portId: type('string').describe(
              'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
            ),
            serial: type('string').describe('Serial number of the switch.'),
          }),
        )
          .array()
          .describe(
            'Array of switch or stack ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          ),
        'switchProfilePorts?': type(
          type({
            portId: type('string').describe(
              'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
            ),
            profile: type('string').describe('Profile identifier.'),
          }),
        )
          .array()
          .describe(
            'Array of switch profile ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          ),
      }),
    )
    .output(type({})),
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
      type({
        networkId: type('string'),
        linkAggregationId: type('string'),
        'switchPorts?': type(
          type({
            portId: type('string').describe(
              'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
            ),
            serial: type('string').describe('Serial number of the switch.'),
          }),
        )
          .array()
          .describe(
            'Array of switch or stack ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          ),
        'switchProfilePorts?': type(
          type({
            portId: type('string').describe(
              'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
            ),
            profile: type('string').describe('Profile identifier.'),
          }),
        )
          .array()
          .describe(
            'Array of switch profile ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          ),
      }),
    )
    .output(type({})),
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
    .input(type({ networkId: type('string'), linkAggregationId: type('string') })),
  getNetworksNetworkIdSwitchPortSchedules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switch/portSchedules',
      tags: ['Switch port schedules'],
      summary: 'List switch port schedules',
      description: 'List switch port schedules',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        name: type('string').describe('The name for your port schedule. Required'),
        'portSchedule?': type({
          'friday?': type({
            'active?': type('boolean').describe(
              "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
            ),
            'from?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
            ),
            'to?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
            ),
          }).describe('The schedule object for Friday.'),
          'monday?': type({
            'active?': type('boolean').describe(
              "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
            ),
            'from?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
            ),
            'to?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
            ),
          }).describe('The schedule object for Monday.'),
          'saturday?': type({
            'active?': type('boolean').describe(
              "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
            ),
            'from?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
            ),
            'to?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
            ),
          }).describe('The schedule object for Saturday.'),
          'sunday?': type({
            'active?': type('boolean').describe(
              "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
            ),
            'from?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
            ),
            'to?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
            ),
          }).describe('The schedule object for Sunday.'),
          'thursday?': type({
            'active?': type('boolean').describe(
              "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
            ),
            'from?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
            ),
            'to?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
            ),
          }).describe('The schedule object for Thursday.'),
          'tuesday?': type({
            'active?': type('boolean').describe(
              "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
            ),
            'from?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
            ),
            'to?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
            ),
          }).describe('The schedule object for Tuesday.'),
          'wednesday?': type({
            'active?': type('boolean').describe(
              "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
            ),
            'from?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
            ),
            'to?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
            ),
          }).describe('The schedule object for Wednesday.'),
        }).describe(
          "    The schedule for switch port scheduling. Schedules are applied to days of the week.\n    When it's empty, default schedule with all days of a week are configured.\n    Any unspecified day in the schedule is added as a default schedule configuration of the day.\n",
        ),
      }),
    )
    .output(type({})),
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
      type({
        networkId: type('string'),
        portScheduleId: type('string'),
        'name?': type('string').describe('The name for your port schedule.'),
        'portSchedule?': type({
          'friday?': type({
            'active?': type('boolean').describe(
              "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
            ),
            'from?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
            ),
            'to?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
            ),
          }).describe('The schedule object for Friday.'),
          'monday?': type({
            'active?': type('boolean').describe(
              "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
            ),
            'from?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
            ),
            'to?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
            ),
          }).describe('The schedule object for Monday.'),
          'saturday?': type({
            'active?': type('boolean').describe(
              "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
            ),
            'from?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
            ),
            'to?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
            ),
          }).describe('The schedule object for Saturday.'),
          'sunday?': type({
            'active?': type('boolean').describe(
              "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
            ),
            'from?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
            ),
            'to?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
            ),
          }).describe('The schedule object for Sunday.'),
          'thursday?': type({
            'active?': type('boolean').describe(
              "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
            ),
            'from?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
            ),
            'to?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
            ),
          }).describe('The schedule object for Thursday.'),
          'tuesday?': type({
            'active?': type('boolean').describe(
              "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
            ),
            'from?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
            ),
            'to?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
            ),
          }).describe('The schedule object for Tuesday.'),
          'wednesday?': type({
            'active?': type('boolean').describe(
              "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
            ),
            'from?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
            ),
            'to?': type('string').describe(
              "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
            ),
          }).describe('The schedule object for Wednesday.'),
        }).describe(
          "    The schedule for switch port scheduling. Schedules are applied to days of the week.\n    When it's empty, default schedule with all days of a week are configured.\n    Any unspecified day in the schedule is added as a default schedule configuration of the day.\n",
        ),
      }),
    )
    .output(type({})),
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
    .input(type({ networkId: type('string'), portScheduleId: type('string') })),
  getNetworksNetworkIdSwitchSettings: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switch/settings',
      tags: ['Switch settings'],
      summary: 'Returns the switch network settings',
      description: 'Returns the switch network settings',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        'powerExceptions?': type(
          type({
            powerType: type("'combined' | 'redundant' | 'useNetworkSetting'").describe(
              'Per switch exception (combined, redundant, useNetworkSetting)',
            ),
            serial: type('string').describe('Serial number of the switch'),
          }),
        )
          .array()
          .describe('Exceptions on a per switch basis to "useCombinedPower"'),
        'useCombinedPower?': type('boolean').describe(
          'The use Combined Power as the default behavior of secondary power supplies on supported devices.',
        ),
        'vlan?': type('number.integer').describe('Management VLAN'),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdSwitchSettingsMtu: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switch/settings/mtu',
      tags: ['Switch settings'],
      summary: 'Return the MTU configuration',
      description: 'Return the MTU configuration',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        'defaultMtuSize?': type('number.integer').describe(
          'MTU size for the entire network. Default value is 9578.',
        ),
        'overrides?': type(
          type({
            mtuSize: type('number.integer').describe(
              'MTU size for the switches or switch profiles.',
            ),
            'switchProfiles?': type('string[]').describe(
              'List of switch profile IDs. Applicable only for template network.',
            ),
            'switches?': type('string[]').describe(
              'List of switch serials. Applicable only for switch network.',
            ),
          }),
        )
          .array()
          .describe(
            'Override MTU size for individual switches or switch profiles. An empty array will clear overrides.',
          ),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdSwitchSettingsMulticast: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switch/settings/multicast',
      tags: ['Switch settings'],
      summary: 'Return multicast settings for a network',
      description: 'Return multicast settings for a network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        'defaultSettings?': type({
          'floodUnknownMulticastTrafficEnabled?': type('boolean').describe(
            'Flood unknown multicast traffic setting for entire network',
          ),
          'igmpSnoopingEnabled?': type('boolean').describe(
            'IGMP snooping setting for entire network',
          ),
        }).describe(
          'Default multicast setting for entire network. IGMP snooping and Flood unknown multicast traffic settings are enabled by default.',
        ),
        'overrides?': type(
          type({
            floodUnknownMulticastTrafficEnabled: type('boolean').describe(
              'Flood unknown multicast traffic setting for switches, switch stacks or switch profiles',
            ),
            igmpSnoopingEnabled: type('boolean').describe(
              'IGMP snooping setting for switches, switch stacks or switch profiles',
            ),
            'stacks?': type('string[]').describe(
              'List of switch stack ids for non-template network',
            ),
            'switchProfiles?': type('string[]').describe(
              'List of switch profiles ids for template network',
            ),
            'switches?': type('string[]').describe(
              'List of switch serials for non-template network',
            ),
          }),
        )
          .array()
          .describe(
            'Array of paired switches/stacks/profiles and corresponding multicast settings. An empty array will clear the multicast settings.',
          ),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdSwitchSettingsQosRules: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switch/settings/qosRules',
      tags: ['Switch settings'],
      summary: 'List quality of service rules',
      description: 'List quality of service rules',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        'dscp?': type('number.integer').describe(
          'DSCP tag. Set this to -1 to trust incoming DSCP. Default value is 0',
        ),
        'dstPort?': type('number.integer').describe(
          'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
        ),
        'dstPortRange?': type('string').describe(
          'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
        ),
        'protocol?': type("'ANY' | 'TCP' | 'UDP'").describe(
          'The protocol of the incoming packet. Can be one of "ANY", "TCP" or "UDP". Default value is "ANY"',
        ),
        'srcPort?': type('number.integer').describe(
          'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
        ),
        'srcPortRange?': type('string').describe(
          'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
        ),
        vlan: type('number.integer').describe(
          'The VLAN of the incoming packet. A null value will match any VLAN.',
        ),
      }),
    )
    .output(type({})),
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
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        ruleIds: type('string[]').describe(
          'A list of quality of service rule IDs arranged in order in which they should be processed by the switch.',
        ),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdSwitchSettingsQosRulesQosRuleId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switch/settings/qosRules/{qosRuleId}',
      tags: ['Switch settings'],
      summary: 'Return a quality of service rule',
      description: 'Return a quality of service rule',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), qosRuleId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        qosRuleId: type('string'),
        'dscp?': type('number.integer').describe(
          'DSCP tag that should be assigned to incoming packet. Set this to -1 to trust incoming DSCP. Default value is 0.',
        ),
        'dstPort?': type('number.integer').describe(
          'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
        ),
        'dstPortRange?': type('string').describe(
          'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
        ),
        'protocol?': type("'ANY' | 'TCP' | 'UDP'").describe(
          'The protocol of the incoming packet. Can be one of "ANY", "TCP" or "UDP". Default value is "ANY".',
        ),
        'srcPort?': type('number.integer').describe(
          'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
        ),
        'srcPortRange?': type('string').describe(
          'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
        ),
        'vlan?': type('number.integer').describe(
          'The VLAN of the incoming packet. A null value will match any VLAN.',
        ),
      }),
    )
    .output(type({})),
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
    .input(type({ networkId: type('string'), qosRuleId: type('string') })),
  getNetworksNetworkIdSwitchSettingsStormControl: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switch/settings/stormControl',
      tags: ['Switch settings'],
      summary: 'Return the storm control configuration for a switch network',
      description: 'Return the storm control configuration for a switch network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        'broadcastThreshold?': type('number.integer').describe(
          'Percentage (1 to 99) of total available port bandwidth for broadcast traffic type. Default value 100 percent rate is to clear the configuration.',
        ),
        'multicastThreshold?': type('number.integer').describe(
          'Percentage (1 to 99) of total available port bandwidth for multicast traffic type. Default value 100 percent rate is to clear the configuration.',
        ),
        'unknownUnicastThreshold?': type('number.integer').describe(
          'Percentage (1 to 99) of total available port bandwidth for unknown unicast (dlf-destination lookup failure) traffic type. Default value 100 percent rate is to clear the configuration.',
        ),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdSwitchStacks: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switchStacks',
      tags: ['Switch stacks'],
      summary: 'List the switch stacks in a network',
      description: 'List the switch stacks in a network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        name: type('string').describe('The name of the new stack'),
        serials: type('string[]').describe(
          'An array of switch serials to be added into the new stack',
        ),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdSwitchStacksSwitchStackId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/switchStacks/{switchStackId}',
      tags: ['Switch stacks'],
      summary: 'Show a switch stack',
      description: 'Show a switch stack',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), switchStackId: type('string') }))
    .output(type({})),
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
    .input(type({ networkId: type('string'), switchStackId: type('string') })),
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
      type({
        networkId: type('string'),
        switchStackId: type('string'),
        serial: type('string').describe('The serial of the switch to be added'),
      }),
    )
    .output(type({})),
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
      type({
        networkId: type('string'),
        switchStackId: type('string'),
        serial: type('string').describe('The serial of the switch to be removed'),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdSyslogServers: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/syslogServers',
      tags: ['Syslog servers'],
      summary: 'List the syslog servers for a network',
      description: 'List the syslog servers for a network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        servers: type(
          type({
            host: type('string').describe('The IP address of the syslog server'),
            port: type('number.integer').describe('The port of the syslog server'),
            roles: type('string[]').describe(
              "A list of roles for the syslog server. Options (case-insensitive): 'Wireless event log', 'Appliance event log', 'Switch event log', 'Air Marshal events', 'Flows', 'URLs', 'IDS alerts', 'Security events'",
            ),
          }),
        )
          .array()
          .describe('A list of the syslog servers for this network'),
      }),
    )
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        't0?': type('string'),
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'deviceType?': type("'appliance' | 'combined' | 'switch' | 'wireless'"),
      }),
    )
    .output(type(type({})).array()),
  postNetworksNetworkIdUnbind: oc
    .route({
      method: 'POST',
      path: '/networks/{networkId}/unbind',
      tags: ['Networks'],
      summary: 'Unbind a network from a template.',
      description: 'Unbind a network from a template.',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') })),
  getNetworksNetworkIdUplinkSettings: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/uplinkSettings',
      tags: ['Traffic shaping uplink settings'],
      summary: 'Returns the uplink settings for your MX network.',
      description: 'Returns the uplink settings for your MX network.',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        'bandwidthLimits?': type({
          'cellular?': type({
            'limitDown?': type('number.integer').describe(
              'The maximum download limit (integer, in Kbps). null indicates no limit',
            ),
            'limitUp?': type('number.integer').describe(
              'The maximum upload limit (integer, in Kbps). null indicates no limit',
            ),
          }).describe("The bandwidth settings for the 'cellular' uplink"),
          'wan1?': type({
            'limitDown?': type('number.integer').describe(
              'The maximum download limit (integer, in Kbps). null indicates no limit',
            ),
            'limitUp?': type('number.integer').describe(
              'The maximum upload limit (integer, in Kbps). null indicates no limit',
            ),
          }).describe("The bandwidth settings for the 'wan1' uplink"),
          'wan2?': type({
            'limitDown?': type('number.integer').describe(
              'The maximum download limit (integer, in Kbps). null indicates no limit',
            ),
            'limitUp?': type('number.integer').describe(
              'The maximum upload limit (integer, in Kbps). null indicates no limit',
            ),
          }).describe("The bandwidth settings for the 'wan2' uplink"),
        }).describe(
          'A mapping of uplinks to their bandwidth settings (be sure to check which uplinks are supported for your network)',
        ),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdVlans: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/vlans',
      tags: ['VLANs'],
      summary: 'List the VLANs for an MX network',
      description: 'List the VLANs for an MX network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        applianceIp: type('string').describe('The local IP of the appliance on the VLAN'),
        'groupPolicyId?': type('string').describe(
          'The id of the desired group policy to apply to the VLAN',
        ),
        id: type('string').describe('The VLAN ID of the new VLAN (must be between 1 and 4094)'),
        name: type('string').describe('The name of the new VLAN'),
        subnet: type('string').describe('The subnet of the VLAN'),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdVlansVlanId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/vlans/{vlanId}',
      tags: ['VLANs'],
      summary: 'Return a VLAN',
      description: 'Return a VLAN',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), vlanId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        vlanId: type('string'),
        'applianceIp?': type('string').describe('The local IP of the appliance on the VLAN'),
        'dhcpBootFilename?': type('string').describe('DHCP boot option for boot filename'),
        'dhcpBootNextServer?': type('string').describe(
          'DHCP boot option to direct boot clients to the server to load the boot file from',
        ),
        'dhcpBootOptionsEnabled?': type('boolean').describe(
          'Use DHCP boot options specified in other properties',
        ),
        'dhcpHandling?': type(
          "'Do not respond to DHCP requests' | 'Relay DHCP to another server' | 'Run a DHCP server'",
        ).describe(
          "The appliance's handling of DHCP requests on this VLAN. One of: 'Run a DHCP server', 'Relay DHCP to another server' or 'Do not respond to DHCP requests'",
        ),
        'dhcpLeaseTime?': type(
          "'1 day' | '1 hour' | '1 week' | '12 hours' | '30 minutes' | '4 hours'",
        ).describe(
          "The term of DHCP leases if the appliance is running a DHCP server on this VLAN. One of: '30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week'",
        ),
        'dhcpOptions?': type(
          type({
            code: type('string').describe(
              'The code for the DHCP option. This should be an integer between 2 and 254.',
            ),
            type: type("'hex' | 'integer' | 'ip' | 'text'").describe(
              "The type for the DHCP option. One of: 'text', 'ip', 'hex' or 'integer'",
            ),
            value: type('string').describe('The value for the DHCP option'),
          }),
        )
          .array()
          .describe(
            'The list of DHCP options that will be included in DHCP responses. Each object in the list should have "code", "type", and "value" properties.',
          ),
        'dhcpRelayServerIps?': type('string[]').describe(
          'The IPs of the DHCP servers that DHCP requests should be relayed to',
        ),
        'dnsNameservers?': type('string').describe(
          'The DNS nameservers used for DHCP responses, either "upstream_dns", "google_dns", "opendns", or a newline seperated string of IP addresses or domain names',
        ),
        'fixedIpAssignments?': type({}).describe(
          'The DHCP fixed IP assignments on the VLAN. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
        ),
        'groupPolicyId?': type('string').describe(
          'The id of the desired group policy to apply to the VLAN',
        ),
        'name?': type('string').describe('The name of the VLAN'),
        'reservedIpRanges?': type(
          type({
            comment: type('string').describe('A text comment for the reserved range'),
            end: type('string').describe('The last IP in the reserved range'),
            start: type('string').describe('The first IP in the reserved range'),
          }),
        )
          .array()
          .describe('The DHCP reserved IP ranges on the VLAN'),
        'subnet?': type('string').describe('The subnet of the VLAN'),
        'vpnNatSubnet?': type('string').describe(
          'The translated VPN subnet if VPN and VPN subnet translation are enabled on the VLAN',
        ),
      }),
    )
    .output(type({})),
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
    .input(type({ networkId: type('string'), vlanId: type('string') })),
  getNetworksNetworkIdVlansEnabledState: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/vlansEnabledState',
      tags: ['VLANs'],
      summary: 'Returns the enabled status of VLANs for the network',
      description: 'Returns the enabled status of VLANs for the network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        enabled: type('boolean').describe(
          'Boolean indicating whether to enable (true) or disable (false) VLANs for the network',
        ),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdWarmSpareSettings: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/warmSpareSettings',
      tags: ['MX warm spare settings'],
      summary: 'Return MX warm spare settings',
      description: 'Return MX warm spare settings',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        enabled: type('boolean').describe('Enable warm spare'),
        'spareSerial?': type('string').describe('Serial number of the warm spare appliance'),
        'uplinkMode?': type('string').describe('Uplink mode, either virtual or public'),
        'virtualIp1?': type('string').describe('The WAN 1 shared IP'),
        'virtualIp2?': type('string').describe('The WAN 2 shared IP'),
      }),
    )
    .output(type({})),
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
      type({
        networkId: type('string'),
        'includeTemplateProfiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(type({})).array()),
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
      type({
        networkId: type('string'),
        'apBandSettings?': type({
          'bandOperationMode?': type("'2.4ghz' | '5ghz' | 'dual'").describe(
            "Choice between 'dual', '2.4ghz' or '5ghz'. Defaults to dual.",
          ),
          'bandSteeringEnabled?': type('boolean').describe(
            'Steers client to most open band. Can be either true or false. Defaults to true.',
          ),
        }).describe("Settings that will be enabled if selectionType is set to 'ap'."),
        bandSelectionType: type("'ap' | 'ssid'").describe(
          "Band selection can be set to either 'ssid' or 'ap'. This param is required on creation.",
        ),
        'clientBalancingEnabled?': type('boolean').describe(
          'Steers client to best available access point. Can be either true or false. Defaults to true.',
        ),
        'fiveGhzSettings?': type({
          'channelWidth?': type('string').describe(
            "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'. Defaults to auto.",
          ),
          'maxPower?': type('number.integer').describe(
            'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 30.',
          ),
          'minBitrate?': type('number.integer').describe(
            "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'. Defaults to 12.",
          ),
          'minPower?': type('number.integer').describe(
            'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 8.',
          ),
          'rxsop?': type('number.integer').describe(
            'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
          ),
          'validAutoChannels?': type('number.integer[]').describe(
            "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.Defaults to [36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 144, 149, 153, 157, 161, 165].",
          ),
        }).describe('Settings related to 5Ghz band'),
        'minBitrateType?': type("'band' | 'ssid'").describe(
          "Minimum bitrate can be set to either 'band' or 'ssid'. Defaults to band.",
        ),
        name: type('string').describe(
          'The name of the new profile. Must be unique. This param is required on creation.',
        ),
        'twoFourGhzSettings?': type({
          'axEnabled?': type('boolean').describe(
            'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering. Defaults to true.',
          ),
          'maxPower?': type('number.integer').describe(
            'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 30.',
          ),
          'minBitrate?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'. Defaults to 11.",
            ),
          'minPower?': type('number.integer').describe(
            'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 5.',
          ),
          'rxsop?': type('number.integer').describe(
            'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
          ),
          'validAutoChannels?': type('number.integer[]').describe(
            "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'. Defaults to [1, 6, 11].",
          ),
        }).describe('Settings related to 2.4Ghz band'),
      }),
    )
    .output(type({})),
  getNetworksNetworkIdWirelessRfProfilesRfProfileId: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/wireless/rfProfiles/{rfProfileId}',
      tags: ['Radio settings'],
      summary: 'Return a RF profile',
      description: 'Return a RF profile',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string'), rfProfileId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        rfProfileId: type('string'),
        'apBandSettings?': type({
          'bandOperationMode?': type("'2.4ghz' | '5ghz' | 'dual'").describe(
            "Choice between 'dual', '2.4ghz' or '5ghz'.",
          ),
          'bandSteeringEnabled?': type('boolean').describe(
            'Steers client to most open band. Can be either true or false.',
          ),
        }).describe("Settings that will be enabled if selectionType is set to 'ap'."),
        'bandSelectionType?': type("'ap' | 'ssid'").describe(
          "Band selection can be set to either 'ssid' or 'ap'.",
        ),
        'clientBalancingEnabled?': type('boolean').describe(
          'Steers client to best available access point. Can be either true or false.',
        ),
        'fiveGhzSettings?': type({
          'channelWidth?': type('string').describe(
            "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'.",
          ),
          'maxPower?': type('number.integer').describe(
            'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
          ),
          'minBitrate?': type('number.integer').describe(
            "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'.",
          ),
          'minPower?': type('number.integer').describe(
            'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
          ),
          'rxsop?': type('number.integer').describe(
            'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
          ),
          'validAutoChannels?': type('number.integer[]').describe(
            "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.",
          ),
        }).describe('Settings related to 5Ghz band'),
        'minBitrateType?': type("'band' | 'ssid'").describe(
          "Minimum bitrate can be set to either 'band' or 'ssid'.",
        ),
        'name?': type('string').describe('The name of the new profile. Must be unique.'),
        'twoFourGhzSettings?': type({
          'axEnabled?': type('boolean').describe(
            'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering.',
          ),
          'maxPower?': type('number.integer').describe(
            'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
          ),
          'minBitrate?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
            ),
          'minPower?': type('number.integer').describe(
            'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
          ),
          'rxsop?': type('number.integer').describe(
            'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
          ),
          'validAutoChannels?': type('number.integer[]').describe(
            "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'.",
          ),
        }).describe('Settings related to 2.4Ghz band'),
      }),
    )
    .output(type({})),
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
    .input(type({ networkId: type('string'), rfProfileId: type('string') })),
  getNetworksNetworkIdWirelessSettings: oc
    .route({
      method: 'GET',
      path: '/networks/{networkId}/wireless/settings',
      tags: ['Wireless settings'],
      summary: 'Return the wireless settings for a network',
      description: 'Return the wireless settings for a network',
      successDescription: 'Successful operation',
    })
    .input(type({ networkId: type('string') }))
    .output(type({})),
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
      type({
        networkId: type('string'),
        'ipv6BridgeEnabled?': type('boolean').describe(
          'Toggle for enabling or disabling IPv6 bridging in a network (Note: if enabled, SSIDs must also be configured to use bridge mode)',
        ),
        'ledLightsOn?': type('boolean').describe(
          'Toggle for enabling or disabling LED lights on all APs in the network (making them run dark)',
        ),
        'locationAnalyticsEnabled?': type('boolean').describe(
          'Toggle for enabling or disabling location analytics for your network',
        ),
        'meshingEnabled?': type('boolean').describe(
          'Toggle for enabling or disabling meshing in a network',
        ),
        'upgradeStrategy?': type("'minimizeClientDowntime' | 'minimizeUpgradeTime'").describe(
          "The upgrade strategy to apply to the network. Must be one of 'minimizeUpgradeTime' or 'minimizeClientDowntime'. Requires firmware version MR 26.8 or higher'",
        ),
      }),
    )
    .output(type({})),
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
      type({
        network_id: type('string'),
        'ids?': type('string').describe('The ids of the devices to be locked.'),
        'pin?': type('number.integer').describe(
          'The pin number for locking macOS devices (a six digit number). Required only for macOS devices.',
        ),
        'scope?': type('string').describe(
          'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be wiped.',
        ),
        'serials?': type('string').describe('The serials of the devices to be locked.'),
        'wifiMacs?': type('string').describe('The wifiMacs of the devices to be locked.'),
      }),
    )
    .output(type({})),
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
      type({
        network_id: type('string'),
        id: type('string'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': type('string'),
        'endingBefore?': type('string'),
      }),
    )
    .output(type(type({})).array()),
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
      type({
        network_id: type('string'),
        id: type('string'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': type('string'),
        'endingBefore?': type('string'),
      }),
    )
    .output(type(type({})).array()),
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
      type({
        network_id: type('string'),
        id: type('string'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': type('string'),
        'endingBefore?': type('string'),
      }),
    )
    .output(type(type({})).array()),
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
      type({
        network_id: type('string'),
        id: type('string'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': type('string'),
        'endingBefore?': type('string'),
      }),
    )
    .output(type(type({})).array()),
  getOrganizations: oc
    .route({
      method: 'GET',
      path: '/organizations',
      tags: ['Organizations'],
      summary: 'List the organizations that the user has privileges on',
      description: 'List the organizations that the user has privileges on',
      successDescription: 'Successful operation',
    })
    .output(type(type({})).array()),
  getOrganizationsOrganizationId: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}',
      tags: ['Organizations'],
      summary: 'Return an organization',
      description: 'Return an organization',
      successDescription: 'Successful operation',
    })
    .input(type({ organizationId: type('string') }))
    .output(type({})),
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
      type({
        organizationId: type('string'),
        'status?': type("'completed' | 'failed' | 'pending'"),
      }),
    )
    .output(type(type({})).array()),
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
      type({
        organizationId: type('string'),
        actions: type(
          type({
            'body?': type({}).describe('The body of the action'),
            operation: type('string').describe('The operation to be used'),
            resource: type('string').describe('Unique identifier for the resource to be acted on'),
          }),
        )
          .array()
          .describe(
            "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
          ),
        'confirmed?': type('boolean').describe(
          'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
        ),
        'synchronous?': type('boolean').describe(
          'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
        ),
      }),
    )
    .output(type({})),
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
      type({
        organizationId: type('string'),
        actionBatchId: type('string'),
        'confirmed?': type('boolean').describe(
          'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
        ),
        'synchronous?': type('boolean').describe(
          'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
        ),
      }),
    )
    .output(type({})),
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
    .input(type({ organizationId: type('string'), actionBatchId: type('string') })),
  getOrganizationsOrganizationIdAdmins: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/admins',
      tags: ['Admins'],
      summary: 'List the dashboard administrators in this organization',
      description: 'List the dashboard administrators in this organization',
      successDescription: 'Successful operation',
    })
    .input(type({ organizationId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        organizationId: type('string'),
        'authenticationMethod?': type("'Cisco SecureX Sign-On' | 'Email'").describe(
          "The method of authentication the user will use to sign in to the Meraki dashboard. Can be one of 'Email' or 'Cisco SecureX Sign-On'. The default is Email authentication",
        ),
        email: type('string').describe(
          'The email of the dashboard administrator. This attribute can not be updated.',
        ),
        name: type('string').describe('The name of the dashboard administrator'),
        'networks?': type(
          type({
            access: type('string').describe(
              'The privilege of the dashboard administrator on the network',
            ),
            id: type('string').describe('The network ID'),
          }),
        )
          .array()
          .describe('The list of networks that the dashboard administrator has privileges on'),
        orgAccess: type("'enterprise' | 'full' | 'none' | 'read-only'").describe(
          "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
        ),
        'tags?': type(
          type({
            access: type('string').describe(
              'The privilege of the dashboard administrator on the tag',
            ),
            tag: type('string').describe('The name of the tag'),
          }),
        )
          .array()
          .describe('The list of tags that the dashboard administrator has privileges on'),
      }),
    )
    .output(type({})),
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
      type({
        organizationId: type('string'),
        adminId: type('string'),
        'name?': type('string').describe('The name of the dashboard administrator'),
        'networks?': type(
          type({
            access: type('string').describe(
              'The privilege of the dashboard administrator on the network',
            ),
            id: type('string').describe('The network ID'),
          }),
        )
          .array()
          .describe('The list of networks that the dashboard administrator has privileges on'),
        'orgAccess?': type("'enterprise' | 'full' | 'none' | 'read-only'").describe(
          "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
        ),
        'tags?': type(
          type({
            access: type('string').describe(
              'The privilege of the dashboard administrator on the tag',
            ),
            tag: type('string').describe('The name of the tag'),
          }),
        )
          .array()
          .describe('The list of tags that the dashboard administrator has privileges on'),
      }),
    )
    .output(type({})),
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
    .input(type({ organizationId: type('string'), adminId: type('string') })),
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
      type({
        organizationId: type('string'),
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
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': type('string'),
        'endingBefore?': type('string'),
        'adminId?': type('string'),
        'path?': type('string'),
        'method?': type('string'),
        'responseCode?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sourceIp?': type('string'),
      }),
    )
    .output(type(type({})).array()),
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
      type({
        organizationId: type('string'),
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
      }),
    )
    .output(type({})),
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
      type({
        organizationId: type('string'),
        'licenses?': type(
          type({
            key: type('string').describe('The key of the license'),
            'mode?': type("'addDevices' | 'renew'").describe(
              "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
            ),
          }),
        )
          .array()
          .describe('The licenses that should be claimed'),
        'orders?': type('string[]').describe('The numbers of the orders that should be claimed'),
        'serials?': type('string[]').describe('The serials of the devices that should be claimed'),
      }),
    )
    .output(type({})),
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
      type({
        organizationId: type('string'),
        name: type('string').describe('The name of the new organization'),
      }),
    )
    .output(type({})),
  getOrganizationsOrganizationIdConfigTemplates: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/configTemplates',
      tags: ['Config templates'],
      summary: 'List the configuration templates for this organization',
      description: 'List the configuration templates for this organization',
      successDescription: 'Successful operation',
    })
    .input(type({ organizationId: type('string') }))
    .output(type(type({})).array()),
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
    .input(type({ organizationId: type('string'), configTemplateId: type('string') })),
  getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfiles: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/configTemplates/{configTemplateId}/switchProfiles',
      tags: ['Switch profiles'],
      summary: 'List the switch profiles for your switch template configuration',
      description: 'List the switch profiles for your switch template configuration',
      successDescription: 'Successful operation',
    })
    .input(type({ organizationId: type('string'), configTemplateId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        organizationId: type('string'),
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
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': type('string'),
        'endingBefore?': type('string'),
        'networkId?': type('string'),
        'adminId?': type('string'),
      }),
    )
    .output(type(type({})).array()),
  getOrganizationsOrganizationIdDeviceStatuses: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/deviceStatuses',
      tags: ['Organizations'],
      summary: 'List the status of every Meraki device in the organization',
      description: 'List the status of every Meraki device in the organization',
      successDescription: 'Successful operation',
    })
    .input(type({ organizationId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        organizationId: type('string'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': type('string'),
        'endingBefore?': type('string'),
        'configurationUpdatedAfter?': type('string'),
      }),
    )
    .output(type(type({})).array()),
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
    .input(type({ organizationId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        organizationId: type('string'),
        address: type('string').describe(
          'The IP address (IPv4 only) or hostname of the media server to monitor',
        ),
        name: type('string').describe('The name of the VoIP provider'),
      }),
    )
    .output(type({})),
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
    .input(type({ organizationId: type('string'), monitoredMediaServerId: type('string') }))
    .output(type({})),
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
      type({
        organizationId: type('string'),
        monitoredMediaServerId: type('string'),
        'address?': type('string').describe(
          'The IP address (IPv4 only) or hostname of the media server to monitor',
        ),
        'name?': type('string').describe('The name of the VoIP provider'),
      }),
    )
    .output(type({})),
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
    .input(type({ organizationId: type('string'), monitoredMediaServerId: type('string') })),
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
      type({
        organizationId: type('string'),
        'includeLicenseInfo?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(type({})).array()),
  getOrganizationsOrganizationIdLicenseState: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/licenseState',
      tags: ['Licenses'],
      summary: 'Return an overview of the license state for an organization',
      description: 'Return an overview of the license state for an organization',
      successDescription: 'Successful operation',
    })
    .input(type({ organizationId: type('string') }))
    .output(type({})),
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
      type({
        organizationId: type('string'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': type('string'),
        'endingBefore?': type('string'),
        'deviceSerial?': type('string'),
        'networkId?': type('string'),
        'state?': type(
          "'active' | 'expired' | 'expiring' | 'recentlyQueued' | 'unused' | 'unusedActive'",
        ),
      }),
    )
    .output(type(type({})).array()),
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
      type({
        organizationId: type('string'),
        licenseId: type('string').describe('The ID of the SM license to assign seats from'),
        networkId: type('string').describe('The ID of the SM network to assign the seats to'),
        seatCount: type('number.integer').describe(
          'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
        ),
      }),
    )
    .output(type({})),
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
      type({
        organizationId: type('string'),
        destOrganizationId: type('string').describe(
          'The ID of the organization to move the SM seats to',
        ),
        licenseId: type('string').describe('The ID of the SM license to move the seats from'),
        seatCount: type('number.integer').describe(
          'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
        ),
      }),
    )
    .output(type({})),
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
      type({
        organizationId: type('string'),
        licenseIdToRenew: type('string').describe(
          'The ID of the SM license to renew. This license must already be assigned to an SM network',
        ),
        unusedLicenseId: type('string').describe(
          "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
        ),
      }),
    )
    .output(type({})),
  getOrganizationsOrganizationIdLicensesLicenseId: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/licenses/{licenseId}',
      tags: ['Licenses'],
      summary: 'Display a license',
      description: 'Display a license',
      successDescription: 'Successful operation',
    })
    .input(type({ organizationId: type('string'), licenseId: type('string') }))
    .output(type({})),
  getOrganizationsOrganizationIdNetworks: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/networks',
      tags: ['Networks'],
      summary: 'List the networks in an organization',
      description: 'List the networks in an organization',
      successDescription: 'Successful operation',
    })
    .input(type({ organizationId: type('string'), 'configTemplateId?': type('string') }))
    .output(type(type({})).array()),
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
      type({
        organizationId: type('string'),
        'copyFromNetworkId?': type('string').describe(
          "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
        ),
        'disableMyMerakiCom?': type('boolean').describe(
          "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
        ),
        'disableRemoteStatusPage?': type('boolean').describe(
          "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
        ),
        name: type('string').describe('The name of the new network'),
        'tags?': type('string').describe(
          'A space-separated list of tags to be applied to the network',
        ),
        'timeZone?': type('string').describe(
          "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
        ),
        type: type('string').describe(
          'The type of the new network. Valid types are wireless, appliance, switch, systemsManager, camera, cellularGateway, environmental, or a space-separated list of those for a combined network.',
        ),
      }),
    )
    .output(type({})),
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
      type({
        organizationId: type('string'),
        'enrollmentString?': type('string').describe(
          "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
        ),
        name: type('string').describe('The name of the combined network'),
        networkIds: type('string[]').describe(
          'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
        ),
      }),
    )
    .output(type({})),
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
    .input(type({ organizationId: type('string') }))
    .output(type({})),
  getOrganizationsOrganizationIdSamlRoles: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/samlRoles',
      tags: ['SAML roles'],
      summary: 'List the SAML roles for this organization',
      description: 'List the SAML roles for this organization',
      successDescription: 'Successful operation',
    })
    .input(type({ organizationId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        organizationId: type('string'),
        'networks?': type(
          type({
            access: type('string').describe(
              'The privilege of the SAML administrator on the network',
            ),
            id: type('string').describe('The network ID'),
          }),
        )
          .array()
          .describe('The list of networks that the SAML administrator has privileges on'),
        orgAccess: type('string').describe(
          'The privilege of the SAML administrator on the organization',
        ),
        role: type('string').describe('The role of the SAML administrator'),
        'tags?': type(
          type({
            access: type('string').describe('The privilege of the SAML administrator on the tag'),
            tag: type('string').describe('The name of the tag'),
          }),
        )
          .array()
          .describe('The list of tags that the SAML administrator has privleges on'),
      }),
    )
    .output(type({})),
  getOrganizationsOrganizationIdSamlRolesSamlRoleId: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/samlRoles/{samlRoleId}',
      tags: ['SAML roles'],
      summary: 'Return a SAML role',
      description: 'Return a SAML role',
      successDescription: 'Successful operation',
    })
    .input(type({ organizationId: type('string'), samlRoleId: type('string') }))
    .output(type({})),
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
      type({
        organizationId: type('string'),
        samlRoleId: type('string'),
        'networks?': type(
          type({
            access: type('string').describe(
              'The privilege of the SAML administrator on the network',
            ),
            id: type('string').describe('The network ID'),
          }),
        )
          .array()
          .describe('The list of networks that the SAML administrator has privileges on'),
        'orgAccess?': type('string').describe(
          'The privilege of the SAML administrator on the organization',
        ),
        'role?': type('string').describe('The role of the SAML administrator'),
        'tags?': type(
          type({
            access: type('string').describe('The privilege of the SAML administrator on the tag'),
            tag: type('string').describe('The name of the tag'),
          }),
        )
          .array()
          .describe('The list of tags that the SAML administrator has privleges on'),
      }),
    )
    .output(type({})),
  getOrganizationsOrganizationIdSecurityIntrusionSettings: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/security/intrusionSettings',
      tags: ['Intrusion settings'],
      summary: 'Returns all supported intrusion settings for an organization',
      description: 'Returns all supported intrusion settings for an organization',
      successDescription: 'Successful operation',
    })
    .input(type({ organizationId: type('string') }))
    .output(type({})),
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
      type({
        organizationId: type('string'),
        whitelistedRules: type(
          type({
            'message?': type('string').describe(
              'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
            ),
            ruleId: type('string').describe(
              'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
            ),
          }),
        )
          .array()
          .describe('Sets a list of specific SNORT signatures to allow'),
      }),
    )
    .output(type({})),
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
      type({
        organizationId: type('string'),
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
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': type('string'),
        'endingBefore?': type('string'),
      }),
    )
    .output(type(type({})).array()),
  getOrganizationsOrganizationIdSnmp: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/snmp',
      tags: ['SNMP settings'],
      summary: 'Return the SNMP settings for an organization',
      description: 'Return the SNMP settings for an organization',
      successDescription: 'Successful operation',
    })
    .input(type({ organizationId: type('string') }))
    .output(type({})),
  getOrganizationsOrganizationIdThirdPartyVPNPeers: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/thirdPartyVPNPeers',
      tags: ['Organizations'],
      summary: 'Return the third party VPN peers for an organization',
      description: 'Return the third party VPN peers for an organization',
      successDescription: 'Successful operation',
    })
    .input(type({ organizationId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        organizationId: type('string'),
        peers: type(
          type({
            'ikeVersion?': type("'1' | '2'").describe(
              "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
            ),
            'ipsecPolicies?': type({
              'childAuthAlgo?': type('string[]').describe(
                "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
              ),
              'childCipherAlgo?': type('string[]').describe(
                "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
              ),
              'childLifetime?': type('number.integer').describe(
                'The lifetime of the Phase 2 SA in seconds.',
              ),
              'childPfsGroup?': type('string[]').describe(
                "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
              ),
              'ikeAuthAlgo?': type('string[]').describe(
                "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
              ),
              'ikeCipherAlgo?': type('string[]').describe(
                "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
              ),
              'ikeDiffieHellmanGroup?': type('string[]').describe(
                "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
              ),
              'ikeLifetime?': type('number.integer').describe(
                'The lifetime of the Phase 1 SA in seconds.',
              ),
              'ikePrfAlgo?': type("'default' | 'prfmd5' | 'prfsha1' | 'prfsha256'")
                .array()
                .describe(
                  "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
                ),
            }).describe(
              'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
            ),
            'ipsecPoliciesPreset?': type('string').describe(
              "One of the following available presets: 'default', 'aws', 'azure'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
            ),
            name: type('string').describe('The name of the VPN peer'),
            'networkTags?': type('string[]').describe(
              "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
            ),
            privateSubnets: type('string[]').describe(
              'The list of the private subnets of the VPN peer',
            ),
            publicIp: type('string').describe('The public IP of the VPN peer'),
            'remoteId?': type('string').describe(
              '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
            ),
            secret: type('string').describe('The shared secret with the VPN peer'),
          }),
        )
          .array()
          .describe('The list of VPN peers'),
      }),
    )
    .output(type(type({})).array()),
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
      type({
        organizationId: type('string'),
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
        'uplink?': type("'cellular' | 'wan1' | 'wan2'"),
        'ip?': type('string'),
      }),
    )
    .output(type(type({})).array()),
  getOrganizationsOrganizationIdVpnFirewallRules: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/vpnFirewallRules',
      tags: ['MX VPN firewall'],
      summary: "Return the firewall rules for an organization's site-to-site VPN",
      description: "Return the firewall rules for an organization's site-to-site VPN",
      successDescription: 'Successful operation',
    })
    .input(type({ organizationId: type('string') }))
    .output(type(type({})).array()),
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
      type({
        organizationId: type('string'),
        'rules?': type(
          type({
            'comment?': type('string').describe('Description of the rule (optional)'),
            destCidr: type('string').describe(
              "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
            ),
            'destPort?': type('string').describe(
              "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
            ),
            policy: type("'allow' | 'deny'").describe(
              "'allow' or 'deny' traffic specified by this rule",
            ),
            protocol: type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
              "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
            ),
            srcCidr: type('string').describe(
              "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
            ),
            'srcPort?': type('string').describe(
              "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
            ),
            'syslogEnabled?': type('boolean').describe(
              'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
            ),
          }),
        )
          .array()
          .describe('An ordered array of the firewall rules (not including the default rule)'),
        'syslogDefaultRule?': type('boolean').describe(
          "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
        ),
      }),
    )
    .output(type(type({})).array()),
}
