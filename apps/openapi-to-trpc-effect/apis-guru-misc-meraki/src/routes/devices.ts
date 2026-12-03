import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevicesSerialCameraAnalyticsLive: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraAnalyticsOverview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          objectType: Schema.optionalKey(Schema.Literals(['person', 'vehicle'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraAnalyticsRecent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          objectType: Schema.optionalKey(Schema.Literals(['person', 'vehicle'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraAnalyticsZones: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraAnalyticsZonesZoneIdHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          zoneId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          resolution: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          objectType: Schema.optionalKey(Schema.Literals(['person', 'vehicle'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraQualityAndRetentionSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCameraQualityAndRetentionSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          audioRecordingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
            }),
          ),
          motionBasedRetentionEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera',
            }),
          ),
          motionDetectorVersion: Schema.optionalKey(
            Schema.Literals([1, 2]).annotate({
              description:
                'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
            }),
          ),
          profileId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
            }),
          ),
          quality: Schema.optionalKey(
            Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
              description:
                "Quality of the camera. Can be one of 'Standard', 'High' or 'Enhanced'. Not all qualities are supported by every camera model.",
            }),
          ),
          resolution: Schema.optionalKey(
            Schema.Literals(['1080x1080', '1280x720', '1920x1080', '2058x2058']).annotate({
              description:
                "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080' or '2058x2058'. Not all resolutions are supported by every camera model.",
            }),
          ),
          restrictedBandwidthModeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCameraVideoSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCameraVideoSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          externalRtspEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Boolean indicating if external rtsp stream is exposed',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCellularGatewaySettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCellularGatewaySettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          fixedIpAssignments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ip: Schema.String.annotate({
                  description: 'The IP address you want to assign to a specific server or device',
                }),
                mac: Schema.String.annotate({
                  description:
                    'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                }),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'A descriptive name of the assignment' }),
                ),
              }),
            ).annotate({ description: 'list of all fixed IP assignments for a single MG' }),
          ),
          reservedIpRanges: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comment: Schema.String.annotate({
                  description: 'Comment explaining the reserved IP range',
                }),
                end: Schema.String.annotate({
                  description: 'Ending IP included in the reserved range of IPs',
                }),
                start: Schema.String.annotate({
                  description: 'Starting IP included in the reserved range of IPs',
                }),
              }),
            ).annotate({ description: 'list of all reserved IP ranges for a single MG' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialCellularGatewaySettingsPortForwardingRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesSerialCellularGatewaySettingsPortForwardingRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          rules: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                access: Schema.String.annotate({
                  description:
                    '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
                }),
                allowedIps: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                  }),
                ),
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
                protocol: Schema.String.annotate({ description: 'TCP or UDP' }),
                publicPort: Schema.String.annotate({
                  description:
                    'A port or port ranges that will be forwarded to the host on the LAN',
                }),
              }),
            ).annotate({ description: 'An array of port forwarding params' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialClients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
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
  postDevicesSerialSwitchPortsCycle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          ports: Schema.Array(Schema.String).annotate({
            description:
              'List of switch ports. Example: [1, 2-5, 1_MA-MOD-8X10G_1, 1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8]',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesSerialSwitchPortStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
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
  getDevicesSerialSwitchPortStatusesPackets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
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
  putDevicesSerialWirelessBluetoothSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String,
          major: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
            }),
          ),
          minor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
            }),
          ),
          uuid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          major: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
            }),
          ),
          minor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
            }),
          ),
          uuid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
