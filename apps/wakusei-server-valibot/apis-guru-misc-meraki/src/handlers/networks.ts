import { os } from '@orpc/server'
import * as v from 'valibot'

export const getNetworksNetworkId = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}',
    tags: ['Networks'],
    summary: 'Return a network',
    description: 'Return a network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkId = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}',
    tags: ['Networks'],
    summary: 'Update a network',
    description: 'Update a network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      disableMyMerakiCom: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
          ),
        ),
      ),
      disableRemoteStatusPage: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
          ),
        ),
      ),
      enrollmentString: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break.',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name of the network'))),
      tags: v.optional(
        v.pipe(
          v.string(),
          v.description('A space-separated list of tags to be applied to the network'),
        ),
      ),
      timeZone: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNetworksNetworkId = os
  .route({
    method: 'DELETE',
    path: '/networks/{networkId}',
    tags: ['Networks'],
    summary: 'Delete a network',
    description: 'Delete a network',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdAccessPolicies = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/accessPolicies',
    tags: ['Switch access policies'],
    summary: 'List the access policies for this network',
    description: 'List the access policies for this network. Only valid for MS networks.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdAirMarshal = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/airMarshal',
    tags: ['Networks'],
    summary: 'List Air Marshal scan results from a network',
    description: 'List Air Marshal scan results from a network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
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

export const getNetworksNetworkIdAlertSettings = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/alertSettings',
    tags: ['Alert settings'],
    summary: 'Return the alert configuration for this network',
    description: 'Return the alert configuration for this network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdAlertSettings = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/alertSettings',
    tags: ['Alert settings'],
    summary: 'Update the alert configuration for this network',
    description: 'Update the alert configuration for this network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      alerts: v.optional(
        v.pipe(
          v.array(
            v.object({
              alertDestinations: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      allAdmins: v.pipe(
                        v.boolean(),
                        v.description(
                          'If true, then all network admins will receive emails for this alert',
                        ),
                      ),
                      emails: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'A list of emails that will receive information about the alert',
                        ),
                      ),
                      httpServerIds: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'A list of HTTP server IDs to send a Webhook to for this alert',
                        ),
                      ),
                      snmp: v.pipe(
                        v.boolean(),
                        v.description(
                          'If true, then an SNMP trap will be sent for this alert if there is an SNMP trap server configured for this network',
                        ),
                      ),
                    }),
                  ),
                  v.description('A hash of destinations for this specific alert'),
                ),
              ),
              enabled: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('A boolean depicting if the alert is turned on or off'),
                ),
              ),
              filters: v.optional(
                v.pipe(
                  v.partial(v.object({})),
                  v.description(
                    'A hash of specific configuration data for the alert. Only filters specific to the alert will be updated.',
                  ),
                ),
              ),
              type: v.pipe(v.string(), v.description('The type of alert')),
            }),
          ),
          v.description(
            'Alert-specific configuration for each type. Only alerts that pertain to the network can be updated.',
          ),
        ),
      ),
      defaultDestinations: v.optional(
        v.pipe(
          v.partial(
            v.object({
              allAdmins: v.pipe(
                v.boolean(),
                v.description('If true, then all network admins will receive emails.'),
              ),
              emails: v.pipe(
                v.array(v.string()),
                v.description('A list of emails that will recieve the alert(s).'),
              ),
              httpServerIds: v.pipe(
                v.array(v.string()),
                v.description('A list of HTTP server IDs to send a Webhook to'),
              ),
              snmp: v.pipe(
                v.boolean(),
                v.description(
                  'If true, then an SNMP trap will be sent if there is an SNMP trap server configured for this network.',
                ),
              ),
            }),
          ),
          v.description('The network-wide destinations for all alerts on the network.'),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdApplianceFirewallInboundFirewallRules = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/appliance/firewall/inboundFirewallRules',
    tags: ['MX L3 inbound firewall'],
    summary: 'Return the inbound firewall rules for an MX network',
    description: 'Return the inbound firewall rules for an MX network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdApplianceFirewallInboundFirewallRules = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/appliance/firewall/inboundFirewallRules',
    tags: ['MX L3 inbound firewall'],
    summary: 'Update the inbound firewall rules of an MX network',
    description: 'Update the inbound firewall rules of an MX network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      rules: v.optional(
        v.pipe(
          v.array(
            v.object({
              comment: v.optional(
                v.pipe(v.string(), v.description('Description of the rule (optional)')),
              ),
              destCidr: v.pipe(
                v.string(),
                v.description(
                  "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                ),
              ),
              destPort: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  ),
                ),
              ),
              policy: v.pipe(
                v.picklist(['allow', 'deny']),
                v.description("'allow' or 'deny' traffic specified by this rule"),
              ),
              protocol: v.pipe(
                v.picklist(['any', 'icmp', 'icmp6', 'tcp', 'udp']),
                v.description(
                  "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                ),
              ),
              srcCidr: v.pipe(
                v.string(),
                v.description(
                  "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                ),
              ),
              srcPort: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  ),
                ),
              ),
              syslogEnabled: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                  ),
                ),
              ),
            }),
          ),
          v.description('An ordered array of the firewall rules (not including the default rule)'),
        ),
      ),
      syslogDefaultRule: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdAppliancePorts = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/appliancePorts',
    tags: ['MX VLAN ports'],
    summary: 'List per-port VLAN settings for all ports of a MX.',
    description: 'List per-port VLAN settings for all ports of a MX.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdAppliancePortsAppliancePortId = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/appliancePorts/{appliancePortId}',
    tags: ['MX VLAN ports'],
    summary: 'Return per-port VLAN settings for a single MX port.',
    description: 'Return per-port VLAN settings for a single MX port.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), appliancePortId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdAppliancePortsAppliancePortId = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/appliancePorts/{appliancePortId}',
    tags: ['MX VLAN ports'],
    summary: 'Update the per-port VLAN settings for a single MX port.',
    description: 'Update the per-port VLAN settings for a single MX port.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      appliancePortId: v.string(),
      accessPolicy: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The name of the policy. Only applicable to Access ports. Valid values are: 'open', '8021x-radius', 'mac-radius', 'hybris-radius' for MX64 or Z3 or any MX supporting the per port authentication feature. Otherwise, 'open' is the only valid value and 'open' is the default value if the field is missing.",
          ),
        ),
      ),
      allowedVlans: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Comma-delimited list of the VLAN ID's allowed on the port, or 'all' to permit all VLAN's on the port.",
          ),
        ),
      ),
      dropUntaggedTraffic: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Trunk port can Drop all Untagged traffic. When true, no VLAN is required. Access ports cannot have dropUntaggedTraffic set to true.',
          ),
        ),
      ),
      enabled: v.optional(v.pipe(v.boolean(), v.description('The status of the port'))),
      type: v.optional(
        v.pipe(v.string(), v.description("The type of the port: 'access' or 'trunk'.")),
      ),
      vlan: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Native VLAN when the port is in Trunk mode. Access VLAN when the port is in Access mode.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdBind = os
  .route({
    method: 'POST',
    path: '/networks/{networkId}/bind',
    tags: ['Networks'],
    summary: 'Bind a network to a template.',
    description: 'Bind a network to a template.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      autoBind: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Optional boolean indicating whether the network's switches should automatically bind to profiles of the same model. Defaults to false if left unspecified. This option only affects switch networks and switch templates. Auto-bind is not valid unless the switch template has at least one profile and has at most one profile per switch model.",
          ),
        ),
      ),
      configTemplateId: v.pipe(
        v.string(),
        v.description('The ID of the template to which the network should be bound.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdBluetoothClients = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/bluetoothClients',
    tags: ['Bluetooth clients'],
    summary: 'List the Bluetooth clients seen by APs in this network',
    description: 'List the Bluetooth clients seen by APs in this network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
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
      perPage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      startingAfter: v.optional(v.string()),
      endingBefore: v.optional(v.string()),
      includeConnectivityHistory: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdBluetoothClientsBluetoothClientId = os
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
    v.object({
      networkId: v.string(),
      bluetoothClientId: v.string(),
      includeConnectivityHistory: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      connectivityHistoryTimespan: v.optional(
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
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdBluetoothSettings = os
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
  .input(v.object({ networkId: v.string() }))
  .output(
    v.partial(
      v.object({
        advertisingEnabled: v.pipe(
          v.boolean(),
          v.description('Whether APs will advertise beacons.'),
        ),
        major: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
          ),
        ),
        majorMinorAssignmentMode: v.pipe(
          v.string(),
          v.description(
            "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
          ),
        ),
        minor: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
          ),
        ),
        scanningEnabled: v.pipe(
          v.boolean(),
          v.description('Whether APs will scan for Bluetooth enabled clients.'),
        ),
        uuid: v.pipe(v.string(), v.description('The UUID to be used in the beacon identifier.')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdBluetoothSettings = os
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
    v.object({
      networkId: v.string(),
      advertisingEnabled: v.optional(
        v.pipe(v.boolean(), v.description('Whether APs will advertise beacons.')),
      ),
      major: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
          ),
        ),
      ),
      majorMinorAssignmentMode: v.optional(
        v.pipe(
          v.picklist(['Non-unique', 'Unique']),
          v.description(
            "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
          ),
        ),
      ),
      minor: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
          ),
        ),
      ),
      scanningEnabled: v.optional(
        v.pipe(v.boolean(), v.description('Whether APs will scan for Bluetooth enabled clients.')),
      ),
      uuid: v.optional(
        v.pipe(v.string(), v.description('The UUID to be used in the beacon identifier.')),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        advertisingEnabled: v.pipe(
          v.boolean(),
          v.description('Whether APs will advertise beacons.'),
        ),
        major: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
          ),
        ),
        majorMinorAssignmentMode: v.pipe(
          v.string(),
          v.description(
            "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
          ),
        ),
        minor: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
          ),
        ),
        scanningEnabled: v.pipe(
          v.boolean(),
          v.description('Whether APs will scan for Bluetooth enabled clients.'),
        ),
        uuid: v.pipe(v.string(), v.description('The UUID to be used in the beacon identifier.')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdCameraQualityRetentionProfiles = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/camera/qualityRetentionProfiles',
    tags: ['Camera quality retention profiles'],
    summary: 'List the quality retention profiles for this network',
    description: 'List the quality retention profiles for this network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdCameraQualityRetentionProfiles = os
  .route({
    method: 'POST',
    path: '/networks/{networkId}/camera/qualityRetentionProfiles',
    tags: ['Camera quality retention profiles'],
    summary: 'Creates new quality retention profile for this network.',
    description: 'Creates new quality retention profile for this network.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      audioRecordingEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether or not to record audio. Can be either true or false. Defaults to false.',
          ),
        ),
      ),
      cloudArchiveEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
          ),
        ),
      ),
      maxRetentionDays: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be one of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 30, 60, 90] days.",
          ),
        ),
      ),
      motionBasedRetentionEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
          ),
        ),
      ),
      motionDetectorVersion: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
          ),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the new profile. Must be unique. This parameter is required.'),
      ),
      restrictedBandwidthModeEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
          ),
        ),
      ),
      scheduleId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Schedule for which this camera will record video, or 'null' to always record.",
          ),
        ),
      ),
      videoSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              'MV12/MV22/MV72': v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1280x720', '1920x1080']),
                    v.description(
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV12/MV22/MV72 camera models.'),
              ),
              MV12WE: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1280x720', '1920x1080']),
                    v.description(
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV12WE camera models.'),
              ),
              MV13: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1080x1080', '2688x1512']),
                    v.description(
                      "Resolution of the camera. Can be one of '1080x1080' or '2688x1512'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV13 camera models.'),
              ),
              'MV21/MV71': v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.literal('1280x720'),
                    v.description("Resolution of the camera. Can be one of '1280x720'."),
                  ),
                }),
                v.description('Quality and resolution for MV21/MV71 camera models.'),
              ),
              'MV22X/MV72X': v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1280x720', '1920x1080', '2688x1512']),
                    v.description(
                      "Resolution of the camera. Can be one of '1280x720', '1920x1080' or '2688x1512'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV22X/MV72X camera models.'),
              ),
              MV32: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1080x1080', '2058x2058']),
                    v.description(
                      "Resolution of the camera. Can be one of '1080x1080' or '2058x2058'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV32 camera models.'),
              ),
              MV33: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1080x1080', '2112x2112']),
                    v.description(
                      "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV33 camera models.'),
              ),
              MV52: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1280x720', '1920x1080', '2688x1512', '3840x2160']),
                    v.description(
                      "Resolution of the camera. Can be one of '1280x720', '1920x1080', '2688x1512' or '3840x2160'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV52 camera models.'),
              ),
              MV63: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1920x1080', '2688x1512']),
                    v.description(
                      "Resolution of the camera. Can be one of '1920x1080' or '2688x1512'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV63 camera models.'),
              ),
              MV63X: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1920x1080', '2688x1512', '3840x2160']),
                    v.description(
                      "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV63X camera models.'),
              ),
              MV93: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1080x1080', '2112x2112']),
                    v.description(
                      "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV93 camera models.'),
              ),
              MV93X: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1080x1080', '2112x2112', '2880x2880']),
                    v.description(
                      "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV93X camera models.'),
              ),
            }),
          ),
          v.description('Video quality and resolution settings for all the camera models.'),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileId = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/camera/qualityRetentionProfiles/{qualityRetentionProfileId}',
    tags: ['Camera quality retention profiles'],
    summary: 'Retrieve a single quality retention profile',
    description: 'Retrieve a single quality retention profile',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), qualityRetentionProfileId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileId = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/camera/qualityRetentionProfiles/{qualityRetentionProfileId}',
    tags: ['Camera quality retention profiles'],
    summary: 'Update an existing quality retention profile for this network.',
    description: 'Update an existing quality retention profile for this network.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      qualityRetentionProfileId: v.string(),
      audioRecordingEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether or not to record audio. Can be either true or false. Defaults to false.',
          ),
        ),
      ),
      cloudArchiveEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
          ),
        ),
      ),
      maxRetentionDays: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be one of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 30, 60, 90] days.",
          ),
        ),
      ),
      motionBasedRetentionEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
          ),
        ),
      ),
      motionDetectorVersion: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
          ),
        ),
      ),
      name: v.optional(
        v.pipe(v.string(), v.description('The name of the new profile. Must be unique.')),
      ),
      restrictedBandwidthModeEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
          ),
        ),
      ),
      scheduleId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Schedule for which this camera will record video, or 'null' to always record.",
          ),
        ),
      ),
      videoSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              'MV12/MV22/MV72': v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1280x720', '1920x1080']),
                    v.description(
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV12/MV22/MV72 camera models.'),
              ),
              MV12WE: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1280x720', '1920x1080']),
                    v.description(
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV12WE camera models.'),
              ),
              MV13: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1080x1080', '2688x1512']),
                    v.description(
                      "Resolution of the camera. Can be one of '1080x1080' or '2688x1512'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV13 camera models.'),
              ),
              'MV21/MV71': v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.literal('1280x720'),
                    v.description("Resolution of the camera. Can be one of '1280x720'."),
                  ),
                }),
                v.description('Quality and resolution for MV21/MV71 camera models.'),
              ),
              'MV22X/MV72X': v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1280x720', '1920x1080', '2688x1512']),
                    v.description(
                      "Resolution of the camera. Can be one of '1280x720', '1920x1080' or '2688x1512'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV22X/MV72X camera models.'),
              ),
              MV32: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1080x1080', '2058x2058']),
                    v.description(
                      "Resolution of the camera. Can be one of '1080x1080' or '2058x2058'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV32 camera models.'),
              ),
              MV33: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1080x1080', '2112x2112']),
                    v.description(
                      "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV33 camera models.'),
              ),
              MV52: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1280x720', '1920x1080', '2688x1512', '3840x2160']),
                    v.description(
                      "Resolution of the camera. Can be one of '1280x720', '1920x1080', '2688x1512' or '3840x2160'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV52 camera models.'),
              ),
              MV63: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1920x1080', '2688x1512']),
                    v.description(
                      "Resolution of the camera. Can be one of '1920x1080' or '2688x1512'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV63 camera models.'),
              ),
              MV63X: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1920x1080', '2688x1512', '3840x2160']),
                    v.description(
                      "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV63X camera models.'),
              ),
              MV93: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1080x1080', '2112x2112']),
                    v.description(
                      "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV93 camera models.'),
              ),
              MV93X: v.pipe(
                v.object({
                  quality: v.pipe(
                    v.picklist(['Enhanced', 'High', 'Standard']),
                    v.description(
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                    ),
                  ),
                  resolution: v.pipe(
                    v.picklist(['1080x1080', '2112x2112', '2880x2880']),
                    v.description(
                      "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
                    ),
                  ),
                }),
                v.description('Quality and resolution for MV93X camera models.'),
              ),
            }),
          ),
          v.description('Video quality and resolution settings for all the camera models.'),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileId = os
  .route({
    method: 'DELETE',
    path: '/networks/{networkId}/camera/qualityRetentionProfiles/{qualityRetentionProfileId}',
    tags: ['Camera quality retention profiles'],
    summary: 'Delete an existing quality retention profile for this network.',
    description: 'Delete an existing quality retention profile for this network.',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), qualityRetentionProfileId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdCameraSchedules = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/camera/schedules',
    tags: ['Cameras'],
    summary: 'Returns a list of all camera recording schedules.',
    description: 'Returns a list of all camera recording schedules.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdCamerasSerialSnapshot = os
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
    v.object({
      networkId: v.string(),
      serial: v.string(),
      fullframe: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '[optional] If set to "true" the snapshot will be taken at full sensor resolution. This will error if used with timestamp.',
          ),
        ),
      ),
      timestamp: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            '[optional] The snapshot will be taken from this time on the camera. The timestamp is expected to be in ISO 8601 format. If no timestamp is specified, we will assume current time.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdCamerasSerialVideoLink = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/cameras/{serial}/videoLink',
    tags: ['Cameras'],
    summary: 'Returns video link to the specified camera',
    description:
      'Returns video link to the specified camera. If a timestamp is supplied, it links to that timestamp.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), serial: v.string(), timestamp: v.optional(v.string()) }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdCellularFirewallRules = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/cellularFirewallRules',
    tags: ['MX cellular firewall'],
    summary: 'Return the cellular firewall rules for an MX network',
    description: 'Return the cellular firewall rules for an MX network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdCellularFirewallRules = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/cellularFirewallRules',
    tags: ['MX cellular firewall'],
    summary: 'Update the cellular firewall rules of an MX network',
    description: 'Update the cellular firewall rules of an MX network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      rules: v.optional(
        v.pipe(
          v.array(
            v.object({
              comment: v.optional(
                v.pipe(v.string(), v.description('Description of the rule (optional)')),
              ),
              destCidr: v.pipe(
                v.string(),
                v.description(
                  "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                ),
              ),
              destPort: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  ),
                ),
              ),
              policy: v.pipe(
                v.picklist(['allow', 'deny']),
                v.description("'allow' or 'deny' traffic specified by this rule"),
              ),
              protocol: v.pipe(
                v.picklist(['any', 'icmp', 'icmp6', 'tcp', 'udp']),
                v.description(
                  "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                ),
              ),
              srcCidr: v.pipe(
                v.string(),
                v.description(
                  "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                ),
              ),
              srcPort: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  ),
                ),
              ),
              syslogEnabled: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                  ),
                ),
              ),
            }),
          ),
          v.description('An ordered array of the firewall rules (not including the default rule)'),
        ),
      ),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdClients = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/clients',
    tags: ['Clients'],
    summary: 'List the clients that have used this network in the timespan',
    description: 'List the clients that have used this network in the timespan',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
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
      perPage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      startingAfter: v.optional(v.string()),
      endingBefore: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('Short description of the client')),
        firstSeen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Timestamp client was first seen in the network'),
        ),
        groupPolicy8021x: v.pipe(v.string(), v.description('802.1x group policy of the client')),
        id: v.pipe(v.string(), v.description('The ID of the client')),
        ip: v.pipe(v.string(), v.description('The IP address of the client')),
        ip6: v.pipe(v.string(), v.description('The IPv6 address of the client')),
        ip6Local: v.pipe(v.string(), v.description('Local IPv6 address of the client')),
        lastSeen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Timestamp client was last seen in the network'),
        ),
        mac: v.pipe(v.string(), v.description('The MAC address of the client')),
        manufacturer: v.pipe(v.string(), v.description('Manufacturer of the client')),
        notes: v.pipe(v.string(), v.description('Notes on the client')),
        os: v.pipe(v.string(), v.description('The operating system of the client')),
        recentDeviceMac: v.pipe(
          v.string(),
          v.description('The MAC address of the node that the device was last connected to'),
        ),
        recentDeviceName: v.pipe(
          v.string(),
          v.description('The name of the node the device was last connected to'),
        ),
        recentDeviceSerial: v.pipe(
          v.string(),
          v.description('The serial of the node the device was last connected to'),
        ),
        smInstalled: v.pipe(v.boolean(), v.description('Status of SM for the client')),
        ssid: v.pipe(
          v.string(),
          v.description('The name of the SSID that the client is connected to'),
        ),
        status: v.pipe(
          v.picklist(['Offline', 'Online']),
          v.description('The connection status of the client'),
        ),
        switchport: v.pipe(
          v.string(),
          v.description('The switch port that the client is connected to'),
        ),
        usage: v.pipe(
          v.partial(
            v.object({
              recv: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Usage received by the client'),
              ),
              sent: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Usage sent by the client'),
              ),
            }),
          ),
          v.description('Usage, sent and received'),
        ),
        user: v.pipe(v.string(), v.description('The username of the user of the client')),
        vlan: v.pipe(
          v.string(),
          v.description('The name of the VLAN that the client is connected to'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdClientsConnectionStats = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/clients/connectionStats',
    tags: ['Wireless health'],
    summary: 'Aggregated connectivity info for this network, grouped by clients',
    description: 'Aggregated connectivity info for this network, grouped by clients',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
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
      band: v.optional(v.picklist(['2.4', '5'])),
      ssid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      vlan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      apTag: v.optional(v.string()),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdClientsLatencyStats = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/clients/latencyStats',
    tags: ['Wireless health'],
    summary: 'Aggregated latency info for this network, grouped by clients',
    description: 'Aggregated latency info for this network, grouped by clients',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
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
      band: v.optional(v.picklist(['2.4', '5'])),
      ssid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      vlan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      apTag: v.optional(v.string()),
      fields: v.optional(v.string()),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdClientsProvision = os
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
    v.object({
      networkId: v.string(),
      devicePolicy: v.pipe(
        v.picklist([
          'Allowed',
          'Blocked',
          'Group policy',
          'Normal',
          'Per connection',
          'Whitelisted',
        ]),
        v.description(
          "The policy to apply to the specified client. Can be 'Group policy', 'Whitelisted', 'Allowed', 'Blocked', 'Per connection' or 'Normal'. Required.",
        ),
      ),
      groupPolicyId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
          ),
        ),
      ),
      mac: v.pipe(v.string(), v.description('The MAC address of the client. Required.')),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The display name for the client. Optional. Limited to 255 bytes.'),
        ),
      ),
      policiesBySecurityAppliance: v.optional(
        v.pipe(
          v.partial(
            v.object({
              devicePolicy: v.pipe(
                v.picklist(['Blocked', 'Normal', 'Whitelisted']),
                v.description(
                  "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked' or 'Normal'. Required.",
                ),
              ),
            }),
          ),
          v.description(
            'An object, describing what the policy-connection association is for the security appliance. (Only relevant if the security appliance is actually within the network)',
          ),
        ),
      ),
      policiesBySsid: v.optional(
        v.pipe(
          v.partial(
            v.object({
              '0': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '1': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '2': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '3': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '4': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '5': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '6': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '7': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '8': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '9': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '10': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '11': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '12': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '13': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
              '14': v.pipe(
                v.object({
                  devicePolicy: v.pipe(
                    v.picklist(['Blocked', 'Group policy', 'Normal', 'Whitelisted']),
                    v.description(
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                    ),
                  ),
                  groupPolicyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                      ),
                    ),
                  ),
                }),
                v.description('The number for the SSID'),
              ),
            }),
          ),
          v.description(
            "An object, describing the policy-connection associations for each active SSID within the network. Keys should be the number of enabled SSIDs, mapping to an object describing the client's policy",
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdClientsClientId = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/clients/{clientId}',
    tags: ['Clients'],
    summary: 'Return the client associated with the given identifier',
    description:
      'Return the client associated with the given identifier. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), clientId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdClientsClientIdConnectionStats = os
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
    v.object({
      networkId: v.string(),
      clientId: v.string(),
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
      band: v.optional(v.picklist(['2.4', '5'])),
      ssid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      vlan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      apTag: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdClientsClientIdEvents = os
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
    v.object({
      networkId: v.string(),
      clientId: v.string(),
      perPage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      startingAfter: v.optional(v.string()),
      endingBefore: v.optional(v.string()),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdClientsClientIdLatencyHistory = os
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
    v.object({
      networkId: v.string(),
      clientId: v.string(),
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
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdClientsClientIdLatencyStats = os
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
    v.object({
      networkId: v.string(),
      clientId: v.string(),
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
      band: v.optional(v.picklist(['2.4', '5'])),
      ssid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      vlan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      apTag: v.optional(v.string()),
      fields: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdClientsClientIdPolicy = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/clients/{clientId}/policy',
    tags: ['Clients'],
    summary: 'Return the policy assigned to a client on the network',
    description:
      'Return the policy assigned to a client on the network. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), clientId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdClientsClientIdPolicy = os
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
    v.object({
      networkId: v.string(),
      clientId: v.string(),
      devicePolicy: v.pipe(
        v.string(),
        v.description(
          "The policy to assign. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
        ),
      ),
      groupPolicyId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "[optional] If 'devicePolicy' is set to 'Group policy' this param is used to specify the group policy ID.",
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdClientsClientIdSplashAuthorizationStatus = os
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
  .input(v.object({ networkId: v.string(), clientId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdClientsClientIdSplashAuthorizationStatus = os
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
    v.object({
      networkId: v.string(),
      clientId: v.string(),
      ssids: v.pipe(
        v.partial(
          v.object({
            '0': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 0'),
            ),
            '1': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 1'),
            ),
            '2': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 2'),
            ),
            '3': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 3'),
            ),
            '4': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 4'),
            ),
            '5': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 5'),
            ),
            '6': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 6'),
            ),
            '7': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 7'),
            ),
            '8': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 8'),
            ),
            '9': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 9'),
            ),
            '10': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 10'),
            ),
            '11': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 11'),
            ),
            '12': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 12'),
            ),
            '13': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 13'),
            ),
            '14': v.pipe(
              v.partial(
                v.object({
                  isAuthorized: v.pipe(
                    v.boolean(),
                    v.description('New authorization status for the SSID (true, false).'),
                  ),
                }),
              ),
              v.description('Splash authorization for SSID 14'),
            ),
          }),
        ),
        v.description(
          "The target SSIDs. Each SSID must be enabled and must have Click-through splash enabled. For each SSID where isAuthorized is true, the expiration time will automatically be set according to the SSID's splash frequency. Not all networks support configuring all SSIDs",
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdClientsClientIdUsageHistory = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/clients/{clientId}/usageHistory',
    tags: ['Clients'],
    summary: "Return the client's daily usage history",
    description:
      "Return the client's daily usage history. Usage data is in kilobytes. Clients can be identified by a client key or either the MAC or IP depending on whether the network uses Track-by-IP.",
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), clientId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdConnectionStats = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/connectionStats',
    tags: ['Wireless health'],
    summary: 'Aggregated connectivity info for this network',
    description: 'Aggregated connectivity info for this network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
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
      band: v.optional(v.picklist(['2.4', '5'])),
      ssid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      vlan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      apTag: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdContentFiltering = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/contentFiltering',
    tags: ['Content filtering rules'],
    summary: 'Return the content filtering settings for an MX network',
    description: 'Return the content filtering settings for an MX network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdContentFiltering = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/contentFiltering',
    tags: ['Content filtering rules'],
    summary: 'Update the content filtering settings for an MX network',
    description: 'Update the content filtering settings for an MX network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      allowedUrlPatterns: v.optional(
        v.pipe(v.array(v.string()), v.description('A list of URL patterns that are allowed')),
      ),
      blockedUrlCategories: v.optional(
        v.pipe(v.array(v.string()), v.description('A list of URL categories to block')),
      ),
      blockedUrlPatterns: v.optional(
        v.pipe(v.array(v.string()), v.description('A list of URL patterns that are blocked')),
      ),
      urlCategoryListSize: v.optional(
        v.pipe(
          v.picklist(['fullList', 'topSites']),
          v.description("URL category list size which is either 'topSites' or 'fullList'"),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdContentFilteringCategories = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/contentFiltering/categories',
    tags: ['Content filtering categories'],
    summary: 'List all available content filtering categories for an MX network',
    description: 'List all available content filtering categories for an MX network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdDevices = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/devices',
    tags: ['Devices'],
    summary: 'List the devices in a network',
    description: 'List the devices in a network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdDevicesClaim = os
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
    v.object({
      networkId: v.string(),
      serial: v.optional(
        v.pipe(v.string(), v.description('[DEPRECATED] The serial of a device to claim')),
      ),
      serials: v.optional(
        v.pipe(v.array(v.string()), v.description('A list of serials of devices to claim')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdDevicesConnectionStats = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/devices/connectionStats',
    tags: ['Wireless health'],
    summary: 'Aggregated connectivity info for this network, grouped by node',
    description: 'Aggregated connectivity info for this network, grouped by node',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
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
      band: v.optional(v.picklist(['2.4', '5'])),
      ssid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      vlan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      apTag: v.optional(v.string()),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdDevicesLatencyStats = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/devices/latencyStats',
    tags: ['Wireless health'],
    summary: 'Aggregated latency info for this network, grouped by node',
    description: 'Aggregated latency info for this network, grouped by node',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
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
      band: v.optional(v.picklist(['2.4', '5'])),
      ssid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      vlan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      apTag: v.optional(v.string()),
      fields: v.optional(v.string()),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdDevicesSerial = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/devices/{serial}',
    tags: ['Devices'],
    summary: 'Return a single device',
    description: 'Return a single device',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), serial: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdDevicesSerial = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/devices/{serial}',
    tags: ['Devices'],
    summary: 'Update the attributes of a device',
    description: 'Update the attributes of a device',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      serial: v.string(),
      address: v.optional(v.pipe(v.string(), v.description('The address of a device'))),
      floorPlanId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The floor plan to associate to this device. null disassociates the device from the floorplan.',
          ),
        ),
      ),
      lat: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The latitude of a device'),
        ),
      ),
      lng: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The longitude of a device'),
        ),
      ),
      moveMapMarker: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether or not to set the latitude and longitude of a device based on the new address. Only applies when lat and lng are not specified.',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name of a device'))),
      notes: v.optional(
        v.pipe(
          v.string(),
          v.description('The notes for the device. String. Limited to 255 characters.'),
        ),
      ),
      switchProfileId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The ID of a switch profile to bind to the device (for available switch profiles, see the 'Switch Profiles' endpoint). Use null to unbind the switch device from the current profile. For a device to be bindable to a switch profile, it must (1) be a switch, and (2) belong to a network that is bound to a configuration template.",
          ),
        ),
      ),
      tags: v.optional(v.pipe(v.string(), v.description('The tags of a device'))),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdDevicesSerialConnectionStats = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/devices/{serial}/connectionStats',
    tags: ['Wireless health'],
    summary: 'Aggregated connectivity info for a given AP on this network',
    description: 'Aggregated connectivity info for a given AP on this network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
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
      band: v.optional(v.picklist(['2.4', '5'])),
      ssid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      vlan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      apTag: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdDevicesSerialLatencyStats = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/devices/{serial}/latencyStats',
    tags: ['Wireless health'],
    summary: 'Aggregated latency info for a given AP on this network',
    description: 'Aggregated latency info for a given AP on this network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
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
      band: v.optional(v.picklist(['2.4', '5'])),
      ssid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      vlan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      apTag: v.optional(v.string()),
      fields: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdDevicesSerialLossAndLatencyHistory = os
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
    v.object({
      networkId: v.string(),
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
      uplink: v.optional(v.picklist(['cellular', 'wan1', 'wan2'])),
      ip: v.string(),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdDevicesSerialPerformance = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/devices/{serial}/performance',
    tags: ['Devices'],
    summary: 'Return the performance score for a single MX',
    description:
      'Return the performance score for a single MX. Only primary MX devices supported. If no data is available, a 204 error code is returned.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), serial: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdDevicesSerialReboot = os
  .route({
    method: 'POST',
    path: '/networks/{networkId}/devices/{serial}/reboot',
    tags: ['Devices'],
    summary: 'Reboot a device',
    description: 'Reboot a device',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), serial: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdDevicesSerialRemove = os
  .route({
    method: 'POST',
    path: '/networks/{networkId}/devices/{serial}/remove',
    tags: ['Devices'],
    summary: 'Remove a single device',
    description: 'Remove a single device',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), serial: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdDevicesSerialUplink = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/devices/{serial}/uplink',
    tags: ['Devices'],
    summary: 'Return the uplink information for a device.',
    description: 'Return the uplink information for a device.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), serial: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdDevicesSerialWirelessStatus = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/devices/{serial}/wireless/status',
    tags: ['SSIDs'],
    summary: 'Return the SSID statuses of an access point',
    description: 'Return the SSID statuses of an access point',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), serial: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdEvents = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/events',
    tags: ['Events'],
    summary: 'List the events for the network',
    description: 'List the events for the network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      productType: v.optional(v.string()),
      includedEventTypes: v.optional(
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
      excludedEventTypes: v.optional(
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
      deviceMac: v.optional(v.string()),
      deviceSerial: v.optional(v.string()),
      deviceName: v.optional(v.string()),
      clientIp: v.optional(v.string()),
      clientMac: v.optional(v.string()),
      clientName: v.optional(v.string()),
      smDeviceMac: v.optional(v.string()),
      smDeviceName: v.optional(v.string()),
      perPage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      startingAfter: v.optional(v.string()),
      endingBefore: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdEventsEventTypes = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/events/eventTypes',
    tags: ['Events'],
    summary: 'List the event type to human-readable description',
    description: 'List the event type to human-readable description',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdFailedConnections = os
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
    v.object({
      networkId: v.string(),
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
      band: v.optional(v.picklist(['2.4', '5'])),
      ssid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      vlan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      apTag: v.optional(v.string()),
      serial: v.optional(v.string()),
      clientId: v.optional(v.string()),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdFirewalledServices = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/firewalledServices',
    tags: ['Firewalled services'],
    summary: 'List the appliance services and their accessibility rules',
    description: 'List the appliance services and their accessibility rules',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdFirewalledServicesService = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/firewalledServices/{service}',
    tags: ['Firewalled services'],
    summary: "Return the accessibility settings of the given service ('ICMP', 'web', or 'SNMP')",
    description:
      "Return the accessibility settings of the given service ('ICMP', 'web', or 'SNMP')",
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), service: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdFirewalledServicesService = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/firewalledServices/{service}',
    tags: ['Firewalled services'],
    summary: "Updates the accessibility settings for the given service ('ICMP', 'web', or 'SNMP')",
    description:
      "Updates the accessibility settings for the given service ('ICMP', 'web', or 'SNMP')",
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      service: v.string(),
      access: v.pipe(
        v.picklist(['blocked', 'restricted', 'unrestricted']),
        v.description(
          'A string indicating the rule for which IPs are allowed to use the specified service. Acceptable values are "blocked" (no remote IPs can access the service), "restricted" (only whitelisted IPs can access the service), and "unrestriced" (any remote IP can access the service). This field is required',
        ),
      ),
      allowedIps: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'An array of whitelisted IPs that can access the service. This field is required if "access" is set to "restricted". Otherwise this field is ignored',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdFloorPlans = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/floorPlans',
    tags: ['Floor plans'],
    summary: 'List the floor plans that belong to your network',
    description: 'List the floor plans that belong to your network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdFloorPlans = os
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
    v.object({
      networkId: v.string(),
      bottomLeftCorner: v.optional(
        v.pipe(
          v.partial(
            v.object({
              lat: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Latitude'),
              ),
              lng: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Longitude'),
              ),
            }),
          ),
          v.description('The longitude and latitude of the bottom left corner of your floor plan.'),
        ),
      ),
      bottomRightCorner: v.optional(
        v.pipe(
          v.partial(
            v.object({
              lat: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Latitude'),
              ),
              lng: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Longitude'),
              ),
            }),
          ),
          v.description(
            'The longitude and latitude of the bottom right corner of your floor plan.',
          ),
        ),
      ),
      center: v.optional(
        v.pipe(
          v.partial(
            v.object({
              lat: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Latitude'),
              ),
              lng: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Longitude'),
              ),
            }),
          ),
          v.description(
            "The longitude and latitude of the center of your floor plan. The 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
          ),
        ),
      ),
      imageContents: v.pipe(
        v.string(),
        v.description(
          'The file contents (a base 64 encoded string) of your image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of your floor plan.')),
      topLeftCorner: v.optional(
        v.pipe(
          v.partial(
            v.object({
              lat: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Latitude'),
              ),
              lng: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Longitude'),
              ),
            }),
          ),
          v.description('The longitude and latitude of the top left corner of your floor plan.'),
        ),
      ),
      topRightCorner: v.optional(
        v.pipe(
          v.partial(
            v.object({
              lat: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Latitude'),
              ),
              lng: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Longitude'),
              ),
            }),
          ),
          v.description('The longitude and latitude of the top right corner of your floor plan.'),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdFloorPlansFloorPlanId = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/floorPlans/{floorPlanId}',
    tags: ['Floor plans'],
    summary: 'Find a floor plan by ID',
    description: 'Find a floor plan by ID',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), floorPlanId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdFloorPlansFloorPlanId = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/floorPlans/{floorPlanId}',
    tags: ['Floor plans'],
    summary: "Update a floor plan's geolocation and other meta data",
    description: "Update a floor plan's geolocation and other meta data",
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      floorPlanId: v.string(),
      bottomLeftCorner: v.optional(
        v.pipe(
          v.partial(
            v.object({
              lat: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Latitude'),
              ),
              lng: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Longitude'),
              ),
            }),
          ),
          v.description('The longitude and latitude of the bottom left corner of your floor plan.'),
        ),
      ),
      bottomRightCorner: v.optional(
        v.pipe(
          v.partial(
            v.object({
              lat: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Latitude'),
              ),
              lng: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Longitude'),
              ),
            }),
          ),
          v.description(
            'The longitude and latitude of the bottom right corner of your floor plan.',
          ),
        ),
      ),
      center: v.optional(
        v.pipe(
          v.partial(
            v.object({
              lat: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Latitude'),
              ),
              lng: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Longitude'),
              ),
            }),
          ),
          v.description(
            "The longitude and latitude of the center of your floor plan. If you want to change the geolocation data of your floor plan, either the 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
          ),
        ),
      ),
      imageContents: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The file contents (a base 64 encoded string) of your new image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in. If you upload a new image, and you do NOT specify any new geolocation fields ('center, 'topLeftCorner', etc), the floor plan will be recentered with no rotation in order to maintain the aspect ratio of your new image.",
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name of your floor plan.'))),
      topLeftCorner: v.optional(
        v.pipe(
          v.partial(
            v.object({
              lat: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Latitude'),
              ),
              lng: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Longitude'),
              ),
            }),
          ),
          v.description('The longitude and latitude of the top left corner of your floor plan.'),
        ),
      ),
      topRightCorner: v.optional(
        v.pipe(
          v.partial(
            v.object({
              lat: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Latitude'),
              ),
              lng: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Longitude'),
              ),
            }),
          ),
          v.description('The longitude and latitude of the top right corner of your floor plan.'),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNetworksNetworkIdFloorPlansFloorPlanId = os
  .route({
    method: 'DELETE',
    path: '/networks/{networkId}/floorPlans/{floorPlanId}',
    tags: ['Floor plans'],
    summary: 'Destroy a floor plan',
    description: 'Destroy a floor plan',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), floorPlanId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdL3FirewallRules = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/l3FirewallRules',
    tags: ['MX L3 outbound firewall'],
    summary: 'Return the L3 firewall rules for an MX network',
    description: 'Return the L3 firewall rules for an MX network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdL3FirewallRules = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/l3FirewallRules',
    tags: ['MX L3 outbound firewall'],
    summary: 'Update the L3 firewall rules of an MX network',
    description: 'Update the L3 firewall rules of an MX network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      rules: v.optional(
        v.pipe(
          v.array(
            v.object({
              comment: v.optional(
                v.pipe(v.string(), v.description('Description of the rule (optional)')),
              ),
              destCidr: v.pipe(
                v.string(),
                v.description(
                  "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                ),
              ),
              destPort: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  ),
                ),
              ),
              policy: v.pipe(
                v.picklist(['allow', 'deny']),
                v.description("'allow' or 'deny' traffic specified by this rule"),
              ),
              protocol: v.pipe(
                v.picklist(['any', 'icmp', 'icmp6', 'tcp', 'udp']),
                v.description(
                  "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                ),
              ),
              srcCidr: v.pipe(
                v.string(),
                v.description(
                  "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                ),
              ),
              srcPort: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  ),
                ),
              ),
              syslogEnabled: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                  ),
                ),
              ),
            }),
          ),
          v.description('An ordered array of the firewall rules (not including the default rule)'),
        ),
      ),
      syslogDefaultRule: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
          ),
        ),
      ),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdL7FirewallRules = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/l7FirewallRules',
    tags: ['MX L7 firewall'],
    summary: 'List the MX L7 firewall rules for an MX network',
    description: 'List the MX L7 firewall rules for an MX network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdL7FirewallRules = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/l7FirewallRules',
    tags: ['MX L7 firewall'],
    summary: 'Update the MX L7 firewall rules for an MX network',
    description: 'Update the MX L7 firewall rules for an MX network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      rules: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                policy: v.pipe(
                  v.literal('deny'),
                  v.description("'Deny' traffic specified by this rule"),
                ),
                type: v.pipe(
                  v.picklist(['application', 'applicationCategory', 'host', 'ipRange', 'port']),
                  v.description(
                    "Type of the L7 rule. One of: 'application', 'applicationCategory', 'host', 'port', 'ipRange'",
                  ),
                ),
                value: v.pipe(
                  v.string(),
                  v.description(
                    "The 'value' of what you want to block. Format of 'value' varies depending on type of the rule. The application categories and application ids can be retrieved from the the 'MX L7 application categories' endpoint. The countries follow the two-letter ISO 3166-1 alpha-2 format.",
                  ),
                ),
              }),
            ),
          ),
          v.description('An ordered array of the MX L7 firewall rules'),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdL7FirewallRulesApplicationCategories = os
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
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdLatencyStats = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/latencyStats',
    tags: ['Wireless health'],
    summary: 'Aggregated latency info for this network',
    description: 'Aggregated latency info for this network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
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
      band: v.optional(v.picklist(['2.4', '5'])),
      ssid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      vlan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      apTag: v.optional(v.string()),
      fields: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdMerakiAuthUsers = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/merakiAuthUsers',
    tags: ['Meraki auth users'],
    summary: 'List the splash or RADIUS users configured under Meraki Authentication for a network',
    description:
      'List the splash or RADIUS users configured under Meraki Authentication for a network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserId = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/merakiAuthUsers/{merakiAuthUserId}',
    tags: ['Meraki auth users'],
    summary: 'Return the Meraki Auth splash or RADIUS user',
    description: 'Return the Meraki Auth splash or RADIUS user',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), merakiAuthUserId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdOneToManyNatRules = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/oneToManyNatRules',
    tags: ['MX 1:Many NAT rules'],
    summary: 'Return the 1:Many NAT mapping rules for an MX network',
    description: 'Return the 1:Many NAT mapping rules for an MX network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdOneToManyNatRules = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/oneToManyNatRules',
    tags: ['MX 1:Many NAT rules'],
    summary: 'Set the 1:Many NAT mapping rules for an MX network',
    description: 'Set the 1:Many NAT mapping rules for an MX network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      rules: v.pipe(
        v.array(
          v.object({
            portRules: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    allowedIps: v.pipe(
                      v.array(v.string()),
                      v.description(
                        "Remote IP addresses or ranges that are permitted to access the internal resource via this port forwarding rule, or 'any'",
                      ),
                    ),
                    localIp: v.pipe(
                      v.string(),
                      v.description('Local IP address to which traffic will be forwarded'),
                    ),
                    localPort: v.pipe(
                      v.string(),
                      v.description(
                        'Destination port of the forwarded traffic that will be sent from the MX to the specified host on the LAN. If you simply wish to forward the traffic without translating the port, this should be the same as the Public port',
                      ),
                    ),
                    name: v.pipe(v.string(), v.description('A description of the rule')),
                    protocol: v.pipe(v.picklist(['tcp', 'udp']), v.description("'tcp' or 'udp'")),
                    publicPort: v.pipe(
                      v.string(),
                      v.description('Destination port of the traffic that is arriving on the WAN'),
                    ),
                  }),
                ),
              ),
              v.description('An array of associated forwarding rules'),
            ),
            publicIp: v.pipe(
              v.string(),
              v.description(
                'The IP address that will be used to access the internal resource from the WAN',
              ),
            ),
            uplink: v.pipe(
              v.picklist(['internet1', 'internet2']),
              v.description(
                "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2')",
              ),
            ),
          }),
        ),
        v.description('An array of 1:Many nat rules'),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdOneToOneNatRules = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/oneToOneNatRules',
    tags: ['MX 1:1 NAT rules'],
    summary: 'Return the 1:1 NAT mapping rules for an MX network',
    description: 'Return the 1:1 NAT mapping rules for an MX network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdOneToOneNatRules = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/oneToOneNatRules',
    tags: ['MX 1:1 NAT rules'],
    summary: 'Set the 1:1 NAT mapping rules for an MX network',
    description: 'Set the 1:1 NAT mapping rules for an MX network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      rules: v.pipe(
        v.array(
          v.object({
            allowedInbound: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      allowedIps: v.pipe(
                        v.array(v.string()),
                        v.description(
                          "An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges, or 'any'",
                        ),
                      ),
                      destinationPorts: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'An array of ports or port ranges that will be forwarded to the host on the LAN',
                        ),
                      ),
                      protocol: v.pipe(
                        v.picklist(['any', 'icmp-ping', 'tcp', 'udp']),
                        v.description(
                          "Either of the following: 'tcp', 'udp', 'icmp-ping' or 'any'",
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'The ports this mapping will provide access on, and the remote IPs that will be allowed access to the resource',
                ),
              ),
            ),
            lanIp: v.pipe(
              v.string(),
              v.description(
                'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
              ),
            ),
            name: v.optional(v.pipe(v.string(), v.description('A descriptive name for the rule'))),
            publicIp: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The IP address that will be used to access the internal resource from the WAN',
                ),
              ),
            ),
            uplink: v.optional(
              v.pipe(
                v.picklist(['internet1', 'internet2']),
                v.description(
                  "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2')",
                ),
              ),
            ),
          }),
        ),
        v.description('An array of 1:1 nat rules'),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdPiiPiiKeys = os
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
    v.object({
      networkId: v.string(),
      username: v.optional(v.string()),
      email: v.optional(v.string()),
      mac: v.optional(v.string()),
      serial: v.optional(v.string()),
      imei: v.optional(v.string()),
      bluetoothMac: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdPiiRequests = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/pii/requests',
    tags: ['PII'],
    summary: 'List the PII requests for this network or organization',
    description:
      'List the PII requests for this network or organization\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/requests\n```',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdPiiRequests = os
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
    v.object({
      networkId: v.string(),
      datasets: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The datasets related to the provided key that should be deleted. Only applies to "delete" requests. The value "all" will be expanded to all datasets applicable to this type. The datasets by applicable to each type are: mac (usage, events, traffic), email (users, loginAttempts), username (users, loginAttempts), bluetoothMac (client, connectivity), smDeviceId (device), smUserId (user)',
          ),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.string(),
          v.description('The email of a network user account. Only applies to "delete" requests.'),
        ),
      ),
      mac: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The MAC of a network client device. Applies to both "restrict processing" and "delete" requests.',
          ),
        ),
      ),
      smDeviceId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The sm_device_id of a Systems Manager device. The only way to "restrict processing" or "delete" a Systems Manager device. Must include "device" in the dataset for a "delete" request to destroy the device.',
          ),
        ),
      ),
      smUserId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The sm_user_id of a Systems Manager user. The only way to "restrict processing" or "delete" a Systems Manager user. Must include "user" in the dataset for a "delete" request to destroy the user.',
          ),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.picklist(['delete', 'restrict processing']),
          v.description('One of "delete" or "restrict processing"'),
        ),
      ),
      username: v.optional(
        v.pipe(
          v.string(),
          v.description('The username of a network log in. Only applies to "delete" requests.'),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdPiiRequestsRequestId = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/pii/requests/{requestId}',
    tags: ['PII'],
    summary: 'Return a PII request',
    description:
      'Return a PII request\n\n## ALTERNATE PATH\n\n```\n/organizations/{organizationId}/pii/requests/{requestId}\n```',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), requestId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNetworksNetworkIdPiiRequestsRequestId = os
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
  .input(v.object({ networkId: v.string(), requestId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdPiiSmDevicesForKey = os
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
    v.object({
      networkId: v.string(),
      username: v.optional(v.string()),
      email: v.optional(v.string()),
      mac: v.optional(v.string()),
      serial: v.optional(v.string()),
      imei: v.optional(v.string()),
      bluetoothMac: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdPiiSmOwnersForKey = os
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
    v.object({
      networkId: v.string(),
      username: v.optional(v.string()),
      email: v.optional(v.string()),
      mac: v.optional(v.string()),
      serial: v.optional(v.string()),
      imei: v.optional(v.string()),
      bluetoothMac: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdPortForwardingRules = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/portForwardingRules',
    tags: ['MX port forwarding rules'],
    summary: 'Return the port forwarding rules for an MX network',
    description: 'Return the port forwarding rules for an MX network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdPortForwardingRules = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/portForwardingRules',
    tags: ['MX port forwarding rules'],
    summary: 'Update the port forwarding rules for an MX network',
    description: 'Update the port forwarding rules for an MX network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      rules: v.pipe(
        v.array(
          v.object({
            allowedIps: v.pipe(
              v.array(v.string()),
              v.description(
                'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges (or any)',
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
            name: v.optional(v.pipe(v.string(), v.description('A descriptive name for the rule'))),
            protocol: v.pipe(v.picklist(['tcp', 'udp']), v.description('TCP or UDP')),
            publicPort: v.pipe(
              v.string(),
              v.description('A port or port ranges that will be forwarded to the host on the LAN'),
            ),
            uplink: v.optional(
              v.pipe(
                v.picklist(['both', 'internet1', 'internet2']),
                v.description(
                  "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2' or 'both')",
                ),
              ),
            ),
          }),
        ),
        v.description('An array of port forwarding params'),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSecurityIntrusionSettings = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/security/intrusionSettings',
    tags: ['Intrusion settings'],
    summary: 'Returns all supported intrusion settings for an MX network',
    description: 'Returns all supported intrusion settings for an MX network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSecurityIntrusionSettings = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/security/intrusionSettings',
    tags: ['Intrusion settings'],
    summary: 'Set the supported intrusion settings for an MX network',
    description: 'Set the supported intrusion settings for an MX network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      idsRulesets: v.optional(
        v.pipe(
          v.picklist(['balanced', 'connectivity', 'security']),
          v.description(
            "Set the detection ruleset 'connectivity'/'balanced'/'security' (optional - omitting will leave current config unchanged). Default value is 'balanced' if none currently saved",
          ),
        ),
      ),
      mode: v.optional(
        v.pipe(
          v.picklist(['detection', 'disabled', 'prevention']),
          v.description(
            "Set mode to 'disabled'/'detection'/'prevention' (optional - omitting will leave current config unchanged)",
          ),
        ),
      ),
      protectedNetworks: v.optional(
        v.pipe(
          v.partial(
            v.object({
              excludedCidr: v.pipe(
                v.array(v.string()),
                v.description(
                  "list of IP addresses or subnets being excluded from protection (required if 'useDefault' is false)",
                ),
              ),
              includedCidr: v.pipe(
                v.array(v.string()),
                v.description(
                  "list of IP addresses or subnets being protected (required if 'useDefault' is false)",
                ),
              ),
              useDefault: v.pipe(
                v.boolean(),
                v.description(
                  'true/false whether to use special IPv4 addresses: https://tools.ietf.org/html/rfc5735 (required). Default value is true if none currently saved',
                ),
              ),
            }),
          ),
          v.description(
            "Set the included/excluded networks from the intrusion engine (optional - omitting will leave current config unchanged). This is available only in 'passthrough' mode",
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSecurityMalwareSettings = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/security/malwareSettings',
    tags: ['Malware settings'],
    summary: 'Returns all supported malware settings for an MX network',
    description: 'Returns all supported malware settings for an MX network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSecurityMalwareSettings = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/security/malwareSettings',
    tags: ['Malware settings'],
    summary: 'Set the supported malware settings for an MX network',
    description: 'Set the supported malware settings for an MX network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      allowedFiles: v.optional(
        v.pipe(
          v.array(
            v.object({
              comment: v.pipe(v.string(), v.description('Comment about the allowed entity')),
              sha256: v.pipe(v.string(), v.description('The file sha256 hash to allow')),
            }),
          ),
          v.description(
            'The sha256 digests of files that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
          ),
        ),
      ),
      allowedUrls: v.optional(
        v.pipe(
          v.array(
            v.object({
              comment: v.pipe(v.string(), v.description('Comment about the allowed entity')),
              url: v.pipe(v.string(), v.description('The url to allow')),
            }),
          ),
          v.description(
            'The urls that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
          ),
        ),
      ),
      mode: v.pipe(
        v.picklist(['disabled', 'enabled']),
        v.description("Set mode to 'enabled' to enable malware prevention, otherwise 'disabled'"),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSecurityEvents = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/securityEvents',
    tags: ['Security events'],
    summary: 'List the security events (intrusion detection only) for a network',
    description: 'List the security events (intrusion detection only) for a network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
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
      perPage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      startingAfter: v.optional(v.string()),
      endingBefore: v.optional(v.string()),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSiteToSiteVpn = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/siteToSiteVpn',
    tags: ['Networks'],
    summary: 'Return the site-to-site VPN settings of a network',
    description: 'Return the site-to-site VPN settings of a network. Only valid for MX networks.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSiteToSiteVpn = os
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
    v.object({
      networkId: v.string(),
      hubs: v.optional(
        v.pipe(
          v.array(
            v.object({
              hubId: v.pipe(v.string(), v.description('The network ID of the hub.')),
              useDefaultRoute: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    "Only valid in 'spoke' mode. Indicates whether default route traffic should be sent to this hub.",
                  ),
                ),
              ),
            }),
          ),
          v.description(
            'The list of VPN hubs, in order of preference. In spoke mode, at least 1 hub is required.',
          ),
        ),
      ),
      mode: v.pipe(
        v.picklist(['hub', 'none', 'spoke']),
        v.description("The site-to-site VPN mode. Can be one of 'none', 'spoke' or 'hub'"),
      ),
      subnets: v.optional(
        v.pipe(
          v.array(
            v.object({
              localSubnet: v.pipe(
                v.string(),
                v.description('The CIDR notation subnet used within the VPN'),
              ),
              useVpn: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Indicates the presence of the subnet in the VPN'),
                ),
              ),
            }),
          ),
          v.description('The list of subnets and their VPN presence.'),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdSmBypassActivationLockAttempts = os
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
    v.object({
      networkId: v.string(),
      ids: v.pipe(
        v.array(v.string()),
        v.description('The ids of the devices to attempt activation lock bypass.'),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptId = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/sm/bypassActivationLockAttempts/{attemptId}',
    tags: ['SM'],
    summary: 'Bypass activation lock attempt status',
    description: 'Bypass activation lock attempt status',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), attemptId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSmDeviceFields = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/sm/device/fields',
    tags: ['SM'],
    summary: 'Modify the fields of a device',
    description: 'Modify the fields of a device',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      deviceFields: v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('New name for the device')),
            notes: v.pipe(v.string(), v.description('New notes for the device')),
          }),
        ),
        v.description('The new fields of the device. Each field of this object is optional.'),
      ),
      id: v.optional(v.pipe(v.string(), v.description('The id of the device to be modified.'))),
      serial: v.optional(
        v.pipe(v.string(), v.description('The serial of the device to be modified.')),
      ),
      wifiMac: v.optional(
        v.pipe(v.string(), v.description('The wifiMac of the device to be modified.')),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSmDeviceWipe = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/sm/device/wipe',
    tags: ['SM'],
    summary: 'Wipe a device',
    description: 'Wipe a device',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      id: v.optional(v.pipe(v.string(), v.description('The id of the device to be wiped.'))),
      pin: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The pin number (a six digit value) for wiping a macOS device. Required only for macOS devices.',
          ),
        ),
      ),
      serial: v.optional(
        v.pipe(v.string(), v.description('The serial of the device to be wiped.')),
      ),
      wifiMac: v.optional(
        v.pipe(v.string(), v.description('The wifiMac of the device to be wiped.')),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdSmDeviceDeviceIdRefreshDetails = os
  .route({
    method: 'POST',
    path: '/networks/{networkId}/sm/device/{deviceId}/refreshDetails',
    tags: ['SM'],
    summary: 'Refresh the details of a device',
    description: 'Refresh the details of a device',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), deviceId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSmDevices = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/sm/devices',
    tags: ['SM'],
    summary: 'List the devices enrolled in an SM network with various specified fields and filters',
    description:
      'List the devices enrolled in an SM network with various specified fields and filters',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      fields: v.optional(v.string()),
      wifiMacs: v.optional(v.string()),
      serials: v.optional(v.string()),
      ids: v.optional(v.string()),
      scope: v.optional(v.string()),
      batchSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      batchToken: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSmDevicesCheckin = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/sm/devices/checkin',
    tags: ['SM'],
    summary: 'Force check-in a set of devices',
    description: 'Force check-in a set of devices',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      ids: v.optional(
        v.pipe(v.string(), v.description('The ids of the devices to be checked-in.')),
      ),
      scope: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be checked-in.',
          ),
        ),
      ),
      serials: v.optional(
        v.pipe(v.string(), v.description('The serials of the devices to be checked-in.')),
      ),
      wifiMacs: v.optional(
        v.pipe(v.string(), v.description('The wifiMacs of the devices to be checked-in.')),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSmDevicesTags = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/sm/devices/tags',
    tags: ['SM'],
    summary: 'Add, delete, or update the tags of a set of devices',
    description: 'Add, delete, or update the tags of a set of devices',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      ids: v.optional(v.pipe(v.string(), v.description('The ids of the devices to be modified.'))),
      scope: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be modified.',
          ),
        ),
      ),
      serials: v.optional(
        v.pipe(v.string(), v.description('The serials of the devices to be modified.')),
      ),
      tags: v.pipe(v.string(), v.description('The tags to be added, deleted, or updated.')),
      updateAction: v.pipe(
        v.string(),
        v.description(
          'One of add, delete, or update. Only devices that have been modified will be returned.',
        ),
      ),
      wifiMacs: v.optional(
        v.pipe(v.string(), v.description('The wifiMacs of the devices to be modified.')),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdSmDevicesDeviceIdUnenroll = os
  .route({
    method: 'POST',
    path: '/networks/{networkId}/sm/devices/{deviceId}/unenroll',
    tags: ['SM'],
    summary: 'Unenroll a device',
    description: 'Unenroll a device',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), deviceId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSmProfiles = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/sm/profiles',
    tags: ['SM'],
    summary: 'List all the profiles in the network',
    description: 'List all the profiles in the network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSmTargetGroups = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/sm/targetGroups',
    tags: ['Named tag scope'],
    summary: 'List the target groups in this network',
    description: 'List the target groups in this network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      withDetails: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdSmTargetGroups = os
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
    v.object({
      networkId: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('The name of this target group'))),
      scope: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSmTargetGroupsTargetGroupId = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/sm/targetGroups/{targetGroupId}',
    tags: ['Named tag scope'],
    summary: 'Return a target group',
    description: 'Return a target group',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      targetGroupId: v.string(),
      withDetails: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSmTargetGroupsTargetGroupId = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/sm/targetGroups/{targetGroupId}',
    tags: ['Named tag scope'],
    summary: 'Update a target group',
    description: 'Update a target group',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      targetGroupId: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('The name of this target group'))),
      scope: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNetworksNetworkIdSmTargetGroupsTargetGroupId = os
  .route({
    method: 'DELETE',
    path: '/networks/{networkId}/sm/targetGroups/{targetGroupId}',
    tags: ['Named tag scope'],
    summary: 'Delete a target group from a network',
    description: 'Delete a target group from a network',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), targetGroupId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSmUserUserIdDeviceProfiles = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/sm/user/{userId}/deviceProfiles',
    tags: ['SM'],
    summary: 'Get the profiles associated with a user',
    description: 'Get the profiles associated with a user',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), userId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSmUserUserIdSoftwares = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/sm/user/{userId}/softwares',
    tags: ['SM'],
    summary: 'Get a list of softwares associated with a user',
    description: 'Get a list of softwares associated with a user',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), userId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSmUsers = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/sm/users',
    tags: ['SM'],
    summary: 'List the owners in an SM network with various specified fields and filters',
    description: 'List the owners in an SM network with various specified fields and filters',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      ids: v.optional(v.string()),
      usernames: v.optional(v.string()),
      emails: v.optional(v.string()),
      scope: v.optional(v.string()),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSmDeviceIdCellularUsageHistory = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/sm/{deviceId}/cellularUsageHistory',
    tags: ['SM'],
    summary: "Return the client's daily cellular data usage history",
    description:
      "Return the client's daily cellular data usage history. Usage data is in kilobytes.",
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), deviceId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSmDeviceIdCerts = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/sm/{deviceId}/certs',
    tags: ['SM'],
    summary: 'List the certs on a device',
    description: 'List the certs on a device',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), deviceId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSmDeviceIdDeviceProfiles = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/sm/{deviceId}/deviceProfiles',
    tags: ['SM'],
    summary: 'Get the profiles associated with a device',
    description: 'Get the profiles associated with a device',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), deviceId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSmDeviceIdNetworkAdapters = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/sm/{deviceId}/networkAdapters',
    tags: ['SM'],
    summary: 'List the network adapters of a device',
    description: 'List the network adapters of a device',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), deviceId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSmDeviceIdRestrictions = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/sm/{deviceId}/restrictions',
    tags: ['SM'],
    summary: 'List the restrictions on a device',
    description: 'List the restrictions on a device',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), deviceId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSmDeviceIdSecurityCenters = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/sm/{deviceId}/securityCenters',
    tags: ['SM'],
    summary: 'List the security centers on a device',
    description: 'List the security centers on a device',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), deviceId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSmDeviceIdSoftwares = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/sm/{deviceId}/softwares',
    tags: ['SM'],
    summary: 'Get a list of softwares associated with a device',
    description: 'Get a list of softwares associated with a device',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), deviceId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSmDeviceIdWlanLists = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/sm/{deviceId}/wlanLists',
    tags: ['SM'],
    summary: 'List the saved SSID names on a device',
    description: 'List the saved SSID names on a device',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), deviceId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSnmpSettings = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/snmpSettings',
    tags: ['SNMP settings'],
    summary: 'Return the SNMP settings for a network',
    description: 'Return the SNMP settings for a network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSplashLoginAttempts = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/splashLoginAttempts',
    tags: ['Splash login attempts'],
    summary: 'List the splash login attempts for a network',
    description: 'List the splash login attempts for a network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      ssidNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(8),
            v.literal(9),
            v.literal(10),
            v.literal(11),
            v.literal(12),
            v.literal(13),
            v.literal(14),
          ]),
        ),
      ),
      loginIdentifier: v.optional(v.string()),
      timespan: v.optional(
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
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdSplit = os
  .route({
    method: 'POST',
    path: '/networks/{networkId}/split',
    tags: ['Networks'],
    summary: 'Split a combined network into individual networks for each type of device',
    description: 'Split a combined network into individual networks for each type of device',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSsids = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/ssids',
    tags: ['SSIDs'],
    summary: 'List the SSIDs in a network',
    description:
      'List the SSIDs in a network. Supports networks with access points or wireless-enabled security appliances and teleworker gateways.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSsidsNumber = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/ssids/{number}',
    tags: ['SSIDs'],
    summary: 'Return a single SSID',
    description: 'Return a single SSID',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), number: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSsidsNumber = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/ssids/{number}',
    tags: ['SSIDs'],
    summary: 'Update the attributes of an SSID',
    description: 'Update the attributes of an SSID',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      number: v.string(),
      apTagsAndVlanIds: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                tags: v.pipe(v.string(), v.description('Comma-separated list of AP tags')),
                vlanId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Numerical identifier that is assigned to the VLAN'),
                ),
              }),
            ),
          ),
          v.description(
            "The list of tags and VLAN IDs used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
          ),
        ),
      ),
      authMode: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description(
            "The association control method for the SSID ('open', 'open-enhanced', 'psk', 'open-with-radius', 'open-with-nac', '8021x-meraki', '8021x-nac', '8021x-radius', '8021x-google', '8021x-localradius', 'ipsk-with-radius' or 'ipsk-without-radius')",
          ),
        ),
      ),
      availabilityTags: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Accepts a list of tags for this SSID. If availableOnAllAps is false, then the SSID will only be broadcast by APs with tags matching any of the tags in this list.',
          ),
        ),
      ),
      availableOnAllAps: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Boolean indicating whether all APs should broadcast the SSID or if it should be restricted to APs matching any availability tags. Can only be false if the SSID has availability tags.',
          ),
        ),
      ),
      bandSelection: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The client-serving radio frequencies of this SSID in the default indoor RF profile. ('Dual band operation', '5 GHz band only' or 'Dual band operation with Band Steering')",
          ),
        ),
      ),
      concentratorNetworkId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The concentrator to use when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'.",
          ),
        ),
      ),
      defaultVlanId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The default VLAN ID used for 'all other APs'. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
          ),
        ),
      ),
      disassociateClientsOnVpnFailover: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Disassociate clients when 'VPN' concentrator failover occurs in order to trigger clients to re-associate and generate new DHCP requests. This param is only valid if ipAssignmentMode is 'VPN'.",
          ),
        ),
      ),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Whether or not the SSID is enabled'))),
      encryptionMode: v.optional(
        v.pipe(
          v.picklist(['wep', 'wpa']),
          v.description(
            "The psk encryption mode for the SSID ('wep' or 'wpa'). This param is only valid if the authMode is 'psk'",
          ),
        ),
      ),
      enterpriseAdminAccess: v.optional(
        v.pipe(
          v.picklist(['access disabled', 'access enabled']),
          v.description(
            "Whether or not an SSID is accessible by 'enterprise' administrators ('access disabled' or 'access enabled')",
          ),
        ),
      ),
      ipAssignmentMode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The client IP assignment mode ('NAT mode', 'Bridge mode', 'Layer 3 roaming', 'Ethernet over GRE', 'Layer 3 roaming with a concentrator' or 'VPN')",
          ),
        ),
      ),
      lanIsolationEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Boolean indicating whether Layer 2 LAN isolation should be enabled or disabled. Only configurable when ipAssignmentMode is 'Bridge mode'.",
          ),
        ),
      ),
      minBitrate: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "The minimum bitrate in Mbps of this SSID in the default indoor RF profile. ('1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54')",
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name of the SSID'))),
      perClientBandwidthLimitDown: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The download bandwidth limit in Kbps. (0 represents no limit.)'),
        ),
      ),
      perClientBandwidthLimitUp: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The upload bandwidth limit in Kbps. (0 represents no limit.)'),
        ),
      ),
      psk: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The passkey for the SSID. This param is only valid if the authMode is 'psk'",
          ),
        ),
      ),
      radiusAccountingEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Whether or not RADIUS accounting is enabled. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
          ),
        ),
      ),
      radiusAccountingServers: v.optional(
        v.pipe(
          v.array(
            v.object({
              host: v.pipe(
                v.string(),
                v.description('IP address to which the APs will send RADIUS accounting messages'),
              ),
              port: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Port on the RADIUS server that is listening for accounting messages',
                  ),
                ),
              ),
              secret: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Shared key used to authenticate messages between the APs and RADIUS server',
                  ),
                ),
              ),
            }),
          ),
          v.description(
            "The RADIUS accounting 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius' and radiusAccountingEnabled is 'true'",
          ),
        ),
      ),
      radiusAttributeForGroupPolicies: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Specify the RADIUS attribute used to look up group policies ('Filter-Id', 'Reply-Message', 'Airespace-ACL-Name' or 'Aruba-User-Role'). Access points must receive this attribute in the RADIUS Access-Accept message",
          ),
        ),
      ),
      radiusCoaEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If true, Meraki devices will act as a RADIUS Dynamic Authorization Server and will respond to RADIUS Change-of-Authorization and Disconnect messages sent by the RADIUS server.',
          ),
        ),
      ),
      radiusFailoverPolicy: v.optional(
        v.pipe(
          v.picklist(['Allow access', 'Deny access']),
          v.description(
            "This policy determines how authentication requests should be handled in the event that all of the configured RADIUS servers are unreachable ('Deny access' or 'Allow access')",
          ),
        ),
      ),
      radiusLoadBalancingPolicy: v.optional(
        v.pipe(
          v.picklist(['Round robin', 'Strict priority order']),
          v.description(
            "This policy determines which RADIUS server will be contacted first in an authentication attempt and the ordering of any necessary retry attempts ('Strict priority order' or 'Round robin')",
          ),
        ),
      ),
      radiusOverride: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "If true, the RADIUS response can override VLAN tag. This is not valid when ipAssignmentMode is 'NAT mode'.",
          ),
        ),
      ),
      radiusServers: v.optional(
        v.pipe(
          v.array(
            v.object({
              host: v.pipe(v.string(), v.description('IP address of your RADIUS server')),
              port: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('UDP port the RADIUS server listens on for Access-requests'),
                ),
              ),
              secret: v.optional(v.pipe(v.string(), v.description('RADIUS client shared secret'))),
            }),
          ),
          v.description(
            "The RADIUS 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
          ),
        ),
      ),
      secondaryConcentratorNetworkId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The secondary concentrator to use when the ipAssignmentMode is 'VPN'. If configured, the APs will switch to using this concentrator if the primary concentrator is unreachable. This param is optional. ('disabled' represents no secondary concentrator.)",
          ),
        ),
      ),
      splashPage: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description(
            "The type of splash page for the SSID ('None', 'Click-through splash page', 'Billing', 'Password-protected with Meraki RADIUS', 'Password-protected with custom RADIUS', 'Password-protected with Active Directory', 'Password-protected with LDAP', 'SMS authentication', 'Systems Manager Sentry', 'Facebook Wi-Fi', 'Google OAuth', 'Sponsored guest', 'Cisco ISE' or 'Google Apps domain'). This attribute is not supported for template children.",
          ),
        ),
      ),
      useVlanTagging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Whether or not traffic should be directed to use specific VLANs. This param is only valid if the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
          ),
        ),
      ),
      visible: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Boolean indicating whether APs should advertise or hide this SSID. APs will only broadcast this SSID if set to true',
          ),
        ),
      ),
      vlanId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The VLAN ID used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'",
          ),
        ),
      ),
      walledGardenEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Allow access to a configurable list of IP ranges, which users may access prior to sign-on.',
          ),
        ),
      ),
      walledGardenRanges: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Specify your walled garden by entering space-separated addresses, ranges using CIDR notation, domain names, and domain wildcards (e.g. 192.168.1.1/24 192.168.37.10/32 www.yahoo.com *.google.com). Meraki's splash page is automatically included in your walled garden.",
          ),
        ),
      ),
      wpaEncryptionMode: v.optional(
        v.pipe(
          v.picklist([
            'WPA1 and WPA2',
            'WPA1 only',
            'WPA2 only',
            'WPA3 Transition Mode',
            'WPA3 only',
          ]),
          v.description(
            "The types of WPA encryption. ('WPA1 only', 'WPA1 and WPA2', 'WPA2 only', 'WPA3 Transition Mode' or 'WPA3 only')",
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSsidsNumberL3FirewallRules = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/ssids/{number}/l3FirewallRules',
    tags: ['MR L3 firewall'],
    summary: 'Return the L3 firewall rules for an SSID on an MR network',
    description: 'Return the L3 firewall rules for an SSID on an MR network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), number: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSsidsNumberL3FirewallRules = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/ssids/{number}/l3FirewallRules',
    tags: ['MR L3 firewall'],
    summary: 'Update the L3 firewall rules of an SSID on an MR network',
    description: 'Update the L3 firewall rules of an SSID on an MR network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      number: v.string(),
      allowLanAccess: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Allow wireless client access to local LAN (boolean value - true allows access and false denies access) (optional)',
          ),
        ),
      ),
      rules: v.optional(
        v.pipe(
          v.array(
            v.object({
              comment: v.optional(
                v.pipe(v.string(), v.description('Description of the rule (optional)')),
              ),
              destCidr: v.pipe(
                v.string(),
                v.description(
                  "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                ),
              ),
              destPort: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  ),
                ),
              ),
              policy: v.pipe(
                v.picklist(['allow', 'deny']),
                v.description("'allow' or 'deny' traffic specified by this rule"),
              ),
              protocol: v.pipe(
                v.picklist(['any', 'icmp', 'icmp6', 'tcp', 'udp']),
                v.description(
                  "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                ),
              ),
            }),
          ),
          v.description(
            'An ordered array of the firewall rules for this SSID (not including the local LAN access rule or the default rule)',
          ),
        ),
      ),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSsidsNumberSplashSettings = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/ssids/{number}/splashSettings',
    tags: ['Splash settings'],
    summary: 'Display the splash page settings for the given SSID',
    description: 'Display the splash page settings for the given SSID',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), number: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSsidsNumberSplashSettings = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/ssids/{number}/splashSettings',
    tags: ['Splash settings'],
    summary: 'Modify the splash page settings for the given SSID',
    description: 'Modify the splash page settings for the given SSID',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      number: v.string(),
      splashUrl: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "[optional] The custom splash URL of the click-through splash page. Note that the URL can be configured without necessarily being used. In order to enable the custom URL, see 'useSplashUrl'",
          ),
        ),
      ),
      useSplashUrl: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "[optional] Boolean indicating whether the user will be redirected to the custom splash url. A custom splash URL must be set if this is true. Note that depending on your SSID's access control settings, it may not be possible to use the custom splash URL.",
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdStaticRoutes = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/staticRoutes',
    tags: ['MX static routes'],
    summary: 'List the static routes for an MX or teleworker network',
    description: 'List the static routes for an MX or teleworker network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdStaticRoutes = os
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
    v.object({
      networkId: v.string(),
      gatewayIp: v.pipe(v.string(), v.description('The gateway IP (next hop) of the static route')),
      name: v.pipe(v.string(), v.description('The name of the new static route')),
      subnet: v.pipe(v.string(), v.description('The subnet of the static route')),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdStaticRoutesStaticRouteId = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/staticRoutes/{staticRouteId}',
    tags: ['MX static routes'],
    summary: 'Return a static route for an MX or teleworker network',
    description: 'Return a static route for an MX or teleworker network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), staticRouteId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdStaticRoutesStaticRouteId = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/staticRoutes/{staticRouteId}',
    tags: ['MX static routes'],
    summary: 'Update a static route for an MX or teleworker network',
    description: 'Update a static route for an MX or teleworker network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      staticRouteId: v.string(),
      enabled: v.optional(
        v.pipe(v.boolean(), v.description('The enabled state of the static route')),
      ),
      fixedIpAssignments: v.optional(
        v.pipe(
          v.partial(v.object({})),
          v.description(
            'The DHCP fixed IP assignments on the static route. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
          ),
        ),
      ),
      gatewayIp: v.optional(
        v.pipe(v.string(), v.description('The gateway IP (next hop) of the static route')),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name of the static route'))),
      reservedIpRanges: v.optional(
        v.pipe(
          v.array(
            v.object({
              comment: v.pipe(v.string(), v.description('A text comment for the reserved range')),
              end: v.pipe(v.string(), v.description('The last IP in the reserved range')),
              start: v.pipe(v.string(), v.description('The first IP in the reserved range')),
            }),
          ),
          v.description('The DHCP reserved IP ranges on the static route'),
        ),
      ),
      subnet: v.optional(v.pipe(v.string(), v.description('The subnet of the static route'))),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNetworksNetworkIdStaticRoutesStaticRouteId = os
  .route({
    method: 'DELETE',
    path: '/networks/{networkId}/staticRoutes/{staticRouteId}',
    tags: ['MX static routes'],
    summary: 'Delete a static route from an MX or teleworker network',
    description: 'Delete a static route from an MX or teleworker network',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), staticRouteId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdSwapWarmSpare = os
  .route({
    method: 'POST',
    path: '/networks/{networkId}/swapWarmSpare',
    tags: ['MX warm spare settings'],
    summary: 'Swap MX primary and warm spare appliances',
    description: 'Swap MX primary and warm spare appliances',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSwitchLinkAggregations = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/switch/linkAggregations',
    tags: ['Link aggregations'],
    summary: 'List link aggregation groups',
    description: 'List link aggregation groups',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdSwitchLinkAggregations = os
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
    v.object({
      networkId: v.string(),
      switchPorts: v.optional(
        v.pipe(
          v.array(
            v.object({
              portId: v.pipe(
                v.string(),
                v.description(
                  'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                ),
              ),
              serial: v.pipe(v.string(), v.description('Serial number of the switch.')),
            }),
          ),
          v.description(
            'Array of switch or stack ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          ),
        ),
      ),
      switchProfilePorts: v.optional(
        v.pipe(
          v.array(
            v.object({
              portId: v.pipe(
                v.string(),
                v.description(
                  'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                ),
              ),
              profile: v.pipe(v.string(), v.description('Profile identifier.')),
            }),
          ),
          v.description(
            'Array of switch profile ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSwitchLinkAggregationsLinkAggregationId = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/switch/linkAggregations/{linkAggregationId}',
    tags: ['Link aggregations'],
    summary: 'Update a link aggregation group',
    description: 'Update a link aggregation group',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      linkAggregationId: v.string(),
      switchPorts: v.optional(
        v.pipe(
          v.array(
            v.object({
              portId: v.pipe(
                v.string(),
                v.description(
                  'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                ),
              ),
              serial: v.pipe(v.string(), v.description('Serial number of the switch.')),
            }),
          ),
          v.description(
            'Array of switch or stack ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          ),
        ),
      ),
      switchProfilePorts: v.optional(
        v.pipe(
          v.array(
            v.object({
              portId: v.pipe(
                v.string(),
                v.description(
                  'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                ),
              ),
              profile: v.pipe(v.string(), v.description('Profile identifier.')),
            }),
          ),
          v.description(
            'Array of switch profile ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNetworksNetworkIdSwitchLinkAggregationsLinkAggregationId = os
  .route({
    method: 'DELETE',
    path: '/networks/{networkId}/switch/linkAggregations/{linkAggregationId}',
    tags: ['Link aggregations'],
    summary: 'Split a link aggregation group into separate ports',
    description: 'Split a link aggregation group into separate ports',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), linkAggregationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSwitchPortSchedules = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/switch/portSchedules',
    tags: ['Switch port schedules'],
    summary: 'List switch port schedules',
    description: 'List switch port schedules',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdSwitchPortSchedules = os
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
    v.object({
      networkId: v.string(),
      name: v.pipe(v.string(), v.description('The name for your port schedule. Required')),
      portSchedule: v.optional(
        v.pipe(
          v.partial(
            v.object({
              friday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Friday.'),
              ),
              monday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Monday.'),
              ),
              saturday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Saturday.'),
              ),
              sunday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Sunday.'),
              ),
              thursday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Thursday.'),
              ),
              tuesday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Tuesday.'),
              ),
              wednesday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Wednesday.'),
              ),
            }),
          ),
          v.description(
            "    The schedule for switch port scheduling. Schedules are applied to days of the week.\n    When it's empty, default schedule with all days of a week are configured.\n    Any unspecified day in the schedule is added as a default schedule configuration of the day.\n",
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSwitchPortSchedulesPortScheduleId = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/switch/portSchedules/{portScheduleId}',
    tags: ['Switch port schedules'],
    summary: 'Update a switch port schedule',
    description: 'Update a switch port schedule',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      portScheduleId: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('The name for your port schedule.'))),
      portSchedule: v.optional(
        v.pipe(
          v.partial(
            v.object({
              friday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Friday.'),
              ),
              monday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Monday.'),
              ),
              saturday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Saturday.'),
              ),
              sunday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Sunday.'),
              ),
              thursday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Thursday.'),
              ),
              tuesday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Tuesday.'),
              ),
              wednesday: v.pipe(
                v.partial(
                  v.object({
                    active: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                      ),
                    ),
                    from: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                    to: v.pipe(
                      v.string(),
                      v.description(
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                      ),
                    ),
                  }),
                ),
                v.description('The schedule object for Wednesday.'),
              ),
            }),
          ),
          v.description(
            "    The schedule for switch port scheduling. Schedules are applied to days of the week.\n    When it's empty, default schedule with all days of a week are configured.\n    Any unspecified day in the schedule is added as a default schedule configuration of the day.\n",
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNetworksNetworkIdSwitchPortSchedulesPortScheduleId = os
  .route({
    method: 'DELETE',
    path: '/networks/{networkId}/switch/portSchedules/{portScheduleId}',
    tags: ['Switch port schedules'],
    summary: 'Delete a switch port schedule',
    description: 'Delete a switch port schedule',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), portScheduleId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSwitchSettings = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/switch/settings',
    tags: ['Switch settings'],
    summary: 'Returns the switch network settings',
    description: 'Returns the switch network settings',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSwitchSettings = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/switch/settings',
    tags: ['Switch settings'],
    summary: 'Update switch network settings',
    description: 'Update switch network settings',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      powerExceptions: v.optional(
        v.pipe(
          v.array(
            v.object({
              powerType: v.pipe(
                v.picklist(['combined', 'redundant', 'useNetworkSetting']),
                v.description('Per switch exception (combined, redundant, useNetworkSetting)'),
              ),
              serial: v.pipe(v.string(), v.description('Serial number of the switch')),
            }),
          ),
          v.description('Exceptions on a per switch basis to "useCombinedPower"'),
        ),
      ),
      useCombinedPower: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'The use Combined Power as the default behavior of secondary power supplies on supported devices.',
          ),
        ),
      ),
      vlan: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Management VLAN'))),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSwitchSettingsMtu = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/switch/settings/mtu',
    tags: ['Switch settings'],
    summary: 'Return the MTU configuration',
    description: 'Return the MTU configuration',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSwitchSettingsMtu = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/switch/settings/mtu',
    tags: ['Switch settings'],
    summary: 'Update the MTU configuration',
    description: 'Update the MTU configuration',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      defaultMtuSize: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('MTU size for the entire network. Default value is 9578.'),
        ),
      ),
      overrides: v.optional(
        v.pipe(
          v.array(
            v.object({
              mtuSize: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('MTU size for the switches or switch profiles.'),
              ),
              switchProfiles: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description(
                    'List of switch profile IDs. Applicable only for template network.',
                  ),
                ),
              ),
              switches: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description('List of switch serials. Applicable only for switch network.'),
                ),
              ),
            }),
          ),
          v.description(
            'Override MTU size for individual switches or switch profiles. An empty array will clear overrides.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSwitchSettingsMulticast = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/switch/settings/multicast',
    tags: ['Switch settings'],
    summary: 'Return multicast settings for a network',
    description: 'Return multicast settings for a network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSwitchSettingsMulticast = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/switch/settings/multicast',
    tags: ['Switch settings'],
    summary: 'Update multicast settings for a network',
    description: 'Update multicast settings for a network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      defaultSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              floodUnknownMulticastTrafficEnabled: v.pipe(
                v.boolean(),
                v.description('Flood unknown multicast traffic setting for entire network'),
              ),
              igmpSnoopingEnabled: v.pipe(
                v.boolean(),
                v.description('IGMP snooping setting for entire network'),
              ),
            }),
          ),
          v.description(
            'Default multicast setting for entire network. IGMP snooping and Flood unknown multicast traffic settings are enabled by default.',
          ),
        ),
      ),
      overrides: v.optional(
        v.pipe(
          v.array(
            v.object({
              floodUnknownMulticastTrafficEnabled: v.pipe(
                v.boolean(),
                v.description(
                  'Flood unknown multicast traffic setting for switches, switch stacks or switch profiles',
                ),
              ),
              igmpSnoopingEnabled: v.pipe(
                v.boolean(),
                v.description(
                  'IGMP snooping setting for switches, switch stacks or switch profiles',
                ),
              ),
              stacks: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description('List of switch stack ids for non-template network'),
                ),
              ),
              switchProfiles: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description('List of switch profiles ids for template network'),
                ),
              ),
              switches: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description('List of switch serials for non-template network'),
                ),
              ),
            }),
          ),
          v.description(
            'Array of paired switches/stacks/profiles and corresponding multicast settings. An empty array will clear the multicast settings.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSwitchSettingsQosRules = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/switch/settings/qosRules',
    tags: ['Switch settings'],
    summary: 'List quality of service rules',
    description: 'List quality of service rules',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdSwitchSettingsQosRules = os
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
    v.object({
      networkId: v.string(),
      dscp: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('DSCP tag. Set this to -1 to trust incoming DSCP. Default value is 0'),
        ),
      ),
      dstPort: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
          ),
        ),
      ),
      dstPortRange: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
          ),
        ),
      ),
      protocol: v.optional(
        v.pipe(
          v.picklist(['ANY', 'TCP', 'UDP']),
          v.description(
            'The protocol of the incoming packet. Can be one of "ANY", "TCP" or "UDP". Default value is "ANY"',
          ),
        ),
      ),
      srcPort: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
          ),
        ),
      ),
      srcPortRange: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
          ),
        ),
      ),
      vlan: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The VLAN of the incoming packet. A null value will match any VLAN.'),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSwitchSettingsQosRulesOrder = os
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
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSwitchSettingsQosRulesOrder = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/switch/settings/qosRules/order',
    tags: ['Switch settings'],
    summary: 'Update the order in which the rules should be processed by the switch',
    description: 'Update the order in which the rules should be processed by the switch',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      ruleIds: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of quality of service rule IDs arranged in order in which they should be processed by the switch.',
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSwitchSettingsQosRulesQosRuleId = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/switch/settings/qosRules/{qosRuleId}',
    tags: ['Switch settings'],
    summary: 'Return a quality of service rule',
    description: 'Return a quality of service rule',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), qosRuleId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSwitchSettingsQosRulesQosRuleId = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/switch/settings/qosRules/{qosRuleId}',
    tags: ['Switch settings'],
    summary: 'Update a quality of service rule',
    description: 'Update a quality of service rule',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      qosRuleId: v.string(),
      dscp: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'DSCP tag that should be assigned to incoming packet. Set this to -1 to trust incoming DSCP. Default value is 0.',
          ),
        ),
      ),
      dstPort: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
          ),
        ),
      ),
      dstPortRange: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
          ),
        ),
      ),
      protocol: v.optional(
        v.pipe(
          v.picklist(['ANY', 'TCP', 'UDP']),
          v.description(
            'The protocol of the incoming packet. Can be one of "ANY", "TCP" or "UDP". Default value is "ANY".',
          ),
        ),
      ),
      srcPort: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
          ),
        ),
      ),
      srcPortRange: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
          ),
        ),
      ),
      vlan: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The VLAN of the incoming packet. A null value will match any VLAN.'),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNetworksNetworkIdSwitchSettingsQosRulesQosRuleId = os
  .route({
    method: 'DELETE',
    path: '/networks/{networkId}/switch/settings/qosRules/{qosRuleId}',
    tags: ['Switch settings'],
    summary: 'Delete a quality of service rule',
    description: 'Delete a quality of service rule',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), qosRuleId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSwitchSettingsStormControl = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/switch/settings/stormControl',
    tags: ['Switch settings'],
    summary: 'Return the storm control configuration for a switch network',
    description: 'Return the storm control configuration for a switch network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSwitchSettingsStormControl = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/switch/settings/stormControl',
    tags: ['Switch settings'],
    summary: 'Update the storm control configuration for a switch network',
    description: 'Update the storm control configuration for a switch network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      broadcastThreshold: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Percentage (1 to 99) of total available port bandwidth for broadcast traffic type. Default value 100 percent rate is to clear the configuration.',
          ),
        ),
      ),
      multicastThreshold: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Percentage (1 to 99) of total available port bandwidth for multicast traffic type. Default value 100 percent rate is to clear the configuration.',
          ),
        ),
      ),
      unknownUnicastThreshold: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Percentage (1 to 99) of total available port bandwidth for unknown unicast (dlf-destination lookup failure) traffic type. Default value 100 percent rate is to clear the configuration.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSwitchStacks = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/switchStacks',
    tags: ['Switch stacks'],
    summary: 'List the switch stacks in a network',
    description: 'List the switch stacks in a network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdSwitchStacks = os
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
    v.object({
      networkId: v.string(),
      name: v.pipe(v.string(), v.description('The name of the new stack')),
      serials: v.pipe(
        v.array(v.string()),
        v.description('An array of switch serials to be added into the new stack'),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSwitchStacksSwitchStackId = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/switchStacks/{switchStackId}',
    tags: ['Switch stacks'],
    summary: 'Show a switch stack',
    description: 'Show a switch stack',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), switchStackId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNetworksNetworkIdSwitchStacksSwitchStackId = os
  .route({
    method: 'DELETE',
    path: '/networks/{networkId}/switchStacks/{switchStackId}',
    tags: ['Switch stacks'],
    summary: 'Delete a stack',
    description: 'Delete a stack',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), switchStackId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdSwitchStacksSwitchStackIdAdd = os
  .route({
    method: 'POST',
    path: '/networks/{networkId}/switchStacks/{switchStackId}/add',
    tags: ['Switch stacks'],
    summary: 'Add a switch to a stack',
    description: 'Add a switch to a stack',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      switchStackId: v.string(),
      serial: v.pipe(v.string(), v.description('The serial of the switch to be added')),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdSwitchStacksSwitchStackIdRemove = os
  .route({
    method: 'POST',
    path: '/networks/{networkId}/switchStacks/{switchStackId}/remove',
    tags: ['Switch stacks'],
    summary: 'Remove a switch from a stack',
    description: 'Remove a switch from a stack',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      switchStackId: v.string(),
      serial: v.pipe(v.string(), v.description('The serial of the switch to be removed')),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSyslogServers = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/syslogServers',
    tags: ['Syslog servers'],
    summary: 'List the syslog servers for a network',
    description: 'List the syslog servers for a network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSyslogServers = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/syslogServers',
    tags: ['Syslog servers'],
    summary: 'Update the syslog servers for a network',
    description: 'Update the syslog servers for a network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      servers: v.pipe(
        v.array(
          v.object({
            host: v.pipe(v.string(), v.description('The IP address of the syslog server')),
            port: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The port of the syslog server'),
            ),
            roles: v.pipe(
              v.array(v.string()),
              v.description(
                "A list of roles for the syslog server. Options (case-insensitive): 'Wireless event log', 'Appliance event log', 'Switch event log', 'Air Marshal events', 'Flows', 'URLs', 'IDS alerts', 'Security events'",
              ),
            ),
          }),
        ),
        v.description('A list of the syslog servers for this network'),
      ),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdTraffic = os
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
    v.object({
      networkId: v.string(),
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
      deviceType: v.optional(v.picklist(['appliance', 'combined', 'switch', 'wireless'])),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdUnbind = os
  .route({
    method: 'POST',
    path: '/networks/{networkId}/unbind',
    tags: ['Networks'],
    summary: 'Unbind a network from a template.',
    description: 'Unbind a network from a template.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdUplinkSettings = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/uplinkSettings',
    tags: ['Traffic shaping uplink settings'],
    summary: 'Returns the uplink settings for your MX network.',
    description: 'Returns the uplink settings for your MX network.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdUplinkSettings = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/uplinkSettings',
    tags: ['Traffic shaping uplink settings'],
    summary: 'Updates the uplink settings for your MX network.',
    description: 'Updates the uplink settings for your MX network.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      bandwidthLimits: v.optional(
        v.pipe(
          v.partial(
            v.object({
              cellular: v.pipe(
                v.partial(
                  v.object({
                    limitDown: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The maximum download limit (integer, in Kbps). null indicates no limit',
                      ),
                    ),
                    limitUp: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The maximum upload limit (integer, in Kbps). null indicates no limit',
                      ),
                    ),
                  }),
                ),
                v.description("The bandwidth settings for the 'cellular' uplink"),
              ),
              wan1: v.pipe(
                v.partial(
                  v.object({
                    limitDown: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The maximum download limit (integer, in Kbps). null indicates no limit',
                      ),
                    ),
                    limitUp: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The maximum upload limit (integer, in Kbps). null indicates no limit',
                      ),
                    ),
                  }),
                ),
                v.description("The bandwidth settings for the 'wan1' uplink"),
              ),
              wan2: v.pipe(
                v.partial(
                  v.object({
                    limitDown: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The maximum download limit (integer, in Kbps). null indicates no limit',
                      ),
                    ),
                    limitUp: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The maximum upload limit (integer, in Kbps). null indicates no limit',
                      ),
                    ),
                  }),
                ),
                v.description("The bandwidth settings for the 'wan2' uplink"),
              ),
            }),
          ),
          v.description(
            'A mapping of uplinks to their bandwidth settings (be sure to check which uplinks are supported for your network)',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdVlans = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/vlans',
    tags: ['VLANs'],
    summary: 'List the VLANs for an MX network',
    description: 'List the VLANs for an MX network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdVlans = os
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
    v.object({
      networkId: v.string(),
      applianceIp: v.pipe(v.string(), v.description('The local IP of the appliance on the VLAN')),
      groupPolicyId: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the desired group policy to apply to the VLAN'),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The VLAN ID of the new VLAN (must be between 1 and 4094)'),
      ),
      name: v.pipe(v.string(), v.description('The name of the new VLAN')),
      subnet: v.pipe(v.string(), v.description('The subnet of the VLAN')),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdVlansVlanId = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/vlans/{vlanId}',
    tags: ['VLANs'],
    summary: 'Return a VLAN',
    description: 'Return a VLAN',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), vlanId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdVlansVlanId = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/vlans/{vlanId}',
    tags: ['VLANs'],
    summary: 'Update a VLAN',
    description: 'Update a VLAN',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      vlanId: v.string(),
      applianceIp: v.optional(
        v.pipe(v.string(), v.description('The local IP of the appliance on the VLAN')),
      ),
      dhcpBootFilename: v.optional(
        v.pipe(v.string(), v.description('DHCP boot option for boot filename')),
      ),
      dhcpBootNextServer: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'DHCP boot option to direct boot clients to the server to load the boot file from',
          ),
        ),
      ),
      dhcpBootOptionsEnabled: v.optional(
        v.pipe(v.boolean(), v.description('Use DHCP boot options specified in other properties')),
      ),
      dhcpHandling: v.optional(
        v.pipe(
          v.picklist([
            'Do not respond to DHCP requests',
            'Relay DHCP to another server',
            'Run a DHCP server',
          ]),
          v.description(
            "The appliance's handling of DHCP requests on this VLAN. One of: 'Run a DHCP server', 'Relay DHCP to another server' or 'Do not respond to DHCP requests'",
          ),
        ),
      ),
      dhcpLeaseTime: v.optional(
        v.pipe(
          v.picklist(['1 day', '1 hour', '1 week', '12 hours', '30 minutes', '4 hours']),
          v.description(
            "The term of DHCP leases if the appliance is running a DHCP server on this VLAN. One of: '30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week'",
          ),
        ),
      ),
      dhcpOptions: v.optional(
        v.pipe(
          v.array(
            v.object({
              code: v.pipe(
                v.string(),
                v.description(
                  'The code for the DHCP option. This should be an integer between 2 and 254.',
                ),
              ),
              type: v.pipe(
                v.picklist(['hex', 'integer', 'ip', 'text']),
                v.description(
                  "The type for the DHCP option. One of: 'text', 'ip', 'hex' or 'integer'",
                ),
              ),
              value: v.pipe(v.string(), v.description('The value for the DHCP option')),
            }),
          ),
          v.description(
            'The list of DHCP options that will be included in DHCP responses. Each object in the list should have "code", "type", and "value" properties.',
          ),
        ),
      ),
      dhcpRelayServerIps: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('The IPs of the DHCP servers that DHCP requests should be relayed to'),
        ),
      ),
      dnsNameservers: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The DNS nameservers used for DHCP responses, either "upstream_dns", "google_dns", "opendns", or a newline seperated string of IP addresses or domain names',
          ),
        ),
      ),
      fixedIpAssignments: v.optional(
        v.pipe(
          v.partial(v.object({})),
          v.description(
            'The DHCP fixed IP assignments on the VLAN. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
          ),
        ),
      ),
      groupPolicyId: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the desired group policy to apply to the VLAN'),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name of the VLAN'))),
      reservedIpRanges: v.optional(
        v.pipe(
          v.array(
            v.object({
              comment: v.pipe(v.string(), v.description('A text comment for the reserved range')),
              end: v.pipe(v.string(), v.description('The last IP in the reserved range')),
              start: v.pipe(v.string(), v.description('The first IP in the reserved range')),
            }),
          ),
          v.description('The DHCP reserved IP ranges on the VLAN'),
        ),
      ),
      subnet: v.optional(v.pipe(v.string(), v.description('The subnet of the VLAN'))),
      vpnNatSubnet: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The translated VPN subnet if VPN and VPN subnet translation are enabled on the VLAN',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNetworksNetworkIdVlansVlanId = os
  .route({
    method: 'DELETE',
    path: '/networks/{networkId}/vlans/{vlanId}',
    tags: ['VLANs'],
    summary: 'Delete a VLAN from a network',
    description: 'Delete a VLAN from a network',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), vlanId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdVlansEnabledState = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/vlansEnabledState',
    tags: ['VLANs'],
    summary: 'Returns the enabled status of VLANs for the network',
    description: 'Returns the enabled status of VLANs for the network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdVlansEnabledState = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/vlansEnabledState',
    tags: ['VLANs'],
    summary: 'Enable/Disable VLANs for the given network',
    description: 'Enable/Disable VLANs for the given network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Boolean indicating whether to enable (true) or disable (false) VLANs for the network',
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdWarmSpareSettings = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/warmSpareSettings',
    tags: ['MX warm spare settings'],
    summary: 'Return MX warm spare settings',
    description: 'Return MX warm spare settings',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdWarmSpareSettings = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/warmSpareSettings',
    tags: ['MX warm spare settings'],
    summary: 'Update MX warm spare settings',
    description: 'Update MX warm spare settings',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      enabled: v.pipe(v.boolean(), v.description('Enable warm spare')),
      spareSerial: v.optional(
        v.pipe(v.string(), v.description('Serial number of the warm spare appliance')),
      ),
      uplinkMode: v.optional(
        v.pipe(v.string(), v.description('Uplink mode, either virtual or public')),
      ),
      virtualIp1: v.optional(v.pipe(v.string(), v.description('The WAN 1 shared IP'))),
      virtualIp2: v.optional(v.pipe(v.string(), v.description('The WAN 2 shared IP'))),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdWirelessRfProfiles = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/wireless/rfProfiles',
    tags: ['Radio settings'],
    summary: 'List the non-basic RF profiles for this network',
    description: 'List the non-basic RF profiles for this network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      includeTemplateProfiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdWirelessRfProfiles = os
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
    v.object({
      networkId: v.string(),
      apBandSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              bandOperationMode: v.pipe(
                v.picklist(['2.4ghz', '5ghz', 'dual']),
                v.description("Choice between 'dual', '2.4ghz' or '5ghz'. Defaults to dual."),
              ),
              bandSteeringEnabled: v.pipe(
                v.boolean(),
                v.description(
                  'Steers client to most open band. Can be either true or false. Defaults to true.',
                ),
              ),
            }),
          ),
          v.description("Settings that will be enabled if selectionType is set to 'ap'."),
        ),
      ),
      bandSelectionType: v.pipe(
        v.picklist(['ap', 'ssid']),
        v.description(
          "Band selection can be set to either 'ssid' or 'ap'. This param is required on creation.",
        ),
      ),
      clientBalancingEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Steers client to best available access point. Can be either true or false. Defaults to true.',
          ),
        ),
      ),
      fiveGhzSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              channelWidth: v.pipe(
                v.string(),
                v.description(
                  "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'. Defaults to auto.",
                ),
              ),
              maxPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 30.',
                ),
              ),
              minBitrate: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'. Defaults to 12.",
                ),
              ),
              minPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 8.',
                ),
              ),
              rxsop: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                ),
              ),
              validAutoChannels: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.Defaults to [36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 144, 149, 153, 157, 161, 165].",
                ),
              ),
            }),
          ),
          v.description('Settings related to 5Ghz band'),
        ),
      ),
      minBitrateType: v.optional(
        v.pipe(
          v.picklist(['band', 'ssid']),
          v.description("Minimum bitrate can be set to either 'band' or 'ssid'. Defaults to band."),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the new profile. Must be unique. This param is required on creation.',
        ),
      ),
      twoFourGhzSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              axEnabled: v.pipe(
                v.boolean(),
                v.description(
                  'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering. Defaults to true.',
                ),
              ),
              maxPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 30.',
                ),
              ),
              minBitrate: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description(
                  "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'. Defaults to 11.",
                ),
              ),
              minPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 5.',
                ),
              ),
              rxsop: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                ),
              ),
              validAutoChannels: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'. Defaults to [1, 6, 11].",
                ),
              ),
            }),
          ),
          v.description('Settings related to 2.4Ghz band'),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdWirelessRfProfilesRfProfileId = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/wireless/rfProfiles/{rfProfileId}',
    tags: ['Radio settings'],
    summary: 'Return a RF profile',
    description: 'Return a RF profile',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), rfProfileId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdWirelessRfProfilesRfProfileId = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/wireless/rfProfiles/{rfProfileId}',
    tags: ['Radio settings'],
    summary: 'Updates specified RF profile for this network',
    description: 'Updates specified RF profile for this network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      rfProfileId: v.string(),
      apBandSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              bandOperationMode: v.pipe(
                v.picklist(['2.4ghz', '5ghz', 'dual']),
                v.description("Choice between 'dual', '2.4ghz' or '5ghz'."),
              ),
              bandSteeringEnabled: v.pipe(
                v.boolean(),
                v.description('Steers client to most open band. Can be either true or false.'),
              ),
            }),
          ),
          v.description("Settings that will be enabled if selectionType is set to 'ap'."),
        ),
      ),
      bandSelectionType: v.optional(
        v.pipe(
          v.picklist(['ap', 'ssid']),
          v.description("Band selection can be set to either 'ssid' or 'ap'."),
        ),
      ),
      clientBalancingEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Steers client to best available access point. Can be either true or false.',
          ),
        ),
      ),
      fiveGhzSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              channelWidth: v.pipe(
                v.string(),
                v.description(
                  "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'.",
                ),
              ),
              maxPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
                ),
              ),
              minBitrate: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'.",
                ),
              ),
              minPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
                ),
              ),
              rxsop: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                ),
              ),
              validAutoChannels: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.",
                ),
              ),
            }),
          ),
          v.description('Settings related to 5Ghz band'),
        ),
      ),
      minBitrateType: v.optional(
        v.pipe(
          v.picklist(['band', 'ssid']),
          v.description("Minimum bitrate can be set to either 'band' or 'ssid'."),
        ),
      ),
      name: v.optional(
        v.pipe(v.string(), v.description('The name of the new profile. Must be unique.')),
      ),
      twoFourGhzSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              axEnabled: v.pipe(
                v.boolean(),
                v.description(
                  'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering.',
                ),
              ),
              maxPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
                ),
              ),
              minBitrate: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description(
                  "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                ),
              ),
              minPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
                ),
              ),
              rxsop: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                ),
              ),
              validAutoChannels: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'.",
                ),
              ),
            }),
          ),
          v.description('Settings related to 2.4Ghz band'),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNetworksNetworkIdWirelessRfProfilesRfProfileId = os
  .route({
    method: 'DELETE',
    path: '/networks/{networkId}/wireless/rfProfiles/{rfProfileId}',
    tags: ['Radio settings'],
    summary: 'Delete a RF Profile',
    description: 'Delete a RF Profile',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string(), rfProfileId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdWirelessSettings = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/wireless/settings',
    tags: ['Wireless settings'],
    summary: 'Return the wireless settings for a network',
    description: 'Return the wireless settings for a network',
    successDescription: 'Successful operation',
  })
  .input(v.object({ networkId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdWirelessSettings = os
  .route({
    method: 'PUT',
    path: '/networks/{networkId}/wireless/settings',
    tags: ['Wireless settings'],
    summary: 'Update the wireless settings for a network',
    description: 'Update the wireless settings for a network',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      networkId: v.string(),
      ipv6BridgeEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Toggle for enabling or disabling IPv6 bridging in a network (Note: if enabled, SSIDs must also be configured to use bridge mode)',
          ),
        ),
      ),
      ledLightsOn: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Toggle for enabling or disabling LED lights on all APs in the network (making them run dark)',
          ),
        ),
      ),
      locationAnalyticsEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Toggle for enabling or disabling location analytics for your network'),
        ),
      ),
      meshingEnabled: v.optional(
        v.pipe(v.boolean(), v.description('Toggle for enabling or disabling meshing in a network')),
      ),
      upgradeStrategy: v.optional(
        v.pipe(
          v.picklist(['minimizeClientDowntime', 'minimizeUpgradeTime']),
          v.description(
            "The upgrade strategy to apply to the network. Must be one of 'minimizeUpgradeTime' or 'minimizeClientDowntime'. Requires firmware version MR 26.8 or higher'",
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworksNetworkIdSmDevicesLock = os
  .route({
    method: 'PUT',
    path: '/networks/{network_id}/sm/devices/lock',
    tags: ['SM'],
    summary: 'Lock a set of devices',
    description: 'Lock a set of devices',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      network_id: v.string(),
      ids: v.optional(v.pipe(v.string(), v.description('The ids of the devices to be locked.'))),
      pin: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The pin number for locking macOS devices (a six digit number). Required only for macOS devices.',
          ),
        ),
      ),
      scope: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be wiped.',
          ),
        ),
      ),
      serials: v.optional(
        v.pipe(v.string(), v.description('The serials of the devices to be locked.')),
      ),
      wifiMacs: v.optional(
        v.pipe(v.string(), v.description('The wifiMacs of the devices to be locked.')),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSmIdConnectivity = os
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
    v.object({
      network_id: v.string(),
      id: v.string(),
      perPage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      startingAfter: v.optional(v.string()),
      endingBefore: v.optional(v.string()),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSmIdDesktopLogs = os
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
    v.object({
      network_id: v.string(),
      id: v.string(),
      perPage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      startingAfter: v.optional(v.string()),
      endingBefore: v.optional(v.string()),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSmIdDeviceCommandLogs = os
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
    v.object({
      network_id: v.string(),
      id: v.string(),
      perPage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      startingAfter: v.optional(v.string()),
      endingBefore: v.optional(v.string()),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdSmIdPerformanceHistory = os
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
    v.object({
      network_id: v.string(),
      id: v.string(),
      perPage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      startingAfter: v.optional(v.string()),
      endingBefore: v.optional(v.string()),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
