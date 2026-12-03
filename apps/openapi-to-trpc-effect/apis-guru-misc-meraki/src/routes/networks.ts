import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const networksRouter = t.router({
  getNetworksNetworkId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          disableMyMerakiCom: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
            }),
          ),
          disableRemoteStatusPage: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
            }),
          ),
          enrollmentString: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the network' }),
          ),
          tags: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A space-separated list of tags to be applied to the network',
            }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdAccessPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdAirMarshal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdAlertSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdAlertSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          alerts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                alertDestinations: Schema.optionalKey(
                  Schema.Struct({
                    allAdmins: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If true, then all network admins will receive emails for this alert',
                      }),
                    ),
                    emails: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'A list of emails that will receive information about the alert',
                      }),
                    ),
                    httpServerIds: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'A list of HTTP server IDs to send a Webhook to for this alert',
                      }),
                    ),
                    snmp: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If true, then an SNMP trap will be sent for this alert if there is an SNMP trap server configured for this network',
                      }),
                    ),
                  }).annotate({ description: 'A hash of destinations for this specific alert' }),
                ),
                enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'A boolean depicting if the alert is turned on or off',
                  }),
                ),
                filters: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'A hash of specific configuration data for the alert. Only filters specific to the alert will be updated.',
                  }),
                ),
                type: Schema.String.annotate({ description: 'The type of alert' }),
              }),
            ).annotate({
              description:
                'Alert-specific configuration for each type. Only alerts that pertain to the network can be updated.',
            }),
          ),
          defaultDestinations: Schema.optionalKey(
            Schema.Struct({
              allAdmins: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If true, then all network admins will receive emails.',
                }),
              ),
              emails: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'A list of emails that will recieve the alert(s).',
                }),
              ),
              httpServerIds: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'A list of HTTP server IDs to send a Webhook to',
                }),
              ),
              snmp: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, then an SNMP trap will be sent if there is an SNMP trap server configured for this network.',
                }),
              ),
            }).annotate({
              description: 'The network-wide destinations for all alerts on the network.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdApplianceFirewallInboundFirewallRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdApplianceFirewallInboundFirewallRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          rules: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comment: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Description of the rule (optional)' }),
                ),
                destCidr: Schema.String.annotate({
                  description:
                    "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                }),
                destPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                policy: Schema.Literals(['allow', 'deny']).annotate({
                  description: "'allow' or 'deny' traffic specified by this rule",
                }),
                protocol: Schema.Literals(['any', 'icmp', 'icmp6', 'tcp', 'udp']).annotate({
                  description:
                    "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                }),
                srcCidr: Schema.String.annotate({
                  description:
                    "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                }),
                srcPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                syslogEnabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                  }),
                ),
              }),
            ).annotate({
              description:
                'An ordered array of the firewall rules (not including the default rule)',
            }),
          ),
          syslogDefaultRule: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdAppliancePorts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdAppliancePortsAppliancePortId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, appliancePortId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdAppliancePortsAppliancePortId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          appliancePortId: Schema.String,
          accessPolicy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The name of the policy. Only applicable to Access ports. Valid values are: 'open', '8021x-radius', 'mac-radius', 'hybris-radius' for MX64 or Z3 or any MX supporting the per port authentication feature. Otherwise, 'open' is the only valid value and 'open' is the default value if the field is missing.",
            }),
          ),
          allowedVlans: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Comma-delimited list of the VLAN ID's allowed on the port, or 'all' to permit all VLAN's on the port.",
            }),
          ),
          dropUntaggedTraffic: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Trunk port can Drop all Untagged traffic. When true, no VLAN is required. Access ports cannot have dropUntaggedTraffic set to true.',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The status of the port' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: "The type of the port: 'access' or 'trunk'." }),
          ),
          vlan: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Native VLAN when the port is in Trunk mode. Access VLAN when the port is in Access mode.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdBind: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          autoBind: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Optional boolean indicating whether the network's switches should automatically bind to profiles of the same model. Defaults to false if left unspecified. This option only affects switch networks and switch templates. Auto-bind is not valid unless the switch template has at least one profile and has at most one profile per switch model.",
            }),
          ),
          configTemplateId: Schema.String.annotate({
            description: 'The ID of the template to which the network should be bound.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdBluetoothClients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          perPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          includeConnectivityHistory: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdBluetoothClientsBluetoothClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          bluetoothClientId: Schema.String,
          includeConnectivityHistory: Schema.optionalKey(Schema.Boolean),
          connectivityHistoryTimespan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdBluetoothSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          advertisingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether APs will advertise beacons.' }),
          ),
          major: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
            }),
          ),
          majorMinorAssignmentMode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
            }),
          ),
          minor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
            }),
          ),
          scanningEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether APs will scan for Bluetooth enabled clients.',
            }),
          ),
          uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The UUID to be used in the beacon identifier.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdBluetoothSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          advertisingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether APs will advertise beacons.' }),
          ),
          major: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
            }),
          ),
          majorMinorAssignmentMode: Schema.optionalKey(
            Schema.Literals(['Non-unique', 'Unique']).annotate({
              description:
                "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
            }),
          ),
          minor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
            }),
          ),
          scanningEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether APs will scan for Bluetooth enabled clients.',
            }),
          ),
          uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The UUID to be used in the beacon identifier.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          advertisingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether APs will advertise beacons.' }),
          ),
          major: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The major number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
            }),
          ),
          majorMinorAssignmentMode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The way major and minor number should be assigned to nodes in the network. ('Unique', 'Non-unique')",
            }),
          ),
          minor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The minor number to be used in the beacon identifier. Only valid in 'Non-unique' mode.",
            }),
          ),
          scanningEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether APs will scan for Bluetooth enabled clients.',
            }),
          ),
          uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The UUID to be used in the beacon identifier.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdCameraQualityRetentionProfiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdCameraQualityRetentionProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          audioRecordingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not to record audio. Can be either true or false. Defaults to false.',
            }),
          ),
          cloudArchiveEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
            }),
          ),
          maxRetentionDays: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be one of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 30, 60, 90] days.",
            }),
          ),
          motionBasedRetentionEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
            }),
          ),
          motionDetectorVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the new profile. Must be unique. This parameter is required.',
          }),
          restrictedBandwidthModeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
            }),
          ),
          scheduleId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Schedule for which this camera will record video, or 'null' to always record.",
            }),
          ),
          videoSettings: Schema.optionalKey(
            Schema.Struct({
              'MV12/MV22/MV72': Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals(['1280x720', '1920x1080']).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                  }),
                }).annotate({
                  description: 'Quality and resolution for MV12/MV22/MV72 camera models.',
                }),
              ),
              MV12WE: Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals(['1280x720', '1920x1080']).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                  }),
                }).annotate({ description: 'Quality and resolution for MV12WE camera models.' }),
              ),
              MV13: Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals(['1080x1080', '2688x1512']).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2688x1512'.",
                  }),
                }).annotate({ description: 'Quality and resolution for MV13 camera models.' }),
              ),
              'MV21/MV71': Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literal('1280x720').annotate({
                    description: "Resolution of the camera. Can be one of '1280x720'.",
                  }),
                }).annotate({ description: 'Quality and resolution for MV21/MV71 camera models.' }),
              ),
              'MV22X/MV72X': Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals(['1280x720', '1920x1080', '2688x1512']).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1280x720', '1920x1080' or '2688x1512'.",
                  }),
                }).annotate({
                  description: 'Quality and resolution for MV22X/MV72X camera models.',
                }),
              ),
              MV32: Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals(['1080x1080', '2058x2058']).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2058x2058'.",
                  }),
                }).annotate({ description: 'Quality and resolution for MV32 camera models.' }),
              ),
              MV33: Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals(['1080x1080', '2112x2112']).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                  }),
                }).annotate({ description: 'Quality and resolution for MV33 camera models.' }),
              ),
              MV52: Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals([
                    '1280x720',
                    '1920x1080',
                    '2688x1512',
                    '3840x2160',
                  ]).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1280x720', '1920x1080', '2688x1512' or '3840x2160'.",
                  }),
                }).annotate({ description: 'Quality and resolution for MV52 camera models.' }),
              ),
              MV63: Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals(['1920x1080', '2688x1512']).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1920x1080' or '2688x1512'.",
                  }),
                }).annotate({ description: 'Quality and resolution for MV63 camera models.' }),
              ),
              MV63X: Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals(['1920x1080', '2688x1512', '3840x2160']).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
                  }),
                }).annotate({ description: 'Quality and resolution for MV63X camera models.' }),
              ),
              MV93: Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals(['1080x1080', '2112x2112']).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                  }),
                }).annotate({ description: 'Quality and resolution for MV93 camera models.' }),
              ),
              MV93X: Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals(['1080x1080', '2112x2112', '2880x2880']).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
                  }),
                }).annotate({ description: 'Quality and resolution for MV93X camera models.' }),
              ),
            }).annotate({
              description: 'Video quality and resolution settings for all the camera models.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, qualityRetentionProfileId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          qualityRetentionProfileId: Schema.String,
          audioRecordingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not to record audio. Can be either true or false. Defaults to false.',
            }),
          ),
          cloudArchiveEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Create redundant video backup using Cloud Archive. Can be either true or false. Defaults to false.',
            }),
          ),
          maxRetentionDays: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The maximum number of days for which the data will be stored, or 'null' to keep data until storage space runs out. If the former, it can be one of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 30, 60, 90] days.",
            }),
          ),
          motionBasedRetentionEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Deletes footage older than 3 days in which no motion was detected. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
            }),
          ),
          motionDetectorVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the new profile. Must be unique.' }),
          ),
          restrictedBandwidthModeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Disable features that require additional bandwidth such as Motion Recap. Can be either true or false. Defaults to false. This setting does not apply to MV2 cameras.',
            }),
          ),
          scheduleId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Schedule for which this camera will record video, or 'null' to always record.",
            }),
          ),
          videoSettings: Schema.optionalKey(
            Schema.Struct({
              'MV12/MV22/MV72': Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals(['1280x720', '1920x1080']).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                  }),
                }).annotate({
                  description: 'Quality and resolution for MV12/MV22/MV72 camera models.',
                }),
              ),
              MV12WE: Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals(['1280x720', '1920x1080']).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1280x720' or '1920x1080'.",
                  }),
                }).annotate({ description: 'Quality and resolution for MV12WE camera models.' }),
              ),
              MV13: Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals(['1080x1080', '2688x1512']).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2688x1512'.",
                  }),
                }).annotate({ description: 'Quality and resolution for MV13 camera models.' }),
              ),
              'MV21/MV71': Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literal('1280x720').annotate({
                    description: "Resolution of the camera. Can be one of '1280x720'.",
                  }),
                }).annotate({ description: 'Quality and resolution for MV21/MV71 camera models.' }),
              ),
              'MV22X/MV72X': Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals(['1280x720', '1920x1080', '2688x1512']).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1280x720', '1920x1080' or '2688x1512'.",
                  }),
                }).annotate({
                  description: 'Quality and resolution for MV22X/MV72X camera models.',
                }),
              ),
              MV32: Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals(['1080x1080', '2058x2058']).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2058x2058'.",
                  }),
                }).annotate({ description: 'Quality and resolution for MV32 camera models.' }),
              ),
              MV33: Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals(['1080x1080', '2112x2112']).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                  }),
                }).annotate({ description: 'Quality and resolution for MV33 camera models.' }),
              ),
              MV52: Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals([
                    '1280x720',
                    '1920x1080',
                    '2688x1512',
                    '3840x2160',
                  ]).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1280x720', '1920x1080', '2688x1512' or '3840x2160'.",
                  }),
                }).annotate({ description: 'Quality and resolution for MV52 camera models.' }),
              ),
              MV63: Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals(['1920x1080', '2688x1512']).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1920x1080' or '2688x1512'.",
                  }),
                }).annotate({ description: 'Quality and resolution for MV63 camera models.' }),
              ),
              MV63X: Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals(['1920x1080', '2688x1512', '3840x2160']).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1920x1080', '2688x1512' or '3840x2160'.",
                  }),
                }).annotate({ description: 'Quality and resolution for MV63X camera models.' }),
              ),
              MV93: Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals(['1080x1080', '2112x2112']).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080' or '2112x2112'.",
                  }),
                }).annotate({ description: 'Quality and resolution for MV93 camera models.' }),
              ),
              MV93X: Schema.optionalKey(
                Schema.Struct({
                  quality: Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
                    description:
                      "Quality of the camera. Can be one of 'Standard', 'Enhanced' or 'High'.",
                  }),
                  resolution: Schema.Literals(['1080x1080', '2112x2112', '2880x2880']).annotate({
                    description:
                      "Resolution of the camera. Can be one of '1080x1080', '2112x2112' or '2880x2880'.",
                  }),
                }).annotate({ description: 'Quality and resolution for MV93X camera models.' }),
              ),
            }).annotate({
              description: 'Video quality and resolution settings for all the camera models.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, qualityRetentionProfileId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdCameraSchedules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdCamerasSerialSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          serial: Schema.String,
          fullframe: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '[optional] If set to "true" the snapshot will be taken at full sensor resolution. This will error if used with timestamp.',
            }),
          ),
          timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                '[optional] The snapshot will be taken from this time on the camera. The timestamp is expected to be in ISO 8601 format. If no timestamp is specified, we will assume current time.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdCamerasSerialVideoLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          serial: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdCellularFirewallRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdCellularFirewallRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          rules: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comment: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Description of the rule (optional)' }),
                ),
                destCidr: Schema.String.annotate({
                  description:
                    "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                }),
                destPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                policy: Schema.Literals(['allow', 'deny']).annotate({
                  description: "'allow' or 'deny' traffic specified by this rule",
                }),
                protocol: Schema.Literals(['any', 'icmp', 'icmp6', 'tcp', 'udp']).annotate({
                  description:
                    "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                }),
                srcCidr: Schema.String.annotate({
                  description:
                    "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                }),
                srcPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                syslogEnabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                  }),
                ),
              }),
            ).annotate({
              description:
                'An ordered array of the firewall rules (not including the default rule)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          perPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Short description of the client' }),
          ),
          firstSeen: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp client was first seen in the network',
            }),
          ),
          groupPolicy8021x: Schema.optionalKey(
            Schema.String.annotate({ description: '802.1x group policy of the client' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the client' })),
          ip: Schema.optionalKey(
            Schema.String.annotate({ description: 'The IP address of the client' }),
          ),
          ip6: Schema.optionalKey(
            Schema.String.annotate({ description: 'The IPv6 address of the client' }),
          ),
          ip6Local: Schema.optionalKey(
            Schema.String.annotate({ description: 'Local IPv6 address of the client' }),
          ),
          lastSeen: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp client was last seen in the network',
            }),
          ),
          mac: Schema.optionalKey(
            Schema.String.annotate({ description: 'The MAC address of the client' }),
          ),
          manufacturer: Schema.optionalKey(
            Schema.String.annotate({ description: 'Manufacturer of the client' }),
          ),
          notes: Schema.optionalKey(Schema.String.annotate({ description: 'Notes on the client' })),
          os: Schema.optionalKey(
            Schema.String.annotate({ description: 'The operating system of the client' }),
          ),
          recentDeviceMac: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The MAC address of the node that the device was last connected to',
            }),
          ),
          recentDeviceName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the node the device was last connected to',
            }),
          ),
          recentDeviceSerial: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The serial of the node the device was last connected to',
            }),
          ),
          smInstalled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Status of SM for the client' }),
          ),
          ssid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the SSID that the client is connected to',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['Offline', 'Online']).annotate({
              description: 'The connection status of the client',
            }),
          ),
          switchport: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The switch port that the client is connected to',
            }),
          ),
          usage: Schema.optionalKey(
            Schema.Struct({
              recv: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Usage received by the client' }),
              ),
              sent: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Usage sent by the client' }),
              ),
            }).annotate({ description: 'Usage, sent and received' }),
          ),
          user: Schema.optionalKey(
            Schema.String.annotate({ description: 'The username of the user of the client' }),
          ),
          vlan: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the VLAN that the client is connected to',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClientsConnectionStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
          ssid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          vlan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          apTag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClientsLatencyStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
          ssid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          vlan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          apTag: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdClientsProvision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          devicePolicy: Schema.Literals([
            'Allowed',
            'Blocked',
            'Group policy',
            'Normal',
            'Per connection',
            'Whitelisted',
          ]).annotate({
            description:
              "The policy to apply to the specified client. Can be 'Group policy', 'Whitelisted', 'Allowed', 'Blocked', 'Per connection' or 'Normal'. Required.",
          }),
          groupPolicyId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
            }),
          ),
          mac: Schema.String.annotate({ description: 'The MAC address of the client. Required.' }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The display name for the client. Optional. Limited to 255 bytes.',
            }),
          ),
          policiesBySecurityAppliance: Schema.optionalKey(
            Schema.Struct({
              devicePolicy: Schema.optionalKey(
                Schema.Literals(['Blocked', 'Normal', 'Whitelisted']).annotate({
                  description:
                    "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked' or 'Normal'. Required.",
                }),
              ),
            }).annotate({
              description:
                'An object, describing what the policy-connection association is for the security appliance. (Only relevant if the security appliance is actually within the network)',
            }),
          ),
          policiesBySsid: Schema.optionalKey(
            Schema.Struct({
              '0': Schema.optionalKey(
                Schema.Struct({
                  devicePolicy: Schema.Literals([
                    'Blocked',
                    'Group policy',
                    'Normal',
                    'Whitelisted',
                  ]).annotate({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                  groupPolicyId: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                }).annotate({ description: 'The number for the SSID' }),
              ),
              '1': Schema.optionalKey(
                Schema.Struct({
                  devicePolicy: Schema.Literals([
                    'Blocked',
                    'Group policy',
                    'Normal',
                    'Whitelisted',
                  ]).annotate({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                  groupPolicyId: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                }).annotate({ description: 'The number for the SSID' }),
              ),
              '2': Schema.optionalKey(
                Schema.Struct({
                  devicePolicy: Schema.Literals([
                    'Blocked',
                    'Group policy',
                    'Normal',
                    'Whitelisted',
                  ]).annotate({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                  groupPolicyId: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                }).annotate({ description: 'The number for the SSID' }),
              ),
              '3': Schema.optionalKey(
                Schema.Struct({
                  devicePolicy: Schema.Literals([
                    'Blocked',
                    'Group policy',
                    'Normal',
                    'Whitelisted',
                  ]).annotate({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                  groupPolicyId: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                }).annotate({ description: 'The number for the SSID' }),
              ),
              '4': Schema.optionalKey(
                Schema.Struct({
                  devicePolicy: Schema.Literals([
                    'Blocked',
                    'Group policy',
                    'Normal',
                    'Whitelisted',
                  ]).annotate({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                  groupPolicyId: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                }).annotate({ description: 'The number for the SSID' }),
              ),
              '5': Schema.optionalKey(
                Schema.Struct({
                  devicePolicy: Schema.Literals([
                    'Blocked',
                    'Group policy',
                    'Normal',
                    'Whitelisted',
                  ]).annotate({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                  groupPolicyId: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                }).annotate({ description: 'The number for the SSID' }),
              ),
              '6': Schema.optionalKey(
                Schema.Struct({
                  devicePolicy: Schema.Literals([
                    'Blocked',
                    'Group policy',
                    'Normal',
                    'Whitelisted',
                  ]).annotate({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                  groupPolicyId: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                }).annotate({ description: 'The number for the SSID' }),
              ),
              '7': Schema.optionalKey(
                Schema.Struct({
                  devicePolicy: Schema.Literals([
                    'Blocked',
                    'Group policy',
                    'Normal',
                    'Whitelisted',
                  ]).annotate({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                  groupPolicyId: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                }).annotate({ description: 'The number for the SSID' }),
              ),
              '8': Schema.optionalKey(
                Schema.Struct({
                  devicePolicy: Schema.Literals([
                    'Blocked',
                    'Group policy',
                    'Normal',
                    'Whitelisted',
                  ]).annotate({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                  groupPolicyId: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                }).annotate({ description: 'The number for the SSID' }),
              ),
              '9': Schema.optionalKey(
                Schema.Struct({
                  devicePolicy: Schema.Literals([
                    'Blocked',
                    'Group policy',
                    'Normal',
                    'Whitelisted',
                  ]).annotate({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                  groupPolicyId: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                }).annotate({ description: 'The number for the SSID' }),
              ),
              '10': Schema.optionalKey(
                Schema.Struct({
                  devicePolicy: Schema.Literals([
                    'Blocked',
                    'Group policy',
                    'Normal',
                    'Whitelisted',
                  ]).annotate({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                  groupPolicyId: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                }).annotate({ description: 'The number for the SSID' }),
              ),
              '11': Schema.optionalKey(
                Schema.Struct({
                  devicePolicy: Schema.Literals([
                    'Blocked',
                    'Group policy',
                    'Normal',
                    'Whitelisted',
                  ]).annotate({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                  groupPolicyId: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                }).annotate({ description: 'The number for the SSID' }),
              ),
              '12': Schema.optionalKey(
                Schema.Struct({
                  devicePolicy: Schema.Literals([
                    'Blocked',
                    'Group policy',
                    'Normal',
                    'Whitelisted',
                  ]).annotate({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                  groupPolicyId: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                }).annotate({ description: 'The number for the SSID' }),
              ),
              '13': Schema.optionalKey(
                Schema.Struct({
                  devicePolicy: Schema.Literals([
                    'Blocked',
                    'Group policy',
                    'Normal',
                    'Whitelisted',
                  ]).annotate({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                  groupPolicyId: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                }).annotate({ description: 'The number for the SSID' }),
              ),
              '14': Schema.optionalKey(
                Schema.Struct({
                  devicePolicy: Schema.Literals([
                    'Blocked',
                    'Group policy',
                    'Normal',
                    'Whitelisted',
                  ]).annotate({
                    description:
                      "The policy to apply to the specified client. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
                  }),
                  groupPolicyId: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The ID of the desired group policy to apply to the client. Required if \'devicePolicy\' is set to "Group policy". Otherwise this is ignored.',
                    }),
                  ),
                }).annotate({ description: 'The number for the SSID' }),
              ),
            }).annotate({
              description:
                "An object, describing the policy-connection associations for each active SSID within the network. Keys should be the number of enabled SSIDs, mapping to an object describing the client's policy",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClientsClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClientsClientIdConnectionStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          clientId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
          ssid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          vlan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          apTag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClientsClientIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          clientId: Schema.String,
          perPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClientsClientIdLatencyHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          clientId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          resolution: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClientsClientIdLatencyStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          clientId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
          ssid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          vlan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          apTag: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClientsClientIdPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdClientsClientIdPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          clientId: Schema.String,
          devicePolicy: Schema.String.annotate({
            description:
              "The policy to assign. Can be 'Whitelisted', 'Blocked', 'Normal' or 'Group policy'. Required.",
          }),
          groupPolicyId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "[optional] If 'devicePolicy' is set to 'Group policy' this param is used to specify the group policy ID.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClientsClientIdSplashAuthorizationStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdClientsClientIdSplashAuthorizationStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          clientId: Schema.String,
          ssids: Schema.Struct({
            '0': Schema.optionalKey(
              Schema.Struct({
                isAuthorized: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              }).annotate({ description: 'Splash authorization for SSID 0' }),
            ),
            '1': Schema.optionalKey(
              Schema.Struct({
                isAuthorized: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              }).annotate({ description: 'Splash authorization for SSID 1' }),
            ),
            '2': Schema.optionalKey(
              Schema.Struct({
                isAuthorized: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              }).annotate({ description: 'Splash authorization for SSID 2' }),
            ),
            '3': Schema.optionalKey(
              Schema.Struct({
                isAuthorized: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              }).annotate({ description: 'Splash authorization for SSID 3' }),
            ),
            '4': Schema.optionalKey(
              Schema.Struct({
                isAuthorized: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              }).annotate({ description: 'Splash authorization for SSID 4' }),
            ),
            '5': Schema.optionalKey(
              Schema.Struct({
                isAuthorized: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              }).annotate({ description: 'Splash authorization for SSID 5' }),
            ),
            '6': Schema.optionalKey(
              Schema.Struct({
                isAuthorized: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              }).annotate({ description: 'Splash authorization for SSID 6' }),
            ),
            '7': Schema.optionalKey(
              Schema.Struct({
                isAuthorized: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              }).annotate({ description: 'Splash authorization for SSID 7' }),
            ),
            '8': Schema.optionalKey(
              Schema.Struct({
                isAuthorized: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              }).annotate({ description: 'Splash authorization for SSID 8' }),
            ),
            '9': Schema.optionalKey(
              Schema.Struct({
                isAuthorized: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              }).annotate({ description: 'Splash authorization for SSID 9' }),
            ),
            '10': Schema.optionalKey(
              Schema.Struct({
                isAuthorized: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              }).annotate({ description: 'Splash authorization for SSID 10' }),
            ),
            '11': Schema.optionalKey(
              Schema.Struct({
                isAuthorized: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              }).annotate({ description: 'Splash authorization for SSID 11' }),
            ),
            '12': Schema.optionalKey(
              Schema.Struct({
                isAuthorized: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              }).annotate({ description: 'Splash authorization for SSID 12' }),
            ),
            '13': Schema.optionalKey(
              Schema.Struct({
                isAuthorized: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              }).annotate({ description: 'Splash authorization for SSID 13' }),
            ),
            '14': Schema.optionalKey(
              Schema.Struct({
                isAuthorized: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'New authorization status for the SSID (true, false).',
                  }),
                ),
              }).annotate({ description: 'Splash authorization for SSID 14' }),
            ),
          }).annotate({
            description:
              "The target SSIDs. Each SSID must be enabled and must have Click-through splash enabled. For each SSID where isAuthorized is true, the expiration time will automatically be set according to the SSID's splash frequency. Not all networks support configuring all SSIDs",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdClientsClientIdUsageHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, clientId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdConnectionStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
          ssid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          vlan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          apTag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdContentFiltering: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdContentFiltering: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          allowedUrlPatterns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of URL patterns that are allowed',
            }),
          ),
          blockedUrlCategories: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of URL categories to block',
            }),
          ),
          blockedUrlPatterns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of URL patterns that are blocked',
            }),
          ),
          urlCategoryListSize: Schema.optionalKey(
            Schema.Literals(['fullList', 'topSites']).annotate({
              description: "URL category list size which is either 'topSites' or 'fullList'",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdContentFilteringCategories: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdDevices: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdDevicesClaim: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          serial: Schema.optionalKey(
            Schema.String.annotate({ description: '[DEPRECATED] The serial of a device to claim' }),
          ),
          serials: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of serials of devices to claim',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdDevicesConnectionStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
          ssid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          vlan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          apTag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdDevicesLatencyStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
          ssid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          vlan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          apTag: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdDevicesSerial: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, serial: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdDevicesSerial: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          serial: Schema.String,
          address: Schema.optionalKey(
            Schema.String.annotate({ description: 'The address of a device' }),
          ),
          floorPlanId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The floor plan to associate to this device. null disassociates the device from the floorplan.',
            }),
          ),
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The latitude of a device' }),
          ),
          lng: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The longitude of a device' }),
          ),
          moveMapMarker: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not to set the latitude and longitude of a device based on the new address. Only applies when lat and lng are not specified.',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of a device' })),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The notes for the device. String. Limited to 255 characters.',
            }),
          ),
          switchProfileId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of a switch profile to bind to the device (for available switch profiles, see the 'Switch Profiles' endpoint). Use null to unbind the switch device from the current profile. For a device to be bindable to a switch profile, it must (1) be a switch, and (2) belong to a network that is bound to a configuration template.",
            }),
          ),
          tags: Schema.optionalKey(Schema.String.annotate({ description: 'The tags of a device' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdDevicesSerialConnectionStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          serial: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
          ssid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          vlan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          apTag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdDevicesSerialLatencyStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          serial: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
          ssid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          vlan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          apTag: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdDevicesSerialLossAndLatencyHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          serial: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          resolution: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          uplink: Schema.optionalKey(Schema.Literals(['cellular', 'wan1', 'wan2'])),
          ip: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdDevicesSerialPerformance: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, serial: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdDevicesSerialReboot: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, serial: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdDevicesSerialRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, serial: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdDevicesSerialUplink: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, serial: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdDevicesSerialWirelessStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, serial: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          productType: Schema.optionalKey(Schema.String),
          includedEventTypes: Schema.optionalKey(Schema.Array(Schema.String)),
          excludedEventTypes: Schema.optionalKey(Schema.Array(Schema.String)),
          deviceMac: Schema.optionalKey(Schema.String),
          deviceSerial: Schema.optionalKey(Schema.String),
          deviceName: Schema.optionalKey(Schema.String),
          clientIp: Schema.optionalKey(Schema.String),
          clientMac: Schema.optionalKey(Schema.String),
          clientName: Schema.optionalKey(Schema.String),
          smDeviceMac: Schema.optionalKey(Schema.String),
          smDeviceName: Schema.optionalKey(Schema.String),
          perPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdEventsEventTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdFailedConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
          ssid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          vlan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          apTag: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          clientId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdFirewalledServices: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdFirewalledServicesService: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, service: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdFirewalledServicesService: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          service: Schema.String,
          access: Schema.Literals(['blocked', 'restricted', 'unrestricted']).annotate({
            description:
              'A string indicating the rule for which IPs are allowed to use the specified service. Acceptable values are "blocked" (no remote IPs can access the service), "restricted" (only whitelisted IPs can access the service), and "unrestriced" (any remote IP can access the service). This field is required',
          }),
          allowedIps: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array of whitelisted IPs that can access the service. This field is required if "access" is set to "restricted". Otherwise this field is ignored',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdFloorPlans: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdFloorPlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          bottomLeftCorner: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Latitude' }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Longitude' }),
              ),
            }).annotate({
              description:
                'The longitude and latitude of the bottom left corner of your floor plan.',
            }),
          ),
          bottomRightCorner: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Latitude' }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Longitude' }),
              ),
            }).annotate({
              description:
                'The longitude and latitude of the bottom right corner of your floor plan.',
            }),
          ),
          center: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Latitude' }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Longitude' }),
              ),
            }).annotate({
              description:
                "The longitude and latitude of the center of your floor plan. The 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
            }),
          ),
          imageContents: Schema.String.annotate({
            description:
              'The file contents (a base 64 encoded string) of your image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in.',
          }),
          name: Schema.String.annotate({ description: 'The name of your floor plan.' }),
          topLeftCorner: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Latitude' }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Longitude' }),
              ),
            }).annotate({
              description: 'The longitude and latitude of the top left corner of your floor plan.',
            }),
          ),
          topRightCorner: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Latitude' }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Longitude' }),
              ),
            }).annotate({
              description: 'The longitude and latitude of the top right corner of your floor plan.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdFloorPlansFloorPlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, floorPlanId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdFloorPlansFloorPlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          floorPlanId: Schema.String,
          bottomLeftCorner: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Latitude' }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Longitude' }),
              ),
            }).annotate({
              description:
                'The longitude and latitude of the bottom left corner of your floor plan.',
            }),
          ),
          bottomRightCorner: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Latitude' }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Longitude' }),
              ),
            }).annotate({
              description:
                'The longitude and latitude of the bottom right corner of your floor plan.',
            }),
          ),
          center: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Latitude' }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Longitude' }),
              ),
            }).annotate({
              description:
                "The longitude and latitude of the center of your floor plan. If you want to change the geolocation data of your floor plan, either the 'center' or two adjacent corners (e.g. 'topLeftCorner' and 'bottomLeftCorner') must be specified. If 'center' is specified, the floor plan is placed over that point with no rotation. If two adjacent corners are specified, the floor plan is rotated to line up with the two specified points. The aspect ratio of the floor plan's image is preserved regardless of which corners/center are specified. (This means if that more than two corners are specified, only two corners may be used to preserve the floor plan's aspect ratio.). No two points can have the same latitude, longitude pair.",
            }),
          ),
          imageContents: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The file contents (a base 64 encoded string) of your new image. Supported formats are PNG, GIF, and JPG. Note that all images are saved as PNG files, regardless of the format they are uploaded in. If you upload a new image, and you do NOT specify any new geolocation fields ('center, 'topLeftCorner', etc), the floor plan will be recentered with no rotation in order to maintain the aspect ratio of your new image.",
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of your floor plan.' }),
          ),
          topLeftCorner: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Latitude' }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Longitude' }),
              ),
            }).annotate({
              description: 'The longitude and latitude of the top left corner of your floor plan.',
            }),
          ),
          topRightCorner: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Latitude' }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Longitude' }),
              ),
            }).annotate({
              description: 'The longitude and latitude of the top right corner of your floor plan.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdFloorPlansFloorPlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, floorPlanId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdL3FirewallRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdL3FirewallRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          rules: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comment: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Description of the rule (optional)' }),
                ),
                destCidr: Schema.String.annotate({
                  description:
                    "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                }),
                destPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                policy: Schema.Literals(['allow', 'deny']).annotate({
                  description: "'allow' or 'deny' traffic specified by this rule",
                }),
                protocol: Schema.Literals(['any', 'icmp', 'icmp6', 'tcp', 'udp']).annotate({
                  description:
                    "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                }),
                srcCidr: Schema.String.annotate({
                  description:
                    "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                }),
                srcPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                syslogEnabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                  }),
                ),
              }),
            ).annotate({
              description:
                'An ordered array of the firewall rules (not including the default rule)',
            }),
          ),
          syslogDefaultRule: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdL7FirewallRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdL7FirewallRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          rules: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                policy: Schema.optionalKey(
                  Schema.Literal('deny').annotate({
                    description: "'Deny' traffic specified by this rule",
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals([
                    'application',
                    'applicationCategory',
                    'host',
                    'ipRange',
                    'port',
                  ]).annotate({
                    description:
                      "Type of the L7 rule. One of: 'application', 'applicationCategory', 'host', 'port', 'ipRange'",
                  }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "The 'value' of what you want to block. Format of 'value' varies depending on type of the rule. The application categories and application ids can be retrieved from the the 'MX L7 application categories' endpoint. The countries follow the two-letter ISO 3166-1 alpha-2 format.",
                  }),
                ),
              }),
            ).annotate({ description: 'An ordered array of the MX L7 firewall rules' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdL7FirewallRulesApplicationCategories: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdLatencyStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          band: Schema.optionalKey(Schema.Literals(['2.4', '5'])),
          ssid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          vlan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          apTag: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdMerakiAuthUsers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, merakiAuthUserId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdOneToManyNatRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdOneToManyNatRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          rules: Schema.Array(
            Schema.Struct({
              portRules: Schema.Array(
                Schema.Struct({
                  allowedIps: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "Remote IP addresses or ranges that are permitted to access the internal resource via this port forwarding rule, or 'any'",
                    }),
                  ),
                  localIp: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Local IP address to which traffic will be forwarded',
                    }),
                  ),
                  localPort: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Destination port of the forwarded traffic that will be sent from the MX to the specified host on the LAN. If you simply wish to forward the traffic without translating the port, this should be the same as the Public port',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'A description of the rule' }),
                  ),
                  protocol: Schema.optionalKey(
                    Schema.Literals(['tcp', 'udp']).annotate({ description: "'tcp' or 'udp'" }),
                  ),
                  publicPort: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Destination port of the traffic that is arriving on the WAN',
                    }),
                  ),
                }),
              ).annotate({ description: 'An array of associated forwarding rules' }),
              publicIp: Schema.String.annotate({
                description:
                  'The IP address that will be used to access the internal resource from the WAN',
              }),
              uplink: Schema.Literals(['internet1', 'internet2']).annotate({
                description:
                  "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2')",
              }),
            }),
          ).annotate({ description: 'An array of 1:Many nat rules' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdOneToOneNatRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdOneToOneNatRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          rules: Schema.Array(
            Schema.Struct({
              allowedInbound: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    allowedIps: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          "An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges, or 'any'",
                      }),
                    ),
                    destinationPorts: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'An array of ports or port ranges that will be forwarded to the host on the LAN',
                      }),
                    ),
                    protocol: Schema.optionalKey(
                      Schema.Literals(['any', 'icmp-ping', 'tcp', 'udp']).annotate({
                        description: "Either of the following: 'tcp', 'udp', 'icmp-ping' or 'any'",
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'The ports this mapping will provide access on, and the remote IPs that will be allowed access to the resource',
                }),
              ),
              lanIp: Schema.String.annotate({
                description:
                  'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
              }),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'A descriptive name for the rule' }),
              ),
              publicIp: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The IP address that will be used to access the internal resource from the WAN',
                }),
              ),
              uplink: Schema.optionalKey(
                Schema.Literals(['internet1', 'internet2']).annotate({
                  description:
                    "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2')",
                }),
              ),
            }),
          ).annotate({ description: 'An array of 1:1 nat rules' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdPiiPiiKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          username: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          imei: Schema.optionalKey(Schema.String),
          bluetoothMac: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdPiiRequests: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdPiiRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          datasets: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The datasets related to the provided key that should be deleted. Only applies to "delete" requests. The value "all" will be expanded to all datasets applicable to this type. The datasets by applicable to each type are: mac (usage, events, traffic), email (users, loginAttempts), username (users, loginAttempts), bluetoothMac (client, connectivity), smDeviceId (device), smUserId (user)',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email of a network user account. Only applies to "delete" requests.',
            }),
          ),
          mac: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The MAC of a network client device. Applies to both "restrict processing" and "delete" requests.',
            }),
          ),
          smDeviceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The sm_device_id of a Systems Manager device. The only way to "restrict processing" or "delete" a Systems Manager device. Must include "device" in the dataset for a "delete" request to destroy the device.',
            }),
          ),
          smUserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The sm_user_id of a Systems Manager user. The only way to "restrict processing" or "delete" a Systems Manager user. Must include "user" in the dataset for a "delete" request to destroy the user.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['delete', 'restrict processing']).annotate({
              description: 'One of "delete" or "restrict processing"',
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The username of a network log in. Only applies to "delete" requests.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdPiiRequestsRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, requestId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdPiiRequestsRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, requestId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdPiiSmDevicesForKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          username: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          imei: Schema.optionalKey(Schema.String),
          bluetoothMac: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdPiiSmOwnersForKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          username: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          imei: Schema.optionalKey(Schema.String),
          bluetoothMac: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdPortForwardingRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdPortForwardingRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          rules: Schema.Array(
            Schema.Struct({
              allowedIps: Schema.Array(Schema.String).annotate({
                description:
                  'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges (or any)',
              }),
              lanIp: Schema.String.annotate({
                description:
                  'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
              }),
              localPort: Schema.String.annotate({
                description:
                  'A port or port ranges that will receive the forwarded traffic from the WAN',
              }),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'A descriptive name for the rule' }),
              ),
              protocol: Schema.Literals(['tcp', 'udp']).annotate({ description: 'TCP or UDP' }),
              publicPort: Schema.String.annotate({
                description: 'A port or port ranges that will be forwarded to the host on the LAN',
              }),
              uplink: Schema.optionalKey(
                Schema.Literals(['both', 'internet1', 'internet2']).annotate({
                  description:
                    "The physical WAN interface on which the traffic will arrive ('internet1' or, if available, 'internet2' or 'both')",
                }),
              ),
            }),
          ).annotate({ description: 'An array of port forwarding params' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSecurityIntrusionSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSecurityIntrusionSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          idsRulesets: Schema.optionalKey(
            Schema.Literals(['balanced', 'connectivity', 'security']).annotate({
              description:
                "Set the detection ruleset 'connectivity'/'balanced'/'security' (optional - omitting will leave current config unchanged). Default value is 'balanced' if none currently saved",
            }),
          ),
          mode: Schema.optionalKey(
            Schema.Literals(['detection', 'disabled', 'prevention']).annotate({
              description:
                "Set mode to 'disabled'/'detection'/'prevention' (optional - omitting will leave current config unchanged)",
            }),
          ),
          protectedNetworks: Schema.optionalKey(
            Schema.Struct({
              excludedCidr: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    "list of IP addresses or subnets being excluded from protection (required if 'useDefault' is false)",
                }),
              ),
              includedCidr: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    "list of IP addresses or subnets being protected (required if 'useDefault' is false)",
                }),
              ),
              useDefault: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'true/false whether to use special IPv4 addresses: https://tools.ietf.org/html/rfc5735 (required). Default value is true if none currently saved',
                }),
              ),
            }).annotate({
              description:
                "Set the included/excluded networks from the intrusion engine (optional - omitting will leave current config unchanged). This is available only in 'passthrough' mode",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSecurityMalwareSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSecurityMalwareSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          allowedFiles: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comment: Schema.String.annotate({
                  description: 'Comment about the allowed entity',
                }),
                sha256: Schema.String.annotate({ description: 'The file sha256 hash to allow' }),
              }),
            ).annotate({
              description:
                'The sha256 digests of files that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
            }),
          ),
          allowedUrls: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comment: Schema.String.annotate({
                  description: 'Comment about the allowed entity',
                }),
                url: Schema.String.annotate({ description: 'The url to allow' }),
              }),
            ).annotate({
              description:
                'The urls that should be permitted by the malware detection engine. If omitted, the current config will remain unchanged. This is available only if your network supports AMP allow listing',
            }),
          ),
          mode: Schema.Literals(['disabled', 'enabled']).annotate({
            description: "Set mode to 'enabled' to enable malware prevention, otherwise 'disabled'",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSecurityEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          perPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSiteToSiteVpn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSiteToSiteVpn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          hubs: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                hubId: Schema.String.annotate({ description: 'The network ID of the hub.' }),
                useDefaultRoute: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      "Only valid in 'spoke' mode. Indicates whether default route traffic should be sent to this hub.",
                  }),
                ),
              }),
            ).annotate({
              description:
                'The list of VPN hubs, in order of preference. In spoke mode, at least 1 hub is required.',
            }),
          ),
          mode: Schema.Literals(['hub', 'none', 'spoke']).annotate({
            description: "The site-to-site VPN mode. Can be one of 'none', 'spoke' or 'hub'",
          }),
          subnets: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                localSubnet: Schema.String.annotate({
                  description: 'The CIDR notation subnet used within the VPN',
                }),
                useVpn: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates the presence of the subnet in the VPN',
                  }),
                ),
              }),
            ).annotate({ description: 'The list of subnets and their VPN presence.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSmBypassActivationLockAttempts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          ids: Schema.Array(Schema.String).annotate({
            description: 'The ids of the devices to attempt activation lock bypass.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, attemptId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSmDeviceFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          deviceFields: Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'New name for the device' }),
            ),
            notes: Schema.optionalKey(
              Schema.String.annotate({ description: 'New notes for the device' }),
            ),
          }).annotate({
            description: 'The new fields of the device. Each field of this object is optional.',
          }),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the device to be modified.' }),
          ),
          serial: Schema.optionalKey(
            Schema.String.annotate({ description: 'The serial of the device to be modified.' }),
          ),
          wifiMac: Schema.optionalKey(
            Schema.String.annotate({ description: 'The wifiMac of the device to be modified.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSmDeviceWipe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the device to be wiped.' }),
          ),
          pin: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The pin number (a six digit value) for wiping a macOS device. Required only for macOS devices.',
            }),
          ),
          serial: Schema.optionalKey(
            Schema.String.annotate({ description: 'The serial of the device to be wiped.' }),
          ),
          wifiMac: Schema.optionalKey(
            Schema.String.annotate({ description: 'The wifiMac of the device to be wiped.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSmDeviceDeviceIdRefreshDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          fields: Schema.optionalKey(Schema.String),
          wifiMacs: Schema.optionalKey(Schema.String),
          serials: Schema.optionalKey(Schema.String),
          ids: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          batchSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          batchToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSmDevicesCheckin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          ids: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ids of the devices to be checked-in.' }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be checked-in.',
            }),
          ),
          serials: Schema.optionalKey(
            Schema.String.annotate({ description: 'The serials of the devices to be checked-in.' }),
          ),
          wifiMacs: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The wifiMacs of the devices to be checked-in.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSmDevicesTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          ids: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ids of the devices to be modified.' }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be modified.',
            }),
          ),
          serials: Schema.optionalKey(
            Schema.String.annotate({ description: 'The serials of the devices to be modified.' }),
          ),
          tags: Schema.String.annotate({
            description: 'The tags to be added, deleted, or updated.',
          }),
          updateAction: Schema.String.annotate({
            description:
              'One of add, delete, or update. Only devices that have been modified will be returned.',
          }),
          wifiMacs: Schema.optionalKey(
            Schema.String.annotate({ description: 'The wifiMacs of the devices to be modified.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSmDevicesDeviceIdUnenroll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmProfiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmTargetGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          withDetails: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSmTargetGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of this target group' }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmTargetGroupsTargetGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          targetGroupId: Schema.String,
          withDetails: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSmTargetGroupsTargetGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          targetGroupId: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of this target group' }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdSmTargetGroupsTargetGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, targetGroupId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmUserUserIdDeviceProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, userId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmUserUserIdSoftwares: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, userId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          ids: Schema.optionalKey(Schema.String),
          usernames: Schema.optionalKey(Schema.String),
          emails: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmDeviceIdCellularUsageHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmDeviceIdCerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmDeviceIdDeviceProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmDeviceIdNetworkAdapters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmDeviceIdRestrictions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmDeviceIdSecurityCenters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmDeviceIdSoftwares: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmDeviceIdWlanLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, deviceId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSnmpSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSplashLoginAttempts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          ssidNumber: Schema.optionalKey(
            Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]),
          ),
          loginIdentifier: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSplit: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSsids: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSsidsNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, number: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSsidsNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          number: Schema.String,
          apTagsAndVlanIds: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                tags: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Comma-separated list of AP tags' }),
                ),
                vlanId: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Numerical identifier that is assigned to the VLAN',
                  }),
                ),
              }),
            ).annotate({
              description:
                "The list of tags and VLAN IDs used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
            }),
          ),
          authMode: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                "The association control method for the SSID ('open', 'open-enhanced', 'psk', 'open-with-radius', 'open-with-nac', '8021x-meraki', '8021x-nac', '8021x-radius', '8021x-google', '8021x-localradius', 'ipsk-with-radius' or 'ipsk-without-radius')",
            }),
          ),
          availabilityTags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Accepts a list of tags for this SSID. If availableOnAllAps is false, then the SSID will only be broadcast by APs with tags matching any of the tags in this list.',
            }),
          ),
          availableOnAllAps: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating whether all APs should broadcast the SSID or if it should be restricted to APs matching any availability tags. Can only be false if the SSID has availability tags.',
            }),
          ),
          bandSelection: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The client-serving radio frequencies of this SSID in the default indoor RF profile. ('Dual band operation', '5 GHz band only' or 'Dual band operation with Band Steering')",
            }),
          ),
          concentratorNetworkId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The concentrator to use when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'.",
            }),
          ),
          defaultVlanId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The default VLAN ID used for 'all other APs'. This param is only valid when the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
            }),
          ),
          disassociateClientsOnVpnFailover: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Disassociate clients when 'VPN' concentrator failover occurs in order to trigger clients to re-associate and generate new DHCP requests. This param is only valid if ipAssignmentMode is 'VPN'.",
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether or not the SSID is enabled' }),
          ),
          encryptionMode: Schema.optionalKey(
            Schema.Literals(['wep', 'wpa']).annotate({
              description:
                "The psk encryption mode for the SSID ('wep' or 'wpa'). This param is only valid if the authMode is 'psk'",
            }),
          ),
          enterpriseAdminAccess: Schema.optionalKey(
            Schema.Literals(['access disabled', 'access enabled']).annotate({
              description:
                "Whether or not an SSID is accessible by 'enterprise' administrators ('access disabled' or 'access enabled')",
            }),
          ),
          ipAssignmentMode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The client IP assignment mode ('NAT mode', 'Bridge mode', 'Layer 3 roaming', 'Ethernet over GRE', 'Layer 3 roaming with a concentrator' or 'VPN')",
            }),
          ),
          lanIsolationEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Boolean indicating whether Layer 2 LAN isolation should be enabled or disabled. Only configurable when ipAssignmentMode is 'Bridge mode'.",
            }),
          ),
          minBitrate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description:
                "The minimum bitrate in Mbps of this SSID in the default indoor RF profile. ('1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54')",
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the SSID' })),
          perClientBandwidthLimitDown: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The download bandwidth limit in Kbps. (0 represents no limit.)',
            }),
          ),
          perClientBandwidthLimitUp: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The upload bandwidth limit in Kbps. (0 represents no limit.)',
            }),
          ),
          psk: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The passkey for the SSID. This param is only valid if the authMode is 'psk'",
            }),
          ),
          radiusAccountingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether or not RADIUS accounting is enabled. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
            }),
          ),
          radiusAccountingServers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                host: Schema.String.annotate({
                  description: 'IP address to which the APs will send RADIUS accounting messages',
                }),
                port: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Port on the RADIUS server that is listening for accounting messages',
                  }),
                ),
                secret: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Shared key used to authenticate messages between the APs and RADIUS server',
                  }),
                ),
              }),
            ).annotate({
              description:
                "The RADIUS accounting 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius' and radiusAccountingEnabled is 'true'",
            }),
          ),
          radiusAttributeForGroupPolicies: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Specify the RADIUS attribute used to look up group policies ('Filter-Id', 'Reply-Message', 'Airespace-ACL-Name' or 'Aruba-User-Role'). Access points must receive this attribute in the RADIUS Access-Accept message",
            }),
          ),
          radiusCoaEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, Meraki devices will act as a RADIUS Dynamic Authorization Server and will respond to RADIUS Change-of-Authorization and Disconnect messages sent by the RADIUS server.',
            }),
          ),
          radiusFailoverPolicy: Schema.optionalKey(
            Schema.Literals(['Allow access', 'Deny access']).annotate({
              description:
                "This policy determines how authentication requests should be handled in the event that all of the configured RADIUS servers are unreachable ('Deny access' or 'Allow access')",
            }),
          ),
          radiusLoadBalancingPolicy: Schema.optionalKey(
            Schema.Literals(['Round robin', 'Strict priority order']).annotate({
              description:
                "This policy determines which RADIUS server will be contacted first in an authentication attempt and the ordering of any necessary retry attempts ('Strict priority order' or 'Round robin')",
            }),
          ),
          radiusOverride: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If true, the RADIUS response can override VLAN tag. This is not valid when ipAssignmentMode is 'NAT mode'.",
            }),
          ),
          radiusServers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                host: Schema.String.annotate({ description: 'IP address of your RADIUS server' }),
                port: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'UDP port the RADIUS server listens on for Access-requests',
                  }),
                ),
                secret: Schema.optionalKey(
                  Schema.String.annotate({ description: 'RADIUS client shared secret' }),
                ),
              }),
            ).annotate({
              description:
                "The RADIUS 802.1X servers to be used for authentication. This param is only valid if the authMode is 'open-with-radius', '8021x-radius' or 'ipsk-with-radius'",
            }),
          ),
          secondaryConcentratorNetworkId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The secondary concentrator to use when the ipAssignmentMode is 'VPN'. If configured, the APs will switch to using this concentrator if the primary concentrator is unreachable. This param is optional. ('disabled' represents no secondary concentrator.)",
            }),
          ),
          splashPage: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                "The type of splash page for the SSID ('None', 'Click-through splash page', 'Billing', 'Password-protected with Meraki RADIUS', 'Password-protected with custom RADIUS', 'Password-protected with Active Directory', 'Password-protected with LDAP', 'SMS authentication', 'Systems Manager Sentry', 'Facebook Wi-Fi', 'Google OAuth', 'Sponsored guest', 'Cisco ISE' or 'Google Apps domain'). This attribute is not supported for template children.",
            }),
          ),
          useVlanTagging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether or not traffic should be directed to use specific VLANs. This param is only valid if the ipAssignmentMode is 'Bridge mode' or 'Layer 3 roaming'",
            }),
          ),
          visible: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating whether APs should advertise or hide this SSID. APs will only broadcast this SSID if set to true',
            }),
          ),
          vlanId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The VLAN ID used for VLAN tagging. This param is only valid when the ipAssignmentMode is 'Layer 3 roaming with a concentrator' or 'VPN'",
            }),
          ),
          walledGardenEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allow access to a configurable list of IP ranges, which users may access prior to sign-on.',
            }),
          ),
          walledGardenRanges: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Specify your walled garden by entering space-separated addresses, ranges using CIDR notation, domain names, and domain wildcards (e.g. 192.168.1.1/24 192.168.37.10/32 www.yahoo.com *.google.com). Meraki's splash page is automatically included in your walled garden.",
            }),
          ),
          wpaEncryptionMode: Schema.optionalKey(
            Schema.Literals([
              'WPA1 and WPA2',
              'WPA1 only',
              'WPA2 only',
              'WPA3 Transition Mode',
              'WPA3 only',
            ]).annotate({
              description:
                "The types of WPA encryption. ('WPA1 only', 'WPA1 and WPA2', 'WPA2 only', 'WPA3 Transition Mode' or 'WPA3 only')",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSsidsNumberL3FirewallRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, number: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSsidsNumberL3FirewallRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          number: Schema.String,
          allowLanAccess: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allow wireless client access to local LAN (boolean value - true allows access and false denies access) (optional)',
            }),
          ),
          rules: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comment: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Description of the rule (optional)' }),
                ),
                destCidr: Schema.String.annotate({
                  description:
                    "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                }),
                destPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                policy: Schema.Literals(['allow', 'deny']).annotate({
                  description: "'allow' or 'deny' traffic specified by this rule",
                }),
                protocol: Schema.Literals(['any', 'icmp', 'icmp6', 'tcp', 'udp']).annotate({
                  description:
                    "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                }),
              }),
            ).annotate({
              description:
                'An ordered array of the firewall rules for this SSID (not including the local LAN access rule or the default rule)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSsidsNumberSplashSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, number: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSsidsNumberSplashSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          number: Schema.String,
          splashUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "[optional] The custom splash URL of the click-through splash page. Note that the URL can be configured without necessarily being used. In order to enable the custom URL, see 'useSplashUrl'",
            }),
          ),
          useSplashUrl: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "[optional] Boolean indicating whether the user will be redirected to the custom splash url. A custom splash URL must be set if this is true. Note that depending on your SSID's access control settings, it may not be possible to use the custom splash URL.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdStaticRoutes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdStaticRoutes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          gatewayIp: Schema.String.annotate({
            description: 'The gateway IP (next hop) of the static route',
          }),
          name: Schema.String.annotate({ description: 'The name of the new static route' }),
          subnet: Schema.String.annotate({ description: 'The subnet of the static route' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdStaticRoutesStaticRouteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, staticRouteId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdStaticRoutesStaticRouteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          staticRouteId: Schema.String,
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The enabled state of the static route' }),
          ),
          fixedIpAssignments: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'The DHCP fixed IP assignments on the static route. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
            }),
          ),
          gatewayIp: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The gateway IP (next hop) of the static route',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the static route' }),
          ),
          reservedIpRanges: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comment: Schema.String.annotate({
                  description: 'A text comment for the reserved range',
                }),
                end: Schema.String.annotate({ description: 'The last IP in the reserved range' }),
                start: Schema.String.annotate({
                  description: 'The first IP in the reserved range',
                }),
              }),
            ).annotate({ description: 'The DHCP reserved IP ranges on the static route' }),
          ),
          subnet: Schema.optionalKey(
            Schema.String.annotate({ description: 'The subnet of the static route' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdStaticRoutesStaticRouteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, staticRouteId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSwapWarmSpare: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchLinkAggregations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSwitchLinkAggregations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          switchPorts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                portId: Schema.String.annotate({
                  description:
                    'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                }),
                serial: Schema.String.annotate({ description: 'Serial number of the switch.' }),
              }),
            ).annotate({
              description:
                'Array of switch or stack ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
            }),
          ),
          switchProfilePorts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                portId: Schema.String.annotate({
                  description:
                    'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                }),
                profile: Schema.String.annotate({ description: 'Profile identifier.' }),
              }),
            ).annotate({
              description:
                'Array of switch profile ports for creating aggregation group. Minimum 2 and maximum 8 ports are supported.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSwitchLinkAggregationsLinkAggregationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          linkAggregationId: Schema.String,
          switchPorts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                portId: Schema.String.annotate({
                  description:
                    'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                }),
                serial: Schema.String.annotate({ description: 'Serial number of the switch.' }),
              }),
            ).annotate({
              description:
                'Array of switch or stack ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
            }),
          ),
          switchProfilePorts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                portId: Schema.String.annotate({
                  description:
                    'Port identifier of switch port. For modules, the identifier is "SlotNumber_ModuleType_PortNumber" (Ex: "1_8X10G_1"), otherwise it is just the port number (Ex: "8").',
                }),
                profile: Schema.String.annotate({ description: 'Profile identifier.' }),
              }),
            ).annotate({
              description:
                'Array of switch profile ports for updating aggregation group. Minimum 2 and maximum 8 ports are supported.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdSwitchLinkAggregationsLinkAggregationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, linkAggregationId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchPortSchedules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSwitchPortSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          name: Schema.String.annotate({
            description: 'The name for your port schedule. Required',
          }),
          portSchedule: Schema.optionalKey(
            Schema.Struct({
              friday: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                }).annotate({ description: 'The schedule object for Friday.' }),
              ),
              monday: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                }).annotate({ description: 'The schedule object for Monday.' }),
              ),
              saturday: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                }).annotate({ description: 'The schedule object for Saturday.' }),
              ),
              sunday: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                }).annotate({ description: 'The schedule object for Sunday.' }),
              ),
              thursday: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                }).annotate({ description: 'The schedule object for Thursday.' }),
              ),
              tuesday: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                }).annotate({ description: 'The schedule object for Tuesday.' }),
              ),
              wednesday: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                }).annotate({ description: 'The schedule object for Wednesday.' }),
              ),
            }).annotate({
              description:
                "    The schedule for switch port scheduling. Schedules are applied to days of the week.\n    When it's empty, default schedule with all days of a week are configured.\n    Any unspecified day in the schedule is added as a default schedule configuration of the day.\n",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSwitchPortSchedulesPortScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          portScheduleId: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for your port schedule.' }),
          ),
          portSchedule: Schema.optionalKey(
            Schema.Struct({
              friday: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                }).annotate({ description: 'The schedule object for Friday.' }),
              ),
              monday: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                }).annotate({ description: 'The schedule object for Monday.' }),
              ),
              saturday: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                }).annotate({ description: 'The schedule object for Saturday.' }),
              ),
              sunday: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                }).annotate({ description: 'The schedule object for Sunday.' }),
              ),
              thursday: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                }).annotate({ description: 'The schedule object for Thursday.' }),
              ),
              tuesday: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                }).annotate({ description: 'The schedule object for Tuesday.' }),
              ),
              wednesday: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "Whether the schedule is active (true) or inactive (false) during the time specified between 'from' and 'to'. Defaults to true.",
                    }),
                  ),
                  from: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be less than the time specified in 'to'. Defaults to '00:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                  to: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The time, from '00:00' to '24:00'. Must be greater than the time specified in 'from'. Defaults to '24:00'. Only 30 minute increments are allowed.",
                    }),
                  ),
                }).annotate({ description: 'The schedule object for Wednesday.' }),
              ),
            }).annotate({
              description:
                "    The schedule for switch port scheduling. Schedules are applied to days of the week.\n    When it's empty, default schedule with all days of a week are configured.\n    Any unspecified day in the schedule is added as a default schedule configuration of the day.\n",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdSwitchPortSchedulesPortScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, portScheduleId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSwitchSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          powerExceptions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                powerType: Schema.Literals(['combined', 'redundant', 'useNetworkSetting']).annotate(
                  { description: 'Per switch exception (combined, redundant, useNetworkSetting)' },
                ),
                serial: Schema.String.annotate({ description: 'Serial number of the switch' }),
              }),
            ).annotate({ description: 'Exceptions on a per switch basis to "useCombinedPower"' }),
          ),
          useCombinedPower: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'The use Combined Power as the default behavior of secondary power supplies on supported devices.',
            }),
          ),
          vlan: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Management VLAN' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchSettingsMtu: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSwitchSettingsMtu: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          defaultMtuSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'MTU size for the entire network. Default value is 9578.',
            }),
          ),
          overrides: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                mtuSize: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'MTU size for the switches or switch profiles.',
                }),
                switchProfiles: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'List of switch profile IDs. Applicable only for template network.',
                  }),
                ),
                switches: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'List of switch serials. Applicable only for switch network.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Override MTU size for individual switches or switch profiles. An empty array will clear overrides.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchSettingsMulticast: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSwitchSettingsMulticast: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          defaultSettings: Schema.optionalKey(
            Schema.Struct({
              floodUnknownMulticastTrafficEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Flood unknown multicast traffic setting for entire network',
                }),
              ),
              igmpSnoopingEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'IGMP snooping setting for entire network',
                }),
              ),
            }).annotate({
              description:
                'Default multicast setting for entire network. IGMP snooping and Flood unknown multicast traffic settings are enabled by default.',
            }),
          ),
          overrides: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                floodUnknownMulticastTrafficEnabled: Schema.Boolean.annotate({
                  description:
                    'Flood unknown multicast traffic setting for switches, switch stacks or switch profiles',
                }),
                igmpSnoopingEnabled: Schema.Boolean.annotate({
                  description:
                    'IGMP snooping setting for switches, switch stacks or switch profiles',
                }),
                stacks: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'List of switch stack ids for non-template network',
                  }),
                ),
                switchProfiles: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'List of switch profiles ids for template network',
                  }),
                ),
                switches: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'List of switch serials for non-template network',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Array of paired switches/stacks/profiles and corresponding multicast settings. An empty array will clear the multicast settings.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchSettingsQosRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSwitchSettingsQosRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          dscp: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'DSCP tag. Set this to -1 to trust incoming DSCP. Default value is 0',
            }),
          ),
          dstPort: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
            }),
          ),
          dstPortRange: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
            }),
          ),
          protocol: Schema.optionalKey(
            Schema.Literals(['ANY', 'TCP', 'UDP']).annotate({
              description:
                'The protocol of the incoming packet. Can be one of "ANY", "TCP" or "UDP". Default value is "ANY"',
            }),
          ),
          srcPort: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
            }),
          ),
          srcPortRange: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
            }),
          ),
          vlan: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The VLAN of the incoming packet. A null value will match any VLAN.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchSettingsQosRulesOrder: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSwitchSettingsQosRulesOrder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          ruleIds: Schema.Array(Schema.String).annotate({
            description:
              'A list of quality of service rule IDs arranged in order in which they should be processed by the switch.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchSettingsQosRulesQosRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, qosRuleId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSwitchSettingsQosRulesQosRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          qosRuleId: Schema.String,
          dscp: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'DSCP tag that should be assigned to incoming packet. Set this to -1 to trust incoming DSCP. Default value is 0.',
            }),
          ),
          dstPort: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The destination port of the incoming packet. Applicable only if protocol is TCP or UDP.',
            }),
          ),
          dstPortRange: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The destination port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
            }),
          ),
          protocol: Schema.optionalKey(
            Schema.Literals(['ANY', 'TCP', 'UDP']).annotate({
              description:
                'The protocol of the incoming packet. Can be one of "ANY", "TCP" or "UDP". Default value is "ANY".',
            }),
          ),
          srcPort: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The source port of the incoming packet. Applicable only if protocol is TCP or UDP.',
            }),
          ),
          srcPortRange: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The source port range of the incoming packet. Applicable only if protocol is set to TCP or UDP. Example: 70-80',
            }),
          ),
          vlan: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The VLAN of the incoming packet. A null value will match any VLAN.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdSwitchSettingsQosRulesQosRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, qosRuleId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchSettingsStormControl: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSwitchSettingsStormControl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          broadcastThreshold: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Percentage (1 to 99) of total available port bandwidth for broadcast traffic type. Default value 100 percent rate is to clear the configuration.',
            }),
          ),
          multicastThreshold: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Percentage (1 to 99) of total available port bandwidth for multicast traffic type. Default value 100 percent rate is to clear the configuration.',
            }),
          ),
          unknownUnicastThreshold: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Percentage (1 to 99) of total available port bandwidth for unknown unicast (dlf-destination lookup failure) traffic type. Default value 100 percent rate is to clear the configuration.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchStacks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSwitchStacks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          name: Schema.String.annotate({ description: 'The name of the new stack' }),
          serials: Schema.Array(Schema.String).annotate({
            description: 'An array of switch serials to be added into the new stack',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSwitchStacksSwitchStackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, switchStackId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdSwitchStacksSwitchStackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, switchStackId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSwitchStacksSwitchStackIdAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          switchStackId: Schema.String,
          serial: Schema.String.annotate({ description: 'The serial of the switch to be added' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdSwitchStacksSwitchStackIdRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          switchStackId: Schema.String,
          serial: Schema.String.annotate({ description: 'The serial of the switch to be removed' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSyslogServers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSyslogServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          servers: Schema.Array(
            Schema.Struct({
              host: Schema.String.annotate({ description: 'The IP address of the syslog server' }),
              port: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The port of the syslog server',
              }),
              roles: Schema.Array(Schema.String).annotate({
                description:
                  "A list of roles for the syslog server. Options (case-insensitive): 'Wireless event log', 'Appliance event log', 'Switch event log', 'Air Marshal events', 'Flows', 'URLs', 'IDS alerts', 'Security events'",
              }),
            }),
          ).annotate({ description: 'A list of the syslog servers for this network' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdTraffic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          deviceType: Schema.optionalKey(
            Schema.Literals(['appliance', 'combined', 'switch', 'wireless']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdUnbind: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdUplinkSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdUplinkSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          bandwidthLimits: Schema.optionalKey(
            Schema.Struct({
              cellular: Schema.optionalKey(
                Schema.Struct({
                  limitDown: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The maximum download limit (integer, in Kbps). null indicates no limit',
                    }),
                  ),
                  limitUp: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The maximum upload limit (integer, in Kbps). null indicates no limit',
                    }),
                  ),
                }).annotate({ description: "The bandwidth settings for the 'cellular' uplink" }),
              ),
              wan1: Schema.optionalKey(
                Schema.Struct({
                  limitDown: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The maximum download limit (integer, in Kbps). null indicates no limit',
                    }),
                  ),
                  limitUp: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The maximum upload limit (integer, in Kbps). null indicates no limit',
                    }),
                  ),
                }).annotate({ description: "The bandwidth settings for the 'wan1' uplink" }),
              ),
              wan2: Schema.optionalKey(
                Schema.Struct({
                  limitDown: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The maximum download limit (integer, in Kbps). null indicates no limit',
                    }),
                  ),
                  limitUp: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The maximum upload limit (integer, in Kbps). null indicates no limit',
                    }),
                  ),
                }).annotate({ description: "The bandwidth settings for the 'wan2' uplink" }),
              ),
            }).annotate({
              description:
                'A mapping of uplinks to their bandwidth settings (be sure to check which uplinks are supported for your network)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdVlans: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdVlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          applianceIp: Schema.String.annotate({
            description: 'The local IP of the appliance on the VLAN',
          }),
          groupPolicyId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The id of the desired group policy to apply to the VLAN',
            }),
          ),
          id: Schema.String.annotate({
            description: 'The VLAN ID of the new VLAN (must be between 1 and 4094)',
          }),
          name: Schema.String.annotate({ description: 'The name of the new VLAN' }),
          subnet: Schema.String.annotate({ description: 'The subnet of the VLAN' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdVlansVlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, vlanId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdVlansVlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          vlanId: Schema.String,
          applianceIp: Schema.optionalKey(
            Schema.String.annotate({ description: 'The local IP of the appliance on the VLAN' }),
          ),
          dhcpBootFilename: Schema.optionalKey(
            Schema.String.annotate({ description: 'DHCP boot option for boot filename' }),
          ),
          dhcpBootNextServer: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'DHCP boot option to direct boot clients to the server to load the boot file from',
            }),
          ),
          dhcpBootOptionsEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Use DHCP boot options specified in other properties',
            }),
          ),
          dhcpHandling: Schema.optionalKey(
            Schema.Literals([
              'Do not respond to DHCP requests',
              'Relay DHCP to another server',
              'Run a DHCP server',
            ]).annotate({
              description:
                "The appliance's handling of DHCP requests on this VLAN. One of: 'Run a DHCP server', 'Relay DHCP to another server' or 'Do not respond to DHCP requests'",
            }),
          ),
          dhcpLeaseTime: Schema.optionalKey(
            Schema.Literals([
              '1 day',
              '1 hour',
              '1 week',
              '12 hours',
              '30 minutes',
              '4 hours',
            ]).annotate({
              description:
                "The term of DHCP leases if the appliance is running a DHCP server on this VLAN. One of: '30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week'",
            }),
          ),
          dhcpOptions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                code: Schema.String.annotate({
                  description:
                    'The code for the DHCP option. This should be an integer between 2 and 254.',
                }),
                type: Schema.Literals(['hex', 'integer', 'ip', 'text']).annotate({
                  description:
                    "The type for the DHCP option. One of: 'text', 'ip', 'hex' or 'integer'",
                }),
                value: Schema.String.annotate({ description: 'The value for the DHCP option' }),
              }),
            ).annotate({
              description:
                'The list of DHCP options that will be included in DHCP responses. Each object in the list should have "code", "type", and "value" properties.',
            }),
          ),
          dhcpRelayServerIps: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The IPs of the DHCP servers that DHCP requests should be relayed to',
            }),
          ),
          dnsNameservers: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The DNS nameservers used for DHCP responses, either "upstream_dns", "google_dns", "opendns", or a newline seperated string of IP addresses or domain names',
            }),
          ),
          fixedIpAssignments: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'The DHCP fixed IP assignments on the VLAN. This should be an object that contains mappings from MAC addresses to objects that themselves each contain "ip" and "name" string fields. See the sample request/response for more details.',
            }),
          ),
          groupPolicyId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The id of the desired group policy to apply to the VLAN',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the VLAN' })),
          reservedIpRanges: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comment: Schema.String.annotate({
                  description: 'A text comment for the reserved range',
                }),
                end: Schema.String.annotate({ description: 'The last IP in the reserved range' }),
                start: Schema.String.annotate({
                  description: 'The first IP in the reserved range',
                }),
              }),
            ).annotate({ description: 'The DHCP reserved IP ranges on the VLAN' }),
          ),
          subnet: Schema.optionalKey(
            Schema.String.annotate({ description: 'The subnet of the VLAN' }),
          ),
          vpnNatSubnet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The translated VPN subnet if VPN and VPN subnet translation are enabled on the VLAN',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdVlansVlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String, vlanId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdVlansEnabledState: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdVlansEnabledState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          enabled: Schema.Boolean.annotate({
            description:
              'Boolean indicating whether to enable (true) or disable (false) VLANs for the network',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdWarmSpareSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdWarmSpareSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          enabled: Schema.Boolean.annotate({ description: 'Enable warm spare' }),
          spareSerial: Schema.optionalKey(
            Schema.String.annotate({ description: 'Serial number of the warm spare appliance' }),
          ),
          uplinkMode: Schema.optionalKey(
            Schema.String.annotate({ description: 'Uplink mode, either virtual or public' }),
          ),
          virtualIp1: Schema.optionalKey(
            Schema.String.annotate({ description: 'The WAN 1 shared IP' }),
          ),
          virtualIp2: Schema.optionalKey(
            Schema.String.annotate({ description: 'The WAN 2 shared IP' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdWirelessRfProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          includeTemplateProfiles: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdWirelessRfProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          apBandSettings: Schema.optionalKey(
            Schema.Struct({
              bandOperationMode: Schema.optionalKey(
                Schema.Literals(['2.4ghz', '5ghz', 'dual']).annotate({
                  description: "Choice between 'dual', '2.4ghz' or '5ghz'. Defaults to dual.",
                }),
              ),
              bandSteeringEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Steers client to most open band. Can be either true or false. Defaults to true.',
                }),
              ),
            }).annotate({
              description: "Settings that will be enabled if selectionType is set to 'ap'.",
            }),
          ),
          bandSelectionType: Schema.Literals(['ap', 'ssid']).annotate({
            description:
              "Band selection can be set to either 'ssid' or 'ap'. This param is required on creation.",
          }),
          clientBalancingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Steers client to best available access point. Can be either true or false. Defaults to true.',
            }),
          ),
          fiveGhzSettings: Schema.optionalKey(
            Schema.Struct({
              channelWidth: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'. Defaults to auto.",
                }),
              ),
              maxPower: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 30.',
                }),
              ),
              minBitrate: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'. Defaults to 12.",
                }),
              ),
              minPower: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30. Defaults to 8.',
                }),
              ),
              rxsop: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                }),
              ),
              validAutoChannels: Schema.optionalKey(
                Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.Defaults to [36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 144, 149, 153, 157, 161, 165].",
                }),
              ),
            }).annotate({ description: 'Settings related to 5Ghz band' }),
          ),
          minBitrateType: Schema.optionalKey(
            Schema.Literals(['band', 'ssid']).annotate({
              description:
                "Minimum bitrate can be set to either 'band' or 'ssid'. Defaults to band.",
            }),
          ),
          name: Schema.String.annotate({
            description:
              'The name of the new profile. Must be unique. This param is required on creation.',
          }),
          twoFourGhzSettings: Schema.optionalKey(
            Schema.Struct({
              axEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering. Defaults to true.',
                }),
              ),
              maxPower: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 30.',
                }),
              ),
              minBitrate: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'. Defaults to 11.",
                }),
              ),
              minPower: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30. Defaults to 5.',
                }),
              ),
              rxsop: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                }),
              ),
              validAutoChannels: Schema.optionalKey(
                Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'. Defaults to [1, 6, 11].",
                }),
              ),
            }).annotate({ description: 'Settings related to 2.4Ghz band' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdWirelessRfProfilesRfProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, rfProfileId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdWirelessRfProfilesRfProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          rfProfileId: Schema.String,
          apBandSettings: Schema.optionalKey(
            Schema.Struct({
              bandOperationMode: Schema.optionalKey(
                Schema.Literals(['2.4ghz', '5ghz', 'dual']).annotate({
                  description: "Choice between 'dual', '2.4ghz' or '5ghz'.",
                }),
              ),
              bandSteeringEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Steers client to most open band. Can be either true or false.',
                }),
              ),
            }).annotate({
              description: "Settings that will be enabled if selectionType is set to 'ap'.",
            }),
          ),
          bandSelectionType: Schema.optionalKey(
            Schema.Literals(['ap', 'ssid']).annotate({
              description: "Band selection can be set to either 'ssid' or 'ap'.",
            }),
          ),
          clientBalancingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Steers client to best available access point. Can be either true or false.',
            }),
          ),
          fiveGhzSettings: Schema.optionalKey(
            Schema.Struct({
              channelWidth: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Sets channel width (MHz) for 5Ghz band. Can be one of 'auto', '20', '40' or '80'.",
                }),
              ),
              maxPower: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Sets max power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
                }),
              ),
              minBitrate: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    "Sets min bitrate (Mbps) of 5Ghz band. Can be one of '6', '9', '12', '18', '24', '36', '48' or '54'.",
                }),
              ),
              minPower: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Sets min power (dBm) of 5Ghz band. Can be integer between 2 and 30.',
                }),
              ),
              rxsop: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                }),
              ),
              validAutoChannels: Schema.optionalKey(
                Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    "Sets valid auto channels for 5Ghz band. Can be one of '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161' or '165'.",
                }),
              ),
            }).annotate({ description: 'Settings related to 5Ghz band' }),
          ),
          minBitrateType: Schema.optionalKey(
            Schema.Literals(['band', 'ssid']).annotate({
              description: "Minimum bitrate can be set to either 'band' or 'ssid'.",
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the new profile. Must be unique.' }),
          ),
          twoFourGhzSettings: Schema.optionalKey(
            Schema.Struct({
              axEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Determines whether ax radio on 2.4Ghz band is on or off. Can be either true or false. If false, we highly recommend disabling band steering.',
                }),
              ),
              maxPower: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Sets max power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
                }),
              ),
              minBitrate: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    "Sets min bitrate (Mbps) of 2.4Ghz band. Can be one of '1', '2', '5.5', '6', '9', '11', '12', '18', '24', '36', '48' or '54'.",
                }),
              ),
              minPower: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Sets min power (dBm) of 2.4Ghz band. Can be integer between 2 and 30.',
                }),
              ),
              rxsop: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The RX-SOP level controls the sensitivity of the radio. It is strongly recommended to use RX-SOP only after consulting a wireless expert. RX-SOP can be configured in the range of -65 to -95 (dBm). A value of null will reset this to the default.',
                }),
              ),
              validAutoChannels: Schema.optionalKey(
                Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    "Sets valid auto channels for 2.4Ghz band. Can be one of '1', '6' or '11'.",
                }),
              ),
            }).annotate({ description: 'Settings related to 2.4Ghz band' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdWirelessRfProfilesRfProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String, rfProfileId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdWirelessSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdWirelessSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String,
          ipv6BridgeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Toggle for enabling or disabling IPv6 bridging in a network (Note: if enabled, SSIDs must also be configured to use bridge mode)',
            }),
          ),
          ledLightsOn: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Toggle for enabling or disabling LED lights on all APs in the network (making them run dark)',
            }),
          ),
          locationAnalyticsEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggle for enabling or disabling location analytics for your network',
            }),
          ),
          meshingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggle for enabling or disabling meshing in a network',
            }),
          ),
          upgradeStrategy: Schema.optionalKey(
            Schema.Literals(['minimizeClientDowntime', 'minimizeUpgradeTime']).annotate({
              description:
                "The upgrade strategy to apply to the network. Must be one of 'minimizeUpgradeTime' or 'minimizeClientDowntime'. Requires firmware version MR 26.8 or higher'",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworksNetworkIdSmDevicesLock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network_id: Schema.String,
          ids: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ids of the devices to be locked.' }),
          ),
          pin: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The pin number for locking macOS devices (a six digit number). Required only for macOS devices.',
            }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The scope (one of all, none, withAny, withAll, withoutAny, or withoutAll) and a set of tags of the devices to be wiped.',
            }),
          ),
          serials: Schema.optionalKey(
            Schema.String.annotate({ description: 'The serials of the devices to be locked.' }),
          ),
          wifiMacs: Schema.optionalKey(
            Schema.String.annotate({ description: 'The wifiMacs of the devices to be locked.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmIdConnectivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network_id: Schema.String,
          id: Schema.String,
          perPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmIdDesktopLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network_id: Schema.String,
          id: Schema.String,
          perPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmIdDeviceCommandLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network_id: Schema.String,
          id: Schema.String,
          perPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdSmIdPerformanceHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network_id: Schema.String,
          id: Schema.String,
          perPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
