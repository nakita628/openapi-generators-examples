import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const networksRouter = t.router({
  getNetworksNetworkId: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkId: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkId: t.procedure.input(z.object({ networkId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNetworksNetworkIdAccessPolicies: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdAirMarshal: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        timespan: z.float32().exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdAlertSettings: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdAlertSettings: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdApplianceFirewallInboundFirewallRules: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdApplianceFirewallInboundFirewallRules: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdAppliancePorts: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdAppliancePortsAppliancePortId: t.procedure
    .input(z.object({ networkId: z.string(), appliancePortId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdAppliancePortsAppliancePortId: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdBind: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdBluetoothClients: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        timespan: z.float32().exactOptional(),
        perPage: z.int().exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        includeConnectivityHistory: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdBluetoothClientsBluetoothClientId: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        bluetoothClientId: z.string(),
        includeConnectivityHistory: z.boolean().exactOptional(),
        connectivityHistoryTimespan: z.int().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdBluetoothSettings: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdBluetoothSettings: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdCameraQualityRetentionProfiles: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdCameraQualityRetentionProfiles: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileId: t.procedure
    .input(z.object({ networkId: z.string(), qualityRetentionProfileId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileId: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileId: t.procedure
    .input(z.object({ networkId: z.string(), qualityRetentionProfileId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdCameraSchedules: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdCamerasSerialSnapshot: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdCamerasSerialVideoLink: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        serial: z.string(),
        timestamp: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdCellularFirewallRules: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdCellularFirewallRules: t.procedure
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
    .output(z.array(z.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClients: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        timespan: z.float32().exactOptional(),
        perPage: z.int().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClientsConnectionStats: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z.float32().exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z.int().exactOptional(),
        vlan: z.int().exactOptional(),
        apTag: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClientsLatencyStats: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z.float32().exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z.int().exactOptional(),
        vlan: z.int().exactOptional(),
        apTag: z.string().exactOptional(),
        fields: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdClientsProvision: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClientsClientId: t.procedure
    .input(z.object({ networkId: z.string(), clientId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClientsClientIdConnectionStats: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        clientId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z.float32().exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z.int().exactOptional(),
        vlan: z.int().exactOptional(),
        apTag: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClientsClientIdEvents: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        clientId: z.string(),
        perPage: z.int().exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClientsClientIdLatencyHistory: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        clientId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z.float32().exactOptional(),
        resolution: z.int().exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClientsClientIdLatencyStats: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        clientId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z.float32().exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z.int().exactOptional(),
        vlan: z.int().exactOptional(),
        apTag: z.string().exactOptional(),
        fields: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClientsClientIdPolicy: t.procedure
    .input(z.object({ networkId: z.string(), clientId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdClientsClientIdPolicy: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClientsClientIdSplashAuthorizationStatus: t.procedure
    .input(z.object({ networkId: z.string(), clientId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdClientsClientIdSplashAuthorizationStatus: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClientsClientIdUsageHistory: t.procedure
    .input(z.object({ networkId: z.string(), clientId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdConnectionStats: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z.float32().exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z.int().exactOptional(),
        vlan: z.int().exactOptional(),
        apTag: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdContentFiltering: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdContentFiltering: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdContentFilteringCategories: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdDevices: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdDevicesClaim: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdDevicesConnectionStats: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z.float32().exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z.int().exactOptional(),
        vlan: z.int().exactOptional(),
        apTag: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdDevicesLatencyStats: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z.float32().exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z.int().exactOptional(),
        vlan: z.int().exactOptional(),
        apTag: z.string().exactOptional(),
        fields: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdDevicesSerial: t.procedure
    .input(z.object({ networkId: z.string(), serial: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdDevicesSerial: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdDevicesSerialConnectionStats: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        serial: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z.float32().exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z.int().exactOptional(),
        vlan: z.int().exactOptional(),
        apTag: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdDevicesSerialLatencyStats: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        serial: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z.float32().exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z.int().exactOptional(),
        vlan: z.int().exactOptional(),
        apTag: z.string().exactOptional(),
        fields: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdDevicesSerialLossAndLatencyHistory: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        serial: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z.float32().exactOptional(),
        resolution: z.int().exactOptional(),
        uplink: z.enum(['cellular', 'wan1', 'wan2']).exactOptional(),
        ip: z.string(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdDevicesSerialPerformance: t.procedure
    .input(z.object({ networkId: z.string(), serial: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdDevicesSerialReboot: t.procedure
    .input(z.object({ networkId: z.string(), serial: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdDevicesSerialRemove: t.procedure
    .input(z.object({ networkId: z.string(), serial: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdDevicesSerialUplink: t.procedure
    .input(z.object({ networkId: z.string(), serial: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdDevicesSerialWirelessStatus: t.procedure
    .input(z.object({ networkId: z.string(), serial: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdEvents: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        productType: z.string().exactOptional(),
        includedEventTypes: z.array(z.string()).exactOptional(),
        excludedEventTypes: z.array(z.string()).exactOptional(),
        deviceMac: z.string().exactOptional(),
        deviceSerial: z.string().exactOptional(),
        deviceName: z.string().exactOptional(),
        clientIp: z.string().exactOptional(),
        clientMac: z.string().exactOptional(),
        clientName: z.string().exactOptional(),
        smDeviceMac: z.string().exactOptional(),
        smDeviceName: z.string().exactOptional(),
        perPage: z.int().exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdEventsEventTypes: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdFailedConnections: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z.float32().exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z.int().exactOptional(),
        vlan: z.int().exactOptional(),
        apTag: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdFirewalledServices: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdFirewalledServicesService: t.procedure
    .input(z.object({ networkId: z.string(), service: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdFirewalledServicesService: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdFloorPlans: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdFloorPlans: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdFloorPlansFloorPlanId: t.procedure
    .input(z.object({ networkId: z.string(), floorPlanId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdFloorPlansFloorPlanId: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdFloorPlansFloorPlanId: t.procedure
    .input(z.object({ networkId: z.string(), floorPlanId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdL3FirewallRules: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdL3FirewallRules: t.procedure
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
    .output(z.array(z.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdL7FirewallRules: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdL7FirewallRules: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdL7FirewallRulesApplicationCategories: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdLatencyStats: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z.float32().exactOptional(),
        band: z.enum(['2.4', '5']).exactOptional(),
        ssid: z.int().exactOptional(),
        vlan: z.int().exactOptional(),
        apTag: z.string().exactOptional(),
        fields: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdMerakiAuthUsers: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserId: t.procedure
    .input(z.object({ networkId: z.string(), merakiAuthUserId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdOneToManyNatRules: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdOneToManyNatRules: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdOneToOneNatRules: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdOneToOneNatRules: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdPiiPiiKeys: t.procedure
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
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdPiiRequests: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdPiiRequests: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdPiiRequestsRequestId: t.procedure
    .input(z.object({ networkId: z.string(), requestId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdPiiRequestsRequestId: t.procedure
    .input(z.object({ networkId: z.string(), requestId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdPiiSmDevicesForKey: t.procedure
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
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdPiiSmOwnersForKey: t.procedure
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
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdPortForwardingRules: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdPortForwardingRules: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSecurityIntrusionSettings: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSecurityIntrusionSettings: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSecurityMalwareSettings: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSecurityMalwareSettings: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSecurityEvents: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z.float32().exactOptional(),
        perPage: z.int().exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSiteToSiteVpn: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSiteToSiteVpn: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSmBypassActivationLockAttempts: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        ids: z
          .array(z.string())
          .meta({ description: 'The ids of the devices to attempt activation lock bypass.' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptId: t.procedure
    .input(z.object({ networkId: z.string(), attemptId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSmDeviceFields: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSmDeviceWipe: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSmDeviceDeviceIdRefreshDetails: t.procedure
    .input(z.object({ networkId: z.string(), deviceId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmDevices: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        fields: z.string().exactOptional(),
        wifiMacs: z.string().exactOptional(),
        serials: z.string().exactOptional(),
        ids: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        batchSize: z.int().exactOptional(),
        batchToken: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSmDevicesCheckin: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSmDevicesTags: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSmDevicesDeviceIdUnenroll: t.procedure
    .input(z.object({ networkId: z.string(), deviceId: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmProfiles: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmTargetGroups: t.procedure
    .input(z.object({ networkId: z.string(), withDetails: z.boolean().exactOptional() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSmTargetGroups: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmTargetGroupsTargetGroupId: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        targetGroupId: z.string(),
        withDetails: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSmTargetGroupsTargetGroupId: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdSmTargetGroupsTargetGroupId: t.procedure
    .input(z.object({ networkId: z.string(), targetGroupId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmUserUserIdDeviceProfiles: t.procedure
    .input(z.object({ networkId: z.string(), userId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmUserUserIdSoftwares: t.procedure
    .input(z.object({ networkId: z.string(), userId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmUsers: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        ids: z.string().exactOptional(),
        usernames: z.string().exactOptional(),
        emails: z.string().exactOptional(),
        scope: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmDeviceIdCellularUsageHistory: t.procedure
    .input(z.object({ networkId: z.string(), deviceId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmDeviceIdCerts: t.procedure
    .input(z.object({ networkId: z.string(), deviceId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmDeviceIdDeviceProfiles: t.procedure
    .input(z.object({ networkId: z.string(), deviceId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmDeviceIdNetworkAdapters: t.procedure
    .input(z.object({ networkId: z.string(), deviceId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmDeviceIdRestrictions: t.procedure
    .input(z.object({ networkId: z.string(), deviceId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmDeviceIdSecurityCenters: t.procedure
    .input(z.object({ networkId: z.string(), deviceId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmDeviceIdSoftwares: t.procedure
    .input(z.object({ networkId: z.string(), deviceId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmDeviceIdWlanLists: t.procedure
    .input(z.object({ networkId: z.string(), deviceId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSnmpSettings: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSplashLoginAttempts: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        ssidNumber: z
          .union([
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
          ])
          .exactOptional(),
        loginIdentifier: z.string().exactOptional(),
        timespan: z.int().exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSplit: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSsids: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSsidsNumber: t.procedure
    .input(z.object({ networkId: z.string(), number: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSsidsNumber: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSsidsNumberL3FirewallRules: t.procedure
    .input(z.object({ networkId: z.string(), number: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSsidsNumberL3FirewallRules: t.procedure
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
    .output(z.array(z.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSsidsNumberSplashSettings: t.procedure
    .input(z.object({ networkId: z.string(), number: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSsidsNumberSplashSettings: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdStaticRoutes: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdStaticRoutes: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdStaticRoutesStaticRouteId: t.procedure
    .input(z.object({ networkId: z.string(), staticRouteId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdStaticRoutesStaticRouteId: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdStaticRoutesStaticRouteId: t.procedure
    .input(z.object({ networkId: z.string(), staticRouteId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSwapWarmSpare: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchLinkAggregations: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSwitchLinkAggregations: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSwitchLinkAggregationsLinkAggregationId: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdSwitchLinkAggregationsLinkAggregationId: t.procedure
    .input(z.object({ networkId: z.string(), linkAggregationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchPortSchedules: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSwitchPortSchedules: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSwitchPortSchedulesPortScheduleId: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdSwitchPortSchedulesPortScheduleId: t.procedure
    .input(z.object({ networkId: z.string(), portScheduleId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchSettings: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSwitchSettings: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchSettingsMtu: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSwitchSettingsMtu: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchSettingsMulticast: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSwitchSettingsMulticast: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchSettingsQosRules: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSwitchSettingsQosRules: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchSettingsQosRulesOrder: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSwitchSettingsQosRulesOrder: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchSettingsQosRulesQosRuleId: t.procedure
    .input(z.object({ networkId: z.string(), qosRuleId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSwitchSettingsQosRulesQosRuleId: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdSwitchSettingsQosRulesQosRuleId: t.procedure
    .input(z.object({ networkId: z.string(), qosRuleId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchSettingsStormControl: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSwitchSettingsStormControl: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchStacks: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSwitchStacks: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        name: z.string().meta({ description: 'The name of the new stack' }),
        serials: z
          .array(z.string())
          .meta({ description: 'An array of switch serials to be added into the new stack' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchStacksSwitchStackId: t.procedure
    .input(z.object({ networkId: z.string(), switchStackId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdSwitchStacksSwitchStackId: t.procedure
    .input(z.object({ networkId: z.string(), switchStackId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSwitchStacksSwitchStackIdAdd: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        switchStackId: z.string(),
        serial: z.string().meta({ description: 'The serial of the switch to be added' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSwitchStacksSwitchStackIdRemove: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        switchStackId: z.string(),
        serial: z.string().meta({ description: 'The serial of the switch to be removed' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSyslogServers: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSyslogServers: t.procedure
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
    .output(z.array(z.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdTraffic: t.procedure
    .input(
      z.object({
        networkId: z.string(),
        t0: z.string().exactOptional(),
        timespan: z.float32().exactOptional(),
        deviceType: z.enum(['appliance', 'combined', 'switch', 'wireless']).exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdUnbind: t.procedure
    .input(z.object({ networkId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdUplinkSettings: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdUplinkSettings: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdVlans: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdVlans: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdVlansVlanId: t.procedure
    .input(z.object({ networkId: z.string(), vlanId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdVlansVlanId: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdVlansVlanId: t.procedure
    .input(z.object({ networkId: z.string(), vlanId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdVlansEnabledState: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdVlansEnabledState: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdWarmSpareSettings: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdWarmSpareSettings: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdWirelessRfProfiles: t.procedure
    .input(
      z.object({ networkId: z.string(), includeTemplateProfiles: z.boolean().exactOptional() }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdWirelessRfProfiles: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdWirelessRfProfilesRfProfileId: t.procedure
    .input(z.object({ networkId: z.string(), rfProfileId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdWirelessRfProfilesRfProfileId: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdWirelessRfProfilesRfProfileId: t.procedure
    .input(z.object({ networkId: z.string(), rfProfileId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdWirelessSettings: t.procedure
    .input(z.object({ networkId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdWirelessSettings: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSmDevicesLock: t.procedure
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
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmIdConnectivity: t.procedure
    .input(
      z.object({
        network_id: z.string(),
        id: z.string(),
        perPage: z.int().exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmIdDesktopLogs: t.procedure
    .input(
      z.object({
        network_id: z.string(),
        id: z.string(),
        perPage: z.int().exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmIdDeviceCommandLogs: t.procedure
    .input(
      z.object({
        network_id: z.string(),
        id: z.string(),
        perPage: z.int().exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmIdPerformanceHistory: t.procedure
    .input(
      z.object({
        network_id: z.string(),
        id: z.string(),
        perPage: z.int().exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
