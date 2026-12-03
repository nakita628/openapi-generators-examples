import { Effect, Schema } from 'effect'

export const AssetOfInterestSchema = Schema.Struct({
  _checkpoint_prep: Schema.optionalKey(Schema.Number),
  _checkpoint_preparer: Schema.optionalKey(Schema.Number),
  _checkpoint_scan: Schema.optionalKey(Schema.Number),
  _id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  _timestamp: Schema.optionalKey(Schema.Number),
  _ttl: Schema.optionalKey(Schema.Number),
  ap_mac: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  beam: Schema.optionalKey(Schema.Number),
  by: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  curr_site: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  device_name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  last_seen: Schema.optionalKey(Schema.Number),
  mac: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  manufacture: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  map_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  rssi: Schema.optionalKey(Schema.Number),
}).annotate({ description: '' })

export type AssetOfInterestSchema = Schema.Schema.Type<typeof AssetOfInterestSchema>

export const InstallerDevicesSchema = Schema.Struct({
  deviceprofile_name: Schema.optionalKey(Schema.String),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  height: Schema.optionalKey(Schema.Number),
  map_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.String,
  orientation: Schema.optionalKey(Schema.Number),
  replacing_mac: Schema.optionalKey(
    Schema.String.annotate({ description: 'Onlif this is to replace an existing device' }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({ description: 'optional role for switch / gateway' }),
  ),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  site_name: Schema.optionalKey(Schema.String),
  x: Schema.optionalKey(Schema.Number),
  y: Schema.optionalKey(Schema.Number),
})

export type InstallerDevicesSchema = Schema.Schema.Type<typeof InstallerDevicesSchema>

export const ModelArrayStringSchema = Schema.Array(Schema.String).annotate({
  description: 'Claim Code',
})

export type ModelArrayStringSchema = Schema.Schema.Type<typeof ModelArrayStringSchema>

export const ModelMlSchema = Schema.Record(
  Schema.String,
  Schema.Struct({
    int: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    ple: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
)

export type ModelMlSchema = Schema.Schema.Type<typeof ModelMlSchema>

export const ModelObjectDeviceIdSchema = Schema.Struct({
  device_id: Schema.String.check(Schema.isUUID()),
})

export type ModelObjectDeviceIdSchema = Schema.Schema.Type<typeof ModelObjectDeviceIdSchema>

export const ModelObjectEmailSchema = Schema.Struct({
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
})

export type ModelObjectEmailSchema = Schema.Schema.Type<typeof ModelObjectEmailSchema>

export const ModelObjectMacsArrayStringSchema = Schema.Struct({ macs: Schema.Array(Schema.String) })

export type ModelObjectMacsArrayStringSchema = Schema.Schema.Type<
  typeof ModelObjectMacsArrayStringSchema
>

export const MspSchema = Schema.Struct({
  allow_mist: Schema.optionalKey(Schema.Boolean),
  created_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  logo_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'For advanced tier (uMSPs) only' }),
  ),
  name: Schema.optionalKey(Schema.String),
  tier: Schema.Literals(['base', 'advanced']).pipe(
    Schema.withDecodingDefault(Effect.succeed('base')),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'For advanced tier (uMSPs) only' }),
  ),
})

export type MspSchema = Schema.Schema.Type<typeof MspSchema>

export const OrgSiteSleWanResponseSchema = Schema.Struct({
  end: Schema.Number,
  interval: Schema.Number.check(Schema.isInt()),
  limit: Schema.Number.check(Schema.isInt()),
  page: Schema.Number.check(Schema.isInt()),
  results: Schema.Array(
    Schema.Struct({
      'application-health': Schema.optionalKey(Schema.Number),
      'gateway-health': Schema.optionalKey(Schema.Number),
      num_clients: Schema.optionalKey(Schema.Number),
      num_gateways: Schema.optionalKey(Schema.Number),
      site_id: Schema.String.check(
        Schema.isUUID(),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      'wan-link-health': Schema.optionalKey(Schema.Number),
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
  start: Schema.Number,
  total: Schema.Number.check(Schema.isInt()),
}).annotate({ description: '' })

export type OrgSiteSleWanResponseSchema = Schema.Schema.Type<typeof OrgSiteSleWanResponseSchema>

export const OrgSiteSleWifiResponseSchema = Schema.Struct({
  end: Schema.Number,
  interval: Schema.Number.check(Schema.isInt()),
  limit: Schema.Number.check(Schema.isInt()),
  page: Schema.Number.check(Schema.isInt()),
  results: Schema.Array(
    Schema.Struct({
      'ap-availability': Schema.optionalKey(Schema.Number),
      'ap-health': Schema.optionalKey(Schema.Number),
      capacity: Schema.optionalKey(Schema.Number),
      coverage: Schema.optionalKey(Schema.Number),
      num_aps: Schema.optionalKey(Schema.Number),
      num_clients: Schema.optionalKey(Schema.Number),
      roaming: Schema.optionalKey(Schema.Number),
      site_id: Schema.String.check(
        Schema.isUUID(),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      'successful-connect': Schema.optionalKey(Schema.Number),
      throughput: Schema.optionalKey(Schema.Number),
      'time-to-connect': Schema.optionalKey(Schema.Number),
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
  start: Schema.Number,
  total: Schema.Number.check(Schema.isInt()),
}).annotate({ description: '' })

export type OrgSiteSleWifiResponseSchema = Schema.Schema.Type<typeof OrgSiteSleWifiResponseSchema>

export const OrgSiteSleWiredResponseSchema = Schema.Struct({
  end: Schema.Number,
  interval: Schema.Number.check(Schema.isInt()),
  limit: Schema.Number.check(Schema.isInt()),
  page: Schema.Number.check(Schema.isInt()),
  results: Schema.Array(
    Schema.Struct({
      num_clients: Schema.optionalKey(Schema.Number),
      num_switches: Schema.optionalKey(Schema.Number),
      site_id: Schema.String.check(
        Schema.isUUID(),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      'switch-health': Schema.optionalKey(Schema.Number),
      'switch-stc': Schema.optionalKey(Schema.Number),
      'switch-throughput': Schema.optionalKey(Schema.Number),
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
  start: Schema.Number,
  total: Schema.Number.check(Schema.isInt()),
}).annotate({ description: '' })

export type OrgSiteSleWiredResponseSchema = Schema.Schema.Type<typeof OrgSiteSleWiredResponseSchema>

export const AcctServerSchema = Schema.Struct({
  host: Schema.String.annotate({ description: 'ip / hostname of RADIUS server' }),
  keywrap_enabled: Schema.optionalKey(Schema.Boolean),
  keywrap_format: Schema.optionalKey(Schema.String),
  keywrap_kek: Schema.optionalKey(Schema.String),
  keywrap_mack: Schema.optionalKey(Schema.String),
  port: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1813)))
    .annotate({ description: 'Acct port of RADIUS server' }),
  secret: Schema.String.annotate({ description: 'secret of RADIUS server' }),
}).annotate({ description: '' })

export type AcctServerSchema = Schema.Schema.Type<typeof AcctServerSchema>

export const PrivilegesSchema = Schema.Struct({
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  msp_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'id of the MSP (if the org belongs to an MSP)',
    }),
  ),
  msp_logo_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'logo of the MSP (if the MSP belongs to an Advanced tier)',
    }),
  ),
  msp_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'name of the MSP (if the org belongs to an MSP)',
    }),
  ),
  msp_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'custom url of the MSP (if the MSP belongs to an Advanced tier)',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'name of the org/site/MSP depending on object scope' }),
  ),
  org_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({ description: 'id of the org' }),
  ),
  org_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'name of the org (for a site belonging to org)' }),
  ),
  orggroup_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description: 'list of orggroup ids (if the org belongs to an MSP)',
    }),
  ),
  role: Schema.Literals(['admin', 'write', 'read', 'helpdesk', 'installer']).annotate({
    description: 'access permissions',
  }),
  scope: Schema.Literals(['org', 'site', 'msp', 'orggroup']).annotate({
    description: 'list of privileges the admin has on the MSP / OrgGroups / Orgs / Sites',
  }),
  site_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({ description: 'id of the site' }),
  ),
  sitegroup_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description: 'list of sitegroup ids',
    }),
  ),
  views: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Custom roles restrict Org users to specific UI views. This is useful for limiting UI access of Org users.\n\nYou can invite a new user or update existing users in your Org to this custom role. For this, specify view along with role when assigning privileges.\n\nBelow are the list of supported UI views. Note that this is UI only feature\nCustom roles restrict Org users to specific UI views. This is useful for limiting UI access of Org users.\n\nYou can invite a new user or update existing users in your Org to this custom role. For this, specify `view` along with `role` when assigning privileges.\n\nBelow are the list of supported UI views. Note that this is UI only feature\n\n| UI View | Description |\n| --- | --- |\n| `reporting` | full access to all analytics tools |\n| `marketing` | can view analytics and location maps |\n| `location` | can view and manage location maps |\n| `security` | can view and manage WLAN, rogues and authentication |\n| `switch_admin` | can view and manage Switch ports |\n| `mxedge_admin` | can view and manage Mist edges and Mist tunnels |\n| `lobby_admin` | full access to Org and Site Pre-shared keys |',
    }),
  ),
}).annotate({ description: 'Privilieges settings' })

export type PrivilegesSchema = Schema.Schema.Type<typeof PrivilegesSchema>

export const AdminSchema = Schema.Struct({
  admin_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  enable_two_factor: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  first_name: Schema.String.annotate({
    description: 'for an invite, this is the original first name used',
  }),
  hours: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(168),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(24)))
    .annotate({ description: 'how long the invite should be valid' }),
  last_name: Schema.String.annotate({
    description: 'for an invite, this is the original last name used',
  }),
  oauth_google: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  phone: Schema.optionalKey(
    Schema.String.annotate({ description: 'phone number (numbers only, including country code)' }),
  ),
  phone2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'secondary phone number (numbers only, including country code)',
    }),
  ),
  privileges: Schema.optionalKey(
    Schema.Array(PrivilegesSchema)
      .check(Schema.isMinLength(1), Schema.isUnique())
      .annotate({
        description: 'list of privileges the admin has on the MSP / Orgs / OrgGroups',
        readOnly: true,
      }),
  ),
  session_expiry: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String).annotate({ readOnly: true })),
  two_factor_verified: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'two factor status', readOnly: true }),
  ),
  via_sso: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Admin' })

export type AdminSchema = Schema.Schema.Type<typeof AdminSchema>

export const AlarmSchema = Schema.Struct({
  ack_admin_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'UUID of the admin who acked the alarm',
    }),
  ),
  ack_admin_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name & Email ID of the admin who acked the alarm' }),
  ),
  acked: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the alarm is acked or not' }),
  ),
  acked_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Epoch (seconds) when the alarm was acked',
      readOnly: true,
    }),
  ),
  aps: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'additional information: List of MACs of the APs e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
    }),
  ),
  bssids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of BSSIDs' }),
  ),
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of incident within an alarm window',
    readOnly: true,
  }),
  gateways: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'additional information: List of MACs of the gateways e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
    }),
  ),
  group: Schema.String.annotate({ description: 'Group of the alarm' }),
  hostnames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'additional information: List of Hostnames of the devices (AP/Switch/Gateway)',
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'UUID of the alarm',
    readOnly: true,
  }),
  last_seen: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Epoch (seconds) of the last incident/alarm within an alarm window',
  }),
  note: Schema.optionalKey(Schema.String.annotate({ description: 'Text describing the alarm' })),
  org_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'UUID of the org' }),
  ),
  severity: Schema.String.annotate({ description: 'Severity of the alarm' }),
  site_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'UUID of the site',
      readOnly: true,
    }),
  ),
  ssids: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: 'List of SSIDs' })),
  switches: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'additional information: List of MACs of the switches e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
    }),
  ),
  timestamp: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Epoch (seconds) of the first incident/alarm',
    readOnly: true,
  }),
  type: Schema.String.annotate({ description: 'Key-name of the alarm type', readOnly: true }),
}).annotate({ description: 'additional information per alarm type    ' })

export type AlarmSchema = Schema.Schema.Type<typeof AlarmSchema>

export const DeliverySchema = Schema.Struct({
  additional_emails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of additional email string to deliver the alarms via emails',
    }),
  ),
  enabled: Schema.Boolean.annotate({
    description: 'Whether to enable the alarm delivery via emails or not',
  }),
  to_org_admins: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to deliver the alarms via emails to Org admins or not',
    }),
  ),
  to_site_admins: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to deliver the alarms via emails to Site admins or not',
    }),
  ),
}).annotate({ description: 'Delivery object to configure the alarm delivery' })

export type DeliverySchema = Schema.Schema.Type<typeof DeliverySchema>

export const AlarmtemplateSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  delivery: DeliverySchema,
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Some string to name the alarm template' }),
  ),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  rules: Schema.Record(
    Schema.String,
    Schema.Struct({
      delivery: Schema.optionalKey(DeliverySchema),
      enabled: Schema.optionalKey(Schema.Boolean),
    }),
  ).annotate({
    description:
      'Alarm Rules object to configure the individual alarm keys/types. Property key is the alarm name.',
  }),
}).annotate({ description: 'Alarm Template' })

export type AlarmtemplateSchema = Schema.Schema.Type<typeof AlarmtemplateSchema>

export const AnomalySchema = Schema.Struct({
  events: Schema.Array(Schema.Struct({}).annotate({ readOnly: true })).annotate({ readOnly: true }),
  since: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  sle_baseline: Schema.Number.annotate({ readOnly: true }),
  sle_deviation: Schema.Number.annotate({ readOnly: true }),
  timestamp: Schema.Number.annotate({ readOnly: true }),
}).annotate({ description: 'Anomaly' })

export type AnomalySchema = Schema.Schema.Type<typeof AnomalySchema>

export const ApAeroscoutSchema = Schema.Struct({
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to enable aeroscout config',
  }),
  host: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'required if enabled, aeroscout server host',
    }),
  ),
  locate_connected: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'whether to enable the feature to allow wireless clients data received and sent to AES server for location calculation',
    }),
  ),
}).annotate({ description: 'Aeroscout AP settings' })

export type ApAeroscoutSchema = Schema.Schema.Type<typeof ApAeroscoutSchema>

export const ApBleSchema = Schema.Struct({
  beacon_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'whether Mist beacons is enabled',
  }),
  beacon_rate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'required if `beacon_rate_mode`==`custom`, 1-10, in number-beacons-per-second',
    }),
  ),
  beacon_rate_mode: Schema.Literals(['default', 'custom']).pipe(
    Schema.withDecodingDefault(Effect.succeed('default')),
  ),
  beam_disabled: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'list of AP BLE location beam numbers (1-8) which should be disabled at the AP and not transmit location information (where beam 1 is oriented at the top the AP, growing counter-clock-wise, with 9 being the omni BLE beam)',
    }),
  ),
  eddystone_uid_adv_power: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-100),
      Schema.isLessThanOrEqualTo(20),
    ).annotate({
      description: 'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
    }),
  ),
  eddystone_uid_beams: Schema.optionalKey(Schema.String),
  eddystone_uid_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'only if `beacon_enabled`==`false`, Whether Eddystone-UID beacon is enabled',
    }),
  ),
  eddystone_uid_freq_msec: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Frequency (msec) of data emmit by Eddystone-UID beacon',
    }),
  ),
  eddystone_uid_instance: Schema.optionalKey(
    Schema.String.annotate({ description: 'Eddystone-UID instance for the device' }),
  ),
  eddystone_uid_namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Eddystone-UID namespace' }),
  ),
  eddystone_url_adv_power: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
    }),
  ),
  eddystone_url_beams: Schema.optionalKey(Schema.String),
  eddystone_url_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'only if `beacon_enabled`==`false`, Whether Eddystone-URL beacon is enabled',
    }),
  ),
  eddystone_url_freq_msec: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Frequency (msec) of data emmit by Eddystone-UID beacon',
    }),
  ),
  eddystone_url_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL pointed by Eddystone-URL beacon' }),
  ),
  ibeacon_adv_power: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-100),
      Schema.isLessThanOrEqualTo(20),
    ).annotate({
      description: 'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
    }),
  ),
  ibeacon_beams: Schema.optionalKey(Schema.String),
  ibeacon_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'can be enabled if `beacon_enabled`==`true`, whether to send iBeacon',
  }),
  ibeacon_freq_msec: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Frequency (msec) of data emmit for iBeacon',
    }),
  ),
  ibeacon_major: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Major number for iBeacon' }),
  ),
  ibeacon_minor: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Minor number for iBeacon' }),
  ),
  ibeacon_uuid: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'optional, if not specified, the same UUID as the beacon will be used',
    }),
  ),
  power: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(10),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(9)))
    .annotate({ description: 'required if `power_mode`==`custom`' }),
  power_mode: Schema.optionalKey(Schema.String.annotate({ description: 'default / custom' })),
}).annotate({ description: 'BLE AP settings' })

export type ApBleSchema = Schema.Schema.Type<typeof ApBleSchema>

export const ApClientBridgeSchema = Schema.Struct({
  auth: Schema.Struct({
    psk: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
    type: Schema.Literals(['open', 'psk'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('psk')))
      .annotate({ description: 'wpa2-AES/CCMPp is assumed when `type`==`psk`' }),
  }),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'when acted as client bridge:\n* only 5G radio can be used\n* will not serve as AP on any radios',
    }),
  ),
  ssid: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
}).annotate({ description: '' })

export type ApClientBridgeSchema = Schema.Schema.Type<typeof ApClientBridgeSchema>

export const ApIotOutputSchema = Schema.Struct({
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to enable a pin',
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'optional; descriptive pin name' }),
  ),
  output: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'whether the pin is configured as an output. DO and A1-A4 can be repurposed by changing',
    }),
  ),
  pullup: Schema.optionalKey(
    Schema.Literals(['internal', 'external', 'none']).annotate({
      description: 'the type of pull-up the pin uses (internal, external, none), default none',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'output pin signal level, default 0',
    }),
  ),
}).annotate({ description: 'IoT output AP settings' })

export type ApIotOutputSchema = Schema.Schema.Type<typeof ApIotOutputSchema>

export const ApIotInputSchema = Schema.Struct({
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to enable a pin',
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'optional; descriptive pin name' }),
  ),
  pullup: Schema.optionalKey(
    Schema.Literals(['internal', 'external', 'none']).annotate({
      description: 'the type of pull-up the pin uses (internal, external, none), default none',
    }),
  ),
}).annotate({ description: 'IoT Input AP settings' })

export type ApIotInputSchema = Schema.Schema.Type<typeof ApIotInputSchema>

export const ApIotSchema = Schema.Struct({
  A1: Schema.optionalKey(ApIotOutputSchema),
  A2: Schema.optionalKey(ApIotOutputSchema),
  A3: Schema.optionalKey(ApIotOutputSchema),
  A4: Schema.optionalKey(ApIotOutputSchema),
  DI1: Schema.optionalKey(ApIotInputSchema),
  DI2: Schema.optionalKey(ApIotInputSchema),
  DO: Schema.optionalKey(ApIotOutputSchema),
}).annotate({ description: 'IoT AP settings' })

export type ApIotSchema = Schema.Schema.Type<typeof ApIotSchema>

export const ApIpSchema = Schema.Struct({
  dns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'if `type`==`static`' }),
  ),
  dns_suffix: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'required if `type`==`static`' }),
  ),
  gateway: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ).annotate({ description: 'required if `type`==`static`' }),
  ),
  gateway6: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
      ),
    ),
  ),
  ip: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ).annotate({ description: 'required if `type`==`static`' }),
  ),
  ip6: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
      ),
    ),
  ),
  mtu: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  netmask: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ).annotate({ description: 'required if `type`==`static`' }),
  ),
  netmask6: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
      ),
    ),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['static', 'dhcp']).annotate({ description: 'static / dhcp (default)' }),
  ),
  type6: Schema.optionalKey(Schema.Literals(['static', 'dhcp'])),
  vlan_id: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'management vlan id, default is 1 (untagged)' }),
}).annotate({ description: 'IP AP settings' })

export type ApIpSchema = Schema.Schema.Type<typeof ApIpSchema>

export const ApLedSchema = Schema.Struct({
  brightness: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'LED AP settings' })

export type ApLedSchema = Schema.Schema.Type<typeof ApLedSchema>

export const ApMeshSchema = Schema.Struct({
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether mesh is enabled on this AP',
  }),
  group: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'mesh group, base AP(s) will only allow remote AP(s) in the same mesh group to join, 1-9, optional',
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals(['base', 'remote']).annotate({ description: 'base / remote' }),
  ),
}).annotate({ description: 'Mesh AP settings' })

export type ApMeshSchema = Schema.Schema.Type<typeof ApMeshSchema>

export const AuthServerSchema = Schema.Struct({
  host: Schema.String.annotate({ description: 'ip / hostname of RADIUS server' }),
  keywrap_enabled: Schema.optionalKey(Schema.Boolean),
  keywrap_format: Schema.optionalKey(Schema.String),
  keywrap_kek: Schema.optionalKey(Schema.String),
  keywrap_mack: Schema.optionalKey(Schema.String),
  port: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1812)))
    .annotate({ description: 'Auth port of RADIUS server' }),
  secret: Schema.String.annotate({ description: 'secret of RADIUS server' }),
}).annotate({ description: 'Authentication Server' })

export type AuthServerSchema = Schema.Schema.Type<typeof AuthServerSchema>

export const JunosRadiusConfigSchema = Schema.Struct({
  acct_interim_interval: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(65535),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
    }),
  acct_servers: Schema.optionalKey(
    Schema.Array(AcctServerSchema).check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  auth_servers: Schema.optionalKey(
    Schema.Array(AuthServerSchema).check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  auth_servers_retries: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(3)))
    .annotate({ description: 'radius auth session retries' }),
  auth_servers_timeout: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
    .annotate({ description: 'radius auth session timeout' }),
  coa_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  coa_port: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(3799)),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "use `network`or `source_ip`\nwhich network the RADIUS server resides, if there's static IP for this network, we'd use it as source-ip",
    }),
  ),
  source_ip: Schema.optionalKey(
    Schema.String.annotate({ description: 'use `network`or `source_ip`' }),
  ),
}).annotate({ description: 'Junos Radius config' })

export type JunosRadiusConfigSchema = Schema.Schema.Type<typeof JunosRadiusConfigSchema>

export const RadsecSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  idle_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  mxcluster_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'To use Org mxedges when this WLAN does not use mxtunnel, specify their mxcluster_ids.\nOrg mxedge(s) identified by mxcluster_ids',
    }),
  ),
  server_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'name of the server to verify (against the cacerts in Org Setting). Only if not Mist Edge.',
    }),
  ),
  servers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        host: Schema.optionalKey(Schema.String),
        port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    )
      .check(Schema.isUnique())
      .annotate({ description: 'List of Radsec Servers. Only if not Mist Edge.' }),
  ),
  use_mxedge: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'use mxedge(s) as radsecproxy' }),
  ),
  use_site_mxedge: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'To use Site mxedges when this WLAN does not use mxtunnel',
  }),
}).annotate({ description: 'Radsec settings' })

export type RadsecSchema = Schema.Schema.Type<typeof RadsecSchema>

export const ApPortConfigSchema = Schema.Struct({
  additional_vlan_ids: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'additional VLAN IDs, only valid in mesh base mode',
    }),
  ),
  disabled: Schema.optionalKey(Schema.Boolean),
  dynamic_vlan: Schema.optionalKey(
    Schema.Struct({
      default_vlan_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      enabled: Schema.optionalKey(Schema.Boolean),
      type: Schema.optionalKey(Schema.String),
      vlans: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }).annotate({ description: 'optional dynamic vlan' }),
  ),
  enable_mac_auth: Schema.optionalKey(Schema.Boolean.annotate({ description: '' })),
  forwarding: Schema.Literals(['all', 'limited', 'wxtunnel', 'mxtunnel', 'site_mxedge']).pipe(
    Schema.withDecodingDefault(Effect.succeed('all')),
  ),
  mx_tunnel_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'if `forwarding`==`mxtunnel`, vlan_ids comes from mxtunnel',
    }),
  ),
  mxtunnel_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'if `forwarding`==`site_mxedge`, vlan_ids comes from site_mxedge (`mxtunnels` under site setting)',
    }),
  ),
  port_auth: Schema.Literals(['none', 'dot1x'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
    .annotate({ description: 'When doing port auth' }),
  port_vlan_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'if `forwrding`==`limited`' }),
  ),
  radius_config: Schema.optionalKey(JunosRadiusConfigSchema),
  radsec: Schema.optionalKey(RadsecSchema),
  vlan_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'optional to specify the vlan id for a tunnel if forwarding is for `wxtunnel`, `mxtunnel` or `site_mxedge`.\n* if vlan_id is not specified then it will use first one in vlan_ids[] of the mxtunnel.\n* if forwarding == site_mxedge, vlan_ids comes from site_mxedge (`mxtunnels` under site setting)',
    }),
  ),
  vland_ids: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'if `forwrding`==`limited`',
    }),
  ),
  wxtunnel_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'if `forwarding`==`wxtunnel`, the port is bridged to the vlan of the session',
    }),
  ),
  wxtunnel_remote_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'if `forwarding`==`wxtunnel`, the port is bridged to the vlan of the session',
    }),
  ),
}).annotate({ description: '' })

export type ApPortConfigSchema = Schema.Schema.Type<typeof ApPortConfigSchema>

export const ApRadioBandSchema = Schema.Struct({
  allow_rrm_disable: Schema.optionalKey(Schema.Boolean),
  ant_gain: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  antenna_mode: Schema.Literals(['default', '1x1', '2x2', '3x3', '4x4']).pipe(
    Schema.withDecodingDefault(Effect.succeed('default')),
  ),
  bandwidth: Schema.optionalKey(
    Schema.Literals([20, 40, 80]).annotate({
      description:
        'channel width for the band, 20 / 40 / 80 / 160, 80 is only applicable for band_5 and 160 is only for band_6, ignored if channel is 0',
    }),
  ),
  channel: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'For Device. (primary) channel for the band, 0 means using the Site Setting',
    }),
  ),
  channels: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
      description: 'For RFTemplates. List of channels, null or empty array means auto',
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether to disable the radio' }),
  ),
  power: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'TX power of the radio. For Devices, 0 mean using the Site Setting',
    }),
  ),
  power_max: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'when power=0, max tx power to use, HW-specific values will be used if not set',
    }),
  ),
  power_min: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'when power=0, min tx power to use, HW-specific values will be used if not set',
    }),
  ),
  preamble: Schema.Literals(['short', 'long', 'auto']).pipe(
    Schema.withDecodingDefault(Effect.succeed('short')),
  ),
  usage: Schema.Literals(['24', '5', 'rrm'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('24')))
    .annotate({ description: 'for band_24 radio' }),
}).annotate({ description: 'Radio Band AP settings' })

export type ApRadioBandSchema = Schema.Schema.Type<typeof ApRadioBandSchema>

export const ApRadioSchema = Schema.Struct({
  allow_rrm_disable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  ant_gain_24: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'antenna gain for 2.4G - for models with external antenna only',
    }),
  ),
  ant_gain_5: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'antenna gain for 5G - for models with external antenna only',
    }),
  ),
  ant_gain_6: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'antenna gain for 6G - for models with external antenna only',
    }),
  ),
  antenna_mode: Schema.Literals(['default', '1x1', '2x2', '3x3', '4x4']).pipe(
    Schema.withDecodingDefault(Effect.succeed('default')),
  ),
  band_24: Schema.optionalKey(ApRadioBandSchema),
  band_24_usage: Schema.Literals(['24', '5', 'auto'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('24')))
    .annotate({
      description:
        'if `band_24_usage`==`5`, by default, band_5 properties is used, if specific channel/bandwidth/power/... is desired, use the "band_5_on_24_radio"',
    }),
  band_5: Schema.optionalKey(ApRadioBandSchema),
  band_5_on_24_radio: Schema.optionalKey(ApRadioBandSchema),
  band_6: Schema.optionalKey(ApRadioBandSchema),
  scanning_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether scanning radio is enabled' }),
  ),
}).annotate({ description: 'Radio AP settings' })

export type ApRadioSchema = Schema.Schema.Type<typeof ApRadioSchema>

export const ApSwitchSettingSchema = Schema.Struct({
  additional_vlan_ids: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'additional VLAN IDs, only valid in mesh base mode',
    }),
  ),
  enable_vlan: Schema.optionalKey(Schema.Boolean),
  port_vlan_id: Schema.optionalKey(
    Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
      description: 'native VLAN id, optional',
    }),
  ),
  vlan_ids: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'list of VLAN ids this',
    }),
  ),
})

export type ApSwitchSettingSchema = Schema.Schema.Type<typeof ApSwitchSettingSchema>

export const ApSwitchSchema = Schema.Struct({
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  eth0: Schema.optionalKey(ApSwitchSettingSchema),
  eth1: Schema.optionalKey(ApSwitchSettingSchema),
  eth2: Schema.optionalKey(ApSwitchSettingSchema),
  eth3: Schema.optionalKey(ApSwitchSettingSchema),
  module: Schema.optionalKey(ApSwitchSettingSchema),
  wds: Schema.optionalKey(ApSwitchSettingSchema),
}).annotate({
  description: 'for people who want to fully control the vlans (advanced)',
  jsonSchemaDeprecated: true,
})

export type ApSwitchSchema = Schema.Schema.Type<typeof ApSwitchSchema>

export const ApUsbSchema = Schema.Struct({
  cacert: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'only if `type`==`imagotag`' }),
  ),
  channel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'only if `type`==`imagotag`\nchannel selection, not needed by default, required for manual channel override only',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether to enable any usb config' }),
  ),
  host: Schema.optionalKey(Schema.String.annotate({ description: 'only if `type`==`imagotag`' })),
  port: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'only if `type`==`imagotag`' }),
  type: Schema.optionalKey(
    Schema.Literals(['imagotag', 'solum', 'hanshow']).annotate({ description: 'usb config type' }),
  ),
  verify_cert: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'only if `type`==`imagotag`, whether to turn on SSL verification',
    }),
  ),
  vlan_id: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'only if `type`==`solum` or `type`==`hanshow`' }),
}).annotate({ description: 'USB AP settings' })

export type ApUsbSchema = Schema.Schema.Type<typeof ApUsbSchema>

export const ApitokenSchema = Schema.Struct({
  created_by: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'for Org token only. email of the token creator / null if creator is deleted',
    }),
  ),
  created_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  key: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_used: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'name of the token' })),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  privileges: Schema.optionalKey(
    Schema.Array(PrivilegesSchema)
      .check(Schema.isMinLength(1), Schema.isUnique())
      .annotate({ description: 'list of privileges the token has on the orgs/sites' }),
  ),
}).annotate({ description: 'API Token' })

export type ApitokenSchema = Schema.Schema.Type<typeof ApitokenSchema>

export const AptemplateSchema = Schema.Struct({
  ap_matching: Schema.Struct({
    enabled: Schema.optionalKey(Schema.Boolean),
    rules: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          match_model: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          port_config: Schema.optionalKey(
            Schema.Record(Schema.String, ApPortConfigSchema).annotate({
              description: 'The property key is the interface(s) name (e.g. "eth1,eth2")',
            }),
          ),
        }),
      ).check(Schema.isMinLength(1), Schema.isUnique()),
    ),
  }),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  wifi: Schema.Struct({
    cisco_enabled: Schema.optionalKey(Schema.Boolean),
    disable_11k: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    disable_radios_when_power_constrained: Schema.optionalKey(Schema.Boolean),
    enable_arp_spoof: Schema.optionalKey(Schema.Boolean),
    enable_shared_radio_scanning: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ),
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    locate_connected: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    locate_unconnected: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    mesh_allow_dfs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    mesh_enable_crm: Schema.optionalKey(Schema.Boolean),
    mesh_enabled: Schema.optionalKey(Schema.Boolean),
    proxy_arp: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  }),
}).annotate({ description: '' })

export type AptemplateSchema = Schema.Schema.Type<typeof AptemplateSchema>

export const AssetSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  mac: Schema.String.annotate({ description: 'bluetooth MAC' }),
  map_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.String.annotate({ description: 'name / label of the device' }),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  tag_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: 'Asset' })

export type AssetSchema = Schema.Schema.Type<typeof AssetSchema>

export const AssetFilterSchema = Schema.Struct({
  ap_mac: Schema.optionalKey(Schema.String),
  beam: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  disasbled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether the asset filter is disabled' }),
  ),
  eddystone_uid_namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'eddystone uid namespace used to filter assets',
      jsonSchemaExamples: ['2818e3868dec25629ede'],
    }),
  ),
  eddystone_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'eddystone url used to filter assets',
      jsonSchemaExamples: ['https://www.abc.com'],
    }),
  ),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  ibeacon_major: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ibeacon major value used to filter assets',
      jsonSchemaExamples: [13],
    }),
  ),
  ibeacon_uuid: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'ibeacon uuid used to filter assets',
      jsonSchemaExamples: ['f3f17139-704a-f03a-2786-0400279e37c3'],
    }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  mfg_company_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ble manufacturing-specific company-id used to filter assets',
      jsonSchemaExamples: [935],
    }),
  ),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Visitor Tags'] }),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  rssi: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  service_uuid: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'ble service data uuid used to filter assets',
      jsonSchemaExamples: ['0000fe6a-0000-1000-8000-0030459b3cfb'],
    }),
  ),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
}).annotate({ description: 'Asset Filter' })

export type AssetFilterSchema = Schema.Schema.Type<typeof AssetFilterSchema>

export const AutoPreemptionSchema = Schema.Struct({
  day_of_week: Schema.optionalKey(
    Schema.Literals(['any', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']),
  ),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether auto preemption should happen',
  }),
  time_of_day: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('any'))).annotate({
    description: 'any / HH:MM (24-hour format)',
  }),
}).annotate({ description: 'schedule to preempt ap’s which are not connected to preferred peer' })

export type AutoPreemptionSchema = Schema.Schema.Type<typeof AutoPreemptionSchema>

export const BeaconSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  eddystone_instance: Schema.optionalKey(
    Schema.String.annotate({ description: 'Eddystone-UID instance (6 bytes) in hexstring format' }),
  ),
  eddystone_namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Eddystone-UID namespace (10 bytes) in hexstring format',
    }),
  ),
  eddystone_url: Schema.optionalKey(Schema.String.annotate({ description: 'Eddystone-URL url' })),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  ibeacon_major: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'bluetooth tag major' }),
  ),
  ibeacon_minor: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'bluetooth tag minor' }),
  ),
  ibeacon_uuid: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'bluetooth tag UUID' }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  mac: Schema.optionalKey(
    Schema.String.annotate({
      description: 'optiona, MAC of the beacon, currently used only to identify battery voltage',
    }),
  ),
  map_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'map where the device belongs to',
    }),
  ),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'name / label of the device' })),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  power: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-12),
    Schema.isLessThanOrEqualTo(100),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(-12)))
    .annotate({ description: 'in dBm' }),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  type: Schema.Literals(['ibeacon', 'eddystone-uid', 'eddystone-url']).pipe(
    Schema.withDecodingDefault(Effect.succeed('eddystone-uid')),
  ),
  x: Schema.optionalKey(Schema.Number.annotate({ description: 'x in pixel' })),
  y: Schema.optionalKey(Schema.Number.annotate({ description: 'y in pixel' })),
}).annotate({ description: 'Beacon' })

export type BeaconSchema = Schema.Schema.Type<typeof BeaconSchema>

export const CaptureSchema = Schema.Union([
  Schema.Struct({
    ap_mac: Schema.optionalKey(Schema.NullOr(Schema.String)),
    client_mac: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'client mac, required if `type`==`client`; optional otherwise',
      }),
    ),
    duration: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(86400))
      .pipe(Schema.withDecodingDefault(Effect.succeed(600)))
      .annotate({ description: 'duration of the capture, in seconds' }),
    includes_mcast: Schema.optionalKey(Schema.Boolean),
    max_pkt_len: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(2048)).pipe(
      Schema.withDecodingDefault(Effect.succeed(128)),
    ),
    num_packets: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1024)))
      .annotate({
        description:
          'number of packets to capture, 0 for unlimited, default is 1024 for client-capture',
      }),
    ssid: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'optional filter by ssid' }),
    ),
    type: Schema.Literal('client')
      .pipe(Schema.withDecodingDefault(Effect.succeed('client')))
      .annotate({ description: 'client' }),
  }).annotate({ description: 'Initiate a Client Packet Capture' }),
  Schema.Struct({
    ap_mac: Schema.optionalKey(Schema.NullOr(Schema.String)),
    client_mac: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'client mac, required if `type`==`client`; optional otherwise',
      }),
    ),
    duration: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(86400))
      .pipe(Schema.withDecodingDefault(Effect.succeed(600)))
      .annotate({ description: 'duration of the capture, in seconds' }),
    includes_mcast: Schema.optionalKey(Schema.Boolean),
    max_pkt_len: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(2048)).pipe(
      Schema.withDecodingDefault(Effect.succeed(128)),
    ),
    num_packets: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
      .annotate({ description: 'number of packets to capture, 0 for unlimited' }),
    ssid: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'optional filter by ssid' }),
    ),
    type: Schema.Literal('new_assoc')
      .pipe(Schema.withDecodingDefault(Effect.succeed('new_assoc')))
      .annotate({ description: 'new-assoc' }),
  }).annotate({ description: 'Initiate a packet Capture for New Wireless Client Associations' }),
  Schema.Struct({
    ap_mac: Schema.optionalKey(Schema.NullOr(Schema.String)),
    duration: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(86400))
      .pipe(Schema.withDecodingDefault(Effect.succeed(600)))
      .annotate({ description: 'duration of the capture, in seconds' }),
    format: Schema.Literals(['pcap', 'string'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('pcap')))
      .annotate({ description: 'pcap format' }),
    max_pkt_len: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(2048))
      .pipe(Schema.withDecodingDefault(Effect.succeed(128)))
      .annotate({ description: 'max_len of each packet to capture' }),
    num_packets: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1024)))
      .annotate({ description: 'number of packets to capture, 0 for unlimited' }),
    tcpdump_expression: Schema.optionalKey(
      Schema.String.annotate({ description: 'tcpdump expression' }),
    ),
    type: Schema.Literal('wired')
      .pipe(Schema.withDecodingDefault(Effect.succeed('wired')))
      .annotate({ description: 'wired' }),
  }).annotate({ description: 'Initiate a Wired Packet Capture' }),
  Schema.Struct({
    ap_mac: Schema.optionalKey(Schema.NullOr(Schema.String)),
    band: Schema.Literals(['24', '5', '6', '24,5,6']).pipe(
      Schema.withDecodingDefault(Effect.succeed('24')),
    ),
    duration: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(86400))
      .pipe(Schema.withDecodingDefault(Effect.succeed(600)))
      .annotate({ description: 'duration of the cpture, in seconds' }),
    format: Schema.Literals(['pcap', 'string'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('pcap')))
      .annotate({ description: 'pcap format' }),
    max_pkt_len: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(2048))
      .pipe(Schema.withDecodingDefault(Effect.succeed(128)))
      .annotate({ description: 'max_len of each packet to capture' }),
    num_packets: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1024)))
      .annotate({ description: 'number of packets to capture, 0 for unlimited' }),
    ssid: Schema.optionalKey(Schema.String),
    type: Schema.Literal('wlan')
      .pipe(Schema.withDecodingDefault(Effect.succeed('wlan')))
      .annotate({ description: 'wlan' }),
    wlan_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'WLAN ID' }),
    ),
  }).annotate({ description: 'Initiate a WLAN Packet Capture' }),
  Schema.Struct({
    ap_mac: Schema.optionalKey(Schema.NullOr(Schema.String)),
    band: Schema.Literals(['24', '5', '6', '24,5,6'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('24')))
      .annotate({ description: 'only used for radiotap' }),
    client_mac: Schema.optionalKey(Schema.NullOr(Schema.String)),
    duration: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(86400))
      .pipe(Schema.withDecodingDefault(Effect.succeed(600)))
      .annotate({ description: 'duration of the cpture, in seconds' }),
    format: Schema.Literals(['pcap', 'stream']).pipe(
      Schema.withDecodingDefault(Effect.succeed('pcap')),
    ),
    max_pkt_len: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(2048))
      .pipe(Schema.withDecodingDefault(Effect.succeed(128)))
      .annotate({ description: 'max_len of each packet to capture' }),
    num_packets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
      .pipe(Schema.withDecodingDefault(Effect.succeed(1024)))
      .annotate({ description: 'number of packets to capture, 0 for unlimited' }),
    radiotap_tcpdump_expression: Schema.optionalKey(
      Schema.String.annotate({
        description: 'tcpdump expression for radiotap interface (802.11 + radio headers)',
      }),
    ),
    ssid: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tcpdump_expression: Schema.optionalKey(
      Schema.String.annotate({ description: 'tcpdump expression common for wired,radiotap' }),
    ),
    type: Schema.Literal('radiotap,wired')
      .pipe(Schema.withDecodingDefault(Effect.succeed('radiotap,wired')))
      .annotate({ description: 'radiotap,wired', jsonSchemaExamples: ['radiotap,wired'] }),
    wired_tcpdump_expression: Schema.optionalKey(
      Schema.String.annotate({ description: 'tcpdump expression for wired' }),
    ),
    wireless_tcpdump_expression: Schema.optionalKey(
      Schema.String.annotate({ description: 'tcpdump expression for radiotap interface (802.11)' }),
    ),
    wlan_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'wlan id associated with the respective ssid.' }),
    ),
  }).annotate({ description: 'Initiate a Radiotap Packet Capture and Wired Packet Capture' }),
  Schema.Struct({
    ap_mac: Schema.optionalKey(Schema.NullOr(Schema.String)),
    band: Schema.Literals(['24', '5', '6', '24,5,6']).pipe(
      Schema.withDecodingDefault(Effect.succeed('24')),
    ),
    client_mac: Schema.optionalKey(Schema.NullOr(Schema.String)),
    duration: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(86400))
      .pipe(Schema.withDecodingDefault(Effect.succeed(600)))
      .annotate({ description: 'duration of the cpture, in seconds' }),
    format: Schema.Literals(['pcap', 'stream']).pipe(
      Schema.withDecodingDefault(Effect.succeed('pcap')),
    ),
    max_pkt_len: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(2048))
      .pipe(Schema.withDecodingDefault(Effect.succeed(128)))
      .annotate({ description: 'max_len of each packet to capture' }),
    num_packets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
      .pipe(Schema.withDecodingDefault(Effect.succeed(1024)))
      .annotate({ description: 'number of packets to capture, 0 for unlimited' }),
    ssid: Schema.optionalKey(Schema.String),
    tcpdump_expression: Schema.optionalKey(
      Schema.String.annotate({ description: 'tcpdump expression specific to radiotap' }),
    ),
    type: Schema.Literal('radiotap')
      .pipe(Schema.withDecodingDefault(Effect.succeed('radiotap')))
      .annotate({ description: 'radiotap', jsonSchemaExamples: ['radiotap'] }),
    wlan_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'wlan id associated with the respective ssid.' }),
    ),
  }).annotate({ description: 'Initiate a Radiotap Packet Capture' }),
  Schema.Struct({
    duration: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(86400),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(600)))
      .annotate({ description: 'duration of the cpture, in seconds', jsonSchemaExamples: [600] }),
    format: Schema.Literals(['stream', 'pcap'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('pcap')))
      .annotate({ jsonSchemaExamples: ['stream'] }),
    gateways: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Struct({
          ports: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Struct({
                tcpdump_expression: Schema.optionalKey(
                  Schema.String.annotate({ description: 'tcpdump expression per port' }),
                ),
              }),
            ).annotate({ description: 'Property key is the port ID' }),
          ),
        }),
      ).annotate({ description: 'List of SSRs. Property key is the SSR MAC' }),
    ),
    max_pkt_len: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2048),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(128)))
      .annotate({ description: 'max_len of each packet to capture', jsonSchemaExamples: [1500] }),
    num_packets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
      .pipe(Schema.withDecodingDefault(Effect.succeed(1024)))
      .annotate({ description: 'number of packets to capture, 0 for unlimited' }),
    type: Schema.Literal('gateway')
      .pipe(Schema.withDecodingDefault(Effect.succeed('gateway')))
      .annotate({ jsonSchemaExamples: ['gateway'] }),
  }),
  Schema.Struct({
    ap_mac: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'filter by ap_mac' }),
    ),
    band: Schema.Literals(['24', '5', '6'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('24')))
      .annotate({ description: 'Only Single value allowed' }),
    channel: Schema.optionalKey(
      Schema.String.annotate({
        description: 'specify the channel value where scan PCAP has to be started',
      }),
    ),
    client_mac: Schema.optionalKey(Schema.String.annotate({ description: 'filter by client mac' })),
    duration: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(86400),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(600)))
      .annotate({ description: 'duration of the capture, in seconds' }),
    format: Schema.Literals(['pcap', 'stream']).pipe(
      Schema.withDecodingDefault(Effect.succeed('pcap')),
    ),
    max_pkt_len: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(128),
      Schema.isLessThanOrEqualTo(2048),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(512)))
      .annotate({ description: 'max_len of each packet to capture' }),
    num_packets: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1024)))
      .annotate({ description: 'number of packets to capture, 0 for unlimited' }),
    tcpdump_expression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'tcpdump expression, port specific if specified under ports dict, otherwise applicable across ports if specified at top level of payload. Port specific value overrides top level value when both exist.',
      }),
    ),
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('scan'))),
    width: Schema.optionalKey(
      Schema.String.annotate({
        description: 'specify the bandwidth value with respect to the channel.',
      }),
    ),
  }),
  Schema.Struct({
    duration: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(86400),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(600)))
      .annotate({ description: 'duration of the capture, in seconds' }),
    format: Schema.Literals(['pcap', 'stream']).pipe(
      Schema.withDecodingDefault(Effect.succeed('pcap')),
    ),
    max_pkt_len: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(128),
      Schema.isLessThanOrEqualTo(2048),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(512)))
      .annotate({ description: 'max_len of each packet to capture' }),
    num_packets: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1024)))
      .annotate({ description: 'number of packets to capture, 0 for unlimited' }),
    switches: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Struct({
          ports: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.NullOr(Schema.Struct({}))).annotate({
              description: 'Property key is the interface name',
            }),
          ),
        }),
      ).annotate({ description: 'Property key is the switch mac' }),
    ),
    tcpdump_expression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'tcpdump expression, port specific if specified under ports dict, otherwise applicable across ports if specified at top level of payload. Port specific value overrides top level value when both exist.',
      }),
    ),
    type: Schema.optionalKey(Schema.Literal('switch')),
  }),
]).annotate({ description: '' })

export type CaptureSchema = Schema.Schema.Type<typeof CaptureSchema>

export const CoaServerSchema = Schema.Struct({
  disable_event_timestamp_check: Schema.Boolean,
  enabled: Schema.Boolean,
  ip: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
    ),
  ),
  port: Schema.String,
  secret: Schema.String,
}).annotate({ description: 'CoA Server' })

export type CoaServerSchema = Schema.Schema.Type<typeof CoaServerSchema>

export const ConstDeviceApSchema = Schema.Struct({
  ap_type: Schema.optionalKey(Schema.String),
  band24: Schema.optionalKey(
    Schema.Struct({
      max_clients: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      max_power: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      min_power: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  band5: Schema.optionalKey(
    Schema.Struct({
      max_clients: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      max_power: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      min_power: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  band6: Schema.optionalKey(
    Schema.Struct({
      max_clients: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      max_power: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      min_power: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  ce_dfs_ok: Schema.optionalKey(Schema.Boolean),
  cisco_pace: Schema.optionalKey(Schema.Boolean),
  description: Schema.optionalKey(Schema.String),
  disallowed_channels: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Record(Schema.String, Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
        description: 'Property key is the RF band (e.g. "band5")',
      }),
    ).annotate({ description: 'Property key is a list of country codes (e.g. "GB, DE")' }),
  ),
  display: Schema.optionalKey(Schema.String),
  extio: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        default_dir: Schema.optionalKey(Schema.Literals(['IN', 'OUT'])),
        input: Schema.optionalKey(Schema.Boolean),
        output: Schema.optionalKey(Schema.Boolean),
      }),
    ).annotate({ description: 'Property key is the GPIO port name (e.g. "D0", "A1")' }),
  ),
  fcc_dfs_ok: Schema.optionalKey(Schema.Boolean),
  has_11ax: Schema.optionalKey(Schema.Boolean),
  has_compass: Schema.optionalKey(Schema.Boolean),
  has_ext_ant: Schema.optionalKey(Schema.Boolean),
  has_extio: Schema.optionalKey(Schema.Boolean),
  has_height: Schema.optionalKey(Schema.Boolean),
  has_module_port: Schema.optionalKey(Schema.Boolean),
  has_poe_out: Schema.optionalKey(Schema.Boolean),
  has_scanning_radio: Schema.optionalKey(Schema.Boolean),
  has_selectable_radio: Schema.optionalKey(Schema.Boolean),
  has_usb: Schema.optionalKey(Schema.Boolean),
  has_vble: Schema.optionalKey(Schema.Boolean),
  has_wifi_band24: Schema.optionalKey(Schema.Boolean),
  has_wifi_band5: Schema.optionalKey(Schema.Boolean),
  has_wifi_band6: Schema.optionalKey(Schema.Boolean),
  max_poe_out: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  max_wlans: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  model: Schema.optionalKey(Schema.String),
  other_dfs_ok: Schema.optionalKey(Schema.Boolean),
  outdoor: Schema.optionalKey(Schema.Boolean),
  radios: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Property key is the radio number (e.g. r0, r1, ...). Property value is the RF band (e.g. "24", "5", ...)',
    }),
  ),
  shared_scanning_radio: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(Schema.Literal('ap')),
  unmanaged: Schema.optionalKey(Schema.Boolean),
  vble: Schema.optionalKey(
    Schema.Struct({
      beacon_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      beams: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      power: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
}).annotate({ description: '' })

export type ConstDeviceApSchema = Schema.Schema.Type<typeof ConstDeviceApSchema>

export const ConstDeviceGatewaySchema = Schema.Struct({
  defaults: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({
        description: 'list of interfaces names (e.g. "ge-0/0/3,ge-1/0/3")',
      }),
    ).annotate({
      description: 'Object Key is the interface type name (e.g. "lan_ports", "wan_ports", ...)',
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  experimental: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  fans_pluggable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  ha_node0_fpc: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ha_node1_fpc: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  has_bgp: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  has_fxp0: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  has_ha_control: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  has_ha_data: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  has_irb: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  has_poe_out: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  has_snapshot: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  irb_disabled_by_default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  model: Schema.optionalKey(Schema.String),
  number_fans: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  oc_device: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  pic: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({
        description: 'list of type and number of ports (e.g. "mge*8, ge*16")',
      }),
    ).annotate({ description: 'Object Key is the PIC number' }),
  ),
  ports: Schema.optionalKey(
    Schema.Struct({
      display: Schema.optionalKey(Schema.String),
      pci_address: Schema.optionalKey(Schema.String),
      speed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }).annotate({ description: 'Object Key is the interface name (e.g. "ge-0/0/1", ...)' }),
  ),
  sub_required: Schema.optionalKey(Schema.String),
  t128_device: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  type: Schema.optionalKey(Schema.Literal('gateway')),
})

export type ConstDeviceGatewaySchema = Schema.Schema.Type<typeof ConstDeviceGatewaySchema>

export const ConstDeviceSwitchSchema = Schema.Struct({
  alias: Schema.optionalKey(Schema.String),
  defaults: Schema.optionalKey(Schema.Struct({ _ports: Schema.optionalKey(Schema.String) })),
  description: Schema.optionalKey(Schema.String),
  display: Schema.optionalKey(Schema.String),
  evolved_os: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  evpn_ri_type: Schema.optionalKey(Schema.String),
  experimental: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  fans_pluggable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  has_bgp: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  has_ets: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  has_evpn: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  has_irb: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  has_poe_out: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  has_snapshot: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  has_vc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  model: Schema.optionalKey(Schema.String),
  modular: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  no_shaping_rate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  number_fans: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  oc_device: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  oob_interface: Schema.optionalKey(Schema.String),
  packet_action_drop_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  pic: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({
        description: 'list of type and number of ports (e.g. "mge*8, ge*16")',
      }),
    ).annotate({ description: 'Object Key is the PIC number' }),
  ),
  sub_required: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literal('switch')),
})

export type ConstDeviceSwitchSchema = Schema.Schema.Type<typeof ConstDeviceSwitchSchema>

export const ConstDeviceUnknownSchema = Schema.Struct({
  ap_type: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  display: Schema.optionalKey(Schema.String),
  has_extio: Schema.optionalKey(Schema.Boolean),
  has_vble: Schema.optionalKey(Schema.Boolean),
  has_wifi_band24: Schema.optionalKey(Schema.Boolean),
  has_wifi_band5: Schema.optionalKey(Schema.Boolean),
  model: Schema.optionalKey(Schema.String),
  unmanaged: Schema.optionalKey(Schema.Boolean),
})

export type ConstDeviceUnknownSchema = Schema.Schema.Type<typeof ConstDeviceUnknownSchema>

export const CurdUiSettingsSchema = Schema.Struct({
  created_time: Schema.Number.annotate({ readOnly: true }),
  defaultScopeId: Schema.optionalKey(Schema.String),
  defaultScopeType: Schema.optionalKey(Schema.String),
  defaultTimeRange: Schema.optionalKey(
    Schema.Struct({
      end: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      endDate: Schema.optionalKey(Schema.String),
      interval: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      shortName: Schema.optionalKey(Schema.String),
      start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      usePreset: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  description: Schema.String,
  for_site: Schema.Boolean.annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  isCustomDataboard: Schema.optionalKey(Schema.Boolean),
  isScopeLinked: Schema.optionalKey(Schema.Boolean),
  isTimeRangeLinked: Schema.optionalKey(Schema.Boolean),
  modified_time: Schema.Number.annotate({ readOnly: true }),
  name: Schema.optionalKey(Schema.String),
  org_id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  purpose: Schema.String,
  site_id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  tiles: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        chartBand: Schema.optionalKey(Schema.String),
        chartColor: Schema.optionalKey(Schema.String),
        chartDirection: Schema.optionalKey(Schema.String),
        chartRankBy: Schema.optionalKey(Schema.String),
        chartType: Schema.optionalKey(Schema.String),
        colspan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        column: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        hideEmptyRows: Schema.optionalKey(Schema.Boolean),
        id: Schema.optionalKey(Schema.String),
        metric: Schema.optionalKey(Schema.Struct({ apiName: Schema.optionalKey(Schema.String) })),
        name: Schema.optionalKey(Schema.String),
        row: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        rowspan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        scopeId: Schema.optionalKey(Schema.String),
        scopeType: Schema.optionalKey(Schema.String),
        sortedColumns: Schema.optionalKey(Schema.Unknown),
        timeRange: Schema.optionalKey(
          Schema.Struct({
            end: Schema.optionalKey(Schema.Number),
            endDate: Schema.optionalKey(Schema.String),
            interval: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            shortName: Schema.optionalKey(Schema.String),
            start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            usePreset: Schema.optionalKey(Schema.Boolean),
          }),
        ),
        trendType: Schema.optionalKey(Schema.String),
        vizType: Schema.optionalKey(Schema.String),
      }),
    ).check(Schema.isMinLength(1), Schema.isUnique()),
  ),
}).annotate({ description: 'CURD UI Settings' })

export type CurdUiSettingsSchema = Schema.Schema.Type<typeof CurdUiSettingsSchema>

export const DeviceApSchema = Schema.Struct({
  aeroscout: Schema.optionalKey(ApAeroscoutSchema),
  ble_config: Schema.optionalKey(ApBleSchema),
  centrak: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
  client_bridge: Schema.optionalKey(ApClientBridgeSchema),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  deviceprofile_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  disable_eth1: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to disable eth1 port',
  }),
  disable_eth2: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to disable eth2 port',
  }),
  disable_eth3: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to disable eth3 port',
  }),
  disable_module: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to disable module port',
  }),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  height: Schema.optionalKey(
    Schema.Number.annotate({ description: 'height, in meters, optional' }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  image1_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  image2_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  image3_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  iot_config: Schema.optionalKey(ApIotSchema),
  ip_config: Schema.optionalKey(ApIpSchema),
  led: Schema.optionalKey(ApLedSchema),
  locked: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether this map is considered locked down' }),
  ),
  map_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'map where the device belongs to',
    }),
  ),
  mesh: Schema.optionalKey(ApMeshSchema),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'any notes about this AP' })),
  ntp_servers: Schema.optionalKey(Schema.Array(Schema.String)),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  orientation: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(359)).annotate(
      { description: 'orientation, 0-359, in degrees, up is 0, right is 90.' },
    ),
  ),
  poe_passthrough: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
  }),
  port_config: Schema.optionalKey(
    Schema.Record(Schema.String, ApPortConfigSchema).annotate({
      description:
        'eth0 is allowed in mesh relay mode, otherwise eth0 is not allowed here. \nThe property key is the interface(s) name (e.g. "eth1" or"eth1,eth2")',
    }),
  ),
  pwr_config: Schema.Struct({
    base: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
      description: 'additional power to request during negotiating with PSE over PoE, in mW',
    }),
    prefer_usb_over_wifi: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'whether to enable power out to peripheral, meanwhile will reduce power to wifi (only for AP45 at power mode)',
    }),
  }).annotate({ description: 'power related configs' }),
  radio_config: Schema.optionalKey(ApRadioSchema),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  uplink_port_config: Schema.Struct({
    dot1x: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        "Whether to do 802.1x against uplink switch. When enaled, AP cert will be used to do EAP-TLS and the Org's CA Cert has to be provisioned at the switch",
    }),
  }),
  usb_config: Schema.optionalKey(ApUsbSchema),
  vars: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
    }),
  ),
  x: Schema.optionalKey(Schema.Number.annotate({ description: 'x in pixel' })),
  y: Schema.optionalKey(Schema.Number.annotate({ description: 'y in pixel' })),
}).annotate({ description: 'AP' })

export type DeviceApSchema = Schema.Schema.Type<typeof DeviceApSchema>

export const JunosDhcpdSchema = Schema.StructWithRest(
  Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['enabled'].includes(key) ||
          Schema.is(
            Schema.toEncoded(
              Schema.Struct({
                dns_servers: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'if `type`==`local` - optional, if not defined, system one will be used',
                  }),
                ),
                dns_suffix: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'if `type`==`local` - optional, if not defined, system one will be used',
                  }),
                ),
                fixed_bindings: Schema.optionalKey(
                  Schema.Record(
                    Schema.String,
                    Schema.Struct({
                      ip: Schema.optionalKey(Schema.String),
                      name: Schema.optionalKey(Schema.String),
                    }),
                  ).annotate({ description: 'The property key is the MAC Address' }),
                ),
                gateway: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'if `type`==`local` - optional, `ip` will be used if not provided',
                  }),
                ),
                ip_end: Schema.optionalKey(
                  Schema.String.annotate({ description: 'if `type`==`local`' }),
                ),
                ip_start: Schema.optionalKey(
                  Schema.String.annotate({ description: 'if `type`==`local`' }),
                ),
                options: Schema.optionalKey(
                  Schema.Record(
                    Schema.String,
                    Schema.Struct({
                      type: Schema.optionalKey(
                        Schema.Literals([
                          'string',
                          'boolean',
                          'ip',
                          'hex',
                          'int16',
                          'int32',
                          'uint16',
                          'uint32',
                        ]),
                      ),
                      value: Schema.optionalKey(Schema.String),
                    }),
                  ).annotate({ description: 'Property key is the DHCP option number' }),
                ),
                servers: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({ description: 'if `type`==`relay`' }),
                ),
                type: Schema.Literals(['local', 'relay'])
                  .pipe(Schema.withDecodingDefault(Effect.succeed('local')))
                  .annotate({ description: 'DHCP Server (local) or DHCP Relay (relay)' }),
                vendor_encapulated: Schema.optionalKey(
                  Schema.Record(
                    Schema.String,
                    Schema.Struct({
                      type: Schema.optionalKey(
                        Schema.Literals([
                          'string',
                          'boolean',
                          'ip',
                          'hex',
                          'int16',
                          'int32',
                          'uint16',
                          'uint32',
                        ]),
                      ),
                      value: Schema.optionalKey(Schema.String),
                    }),
                  ).annotate({
                    description:
                      'Property key is <enterprise number>:<sub option code>, with\n* enterprise number: 1-65535  (https://www.iana.org/assignments/enterprise-numbers/enterprise-numbers)\n* sub option code: 1-255, sub-option code',
                  }),
                ),
              }),
            ),
          )(value),
      ),
    ),
  )
  .annotate({
    description: 'if DHCP Server/Relay is intended. The property key is the network name',
  })

export type JunosDhcpdSchema = Schema.Schema.Type<typeof JunosDhcpdSchema>

export const JunosIpConfigSchema = Schema.Struct({
  dns: Schema.optionalKey(Schema.Array(Schema.String)),
  dns_suffix: Schema.optionalKey(Schema.Array(Schema.String)),
  gateway: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  netmask: Schema.optionalKey(
    Schema.String.annotate({ description: 'used only if `subnet` is not specified in `networks`' }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'the network where this mgmt IP reside, this will be used as default network for outbound-ssh, dns, ntp, dns, tacplus, radius, syslog, snmp',
    }),
  ),
  type: Schema.Literals(['static', 'dynamic']).pipe(
    Schema.withDecodingDefault(Effect.succeed('dynamic')),
  ),
  use_mgmt_vrf: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'for host-out traffic (NTP/TACPLUS/RADIUS/SYSLOG/SNMP)',
  }),
}).annotate({ description: 'Junos IP Config' })

export type JunosIpConfigSchema = Schema.Schema.Type<typeof JunosIpConfigSchema>

export const JunosOobIpConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    dns: Schema.optionalKey(Schema.Array(Schema.String)),
    dns_suffix: Schema.optionalKey(Schema.Array(Schema.String)),
    gateway: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    netmask: Schema.optionalKey(
      Schema.String.annotate({
        description: 'used only if `subnet` is not specified in `networks`',
      }),
    ),
    network: Schema.optionalKey(
      Schema.String.annotate({ description: 'optional, the network to be used for mgmt' }),
    ),
    type: Schema.Literals(['static', 'dynamic']).pipe(
      Schema.withDecodingDefault(Effect.succeed('dynamic')),
    ),
    use_mgmt_vrf: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'if supported on the platform. If enabled, DNS will be using this routing-instance, too',
    }),
    use_mgmt_vrf_for_host_out: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'whether to use `mgmt_junos` for host-out traffic (NTP/TACPLUS/RADIUS/SYSLOG/SNMP), if alternative service is desired',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          [
            'dns',
            'dns_suffix',
            'gateway',
            'ip',
            'netmask',
            'network',
            'type',
            'use_mgmt_vrf',
            'use_mgmt_vrf_for_host_out',
          ].includes(key) ||
          Schema.is(
            Schema.toEncoded(
              Schema.Struct({
                ip: Schema.optionalKey(Schema.String),
                netmask: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'used only if `subnet` is not specified in `networks`',
                  }),
                ),
                network: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'optional, the network to be used for mgmt',
                  }),
                ),
                type: Schema.Literals(['static', 'dynamic']).pipe(
                  Schema.withDecodingDefault(Effect.succeed('dynamic')),
                ),
              }).annotate({
                description:
                  '- If HA configuration: key parameter will be nodeX (eg: node1)\n- If there are 2 routing engines, re1 mgmt IP has to be set separately (if desired): key parameter = `re1`',
              }),
            ),
          )(value),
      ),
    ),
  )
  .annotate({ description: 'Junos out-of-band (vme/em0/fxp0) IP config' })

export type JunosOobIpConfigSchema = Schema.Schema.Type<typeof JunosOobIpConfigSchema>

export const JunosIpConfigGatewaySchema = Schema.Struct({
  dns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'except for out-of-band interface (vme/em0/fxp0)',
    }),
  ),
  dns_suffix: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'except for out-of-band interface (vme/em0/fxp0)',
    }),
  ),
  gateway: Schema.optionalKey(
    Schema.String.annotate({ description: 'except for out-of-band interface (vme/em0/fxp0)' }),
  ),
  ip: Schema.optionalKey(Schema.String),
  netmask: Schema.optionalKey(
    Schema.String.annotate({ description: 'used only if `subnet` is not specified in `networks`' }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({ description: 'optional, the network to be used for mgmt' }),
  ),
  poser_password: Schema.optionalKey(Schema.String.annotate({ description: 'if `type`==`pppoe`' })),
  ppoe_username: Schema.optionalKey(Schema.String.annotate({ description: 'if `type`==`pppoe`' })),
  pppoe_auth: Schema.Literals(['none', 'chap', 'pap'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
    .annotate({ description: 'if `type`==`pppoe`' }),
  type: Schema.Literals(['dhcp', 'static', 'ppoe']).pipe(
    Schema.withDecodingDefault(Effect.succeed('dhcp')),
  ),
}).annotate({ description: 'Junos IP Config' })

export type JunosIpConfigGatewaySchema = Schema.Schema.Type<typeof JunosIpConfigGatewaySchema>

export const JunosPortConfigGatewaySchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  disable_autoneg: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  dsl_config: Schema.Struct({
    ppoe_auth: Schema.Literals(['none', 'chap', 'pap']).pipe(
      Schema.withDecodingDefault(Effect.succeed('none')),
    ),
    ppoe_password: Schema.optionalKey(Schema.String),
    ppoe_username: Schema.optionalKey(Schema.String),
  }).annotate({ description: 'if `wan_type`==`dsl`' }),
  duplex: Schema.Literals(['half', 'full', 'auto'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('auto')))
    .annotate({ jsonSchemaExamples: ['full'] }),
  ip_config: Schema.optionalKey(JunosIpConfigGatewaySchema),
  lte_apn: Schema.optionalKey(Schema.String.annotate({ description: 'if `wan_type`==`lte`' })),
  lte_auth: Schema.Literals(['none', 'chap', 'pap'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
    .annotate({ description: 'if `wan_type`==`lte`' }),
  lte_backup: Schema.optionalKey(Schema.Boolean),
  lte_password: Schema.optionalKey(Schema.String.annotate({ description: 'if `wan_type`==`lte`' })),
  lte_username: Schema.optionalKey(Schema.String.annotate({ description: 'if `wan_type`==`lte`' })),
  mtu: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "name that we'll use to derive config" }),
  ),
  networks: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'if `usage`==`lan`' }),
  ),
  outer_vlan_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'for Q-in-Q' }),
  ),
  pci_address: Schema.optionalKey(
    Schema.String.annotate({ description: 'For 128T only', jsonSchemaExamples: ['0000:02:00.0'] }),
  ),
  poe_disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  port_network: Schema.optionalKey(Schema.String.annotate({ description: 'if `usage`==`lan`' })),
  preserve_dscp: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'whether to preserve dscp when sending traffic over VPN (SSR-only)',
  }),
  redundant: Schema.optionalKey(Schema.Boolean.annotate({ description: 'if HA mode' })),
  reth_idx: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'if HA mode' }),
  ),
  reth_node: Schema.optionalKey(Schema.String.annotate({ description: 'if HA mode' })),
  speed: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('auto'))).annotate({
    jsonSchemaExamples: ['1g'],
  }),
  svr_port_range: Schema.optionalKey(
    Schema.String.annotate({ description: 'For 128T only', jsonSchemaExamples: ['60000-60005'] }),
  ),
  traffic_shaping: Schema.Struct({
    class_percentages: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'percentages for differet class of traffic: high / medium / low / best-effort\nsum must be equal to 100',
      }),
    ),
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  }),
  usage: Schema.Literals(['lan', 'wan', 'ha_data', 'ha_control']).annotate({
    description: 'port usage name',
  }),
  vlan_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'if WAN interface is on a VLAN' }),
  ),
  vpn_paths: Schema.Record(
    Schema.String,
    Schema.Struct({
      bfd_profile: Schema.Literals(['lte', 'broadband']).pipe(
        Schema.withDecodingDefault(Effect.succeed('broadband')),
      ),
      bfd_udp_transform: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
      role: Schema.Literals(['spoke', 'hub']).pipe(
        Schema.withDecodingDefault(Effect.succeed('spoke')),
      ),
      traffic_shaping: Schema.optionalKey(
        Schema.Struct({
          class_percentage: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'percentages for differet class of traffic: high / medium / low / best-effort\nsum must be equal to 100',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          max_tx_kbps: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    }),
  ),
  wan_ext_ip: Schema.optionalKey(
    Schema.String.annotate({
      description: 'optional, if spoke should reach this port by a different IP',
    }),
  ),
  wan_source_nat: Schema.Struct({
    disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'or to disable the source-nat',
    }),
    nat_pool: Schema.optionalKey(
      Schema.String.annotate({
        description: 'if alternative nat_pool is desired',
        jsonSchemaExamples: ['64.2.4.0/30'],
      }),
    ),
  }).annotate({
    description:
      'optional, by default, source-NAT is performed on all WAN Ports using the interface-ip',
  }),
  wan_type: Schema.Literals(['broadband', 'dsl', 'lte'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('broadband')))
    .annotate({ description: 'if `usage`==`wan`' }),
}).annotate({ description: 'Gateway port config' })

export type JunosPortConfigGatewaySchema = Schema.Schema.Type<typeof JunosPortConfigGatewaySchema>

export const DeviceGatewaySchema = Schema.Struct({
  additional_config_cmds: Schema.optionalKey(Schema.Array(Schema.String)),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  deviceprofile_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  dhcpd_config: Schema.optionalKey(JunosDhcpdSchema),
  extra_routes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({ via: Schema.optionalKey(Schema.String) }),
    ).annotate({ description: 'The property key is the destination' }),
  ),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  image1_url: Schema.optionalKey(Schema.String),
  image2_url: Schema.optionalKey(Schema.String),
  image3_url: Schema.optionalKey(Schema.String),
  ip_config: Schema.optionalKey(JunosIpConfigSchema),
  managed: Schema.optionalKey(Schema.Boolean),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  msp_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String),
  networks: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({ vlan_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
    ).annotate({ description: 'The property key is the network name or a CIDR' }),
  ),
  ntp_servers: Schema.optionalKey(Schema.Array(Schema.String)),
  oob_ip_config: Schema.optionalKey(JunosOobIpConfigSchema),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  port_config: Schema.optionalKey(
    Schema.Record(Schema.String, JunosPortConfigGatewaySchema).annotate({
      description: 'The property key is the port name or range (e.g. "ge-0/0/0-10")',
    }),
  ),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  vars: Schema.optionalKey(Schema.Struct({})),
}).annotate({ description: 'device gateway' })

export type DeviceGatewaySchema = Schema.Schema.Type<typeof DeviceGatewaySchema>

export const DeviceOtherSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  device_mac: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  mac: Schema.optionalKey(Schema.String),
  model: Schema.optionalKey(Schema.String),
  modified_time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  org_id: Schema.optionalKey(Schema.String),
  serial: Schema.optionalKey(Schema.String),
  site_id: Schema.optionalKey(Schema.String),
  vendor: Schema.optionalKey(Schema.String),
})

export type DeviceOtherSchema = Schema.Schema.Type<typeof DeviceOtherSchema>

export const DeviceSearchApSchema = Schema.Struct({
  band_24_bandwith: Schema.optionalKey(
    Schema.String.annotate({ description: 'Bandwith of band_24' }),
  ),
  band_24_channel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Channel of band_24' }),
  ),
  band_24_power: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  band_5_bandwith: Schema.optionalKey(
    Schema.String.annotate({ description: 'Bandwith of band_5' }),
  ),
  band_5_channel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Channel of band_5' }),
  ),
  band_5_power: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  band_6_bandwith: Schema.optionalKey(Schema.String),
  band_6_channel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Channel of band_6' }),
  ),
  band_6_power: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  eth0_port_speed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Port speed of eth0' }),
  ),
  ext_ip: Schema.optionalKey(Schema.String),
  hostname: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'partial / full hostname' }),
  ),
  ip: Schema.optionalKey(Schema.String.annotate({ description: 'ip address' })),
  lldp_mgmt_addr: Schema.optionalKey(
    Schema.String.annotate({ description: 'LLDP management ip address' }),
  ),
  lldp_port_desc: Schema.optionalKey(Schema.String),
  lldp_port_id: Schema.optionalKey(Schema.String.annotate({ description: 'LLDP port id' })),
  lldp_power_allocated: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lldp_power_draw: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lldp_system_desc: Schema.optionalKey(
    Schema.String.annotate({ description: 'LLDP system description' }),
  ),
  lldp_system_name: Schema.optionalKey(Schema.String.annotate({ description: 'LLDP system name' })),
  mac: Schema.optionalKey(Schema.String.annotate({ description: 'device model' })),
  model: Schema.optionalKey(Schema.String),
  mxedge_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mist Edge id, if AP is connecting to a Mist Edge' }),
  ),
  mxtunnel_status: Schema.optionalKey(Schema.String.annotate({ description: 'MxTunnel status' })),
  org_id: Schema.optionalKey(Schema.String),
  power_constrained: Schema.optionalKey(Schema.Boolean),
  site_id: Schema.optionalKey(Schema.String.annotate({ description: 'site id' })),
  sku: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.Number),
  uptime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'version' })),
}).annotate({ description: '' })

export type DeviceSearchApSchema = Schema.Schema.Type<typeof DeviceSearchApSchema>

export const DeviceSearchSwitchGatewaySchema = Schema.Struct({
  ext_ip: Schema.optionalKey(Schema.String),
  hostname: Schema.optionalKey(Schema.Array(Schema.String)),
  ip: Schema.optionalKey(Schema.String),
  last_hostname: Schema.optionalKey(Schema.String),
  mac: Schema.optionalKey(Schema.String),
  model: Schema.optionalKey(Schema.String),
  num_members: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  org_id: Schema.optionalKey(Schema.String),
  site_id: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.Number),
  type: Schema.optionalKey(Schema.String),
  uptime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  version: Schema.optionalKey(Schema.String),
})

export type DeviceSearchSwitchGatewaySchema = Schema.Schema.Type<
  typeof DeviceSearchSwitchGatewaySchema
>

export const JunosAclPoliciesSchema = Schema.Struct({
  allow_dst_tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
    }),
  ),
  deny_dst_tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  src_tags: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  description:
    '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
})

export type JunosAclPoliciesSchema = Schema.Schema.Type<typeof JunosAclPoliciesSchema>

export const JunosAclTagsSchema = Schema.Struct({
  gbp_tag: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'required if\n- `type`==`dynamic_gbp` (gbp_tag received from RADIUS)\n- `type`==`static_gbp` (applying gbp tag against matching conditions)',
    }),
  ),
  macs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'required if \n- `type`==`mac`\n- `type`==`static_gbp` if from matching mac',
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'if:\n- `type`==`mac` (optional. default is `any`)\n- `type`==`subnet` (optional. default is `any`)\n- `type`==`network`\n- `type`==`resource` (optional. default is `any`)\n- `type`==`static_gbp` if from matching network (vlan)',
    }),
  ),
  radius_group: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'required if \n- `type`==`radius_group` \n- `type`==`static_gbp` if from matching radius_group',
    }),
  ),
  specs: Schema.Array(
    Schema.Struct({
      port_range: Schema.Number.check(Schema.isInt())
        .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
        .annotate({ description: 'matched dst port, "0" means any' }),
      protocol: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('any'))).annotate({
        description:
          '`tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`. `protocol_number` is between 1-254',
      }),
    }),
  ).annotate({ description: 'if `type`==`resource`\nempty means unrestricted, i.e. any' }),
  subnets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'if \n- `type`==`subnet` \n- `type`==`resource` (optional. default is `any`)\n- `type`==`static_gbp` if from matching subnet',
    }),
  ),
  type: Schema.Literals([
    'mac',
    'subnet',
    'network',
    'radius_group',
    'any',
    'resource',
    'dynamic_gbp',
    'static_gbp',
  ]),
})

export type JunosAclTagsSchema = Schema.Schema.Type<typeof JunosAclTagsSchema>

export const JunosDhcpSnoopingSchema = Schema.Struct({
  all_networks: Schema.optionalKey(Schema.Boolean),
  enable_arp_spoof_check: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable for dynamic ARP inspection check ' }),
  ),
  enable_ip_source_guard: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable for check for forging source IP address' }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  networks: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'if `all_networks`==`false`, list of network with DHCP snooping enabled',
    }),
  ),
}).annotate({ description: '' })

export type JunosDhcpSnoopingSchema = Schema.Schema.Type<typeof JunosDhcpSnoopingSchema>

export const JunosEvpnConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  role: Schema.optionalKey(Schema.Literals(['core', 'distribution', 'access'])),
}).annotate({ description: 'EVPN Junos settings' })

export type JunosEvpnConfigSchema = Schema.Schema.Type<typeof JunosEvpnConfigSchema>

export const JunosNetworksSchema = Schema.Struct({
  dns: Schema.optionalKey(Schema.Array(Schema.String)),
  dns_suffix: Schema.optionalKey(Schema.Array(Schema.String)),
  gateway: Schema.optionalKey(Schema.String),
  ospf_interface_type: Schema.optionalKey(Schema.String),
  subnet: Schema.optionalKey(
    Schema.String.annotate({
      description: 'optional for pure switching, required when L3 / routing features are used',
    }),
  ),
  vlan_id: Schema.Number.check(Schema.isInt()),
  zone: Schema.optionalKey(Schema.String.annotate({ description: 'used for gateway' })),
}).annotate({
  description:
    'A network represents a network segment. It can either represent a VLAN (then usually ties to a L3 subnet), optionally associate it with a subnet which can later be used to create addition routes. Used for ports doing `family ethernet-switching`. It can also be a pure L3-subnet that can then be used against a port that with `family inet`.',
})

export type JunosNetworksSchema = Schema.Schema.Type<typeof JunosNetworksSchema>

export const JunosOspfConfigSchema = Schema.Struct({
  areas: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        no_summary: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'for a stub/nssa area, where to avoid forwarding type-3 LSA to this area',
          }),
        ),
      }),
    ).annotate({
      description:
        'OSPF areas to run on this device and the corresponding per-area-specific configs. The property key is the area',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether to rung OSPF on this device' }),
  ),
}).annotate({ description: 'Junos OSPF config' })

export type JunosOspfConfigSchema = Schema.Schema.Type<typeof JunosOspfConfigSchema>

export const JunosOtherIpConfigsSchema = Schema.Struct({
  evpn_anycast: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'for EVPN, if anycast is desired',
  }),
  ip: Schema.optionalKey(Schema.String.annotate({ description: 'required if `type`==`static`' })),
  netmask: Schema.optionalKey(
    Schema.String.annotate({
      description: 'optional, `subnet` from `network` definition will be used if defined  ',
    }),
  ),
  type: Schema.Literals(['static', 'dhcp']).pipe(
    Schema.withDecodingDefault(Effect.succeed('dhcp')),
  ),
}).annotate({
  description: "optional, if it's required to have switch's L3 presense on a network/vlan",
})

export type JunosOtherIpConfigsSchema = Schema.Schema.Type<typeof JunosOtherIpConfigsSchema>

export const JunosPortConfigSchema = Schema.Struct({
  ae_disable_lacp: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'To disable LACP support for the AE interface' }),
  ),
  ae_idx: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Users could force to use the designated AE name',
    }),
  ),
  aggregated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  critical: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'if want to generate port up/down alarm' }),
  ),
  description: Schema.optionalKey(Schema.String),
  disable_autoneg: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'if `speed` and `duplex` are specified, whether to disable autonegotiation',
  }),
  duplex: Schema.Literals(['auto', 'full', 'half']).pipe(
    Schema.withDecodingDefault(Effect.succeed('auto')),
  ),
  dynamic_usage: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Enable dynamic usage for this port. Set to `dynamic` to enable.',
    }),
  ),
  esilag: Schema.optionalKey(Schema.Boolean),
  mtu: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1514)))
    .annotate({
      description:
        'media maximum transmission unit (MTU) is the largest data unit that can be forwarded without fragmentation',
    }),
  no_local_overwrite: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'prevent helpdesk to override the port config' }),
  ),
  poe_disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  speed: Schema.Literals(['auto', '10m', '100m', '1g', '2.5g', '5g']).pipe(
    Schema.withDecodingDefault(Effect.succeed('auto')),
  ),
  usage: Schema.String.annotate({
    description: 'port usage name. \n\nIf EVPN is used, use `evpn_uplink`or `evpn_downlink`',
  }),
}).annotate({ description: 'Switch port config' })

export type JunosPortConfigSchema = Schema.Schema.Type<typeof JunosPortConfigSchema>

export const JunosPortMirrorSchema = Schema.Struct({
  egress_port_ids: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['ge-0/0/3'] })).annotate({
      description:
        'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
    }),
  ),
  filter: Schema.optionalKey(Schema.Struct({})),
  ingress_networks: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['corp'] })).annotate({
      description:
        'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
    }),
  ),
  ingress_port_ids: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['ge-0/0/3'] })).annotate({
      description:
        'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
    }),
  ),
  output_network: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['analyze'] })),
  output_port_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'only one of of `output_port_id` or `output_network` should be specified',
      jsonSchemaExamples: ['ge-0/0/5'],
    }),
  ),
})

export type JunosPortMirrorSchema = Schema.Schema.Type<typeof JunosPortMirrorSchema>

export const JunosStormControlSchema = Schema.Struct({
  no_broadcast: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to disable storm control on broadcast traffic',
  }),
  no_multicast: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to disable storm control on multicast traffic',
  }),
  no_registered_multicast: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'whether to disable storm control on registered multicast traffic' }),
  no_unknown_unicast: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'whether to disable storm control on unknown unicast traffic' }),
  percentage: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(80)))
    .annotate({
      description:
        'bandwidth-percentage, configures the storm control level as a percentage of the available bandwidth',
    }),
}).annotate({ description: 'Switch storm control' })

export type JunosStormControlSchema = Schema.Schema.Type<typeof JunosStormControlSchema>

export const JunosPortUsagesSchema = Schema.Struct({
  all_networks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'if `mode`==`trunk`, whether to trunk all network/vlans',
  }),
  allow_dhcpd: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'if DHCP snooping is enabled, whether DHCP server is allowed on the interfaces with. All the interfaces from port configs using this port usage are effected. Please notice that allow_dhcpd is a tri-state.\n\nWhen it is not defined, it means using the system’s default setting which depends on whether the port is a access or trunk port.',
    }),
  ),
  bypass_auth_when_server_down: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'if `port_auth`==`dot1x`, whether to allow the device to connect if RADIUS server is down',
    }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'description' })),
  disable_autoneg: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'if speed and duplex are specified, whether to disable autonegotiation',
  }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether the port is disabled',
  }),
  duplex: Schema.Literals(['half', 'full', 'auto'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('auto')))
    .annotate({ description: 'link connection mode, choices are auto (default), full, and half' }),
  enable_mac_auth: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'if `port_auth`==`dot1x`, whether to enable MAC Auth' }),
  ),
  enable_qos: Schema.optionalKey(Schema.Boolean),
  guest_network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'if `port_auth`==`dot1x`, which network to put the device into if the device cannot do dot1x. default is null (i.e. not allowed)',
    }),
  ),
  mac_auth_only: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'only effect once `enable_mac_auth`==`true`' }),
  ),
  mac_limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'max number of mac addresses, default is 0 for unlimited, otherwise range is 1 or higher, with upper bound constrained by platform',
    }),
  mode: Schema.optionalKey(
    Schema.Literals(['access', 'trunk', 'inet', 'wan']).annotate({
      description: 'access (default) / trunk',
    }),
  ),
  mtu: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'media maximum transmission unit (MTU) is the largest data unit that can be forwarded without fragmentation. The default value is 1514.',
    }),
  ),
  networks: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'if `mode`==`trunk`, the list of network/vlans',
    }),
  ),
  persist_mac: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'if `mode`==`access` and `port_auth`!=`dot1x`, whether the port should retain dynamically learned MAC addresses',
  }),
  poe_disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether PoE capabilities are disabled for a port',
  }),
  port_auth: Schema.optionalKey(
    Schema.String.annotate({ description: 'if dot1x is desired, set to dot1x' }),
  ),
  port_network: Schema.optionalKey(
    Schema.String.annotate({ description: 'native network/vlan for untagged traffic' }),
  ),
  rejected_network: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'if `port_auth`==`dot1x`, when radius server reject / fails',
    }),
  ),
  speed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'speed, default is auto to automatically negotiate speed',
    }),
  ),
  storm_control: Schema.optionalKey(JunosStormControlSchema),
  stp_edge: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'when enabled, the port is not expected to receive BPDU frames',
    }),
  ),
  voip_network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'network/vlan for voip traffic, must also set port_network. to authenticate device, set port_auth',
    }),
  ),
}).annotate({ description: 'Junos port usages' })

export type JunosPortUsagesSchema = Schema.Schema.Type<typeof JunosPortUsagesSchema>

export const JunosPortUsagesDynamicSchema = Schema.Struct({
  mode: Schema.Literal('dynamic').pipe(Schema.withDecodingDefault(Effect.succeed('dynamic'))),
  reset_default_when: Schema.Literals(['none', 'link_down'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('link_down')))
    .annotate({
      description:
        'Control when the DPC port should be changed to the default port usage\nConfiguring to none will let the DPC port keep at the current port usage.',
    }),
  rules: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        equals: Schema.optionalKey(Schema.String),
        equals_any: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'use `equals_any` to match any item in a list',
          }),
        ),
        expression: Schema.optionalKey(
          Schema.String.annotate({
            description:
              '"[0:3]":"abcdef" -> "abc"\n"split(.)[1]": "a.b.c" -> "b"\n"split(-)[1][0:3]: "a1234-b5678-c90" -> "b56"',
          }),
        ),
        src: Schema.Literals([
          'lldp_chassis_id',
          'lldp_system_name',
          'lldp_serial_number',
          'lldp_hardware_revision',
          'lldp_manufacturer_name',
          'lldp_oui',
          'radius_username',
          'radius_usermac',
          'radius_dynamicfilter',
          'link_peermac',
        ]),
        usage: Schema.optionalKey(Schema.String.annotate({ description: '`port_usage` name' })),
      }),
    ),
  ),
}).annotate({
  description:
    'This is a special mode where the actually usage is determined by a set of rules the port will start with `access` mode and isolated depending on the rules, if resolved, the port will have the resolved usage applied.',
})

export type JunosPortUsagesDynamicSchema = Schema.Schema.Type<typeof JunosPortUsagesDynamicSchema>

export const JunosVrfConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'whether to enable VRF (when supported on the device)',
    }),
  ),
})

export type JunosVrfConfigSchema = Schema.Schema.Type<typeof JunosVrfConfigSchema>

export const JunosVrrpConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  groups: Schema.optionalKey(
    Schema.Struct({
      '{vrrp_group}': Schema.optionalKey(
        Schema.Struct({ priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    }),
  ),
}).annotate({ description: 'Junos VRRP config' })

export type JunosVrrpConfigSchema = Schema.Schema.Type<typeof JunosVrrpConfigSchema>

export const DeviceSwitchSchema = Schema.Struct({
  acl_policies: Schema.optionalKey(Schema.Array(JunosAclPoliciesSchema)),
  acl_tags: Schema.StructWithRest(
    Schema.Struct({
      any: Schema.Struct({
        type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('a'))),
      }).annotate({ description: 'implicit, cannot override' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['any'].includes(key) || Schema.is(Schema.toEncoded(JunosAclTagsSchema))(value),
        ),
      ),
    )
    .annotate({
      description: 'ACL Tags to identify traffic source or destination. Key name is the tag name',
    }),
  additional_config_cmds: Schema.optionalKey(Schema.Array(Schema.String)),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  deviceprofile_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  dhcp_config: Schema.optionalKey(JunosDhcpdSchema),
  dhcp_snooping: Schema.optionalKey(JunosDhcpSnoopingSchema),
  disable_auto_config: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'for a claimed switch, we control the configs by default. This option (disables the behavior)',
  }),
  dns_servers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Global dns settings. To keep compatibility, dns settings in `ip_config` and `oob_ip_config` will overwrite this setting',
    }),
  ),
  dns_suffix: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Global dns settings. To keep compatibility, dns settings in `ip_config` and `oob_ip_config` will overwrite this setting',
    }),
  ),
  evpn_config: Schema.optionalKey(JunosEvpnConfigSchema),
  extra_routes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        via: Schema.optionalKey(Schema.String.annotate({ description: 'next-hop IP Address' })),
      }),
    ).annotate({ description: 'The property key is the network name or a CIDR' }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  image1_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  image2_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  image3_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ip_config: Schema.optionalKey(JunosIpConfigSchema),
  managed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'for an adopted switch, we don’t overwrite their existing configs automatically',
  }),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String),
  networks: Schema.optionalKey(JunosNetworksSchema),
  notes: Schema.optionalKey(Schema.String),
  ntp_servers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'list of NTP servers specific to this device. By default, those in Site Settings will be used',
    }),
  ),
  oob_ip_config: Schema.optionalKey(JunosOobIpConfigSchema),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  ospf_config: Schema.optionalKey(JunosOspfConfigSchema),
  other_ip_configs: Schema.optionalKey(
    Schema.Record(Schema.String, JunosOtherIpConfigsSchema).annotate({
      description: 'The property key is the network name',
    }),
  ),
  port_config: Schema.optionalKey(
    Schema.Record(Schema.String, JunosPortConfigSchema).annotate({
      description: 'The property key is the port name or range (e.g. "ge-0/0/0-10")',
    }),
  ),
  port_mirroring: Schema.optionalKey(
    Schema.Struct({ port_mirror: Schema.optionalKey(JunosPortMirrorSchema) }),
  ),
  port_usages: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({ dynamic: Schema.optionalKey(JunosPortUsagesDynamicSchema) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['dynamic'].includes(key) ||
              Schema.is(Schema.toEncoded(JunosPortUsagesSchema))(value),
          ),
        ),
      )
      .annotate({ description: 'The property key is the port profile name' }),
  ),
  radius_config: Schema.optionalKey(JunosRadiusConfigSchema),
  role: Schema.Literals(['access', 'aggregation']).pipe(
    Schema.withDecodingDefault(Effect.succeed('access')),
  ),
  router_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'used for OSPF / BGP / EVPN' }),
  ),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  vars: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
    }),
  ),
  virtual_chassis: Schema.Struct({
    members: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          mac: Schema.optionalKey(
            Schema.String.annotate({
              description: 'fpc0, same as the mac of device_id',
              jsonSchemaExamples: ['aff827549235'],
            }),
          ),
          vc_role: Schema.optionalKey(
            Schema.Literals(['master', 'linecard', 'backup']).annotate({
              description:
                'Both vc_role master and backup will be matched to routing-engine role in Junos preprovisioned VC config',
            }),
          ),
        }),
      ).annotate({ description: 'list of Virtual Chassis mem' }),
    ),
    preprovisioned: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      { description: 'to configure whether the VC is preprovisioned or nonprovisioned' },
    ),
  }).annotate({ description: 'required for preprovisioned Virtual Chassis' }),
  vrf_config: Schema.optionalKey(JunosVrfConfigSchema),
  vrrp_config: Schema.optionalKey(JunosVrrpConfigSchema),
}).annotate({
  description:
    'Switch Configuration\nYou can configure `port_usages` and `networks` settings at the device level, but most of the time it\'s better use the Site Setting to achieve better consistency and be able to re-use the same settings across switches entries defined here will "replace" those defined in Site Setting/Network Template',
})

export type DeviceSwitchSchema = Schema.Schema.Type<typeof DeviceSwitchSchema>

export const DeviceSwitchVcSchema = Schema.Struct({
  member: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Only if `op`==`renumber`' }),
  ),
  members: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        mac: Schema.optionalKey(
          Schema.String.annotate({
            description: 'same as the mac of device_id. Required if `op`==`add`',
          }),
        ),
        member: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Required if `op`==`remove`. Optional if `op`==`add`',
          }),
        ),
        vc_ports: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ description: 'Optional. Only if `op`==`add`' }),
        ),
        vc_role: Schema.optionalKey(
          Schema.Literals(['master', 'backup', 'linecard']).annotate({
            description: 'Optional. Only if `op`==`add`',
          }),
        ),
      }),
    ),
  ),
  'new-member': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Only if `op`==`renumber`' }),
  ),
  op: Schema.optionalKey(Schema.Literals(['add', 'remove', 'renumber'])),
}).annotate({ description: 'Virtual Chassis' })

export type DeviceSwitchVcSchema = Schema.Schema.Type<typeof DeviceSwitchVcSchema>

export const DeviceUpgradeSchema = Schema.Struct({
  canary_phases: Schema.Array(Schema.Number.check(Schema.isInt()))
    .pipe(Schema.withDecodingDefault(Effect.succeed([1, 10, 50, 100])))
    .annotate({
      description:
        'phases for canary deployment. Each phase represents percentage of AP’s that need to be upgraded. default is [1, 10, 50, 100]',
    }),
  device_ids: Schema.optionalKey(Schema.Array(Schema.String)),
  enable_p2p: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether to allow local AP-to-AP FW upgrade' }),
  ),
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'true will force upgrade when requested version is same as running version',
  }),
  max_failure_percentage: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
    .annotate({
      description:
        'percentage of failures allowed across the entire upgrade(not applicable for `big_bang`)',
    }),
  max_failures: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'number of failures allowed within each phase(applicable for `canary` or `rrm`). Will be used if provided, else max_failure_percentage will be used',
    }),
  ),
  models: Schema.optionalKey(Schema.Array(Schema.String)),
  p2p_cluster_size: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
    .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
    .annotate({ jsonSchemaExamples: [0] }),
  p2p_parallelism: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'number of parallel p2p download batches to creat',
    }),
  ),
  reboot: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Reboot device immediately after upgrade is completed (Available on Junos OS devices)',
  }),
  reboot_at: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'reboot start time in epoch seconds, default is `start_time`',
      jsonSchemaExamples: [1624399840],
    }),
  ),
  rrm_first_batch_percentage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'percentage of AP’s that need to be present in the first rrm batch',
      jsonSchemaExamples: [2],
    }),
  ),
  rrm_max_batch_percentage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'max percentage of AP’s that need to be present in each rrm batch',
      jsonSchemaExamples: [10],
    }),
  ),
  rrm_mesh_upgrade: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'sequential or parallel (default parallel). Whether to upgrade mesh AP’s parallelly or sequentially at the end of the upgrade',
    }),
  ),
  rrm_node_order: Schema.Literals(['fringe_to_center', 'center_to_fringe'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('fringe_to_center')))
    .annotate({
      description: 'Used in rrm to determine whether to start upgrade from fringe or center AP’s',
    }),
  rrm_slow_ramp: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'true will make rrm batch sizes slowly ramp up' }),
  ),
  snapshot: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Perform recovery snapshot after device is rebooted (Available on Junos OS devices)',
  }),
  start_time: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'upgrade start time in epoch seconds, default is now',
      jsonSchemaExamples: [1624399840],
    }),
  ),
  strategy: Schema.Literals(['big_bang', 'canary', 'serial', 'rrm'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('big_bang')))
    .annotate({
      description: '`big_bang` (upgrade all at once), `serial` (one at a time), `canary` or `rrm`',
    }),
  version: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('stable')))
    .annotate({ jsonSchemaExamples: ['3.1.5'] }),
}).annotate({ description: '' })

export type DeviceUpgradeSchema = Schema.Schema.Type<typeof DeviceUpgradeSchema>

export const DeviceUpgradeResponseSchema = Schema.Struct({
  counts: Schema.optionalKey(
    Schema.Struct({
      download_requested: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'count of devices which cloud has requested to download firmware',
        }),
      ),
      downloaded: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'count of ap’s which have the firmware downloaded',
        }),
      ),
      failed: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'count of devices which have failed to upgrade',
        }),
      ),
      reboot_in_progress: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'count of devices which are rebooting',
        }),
      ),
      rebooted: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'count of devices which have rebooted successfully',
        }),
      ),
      scheduled: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'count of devices which cloud has scheduled an upgrade for',
        }),
      ),
      skipped: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'count of devices which skipped upgrade since requested version was same as running version. Use force to always upgrade',
        }),
      ),
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'count of devices part of this upgrade',
        }),
      ),
      upgraded: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'count of devices which have upgraded successfully',
        }),
      ),
    }).annotate({ readOnly: true }),
  ),
  current_phase: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'current canary or rrm phase in progress',
    }),
  ),
  enable_p2p: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether to allow local AP-to-AP FW upgrade' }),
  ),
  force: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'whether to force upgrade when requested version is same as running version',
    }),
  ),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'unique id for the upgrade', readOnly: true }),
  max_failure_percentage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'percentage of failures allowed' }),
  ),
  max_failures: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'number of failures allowed within a canary phase or serial rollout',
    }),
  ),
  reboot_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'reboot start time in epoch' }),
  ),
  start_time: Schema.optionalKey(
    Schema.Number.annotate({ description: 'firmware download start time in epoch' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['created', 'completed', 'canceled', 'downloading']).annotate({
      description: 'status upgrade is in',
    }),
  ),
  strategy: Schema.Literal('big_bang')
    .pipe(Schema.withDecodingDefault(Effect.succeed('big_bang')))
    .annotate({ description: 'upgrade strategy' }),
  target_version: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'version to upgrade to' }),
  ),
  upgrade_plan: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'a dictionary of rrm phase number to devices part of that phase',
    }),
  ),
}).annotate({ description: '' })

export type DeviceUpgradeResponseSchema = Schema.Schema.Type<typeof DeviceUpgradeResponseSchema>

export const DeviceprofileSchema = Schema.Struct({
  aeroscout: Schema.optionalKey(ApAeroscoutSchema),
  ble_config: Schema.optionalKey(ApBleSchema),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  disable_eth1: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to disable eth1 port',
  }),
  disable_eth2: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to disable eth2 port',
  }),
  disable_eth3: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to disable eth3 port',
  }),
  disable_module: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to disable module port',
  }),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  height: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Device Only. Height, in meters, optional',
    }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  iot_config: Schema.optionalKey(ApIotSchema),
  ip_config: Schema.optionalKey(ApIpSchema),
  led: Schema.optionalKey(ApLedSchema),
  map_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Device Only.. Map where the device belongs to',
    }),
  ),
  mesh: Schema.optionalKey(ApMeshSchema),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  notes: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Device Only. Any notes about this AP' }),
  ),
  ntp_servers: Schema.optionalKey(Schema.Array(Schema.String)),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  orientation: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(359)).annotate(
      { description: 'Device Only. Orientation, 0-359, in degrees, up is 0, right is 90.' },
    ),
  ),
  orientation_overwrite: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether the user overwrite the orientation' }),
  ),
  poe_passthrough: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
  }),
  port_config: Schema.optionalKey(
    Schema.Record(Schema.String, ApPortConfigSchema).annotate({
      description: 'The property key is the interface(s) name (e.g. "eth1,eth2")',
    }),
  ),
  pwr_config: Schema.Struct({
    base: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
      description: 'additional power to request during negotiating with PSE over PoE, in mW',
    }),
  }).annotate({ description: 'power related configs' }),
  radio_config: Schema.optionalKey(ApRadioSchema),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  switch_config: Schema.optionalKey(ApSwitchSchema),
  type: Schema.Literals(['ap', 'switch', 'gateway']).pipe(
    Schema.withDecodingDefault(Effect.succeed('ap')),
  ),
  usb_config: Schema.optionalKey(ApUsbSchema),
  vars: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
    }),
  ),
  x: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Device Only. x in pixel' }),
  ),
  y: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Device Only. y in pixel' }),
  ),
}).annotate({ description: 'Device Profile' })

export type DeviceprofileSchema = Schema.Schema.Type<typeof DeviceprofileSchema>

export const EventCallSchema = Schema.Struct({
  app: Schema.optionalKey(Schema.String),
  audio_quality: Schema.optionalKey(Schema.String),
  meeting_id: Schema.optionalKey(Schema.String),
  org_id: Schema.optionalKey(Schema.String),
  reason: Schema.optionalKey(Schema.String),
  screen_share_quality: Schema.optionalKey(Schema.String),
  site_id: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  type: Schema.optionalKey(Schema.String),
  video_quality: Schema.optionalKey(Schema.String),
  wcid: Schema.optionalKey(Schema.String),
})

export type EventCallSchema = Schema.Schema.Type<typeof EventCallSchema>

export const EventsClientSchema = Schema.Struct({
  ap: Schema.optionalKey(Schema.String),
  band: Schema.Literals(['24', '5']),
  bssid: Schema.optionalKey(Schema.String),
  channel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  proto: Schema.Literals(['a', 'b', 'g', 'n', 'ac', 'ax']).annotate({
    description: 'b / g / n / a / ac',
  }),
  ssid: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(Schema.String),
  timestamp: Schema.Number,
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'event type, e.g. MARVIS_EVENT_CLIENT_FBT_FAILURE' }),
  ),
  type_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'for assoc/disassoc events' }),
  ),
  wlan_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: 'client events' })

export type EventsClientSchema = Schema.Schema.Type<typeof EventsClientSchema>

export const EventsDeviceApSchema = Schema.Struct({
  last_reboot_time: Schema.optionalKey(Schema.Number),
  text: Schema.optionalKey(Schema.String),
  timestamp: Schema.Number,
  type: Schema.optionalKey(Schema.String),
  type_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'ap events' })

export type EventsDeviceApSchema = Schema.Schema.Type<typeof EventsDeviceApSchema>

export const EventsRogueSchema = Schema.Struct({
  ap: Schema.String,
  bssid: Schema.String,
  channel: Schema.Number.check(Schema.isInt()),
  rssi: Schema.Number.check(Schema.isInt()),
  ssid: Schema.String,
  timestamp: Schema.Number,
}).annotate({ description: 'rogue events' })

export type EventsRogueSchema = Schema.Schema.Type<typeof EventsRogueSchema>

export const EventsSkyatpSchema = Schema.Struct({
  device_mac: Schema.String.annotate({ readOnly: true }),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  ip: Schema.String.annotate({ readOnly: true }),
  mac: Schema.String.annotate({ readOnly: true }),
  org_id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  site_id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  threat_level: Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  timestamp: Schema.Number.annotate({ readOnly: true }),
  type: Schema.String.annotate({ readOnly: true }),
}).annotate({ description: 'SkyATP events' })

export type EventsSkyatpSchema = Schema.Schema.Type<typeof EventsSkyatpSchema>

export const JunosBgpConfigSchema = Schema.Struct({
  auth_key: Schema.optionalKey(Schema.String),
  bfd_minimum_interval: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(255000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description: 'default:\n* 1000 if `type`==`external``\n* 350  `type`==`internal`',
    }),
  communities: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String),
        local_preference: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        vpn_name: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  disable_bfd: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'BFD provides faster path failure detection and is enabled by default',
  }),
  export: Schema.optionalKey(Schema.String),
  export_policy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'default export policies if no per-neighbor policies defined',
    }),
  ),
  graceful_restart_time: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(4095),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: '`0` means disable' }),
  hold_time: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(65535),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(90))),
  import: Schema.optionalKey(Schema.String),
  import_policy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'default import policies if no per-neighbor policies defined',
    }),
  ),
  local_as: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  neighbor_as: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  neighbors: Schema.Record(
    Schema.String,
    Schema.Struct({
      export_policy: Schema.optionalKey(Schema.String),
      hold_time: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(65535),
      ).pipe(Schema.withDecodingDefault(Effect.succeed(90))),
      import_policy: Schema.optionalKey(Schema.String),
      multihop_ttl: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(255),
        ).annotate({ description: 'assuming BGP neighbor is directly connected' }),
      ),
      neighbor_as: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ).annotate({
    description: 'if per-neighbor as is desired. Property key is the neighbor address',
  }),
  networks: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'if `type`!=`external`or `via`==`wan`networks where we expect BGP neighbor to connect to/from',
    }),
  ),
  type: Schema.optionalKey(Schema.Literals(['internal', 'external'])),
  via: Schema.Literals(['lan', 'wan'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('lan')))
    .annotate({ description: 'network name' }),
  vpn_name: Schema.optionalKey(Schema.String),
  wan_name: Schema.optionalKey(Schema.String.annotate({ description: 'if `via`==`wan`' })),
})

export type JunosBgpConfigSchema = Schema.Schema.Type<typeof JunosBgpConfigSchema>

export const TemplateGatewayMatchingSchema = Schema.Struct({
  enable: Schema.optionalKey(Schema.Boolean),
  rules: Schema.optionalKey(
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          additional_config_cmds: Schema.optionalKey(Schema.Array(Schema.String)),
          name: Schema.optionalKey(Schema.String),
          port_config: Schema.optionalKey(Schema.Record(Schema.String, JunosPortConfigSchema)),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['additional_config_cmds', 'name', 'port_config'].includes(key) ||
              Schema.is(
                Schema.toEncoded(
                  Schema.String.annotate({
                    description:
                      'property key define the type of matchine. e.g: `match_name[0:3]`, `match_model[0-6]` or   `match_role`',
                  }),
                ),
              )(value),
          ),
        ),
      ),
    ).check(Schema.isMinLength(1), Schema.isUnique()),
  ),
}).annotate({ description: 'Gateway matching' })

export type TemplateGatewayMatchingSchema = Schema.Schema.Type<typeof TemplateGatewayMatchingSchema>

export const NetworkSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  disallow_mist_services: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'whether to disallow Mist Devices in the network' }),
  gateway: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ).annotate({ jsonSchemaExamples: ['192.168.70.1'] }),
  ),
  hosts: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        external_ips: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['172.16.10.32-172.16.10.35'] }),
        ),
        ips: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['192.168.70.32-192.168.70.35'] }),
        ),
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  internal_access: Schema.optionalKey(
    Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
  ),
  internet_access: Schema.Struct({
    create_simple_service_policy: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ),
    destination_nat: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Struct({
          internal_ip: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(Schema.String),
        }),
      ).annotate({
        description:
          'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
      }),
    ),
    enabled: Schema.optionalKey(Schema.Boolean),
    restricted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'by default, all access is allowed, to only allow certain traffic, make `restricted`=`true` and define service_policies',
    }),
    static_nat: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Struct({
          internal_ip: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ).annotate({
        description:
          'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
      }),
    ),
  }).annotate({ description: 'whether this network has direct internet access' }),
  isolation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'whether to allow clients in the network to talk to each other',
    }),
  ),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  subnet: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['192.168.70.0/24'] })),
  tenants: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Struct({ addresses: Schema.optionalKey(Schema.String) })),
  ),
  vlan_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  vpn_access: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        allow_ping: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'whether to allow ping from vpn into this routed network',
          }),
        ),
        destination_nat: Schema.optionalKey(
          Schema.Record(
            Schema.String,
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              port: Schema.optionalKey(Schema.String),
              to: Schema.optionalKey(Schema.String),
            }),
          ).annotate({
            description:
              'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
          }),
        ),
        nat_pool: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
          }),
        ),
        routed: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'whether this network is routable' }),
        ),
        source_nat: Schema.optionalKey(
          Schema.Struct({
            exteral_ip: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "when `nat_pool` is used with {{VARS}} in bigger deployments with lots of spokes for source_nat and static_nat to work, we need the summarized subnet to set up Hub's policy correctly",
              }),
            ),
          }).annotate({
            description:
              'if `routed`==`false` (usually at Spoke), but some hosts needs to be reachable from Hub',
          }),
        ),
        static_nat: Schema.optionalKey(
          Schema.Record(
            Schema.String,
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              to: Schema.optionalKey(Schema.String),
            }),
          ).annotate({
            description:
              'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
          }),
        ),
        summarized_nat_pool: Schema.optionalKey(Schema.String),
      }),
    ).annotate({ description: 'whether this network can be accessed from vpn' }),
  ),
}).annotate({
  description:
    'Networks are usually subnets that have cross-site significance. `networks`in Org Settings will got merged into `networks`in Site Setting. For gateways, they can be used to define Service Routes.',
})

export type NetworkSchema = Schema.Schema.Type<typeof NetworkSchema>

export const JunosRoutingPolicySchema = Schema.Struct({
  terms: Schema.Array(
    Schema.Struct({
      action: Schema.optionalKey(
        Schema.Struct({
          accept: Schema.optionalKey(Schema.Boolean),
          community: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['65003:10'] })).annotate({
              description: 'when used as export policy, optional',
            }),
          ),
          exclude_as_path: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['65002'] })).annotate({
              description: 'when used as export policy, optional. To exclude certain AS ',
            }),
          ),
          export_communitites: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'when used as export policy, optional',
            }),
          ),
          local_preference: Schema.optionalKey(
            Schema.String.annotate({
              description: 'optional, for an import policy, local_preference can be changed',
            }),
          ),
          prepend_as_path: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['65003'] })).annotate({
              description:
                'when used as export policy, optional. By default, the local AS will be prepended, to change it',
            }),
          ),
          summarize: Schema.optionalKey(
            Schema.String.annotate({
              description: 'for an export policy, summarization/aggregation can be added',
              jsonSchemaExamples: ['192.168.0.0/16'],
            }),
          ),
        }).annotate({ description: 'when used as import policy' }),
      ),
      matching: Schema.Struct({
        as_path: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['65001'] })).annotate({
            description: 'takes regular expression',
          }),
        ),
        community: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['65001:2'] })),
        ),
        network: Schema.optionalKey(Schema.Array(Schema.String)),
        prefix: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: ['192.168.0.0/16-30'] }),
          ).annotate({
            description:
              'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
          }),
        ),
        protocol: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['direct'] })).annotate({
            description: '`direct`, `bgp`, `osp`, ...',
          }),
        ),
        route_exists: Schema.Struct({
          route: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['192.168.0.0/24'] }),
          ),
          vrf_name: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('default')),
          ).annotate({
            description:
              'name of the vrf instance\nit can also be the name of the VPN or wan if they',
          }),
        }),
        vpn_name: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: "for a lan/wan bgp_config's export policy to vpn/overlay",
          }),
        ),
        vpn_path: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: "for a vpn bgp_config's import policy (usually on spoke)",
          }),
        ),
      }).annotate({
        description:
          'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
      }),
    }),
  )
    .check(Schema.isUnique())
    .annotate({
      description:
        'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
    }),
})

export type JunosRoutingPolicySchema = Schema.Schema.Type<typeof JunosRoutingPolicySchema>

export const JunosIdpConfigSchema = Schema.Struct({
  alert_only: Schema.optionalKey(Schema.String),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  profile: Schema.Literals(['strict', 'standard']).pipe(
    Schema.withDecodingDefault(Effect.succeed('strict')),
  ),
}).annotate({ description: '' })

export type JunosIdpConfigSchema = Schema.Schema.Type<typeof JunosIdpConfigSchema>

export const GatewaytemplateTunnelConfigsSchema = Schema.Struct({
  ike_lifetime: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Only if:\n* `provider`== `custom-ipsec`',
    }),
  ),
  ike_mode: Schema.Literals(['main', 'aggressive'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('main')))
    .annotate({ description: 'Only if:\n* `provider`== `custom-ipsec`' }),
  ike_proposals: Schema.Array(
    Schema.Struct({
      auth_algo: Schema.optionalKey(Schema.Literals(['sha1', 'sha2', 'md5'])),
      dh_group: Schema.Literals(['1', '2', '5', '14', '15', '16', '19', '20', '21', '24'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('14')))
        .annotate({
          description:
            '* 1 \n* 2 (1024-bit) \n* 5\n* 14 (default, 2048-bit)\n* 15 (3072-bit) \n* 16 (4096-bit)\n* 19 (256-bit ECP)\n* 20 (384-bit ECP)\n* 21 (521-bit ECP) \n* 24 (2048-bit ECP)',
        }),
      enc_algo: Schema.NullOr(
        Schema.Literals(['aes256', '3des', 'aes128', 'aes_gcm256', 'aes_gcm128']),
      ).pipe(Schema.withDecodingDefault(Effect.succeed('aes256'))),
    }),
  ).annotate({ description: 'if `provider`== `custom-ipsec`' }),
  ipsec_lifetime: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'if `provider`== `custom-ipsec`' }),
  ),
  ipsec_proposals: Schema.Array(
    Schema.Struct({
      auth_algo: Schema.optionalKey(Schema.Literals(['sha1', 'sha2', 'md5'])),
      dh_group: Schema.Literals(['1', '2', '5', '14', '15', '16', '19', '20', '21', '24'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('14')))
        .annotate({
          description:
            'Only if:\n* `provider`== `custom-ipsec`\nValues:\n* 1 \n* 2 (1024-bit) \n* 5\n* 14 (default, 2048-bit) \n* 15 (3072-bit) \n* 16 (4096-bit)\n* 19 (256-bit ECP)\n* 20 (384-bit ECP)\n* 21 (521-bit ECP) \n* 24 (2048-bit ECP)',
        }),
      enc_algo: Schema.NullOr(
        Schema.Literals(['aes256', '3des', 'aes128', 'aes_gcm128', 'aes_gcm256']),
      ).pipe(Schema.withDecodingDefault(Effect.succeed('aes256'))),
    }),
  ).annotate({ description: 'Only if:\n* `provider`== `custom-ipsec`' }),
  local_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only if:\n* `provider`== `zscaler-ipsec`\n* `provider`==`jse-ipsec`\n* `provider`== `custom-ipsec`',
    }),
  ),
  mode: Schema.Literals(['active-standby', 'active-active']).pipe(
    Schema.withDecodingDefault(Effect.succeed('active-standby')),
  ),
  primary: Schema.optionalKey(
    Schema.Struct({
      hosts: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ description: 'IP Address of the remote host' })),
      ),
      internal_ips: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Only if:\n* `provider`== `zscaler-gre` \n* `provider`== `custom-gre`',
        }),
      ),
      probe_ips: Schema.optionalKey(Schema.Array(Schema.String)),
      remote_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Only if:\n* `provider`== `custom-ipsec`',
        }),
      ),
      wan_names: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  probe: Schema.Struct({
    interval: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'how often to trigger the probe',
      }),
    ),
    threshold: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'number of consecutive misses before declaring the tunnel down',
      }),
    ),
    timeout: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'time within which to complete the connectivity check',
      }),
    ),
    type: Schema.Literals(['icmp', 'http']).pipe(
      Schema.withDecodingDefault(Effect.succeed('icmp')),
    ),
  }).annotate({ description: 'Only if:\n* `provider`== `custom-ipsec`' }),
  protocol: Schema.optionalKey(
    Schema.Literals(['ipsec', 'gre']).annotate({
      description: 'Only if:\n* `provider`== `custom-ipsec`',
    }),
  ),
  provider: Schema.optionalKey(
    Schema.Literals(['zscaler-ipsec', 'zscaler-gre', 'customer-gre', 'jse-ipsec', 'custom-ipsec']),
  ),
  psk: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only if:\n* `provider`== `zscaler-ipsec`\n* `provider`==`jse-ipsec`\n* `provider`== `custom-ipsec`',
    }),
  ),
  secondary: Schema.optionalKey(
    Schema.Struct({
      hosts: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ description: 'IP Address of the remote host' })),
      ),
      internal_ips: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Only if:\n* `provider`== `custom-ipsec`',
        }),
      ),
      probe_ips: Schema.optionalKey(Schema.Array(Schema.String)),
      remote_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Only if: \n* `provider`== `custom-ipsec`',
        }),
      ),
      wan_names: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  version: Schema.Literals(['1', '2'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('2')))
    .annotate({
      description: 'Only if:\n* `provider`== `custom-gre` \n* `provider`== `custom-ipsec`',
    }),
})

export type GatewaytemplateTunnelConfigsSchema = Schema.Schema.Type<
  typeof GatewaytemplateTunnelConfigsSchema
>

export const GatewaytemplateSchema = Schema.Struct({
  additional_config_cmds: Schema.optionalKey(Schema.Array(Schema.String)),
  bgp_config: Schema.optionalKey(Schema.Record(Schema.String, JunosBgpConfigSchema)),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  dhcpd_config: Schema.Record(
    Schema.String,
    Schema.Struct({
      dns_servers: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          ),
        ),
      ),
      dns_suffix: Schema.optionalKey(Schema.Array(Schema.String)),
      fixed_bindings: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Struct({
            ip: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
            name: Schema.optionalKey(Schema.String),
          }),
        ).annotate({ description: 'The property key is the device MAC address' }),
      ),
      gateway: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      ip_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      ip_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      servers: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          ),
        ),
      ),
      type: Schema.Literals(['local', 'relay']).pipe(
        Schema.withDecodingDefault(Effect.succeed('local')),
      ),
    }),
  ).annotate({ description: 'The property key is the network name' }),
  extra_routes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        via: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          ),
        ),
      }).annotate({ description: 'The property key is a CIDR or name from `networks`' }),
    ),
  ),
  gateway_matching: Schema.optionalKey(TemplateGatewayMatchingSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  ip_configs: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        ip: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          ),
        ),
        netmask: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/24'] })),
      }),
    ).annotate({ description: 'The property key is the network name' }),
  ),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.String,
  networks: Schema.optionalKey(
    Schema.Record(Schema.String, NetworkSchema).annotate({
      description: 'The property key is the network name',
    }),
  ),
  oob_ip_config: Schema.optionalKey(JunosOobIpConfigSchema),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  path_preferences: Schema.Record(
    Schema.String,
    Schema.Struct({
      paths: Schema.Struct({
        cost: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        gateway_ip: Schema.optionalKey(
          Schema.String.annotate({
            description: 'if `type`==`local`, if a different gateway is desired',
          }),
        ),
        internet_access: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description: 'when `type`==`vpn`, if this vpn path can be used for internet',
        }),
        name: Schema.optionalKey(Schema.String),
        networks: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ description: 'if `type`==`local`' }),
        ),
        target_ips: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'if `type`==`local`, if destination IP is to be replaced',
          }),
        ),
        type: Schema.optionalKey(Schema.Literals(['local', 'wan', 'vpn', 'tunnel'])),
      }),
      strategy: Schema.Literals(['ordered', 'weighted', 'ecmp']).pipe(
        Schema.withDecodingDefault(Effect.succeed('ordered')),
      ),
    }).annotate({ description: 'The property key is the path name' }),
  ).annotate({ description: 'experimental' }),
  port_config: Schema.optionalKey(
    Schema.Record(Schema.String, JunosPortConfigGatewaySchema).annotate({
      description: 'The property key is the port(s) name or range (e.g. "ge-0/0/0-10")',
    }),
  ),
  routing_policies: Schema.optionalKey(
    Schema.Record(Schema.String, JunosRoutingPolicySchema).annotate({
      description: 'The property key is the routing policy name',
    }),
  ),
  service_policies: Schema.Array(
    Schema.Struct({
      action: Schema.Literals(['allow', 'deny']).pipe(
        Schema.withDecodingDefault(Effect.succeed('allow')),
      ),
      ewf: Schema.Array(
        Schema.Struct({
          alert_only: Schema.optionalKey(Schema.Boolean),
          block_message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Access to this URL Category has been blocked'],
            }),
          ),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          profille: Schema.Literals(['strict', 'standard']).pipe(
            Schema.withDecodingDefault(Effect.succeed('strict')),
          ),
        }),
      ),
      idp: Schema.optionalKey(JunosIdpConfigSchema),
      local_routing: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'access within the same VRF' }),
      name: Schema.optionalKey(Schema.String),
      path_preferences: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'by default, we derive all paths available and use them\noptionally, you can customize by using `path_preference`',
        }),
      ),
      servicepolicy_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'used to link servicepolicy defined at org level and overwrite some attributes',
        }),
      ),
      services: Schema.optionalKey(Schema.Array(Schema.String)),
      tenants: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  tunnel_configs: Schema.optionalKey(
    Schema.Record(Schema.String, GatewaytemplateTunnelConfigsSchema).annotate({
      description: 'Property key is the tunnel name',
    }),
  ),
  type: Schema.Literals(['standalone', 'spoke', 'hub']).pipe(
    Schema.withDecodingDefault(Effect.succeed('standalone')),
  ),
}).annotate({ description: 'Gateway Template is applied to a site for gateway(s) in a site.' })

export type GatewaytemplateSchema = Schema.Schema.Type<typeof GatewaytemplateSchema>

export const GuestSchema = Schema.Struct({
  authorized: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether the guest is current authorized' }),
  ),
  authorized_expiring_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'when the authorization would expire',
      jsonSchemaExamples: [1480704955],
    }),
  ),
  authorized_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'when the guest was authorized',
      jsonSchemaExamples: [1480704355],
    }),
  ),
  company: Schema.optionalKey(
    Schema.String.annotate({
      description: 'optional, the info provided by user',
      jsonSchemaExamples: ['abc'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description: 'optional, the info provided by user',
      jsonSchemaExamples: ['john@abc.com'],
    }),
  ),
  field1: Schema.optionalKey(
    Schema.String.annotate({ description: 'optional, the info provided by user' }),
  ),
  field2: Schema.optionalKey(Schema.String),
  field3: Schema.optionalKey(Schema.String),
  field4: Schema.optionalKey(Schema.String),
  mac: Schema.optionalKey(Schema.String.annotate({ description: 'mac' })),
  minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'minutes, the maximum is 259200 (180 days)',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'optional, the info provided by user',
      jsonSchemaExamples: ['John Smith'],
    }),
  ),
  ssid: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Guest-SSID'], readOnly: true }),
  ),
  wlan_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['6748cfa6-4e12-11e6-9188-0242ac110007'],
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Guest' })

export type GuestSchema = Schema.Schema.Type<typeof GuestSchema>

export const ImageUploadSchema = Schema.StructWithRest(
  Schema.Struct({
    file: Schema.optionalKey(Schema.instanceOf(File).annotate({ description: 'binary file' })),
    json: Schema.optionalKey(
      Schema.String.annotate({ description: 'JSON string describing your upload' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['file {}'].every((key) => key in input)))

export type ImageUploadSchema = Schema.Schema.Type<typeof ImageUploadSchema>

export const InventorySchema = Schema.Struct({
  adopted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'only if `type`==`switch` or `type`==`gateway`\nwhether the switch/gateway is adopted',
    }),
  ),
  connected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether the device is connected' }),
  ),
  created_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'inventory created time, in epoch',
    }),
  ),
  deviceprofile_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'deviceprofile id if assigned, null if not assigned',
    }),
  ),
  hw_rev: Schema.optionalKey(
    Schema.String.annotate({ description: 'device hardware revision number' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'device id' })),
  jsi: Schema.optionalKey(Schema.Boolean),
  mac: Schema.optionalKey(Schema.String.annotate({ description: 'device MAC address' })),
  magic: Schema.optionalKey(Schema.String.annotate({ description: 'device claim code' })),
  model: Schema.optionalKey(Schema.String.annotate({ description: 'device model' })),
  modified_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'inventory last modified time, in epoch',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'device name if assigned' })),
  org_id: Schema.optionalKey(Schema.String.annotate({ description: 'org id' })),
  serial: Schema.optionalKey(Schema.String.annotate({ description: 'device serial' })),
  site_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'site id if assigned, null if not assigned',
    }),
  ),
  sku: Schema.optionalKey(Schema.String.annotate({ description: 'device stock keeping unit' })),
  type: Schema.optionalKey(
    Schema.Literals(['ap', 'switch', 'gateway']).annotate({ description: 'device type' }),
  ),
})

export type InventorySchema = Schema.Schema.Type<typeof InventorySchema>

export const JunosEvpnOptionsSchema = Schema.Struct({
  core_as_border: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'optional, for ERB or CLOS, you can either use esilag to upstream routers or to also be the virtual-gateway\nwhen `routed_at` != `core`, whether to do virtual-gateway at core as well',
  }),
  overlay: Schema.optionalKey(
    Schema.Struct({
      as: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'optional, these are defaults',
          jsonSchemaExamples: [65000],
        }),
      ),
    }),
  ),
  per_vlan_vga_v4_mac: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      "by default, JUNOS uses 00-00-5e-00-01-01 as the virtual-gateway-address's v4-mac\nif enabled, 00-00-5e-00-XX-YY will be used (where XX=vlan_id/256, YY=vlan_id%256)",
  }),
  routed_at: Schema.Literals(['edge', 'core', 'distribution'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('edge')))
    .annotate({ description: 'optional, where virtual-gateway should reside' }),
  underlay: Schema.optionalKey(
    Schema.Struct({
      as_base: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [65001] }),
      ),
      routed_id_prefix: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/24'] })),
      subnet: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['10.255.240.0/20'] }),
      ),
    }),
  ),
}).annotate({ description: 'EVPN Options' })

export type JunosEvpnOptionsSchema = Schema.Schema.Type<typeof JunosEvpnOptionsSchema>

export const JunosEvpnTopologySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String),
  pod_names: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Property key is the pod number',
    }),
  ),
  switches: Schema.Array(
    Schema.Struct({
      deviceprofile_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['6a1deab1-96df-4fa2-8455-d5253f943d06'] }),
      ),
      downlink_ips: Schema.optionalKey(Schema.Array(Schema.String).annotate({ readOnly: true })),
      downlinks: Schema.optionalKey(Schema.Array(Schema.String).annotate({ readOnly: true })),
      esilaglinks: Schema.optionalKey(Schema.Array(Schema.String)),
      evpn_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      mac: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      pod: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(255),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
        .annotate({
          description:
            'optionally, for distribution / access / esilag-access, they can be placed into different pods.\ne.g. \n* for CLOS, to group dist / access switches into pods\n* for ERB/CRB, to group dist / esilag-access into pods',
        }),
      role: Schema.optionalKey(
        Schema.Literals([
          'core',
          'distribution',
          'access',
          'collapsed-core',
          'none',
          'esilag-access',
        ]).annotate({ description: 'use `role`==`none` to remove a switch from the topology' }),
      ),
      site_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1916d52a-4a90-11e5-8b45-1258369c38a9'] }),
      ),
      uplinks: Schema.optionalKey(Schema.Array(Schema.String).annotate({ readOnly: true })),
    }),
  ).check(Schema.isUnique()),
})

export type JunosEvpnTopologySchema = Schema.Schema.Type<typeof JunosEvpnTopologySchema>

export const JunosOspfAreasSchema = Schema.Struct({
  networks: Schema.Record(
    Schema.String,
    Schema.Struct({
      auth_keys: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description: 'if `auth_type`==`md5`. The property key is the key number',
        }),
      ),
      auth_password: Schema.optionalKey(
        Schema.String.annotate({
          description: 'if `auth_type`==`password`, the password, max length is 8',
        }),
      ),
      auth_type: Schema.Literals(['none', 'md5', 'password'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
        .annotate({ description: 'auth type' }),
      dead_interval: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(65535),
        ),
      ),
      hello_interval: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(255),
        ),
      ),
      interface_type: Schema.Literals(['nbma', 'p2p', 'p2mp'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('nbma')))
        .annotate({ description: 'interface type (nbma = non-broadcast multi-access)' }),
      passive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'whether to send OSPF-Hello',
      }),
    }),
  ).annotate({
    description: 'networks to participate in an OSPF area. The property key is the network name',
  }),
  type: Schema.Literals(['default', 'stub', 'nssa'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('default')))
    .annotate({ description: 'OSPF type, default (default) / stub / nssa' }),
}).annotate({ description: 'Junos OSPF areas' })

export type JunosOspfAreasSchema = Schema.Schema.Type<typeof JunosOspfAreasSchema>

export const JunosSnmpConfigSchema = Schema.Struct({
  client_list: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        client_list_name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['clist-1'] }),
        ),
        clients: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['151.140.101.218/32'] })),
        ),
      }),
    ),
  ),
  contact: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cns@juniper.net'] })),
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Juniper QFX Series Switch - 1K_5LA'] }),
  ),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  engine_id: Schema.optionalKey(
    Schema.Literals(['local', 'engine-id-suffix', 'use-default-ip-address', 'use-mac-address']),
  ),
  location: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Las Vegas, NV'] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['TGH-1K-QFX10K'] })),
  trap_groups: Schema.Array(
    Schema.Struct({
      categories: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['authentication'] })),
      ),
      group_name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Categories list can refer to https://www.juniper.net/documentation/software/topics/task/configuration/snmp-trap-groups-configuring-junos-nm.html',
          jsonSchemaExamples: ['profiler'],
        }),
      ),
      targets: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['172.29.158.19'] })),
      ),
      version: Schema.Literals(['v1', 'v2', 'all']).pipe(
        Schema.withDecodingDefault(Effect.succeed('v2')),
      ),
    }),
  ),
  v2c_config: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        authorization: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['read-only'] }),
        ),
        client_list_name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'client_list_name here should refer to client_list above',
            jsonSchemaExamples: ['clist-1'],
          }),
        ),
        community_name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
        ),
        view: Schema.optionalKey(
          Schema.String.annotate({
            description: 'view name here should be defined in views above',
            jsonSchemaExamples: ['all'],
          }),
        ),
      }),
    ),
  ),
  v3_config: Schema.Struct({
    notify: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['trap', 'inform'])),
        }),
      ),
    ),
    notify_filter: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          contents: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                include: Schema.optionalKey(Schema.Boolean),
                oid: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['1.3.6.1.4.1'] }),
                ),
              }),
            ),
          ),
          profile_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    target_address: Schema.Array(
      Schema.Struct({
        address: Schema.optionalKey(Schema.String),
        address_mask: Schema.optionalKey(Schema.String),
        port: Schema.Number.check(Schema.isInt()).pipe(
          Schema.withDecodingDefault(Effect.succeed(161)),
        ),
        tag_list: Schema.optionalKey(
          Schema.String.annotate({
            description: '<refer to notify tag, can be multiple with blank',
          }),
        ),
        target_address_name: Schema.optionalKey(Schema.String),
        target_parameters: Schema.optionalKey(
          Schema.String.annotate({ description: 'refer to notify target parameters name' }),
        ),
      }),
    ),
    target_parameters: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          message_processing_model: Schema.optionalKey(Schema.Literals(['v1', 'v2c', 'v3'])),
          name: Schema.optionalKey(Schema.String),
          notify_filter: Schema.optionalKey(
            Schema.String.annotate({ description: 'refer to profile-name in notify-filter' }),
          ),
          security_level: Schema.optionalKey(
            Schema.Literals(['authentication', 'none', 'privacy']),
          ),
          security_model: Schema.optionalKey(Schema.Literals(['usm', 'v1', 'v2c'])),
          security_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'refer to security_name in usm',
              jsonSchemaExamples: ['m01620'],
            }),
          ),
        }),
      ),
    ),
    usm: Schema.optionalKey(
      Schema.Struct({
        'engine-id': Schema.optionalKey(
          Schema.String.annotate({
            description: 'required only if `engine_type`==`remote_engine`',
            jsonSchemaExamples: ['00:00:00:0b:00:00:70:10:6f:08:b6:3f'],
          }),
        ),
        engine_type: Schema.optionalKey(Schema.Literals(['remote_engine', 'local_engine'])),
        users: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              authentication_password: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 7, {
                    expected: 'a string of at least 7 characters',
                  }),
                ).annotate({
                  description:
                    'Not required if `authentication_type`==`authentication-none`\ninclude alphabetic, numeric, and special characters, but it cannot include control characters. ',
                }),
              ),
              authentication_type: Schema.optionalKey(
                Schema.Literals([
                  'authentication-md5',
                  'authentication-sha',
                  'authentication-sha224',
                  'authentication-sha256',
                  'authentication-sha384',
                  'authentication-sha512',
                  'authentication-none',
                ]).annotate({
                  description:
                    'sha224, sha256, sha384, sha512 are supported in 21.1 and newer release',
                }),
              ),
              encryption_password: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 8, {
                    expected: 'a string of at least 8 characters',
                  }),
                ).annotate({
                  description:
                    'Not required if `encryption_type`==`privacy-none`\ninclude alphabetic, numeric, and special characters, but it cannot include control characters',
                }),
              ),
              encryption_type: Schema.optionalKey(
                Schema.Literals(['privacy-aes128', 'privacy-des', 'privacy-3des', 'privacy-none']),
              ),
              name: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
      }),
    ),
    vacm: Schema.optionalKey(
      Schema.Struct({
        access: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              group_name: Schema.optionalKey(Schema.String),
              prefix_list: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    context_prefix: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'only required if `type`==`context_prefix`',
                        jsonSchemaExamples: ['iil'],
                      }),
                    ),
                    notify_view: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'refer to view name',
                        jsonSchemaExamples: ['all'],
                      }),
                    ),
                    read_view: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'refer to view name',
                        jsonSchemaExamples: ['all'],
                      }),
                    ),
                    security_level: Schema.optionalKey(
                      Schema.Literals(['privacy', 'authentication', 'none']),
                    ),
                    security_model: Schema.optionalKey(
                      Schema.Literals(['any', 'usm', 'v1', 'v2c']),
                    ),
                    type: Schema.optionalKey(Schema.Literal('default_context_prefix')),
                    write_view: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'refer to view name',
                        jsonSchemaExamples: ['all'],
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
        ),
        security_to_group: Schema.optionalKey(
          Schema.Struct({
            content: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  group: Schema.optionalKey(
                    Schema.String.annotate({ description: 'refer to group_name under access' }),
                  ),
                  security_name: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            security_model: Schema.optionalKey(Schema.Literals(['usm', 'v1', 'v2c'])),
          }),
        ),
      }),
    ),
  }),
  views: Schema.optionalKey(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'if the root oid configured is included' }),
      ),
      oid: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.3.6.1'] })),
      view_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['all'] })),
    }),
  ),
})

export type JunosSnmpConfigSchema = Schema.Schema.Type<typeof JunosSnmpConfigSchema>

export const JunosVrfInstanceSchema = Schema.Struct({
  extra_routes: Schema.Record(
    Schema.String,
    Schema.Struct({
      via: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
    }).annotate({ description: 'The property key is a CIDR' }),
  ),
  networks: Schema.Array(Schema.String),
}).annotate({ description: '' })

export type JunosVrfInstanceSchema = Schema.Schema.Type<typeof JunosVrfInstanceSchema>

export const JunosVrrpGroupSchema = Schema.Struct({
  auth_key: Schema.optionalKey(Schema.String.annotate({ description: 'if `auth_type`==`md5`' })),
  auth_password: Schema.optionalKey(
    Schema.String.annotate({ description: 'if `auth_type`==`simple`' }),
  ),
  auth_type: Schema.Literals(['md5', 'simple']).pipe(
    Schema.withDecodingDefault(Effect.succeed('md5')),
  ),
  networks: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Struct({ ip: Schema.optionalKey(Schema.String) })).annotate(
      { description: 'The property key is the network name' },
    ),
  ),
}).annotate({ description: 'Junos VRRP group' })

export type JunosVrrpGroupSchema = Schema.Schema.Type<typeof JunosVrrpGroupSchema>

export const LicenseSchema = Schema.Struct({
  amendments: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        created_time: Schema.optionalKey(Schema.Number),
        end_time: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
        ),
        id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        modified_time: Schema.optionalKey(Schema.Number),
        quantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
        ),
        start_time: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
        ),
        subscription_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        type: Schema.optionalKey(
          Schema.Literals([
            'SUB-MAN',
            'SUB-AST',
            'SUB-VNA',
            'SUB-DATA',
            'SUB-ENG',
            'SUB-PMA',
            'SUB-EX12',
            'SUB-EX24',
            'SUB-EX48',
            'SUB-SVNA',
            'SUB-ME',
            'SUB-WAN1',
            'SUB-WAN2',
            'SUB-WVNA1',
            'SUB-WVNA2',
            'SUB-SRX1',
            'SUB-SRX2',
          ]).annotate({ readOnly: true }),
        ),
      }).annotate({ readOnly: true }),
    )
      .check(Schema.isUnique())
      .annotate({ readOnly: true }),
  ),
  entitled: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Property key is license type (e.g. SUB-MAN)  and Property value is the number of licenses entitled.',
      readOnly: true,
    }),
  ),
  licenses: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        created_time: Schema.optionalKey(Schema.Number),
        end_time: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'end date of the license term',
            readOnly: true,
          }),
        ),
        id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        modified_time: Schema.optionalKey(Schema.Number),
        order_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        quantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'number of devices entitled for this license',
            readOnly: true,
          }),
        ),
        remaining_quantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of licences left in this subscription',
          }),
        ),
        start_time: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'start date of the license term',
            readOnly: true,
          }),
        ),
        subscription_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        type: Schema.optionalKey(
          Schema.Literals([
            'SUB-MAN',
            'SUB-AST',
            'SUB-VNA',
            'SUB-DATA',
            'SUB-ENG',
            'SUB-PMA',
            'SUB-EX12',
            'SUB-EX24',
            'SUB-EX48',
            'SUB-SVNA',
            'SUB-ME',
            'SUB-WAN1',
            'SUB-WAN2',
            'SUB-WVNA1',
            'SUB-WVNA2',
            'SUB-SRX1',
            'SUB-SRX2',
          ]).annotate({ readOnly: true }),
        ),
      }).annotate({ readOnly: true }),
    )
      .check(Schema.isUnique())
      .annotate({ description: 'list of registered licenses', readOnly: true }),
  ),
  summary: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Property key is license type (e.g. SUB-MAN) and Property value is the number of licenses consumed.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'License' })

export type LicenseSchema = Schema.Schema.Type<typeof LicenseSchema>

export const MapNodeSchema = Schema.Struct({
  edges: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  name: Schema.String,
  position: Schema.optionalKey(Schema.Struct({ x: Schema.Number, y: Schema.Number })),
}).annotate({ description: 'Nodes on maps' })

export type MapNodeSchema = Schema.Schema.Type<typeof MapNodeSchema>

export const MapSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  flags: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'name/val pair objects for location engine to use' }),
  ),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  height: Schema.optionalKey(
    Schema.Number.annotate({ description: 'when type=image, height of the image map' }),
  ),
  height_m: Schema.optionalKey(Schema.Number),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  latlng_br: Schema.optionalKey(
    Schema.Struct({
      lat: Schema.optionalKey(Schema.String),
      lng: Schema.optionalKey(Schema.String),
    }).annotate({
      description: 'when type=google, latitude / longitude of the bottom-right corner',
    }),
  ),
  latlng_tl: Schema.optionalKey(
    Schema.Struct({
      lat: Schema.optionalKey(Schema.String),
      lng: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'when type=google, latitude / longitude of the top-left corner' }),
  ),
  locked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether this map is considered locked down',
  }),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the map' })),
  occupancy_limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  orientation: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description: 'orientation of the map, 0 means up is north, 90 means up is west',
  }),
  origin_x: Schema.optionalKey(
    Schema.Number.annotate({ description: 'the user-annotated x origin, pixels' }),
  ),
  origin_y: Schema.optionalKey(
    Schema.Number.annotate({ description: 'the user-annotated y origin, pixels' }),
  ),
  ppm: Schema.optionalKey(
    Schema.Number.annotate({ description: 'when type=image, pixels per meter' }),
  ),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  sitesurvey_path: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        coordinate: Schema.optionalKey(Schema.String),
        id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        name: Schema.optionalKey(Schema.String),
        nodes: Schema.optionalKey(Schema.Array(MapNodeSchema).check(Schema.isMinLength(0))),
      }),
    )
      .check(Schema.isMinLength(0))
      .annotate({ description: 'sitesurvey_path' }),
  ),
  thumbnail_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'when type=image, the url for the thumbnail image / preview',
      readOnly: true,
    }),
  ),
  type: Schema.Literals(['image', 'google']).pipe(
    Schema.withDecodingDefault(Effect.succeed('image')),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'when type=image, the url', readOnly: true }),
  ),
  use_auto_orientation: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'whether this map uses autooreintation values or ignores them' }),
  use_auto_placement: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'whether this map uses autoplacement values or ignores them' }),
  view: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['roadmap', 'satellite', 'hybrid', 'terrain'])).annotate({
      description: 'when type=google',
    }),
  ),
  wall_path: Schema.optionalKey(
    Schema.Struct({
      coordinate: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      nodes: Schema.optionalKey(Schema.Array(MapNodeSchema).check(Schema.isMinLength(0))),
    }).annotate({
      description: 'a JSON blob for wall definition (same format as wayfinding_path)',
    }),
  ),
  wayfinding: Schema.optionalKey(
    Schema.Struct({
      micello: Schema.optionalKey(
        Schema.Struct({
          account_key: Schema.optionalKey(Schema.String),
          default_level_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          map_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
      snap_to_path: Schema.optionalKey(Schema.Boolean),
    }).annotate({ description: 'properties related to wayfinding' }),
  ),
  wayfinding_path: Schema.optionalKey(
    Schema.Struct({
      coordinate: Schema.optionalKey(Schema.String),
      nodes: Schema.optionalKey(Schema.Array(MapNodeSchema).check(Schema.isMinLength(0))),
    }).annotate({ description: 'a JSON blob for wayfinding (using Dijkstra’s algorithm)' }),
  ),
  width: Schema.optionalKey(
    Schema.Number.annotate({ description: 'when type=image, width of the image map' }),
  ),
  width_m: Schema.optionalKey(Schema.Number),
}).annotate({ description: 'Map' })

export type MapSchema = Schema.Schema.Type<typeof MapSchema>

export const MxedgeDasSchema = Schema.Struct({
  coa_servers: Schema.Array(
    Schema.Struct({
      disable_event_timestamp_check: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'whether to disable Event-Timestamp Check' }),
      enabled: Schema.optionalKey(Schema.Boolean),
      host: Schema.optionalKey(
        Schema.String.annotate({
          description: 'this server configured to send CoA|DM to mist edges',
        }),
      ),
      port: Schema.Number.check(Schema.isInt())
        .pipe(Schema.withDecodingDefault(Effect.succeed(3799)))
        .annotate({ description: 'mist edges will allow this host on this port' }),
      secret: Schema.optionalKey(Schema.String),
    }),
  ).annotate({
    description:
      'dynamic authorization clients configured to send CoA|DM to mist edges on port 3799',
  }),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({
  description:
    'configure cloud-assisted dynamic authorization service on this cluster of mist edges',
})

export type MxedgeDasSchema = Schema.Schema.Type<typeof MxedgeDasSchema>

export const MxclusterNacSchema = Schema.Struct({
  acct_server_port: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(1813)),
  ),
  auth_server_port: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(1812)),
  ),
  client_ips: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        secret: Schema.optionalKey(
          Schema.String.annotate({ description: 'if different from above' }),
        ),
        site_id: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'present only for 3rd party clients',
            jsonSchemaExamples: ['00000000-0000-0000-1234-000000000000'],
          }),
        ),
        vendor: Schema.optionalKey(
          Schema.String.annotate({
            description: "if not specified, we'll try to determine it dynamically",
          }),
        ),
      }).annotate({ description: 'Property key is the RADIUS Client IP/Subnet.' }),
    ),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  secret: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['testing123'] })),
}).annotate({ description: '' })

export type MxclusterNacSchema = Schema.Schema.Type<typeof MxclusterNacSchema>

export const MxclusterRadsecSchema = Schema.Struct({
  acct_servers: Schema.Array(
    Schema.Struct({
      host: Schema.optionalKey(
        Schema.String.annotate({ description: 'ip / hostname of RADIUS server' }),
      ),
      port: Schema.Number.check(Schema.isInt())
        .pipe(Schema.withDecodingDefault(Effect.succeed(1813)))
        .annotate({ description: 'Acct port of RADIUS server' }),
      secret: Schema.optionalKey(
        Schema.String.annotate({ description: 'secret of RADIUS server' }),
      ),
      ssids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'list of ssids that will use this server if match_ssid is true and match is found',
        }),
      ),
    }),
  )
    .check(Schema.isUnique())
    .annotate({
      description:
        'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
    }),
  auth_servers: Schema.Array(
    Schema.Struct({
      host: Schema.optionalKey(
        Schema.String.annotate({ description: 'ip / hostname of RADIUS server' }),
      ),
      keywrap_enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'if used for Mist APs, enable keywrap algorithm. Default is false',
        }),
      ),
      keywrap_format: Schema.optionalKey(
        Schema.Literals(['hex', 'ascii']).annotate({ description: 'if used for Mist APs' }),
      ),
      keywrap_kek: Schema.optionalKey(
        Schema.String.annotate({ description: 'if used for Mist APs, encryption key' }),
      ),
      keywrap_mack: Schema.optionalKey(
        Schema.String.annotate({
          description: 'if used for Mist APs, Message Authentication Code Key',
        }),
      ),
      port: Schema.Number.check(Schema.isInt())
        .pipe(Schema.withDecodingDefault(Effect.succeed(1812)))
        .annotate({ description: 'Auth port of RADIUS server' }),
      secret: Schema.optionalKey(
        Schema.String.annotate({ description: 'secret of RADIUS server' }),
      ),
      ssids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'list of ssids that will use this server if match_ssid is true and match is found',
        }),
      ),
    }),
  )
    .check(Schema.isUnique())
    .annotate({
      description:
        'list of RADIUS authentication servers, order matters where the first one is treated as primary',
    }),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'whether to enable service on Mist Edge i.e. RADIUS proxy over TLS',
    }),
  ),
  match_ssid: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'whether to match ssid in request message to select from a subset of RADIUS servers',
    }),
  ),
  proxy_hosts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'hostnames or IPs for Mist AP to use as the TLS Server (i.e. they are reachable from AP) in addition to `tunterm_hosts`',
    }),
  ),
  server_selection: Schema.Literals(['ordered', 'unordered'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('ordered')))
    .annotate({
      description:
        'ordered (default) / unordered. When ordered, Mist Edge will prefer and go back to the first radius server if possible',
    }),
  source: Schema.Literals(['tunnel', 'oob', 'any'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
    .annotate({ description: 'Specify source address to use when connecting to RADIUS servers' }),
}).annotate({ description: 'MxEdge Radsec Configuration' })

export type MxclusterRadsecSchema = Schema.Schema.Type<typeof MxclusterRadsecSchema>

export const SiteTuntermMonitoringSchema = Schema.Struct({
  host: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'can be ip, ipv6, hostname', jsonSchemaExamples: ['10.2.8.15'] }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'when `protocol`==`tcp`',
      jsonSchemaExamples: [80],
    }),
  ),
  protocol: Schema.optionalKey(
    Schema.Literals(['arp', 'ping', 'tcp']).annotate({ jsonSchemaExamples: ['tcp'] }),
  ),
  timeout: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(300)))
    .annotate({ jsonSchemaExamples: [300] }),
})

export type SiteTuntermMonitoringSchema = Schema.Schema.Type<typeof SiteTuntermMonitoringSchema>

export const MxclusterSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  mist_das: Schema.optionalKey(MxedgeDasSchema),
  mist_nac: Schema.optionalKey(MxclusterNacSchema),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  proxy: Schema.optionalKey(
    Schema.Struct({
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['http://proxy.corp.com:8080/'] }),
      ),
    }).annotate({ description: 'Proxy Configuration to talk to Mist' }),
  ),
  radsec: Schema.optionalKey(MxclusterRadsecSchema),
  radsec_tls: Schema.optionalKey(Schema.Struct({ keypair: Schema.optionalKey(Schema.String) })),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  tunterm_ap_subnets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'list of subnets where we allow AP to establish Mist Tunnels from',
    }),
  ),
  tunterm_dhcpd_config: Schema.StructWithRest(
    Schema.Struct({
      enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
      servers: Schema.optionalKey(Schema.Array(Schema.String)),
      type: Schema.Literal('relay').pipe(Schema.withDecodingDefault(Effect.succeed('relay'))),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['enabled', 'servers', 'type'].includes(key) ||
            Schema.is(
              Schema.toEncoded(
                Schema.Struct({
                  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
                  servers: Schema.optionalKey(Schema.Array(Schema.String)),
                  type: Schema.Literal('relay').pipe(
                    Schema.withDecodingDefault(Effect.succeed('relay')),
                  ),
                }),
              ),
            )(value),
        ),
      ),
    )
    .annotate({
      description:
        'DHCP server/relay configuration of Mist Tunneled VLANs. The property key is the VLAN ID',
    }),
  tunterm_extra_routes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({ via: Schema.optionalKey(Schema.String) }),
    ).annotate({ description: 'extra routes for Mist Tunneled VLANs. The property key is a CIDR' }),
  ),
  tunterm_hosts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
    }),
  ),
  tunterm_hosts_order: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'list of index of tunterm_hosts',
    }),
  ),
  tunterm_hosts_selection: Schema.Literals(['shuffle', 'shuffle-by-site', 'ordered'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('shuffle')))
    .annotate({
      description:
        'Ordering of tunterm_hosts for mxedge within the same mxcluster. \n* When `shuffle`, the ordering of tunterm_hosts is randomized by the device’s MAC. \n* When `shuffle-by-site`, we shuffle by site_id+tunnel_id (so when client connects to a specific Tunnel, it will go to the same (order of) mxedge, and we load-balancing between tunnels). \n* When `ordered`, the order is decided by tunterm_hosts_order',
    }),
  tunterm_monitoring: Schema.optionalKey(Schema.Array(SiteTuntermMonitoringSchema)),
  tunterm_monitoring_disabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'mxCluster' })

export type MxclusterSchema = Schema.Schema.Type<typeof MxclusterSchema>

export const MxedgeSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['95ddd29a-6a3c-929e-a431-51a5b09f36a6'],
      readOnly: true,
    }),
  ),
  magic: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['L-NpT5gi-ADR8WTFd4EiQPY3cP5WdSoD'],
      readOnly: true,
    }),
  ),
  model: Schema.String.annotate({ jsonSchemaExamples: ['ME-100'] }),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  mxagent_registered: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  mxcluster_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'MxCluster this MxEdge belongs to',
      jsonSchemaExamples: ['572586b7-f97b-a22b-526c-8b97a3f609c4'],
    }),
  ),
  mxedge_mgmt: Schema.optionalKey(
    Schema.Struct({
      mist_password: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MIST_PASSWORD'] }),
      ),
      root_password: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['ROOT_PASSWORD'] }),
      ),
    }),
  ),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Guest'] }),
  ntp_servers: Schema.optionalKey(Schema.Array(Schema.String)),
  oob_ip_config: Schema.Struct({
    dns: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['"8.8.8.8"'] }))
      .pipe(Schema.withDecodingDefault(Effect.succeed(['8.8.8.8', '8.8.4.4'])))
      .annotate({ description: 'if `type`=`static`' }),
    gateway: Schema.optionalKey(
      Schema.String.annotate({
        description: 'if `type`=`static`',
        jsonSchemaExamples: ['10.2.1.254'],
      }),
    ),
    ip: Schema.optionalKey(
      Schema.String.annotate({
        description: 'if `type`=`static`',
        jsonSchemaExamples: ['10.2.1.2'],
      }),
    ),
    netmask: Schema.optionalKey(
      Schema.String.annotate({
        description: 'if `type`=`static`',
        jsonSchemaExamples: ['255.255.255.0'],
      }),
    ),
    type: Schema.Literals(['static', 'dhcp'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('dhcp')))
      .annotate({ jsonSchemaExamples: ['static'] }),
  }).annotate({
    description: 'ip configuration of the Mist Edge out-of-band management interface',
  }),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  proxy: Schema.optionalKey(
    Schema.Struct({
      url: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Proxy Configuration to talk to Mist',
          jsonSchemaExamples: ['http://proxy.internal:8080/'],
        }),
      ),
    }),
  ),
  services: Schema.Array(
    Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('tunterm'))),
  ).annotate({ description: 'list of services to run, tunterm only for now' }),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  tunterm_dhcpd_config: Schema.StructWithRest(
    Schema.Struct({
      enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
      servers: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'list of DHCP servers; required if `type`==`relay`',
        }),
      ),
      type: Schema.Literal('relay').pipe(Schema.withDecodingDefault(Effect.succeed('relay'))),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['enabled', 'servers', 'type'].includes(key) ||
            Schema.is(
              Schema.toEncoded(
                Schema.Struct({
                  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
                  servers: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'list of DHCP servers; required if `type`==`relay`',
                    }),
                  ),
                  type: Schema.Literal('relay').pipe(
                    Schema.withDecodingDefault(Effect.succeed('relay')),
                  ),
                }),
              ),
            )(value),
        ),
      ),
    )
    .annotate({ description: 'global and per-VLAN. The property key is the VLAN ID' }),
  tunterm_extra_routes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({ via: Schema.optionalKey(Schema.String) }),
    ).annotate({ description: 'The property key is a CIDR' }),
  ),
  tunterm_igmp_snooping_config: Schema.Struct({
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    querier: Schema.optionalKey(
      Schema.Struct({
        max_response_time: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'querier’s query response interval, in tenths-of-seconds',
            jsonSchemaExamples: [10],
          }),
        ),
        mtu: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'the MTU we use (needed when forming large IGMPv3 Reports)',
            jsonSchemaExamples: [1500],
          }),
        ),
        query_interval: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'querier’s query interval, in seconds',
            jsonSchemaExamples: [125],
          }),
        ),
        robustness: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(7),
          ).annotate({ description: 'querier’s robustness ' }),
        ),
        version: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'querier’s maximum protocol version',
            jsonSchemaExamples: [3],
          }),
        ),
      }),
    ),
    vlan_ids: Schema.optionalKey(
      Schema.Array(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
      ).annotate({ description: 'the list of vlans on which tunterm performs IGMP snooping' }),
    ),
  }),
  tunterm_ip_config: Schema.optionalKey(
    Schema.Struct({
      gateway: Schema.String.annotate({ jsonSchemaExamples: ['10.2.1.254'] }),
      ip: Schema.String.annotate({
        description: 'untagged VLAN',
        jsonSchemaExamples: ['10.2.1.1'],
      }),
      netmask: Schema.String.annotate({ jsonSchemaExamples: ['255.255.255.0'] }),
    }).annotate({ description: 'ip configuration of the Mist Tunnel interface' }),
  ),
  tunterm_monitoring: Schema.optionalKey(Schema.Array(SiteTuntermMonitoringSchema)),
  tunterm_other_ip_configs: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({ ip: Schema.String, netmask: Schema.String }),
    ).annotate({ description: 'ip configs by VLAN ID. The property key is the VLAN ID' }),
  ),
  tunterm_port_config: Schema.Struct({
    downstream_ports: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'list of ports to be used for downstream (to AP) purpose',
      }),
    ),
    separate_upstream_downstream: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'weather to separate upstream / downstream ports. default is false where all ports will be used.',
    }),
    upstream_port_vlan_id: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({ description: 'native VLAN id for upstream ports', jsonSchemaExamples: [30] }),
    upstream_ports: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'list of ports to be used for upstrea purpose (to LAN)',
      }),
    ),
  }).annotate({ description: 'ethernet port configurations' }),
  tunterm_registered: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  tunterm_switch_config: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['enabled'].includes(key) ||
              Schema.is(
                Schema.toEncoded(
                  Schema.Struct({
                    port_vlan_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    vlan_ids: Schema.optionalKey(
                      Schema.Array(
                        Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]),
                      ),
                    ),
                  }),
                ),
              )(value),
          ),
        ),
      )
      .annotate({ description: 'if custom vlan settings are desired' }),
  ),
  versions: Schema.optionalKey(
    Schema.Struct({
      mxagent: Schema.optionalKey(Schema.String),
      tuntnerm: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ description: 'MxEdge' })

export type MxedgeSchema = Schema.Schema.Type<typeof MxedgeSchema>

export const MxedgeMgmtSchema = Schema.Struct({
  mist_password: Schema.optionalKey(Schema.String),
  root_password: Schema.optionalKey(Schema.String),
})

export type MxedgeMgmtSchema = Schema.Schema.Type<typeof MxedgeMgmtSchema>

export const MxedgeUpgradeResponseSchema = Schema.Struct({
  channel: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  counts: Schema.Struct({
    failed: Schema.Number.check(Schema.isInt()),
    queued: Schema.Number.check(Schema.isInt()),
    success: Schema.Number.check(Schema.isInt()),
    upgrading: Schema.Number.check(Schema.isInt()),
  }),
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  status: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  strategy: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  versions: Schema.Struct({}),
}).annotate({ description: '' })

export type MxedgeUpgradeResponseSchema = Schema.Schema.Type<typeof MxedgeUpgradeResponseSchema>

export const MxtunnelSchema = Schema.Struct({
  anchor_mxtunnel_ids: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['1e970fec-0a7a-4d73-a472-3ef3b6a456aa'],
      }),
    ).annotate({ description: 'list of anchor mxtunnels used for forming edge to edge tunnels' }),
  ),
  auto_preemption: Schema.optionalKey(
    Schema.Struct({
      day_of_week: Schema.optionalKey(
        Schema.Literals(['any', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']),
      ),
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'whether auto preemption should happen' }),
      ),
      time_of_day: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'any / HH:MM (24-hour format). Preemption will happen within 15 mins of this time',
        }),
      ),
    }),
  ),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  hello_interval: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(300),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(60)))
    .annotate({
      description:
        'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by `hello_retries`.',
    }),
  hello_retries: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(2),
      Schema.isLessThanOrEqualTo(30),
    ),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(7))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  ipsec: Schema.optionalKey(
    Schema.Struct({
      dns_servers: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
      dns_suffix: Schema.optionalKey(Schema.Array(Schema.String)),
      enabled: Schema.optionalKey(Schema.Boolean),
      extra_routes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            dest: Schema.optionalKey(Schema.String),
            next_hop: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
                ),
              ),
            ),
          }),
        ),
      ),
      split_tunnel: Schema.optionalKey(Schema.Boolean),
      use_mxedge: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  mtu: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1500),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU' }),
  mxcluster_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description: 'list of mxclusters to deploy this tunnel to',
    }),
  ),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  protocol: Schema.Literals(['udp', 'ip']).pipe(Schema.withDecodingDefault(Effect.succeed('udp'))),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  vlan_ids: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'list of vlan_ids that will be used',
    }),
  ),
}).annotate({ description: 'MxTunnel' })

export type MxtunnelSchema = Schema.Schema.Type<typeof MxtunnelSchema>

export const NacRuleMatchingSchema = Schema.Struct({
  auth_type: Schema.Literals(['cert', 'idp', 'mab', 'psk']).pipe(
    Schema.withDecodingDefault(Effect.succeed('cert')),
  ),
  nactags: Schema.optionalKey(Schema.Array(Schema.String)),
  port_types: Schema.optionalKey(Schema.Array(Schema.Literals(['wireless', 'wired']))),
  site_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description: 'list of site ids to match',
    }),
  ),
  sitegroup_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description: 'list of sitegroup ids to match',
    }),
  ),
})

export type NacRuleMatchingSchema = Schema.Schema.Type<typeof NacRuleMatchingSchema>

export const NacRuleSchema = Schema.Struct({
  action: Schema.Literals(['allow', 'block']),
  apply_tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'all optional, this goes into Access-Accept',
    }),
  ),
  created_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'enabled or not',
  }),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  matching: Schema.optionalKey(NacRuleMatchingSchema),
  modified_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  name: Schema.String,
  not_matching: Schema.optionalKey(NacRuleMatchingSchema),
  order: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'the order of the rule, lower value implies higher priority',
    }),
  ),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
})

export type NacRuleSchema = Schema.Schema.Type<typeof NacRuleSchema>

export const NacTagSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  gbp_tag: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'if `type`==`gbp_tag`' }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  match: Schema.optionalKey(
    Schema.Literals([
      'vendor',
      'idp_role',
      'cert_cn',
      'cert_sub',
      'cert_serial',
      'cert_issuer',
      'cert_san',
      'realm',
      'user_name',
      'ssid',
      'client_mac',
    ]).annotate({ description: 'if `type`==`match`' }),
  ),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  radius_group: Schema.optionalKey(
    Schema.String.annotate({ description: 'if `type`==`radius_group`' }),
  ),
  type: Schema.Literals(['match', 'radius_group', 'vlan', 'gbp_tag']),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'if `type`==`match`' }),
  ),
  vlan: Schema.optionalKey(Schema.String.annotate({ description: 'if `type`==`vlan`' })),
})

export type NacTagSchema = Schema.Schema.Type<typeof NacTagSchema>

export const RemoteSyslogSchema = Schema.Struct({
  archive: Schema.optionalKey(
    Schema.Struct({
      files: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [111] }),
      ),
      size: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5m'] })),
    }),
  ),
  console: Schema.optionalKey(
    Schema.Struct({
      contents: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            facility: Schema.optionalKey(
              Schema.Literals([
                'any',
                'authorization',
                'conflict-log',
                'change-log',
                'daemon',
                'dfc',
                'kernel',
                'interactive-commands',
                'ftp',
                'firewall',
                'external',
                'pfe',
                'ntp',
                'security',
                'user',
              ]),
            ),
            severity: Schema.optionalKey(
              Schema.Literals([
                'any',
                'alert',
                'emergency',
                'critical',
                'warning',
                'info',
                'notice',
                'error',
              ]),
            ),
          }),
        ),
      ),
    }),
  ),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  files: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        archive: Schema.optionalKey(
          Schema.Struct({
            files: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
            ),
            size: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5m'] })),
          }),
        ),
        contents: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              facility: Schema.optionalKey(
                Schema.Literals([
                  'any',
                  'authorization',
                  'conflict-log',
                  'change-log',
                  'daemon',
                  'dfc',
                  'kernel',
                  'interactive-commands',
                  'ftp',
                  'firewall',
                  'external',
                  'pfe',
                  'ntp',
                  'security',
                  'user',
                ]),
              ),
              severity: Schema.optionalKey(
                Schema.Literals([
                  'any',
                  'alert',
                  'emergency',
                  'critical',
                  'warning',
                  'info',
                  'notice',
                  'error',
                ]),
              ),
            }),
          ),
        ),
        explicit_priority: Schema.optionalKey(Schema.Boolean),
        file: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['file-name'] })),
        match: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['!alarm|ntp|errors.crc_error[chan]'] }),
        ),
        structured_data: Schema.optionalKey(Schema.Boolean),
      }),
    ),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'if source_address is configured, will use the vlan firstly otherwise use source_ip',
    }),
  ),
  send_to_all_servers: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  servers: Schema.Array(
    Schema.Struct({
      contents: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            facility: Schema.optionalKey(
              Schema.Literals([
                'any',
                'authorization',
                'conflict-log',
                'change-log',
                'daemon',
                'dfc',
                'kernel',
                'interactive-commands',
                'ftp',
                'firewall',
                'external',
                'pfe',
                'ntp',
                'security',
                'user',
              ]),
            ),
            severity: Schema.optionalKey(
              Schema.Literals([
                'any',
                'alert',
                'emergency',
                'critical',
                'warning',
                'info',
                'notice',
                'error',
              ]),
            ),
          }),
        ),
      ),
      explicit_priority: Schema.optionalKey(Schema.Boolean),
      facility: Schema.optionalKey(
        Schema.Literals([
          'any',
          'authorization',
          'conflict-log',
          'change-log',
          'daemon',
          'dfc',
          'kernel',
          'interactive-commands',
          'ftp',
          'firewall',
          'external',
          'pfe',
          'ntp',
          'security',
          'user',
        ]),
      ),
      host: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['syslogd.internal'] }),
      ),
      match: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['!alarm|ntp|errors.crc_error[chan]'] }),
      ),
      port: Schema.Number.check(Schema.isInt()).pipe(
        Schema.withDecodingDefault(Effect.succeed(514)),
      ),
      protocol: Schema.Literals(['udp', 'tcp']).pipe(
        Schema.withDecodingDefault(Effect.succeed('udp')),
      ),
      routing_instance: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['routing-instance-name'] }),
      ),
      severity: Schema.optionalKey(
        Schema.Literals([
          'any',
          'alert',
          'emergency',
          'critical',
          'warning',
          'info',
          'notice',
          'error',
        ]),
      ),
      source_address: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'if source_address is configured, will use the vlan firstly otherwise use source_ip',
        }),
      ),
      structured_data: Schema.optionalKey(Schema.Boolean),
      tag: Schema.optionalKey(Schema.String),
    }),
  ),
  time_format: Schema.optionalKey(Schema.Literals(['millisecond', 'year', 'year millisecond'])),
  users: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        contents: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              facility: Schema.optionalKey(
                Schema.Literals([
                  'any',
                  'authorization',
                  'conflict-log',
                  'change-log',
                  'daemon',
                  'dfc',
                  'kernel',
                  'interactive-commands',
                  'ftp',
                  'firewall',
                  'external',
                  'pfe',
                  'ntp',
                  'security',
                  'user',
                ]),
              ),
              severity: Schema.optionalKey(
                Schema.Literals([
                  'any',
                  'alert',
                  'emergency',
                  'critical',
                  'warning',
                  'info',
                  'notice',
                  'error',
                ]),
              ),
            }),
          ),
        ),
        match: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['"!alarm|ntp|errors.crc_error[chan]"'] }),
        ),
        user: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['*'] })),
      }),
    ),
  ),
})

export type RemoteSyslogSchema = Schema.Schema.Type<typeof RemoteSyslogSchema>

export const TemplateSwitchMatchingSchema = Schema.Struct({
  enable: Schema.optionalKey(Schema.Boolean),
  rules: Schema.Array(
    Schema.StructWithRest(
      Schema.Struct({
        additional_config_cmds: Schema.optionalKey(Schema.Array(Schema.String)),
        match_role: Schema.optionalKey(Schema.String.annotate({ description: 'role to match' })),
        name: Schema.optionalKey(Schema.String),
        port_config: Schema.optionalKey(Schema.Record(Schema.String, JunosPortConfigSchema)),
        switch_mgmt: Schema.Struct({
          ap_affinity_threshold: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['10'] }),
          ),
          config_revert_timer: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          dhcp_option_fqdn: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Enable to provide the FQDN with DHCP option 81' }),
          mxedge_proxy_host: Schema.optionalKey(Schema.String),
          mxedge_proxy_port: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(2222)),
          ),
          use_mxedge_proxy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['additional_config_cmds', 'match_role', 'name', 'port_config', 'switch_mgmt'].includes(
              key,
            ) ||
            Schema.is(
              Schema.toEncoded(
                Schema.String.annotate({
                  description:
                    'property key define the type of matching, value is the string to match. e.g: `match_name[0:3]`, `match_name[2:6]`, `match_model`,  `match_model[0-6]`',
                }),
              ),
            )(value),
        ),
      ),
    ),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
}).annotate({ description: 'Switch template' })

export type TemplateSwitchMatchingSchema = Schema.Schema.Type<typeof TemplateSwitchMatchingSchema>

export const NetworktemplateSchema = Schema.Struct({
  additional_config_cmds: Schema.optionalKey(Schema.Array(Schema.String)),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  dhcp_snooping: Schema.optionalKey(JunosDhcpSnoopingSchema),
  dns_servers: Schema.optionalKey(Schema.Array(Schema.String)),
  dns_suffix: Schema.optionalKey(Schema.Array(Schema.String)),
  extra_routes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        via: Schema.optionalKey(Schema.String.annotate({ description: 'Next-hop address' })),
      }).annotate({ description: 'Property key is the destination CIDR or network name' }),
    ),
  ),
  group_tags: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  mist_nac: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(Schema.Boolean),
      network: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'enable mist_nac to use radsec' }),
  ),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String),
  networks: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        subnet: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['192.168.1.0/24'] }),
        ),
        vlan_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
        ),
      }),
    ).annotate({ description: 'The property key is network name' }),
  ),
  ntp_servers: Schema.optionalKey(Schema.Array(Schema.String)),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  port_usages: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({ dynamic: Schema.optionalKey(JunosPortUsagesDynamicSchema) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['dynamic'].includes(key) ||
              Schema.is(Schema.toEncoded(JunosPortUsagesSchema))(value),
          ),
        ),
      )
      .annotate({ description: 'The property key is the port profile name' }),
  ),
  radius_config: Schema.optionalKey(JunosRadiusConfigSchema),
  remote_syslog: Schema.optionalKey(RemoteSyslogSchema),
  snmp_config: Schema.optionalKey(JunosSnmpConfigSchema),
  switch_matching: Schema.optionalKey(TemplateSwitchMatchingSchema),
  switch_mgmt: Schema.Struct({
    config_revert: Schema.Number.check(Schema.isInt()).pipe(
      Schema.withDecodingDefault(Effect.succeed(10)),
    ),
    protect_re: Schema.Struct({
      enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    }),
    root_password: Schema.optionalKey(Schema.String),
    tacacs: Schema.Struct({
      acct_servers: Schema.Array(
        Schema.Struct({
          host: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(Schema.String),
          secret: Schema.optionalKey(Schema.String),
          timeout: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
      enabled: Schema.optionalKey(Schema.Boolean),
      network: Schema.optionalKey(Schema.String),
      tacplus_servers: Schema.Array(
        Schema.Struct({
          host: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(Schema.String),
          secret: Schema.optionalKey(Schema.String),
          timeout: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    }),
  }),
  vrf_config: Schema.Struct({
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  }),
  vrf_instances: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        extra_routes: Schema.optionalKey(
          Schema.Record(
            Schema.String,
            Schema.Struct({
              via: Schema.optionalKey(Schema.String.annotate({ description: 'Next-hop address' })),
            }),
          ).annotate({ description: 'Property key is the destination CIDR (e.g. "10.0.0.0/8")' }),
        ),
        networks: Schema.optionalKey(Schema.Array(Schema.String)),
      }),
    ).annotate({ description: 'Property key is the VRF name' }),
  ),
}).annotate({ description: 'Network Template' })

export type NetworktemplateSchema = Schema.Schema.Type<typeof NetworktemplateSchema>

export const NoteSchema = Schema.Struct({
  note: Schema.optionalKey(
    Schema.String.annotate({ description: 'Some text note describing the intent' }),
  ),
})

export type NoteSchema = Schema.Schema.Type<typeof NoteSchema>

export const OauthAppStatusSchema = Schema.Struct({
  accounts: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        account_id: Schema.optionalKey(
          Schema.String.annotate({ description: 'Linked apps(zoom/teams) account id' }),
        ),
        error: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'This error is provided only when the apps(zoom) account refresh token fails in the backend',
          }),
        ),
        last_status: Schema.optionalKey(
          Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
            description: 'Is the last data pull for apps(zoom/teams) account is successful or not',
          }),
        ),
        last_sync: Schema.optionalKey(
          Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]),
        ),
        linked_by: Schema.optionalKey(
          Schema.String.annotate({
            description: 'First name of the user who linked the apps(zoom/teams) account',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Name of the company whose (zoom/teams) account mist has subscribed to',
          }),
        ),
      }),
    ).annotate({ description: 'List of linked apps(zoom/teams) account details' }),
  ),
  authorization_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Only if `forward_url` is set in the request' }),
  ),
  linked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'OAuth application linked status, is mist portal authorized with the OAuth appliation',
    }),
  ),
})

export type OauthAppStatusSchema = Schema.Schema.Type<typeof OauthAppStatusSchema>

export const OrgSchema = Schema.Struct({
  alarmtemplate_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  allow_mist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  msp_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({ readOnly: true }),
  ),
  name: Schema.String,
  orggroup_ids: Schema.Array(Schema.String.check(Schema.isUUID())).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  session_expiry: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1440))),
}).annotate({
  description:
    'An organization usualy represents a customer - which has inventories, licenses. An Organization can contain multiple sites. A site usually represents a deployment at the same location (a campus, an office).',
})

export type OrgSchema = Schema.Schema.Type<typeof OrgSchema>

export const OrgAutoRulesSchema = Schema.Struct({
  expression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '"[0:3]"            // "abcdef" -> "abc"\n"split(.)[1]"      // "a.b.c" -> "b"\n"split(-)[1][0:3]" // "a1234-b5678-c90" -> "b56"  ',
      jsonSchemaExamples: ['split(.)[1]'],
    }),
  ),
  model: Schema.optionalKey(Schema.String),
  prefix: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['XX-'] }),
  ),
  src: Schema.Literals([
    'name',
    'subnet',
    'lldp_system_name',
    'dns_suffix',
    'model',
    'lldp_port_desc',
  ]),
  subnet: Schema.optionalKey(Schema.String),
  suffix: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-YY'] }),
  ),
  value: Schema.optionalKey(Schema.String),
}).annotate({ description: 'auto_rules in org settings' })

export type OrgAutoRulesSchema = Schema.Schema.Type<typeof OrgAutoRulesSchema>

export const OrgDeviceUpgradeResponseSchema = Schema.Struct({
  enable_p2p: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether to allow local AP-to-AP FW upgrade' }),
  ),
  force: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'whether to force upgrade when requested version is same as running version',
    }),
  ),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'unique id for the upgrade', readOnly: true }),
  start_time: Schema.optionalKey(
    Schema.Number.annotate({ description: 'upgrade start time in epoch' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['created', 'in_progress', 'completed', 'canceled']).annotate({
      description: 'status upgrade is in',
    }),
  ),
  strategy: Schema.Literal('big_bang')
    .pipe(Schema.withDecodingDefault(Effect.succeed('big_bang')))
    .annotate({ description: 'upgrade strategy' }),
  target_version: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'version to upgrade to' }),
  ),
  upgrades: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        upgrade: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
            start_time: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'upgrade start time in epoch',
              }),
            ),
            status: Schema.optionalKey(
              Schema.Literals(['created', 'in_progress', 'completed', 'cancelled']).annotate({
                description: 'status upgrade is in',
              }),
            ),
            targets: Schema.optionalKey(
              Schema.Struct({
                downloaded: Schema.optionalKey(
                  Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
                    description: 'devices which have the firmware downloaded',
                  }),
                ),
                failed: Schema.optionalKey(
                  Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
                    description: 'devices which have the failed to upgrade',
                  }),
                ),
                reboot_in_progress: Schema.optionalKey(
                  Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
                    description: 'devices which are rebooting',
                  }),
                ),
                rebooted: Schema.optionalKey(
                  Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
                    description: 'devices which have rebooted successfully',
                  }),
                ),
                scheduled: Schema.optionalKey(
                  Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
                    description: 'devices which cloud has scheduled an upgrade',
                  }),
                ),
                skipped: Schema.optionalKey(
                  Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
                    description:
                      'devices which have skipped upgrade since requested version was same as running version. Use `force` to always upgrade',
                  }),
                ),
                upgraded: Schema.optionalKey(
                  Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
                    description: 'devices which have upgraded successfully',
                  }),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
  ),
})

export type OrgDeviceUpgradeResponseSchema = Schema.Schema.Type<
  typeof OrgDeviceUpgradeResponseSchema
>

export const OrgInfoSchema = Schema.Struct({
  alarmtemplate_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  allow_mist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  created_time: Schema.optionalKey(
    Schema.Number.annotate({ jsonSchemaExamples: [1652905706], readOnly: true }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['2818e386-8dec-2562-9ede-5b8a0fbbdc71'],
    readOnly: true,
  }),
  modified_time: Schema.optionalKey(
    Schema.Number.annotate({ jsonSchemaExamples: [1652905706], readOnly: true }),
  ),
  msp_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['b9d42c2e-88ee-41f8-b798-f009ce7fe909'],
    }),
  ),
  msp_logo_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'logo uploaded by the MSP with advanced tier, only present if provided',
      jsonSchemaExamples: ['https://.../logo/b9d42c2e-88ee-41f8-b798-f009ce7fe909.jpeg'],
      readOnly: true,
    }),
  ),
  msp_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'name of the msp the org belongs to',
      jsonSchemaExamples: ['MSP'],
      readOnly: true,
    }),
  ),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Org'] }),
  orggroup_ids: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  session_expiry: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1440))).annotate({
    jsonSchemaExamples: [1440],
  }),
}).annotate({ description: '' })

export type OrgInfoSchema = Schema.Schema.Type<typeof OrgInfoSchema>

export const TacacsSchema = Schema.Struct({
  acct_servers: Schema.Array(
    Schema.Struct({
      host: Schema.optionalKey(Schema.String),
      port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      secret: Schema.optionalKey(Schema.String),
      timeout: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(90),
      ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
    }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  network: Schema.optionalKey(
    Schema.String.annotate({ description: 'which network the TACACS server resides' }),
  ),
  tacplus_servers: Schema.Array(
    Schema.Struct({
      host: Schema.optionalKey(Schema.String),
      port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      secret: Schema.optionalKey(Schema.String),
      timeout: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(90),
      ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
    }),
  ),
})

export type TacacsSchema = Schema.Schema.Type<typeof TacacsSchema>

export const SimpleAlertSchema = Schema.Struct({
  arp_failure: Schema.Struct({
    client_count: Schema.Number.check(Schema.isInt()).pipe(
      Schema.withDecodingDefault(Effect.succeed(10)),
    ),
    duration: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(5),
      Schema.isLessThanOrEqualTo(60),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
      .annotate({ description: 'failing within minutes' }),
    incident_count: Schema.Number.check(Schema.isInt()).pipe(
      Schema.withDecodingDefault(Effect.succeed(10)),
    ),
  }),
  dhcp_failure: Schema.Struct({
    client_count: Schema.Number.check(Schema.isInt()).pipe(
      Schema.withDecodingDefault(Effect.succeed(10)),
    ),
    duration: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(5),
      Schema.isLessThanOrEqualTo(60),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
      .annotate({ description: 'failing within minutes' }),
    incident_count: Schema.Number.check(Schema.isInt()).pipe(
      Schema.withDecodingDefault(Effect.succeed(20)),
    ),
  }),
  dns_failure: Schema.Struct({
    client_count: Schema.Number.check(Schema.isInt()).pipe(
      Schema.withDecodingDefault(Effect.succeed(20)),
    ),
    duration: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(5),
      Schema.isLessThanOrEqualTo(60),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
      .annotate({ description: 'failing within minutes' }),
    incident_count: Schema.Number.check(Schema.isInt()).pipe(
      Schema.withDecodingDefault(Effect.succeed(30)),
    ),
  }),
}).annotate({
  description:
    'Set of heuristic rules will be enabled when marvis subscription is not available.\nIt triggers when, in a Z minute window, there are more than Y distinct client encountring over X failures',
})

export type SimpleAlertSchema = Schema.Schema.Type<typeof SimpleAlertSchema>

export const OrgSettingSchema = Schema.Struct({
  auto_device_naming: Schema.optionalKey(
    Schema.Struct({
      enable: Schema.optionalKey(Schema.Boolean),
      rules: Schema.optionalKey(Schema.NullOr(Schema.Array(OrgAutoRulesSchema))),
    }),
  ),
  auto_deviceprofile_assignment: Schema.optionalKey(
    Schema.Struct({
      enable: Schema.optionalKey(Schema.Boolean),
      rules: Schema.optionalKey(Schema.NullOr(Schema.Array(OrgAutoRulesSchema))),
    }),
  ),
  auto_site_assignment: Schema.optionalKey(
    Schema.Struct({
      enable: Schema.optionalKey(Schema.Boolean),
      rules: Schema.optionalKey(Schema.NullOr(Schema.Array(OrgAutoRulesSchema))),
    }),
  ),
  blacklist_url: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['https://papi.s3.amazonaws.com/blacklist/xxx...'],
      readOnly: true,
    }),
  ),
  cacerts: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        jsonSchemaExamples: [
          '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
        ],
      }),
    ).annotate({ description: 'list of PEM-encoded ca certs' }),
  ),
  celona: Schema.optionalKey(
    Schema.Struct({
      api_key: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['$2a$04$OkaLCoJn6rDjR8ha.oduQVDST3.kJNIrte'],
        }),
      ),
      api_prefix: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['cc3273fcb016470e'] }),
      ),
    }),
  ),
  cloudshark: Schema.optionalKey(
    Schema.Struct({
      apitoken: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['accbd6f10c6d05c3'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          description: 'if using CS Enteprise',
          jsonSchemaExamples: ['https://cloudshark.hosted.domain'],
        }),
      ),
    }),
  ),
  cradlepoint: Schema.optionalKey(
    Schema.Struct({
      cp_api_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['84446d61-2206-4ea5-855a-0043f980be54'] }),
      ),
      cp_api_key: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['79c329da9893e34099c7d8ad5cb9c941'] }),
      ),
      ecm_api_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['73446d61-2206-4ea5-855a-0043f980be62'] }),
      ),
      ecm_api_key: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['68b329da9893e34099c7d8ad5cb9c940'] }),
      ),
    }),
  ),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  device_cert: Schema.optionalKey(
    Schema.Struct({
      cert: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
          ],
        }),
      ),
      key: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['-----BEGIN PRI...'] }),
      ),
    }).annotate({ description: 'common device cert, optional' }),
  ),
  device_updown_threshold: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(30),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'enable threshold-based device down delivery via \n1) device-updowns webhooks topic, \n2) Mist Alert Framework; e.g. send AP/SW/GW down event only if AP/SW/GW Up is not seen within the threshold in minutes; 0 - 240, default is 0 (trigger immediate)',
    }),
  disable_pcap: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'whether to disallow Mist to analyze pcap files (this is required for marvis pcap)',
  }),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  gateway_mgmt: Schema.optionalKey(
    Schema.Struct({
      app_probing: Schema.optionalKey(
        Schema.Struct({
          apps: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'app-keys from /api/v1/const/applications',
            }),
          ),
        }),
      ),
      app_usage: Schema.optionalKey(Schema.Boolean),
      tacacs: Schema.optionalKey(TacacsSchema),
    }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  installer: Schema.optionalKey(
    Schema.Struct({
      allow_all_devices: Schema.optionalKey(Schema.Boolean),
      allow_all_sites: Schema.optionalKey(Schema.Boolean),
      extra_site_ids: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ac1dcf4-9d8b-7211-65c4-057819f0862b'],
          }),
        ),
      ),
      grace_period: Schema.optionalKey(Schema.Number),
    }),
  ),
  juniper: Schema.optionalKey(
    Schema.Struct({
      accounts: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            linked_by: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      customer_name: Schema.optionalKey(Schema.String),
      linked: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  mgmt: Schema.Struct({
    mxtunnel_ids: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(Schema.isUUID()).annotate({
          jsonSchemaExamples: ['08cd7499-5841-51c8-e663-fb16b6f3b45e'],
        }),
      ).annotate({ description: 'list of Mist Tunnels' }),
    ),
    use_mxtunnel: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'whether to use Mist Tunnel for mgmt connectivity,  this takes precedence over use_wxtunnel',
    }),
    use_wxtunnel: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'whether to use wxtunnel for mgmt connectivity',
    }),
  }).annotate({ description: 'management-related properties' }),
  mist_nac: Schema.optionalKey(
    Schema.Struct({
      cacerts: Schema.optionalKey(
        Schema.String.annotate({
          description: 'the CA certs we use to verify client certs',
          jsonSchemaExamples: [
            '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
          ],
        }),
      ),
      default_idp_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'use this IDP when no explicit realm present in the incoming username/CN OR when no IDP is explicitly mapped to the incoming realm.',
        }),
      ),
      idps: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['4c441a74-d0de-32c4-78a7-a05e00d080ae'],
                readOnly: true,
              }),
            ),
            realm: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['abc'] })).annotate({
                description:
                  'which realm should trigger this IDP.\nwe extract user realm from\n1. Username-AVP (`mist.com` from john@mist.com)\n2. Cert CN ',
              }),
            ),
          }),
        ),
      ),
      server_cert: Schema.optionalKey(
        Schema.Struct({
          cert: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
              ],
            }),
          ),
          key: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['-----BEGIN PRI...'] }),
          ),
        }).annotate({ description: 'radius server cert to be presented in EAP TLS' }),
      ),
    }),
  ),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  msp_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  mxedge_mgmt: Schema.optionalKey(MxedgeMgmtSchema),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  password_policy: Schema.Struct({
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'whether the policy is enabled',
    }),
    freshness: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'days, required if password policy is enabled',
        jsonSchemaExamples: [60],
      }),
    ),
    min_length: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(8)))
      .annotate({ description: 'required password length' }),
    requires_special_char: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'whether to require special character' }),
    requires_two_factor_auth: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'whether to require two-factor auth' }),
  }).annotate({ description: 'password policy' }),
  pcap: Schema.Struct({
    bucket: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['myorg-pcap'] })),
    max_pkt_len: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(128))
      .pipe(Schema.withDecodingDefault(Effect.succeed(128)))
      .annotate({
        description: 'max_len of non-management packets to capture',
        jsonSchemaExamples: [128],
      }),
  }),
  pcap_bucket_verified: Schema.optionalKey(Schema.Boolean),
  remote_syslog: Schema.optionalKey(RemoteSyslogSchema),
  security: Schema.Struct({
    disable_local_ssh: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'whether to disable local SSH (by default, local SSH is enabled with allow_mist in Org is enabled',
      }),
    ),
    fips_zeroize_password: Schema.optionalKey(
      Schema.String.annotate({
        description: 'password required to zeroize devices (FIPS) on site level',
        jsonSchemaExamples: ['NUKETHESITE'],
      }),
    ),
    limit_ssh_access: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description: 'whether to allow certain SSH keys to SSH into the AP (see Site:Setting)',
    }),
  }),
  simple_alert: Schema.optionalKey(SimpleAlertSchema),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  switch_mgmt: Schema.Struct({
    ap_affinity_threshold: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(12)))
      .annotate({
        description:
          'If the field is set in both site/setting and org/setting, the value from site/setting will be used.',
        jsonSchemaExamples: [10],
      }),
  }),
  tags: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: 'list of tags' })),
  ui_idle_timeout: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(480),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description: 'automatically logout the user when UI session is inactive. `0` means disabled',
      jsonSchemaExamples: [10],
    }),
  vpn_options: Schema.optionalKey(
    Schema.Struct({
      as_base: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(4294967295),
        ),
      ),
    }),
  ),
}).annotate({ description: 'Org Settings' })

export type OrgSettingSchema = Schema.Schema.Type<typeof OrgSettingSchema>

export const OrggroupSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  msp_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  name: Schema.String,
  org_ids: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
}).annotate({ description: 'Organizations Group' })

export type OrggroupSchema = Schema.Schema.Type<typeof OrggroupSchema>

export const PortalTemplateSchema = Schema.Struct({
  accessCodeAlternateEmail: Schema.optionalKey(
    Schema.String.annotate({ description: '“Please provide valid alternate email”' }),
  ),
  alignment: Schema.optionalKey(
    Schema.String.annotate({ description: 'defines alignment on portal. “left” is default.' }),
  ),
  authButtonAmazon: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for Amazon auth button' }),
  ),
  authButtonAzure: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for Azure auth button' }),
  ),
  authButtonEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for Email auth button' }),
  ),
  authButtonFacebook: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for Facebook auth button' }),
  ),
  authButtonGoogle: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for Google auth button' }),
  ),
  authButtonMicrosoft: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for Microsoft auth button' }),
  ),
  authButtonPassphrase: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for passphrase auth button' }),
  ),
  authButtonSms: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for SMS auth button' }),
  ),
  authButtonSponsor: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for Sponsor auth button' }),
  ),
  authLabel: Schema.optionalKey(Schema.String.annotate({ description: '“Connect to WiFi with”' })),
  backLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'label of the link to go back to /logon' }),
  ),
  color: Schema.optionalKey(Schema.String.annotate({ description: '“#1074bc”' })),
  colorDark: Schema.optionalKey(Schema.String.annotate({ description: '“#0b5183”' })),
  colorLight: Schema.optionalKey(Schema.String.annotate({ description: '“#3589c6”' })),
  company: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether company field is required',
  }),
  companyError: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message when company not provided' }),
  ),
  companyLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'label of company field' }),
  ),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  email: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether email field is required',
  }),
  emailAccessDomainError: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'error message when a user has valid social login but doesn’t match specified email domains.',
    }),
  ),
  emailCancel: Schema.optionalKey(Schema.String.annotate({ description: '“Cancel”' })),
  emailCodeError: Schema.optionalKey(
    Schema.String.annotate({ description: '“Please provide valid alternate email”' }),
  ),
  emailError: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message when email not provided' }),
  ),
  emailFieldLabel: Schema.optionalKey(
    Schema.String.annotate({ description: '“Enter your email address”' }),
  ),
  emailLabel: Schema.optionalKey(Schema.String.annotate({ description: 'label of email field' })),
  emailMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '“We will email you an authentication code which you can use to connect to the WiFi network.”',
    }),
  ),
  emailSubmit: Schema.optionalKey(Schema.String.annotate({ description: '“Send Access Code”' })),
  emailTitle: Schema.optionalKey(Schema.String.annotate({ description: '“Sign in with Email”' })),
  field1: Schema.optionalKey(Schema.Boolean.annotate({ description: 'whether to ask field1' })),
  field1Error: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message when field1 not provided' }),
  ),
  field1Label: Schema.optionalKey(Schema.String.annotate({ description: 'label of field1' })),
  field1Required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether field1 is required field' }),
  ),
  field2: Schema.optionalKey(Schema.Boolean.annotate({ description: 'whether to ask field2' })),
  field2Error: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message when field2 not provided' }),
  ),
  field2Label: Schema.optionalKey(Schema.String.annotate({ description: 'label of field2' })),
  field2Required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether field2 is required field' }),
  ),
  field3: Schema.optionalKey(Schema.Boolean.annotate({ description: 'whether to ask field3' })),
  field3Error: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message when field3 not provided' }),
  ),
  field3Label: Schema.optionalKey(Schema.String.annotate({ description: 'label of field3' })),
  field3Required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether field3 is required field' }),
  ),
  field4: Schema.optionalKey(Schema.Boolean.annotate({ description: 'whether to ask field4' })),
  field4Error: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message when field4 not provided' }),
  ),
  field4Label: Schema.optionalKey(Schema.String.annotate({ description: 'label of field4' })),
  field4Required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether field4 is required field' }),
  ),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: '“Please enjoy the complimentary Wifi”' }),
  ),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether name field is required',
  }),
  nameError: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message when name not provided' }),
  ),
  nameLabel: Schema.optionalKey(Schema.String.annotate({ description: 'label of name field' })),
  optout: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'whether to display “Do Not Store My Personal Information”',
    }),
  ),
  optoutLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for “Do Not Store My Personal Information”' }),
  ),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  pageTitle: Schema.String.annotate({ description: '“Welcome”' }),
  passphraseCancel: Schema.optionalKey(Schema.String.annotate({ description: '“Cancel”' })),
  passphraseError: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message when invalid passphrase is provided' }),
  ),
  passphraseLabel: Schema.optionalKey(Schema.String.annotate({ description: 'Passphrase' })),
  passphraseMessage: Schema.optionalKey(
    Schema.String.annotate({ description: '“Login using passphrase”' }),
  ),
  passphraseSubmit: Schema.optionalKey(Schema.String.annotate({ description: '“Sign in”' })),
  passphraseTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title for passphrase details page' }),
  ),
  poweredBy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'whether to show “Powered by Mist”',
  }),
  requiredFieldLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'label to denote required field' }),
  ),
  signInLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'label of the button to /signin' }),
  ),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  smsCarrierDefault: Schema.optionalKey(Schema.String.annotate({ description: '“Please Select”' })),
  smsCarrierError: Schema.optionalKey(
    Schema.String.annotate({ description: '“Please select a mobile carrier”' }),
  ),
  smsCarrierFieldLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for mobile carrier drop-down list' }),
  ),
  smsCodeCancel: Schema.optionalKey(
    Schema.String.annotate({ description: 'Label for cancel confirmation code submission' }),
  ),
  smsCodeError: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message when confirmation code is invalid' }),
  ),
  smsCodeFieldLabel: Schema.optionalKey(
    Schema.String.annotate({ description: '“Confirmation Code”' }),
  ),
  smsCodeMessage: Schema.optionalKey(
    Schema.String.annotate({ description: '“Enter the confirmation code”' }),
  ),
  smsCodeSubmit: Schema.optionalKey(
    Schema.String.annotate({ description: 'Label for confirmation code submit button' }),
  ),
  smsCodeTitle: Schema.optionalKey(Schema.String.annotate({ description: '“Access Code”' })),
  smsCountryFieldLabel: Schema.optionalKey(
    Schema.String.annotate({ description: '“Country Code”' }),
  ),
  smsCountryFormat: Schema.optionalKey(Schema.String.annotate({ description: '“+1”' })),
  smsHaveAccessCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Label for checkbox to specify that the user has access code',
    }),
  ),
  smsMessageFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'format of access code sms message. {{code}} and {{duration}} are place holders and should be retained as is.',
    }),
  ),
  smsNumberCancel: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for canceling mobile details for SMS auth' }),
  ),
  smsNumberError: Schema.optionalKey(
    Schema.String.annotate({ description: '“Invalid Mobile Number”' }),
  ),
  smsNumberFieldLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for field to provide mobile number' }),
  ),
  smsNumberFormat: Schema.optionalKey(
    Schema.String.annotate({ description: '“2125551212 (digits only)”' }),
  ),
  smsNumberMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
    }),
  ),
  smsNumberSubmit: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for submit button for code generation' }),
  ),
  smsNumberTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title for phone number details' }),
  ),
  smsUsernameFormat: Schema.optionalKey(Schema.String.annotate({ description: '“username”' })),
  smsValidityDuration: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'how long confirmation code should be considered valid (in minutes)',
    }),
  ),
  sponsorBackLink: Schema.optionalKey(
    Schema.String.annotate({ description: '“Go back and edit request form”' }),
  ),
  sponsorCancel: Schema.optionalKey(Schema.String.annotate({ description: '“Cancel”' })),
  sponsorEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for Sponsor Email' }),
  ),
  sponsorEmailError: Schema.optionalKey(
    Schema.String.annotate({ description: '“Please provide valid sponsor email”' }),
  ),
  sponsorEmailTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description: '“html template to replace/override default sponsor email template”',
    }),
  ),
  sponsorInfoApproved: Schema.optionalKey(
    Schema.String.annotate({ description: '“Your request was approved by”' }),
  ),
  sponsorInfoDenied: Schema.optionalKey(
    Schema.String.annotate({ description: '“Your request was denied by”' }),
  ),
  sponsorInfoPending: Schema.optionalKey(
    Schema.String.annotate({ description: '“Your notification has been sent to”' }),
  ),
  sponsorName: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for Sponsor Name' }),
  ),
  sponsorNameError: Schema.optionalKey(
    Schema.String.annotate({ description: '“Please provide sponsor’s name”' }),
  ),
  sponsorNotePending: Schema.optionalKey(
    Schema.String.annotate({ description: '“Please wait for them to acknowledge.”' }),
  ),
  sponsorStatusApproved: Schema.optionalKey(
    Schema.String.annotate({ description: 'text to display if sponsor approves request' }),
  ),
  sponsorStatusDenied: Schema.optionalKey(
    Schema.String.annotate({ description: 'text to display when sponsor denies request' }),
  ),
  sponsorStatusPending: Schema.optionalKey(
    Schema.String.annotate({ description: 'text to display if request is still pending' }),
  ),
  sponsorSubmit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'submit button label to notify sponsor about guest request',
    }),
  ),
  tos: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  tosAcceptLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'prefix of the label of the link to go to /tos' }),
  ),
  tosError: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message when tos not accepted' }),
  ),
  tosLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'label of the link to go to /tos' }),
  ),
  tosText: Schema.optionalKey(
    Schema.String.annotate({ description: 'text of the Terms of Service' }),
  ),
}).annotate({ description: 'Portal Template' })

export type PortalTemplateSchema = Schema.Schema.Type<typeof PortalTemplateSchema>

export const PskSchema = Schema.Struct({
  admin_sso_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'sso id for psk created from psk portal',
      readOnly: true,
    }),
  ),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'email to send psk expiring notifications to' }),
  ),
  expire_time: Schema.NullOr(Schema.Number.check(Schema.isInt()))
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'Expire time for this PSK key (epoch time in seconds). Default `null` (as no expiration)',
      jsonSchemaExamples: [1614990263],
    }),
  expiry_notification_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
    }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  mac: Schema.optionalKey(
    Schema.String.annotate({
      description: 'if `usage`==`single`, the mac that this PSK ties to, empty if `auto-binding`',
    }),
  ),
  max_usage: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'For Org PSK Only. Max concurrent users for this PSK key. Default is 0 (unlimited)',
    }),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.String,
  note: Schema.optionalKey(Schema.String),
  notify_expiry: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If set to true, reminder notification will be sent when psk is about to expire',
  }),
  notify_on_create_or_edit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If set to true, notification will be sent when psk is created or edited',
    }),
  ),
  old_passphrase: Schema.optionalKey(
    Schema.String.annotate({
      description: 'previous passphrase of the PSK if it has been rotated',
    }),
  ),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  passphrase: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 8, {
      expected: 'a string of at least 8 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'passphrase of the PSK (8-63 character or 64 in hex)' }),
  role: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ),
  ),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  ssid: Schema.String.annotate({ description: 'SSID this PSK should be applicable to' }),
  usage: Schema.Literals(['multi', 'single']).pipe(
    Schema.withDecodingDefault(Effect.succeed('multi')),
  ),
  vlan_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'VLAN for this PSK key' }),
  ),
}).annotate({ description: 'PSK' })

export type PskSchema = Schema.Schema.Type<typeof PskSchema>

export const PskPortalSchema = Schema.Struct({
  auth: Schema.Literals(['sso', 'sponsor'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('sso')))
    .annotate({ description: 'Note: `sponsor` not yet available' }),
  bg_image_url: Schema.optionalKey(Schema.String),
  cleanup_psk: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'used to cleanup exited psk when portal delete or ssid changed',
  }),
  created_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  expire_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'unit min' }),
  ),
  expiry_notification_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
    }),
  ),
  hide_psks_created_by_other_admins: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'only if `type`==`admin`' }),
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  max_usage: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: '`max_usage`==`0` means unlimited' }),
  modified_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  name: Schema.String,
  notify_expiry: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If set to true, reminder notification will be sent when psk is about to expire',
    }),
  ),
  notify_on_create_or_edit: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  org_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  passphrase_rules: Schema.Struct({
    alphaberts_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    length: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(8),
        Schema.isLessThanOrEqualTo(63),
      ),
    ),
    max_length: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(8),
        Schema.isLessThanOrEqualTo(63),
      ).annotate({
        description:
          'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
      }),
    ),
    min_length: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(8),
        Schema.isLessThanOrEqualTo(63),
      ).annotate({
        description:
          'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
      }),
    ),
    numerics_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    symbols: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['()[]{}_%@#&$'] })),
    symbols_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  }),
  required_fields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'what information to ask for (email is required by default)',
    }),
  ),
  role: Schema.optionalKey(Schema.String),
  ssid: Schema.String.annotate({ description: 'intended SSID' }),
  sso: Schema.optionalKey(
    Schema.Struct({
      allowed_roles: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: '// allowed roles for accessing psk portal, if none, any role is permitted',
        }),
      ),
      idp_cert: Schema.optionalKey(Schema.String),
      idp_sign_algo: Schema.optionalKey(Schema.String),
      idp_sso_url: Schema.optionalKey(Schema.String),
      issuer: Schema.optionalKey(Schema.String),
      nameid_format: Schema.optionalKey(Schema.String),
      role_mapping: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description: 'Property key is the role name, property value is the SSO Attribute',
        }),
      ),
      use_sso_role_for_psk_role: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'if enabled, the `role` above will be ignored' }),
      ),
    }).annotate({ description: 'if `auth`==`sso`' }),
  ),
  template_url: Schema.optionalKey(Schema.String.annotate({ description: 'UI customization' })),
  thumbnail_url: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals(['byod', 'admin']).annotate({ description: 'for personal psk portal' }),
  ),
  vlan_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PskPortalSchema = Schema.Schema.Type<typeof PskPortalSchema>

export const ResponseInventorySchema = Schema.Struct({
  added: Schema.optionalKey(Schema.Array(Schema.String)),
  duplicated: Schema.optionalKey(Schema.Array(Schema.String)),
  error: Schema.optionalKey(Schema.Array(Schema.String)),
  inventory_added: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        mac: Schema.String,
        magic: Schema.String,
        model: Schema.String,
        serial: Schema.String,
        type: Schema.String,
      }),
    ).check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  inventory_duplicated: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        mac: Schema.String,
        magic: Schema.String,
        model: Schema.String,
        serial: Schema.String,
        type: Schema.String,
      }),
    ).check(Schema.isMinLength(1), Schema.isUnique()),
  ),
}).annotate({ readOnly: true })

export type ResponseInventorySchema = Schema.Schema.Type<typeof ResponseInventorySchema>

export const RfdiagSchema = Schema.Struct({
  duration: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(180))
    .pipe(Schema.withDecodingDefault(Effect.succeed(180)))
    .annotate({
      description: 'recording length in seconds, max is 180. Default value is also 180.',
    }),
  mac: Schema.optionalKey(
    Schema.String.annotate({ description: 'if `type`==`client` or `asset`, mac of the device' }),
  ),
  name: Schema.String.annotate({
    description: 'name of the recording, the name of the sdk client would be a good default choice',
  }),
  sdkclient_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'if `type`==`sdkclient`, sdkclient_id of this recording',
    }),
  ),
  type: Schema.Literals(['sdkclient', 'client', 'asset']).annotate({
    description: 'sdkclient / client/ asset',
  }),
}).annotate({ description: 'RF Diag' })

export type RfdiagSchema = Schema.Schema.Type<typeof RfdiagSchema>

export const RfdiagResponseSchema = Schema.Array(
  Schema.Struct({
    asset_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'if `type`==`asset`, id of the asset',
      }),
    ),
    asset_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'if `type`==`asset`, name of the asset' }),
    ),
    client_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'if `type`==`client`, hostname of the client' }),
    ),
    duration: Schema.Number.check(Schema.isInt()).annotate({
      description: 'recording length in seconds, max is 120',
    }),
    end_time: Schema.Number.check(Schema.isInt()).annotate({
      description: 'timestamp of end of recording',
    }),
    frame_count: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of frames in the output',
    }),
    id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    mac: Schema.optionalKey(
      Schema.String.annotate({ description: 'if `type`==`client` or `asset`, mac of the device' }),
    ),
    map_id: Schema.String.check(Schema.isUUID()),
    name: Schema.String,
    next: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Optional. id of the next recoding if present. Only valid for site survey.',
      }),
    ),
    raw_events: Schema.String.annotate({
      description: 'URL to a JSON file that contains array of raw location diag events',
    }),
    ready: Schema.Boolean.annotate({ description: 'whether it’s ready for playback' }),
    sdkclient_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'if `type`==`sdkclient`, sdkclient_id of this recording',
      }),
    ),
    sdkclient_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'if `type`==`sdkclient`, name of the sdkclient' }),
    ),
    sdkclient_uuid: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'if `type`==`sdkclient`, device_id of sdkclient',
      }),
    ),
    start_time: Schema.Number.check(Schema.isInt()).annotate({
      description: 'timestamp of the recording (the start)',
    }),
    type: Schema.Literals(['sdkclient', 'client', 'asset']).annotate({
      description: 'sdkclient / client / asset',
    }),
    url: Schema.String.annotate({
      description:
        'URL to a JSON file that contains an array of frames, each frame is the same format',
    }),
  }),
)
  .check(Schema.isMinLength(1), Schema.isUnique())
  .annotate({ description: 'RF Diag response' })

export type RfdiagResponseSchema = Schema.Schema.Type<typeof RfdiagResponseSchema>

export const RftemplateSchema = Schema.Struct({
  ant_gain_24: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ant_gain_5: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  band_24: Schema.optionalKey(ApRadioBandSchema),
  band_24_usage: Schema.Literals(['24', '5', 'auto'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('24')))
    .annotate({
      description:
        'If `band_24_usage`==`5`, by default, `band_5` properties is used, if specific channel/bandwidth/power/... If desired, use `band_5_on_24_radio`',
    }),
  band_5: Schema.optionalKey(ApRadioBandSchema),
  band_5_on_24_radio: Schema.optionalKey(ApRadioBandSchema),
  country_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'optional, country code to use. If specified, this gets applied to all sites using the RF Template',
    }),
  ),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  model_specific: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        band_24: Schema.optionalKey(ApRadioBandSchema),
        band_5: Schema.optionalKey(ApRadioBandSchema),
      }),
    ).annotate({
      description:
        'overwrites for a specific model. If a band is specified, it will shadow the default. The property key is the model name (e.g. "AP63")',
    }),
  ),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.String.annotate({ description: 'The name of the RF template' }),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  scanning_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether scanning radio is enabled' }),
  ),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
}).annotate({ description: 'RF Template' })

export type RftemplateSchema = Schema.Schema.Type<typeof RftemplateSchema>

export const RrmBandSchema = Schema.Struct({
  bandwidth: Schema.optionalKey(
    Schema.Literals([20, 40, 80, 160]).annotate({ description: 'proposed bandwidth' }),
  ),
  channel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'proposed channel' }),
  ),
  curr_bandwidht: Schema.optionalKey(
    Schema.Literals([20, 40, 80, 160]).annotate({ description: 'current bandwidth' }),
  ),
  curr_channel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'current channel' }),
  ),
  curr_power: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'current tx power' }),
  ),
  curr_usage: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'current radio band' }),
  ),
  power: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'proposed tx power' }),
  ),
  usage: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'proposed radio band' }),
  ),
}).annotate({ description: '' })

export type RrmBandSchema = Schema.Schema.Type<typeof RrmBandSchema>

export const RrmBandMetricSchema = Schema.Struct({
  cochannel_neighbors: Schema.Number.annotate({
    description: 'average number of co-channel neighbors',
  }),
  density: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ).annotate({
    description:
      'defined by how APs can hear from one and another, 0 - 1 (everyone can hear everyone)',
  }),
  neighbors: Schema.Number.annotate({ description: 'average number of neighbors' }),
  noise: Schema.Number.annotate({ description: 'average noise in dBm' }),
}).annotate({ description: '' })

export type RrmBandMetricSchema = Schema.Schema.Type<typeof RrmBandMetricSchema>

export const RrmSchema = Schema.Struct({
  band_24: Schema.Record(Schema.String, RrmBandSchema).annotate({
    description: 'proposal on band 2.4G, key is ap_id, value is the proposal',
  }),
  band_24_metric: RrmBandMetricSchema,
  band_5: Schema.Record(Schema.String, RrmBandSchema).annotate({
    description: 'proposal on band 5G, key is ap_id, value is the proposal',
  }),
  band_5_metric: RrmBandMetricSchema,
  band_6: Schema.optionalKey(
    Schema.Record(Schema.String, RrmBandSchema).annotate({
      description: 'proposal on band 6G, key is ap_id, value is the proposal',
    }),
  ),
  band_6_metric: Schema.optionalKey(RrmBandMetricSchema),
  rftemplate: RftemplateSchema,
  rftemplate_id: Schema.String.check(Schema.isUUID()),
  rftemplate_name: Schema.String,
  status: Schema.Literals(['unknown', 'updating', 'ready']),
  timestamp: Schema.Number.annotate({ description: 'time where the status was updated' }),
}).annotate({ description: 'RRM' })

export type RrmSchema = Schema.Schema.Type<typeof RrmSchema>

export const RssizoneSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  devices: Schema.Array(
    Schema.Struct({
      device_id: Schema.String.check(Schema.isUUID()),
      rssi: Schema.Number.check(Schema.isInt()).annotate({ description: 'RSSI threshold' }),
    }),
  )
    .check(Schema.isUnique())
    .annotate({
      description: 'List of devices and the respective RSSI values to be considered in the zone',
    }),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the zone' })),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
}).annotate({ description: 'RSSI Zone' })

export type RssizoneSchema = Schema.Schema.Type<typeof RssizoneSchema>

export const SdkinviteSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  expire_time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.String.annotate({ description: 'name, will show up in mobile' }),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  quota: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'number of time this invite can be used',
    }),
  ),
  quota_limited: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether quota limiting is enabled',
  }),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
}).annotate({ description: 'SDK invite' })

export type SdkinviteSchema = Schema.Schema.Type<typeof SdkinviteSchema>

export const SdktemplateSchema = Schema.Struct({
  bg_image: Schema.optionalKey(Schema.String),
  btn_flr_bgcolor: Schema.optionalKey(Schema.String),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'whether this is the default template when there are multiple templates',
    }),
  ),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  header_txt: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.String.annotate({ description: 'name for identification purpose' }),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  search_txtcolor: Schema.optionalKey(Schema.String),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  welcome_msg: Schema.optionalKey(Schema.String),
}).annotate({ description: 'SDK Template' })

export type SdktemplateSchema = Schema.Schema.Type<typeof SdktemplateSchema>

export const WlanAirwatchSchema = Schema.Struct({
  api_key: Schema.optionalKey(Schema.String.annotate({ description: 'API Key' })),
  console_url: Schema.optionalKey(Schema.String.annotate({ description: 'console URL' })),
  enabled: Schema.optionalKey(Schema.Boolean),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'password' })),
  username: Schema.optionalKey(Schema.String.annotate({ description: 'username' })),
}).annotate({ description: 'airwatch wlan settings' })

export type WlanAirwatchSchema = Schema.Schema.Type<typeof WlanAirwatchSchema>

export const WlanAppQosSchema = Schema.Struct({
  apps: Schema.optionalKey(
    Schema.Struct({
      'skype-business-video': Schema.optionalKey(
        Schema.Struct({
          dscp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          dst_subnet: Schema.optionalKey(Schema.String),
          src_subnet: Schema.optionalKey(Schema.String),
        }),
      ),
      'skype-business-voice': Schema.optionalKey(
        Schema.Struct({ dscp: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  others: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        dscp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        dst_subnet: Schema.optionalKey(Schema.String),
        port_ranges: Schema.optionalKey(Schema.String),
        protocol: Schema.optionalKey(Schema.String),
        src_subnet: Schema.optionalKey(Schema.String),
      }),
    ).check(Schema.isMinLength(1), Schema.isUnique()),
  ),
}).annotate({ description: 'app qos wlan settings' })

export type WlanAppQosSchema = Schema.Schema.Type<typeof WlanAppQosSchema>

export const WlanAuthSchema = Schema.Struct({
  anticlog_threshold: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(16),
    Schema.isLessThanOrEqualTo(32),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(16)))
    .annotate({ description: 'SAE anti-clogging token threshold' }),
  eap_reauth: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to trigger EAP reauth when the session ends',
  }),
  enable_mac_auth: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to enable MAC Auth, uses the same auth_servers',
  }),
  key_idx: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(4),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'when type=wep' }),
  keys: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description:
        'when type=wep, four 10-character or 26-character hex string, null can be used. All keys, if provided, have to be in the same length',
    }),
  ),
  multi_psk_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to only use multi_psk',
  }),
  owe: Schema.optionalKey(Schema.String),
  pairwise: Schema.Array(Schema.NullOr(Schema.String))
    .pipe(Schema.withDecodingDefault(Effect.succeed(['wpa2-ccmp'])))
    .annotate({
      description:
        'when type=psk / eap, one or more of wpa2-ccmp / wpa1-tkip / wpa1-ccmp / wpa2-tkip',
    }),
  private_wlan: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'whether private wlan is enabled. only applicable to multi_psk mode',
    }),
  ),
  psk: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 8, {
          expected: 'a string of at least 8 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    ).annotate({ description: 'when type=psk, 8-64 characters, or 64 hex characters' }),
  ),
  type: Schema.Literals(['open', 'psk', 'wep', 'eap', 'psk-tkip', 'psk-wpa2-tkip']).pipe(
    Schema.withDecodingDefault(Effect.succeed('open')),
  ),
  wep_as_secondary_auth: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'enable WEP as secondary auth' }),
  ),
}).annotate({ description: 'authentication wlan settings' })

export type WlanAuthSchema = Schema.Schema.Type<typeof WlanAuthSchema>

export const WlanBonjourSchema = Schema.Struct({
  additional_vlan_ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'additional VLAN IDs (on the LAN side or from other WLANs) should we be forwarding bonjour queries/responses',
  }),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'whether to enable bonjour for this WLAN. Once enabled, limit_bcast is assumed true, allow_mdns is assumed false',
  }),
  services: Schema.Record(
    Schema.String,
    Schema.Struct({
      disable_local: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'whether to prevent wireless clients to discover bonjour devices on the same WLAN',
      }),
      radius_groups: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'optional, if the service is further restricted for certain RADIUS groups',
        }),
      ),
      scope: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'how bonjour services should be discovered for the same WLAN, same_site (default) / same_map / same_ap',
        }),
      ),
    }),
  ).annotate({ description: 'what services are allowed' }),
}).annotate({ description: 'bonjour gateway wlan settings' })

export type WlanBonjourSchema = Schema.Schema.Type<typeof WlanBonjourSchema>

export const WlanCiscoCwaSchema = Schema.Struct({
  allowed_hostnames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'list of hostnames without http(s):// (matched by substring)',
    }),
  ),
  allowed_subnets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'list of CIDRs' }),
  ),
  blocked_subnets: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['192.168.0.0/16'] })).annotate({
      description: 'list of blocked CIDRs',
    }),
  ),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({
  description:
    'Cisco CWA (central web authentication) required RADIUS with COA in order to work. See CWA: https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine/115732-central-web-auth-00.html\n',
})

export type WlanCiscoCwaSchema = Schema.Schema.Type<typeof WlanCiscoCwaSchema>

export const WlanHotspot20Schema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether to enable hotspot 2.0 config' }),
  ),
  operators: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'list of operators to support, options: att, google, tmobile, charter, boingo, hughes_systique, single_digits, global_reach',
    }),
  ),
  venue_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'venue name, default is site name' }),
  ),
}).annotate({ description: 'hostspot 2.0 wlan settings' })

export type WlanHotspot20Schema = Schema.Schema.Type<typeof WlanHotspot20Schema>

export const WlanPortalSchema = Schema.Struct({
  amazon_client_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'amazon OAuth2 client id. This is optional. If not provided, it will use a default one.',
    }),
  ),
  amazon_client_secret: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'amazon OAuth2 client secret. If amazon_client_id was provided, provide a correspoinding value. Else leave blank.',
    }),
  ),
  amazon_email_domains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
    }),
  ),
  amazon_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether amazon is enabled as a login method' }),
  ),
  auth: Schema.NullOr(Schema.Literals(['none', 'email', 'external', 'sso']))
    .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
    .annotate({ description: 'authentication scheme' }),
  azure_client_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'azure active directory app client id' }),
  ),
  azure_client_secret: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'azure active directory app client secret',
    }),
  ),
  azure_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'whether Azure Active Directory is enabled as a login method',
    }),
  ),
  azure_tenant_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'azure active directory tenant id.' }),
  ),
  broadnet_password: Schema.optionalKey(
    Schema.String.annotate({ description: 'when `sms_provider`==`broadnet`' }),
  ),
  broadnet_sid: Schema.optionalKey(
    Schema.String.annotate({ description: 'when `sms_provider`==`broadnet`' }),
  ),
  broadnet_user_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'when `sms_provider`==`broadnet`' }),
  ),
  bypass_when_cloud_down: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'whether to bypass the guest portal when cloud not reachable (and apply the default policies)',
  }),
  clickatell_api_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'when `sms_provider`==`clickatell`' }),
  ),
  cross_site: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'whether to allow guest to roam between sites of same org without reauthentication',
  }),
  email_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'whether email (access code verification) is enabled as a login method',
    }),
  ),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether guest portal is enabled',
  }),
  expire: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1440))).annotate({
    description: 'how long to remain authorized, in minutes',
  }),
  external_portal_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'external portal URL (e.g. https://host/url) where we can append our query parameters to',
    }),
  ),
  facebook_client_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'facebook OAuth2 app id. This is optional. If not provided, it will use a default one.',
    }),
  ),
  facebook_client_secret: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'facebook OAuth2 app secret. If facebook_client_id was provided, provide a correspoinding value. Else leave blank.',
    }),
  ),
  facebook_email_domains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
    }),
  ),
  facebook_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether facebook is enabled as a login method' }),
  ),
  forward: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to forward the user to another URL after authorized',
  }),
  forward_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'the URL to forward the user to' }),
  ),
  google_client_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Google OAuth2 app id. This is optional. If not provided, it will use a default one.',
    }),
  ),
  google_client_secret: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Google OAuth2 app secret. If google_client_id was provided, provide a correspoinding value. Else leave blank.',
    }),
  ),
  google_email_domains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
    }),
  ),
  google_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether google is enabled as login method' }),
  ),
  gupshup_password: Schema.optionalKey(
    Schema.String.annotate({ description: 'when `sms_provider`==`gupshup`' }),
  ),
  gupshup_userid: Schema.optionalKey(
    Schema.String.annotate({ description: 'when `sms_provider`==`gupshup`' }),
  ),
  microsoft_client_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'microsoft 365 OAuth2 client id. This is optional. If not provided, it will use a default one.',
    }),
  ),
  microsoft_client_secret: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'microsoft 365 OAuth2 client secret. If microsoft_client_id was provided, provide a correspoinding value. Else leave blank.',
    }),
  ),
  microsoft_email_domains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
    }),
  ),
  microsoft_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether microsoft 365 is enabled as a login method' }),
  ),
  passphrase_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether password is enabled' }),
  ),
  password: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'passphrase' }),
  ),
  portal_allowed_hostnames: Schema.optionalKey(
    Schema.String.annotate({
      description: 'list of hostnames without http(s):// (matched by substring)',
    }),
  ),
  portal_allowed_subnets: Schema.optionalKey(
    Schema.String.annotate({ description: 'list of CIDRs' }),
  ),
  portal_api_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'api secret (auto-generated) that can be used to sign guest authorization requests',
    }),
  ),
  portal_denied_hostnames: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
    }),
  ),
  portal_image: Schema.optionalKey(
    Schema.String.annotate({ description: 'Url of portal background image' }),
  ),
  portal_sso_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'for SAML, this is used as the ACS URL' }),
  ),
  predefined_sponsors_enabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'whether to show list of sponsor emails mentioned in `sponsors` object as a dropdown. If both `sponsor_notify_all` and `predefined_sponsors_enabled` are false, behaviour is acc to `sponsor_email_domains\\',
  }),
  privacy: Schema.optionalKey(Schema.Boolean),
  puzzel_password: Schema.optionalKey(
    Schema.String.annotate({ description: 'when `sms_provider`==`puzzel`' }),
  ),
  puzzel_service_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'when `sms_provider`==`puzzel`' }),
  ),
  puzzel_username: Schema.optionalKey(
    Schema.String.annotate({ description: 'when `sms_provider`==`puzzel`' }),
  ),
  smsMessageFormat: Schema.optionalKey(Schema.String),
  sms_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether sms is enabled as a login method' }),
  ),
  sms_provider: Schema.Literals([
    'manual',
    'twilio',
    'broadnet',
    'clickatell',
    'puzzel',
    'gupshup',
    'telstra',
  ]).pipe(Schema.withDecodingDefault(Effect.succeed('manual'))),
  sponsor_auto_approve: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'if `sponsor_auto_approve`==`false' }),
  sponsor_email_domains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'list of domain allowed for sponsor email. Required if `sponsor_enabled` is `true` and `sponsors` is empty.',
    }),
  ),
  sponsor_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether sponsor is enabled' }),
  ),
  sponsor_link_validity_duration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'how long to remain valid sponsored guest request approve/deny link received in email, in minutes.',
    }),
  ),
  sponsor_notify_all: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'whether to notify all sponsors that are mentioned in `sponsors` object. Both `sponsor_notify_all` and `predefined_sponsors_enabled` should be true in order to notify sponsors. If true, email sent to 10 sponsors in no particular order.',
  }),
  sponsors: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'object of allowed sponsors email with name. Required if `sponsor_enabled` is `true` and `sponsor_email_domains` is empty.',
    }),
  ),
  sso_default_role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
    }),
  ),
  sso_forced_role: Schema.optionalKey(Schema.String),
  sso_idp_cert: Schema.optionalKey(
    Schema.String.annotate({ description: 'IDP Cert (used to verify the signed response)' }),
  ),
  sso_idp_sign_algo: Schema.optionalKey(
    Schema.String.annotate({ description: 'signing algorithm for SAML Assertion' }),
  ),
  sso_idp_sso_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'IDP Single-Sign-On URL' }),
  ),
  sso_issuer: Schema.optionalKey(Schema.String.annotate({ description: 'IDP issuer URL' })),
  sso_nameid_format: Schema.Literals(['email', 'unspecified']).pipe(
    Schema.withDecodingDefault(Effect.succeed('email')),
  ),
  telstra_client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'when `sms_provider`==`telstra`, Client ID provided by Telstra',
    }),
  ),
  telstra_client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'when `sms_provider`==`telstra`, Client secret provided by Telstra',
    }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Url of portal background image thumbnail' }),
  ),
  twilio_auth_token: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'when `sms_provider`==`twilio`, Auth token account with twilio account',
    }),
  ),
  twilio_phone_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'when `sms_provider`==`twilio`, Twilio phone number associated with the account. See example for accepted format.',
    }),
  ),
  twilio_sid: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'when `sms_provider`==`twilio`, Account SID provided by Twilio',
    }),
  ),
}).annotate({ description: 'portal wlan settings' })

export type WlanPortalSchema = Schema.Schema.Type<typeof WlanPortalSchema>

export const WlanDataratesSchema = Schema.Struct({
  ht: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'MCS bitmasks for 4 streams (16-bit for each stream, MCS0 is least significant bit), e.g. 00ff 00f0 001f limits HT rates to MCS 0-7 for 1 stream, MCS 4-7 for 2 stream (i.e. MCS 12-15), MCS 1-5 for 3 stream (i.e. MCS 16-20)',
    }),
  ),
  legacy: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'list of supported rates (IE=1) and extended supported rates (IE=50) for custom template, append ‘b’ at the end to indicate a rate being basic/mandatory. If `template`==`custom` is configured and legacy does not define at least one basic rate, it will use `no-legacy` default values',
    }),
  ),
  min_rssi: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Minimum RSSI for client to connect, 0 means not enforcing',
    }),
  ),
  template: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '* `no-legacy`: no 11b\n* `compatible`: all, like before, default setting that Broadcom/Atheros used\n* `legacy-only`: disable 802.11n and 802.11ac \n* `high-density`: no 11b, no low rates\n* `custom`: user defined',
    }),
  ),
  vht: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'MCS bitmasks for 4 streams (16-bit for each stream, MCS0 is least significant bit), e.g. 03ff 01ff 00ff limits VHT rates to MCS 0-9 for 1 stream, MCS 0-8 for 2 streams, and MCS 0-7 for 3 streams.',
    }),
  ),
}).annotate({ description: 'data rates wlan settings' })

export type WlanDataratesSchema = Schema.Schema.Type<typeof WlanDataratesSchema>

export const WlanSchema = Schema.Struct({
  acct_interim_interval: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(65535),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
    }),
  acct_servers: Schema.optionalKey(
    Schema.Array(AcctServerSchema).annotate({
      description:
        'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
    }),
  ),
  airwatch: Schema.optionalKey(WlanAirwatchSchema),
  allow_ipv6_ndp: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'only applicable when limit_bcast==true, which allows or disallows ipv6 Neighbor Discovery packets to go through',
  }),
  allow_mdns: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'only applicable when limit_bcast==true, which allows mDNS / Bonjour packets to go through',
  }),
  allow_ssdp: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'only applicable when `limit_bcast`==`tru`e, which allows SSDP',
  }),
  ap_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
      description: 'list of device ids',
    }),
  ),
  app_limit: Schema.optionalKey(
    Schema.Struct({
      apps: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'map from app key to bandwidth in kbps. app key defined in Get Application List',
        }),
      ),
      enabled: Schema.optionalKey(Schema.Boolean),
      wxtag_ids: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'map from wxtag_id of Hostname Wxlan Tags to bandwidth in kbps',
        }),
      ),
    }).annotate({ description: 'bandwidth limiting for apps (applies to up/down)' }),
  ),
  app_qos: Schema.optionalKey(WlanAppQosSchema),
  apply_to: Schema.optionalKey(Schema.NullOr(Schema.Literals(['site', 'wxtags', 'aps']))),
  arp_filter: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to enable smart arp filter',
  }),
  auth: Schema.optionalKey(WlanAuthSchema),
  auth_server_selection: Schema.NullOr(Schema.Literals(['ordered', 'unordered']))
    .pipe(Schema.withDecodingDefault(Effect.succeed('ordered')))
    .annotate({
      description: 'When ordered, AP will prefer and go back to the first server if possible',
    }),
  auth_servers: Schema.optionalKey(
    Schema.Array(AuthServerSchema).annotate({
      description:
        'list of RADIUS authentication servers, at least one is needed if `auth type`==`eap`, order matters where the first one is treated as primary',
    }),
  ),
  auth_servers_nas_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'optional, up to 48 bytes, will be dynamically generated if not provided. used only for authentication servers',
    }),
  ),
  auth_servers_nas_ip: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'optional, NAS-IP-ADDRESS to use' }),
  ),
  auth_servers_retries: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({ description: 'radius auth session retries' }),
  auth_servers_timeout: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
    .annotate({ description: 'radius auth session timeout' }),
  band: Schema.optionalKey(
    Schema.String.annotate({
      description: '`band` is deprecated and kept for backward compability. Use bands instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  band_steer: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to enable band_steering, this works only when band==both',
  }),
  band_steer_force_band5: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'force dual-band capable client to connect to 5G' }),
  bands: Schema.Array(Schema.Literals(['24', '5', '6']))
    .pipe(Schema.withDecodingDefault(Effect.succeed(['24', '5'])))
    .annotate({ description: 'list of radios that the wlan should apply to' }),
  block_blacklist_clients: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'whether to block the clients in the blacklist (up to first 256 macs)',
    }),
  ),
  bonjour: Schema.optionalKey(WlanBonjourSchema),
  cisco_cwa: Schema.optionalKey(WlanCiscoCwaSchema),
  client_limit_down: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'kbps' }),
  ),
  client_limit_down_enabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'if downlink limiting per-client is enabled' }),
  client_limit_up: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'kbps' }),
  ),
  client_limit_up_enabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'if uplink limiting per-client is enabled' }),
  coa_servers: Schema.optionalKey(
    Schema.NullOr(Schema.Array(CoaServerSchema)).annotate({
      description: 'list of COA (change of authorization) servers, optional',
    }),
  ),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  disable_11ax: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'some old WLAN drivers may not be compatible',
  }),
  disable_ht_vht_rates: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'to disable ht or vht rates' }),
  disable_uapsd: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to disable U-APSD',
  }),
  disable_v1_roam_notify: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ description: 'disable sending v2 roam notification messages' }),
  disable_v2_roam_notify: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'disable sending v2 roam notification messages' }),
  disable_wmm: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to disable WMM',
  }),
  dns_server_rewrite: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        enabled: Schema.optionalKey(Schema.Boolean),
        radius_groups: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'map between radius_group and the desired DNS server (IPv4 only)',
          }),
        ),
      }),
    ).annotate({
      description:
        'for radius_group-based DNS server (rewrite DNS request depending on the Group RADIUS server returns)',
    }),
  ),
  dtim: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(2))),
  dynamic_psk: Schema.NullOr(
    Schema.Struct({
      default_psk: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 8, {
            expected: 'a string of at least 8 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 63, {
            expected: 'a string of at most 63 characters',
          }),
        ).annotate({
          description: 'default PSK to use if cloud WLC is not available, 8-63 characters',
        }),
      ),
      default_vlan_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
      enabled: Schema.optionalKey(Schema.Boolean),
      source: Schema.Literals(['radius', 'cloud_psks']).pipe(
        Schema.withDecodingDefault(Effect.succeed('radius')),
      ),
      vlan_ids: Schema.optionalKey(
        Schema.Array(
          Schema.NullOr(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(4094),
            ),
          ),
        ),
      ),
    }),
  ).annotate({
    description:
      'for dynamic PSK where we get per-user PSK from Radius\ndynamic_psk allows PSK to be selected at runtime depending on context (wlan/site/user/...) thus following configurations are assumed (currently)\n- PSK will come from RADIUS server\n- AP sends client MAC as username ans password (i.e. `enable_mac_auth` is assumed)\n- AP sends BSSID:SSID as Caller-Station-ID\n- `auth_servers` is required\n- PSK will come from cloud WLC if source is cloud_psks\n- default_psk will be used if cloud WLC is not available\n- `multi_psk_only` and `psk` is ignored\n- `pairwise` can only be wpa2-ccmp (for now, wpa3 support on the roadmap)',
  }),
  dynamic_vlan: Schema.NullOr(
    Schema.Struct({
      default_vlan_id: Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(4094),
        ),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(999)))
        .annotate({ description: 'vlan_id to use when there’s no match from RADIUS' }),
      enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'whether to enable dynamic vlan',
      }),
      local_vlan_ids: Schema.optionalKey(
        Schema.Array(
          Schema.NullOr(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(4094),
            ),
          ),
        ).annotate({ description: 'vlan_ids to be locally bridged' }),
      ),
      type: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['standard', 'airespace-interface-name'])).annotate({
          description:
            'standard (using Tunnel-Private-Group-ID, widely supported), airespace-interface-name (Airespace/Cisco)',
        }),
      ),
      vlans: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'map between vlan_id (as string) to airespace interface names (comma-separated) or null for stndard mapping',
        }),
      ),
    }),
  ).annotate({ description: 'for 802.1x' }),
  enable_local_keycaching: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'enable AP-AP keycaching via multicast' }),
  enable_wireless_bridging: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'whether to enable wireless bridging, which allows more broadcast packets to go through\n(allows forwarding of DHCP response to client not associated with the AP)',
    }),
  ),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'if this wlan is enabled',
  }),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  hide_ssid: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to hide SSID in beacon',
  }),
  hostname_ie: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'include hostname inside IE in AP beacons / probe responses',
  }),
  hotspot20: Schema.optionalKey(WlanHotspot20Schema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  interface: Schema.Literals([
    'all',
    'eth0',
    'eth1',
    'eth2',
    'eth3',
    'wxtunnel',
    'mxtunnel',
    'site_mxedge',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
    .annotate({ description: 'where this WLAN will be connected to' }),
  isolation: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to allow clients to talk to each other',
  }),
  l2_isolation: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'if isolation is enabled, whether to deny clients to talk to L2 on the LAN',
  }),
  legacy_overds: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'legacy devices requires the Over-DS (for Fast BSS Transition) bit set (while our chip doesn’t support it). Warning! Enabling this will cause problem for iOS devices.',
    }),
  ),
  limit_bcast: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'whether to limit broadcast packets going to wireless (i.e. only allow certain bcast packets to go through)',
  }),
  limit_probe_response: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'limit probe response base on some heuristic rules' }),
  ),
  max_idletime: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(60),
    Schema.isLessThanOrEqualTo(86400),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1800)))
    .annotate({ description: 'max idle time in seconds' }),
  mist_nac: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'when enabled:\n* `auth_servers` is ignored\n* `acct_servers` is ignored\n* `auth_servers_*` are ignored\n* `coa_servers` is ignored\n* `radsec` is ignored',
        }),
      ),
    }),
  ),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  msp_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  mxtunnel: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'when `interface`=`site_medge`, the definition of the Mist Tunnels (key is the name)',
    }),
  ),
  mxtunnel_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'when `interface`=`mxtunnel`, id of the Mist Tunnel',
    }),
  ),
  mxtunnel_name: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('default')))
    .annotate({
      description:
        'when `interface`=`site_medge`, name of the mxtunnel that in mxtunnels under Site Setting',
    }),
  no_static_dns: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to only allow client to use DNS that we’ve learned from DHCP response',
  }),
  no_static_ip: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to only allow client that we’ve learned from DHCP exchange to talk',
  }),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  portal: Schema.optionalKey(WlanPortalSchema),
  portal_allowed_hostnames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'list of hostnames without http(s):// (matched by substring)',
    }),
  ),
  portal_allowed_subnets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'list of CIDRs' }),
  ),
  portal_api_secret: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'api secret (auto-generated) that can be used to sign guest authorization requests',
    }),
  ),
  portal_denied_hostnames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
    }),
  ),
  portal_image: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'Url of portal background image',
    }),
  ),
  portal_sso_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  portal_template_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'N.B portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
    }),
  ),
  qos: Schema.Struct({
    class: Schema.Literals(['background', 'best_effort', 'video', 'voice']).pipe(
      Schema.withDecodingDefault(Effect.succeed('best_effort')),
    ),
    overwrite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'whether to overwrite QoS',
    }),
  }),
  radsec: Schema.optionalKey(RadsecSchema),
  rateset: Schema.optionalKey(
    Schema.Struct({
      '5': Schema.optionalKey(WlanDataratesSchema),
      '24': Schema.optionalKey(WlanDataratesSchema),
    }),
  ),
  roam_mode: Schema.NullOr(Schema.Literals(['none', 'NONE', 'OKC', '11r'])).pipe(
    Schema.withDecodingDefault(Effect.succeed('none')),
  ),
  schedule: Schema.Struct({
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    hours: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'time ranges, the key is mon / tue / wed / thu / fri / sat / sun, the value is time range in “HH:MM-HH:MM” (24-hour format), the minimum resolution is 30 minute',
      }),
    ),
  }).annotate({ description: 'WLAN operating schedule, default is disabled' }),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  sle_excluded: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to exclude this WLAN from SLE metrics',
  }),
  ssid: Schema.String.annotate({ description: 'the name of the SSID' }),
  template_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  thumbnail: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'Url of portal background image thumbnail',
    }),
  ),
  use_eapol_v1: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'if `auth.type`==’eap’ or ‘psk’, should only be set for legacy client, such as pre-2004, 802.11b devices',
  }),
  vlan_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'if vlan tagging is enabled',
  }),
  vlan_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(4094),
      ),
    ),
  ),
  vlan_ids: Schema.optionalKey(
    Schema.Array(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(4094),
        ),
      ),
    ).annotate({ description: 'list of VLAN ids' }),
  ),
  vlan_pooling: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'vlan pooling allows AP to place client on different VLAN using a deterministic algorithm',
  }),
  wlan_limit_down: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'kbps' }),
  ),
  wlan_limit_down_enabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'if downlink limiting for whole wlan is enabled' }),
  wlan_limit_up: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'kbps' }),
  ),
  wlan_limit_up_enabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'if uplink limiting for whole wlan is enabled' }),
  wxtag_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
      description: 'list of wxtag_ids',
    }),
  ),
  wxtunnel_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'when `interface`=`wxtunnel`, id of the WXLAN Tunnel',
    }),
  ),
  wxtunnel_remote_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'when `interface`=`wxtunnel`, remote tunnel identifier',
    }),
  ),
}).annotate({
  description:
    'WLAN\n\n**Note**: portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
})

export type WlanSchema = Schema.Schema.Type<typeof WlanSchema>

export const SecpolicySchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  wlans: Schema.optionalKey(
    Schema.Array(WlanSchema).check(Schema.isMinLength(1), Schema.isUnique()),
  ),
}).annotate({
  description:
    'Security Policy is designed to audit / catch discripancies between “what’s intended to be running” versus “what’s actually running” in a network. Many big organizations have separated Security and IT team (for good reasons). Each site can be assigned a security policy. Whenever an AP is provisioned, the configuration will be checked against the security policy. Any violations will be flagged in Device Config History where you can search for the when and where the violation occurs.',
})

export type SecpolicySchema = Schema.Schema.Type<typeof SecpolicySchema>

export const ServiceSchema = Schema.Struct({
  addresses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'if `type`==`custom`, the subnets where the service resides (if more specific is required)',
    }),
  ),
  app_caetgories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'list of application categories are available through /api/v1/const/app_categories',
    }),
  ),
  apps: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'when `type`==`app`, comes from `/api/v1/const/apps`\nwhen `type`==`app_categories`, comes from `/api/v1/const/app_categories`',
    }),
  ),
  created_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(Schema.String),
  dscp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'when `traffic_type`==`custom`' }),
  ),
  failover_policy: Schema.Literals(['revertable', 'non-revertable']).pipe(
    Schema.withDecodingDefault(Effect.succeed('revertable')),
  ),
  hostnames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'if `type`==`custom`' }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  max_jitter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'when `traffic_type`==`custom`, for uplink selection',
    }),
  ),
  max_latency: Schema.optionalKey(
    Schema.String.annotate({ description: 'when `traffic_type`==`custom`, for uplink selection' }),
  ),
  max_loss: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'when `traffic_type`==`custom`, for uplink selection',
    }),
  ),
  modified_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  name: Schema.optionalKey(Schema.String),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  sle_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to enable measure SLE',
  }),
  specs: Schema.Array(
    Schema.Struct({
      port_range: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      protocol: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('any'))).annotate({
        description:
          '`https`/ `tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`.\n`protocol_number` is between 1-254',
      }),
    }),
  )
    .check(Schema.isUnique())
    .annotate({ description: 'when `type`==`addresses` or `type`==`hostnames`' }),
  traffic_class: Schema.Literals(['best_effort', 'high', 'medium', 'low'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('best_effort')))
    .annotate({ description: 'when `traffic_type`==`custom`' }),
  traffic_type: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('data_best_effort')),
  ).annotate({
    description:
      "values from `/api/v1/consts/traffic_types`\n* when `type`==`apps`, we'll choose traffic_type automatically\n* when `type`==`addresses` or `type`==`hostnames`, you can provide your own settings (optional)",
  }),
  type: Schema.Literals(['app', 'app_categories', 'custom']).pipe(
    Schema.withDecodingDefault(Effect.succeed('custom')),
  ),
  vpn_name: Schema.optionalKey(Schema.Literals(['addresses', 'apps', 'local', 'hostname'])),
}).annotate({ description: 'WIP' })

export type ServiceSchema = Schema.Schema.Type<typeof ServiceSchema>

export const ServicePolicySchema = Schema.Struct({
  action: Schema.Literals(['allow', 'deny']).pipe(
    Schema.withDecodingDefault(Effect.succeed('allow')),
  ),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.String,
  org_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  services: Schema.Array(Schema.String),
  tenants: Schema.Array(Schema.String),
}).annotate({ description: '' })

export type ServicePolicySchema = Schema.Schema.Type<typeof ServicePolicySchema>

export const SiteSchema = Schema.Struct({
  '': Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Site Template ID' }),
  ),
  address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'full address of the site',
      jsonSchemaExamples: ['1601 S. Deanza Blvd., Cupertino, CA, 95014'],
    }),
  ),
  alarmtemplate_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Alarm Template ID, this takes precedence over the Org-level alarmtemplate_id',
      jsonSchemaExamples: ['684dfc5c-fe77-2290-eb1d-ef3d677fe168'],
    }),
  ),
  aptemplate_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'AP Template ID, used by APs',
      jsonSchemaExamples: ['16bdf952-ade2-4491-80b0-85ce506c760b'],
    }),
  ),
  country_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'country code for the site (for AP config generation), in two-character',
      jsonSchemaExamples: ['US'],
    }),
  ),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  gatewaytemplate_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Gateway Template ID, used by gateways',
      jsonSchemaExamples: ['6f9b2e75-9b2f-b5ae-81e3-e14c76f1a90f'],
    }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  latlng: Schema.optionalKey(
    Schema.Struct({
      lat: Schema.optionalKey(
        Schema.Number.annotate({ description: 'latitude', jsonSchemaExamples: [37.295833] }),
      ),
      lng: Schema.optionalKey(
        Schema.Number.annotate({ description: 'longitude', jsonSchemaExamples: [-122.032946] }),
      ),
    }).annotate({ description: 'site location' }),
  ),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Mist Office'] }),
  networktemplate_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Network Template ID, this takes precedence over Site Settings',
      jsonSchemaExamples: ['12ae9bd2-e0ab-107b-72e8-a7a005565ec2'],
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'optional, any notes about the site' }),
  ),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  rftemplate_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'RF Template ID, this takes precedence over Site Settings',
      jsonSchemaExamples: ['bb8a9017-1e36-5d6c-6f2b-551abe8a76a2'],
    }),
  ),
  secpolicy_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'SecPolicy ID',
      jsonSchemaExamples: ['3bcd0beb-5d0a-4cbd-92c1-14aea91e98ef'],
    }),
  ),
  sitegroup_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description: 'sitegroups this site belongs to',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timezone the site is at',
      jsonSchemaExamples: ['America/Los_Angeles'],
    }),
  ),
}).annotate({ description: 'Site' })

export type SiteSchema = Schema.Schema.Type<typeof SiteSchema>

export const SiteAutoUpgradeSchema = Schema.Struct({
  custom_versions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'custom versions for different models. The property key is the model name (e.g. "AP41")',
    }),
  ),
  day_of_week: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['any', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun', ''])),
  ),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'whether auto upgrade should happen (Note that Mist may auto-upgrade if the version is not supported)',
  }),
  time_of_day: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'any / HH:MM (24-hour format), upgrade will happen within up to 1-hour from this time',
    }),
  ),
  version: Schema.Literals(['beta', 'stable', 'custom'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('stable')))
    .annotate({ description: 'desired version' }),
}).annotate({ description: 'Auto Upgrade Settings' })

export type SiteAutoUpgradeSchema = Schema.Schema.Type<typeof SiteAutoUpgradeSchema>

export const SiteEngagementSchema = Schema.Struct({
  dwell_tag_names: Schema.Struct({
    bounce: Schema.String,
    engaged: Schema.String,
    passerby: Schema.String,
    stationed: Schema.String,
  }),
  dwell_tags: Schema.optionalKey(
    Schema.Struct({
      bounce: Schema.optionalKey(Schema.NullOr(Schema.String)),
      engaged: Schema.optionalKey(Schema.NullOr(Schema.String)),
      passerby: Schema.optionalKey(Schema.NullOr(Schema.String)),
      stationed: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }).annotate({
      description:
        'add tags to visits within the duration (in seconds), available tags (passerby, bounce, engaged, stationed)',
    }),
  ),
  hours: Schema.optionalKey(
    Schema.Struct({
      fri: Schema.optionalKey(Schema.String),
      mon: Schema.optionalKey(Schema.String),
      sta: Schema.optionalKey(Schema.String),
      sun: Schema.optionalKey(Schema.String),
      thu: Schema.optionalKey(Schema.String),
      tue: Schema.optionalKey(Schema.String),
      wed: Schema.optionalKey(Schema.String),
    }).annotate({
      description:
        'hours of operation filter, the available days (mon, tue, wed, thu, fri, sat, sun). \n\n**Note**: If the dow is not defined then it’s treated as 00:00-23:59.',
    }),
  ),
  max_dwell: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(68400))
    .pipe(Schema.withDecodingDefault(Effect.succeed(43200)))
    .annotate({ description: 'max time, default is 43200(12h), max is 68400 (18h)' }),
  min_dwell: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'min time',
    }),
  ),
}).annotate({
  description:
    '**Note**: if hours does not exist, it’s treated as everyday of the week, 00:00-23:59. Currently we don’t allow multiple ranges for the same day\n\n**Note**: default values for `dwell_tags`: passerby (1,300) bounce (301, 14400) engaged (14401, 28800) stationed (28801, 42000)\n\n**Note**: default values for `dwell_tag_names`: passerby = “Passerby”, bounce = “Visitor”, engaged = “Associates”, stationed = “Assets”',
})

export type SiteEngagementSchema = Schema.Schema.Type<typeof SiteEngagementSchema>

export const SiteGatewaySchema = Schema.Struct({
  admin_sshkeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'for SSR only, as direct root access is not allowed',
    }),
  ),
  app_probing: Schema.Struct({
    apps: Schema.optionalKey(Schema.Array(Schema.String)),
    custom_apps: Schema.Array(
      Schema.Struct({
        app_type: Schema.optionalKey(Schema.String),
        hostname: Schema.optionalKey(Schema.Array(Schema.String)),
        name: Schema.optionalKey(Schema.String),
        protocol: Schema.Literals(['http', 'tcp', 'udp']).pipe(
          Schema.withDecodingDefault(Effect.succeed('http')),
        ),
      }),
    ),
    enabled: Schema.optionalKey(Schema.Boolean),
  }),
  app_usage: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'consumes uplink bandwidth, requires WA license' }),
  ),
  config_revert_timer: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(30),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
    .annotate({ description: 'he rollback timer for commit confirmed' }),
  probe_hosts: Schema.optionalKey(Schema.Array(Schema.String)),
  root_password: Schema.optionalKey(Schema.String.annotate({ description: 'for SRX only' })),
  security_log_source_address: Schema.optionalKey(Schema.String),
  security_log_source_interface: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Gateway Site settings' })

export type SiteGatewaySchema = Schema.Schema.Type<typeof SiteGatewaySchema>

export const SiteMxtunnelSchema = Schema.Struct({
  ap_subnets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'list of subnets where we allow AP to establish Mist Tunnels from',
    }),
  ),
  clusters: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        tunterm_hosts: Schema.optionalKey(Schema.Array(Schema.String)),
      }),
    ).annotate({ description: 'for AP, how to connect to tunterm or radsecproxy' }),
  ),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  hello_interval: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(300),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(60)))
    .annotate({
      description:
        'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries',
    }),
  hello_retries: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(2),
    Schema.isLessThanOrEqualTo(30),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(7))),
  hosts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
    }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  mtu: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1500),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU' }),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  protocol: Schema.optionalKey(Schema.Literals(['udp', 'ip'])),
  radsec: Schema.optionalKey(
    Schema.Struct({
      acct_servers: Schema.optionalKey(Schema.Array(AcctServerSchema)),
      auth_servers: Schema.optionalKey(Schema.Array(AuthServerSchema)),
      enabled: Schema.optionalKey(Schema.Boolean),
      use_mxedge: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  vlan_ids: Schema.optionalKey(
    Schema.Array(Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String])).annotate({
      description: 'list of vlan_ids that will be use',
    }),
  ),
}).annotate({ description: 'Site MxTunnel' })

export type SiteMxtunnelSchema = Schema.Schema.Type<typeof SiteMxtunnelSchema>

export const SiteOccupancyAnalyticsSchema = Schema.Struct({
  assets_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'indicate whether named BLE assets should be included in the zone occupancy calculation',
  }),
  clients_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'indicate whether connected WiFi clients should be included in the zone occupancy calculation',
  }),
  min_duration: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(3000)))
    .annotate({ description: 'minimum duration' }),
  sdkclients_enabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'indicate whether SDK clients should be included in the zone occupancy calculation',
  }),
  unconnected_clients_enabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'indicate whether unconnected WiFi clients should be included in the zone occupancy calculation',
  }),
}).annotate({ description: 'Occupancy Analytics settings' })

export type SiteOccupancyAnalyticsSchema = Schema.Schema.Type<typeof SiteOccupancyAnalyticsSchema>

export const SiteRogueSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether or not rogue detection is enabled' }),
  ),
  honeypot_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether or not honeypot detection is enabled' }),
  ),
  min_duration: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(59))
    .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
    .annotate({ description: 'minimum duration for a bssid to be considered rogue' }),
  min_rssi: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-85))
    .pipe(Schema.withDecodingDefault(Effect.succeed(-80)))
    .annotate({
      description: 'minimum RSSI for an AP to be considered rogue (ignoring APs that’s far away)',
    }),
  whitelisted_bssids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'list of BSSIDs to whitelist. Ex: "cc-:8e-:6f-:d4-:bf-:16", "cc-8e-6f-d4-bf-16", "cc-73-*", "cc:82:*"',
    }),
  ),
  whitelisted_ssids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'list of SSIDs to whitelist' }),
  ),
}).annotate({ description: 'Rogue site settings' })

export type SiteRogueSchema = Schema.Schema.Type<typeof SiteRogueSchema>

export const SiteSsrSchema = Schema.Struct({
  conductor_hosts: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['"1.1.1.1", "2.2.2.2"'] })),
  ),
  disable_stats: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type SiteSsrSchema = Schema.Schema.Type<typeof SiteSsrSchema>

export const SiteSwitchSchema = Schema.Struct({
  ap_affinity_threshold: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
    .annotate({
      description:
        'ap_affinity_threshold ap_affinity_threshold can be added as a field under site/setting. By default this value is set to 12. If the field is set in both site/setting and org/setting, the value from site/setting will be used.',
    }),
  config_revert_timer: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(30),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
    .annotate({ description: 'the rollback timer for commit confirmed' }),
  dhcp_option_fqdn: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    { description: 'Enable to provide the FQDN with DHCP option 81' },
  ),
  mxedge_proxy_host: Schema.optionalKey(Schema.String),
  mxedge_proxy_port: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(2222)),
  ),
  protect_re: Schema.Struct({
    allowed_services: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['["snmp", "icmp"]'] })).annotate({
        description: "optionally, services we'll allow",
      }),
    ),
    custom: Schema.Array(
      Schema.Struct({
        port_range: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 6553, {
              expected: 'a string of at most 6553 characters',
            }),
          ).annotate({ description: 'matched dst port, `0` means any' }),
        ),
        protocol: Schema.Literals(['tcp', 'udp', 'icmp', 'any']).pipe(
          Schema.withDecodingDefault(Effect.succeed('any')),
        ),
        subnets: Schema.optionalKey(Schema.Array(Schema.String)),
      }),
    ),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'when enabled, all traffic that is not essential to our operation will be dropped\ne.g. ntp / dns / traffic to mist will be allowed by default',
      }),
    ),
    trusted_hosts: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['["10.242.3.0/24"]'] })).annotate({
        description:
          "when `enabled`==`true`, all traffic that is not essential to our operation will be dropped (e.g. if dhcpd is enabled, we'll make sure it works)",
      }),
    ),
  }).annotate({ description: 'restrict inbound-traffic to host  (draft)' }),
  root_password: Schema.optionalKey(Schema.String),
  use_mxedge_proxy: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'to use mxedge as proxy' }),
  ),
}).annotate({ description: 'Switch site settings' })

export type SiteSwitchSchema = Schema.Schema.Type<typeof SiteSwitchSchema>

export const SiteWidsSchema = Schema.Struct({
  repeated_auth_failures: Schema.optionalKey(
    Schema.Struct({
      duration: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'window where a trigger will be detected and action to be taken (in seconds)',
        }),
      ),
      threshold: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'count of events to trigger' }),
      ),
    }),
  ),
}).annotate({ description: 'WIDS site settings' })

export type SiteWidsSchema = Schema.Schema.Type<typeof SiteWidsSchema>

export const SiteWifiSchema = Schema.Struct({
  cisco_enabled: Schema.optionalKey(Schema.Boolean),
  disable_11k: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to disable 11k',
  }),
  disable_radios_when_power_constrained: Schema.optionalKey(Schema.Boolean),
  enable_arp_spoof_check: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'when proxy_arp is enabled, check for arp spoofing.' }),
  enable_channel_144: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'whether to enable channel 144 (some older clients may not support it)',
  }),
  enable_shared_radio_scanning: Schema.optionalKey(Schema.Boolean),
  enable_vna: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'enable Virtual Network Assistant (using SUB-VNA license)',
  }),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'enable WIFI feature (using SUB-MAN license)',
  }),
  locate_connected: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    { description: 'whether to locate connected clients' },
  ),
  locate_unconnected: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'whether to locate unconnected clients' }),
  mesh_allow_dfs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'whether to allow Mesh to use DFS channels. For DFS channels, Remote Mesh AP would have to do CAC when scanning for new Base AP, which is slow and will distrupt the connection. If roaming is desired, keep it disabled.',
  }),
  mesh_enable_crm: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'used to enable/disable CRM' }),
  ),
  mesh_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to enable Mesh feature for the site',
  }),
  mesh_psk: Schema.optionalKey(
    Schema.String.annotate({
      description: 'optional passphrase of mesh networking, default is generated randomly',
    }),
  ),
  mesh_ssid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'optional ssid of mesh networking, default is based on site_id',
    }),
  ),
  proxy_arp: Schema.optionalKey(
    Schema.Literals(['default', 'enabled', 'disabled']).annotate({
      description: 'default / enabled / disabled',
    }),
  ),
}).annotate({ description: 'Wi-Fi site settings' })

export type SiteWifiSchema = Schema.Schema.Type<typeof SiteWifiSchema>

export const SiteZoneOccupancyAlertSchema = Schema.Struct({
  email_notifiers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'list of email addresses to send email notifications when the alert threshold is reached',
    }),
  ),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'indicate whether zone occupancy alert is enabled for the site',
  }),
  threshold: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(30),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
    .annotate({
      description:
        'sending zone-occupancy-alert webhook message only if a zone stays non-compliant (i.e. actual occupancy > occupancy_limit) for a minimum duration specified in the threshold, in minutes',
    }),
}).annotate({ description: 'Zone Occupancy alert site settings' })

export type SiteZoneOccupancyAlertSchema = Schema.Schema.Type<typeof SiteZoneOccupancyAlertSchema>

export const SiteSettingSchema = Schema.Struct({
  additional_config_cmds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'additional CLI commands to append to the generated switches config ',
    }),
  ),
  analytic: Schema.Struct({
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'enable Advanced Analytic feature (using SUB-ANA license)',
    }),
  }),
  ap_matching: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(Schema.Boolean),
      rules: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            match_model: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            port_config: Schema.optionalKey(
              Schema.Record(Schema.String, ApPortConfigSchema).annotate({
                description: 'The property key is the interface(s) (e.g. "eth1,eth2")',
              }),
            ),
          }),
        ),
      ),
    }),
  ),
  ap_port_config: Schema.optionalKey(
    Schema.Struct({
      model_specific: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Record(Schema.String, ApPortConfigSchema).annotate({
            description: 'the property key is the interface(s) (e.g. "eth1,eth2")',
          }),
        ).annotate({ description: 'the property key is the AP model (e.g "AP32")' }),
      ),
    }),
  ),
  auto_placement: Schema.optionalKey(
    Schema.Struct({
      orientation: Schema.optionalKey(Schema.Number),
      x: Schema.optionalKey(Schema.Number),
      y: Schema.optionalKey(Schema.Number),
    }).annotate({
      description: "if we're able to determine its x/y/orientation, this will be populated",
    }),
  ),
  auto_preemption: Schema.optionalKey(AutoPreemptionSchema),
  auto_upgrade: Schema.optionalKey(SiteAutoUpgradeSchema),
  blacklist_url: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  ble_config: Schema.optionalKey(ApBleSchema),
  config_auto_revert: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'whether to enable ap auto config revert' }),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  device_updown_threshold: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(30),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'sending AP_DISCONNECTED event in device-updowns only if AP_CONNECTED is not seen within the threshold, in minutes',
    }),
  dns_servers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'list of NTP servers' }),
  ),
  dns_suffix: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'list of NTP servers' }),
  ),
  enable_channel_144: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'whether to enable channel 144 (some older clients may not support it)',
  }),
  engagement: Schema.optionalKey(SiteEngagementSchema),
  evpn_options: Schema.optionalKey(JunosEvpnOptionsSchema),
  flags: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'name/val pair objects for location engine to use',
    }),
  ),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  gateway_additional_config_cmds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'additional CLI commands to append to the generated config for gateways\n\n**Note**: no check is done',
    }),
  ),
  gateway_mgmt: Schema.optionalKey(SiteGatewaySchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  led: Schema.optionalKey(ApLedSchema),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  mxedge: Schema.optionalKey(
    Schema.Struct({
      mist_das: Schema.optionalKey(MxedgeDasSchema),
      radsec: Schema.optionalKey(MxclusterRadsecSchema),
    }).annotate({ description: 'site mist edges form a cluster of radsecproxy servers' }),
  ),
  mxedge_mgmt: Schema.optionalKey(MxedgeMgmtSchema),
  mxtunnels: Schema.optionalKey(SiteMxtunnelSchema),
  networks: Schema.optionalKey(
    Schema.Record(Schema.String, JunosNetworksSchema).annotate({
      description: 'the property key is the network name',
    }),
  ),
  ntp_servers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'list of NTP servers' }),
  ),
  occupancy: Schema.optionalKey(SiteOccupancyAnalyticsSchema),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  ospf_areas: Schema.optionalKey(
    Schema.Record(Schema.String, JunosOspfAreasSchema).annotate({
      description: 'the property key is the OSPF area',
    }),
  ),
  persist_config_on_device: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'whether to store the config on AP' }),
  port_usages: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({ dynamic: Schema.optionalKey(JunosPortUsagesDynamicSchema) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['dynamic'].includes(key) ||
              Schema.is(Schema.toEncoded(JunosPortUsagesSchema))(value),
          ),
        ),
      )
      .annotate({ description: 'the property key is the port usage name' }),
  ),
  proxy: Schema.optionalKey(
    Schema.Struct({ url: Schema.optionalKey(Schema.String) }).annotate({
      description: 'Proxy Configuration for APs and Site Edges to talk to Mist',
    }),
  ),
  radio_config: Schema.optionalKey(ApRadioSchema),
  radius_config: Schema.optionalKey(JunosRadiusConfigSchema),
  remote_syslog: Schema.optionalKey(RemoteSyslogSchema),
  report_gatt: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'whether AP should periodically connect to BLE devices and report GATT device info (device name, manufacturer name, serial number, battery %, temperature, humidity)',
  }),
  rogue: Schema.optionalKey(SiteRogueSchema),
  rtsa: Schema.Struct({
    app_waking: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    disable_dead_reckoning: Schema.optionalKey(Schema.Boolean),
    disable_pressure_sensor: Schema.optionalKey(Schema.Boolean),
    enabled: Schema.optionalKey(Schema.Boolean),
    track_asset: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'asset tracking related' }),
    ),
  }).annotate({ description: 'managed mobility' }),
  simple_alert: Schema.optionalKey(SimpleAlertSchema),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  skyatp: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(Schema.Boolean),
      send_ip_mac_mapping: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  srx_app: Schema.Struct({
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  }),
  ssh_keys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'when limit_ssh_access = true in Org Setting, list of SSH public keys provided by Mist Support to install onto APs (see Org:Setting)',
    }),
  ),
  ssr: Schema.optionalKey(SiteSsrSchema),
  status_portal: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(Schema.Boolean),
      hostnames: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  switch_matching: Schema.Struct({
    additional_config_cmds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'additional CLI commands to append if this rule matches\nNOTE: no check is done',
      }),
    ),
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    rules: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          additionalProperty: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Property key is `match_name[x:y]`, where x and y are the first and the last characters of the string to match. Value is the string to match.',
            }),
          ),
          match_model: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          port_config: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Struct({ usage: Schema.optionalKey(Schema.String) }),
            ).annotate({
              description:
                'Object key is a comma separated list of interface names or interface ranges (e.g. ge-0/0/0, ge-0/0/0-5)',
            }),
          ),
        }),
      ),
    ),
  }),
  switch_mgmt: Schema.optionalKey(SiteSwitchSchema),
  track_anonymous_devices: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'whether to track anonymous BLE assets (requires ‘track_asset’ enabled)',
  }),
  tunterm_monitoring: Schema.optionalKey(Schema.Array(SiteTuntermMonitoringSchema)),
  tunterm_monitoring_disabled: Schema.optionalKey(Schema.Boolean),
  vars: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({ description: 'the property key is the var name' }),
    ),
  ),
  vna: Schema.Struct({
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'enable Virtual Network Assistant (using SUB-VNA license). This applied to AP / Switch / Gateway',
    }),
  }),
  vrf_instances: Schema.optionalKey(
    Schema.Record(Schema.String, JunosVrfInstanceSchema).annotate({
      description: 'the property key is the network name',
    }),
  ),
  vrrp_groups: Schema.optionalKey(
    Schema.Record(Schema.String, JunosVrrpGroupSchema).annotate({
      description: 'the property key is the vrrp group',
    }),
  ),
  wan_vna: Schema.Struct({
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  }),
  watched_station_url: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  whitelist_url: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  wids: Schema.optionalKey(SiteWidsSchema),
  wifi: Schema.optionalKey(SiteWifiSchema),
  wired_vna: Schema.Struct({
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  }),
  zone_occupancy_alert: Schema.optionalKey(SiteZoneOccupancyAlertSchema),
}).annotate({ description: 'Site Settings' })

export type SiteSettingSchema = Schema.Schema.Type<typeof SiteSettingSchema>

export const SitegroupSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.String,
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  site_ids: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
}).annotate({ description: 'Sites Group' })

export type SitegroupSchema = Schema.Schema.Type<typeof SitegroupSchema>

export const SitetemplateSchema = Schema.Struct({
  auto_upgrade: Schema.optionalKey(
    Schema.Struct({
      day_of_week: Schema.optionalKey(Schema.String),
      enabled: Schema.optionalKey(Schema.Boolean),
      time_of_day: Schema.optionalKey(Schema.String),
      version: Schema.optionalKey(Schema.String),
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  vars: Schema.optionalKey(
    Schema.Struct({
      SSID_STR: Schema.optionalKey(Schema.String),
      VLAN_ID: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type SitetemplateSchema = Schema.Schema.Type<typeof SitetemplateSchema>

export const SleClassifierSummarySchema = Schema.Struct({
  classifier: Schema.Struct({
    impact: Schema.Struct({ num_aps: Schema.Number, num_users: Schema.Number }),
    interval: Schema.Number,
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    samples: Schema.Struct({
      degraded: Schema.Array(Schema.Number),
      duration: Schema.Array(Schema.Number),
      total: Schema.Array(Schema.Number),
    }),
    x_label: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    y_label: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  }),
  end: Schema.Number,
  failures: Schema.Array(Schema.Struct({})),
  impact: Schema.Struct({
    num_aps: Schema.Number,
    num_users: Schema.Number,
    total_aps: Schema.Number,
    total_users: Schema.Number,
  }),
  metric: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  start: Schema.Number,
}).annotate({ description: '' })

export type SleClassifierSummarySchema = Schema.Schema.Type<typeof SleClassifierSummarySchema>

export const SleHistogramSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      range: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.Number))),
      value: Schema.Number,
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
  end: Schema.Number,
  metric: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  start: Schema.Number,
  x_label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  y_label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
}).annotate({ description: '' })

export type SleHistogramSchema = Schema.Schema.Type<typeof SleHistogramSchema>

export const SleImpactSummarySchema = Schema.Struct({
  ap: Schema.Array(
    Schema.Struct({
      ap_mac: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      degraded: Schema.Number,
      duration: Schema.Number,
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      total: Schema.Number,
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
  band: Schema.Array(
    Schema.Struct({
      band: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      degraded: Schema.Number,
      duration: Schema.Number,
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      total: Schema.Number,
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
  classifier: Schema.String,
  device_os: Schema.Array(
    Schema.Struct({
      degraded: Schema.Number,
      device_os: Schema.String,
      duration: Schema.Number,
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      total: Schema.Number,
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
  device_type: Schema.Array(
    Schema.Struct({
      degraded: Schema.Number,
      device_type: Schema.String,
      duration: Schema.Number,
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      total: Schema.Number,
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
  end: Schema.Number,
  failure: Schema.String,
  metric: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  start: Schema.Number,
  wlan: Schema.Array(
    Schema.Struct({
      degraded: Schema.Number,
      duration: Schema.Number,
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      total: Schema.Number,
      wlan_id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
}).annotate({ description: '' })

export type SleImpactSummarySchema = Schema.Schema.Type<typeof SleImpactSummarySchema>

export const SleImpactedApplicationsSchema = Schema.Struct({
  apps: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        app: Schema.optionalKey(Schema.String),
        degraded: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        duration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        name: Schema.optionalKey(Schema.String),
        threshold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
  classifier: Schema.optionalKey(Schema.String),
  end: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  failure: Schema.optionalKey(Schema.String),
  limit: Schema.optionalKey(Schema.String),
  metric: Schema.optionalKey(Schema.String),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type SleImpactedApplicationsSchema = Schema.Schema.Type<typeof SleImpactedApplicationsSchema>

export const SleImpactedApsSchema = Schema.Struct({
  aps: Schema.Array(
    Schema.Struct({
      ap_mac: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      degraded: Schema.Number,
      duration: Schema.Number,
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      total: Schema.Number,
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
  classifier: Schema.String,
  end: Schema.Number,
  failure: Schema.String,
  limit: Schema.Number,
  metric: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  page: Schema.Number,
  start: Schema.Number,
  total_count: Schema.Number,
}).annotate({ description: '' })

export type SleImpactedApsSchema = Schema.Schema.Type<typeof SleImpactedApsSchema>

export const SleImpactedChassisSchema = Schema.Struct({
  chassis: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        chassis: Schema.optionalKey(Schema.String),
        degraded: Schema.optionalKey(Schema.Number),
        duration: Schema.optionalKey(Schema.Number),
        role: Schema.optionalKey(Schema.String),
        switch_mac: Schema.optionalKey(Schema.String),
        switch_name: Schema.optionalKey(Schema.String),
        total: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  classifier: Schema.optionalKey(Schema.String),
  end: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  failure: Schema.optionalKey(Schema.String),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  metric: Schema.optionalKey(Schema.String),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type SleImpactedChassisSchema = Schema.Schema.Type<typeof SleImpactedChassisSchema>

export const SleImpactedClientsSchema = Schema.Struct({
  classifier: Schema.optionalKey(Schema.String),
  clients: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        degraded: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        duration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        mac: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
        switches: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              interfaces: Schema.optionalKey(Schema.Array(Schema.String)),
              switch_mac: Schema.optionalKey(Schema.String),
              switch_name: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
        total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
  end: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  failure: Schema.optionalKey(Schema.String),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  metric: Schema.optionalKey(Schema.String),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type SleImpactedClientsSchema = Schema.Schema.Type<typeof SleImpactedClientsSchema>

export const SleImpactedGatewaysSchema = Schema.Struct({
  classifier: Schema.optionalKey(Schema.String),
  end: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  failure: Schema.optionalKey(Schema.String),
  gateways: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        degraded: Schema.optionalKey(Schema.Number),
        duration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        gateway_mac: Schema.optionalKey(Schema.String),
        gateway_model: Schema.optionalKey(Schema.String),
        gateway_version: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
        total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  metric: Schema.optionalKey(Schema.String),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type SleImpactedGatewaysSchema = Schema.Schema.Type<typeof SleImpactedGatewaysSchema>

export const SleImpactedInterfacesSchema = Schema.Struct({
  classifier: Schema.optionalKey(Schema.String),
  end: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  failure: Schema.optionalKey(Schema.String),
  interfaces: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        degraded: Schema.optionalKey(Schema.Number),
        duration: Schema.optionalKey(Schema.Number),
        interface_name: Schema.optionalKey(Schema.String),
        switch_mac: Schema.optionalKey(Schema.String),
        switch_name: Schema.optionalKey(Schema.String),
        total: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  metric: Schema.optionalKey(Schema.String),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type SleImpactedInterfacesSchema = Schema.Schema.Type<typeof SleImpactedInterfacesSchema>

export const SleImpactedSwitchesSchema = Schema.Struct({
  classifier: Schema.optionalKey(Schema.String),
  end: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  failure: Schema.optionalKey(Schema.String),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  metric: Schema.optionalKey(Schema.String),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  switches: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        degraded: Schema.optionalKey(Schema.Number),
        duration: Schema.optionalKey(Schema.Number),
        interface: Schema.optionalKey(Schema.Array(Schema.String)),
        name: Schema.optionalKey(Schema.String),
        switch_mac: Schema.optionalKey(Schema.String),
        switch_model: Schema.optionalKey(Schema.String),
        switch_version: Schema.optionalKey(Schema.String),
        total: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type SleImpactedSwitchesSchema = Schema.Schema.Type<typeof SleImpactedSwitchesSchema>

export const SleImpactedUsersSchema = Schema.Struct({
  classifier: Schema.String,
  end: Schema.Number,
  failure: Schema.String,
  limit: Schema.Number,
  metric: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  page: Schema.Number,
  start: Schema.Number,
  total_count: Schema.Number,
  users: Schema.Array(
    Schema.Struct({
      ap_mac: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      ap_name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      degraded: Schema.Number,
      device_os: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      device_type: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      duration: Schema.Number,
      mac: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      ssid: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      total: Schema.Number,
      wlan_id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
}).annotate({ description: '' })

export type SleImpactedUsersSchema = Schema.Schema.Type<typeof SleImpactedUsersSchema>

export const SleSummarySchema = Schema.Struct({
  classifiers: Schema.Array(
    Schema.Struct({
      impact: Schema.optionalKey(
        Schema.Struct({
          num_aps: Schema.Number,
          num_users: Schema.Number,
          total_aps: Schema.Number,
          total_users: Schema.Number,
        }),
      ),
      interval: Schema.Number,
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      samples: Schema.optionalKey(
        Schema.Struct({
          degraded: Schema.Array(Schema.Number),
          duration: Schema.Array(Schema.Number),
          total: Schema.Array(Schema.Number),
        }),
      ),
      x_label: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      y_label: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
  end: Schema.Number,
  events: Schema.Array(Schema.Struct({})),
  impact: Schema.Struct({
    num_aps: Schema.Number,
    num_users: Schema.Number,
    total_aps: Schema.Number,
    total_users: Schema.Number,
  }),
  sle: Schema.Struct({
    interval: Schema.Number,
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    samples: Schema.Struct({
      degraded: Schema.Array(Schema.Number),
      total: Schema.Array(Schema.Number),
      value: Schema.Array(Schema.Number),
    }),
    x_label: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    y_label: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  }),
  start: Schema.Number,
}).annotate({ description: '' })

export type SleSummarySchema = Schema.Schema.Type<typeof SleSummarySchema>

export const SleThresholdSchema = Schema.Struct({
  default: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  direction: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  maximum: Schema.optionalKey(Schema.Number),
  metric: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  minimum: Schema.optionalKey(Schema.Number),
  threshold: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  units: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ description: '' })

export type SleThresholdSchema = Schema.Schema.Type<typeof SleThresholdSchema>

export const SsoSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  custom_logout_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'optional, a URL we will redirect the user after user logout from Mist (for some IdP which supports a custom logout URL that is different from SP-initiated SLO process)',
    }),
  ),
  default_role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
    }),
  ),
  domain: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  idp_cert: Schema.optionalKey(
    Schema.String.annotate({
      description: 'if `idp_type`==`saml`. IDP Cert (used to verify the signed response)',
    }),
  ),
  idp_sign_algo: Schema.optionalKey(
    Schema.String.annotate({
      description: 'if `idp_type`==`saml`. Signing algorithm for SAML Assertion',
    }),
  ),
  idp_sso_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'IDP Single-Sign-On URL' }),
  ),
  idp_type: Schema.Literals(['saml', 'ldap', 'oauth']).pipe(
    Schema.withDecodingDefault(Effect.succeed('saml')),
  ),
  ignore_unmatched_roles: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'ignore any unmatched roles provided in assertion. By default, an assertion is treated as invalid for any unmatched role',
    }),
  ),
  issuer: Schema.optionalKey(
    Schema.String.annotate({ description: 'if `idp_type`==`saml`. IDP issuer URL' }),
  ),
  ldap_base_dn: Schema.optionalKey(
    Schema.String.annotate({ description: 'if `idp_type`==`ldap`' }),
  ),
  ldap_bind_dn: Schema.optionalKey(
    Schema.String.annotate({ description: 'if `idp_type`==`ldap`' }),
  ),
  ldap_bind_password: Schema.optionalKey(
    Schema.String.annotate({ description: 'if `idp_type`==`ldap`' }),
  ),
  ldap_certs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'if `idp_type`==`ldap`' }),
  ),
  ldap_client_cert: Schema.optionalKey(
    Schema.String.annotate({ description: 'if `idp_type`==`ldap`' }),
  ),
  ldap_client_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'if `idp_type`==`ldap`' }),
  ),
  ldap_group_attr: Schema.optionalKey(
    Schema.String.annotate({ description: 'if `idp_type`==`ldap`' }),
  ),
  ldap_group_dn: Schema.optionalKey(
    Schema.String.annotate({ description: 'if `ldap_type`==`custom`' }),
  ),
  ldap_group_filter: Schema.optionalKey(
    Schema.String.annotate({ description: 'if `ldap_type`==`custom`' }),
  ),
  ldap_server_hosts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'if `idp_type`==`ldap`' }),
  ),
  ldap_type: Schema.Literals(['ad', 'okta', 'custom'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('ad')))
    .annotate({ description: 'if `idp_type`==`ldap`' }),
  ldap_user_filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '* if `ldap_type`==`ad`: "(CN=%s)"\n* if `ldap_type`==`okta`: "(uid=%s)"\n* if `ldap_type`==`custom`',
    }),
  ),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  msp_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  name: Schema.String.annotate({ description: 'name' }),
  nameid_format: Schema.Literals(['email', 'unspecified'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('email')))
    .annotate({ description: 'if `idp_type`==`saml`' }),
  oauth_cc_client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'if `oauth_type`==`okta`, Client Credentials',
      jsonSchemaExamples: ['e60da615-7def-4c5a-8196-43675f45e174'],
    }),
  ),
  oauth_cc_client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'if `oauth_type`==`okta`, oauth_cc_client_secret is RSA private key, of the form "-----BEGIN RSA PRIVATE KEY--...."',
      jsonSchemaExamples: ['akL8Q~5kWFMVFYl4TFZ3fi~7cMdyDONi6cj01cpH'],
    }),
  ),
  oauth_discovery_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'if `idp_type`==`oauth`' }),
  ),
  oauth_ropc_client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ropc = Resource Owner Password Credentials',
      jsonSchemaExamples: ['9ce04c97-b5b1-4ec8-af17-f5ed42d2daf7'],
    }),
  ),
  oauth_ropc_secret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'oauth_ropc_client_secret can be empty if oauth_type is azure',
      jsonSchemaExamples: ['blM9R~6kWFMVFYl4TFZ3fi~8cMdyDONi6cj01dqI'],
    }),
  ),
  oauth_tenant_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'if `oauth_type`==`okta`, oauth_tenant_id',
      jsonSchemaExamples: ['dev-88336535'],
    }),
  ),
  oauth_type: Schema.Literals(['azure', 'okta']).pipe(
    Schema.withDecodingDefault(Effect.succeed('azure')),
  ),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  role_attr_extraction: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'optional, custom role attribute parsing scheme\n\nSupported Role Parsing Schemes\n<table><tr><th>Name</th><th>Scheme</th></tr><tr><td>cn</td><td><ul><li>The expected role attribute format in SAML Assertion is “CN=cn,OU=ou1,OU=ou2,…”</li><li>CN (the key) is case insensitive and exactly 1 CN is expected (or the entire entry will be ignored)</li><li>E.g. if role attribute is “CN=cn,OU=ou1,OU=ou2” then parsed role value is “cn”</li></ul></td></tr></table>',
    }),
  ),
  role_attr_from: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('role'))).annotate({
    description: ' name of the attribute in SAML Assertion to extract role from',
  }),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  type: Schema.optionalKey(Schema.String),
}).annotate({ description: 'SSO' })

export type SsoSchema = Schema.Schema.Type<typeof SsoSchema>

export const SsoroleSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  msp_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  name: Schema.String,
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  privileges: Schema.Array(PrivilegesSchema).check(Schema.isMinLength(1), Schema.isUnique()),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
}).annotate({ description: 'SSO Role response' })

export type SsoroleSchema = Schema.Schema.Type<typeof SsoroleSchema>

export const SsrUpgradeResponseSchema = Schema.Struct({
  channel: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  counts: Schema.Struct({
    failed: Schema.Number.check(Schema.isInt()),
    queued: Schema.Number.check(Schema.isInt()),
    success: Schema.Number.check(Schema.isInt()),
    upgrading: Schema.Number.check(Schema.isInt()),
  }),
  device_type: Schema.String,
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  status: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  strategy: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  versions: Schema.Struct({}),
}).annotate({ description: '' })

export type SsrUpgradeResponseSchema = Schema.Schema.Type<typeof SsrUpgradeResponseSchema>

export const StatsAssetSchema = Schema.Struct({
  battery_voltage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'battery voltage, in mV' }),
  ),
  eddystone_uid_instance: Schema.optionalKey(Schema.String),
  eddystone_uid_namespace: Schema.optionalKey(Schema.String),
  eddystone_url_url: Schema.optionalKey(Schema.String),
  ibeacon_major: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ibeacon_minor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ibeacon_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  last_seen: Schema.optionalKey(Schema.Number.annotate({ description: 'last seen timestamp' })),
  mac: Schema.String.annotate({ description: 'bluetooth MAC' }),
  map_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'map where the device belongs to',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'name / label of the device' })),
  rssizones: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        since: Schema.optionalKey(Schema.Number),
      }),
    ).annotate({ description: 'only send this for individual asset stat' }),
  ),
  x: Schema.optionalKey(Schema.Number.annotate({ description: 'x in pixel' })),
  y: Schema.optionalKey(Schema.Number.annotate({ description: 'y in pixel' })),
  zones: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        since: Schema.optionalKey(Schema.Number),
      }),
    ).annotate({ description: 'only send this for individual asset stat' }),
  ),
}).annotate({ description: 'Asset statistics' })

export type StatsAssetSchema = Schema.Schema.Type<typeof StatsAssetSchema>

export const StatsBeaconSchema = Schema.Array(
  Schema.Struct({
    battery_voltage: Schema.optionalKey(
      Schema.Number.annotate({ description: 'battery voltage, in mV' }),
    ),
    eddystone_instance: Schema.optionalKey(Schema.String),
    eddystone_namespace: Schema.optionalKey(Schema.String),
    last_seen: Schema.Number,
    mac: Schema.String,
    map_id: Schema.String.check(Schema.isUUID()),
    name: Schema.String,
    power: Schema.Number.check(Schema.isInt()),
    type: Schema.String,
    x: Schema.Number,
    y: Schema.Number,
  }),
)
  .check(Schema.isMinLength(1), Schema.isUnique())
  .annotate({ description: 'Beacon statistics' })

export type StatsBeaconSchema = Schema.Schema.Type<typeof StatsBeaconSchema>

export const StatsBgpSchema = Schema.Struct({
  for_overlay: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'if this is created for overlay' }),
  ),
  local_as: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'AS' })),
  mac: Schema.optionalKey(Schema.String.annotate({ description: 'router mac address' })),
  neighbor: Schema.optionalKey(Schema.String),
  neighbor_as: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  neighbor_mac: Schema.optionalKey(
    Schema.String.annotate({ description: "if it's another device in the same org" }),
  ),
  org_id: Schema.optionalKey(Schema.String.annotate({ description: 'router org ID' })),
  rx_pkts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rx_routes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of received routes' }),
  ),
  site_id: Schema.optionalKey(Schema.String.annotate({ description: 'router site ID' })),
  state: Schema.optionalKey(
    Schema.Literals(['idle', 'connect', 'active', 'open_sent', 'open_config', 'established']),
  ),
  timestamp: Schema.optionalKey(Schema.Number),
  tx_pkts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tx_routes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  up: Schema.optionalKey(Schema.Boolean),
  uptime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  vrf_name: Schema.optionalKey(Schema.String),
})

export type StatsBgpSchema = Schema.Schema.Type<typeof StatsBgpSchema>

export const StatsCallSchema = Schema.Struct({
  app: Schema.optionalKey(Schema.String),
  audio_quality: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  end_time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  mac: Schema.optionalKey(Schema.String),
  meeting_id: Schema.optionalKey(Schema.String),
  org_id: Schema.optionalKey(Schema.String),
  rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  screen_share_quality: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  site_id: Schema.optionalKey(Schema.String),
  start_time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  video_quality: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type StatsCallSchema = Schema.Schema.Type<typeof StatsCallSchema>

export const StatsClientSchema = Schema.Struct({
  _ttl: Schema.Number.annotate({ description: 'TTL of the validity of the stat' }),
  accuracy: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'estimated clinet location accuracy, in meter',
    }),
  ),
  airespace_ifname: Schema.optionalKey(Schema.String),
  airwatch: Schema.optionalKey(
    Schema.Struct({ authorized: Schema.Boolean }).annotate({
      description: 'information if airwatch enabled',
    }),
  ),
  ap_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'AP ID the client is connected to',
  }),
  ap_mac: Schema.String.annotate({ description: 'AP the client is connected to' }),
  band: Schema.Literals(['24', '5']),
  channel: Schema.Number.check(Schema.isInt()).annotate({ description: 'current channel' }),
  dual_band: Schema.Boolean.annotate({
    description:
      'whether the client is dual-band capable (determined by whether we’ve seen probe requests from both bands)',
  }),
  family: Schema.String.annotate({
    description:
      'device family, through fingerprinting. iPod / Nexus Galaxy / Windows Mobile or CE …',
  }),
  guest: Schema.Struct({
    authorized: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'whether this guest is authorized',
    }),
    authorized_expiring_time: Schema.Number.annotate({
      description: 'when the guest authorization will expire',
    }),
    authorized_time: Schema.Number.annotate({ description: 'when the guest is authorized' }),
    company: Schema.String,
    email: Schema.String,
    field1: Schema.String,
    name: Schema.String,
  }).annotate({ description: 'information about this portal' }),
  hostname: Schema.String.annotate({ description: 'hostname that we learned from sniffing DHCP' }),
  idle_time: Schema.Number.annotate({
    description: 'how long, in seconds, has the client been idle (since the last RX packet)',
  }),
  ip: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
    ),
  ),
  ip6: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
      ),
    ),
  ),
  is_guest: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether this is a guest',
  }),
  key_mgmt: Schema.String.annotate({ description: 'e.g. WPA2-PSK/CCMP' }),
  last_seen: Schema.Number.annotate({ description: 'last seen timestamp' }),
  mac: Schema.String.annotate({ description: 'client mac' }),
  manufacture: Schema.String.annotate({
    description: 'device manufacture, through fingerprinting or OUI',
  }),
  map_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'estimated client location - map_id',
    }),
  ),
  model: Schema.String.annotate({
    description: 'device model, may be available if we can identify them',
  }),
  num_locating_aps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'number of APs used to locate this client',
    }),
  ),
  os: Schema.String.annotate({ description: 'device os, through fingerprinting' }),
  power_saving: Schema.Boolean.annotate({ description: 'if it’s currently in power-save mode' }),
  proto: Schema.Literals(['a', 'b', 'g', 'n', 'ac', 'ax']),
  psk_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'PSK id (if multi-psk is used)' }),
  ),
  rssi: Schema.Number.annotate({ description: 'signal strength' }),
  rx_bps: Schema.Number.annotate({
    description: 'rate of receiving traffic from the clients, bits/seconds, last known',
  }),
  rx_bytes: Schema.Number.annotate({
    description: 'amount of traffic received from client since client connects',
  }),
  rx_packets: Schema.Number.annotate({
    description: 'amount of traffic received from client since client connects',
  }),
  rx_rate: Schema.Number.annotate({ description: 'RX Rate, Mbps' }),
  rx_retries: Schema.Number.annotate({ description: 'amount of rx retries' }),
  snr: Schema.Number.annotate({ description: 'signal over noise' }),
  ssid: Schema.String.annotate({ description: 'SSID the client is connected to' }),
  tx_bps: Schema.Number.annotate({
    description: 'rate of transmitting traffic to the clients, bits/seconds, last known',
  }),
  tx_bytes: Schema.Number.annotate({
    description: 'amount of traffic sent to client since client connects',
  }),
  tx_packets: Schema.Number.annotate({
    description: 'amount of traffic sent to client since client connects',
  }),
  tx_rate: Schema.Number.annotate({ description: 'TX Rate, Mbps' }),
  tx_retries: Schema.Number.annotate({ description: 'amount of tx retries' }),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'client’s type, regular / vip / resource / blocked (if client object is created)',
    }),
  ),
  uptime: Schema.Number.annotate({
    description: 'how long, in seconds, has the client been connected',
  }),
  username: Schema.String.annotate({
    description: 'username that we learned from 802.1X exchange or Per-user PSK or User Portal',
  }),
  vlan_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'vlan id, could be empty (from older AP)',
    }),
  ),
  wlan_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'WLAN ID the client is connected to',
  }),
  x: Schema.optionalKey(
    Schema.Number.annotate({ description: 'estimated client location in pixels' }),
  ),
  x_m: Schema.optionalKey(
    Schema.Number.annotate({ description: 'estimated client location in meter' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.annotate({ description: 'estimated client location in pixels' }),
  ),
  y_m: Schema.optionalKey(
    Schema.Number.annotate({ description: 'estimated client location in meter' }),
  ),
}).annotate({ description: 'Client statistics' })

export type StatsClientSchema = Schema.Schema.Type<typeof StatsClientSchema>

export const StatsClientDetailSchema = Schema.Array(
  Schema.Struct({
    _ttl: Schema.Number.annotate({ description: 'TTL of the validity of the stat' }),
    accuracy: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'estimated client location accuracy, in meter',
      }),
    ),
    airespace_ifname: Schema.optionalKey(Schema.String),
    airwatch: Schema.optionalKey(
      Schema.Struct({ authorized: Schema.Boolean }).annotate({
        description: 'information if airwatch enabled',
      }),
    ),
    ap_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'AP ID the client is connected to',
    }),
    ap_mac: Schema.String.annotate({ description: 'AP the client is connected to' }),
    band: Schema.Literals(['24', '5']),
    channel: Schema.Number.check(Schema.isInt()).annotate({ description: 'current channel' }),
    dual_band: Schema.Boolean.annotate({
      description:
        'whether the client is dual-band capable (determined by whether we’ve seen probe requests from both bands)',
    }),
    family: Schema.String.annotate({
      description:
        'device family, through fingerprinting. iPod / Nexus Galaxy / Windows Mobile or CE …',
    }),
    guest: Schema.Struct({
      authorized: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'whether this guest is authorized',
      }),
      authorized_expiring_time: Schema.Number.annotate({
        description: 'when the guest authorization will expire',
      }),
      authorized_time: Schema.Number.annotate({ description: 'when the guest is authorized' }),
      company: Schema.String,
      email: Schema.String,
      field1: Schema.String,
      name: Schema.String,
    }).annotate({ description: 'information about this portal' }),
    hostname: Schema.String.annotate({
      description: 'hostname that we learned from sniffing DHCP',
    }),
    idle_time: Schema.Number.annotate({
      description: 'how long, in seconds, has the client been idle (since the last RX packet)',
    }),
    ip: Schema.String,
    is_guest: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'whether this is a guest',
    }),
    key_mgmt: Schema.String.annotate({ description: 'e.g. WPA2-PSK/CCMP' }),
    last_seen: Schema.Number.annotate({ description: 'last seen timestamp' }),
    mac: Schema.String.annotate({ description: 'client mac' }),
    manufacture: Schema.String.annotate({
      description: 'device manufacture, through fingerprinting or OUI',
    }),
    map_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'estimated client location - map_id',
      }),
    ),
    model: Schema.String.annotate({
      description: 'device model, may be available if we can identify them',
    }),
    num_locating_aps: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'number of APs used to locate this client',
      }),
    ),
    os: Schema.String.annotate({ description: 'device os, through fingerprinting' }),
    power_saving: Schema.Boolean.annotate({ description: 'if it’s currently in power-save mode' }),
    proto: Schema.Literals(['a', 'b', 'g', 'n', 'ac', 'ax']),
    psk_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'PSK id (if multi-psk is used)',
      }),
    ),
    rssi: Schema.Number.annotate({ description: 'signal strength' }),
    rssizones: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          since: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ).annotate({
        description: 'list of rssizone_id’s where client is in and since when (if known)',
      }),
    ),
    rx_bps: Schema.Number.annotate({
      description: 'rate of receiving traffic from the clients, bits/seconds, last known',
    }),
    rx_bytes: Schema.Number.annotate({
      description: 'amount of traffic received from client since client connects',
    }),
    rx_packets: Schema.Number.annotate({
      description: 'amount of traffic received from client since client connects',
    }),
    rx_rate: Schema.Number.annotate({ description: 'RX Rate, Mbps' }),
    rx_retries: Schema.Number.annotate({ description: 'amount of rx retries' }),
    snr: Schema.Number.annotate({ description: 'signal over noise' }),
    ssid: Schema.String.annotate({ description: 'SSID the client is connected to' }),
    tx_bps: Schema.Number.annotate({
      description: 'rate of transmitting traffic to the clients, bits/seconds, last known',
    }),
    tx_bytes: Schema.Number.annotate({
      description: 'amount of traffic sent to client since client connects',
    }),
    tx_packets: Schema.Number.annotate({
      description: 'amount of traffic sent to client since client connects',
    }),
    tx_rate: Schema.Number.annotate({ description: 'TX Rate, Mbps' }),
    tx_retries: Schema.Number.annotate({ description: 'amount of tx retries' }),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'client’s type, regular / vip / resource / blocked (if client object is created)',
      }),
    ),
    uptime: Schema.Number.annotate({
      description: 'how long, in seconds, has the client been connected',
    }),
    username: Schema.String.annotate({
      description: 'username that we learned from 802.1X exchange or Per-user PSK or User Portal',
    }),
    vbeacons: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          since: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ).annotate({
        description: 'list of beacon_id’s where the client is in and since when (if known)',
      }),
    ),
    vlan_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'vlan id, could be empty (from older AP)',
      }),
    ),
    wlan_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'WLAN ID the client is connected to',
    }),
    wxrule_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'current WxlanRule using for a Client or an authorized Guest (portal user). null if default rule is matched.',
      }),
    ),
    wxrule_usage: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          tag_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          usage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ).annotate({ description: 'current WxlanRule usage per tag_id' }),
    ),
    x: Schema.optionalKey(
      Schema.Number.annotate({ description: 'estimated clinet location in pixels' }),
    ),
    x_m: Schema.optionalKey(
      Schema.Number.annotate({ description: 'estimated client location in meter' }),
    ),
    y: Schema.optionalKey(
      Schema.Number.annotate({ description: 'estimated clinet location in pixels' }),
    ),
    y_m: Schema.optionalKey(
      Schema.Number.annotate({ description: 'estimated client location in meter' }),
    ),
    zones: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          since: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ).annotate({ description: 'list of zone_id’s where client is in and since when (if known)' }),
    ),
  }),
)
  .check(Schema.isMinLength(1), Schema.isUnique())
  .annotate({ description: 'Client statistics' })

export type StatsClientDetailSchema = Schema.Schema.Type<typeof StatsClientDetailSchema>

export const StatsClientWiredSchema = Schema.Struct({
  _id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  _ttl: Schema.optionalKey(
    Schema.Number.annotate({ description: 'TTL of the validity of the stat' }),
  ),
  auth_state: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'client authorization status' }),
  ),
  device_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Device ID the client is connected to' }),
  ),
  eth_port: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'port on AP where the wired client is connected' }),
  ),
  last_seen: Schema.optionalKey(
    Schema.Number.annotate({ description: 'time when last Tx/Rx observed' }),
  ),
  mac: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'client mac' }),
  rx_bytes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'amount of traffic sent to client since client connects',
    }),
  ),
  rx_pkts: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'amount of traffic sent to client since client connects',
    }),
  ),
  site_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  tx_bytes: Schema.optionalKey(
    Schema.Number.annotate({
      description: '\tamount of traffic received from client since client connects',
    }),
  ),
  tx_pkts: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'amount of traffic received from client since client connects',
    }),
  ),
  uptime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'how long, in seconds, has the client been connected' }),
  ),
  vlan_id: Schema.optionalKey(Schema.Number.annotate({ description: 'vlan id, could be empty' })),
}).annotate({ description: '' })

export type StatsClientWiredSchema = Schema.Schema.Type<typeof StatsClientWiredSchema>

export const StatsDeviceApSchema = Schema.Struct({
  ble_config: Schema.optionalKey(
    Schema.Struct({
      beacon_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      beacon_rate_model: Schema.optionalKey(Schema.String),
      beam_disabled: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
      power: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      power_mode: Schema.optionalKey(Schema.String),
    }),
  ),
  ble_stat: Schema.optionalKey(
    Schema.Struct({
      beacon_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      eddystone_uid_enabled: Schema.optionalKey(Schema.Boolean),
      eddystone_uid_freq_msec: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      eddystone_uid_instance: Schema.optionalKey(Schema.String),
      eddystone_uid_namespace: Schema.optionalKey(Schema.String),
      eddystone_url_enabled: Schema.optionalKey(Schema.Boolean),
      eddystone_url_freq_msec: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Frequency (msec) of data emmit by Eddystone-UID beacon',
        }),
      ),
      eddystone_url_url: Schema.optionalKey(Schema.String),
      ibeacon_enabled: Schema.optionalKey(Schema.Boolean),
      ibeacon_major: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      ibeacon_minor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      ibeacon_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      major: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      minors: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
      power: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      rx_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      rx_pkts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      tx_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      tx_pkts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      tx_resets: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'resets due to tx hung' }),
      ),
      uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    }),
  ),
  cert_expiry: Schema.optionalKey(Schema.Number),
  env_stat: Schema.optionalKey(
    Schema.Struct({
      accel_x: Schema.optionalKey(Schema.Number),
      accel_y: Schema.optionalKey(Schema.Number),
      accel_z: Schema.optionalKey(Schema.Number),
      ambient_temp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      attitude: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      cpu_temp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      humidity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      magne_x: Schema.optionalKey(Schema.Number),
      magne_y: Schema.optionalKey(Schema.Number),
      magne_z: Schema.optionalKey(Schema.Number),
      pressure: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      vcore_voltage: Schema.optionalKey(Schema.Number),
    }).annotate({
      description:
        'device environment, including CPU temperature, Ambient temperature, Humidity, Attitude, Pressure, Accelerometers, Magnetometers and vCore Voltage',
    }),
  ),
  ext_ip: Schema.optionalKey(Schema.String),
  fwupdate: Schema.optionalKey(
    Schema.Struct({
      progress: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      status: Schema.optionalKey(Schema.String),
      status_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  iot_stat: Schema.optionalKey(
    Schema.Struct({
      DI2: Schema.optionalKey(
        Schema.Struct({ value: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    }),
  ),
  ip: Schema.optionalKey(Schema.String),
  ip_config: Schema.optionalKey(
    Schema.Struct({
      dns: Schema.optionalKey(Schema.Array(Schema.String)),
      dns_suffix: Schema.optionalKey(Schema.Array(Schema.String)),
      gateway: Schema.optionalKey(Schema.String),
      ip: Schema.optionalKey(Schema.String),
      netmask: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  ip_stat: Schema.optionalKey(
    Schema.Struct({
      dns: Schema.optionalKey(Schema.Array(Schema.String)),
      dns_suffix: Schema.optionalKey(Schema.Array(Schema.String)),
      gateway: Schema.optionalKey(Schema.String),
      gateway6: Schema.optionalKey(Schema.String),
      ip: Schema.optionalKey(Schema.String),
      ip6: Schema.optionalKey(Schema.String),
      ips: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.annotate({ description: 'the property key is the VLAN name' }),
        ),
      ),
      netmask: Schema.optionalKey(Schema.String),
      netmask6: Schema.optionalKey(Schema.String),
    }),
  ),
  l2tp_stat: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        sessions: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              local_sid: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'remote sessions id (dynamically unless Tunnel is said to be static)',
                }),
              ),
              remote_id: Schema.optionalKey(
                Schema.String.annotate({ description: 'WxlanTunnel Remote ID (user-configured)' }),
              ),
              remote_sid: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'remote sessions id (dynamically unless Tunnel is said to be static)',
                }),
              ),
              state: Schema.optionalKey(Schema.String),
            }),
          )
            .check(Schema.isMinLength(1), Schema.isUnique())
            .annotate({ description: 'list of sessions' }),
        ),
        state: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'idle / wait-ctrl-reply / wait-ctrl-conn / established / established_with_sessions',
          }),
        ),
        uptime: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'uptime' }),
        ),
        wxtunnel_id: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({ description: 'WxlanTunnel ID' }),
        ),
      }).annotate({ description: 'the property key is the L2TP tunnel id' }),
    ).annotate({ description: 'l2tp tunnel status (key is the wxtunnel_id)' }),
  ),
  last_seen: Schema.optionalKey(Schema.Number.annotate({ description: 'last seen timestamp' })),
  last_trouble: Schema.optionalKey(
    Schema.Struct({ code: Schema.String, timestamp: Schema.Number.check(Schema.isInt()) }),
  ),
  led: Schema.optionalKey(
    Schema.Struct({
      brightness: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      enabled: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  lldp_stat: Schema.optionalKey(
    Schema.Struct({
      chassis_id: Schema.optionalKey(Schema.String),
      lldp_med_supported: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'whether it support LLDP-MED' }),
      ),
      mgmt_addr: Schema.optionalKey(
        Schema.String.annotate({
          description: 'switch’s management address (if advertised), can be IPv4, IPv6, or MAC',
        }),
      ),
      port_desc: Schema.optionalKey(
        Schema.String.annotate({
          description: 'port description, e.g. “2/20”, “Port 2 on Switch0”',
        }),
      ),
      power_allocated: Schema.optionalKey(
        Schema.Number.annotate({ description: 'in mW, provided/allocated by PSE' }),
      ),
      power_draw: Schema.optionalKey(
        Schema.Number.annotate({ description: 'in mW, total power needed by PD' }),
      ),
      power_request_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'number of negotiations, if it keeps increasing, we don’t have a stable power',
        }),
      ),
      power_requested: Schema.optionalKey(
        Schema.Number.annotate({ description: 'in mW, the current power requested by PD' }),
      ),
      system_desc: Schema.optionalKey(
        Schema.String.annotate({
          description: 'description provided by switch, e.g. “HP J9729A 2920-48G-POE+ Switch”',
        }),
      ),
      system_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'name of the switch, e.g. “TC2-OWL-Stack-01”' }),
      ),
    }).annotate({ description: 'LLDP Stat (neighbor information, power negotiations)' }),
  ),
  locating: Schema.optionalKey(Schema.Boolean),
  locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'whether this AP is considered locked (placement / orientation has been vetted)',
    }),
  ),
  mac: Schema.String.annotate({ description: 'device mac' }),
  map_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  mesh_downlinks: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        band: Schema.optionalKey(Schema.String),
        channel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        idle_time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        last_seen: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        proto: Schema.optionalKey(Schema.String),
        rssi: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        rx_bps: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        rx_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        rx_packets: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        rx_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        rx_retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        snr: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        tx_bps: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        tx_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        tx_packets: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        tx_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        tx_retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }).annotate({ description: 'the property key is the mesh downlink id' }),
    ),
  ),
  mesh_uplink: Schema.optionalKey(
    Schema.Struct({
      band: Schema.optionalKey(Schema.String),
      channel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      idle_time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      last_seen: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      proto: Schema.optionalKey(Schema.String),
      rssi: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      rx_bps: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      rx_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      rx_packets: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      rx_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      rx_retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      snr: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      tx_bps: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      tx_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      tx_packets: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      tx_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      tx_retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      uplink_ap_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      uplink_site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    }),
  ),
  model: Schema.String.annotate({ description: 'device model' }),
  mount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['faceup'] })),
  name: Schema.optionalKey(Schema.String),
  num_clients: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'how many wireless clients are currently connected',
    }),
  ),
  port_stat: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        full_duplex: Schema.optionalKey(Schema.Boolean),
        rx_bytes: Schema.optionalKey(Schema.Number),
        rx_errors: Schema.optionalKey(Schema.Number),
        rx_pkts: Schema.optionalKey(Schema.Number),
        speed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        tx_bytes: Schema.optionalKey(Schema.Number),
        tx_pkts: Schema.optionalKey(Schema.Number),
        up: Schema.optionalKey(Schema.Boolean),
      }),
    ),
  ),
  power_budget: Schema.optionalKey(
    Schema.Number.annotate({ description: 'in mW, surplus if positie or deficit if negative' }),
  ),
  power_src: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DC Input / PoE 802.3at / PoE 802.3af / LLDP / ? (unknown)',
    }),
  ),
  radio_config: Schema.optionalKey(
    Schema.Struct({
      band_24: Schema.optionalKey(
        Schema.Struct({
          bandwidth: Schema.optionalKey(Schema.Number),
          channel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          dynamic_chaining_enabled: Schema.optionalKey(Schema.Boolean),
          power: Schema.optionalKey(Schema.Number),
          rx_chain: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          tx_chain: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      band_5: Schema.optionalKey(
        Schema.Struct({
          bandwidth: Schema.optionalKey(Schema.Number),
          channel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          dynamic_chaining_enabled: Schema.optionalKey(Schema.Boolean),
          power: Schema.optionalKey(Schema.Number),
          rx_chain: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          tx_chain: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      band_6: Schema.optionalKey(
        Schema.Struct({
          bandwidth: Schema.optionalKey(Schema.Number),
          channel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          dynamic_chaining_enabled: Schema.optionalKey(Schema.Boolean),
          power: Schema.optionalKey(Schema.Number),
          rx_chain: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          tx_chain: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      scanning_enabled: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  radio_stat: Schema.optionalKey(
    Schema.Struct({
      band_24: Schema.optionalKey(
        Schema.Struct({
          bandwidth: Schema.optionalKey(
            Schema.Literals([20, 40]).annotate({ description: 'current channel bandwidth' }),
          ),
          channel: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'current channel the radio is running on',
            }),
          ),
          dynamic_chaining_enalbed: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Use dynamic chaining for downlink' }),
          ),
          mac: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
            }),
          ),
          num_clients: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'number of clients' }),
          ),
          power: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'transmit power (in dBm)',
            }),
          ),
          rx_bytes: Schema.optionalKey(Schema.Number),
          rx_pkts: Schema.optionalKey(Schema.Number),
          tx_bytes: Schema.optionalKey(Schema.Number),
          tx_pkts: Schema.optionalKey(Schema.Number),
          util_all: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'all utilization in percentage',
            }),
          ),
          util_non_wifi: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
            }),
          ),
          util_rx_in_bss: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
            }),
          ),
          util_rx_other_bss: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
            }),
          ),
          util_tx: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'transmission utilization in percentage',
            }),
          ),
          util_unknown_wifi: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
            }),
          ),
        }).annotate({ description: 'radio stat of 2.4G radio' }),
      ),
      band_5: Schema.optionalKey(
        Schema.Struct({
          bandwidth: Schema.optionalKey(
            Schema.Literals([20, 40, 80]).annotate({ description: 'current channel bandwidth' }),
          ),
          channel: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'current channel the radio is running on',
            }),
          ),
          dynamic_chaining_enalbed: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Use dynamic chaining for downlink' }),
          ),
          mac: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
            }),
          ),
          num_clients: Schema.optionalKey(Schema.Number),
          power: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'transmit power (in dBm)',
            }),
          ),
          rx_bytes: Schema.optionalKey(Schema.Number),
          rx_pkts: Schema.optionalKey(Schema.Number),
          tx_bytes: Schema.optionalKey(Schema.Number),
          tx_pkts: Schema.optionalKey(Schema.Number),
          util_all: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'all utilization in percentage',
            }),
          ),
          util_non_wifi: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
            }),
          ),
          util_rx_in_bss: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
            }),
          ),
          util_rx_other_bss: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
            }),
          ),
          util_tx: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'transmission utilization in percentage',
            }),
          ),
          util_unknown_wifi: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
            }),
          ),
        }).annotate({ description: 'radio stat of 5G radio' }),
      ),
      band_6: Schema.optionalKey(
        Schema.Struct({
          bandwidth: Schema.optionalKey(
            Schema.Literals([20, 40, 80, 160]).annotate({
              description: 'current channel bandwidth',
            }),
          ),
          channel: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'current channel the radio is running on',
            }),
          ),
          dynamic_chaining_enalbed: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Use dynamic chaining for downlink' }),
          ),
          mac: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
            }),
          ),
          num_clients: Schema.optionalKey(Schema.Number),
          power: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'transmit power (in dBm)',
            }),
          ),
          rx_bytes: Schema.optionalKey(Schema.Number),
          rx_pkts: Schema.optionalKey(Schema.Number),
          tx_bytes: Schema.optionalKey(Schema.Number),
          tx_pkts: Schema.optionalKey(Schema.Number),
          util_all: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'all utilization in percentage',
            }),
          ),
          util_non_wifi: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
            }),
          ),
          util_rx_in_bss: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
            }),
          ),
          util_rx_other_bss: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
            }),
          ),
          util_tx: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'transmission utilization in percentage',
            }),
          ),
          util_unknown_wifi: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
            }),
          ),
        }).annotate({ description: 'radio stat of 6G radio' }),
      ),
    }).annotate({ description: 'a map of radio stats, key can be band_24 / band_5' }),
  ),
  rx_bps: Schema.optionalKey(Schema.Number),
  rx_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rx_pkts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  serial: Schema.optionalKey(Schema.String.annotate({ description: 'serial' })),
  status: Schema.optionalKey(
    Schema.Literals(['connected', 'disconnected', 'restarting', 'upgrading']),
  ),
  tx_bps: Schema.optionalKey(Schema.Number),
  tx_bytes: Schema.optionalKey(Schema.Number),
  tx_pkts: Schema.optionalKey(Schema.Number),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'device type, ap / ble' })),
  uptime: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'how long, in seconds, has the device been up (or rebooted)',
    }),
  ),
  usb_stat: Schema.optionalKey(
    Schema.Struct({
      channel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      connected: Schema.optionalKey(Schema.Boolean),
      last_activity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      type: Schema.optionalKey(Schema.String),
      up: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  version: Schema.optionalKey(Schema.String),
  x: Schema.optionalKey(Schema.Number),
  y: Schema.optionalKey(Schema.Number),
}).annotate({ description: 'AP statistics' })

export type StatsDeviceApSchema = Schema.Schema.Type<typeof StatsDeviceApSchema>

export const StatsDeviceGatewaySchema = Schema.Struct({
  cluster_stat: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Struct({ status: Schema.optionalKey(Schema.String) })),
  ),
  cpu2_stat: Schema.optionalKey(Schema.String),
  cpu_stat: Schema.optionalKey(
    Schema.Struct({
      idle: Schema.optionalKey(Schema.Number),
      interrupt: Schema.optionalKey(Schema.Number),
      load_avg: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      system: Schema.optionalKey(Schema.Number),
      user: Schema.optionalKey(Schema.Number),
    }),
  ),
  hostname: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String.annotate({ description: 'IP address' })),
  ip_stat: Schema.optionalKey(
    Schema.Struct({
      dns: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      dns_suffix: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      gateway: Schema.optionalKey(Schema.String),
      gateway6: Schema.optionalKey(Schema.String),
      ip: Schema.optionalKey(Schema.String),
      ip6: Schema.optionalKey(Schema.String),
      ips: Schema.optionalKey(Schema.Struct({ '{vlan}': Schema.optionalKey(Schema.String) })),
      netmask: Schema.optionalKey(Schema.String),
      netmask6: Schema.optionalKey(Schema.String),
    }),
  ),
  last_seen: Schema.optionalKey(Schema.Number.annotate({ description: 'last seen timestamp' })),
  mac: Schema.String.annotate({ description: 'device mac' }),
  memory_stat: Schema.optionalKey(Schema.Struct({ usage: Schema.Number })),
  model: Schema.optionalKey(Schema.String.annotate({ description: 'device model' })),
  module2_stat: Schema.optionalKey(Schema.String),
  module_stat: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        fans: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              airflow: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
              status: Schema.optionalKey(Schema.String),
            }),
          ).check(Schema.isMinLength(1), Schema.isUnique()),
        ),
        model: Schema.optionalKey(Schema.String),
        poe: Schema.optionalKey(
          Schema.Struct({
            max_power: Schema.optionalKey(Schema.Number),
            power_draw: Schema.optionalKey(Schema.Number),
          }),
        ),
        psus: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              status: Schema.optionalKey(Schema.String),
            }),
          ).check(Schema.isMinLength(1), Schema.isUnique()),
        ),
        serial: Schema.optionalKey(Schema.String),
        temperatures: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              celsius: Schema.optionalKey(Schema.Number),
              name: Schema.optionalKey(Schema.String),
              status: Schema.optionalKey(Schema.String),
            }),
          ).check(Schema.isMinLength(1), Schema.isUnique()),
        ),
        vc_links: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              neighbor_module_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              neighbor_port_id: Schema.optionalKey(Schema.String),
              port_id: Schema.optionalKey(Schema.String),
            }),
          ).check(Schema.isMinLength(1), Schema.isUnique()),
        ),
        vc_role: Schema.optionalKey(Schema.String),
      }),
    ).check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  name: Schema.optionalKey(Schema.String),
  serial: Schema.optionalKey(Schema.String.annotate({ description: 'serial' })),
  spu2_stat: Schema.optionalKey(Schema.String),
  spu_stat: Schema.optionalKey(
    Schema.Struct({
      cpu: Schema.optionalKey(Schema.Number),
      memory: Schema.optionalKey(Schema.Number),
      sessions: Schema.optionalKey(
        Schema.Struct({
          current: Schema.optionalKey(Schema.Number),
          max: Schema.optionalKey(Schema.Number),
          pending: Schema.optionalKey(Schema.Number),
          valid: Schema.optionalKey(Schema.Number),
        }),
      ),
    }),
  ),
  status: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  uptime: Schema.optionalKey(Schema.Number),
  version: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Gateway statistics' })

export type StatsDeviceGatewaySchema = Schema.Schema.Type<typeof StatsDeviceGatewaySchema>

export const StatsDeviceOtherSchema = Schema.Struct({
  last_config: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_seen: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  mac: Schema.optionalKey(Schema.String),
  uptime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  vendor: Schema.optionalKey(Schema.String),
  vendor_specific: Schema.optionalKey(Schema.Struct({})),
  version: Schema.optionalKey(Schema.String),
})

export type StatsDeviceOtherSchema = Schema.Schema.Type<typeof StatsDeviceOtherSchema>

export const StatsDeviceSwitchSchema = Schema.Struct({
  cpu_stat: Schema.optionalKey(
    Schema.Struct({
      idle: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Percentage of CPU time that is idle',
        }),
      ),
      interrupt: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Percentage of CPU time being used by interrupts',
        }),
      ),
      load_avg: Schema.optionalKey(
        Schema.Array(Schema.Struct({})).annotate({
          description: 'Load averages for the last 1, 5, and 15 minutes',
        }),
      ),
      system: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Percentage of CPU time being used by system processes',
        }),
      ),
      user: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Percentage of CPU time being used by user processe',
        }),
      ),
    }),
  ),
  hostname: Schema.optionalKey(Schema.String),
  if_stat: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        ips: Schema.optionalKey(Schema.Array(Schema.String)),
        port_id: Schema.optionalKey(Schema.String),
        rx_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        rx_pkts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        tx_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        tx_pkts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        up: Schema.optionalKey(Schema.Boolean),
      }),
    ).annotate({ description: 'Property key is the interface name' }),
  ),
  ip: Schema.optionalKey(Schema.String),
  ip_stat: Schema.optionalKey(
    Schema.Struct({
      dns: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      dns_suffix: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      gateway: Schema.optionalKey(Schema.String),
      gateway6: Schema.optionalKey(Schema.String),
      ip: Schema.optionalKey(Schema.String),
      ip6: Schema.optionalKey(Schema.String),
      ips: Schema.optionalKey(
        Schema.Struct({
          vlan1: Schema.optionalKey(Schema.String),
          vlan193: Schema.optionalKey(Schema.String),
          vlan3157: Schema.optionalKey(Schema.String),
        }),
      ),
      netmask: Schema.optionalKey(Schema.String),
      netmask6: Schema.optionalKey(Schema.String),
    }),
  ),
  last_seen: Schema.optionalKey(Schema.Number),
  last_trouble: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Codes:\n- 102   No DHCP lease received on any interface\n- 103   No default gateway\n- 104   Gateway unreachable\n- 105   No DNS server\n- 106   DNS lookup failed\n- 108   Agent cannot connect to controller\n- 109   Authentication failed\n- 110   Underlying service (i.e. Netconf/SSH/HTTPS) is down\n- 113   DNS failure with Mist cloud\n- 114   Empty DNS response with Mist cloud',
        }),
      ),
      timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }).annotate({ description: 'last trouble code of switch' }),
  ),
  mac: Schema.optionalKey(Schema.String),
  memory_stat: Schema.optionalKey(
    Schema.Struct({ usage: Schema.optionalKey(Schema.Number) }).annotate({
      description: 'memory usage stat (for virtual chassis, memory usage of master RE)',
    }),
  ),
  model: Schema.optionalKey(Schema.String),
  module_stat: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        fans: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              airflow: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
              status: Schema.optionalKey(Schema.String),
            }),
          ).check(Schema.isMinLength(1), Schema.isUnique()),
        ),
        model: Schema.optionalKey(Schema.String),
        pics: Schema.optionalKey(
          Schema.Struct({
            idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            port_groups: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  type: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          }),
        ),
        poe: Schema.optionalKey(
          Schema.Struct({
            max_power: Schema.optionalKey(Schema.Number),
            power_draw: Schema.optionalKey(Schema.Number),
          }),
        ),
        psus: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              status: Schema.optionalKey(Schema.String),
            }),
          ).check(Schema.isMinLength(1), Schema.isUnique()),
        ),
        serial: Schema.optionalKey(Schema.String),
        temperatures: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              celsius: Schema.optionalKey(Schema.Number),
              name: Schema.optionalKey(Schema.String),
              status: Schema.optionalKey(Schema.String),
            }),
          ).check(Schema.isMinLength(1), Schema.isUnique()),
        ),
        vc_links: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              neighbor_module_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              neighbor_port_id: Schema.optionalKey(Schema.String),
              port_id: Schema.optionalKey(Schema.String),
            }),
          ).check(Schema.isMinLength(1), Schema.isUnique()),
        ),
        vc_role: Schema.optionalKey(Schema.String),
      }),
    ).check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  name: Schema.optionalKey(Schema.String),
  serial: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  uptime: Schema.optionalKey(Schema.Number),
  version: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Switch statistics' })

export type StatsDeviceSwitchSchema = Schema.Schema.Type<typeof StatsDeviceSwitchSchema>

export const StatsMxedgeSchema = Schema.Struct({
  cpu_stat: Schema.optionalKey(
    Schema.Struct({
      cpus: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Struct({
            idle: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            interrupt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            system: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            usage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      idle: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'percentage of Idle, Idle/(Idle + Busy) since last sampling',
        }),
      ),
      interrupt: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'percentage of Interrupt, (Irq + SoftIrq)/(Idle + Busy) since last sampling',
        }),
      ),
      system: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'percentage of System, System/(Idle + Busy) since last sampling',
        }),
      ),
      usage: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'percentage of load, Busy/(Idle + Busy) since last sampling',
        }),
      ),
      user: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'percentage of User, User/(Idle + Busy) since last sampling',
        }),
      ),
    }).annotate({ description: 'CPU/core stats list' }),
  ),
  created_time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  for_site: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  ip_stat: Schema.optionalKey(
    Schema.Struct({
      ip: Schema.optionalKey(Schema.String),
      ips: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description: 'Property key is the interface name. IPs for each net interface',
        }),
      ),
      macs: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.annotate({ description: 'MAC addresses for each net interface' }),
        ).annotate({
          description: 'Property key is the interface name. MAC for each net interface',
        }),
      ),
    }).annotate({ description: 'OOBM IP stats' }),
  ),
  lag_stat: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        active_ports: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'list of ports active on the LAG defined by the LACP',
          }),
        ),
      }),
    ).annotate({
      description: 'Stat for LAG (Link Aggregation Group). Property key is the LAG name',
    }),
  ),
  last_seen: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  mac: Schema.optionalKey(Schema.String),
  memory_stat: Schema.optionalKey(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The amount of memory, in kibibytes, that has been used more recently and is usually not reclaimed unless absolutely necessary.',
        }),
      ),
      available: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'An estimate of how much memory is available for starting new applications, without swapping.',
        }),
      ),
      buffers: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The amount, in kibibytes, of temporary storage for raw disk blocks.',
        }),
      ),
      cached: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The amount of physical RAM, in kibibytes, used as cache memory.',
        }),
      ),
      free: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The amount of physical RAM, in kibibytes, left unused by the system',
        }),
      ),
      inactive: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The amount of memory, in kibibytes, that has been used less recently and is more eligible to be reclaimed for other purposes.',
        }),
      ),
      swap_cached: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The amount of memory, in kibibytes, that has once been moved into swap, then back into the main memory, but still also remains in the swapfile.',
        }),
      ),
      swap_free: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total amount of swap free, in kibibytes.',
        }),
      ),
      swap_total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total amount of swap available, in kibibytes.',
        }),
      ),
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Total amount of usable RAM, in kibibytes, which is physical RAM minus a number of reserved bits and the kernel binary code',
        }),
      ),
      usage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }).annotate({ description: 'Memory usage' }),
  ),
  model: Schema.optionalKey(Schema.String),
  modified_time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  mxagent_registered: Schema.optionalKey(Schema.Boolean),
  mxcluster_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the tunnel' })),
  num_tunnels: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  port_stat: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        full_duplex: Schema.optionalKey(Schema.Boolean),
        mac: Schema.optionalKey(Schema.String),
        rx_bytes: Schema.optionalKey(Schema.Number),
        rx_errors: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        rx_pkts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        speed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        state: Schema.optionalKey(Schema.String),
        tx_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        tx_errors: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        tx_pkts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        up: Schema.optionalKey(Schema.Boolean),
      }),
    ),
  ),
  sensor_stat: Schema.optionalKey(Schema.Struct({})),
  service_stat: Schema.optionalKey(
    Schema.Struct({
      mxagent: Schema.optionalKey(
        Schema.Struct({
          ext_ip: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'external IP from ep-terminator’s point of view. valid only for service having its own cloud connection',
            }),
          ),
          last_seen: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'timestamp when the last stats is seen (cloud unix time, in second). valid only for service having its own stats or whole system (last among last_seen of all services)',
            }),
          ),
          package_state: Schema.optionalKey(
            Schema.String.annotate({ description: 'package/service installation state.' }),
          ),
          package_version: Schema.optionalKey(
            Schema.String.annotate({ description: 'package/service installation state.' }),
          ),
          running_state: Schema.optionalKey(
            Schema.String.annotate({ description: 'service running state.' }),
          ),
          uptime: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'service uptime.' }),
          ),
        }),
      ),
      tunterm: Schema.optionalKey(
        Schema.Struct({
          ext_ip: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'external IP from ep-terminator’s point of view. valid only for service having its own cloud connection',
            }),
          ),
          last_seen: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'timestamp when the last stats is seen (cloud unix time, in second). valid only for service having its own stats or whole system (last among last_seen of all services)',
            }),
          ),
          package_state: Schema.optionalKey(
            Schema.String.annotate({ description: 'package/service installation state.' }),
          ),
          package_version: Schema.optionalKey(
            Schema.String.annotate({ description: 'package/service installation state.' }),
          ),
          running_state: Schema.optionalKey(
            Schema.String.annotate({ description: 'service running state.' }),
          ),
          uptime: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'service uptime.' }),
          ),
        }),
      ),
    }).annotate({ description: 'stat for each services' }),
  ),
  services: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  status: Schema.optionalKey(Schema.String),
  tunterm_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  tunterm_ip_config: Schema.optionalKey(
    Schema.Struct({
      gateway: Schema.optionalKey(Schema.String),
      ip: Schema.optionalKey(Schema.String),
      netmask: Schema.optionalKey(Schema.String),
    }),
  ),
  tunterm_port_config: Schema.optionalKey(
    Schema.Struct({
      downstream_ports: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      separate_upstream_downstream: Schema.optionalKey(Schema.Boolean),
      upstream_ports: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
    }),
  ),
  tunterm_registered: Schema.optionalKey(Schema.Boolean),
  tunterm_stat: Schema.optionalKey(
    Schema.Struct({ monitoring_failed: Schema.optionalKey(Schema.Boolean) }),
  ),
  uptime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  virtualization_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Virtualization environment' }),
  ),
}).annotate({ description: '' })

export type StatsMxedgeSchema = Schema.Schema.Type<typeof StatsMxedgeSchema>

export const StatsMxtunnelSchema = Schema.Struct({
  ap: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  last_seen: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  mxcluster_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  ),
  mxedge_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  mxtunnel_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  ),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  peer_mxedge_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'MxEdge ID of the peer(mist edge to mist edge tunnel)',
      readOnly: true,
    }),
  ),
  remote_ip: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  remote_port: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  rx_control_pkts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  sessions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        local_sid: Schema.Number.check(Schema.isInt()).annotate({
          description: 'remote sessions id (dynamically unless Tunnel is said to be static)',
        }),
        remote_id: Schema.String.annotate({ description: 'WxlanTunnel Remote ID' }),
        remote_sid: Schema.Number.check(Schema.isInt()).annotate({
          description: 'remote sessions id (dynamically unless Tunnel is said to be static)',
        }),
        state: Schema.String,
      }),
    )
      .check(Schema.isMinLength(1), Schema.isUnique())
      .annotate({ description: 'list of sessions\n', readOnly: true }),
  ),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  state: Schema.optionalKey(
    Schema.Literals([
      'idle',
      'wait-ctrl-reply',
      'wait-ctrl-conn',
      'established',
      'established_with_session',
    ]).annotate({
      description:
        'idle / wait-ctrl-reply / wait-ctrl-conn / established / established_with_sessions',
      readOnly: true,
    }),
  ),
  tx_control_pkts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  uptime: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
}).annotate({ description: 'MxTunnels statistics ' })

export type StatsMxtunnelSchema = Schema.Schema.Type<typeof StatsMxtunnelSchema>

export const StatsOrgSchema = Schema.Struct({
  alarmtemplate_id: Schema.String.check(Schema.isUUID()),
  allow_mist: Schema.Boolean,
  created_time: Schema.Number,
  id: Schema.String.check(Schema.isUUID()),
  modified_time: Schema.Number,
  msp_id: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  num_devices: Schema.Number.check(Schema.isInt()),
  num_devices_connected: Schema.Number.check(Schema.isInt()),
  num_devices_disconnected: Schema.Number.check(Schema.isInt()),
  num_inventory: Schema.Number.check(Schema.isInt()),
  num_sites: Schema.Number.check(Schema.isInt()),
  orggroup_ids: Schema.Array(Schema.String.check(Schema.isUUID())),
  session_expiry: Schema.Number.check(Schema.isInt()),
  sle: Schema.Array(
    Schema.Struct({
      path: Schema.String,
      user_minutes: Schema.optionalKey(Schema.Struct({ ok: Schema.Number, total: Schema.Number })),
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
}).annotate({ description: 'Org statistics' })

export type StatsOrgSchema = Schema.Schema.Type<typeof StatsOrgSchema>

export const StatsSdkclientSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  last_seen: Schema.Number.annotate({ description: 'last seen timestamp' }),
  map_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'map_id of the sdk client (if known), or null',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'name of the sdk client (if provided)' }),
  ),
  network_connection: Schema.Struct({
    mac: Schema.String,
    rssi: Schema.Number,
    signal_level: Schema.Number,
    type: Schema.String,
  }).annotate({
    description:
      'various network connection info for the SDK client (if known, else omitted), with RSSI in dBm, and signal level as',
  }),
  uuid: Schema.String.check(Schema.isUUID()).annotate({ description: 'uuid of the sdk client' }),
  x: Schema.optionalKey(
    Schema.Number.annotate({ description: 'x (in pixels) of user location on the map (if known)' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.annotate({ description: 'y (in pixels) of user location on the map (if known)' }),
  ),
}).annotate({ description: 'SDK Client statistics' })

export type StatsSdkclientSchema = Schema.Schema.Type<typeof StatsSdkclientSchema>

export const StatsSdkclientDetailsSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  last_seen: Schema.Number.annotate({ description: 'last seen timestamp' }),
  map_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'map_id of the sdk client (if known), or null',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'name of the sdk client (if provided)' }),
  ),
  network_connection: Schema.optionalKey(
    Schema.Struct({
      mac: Schema.String,
      rssi: Schema.Number,
      signal_level: Schema.Number,
      type: Schema.String,
    }).annotate({
      description:
        'various network connection info for the SDK client (if known, else omitted), with RSSI in dBm, and signal level as',
    }),
  ),
  uuid: Schema.String.check(Schema.isUUID()).annotate({ description: 'uuid of the sdk client' }),
  vbeacons: Schema.optionalKey(
    Schema.Array(Schema.Struct({ id: Schema.String.check(Schema.isUUID()), since: Schema.Number }))
      .check(Schema.isMinLength(1), Schema.isUnique())
      .annotate({
        description: 'list of beacon_id’s of the sdk client is in and since when (if known)',
      }),
  ),
  x: Schema.optionalKey(
    Schema.Number.annotate({ description: 'x (in pixels) of user location on the map (if known)' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.annotate({ description: 'y (in pixels) of user location on the map (if known)' }),
  ),
  zones: Schema.optionalKey(
    Schema.Array(Schema.Struct({ id: Schema.String.check(Schema.isUUID()), since: Schema.Number }))
      .check(Schema.isMinLength(1), Schema.isUnique())
      .annotate({
        description: 'list of zone_id’s of the sdk client is in and since when (if known)',
      }),
  ),
}).annotate({ description: 'SDK Client Details statistics' })

export type StatsSdkclientDetailsSchema = Schema.Schema.Type<typeof StatsSdkclientDetailsSchema>

export const StatsSiteSchema = Schema.Struct({
  address: Schema.String,
  alarmtemplate_id: Schema.String.check(Schema.isUUID()),
  country_code: Schema.String,
  created_time: Schema.Number,
  id: Schema.String.check(Schema.isUUID()),
  lat: Schema.Number,
  latlng: Schema.Struct({ lat: Schema.Number, lng: Schema.Number }),
  lng: Schema.Number,
  modified_time: Schema.Number,
  msp_id: Schema.String,
  name: Schema.String,
  networktemplate_id: Schema.String.check(Schema.isUUID()),
  num_ap: Schema.Number.check(Schema.isInt()),
  num_ap_connected: Schema.Number.check(Schema.isInt()),
  num_clients: Schema.Number.check(Schema.isInt()),
  num_devices: Schema.Number.check(Schema.isInt()),
  num_devices_connected: Schema.Number.check(Schema.isInt()),
  num_gateway: Schema.Number.check(Schema.isInt()),
  num_gateway_connected: Schema.Number.check(Schema.isInt()),
  num_switch: Schema.Number.check(Schema.isInt()),
  num_switch_connected: Schema.Number.check(Schema.isInt()),
  org_id: Schema.String.check(Schema.isUUID()),
  rftemplate_id: Schema.String.check(Schema.isUUID()),
  secpolicy_id: Schema.optionalKey(Schema.Unknown),
  sitegroup_ids: Schema.Array(Schema.String.check(Schema.isUUID())),
  timezone: Schema.String,
  tzoffset: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Site statistics' })

export type StatsSiteSchema = Schema.Schema.Type<typeof StatsSiteSchema>

export const StatsSwitchPortSchema = Schema.Struct({
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  mac: Schema.String.annotate({ readOnly: true }),
  neighbor_mac: Schema.String.annotate({
    description: 'chassis identifier of the chassis type listed',
    readOnly: true,
  }),
  neighbor_port_desc: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'description supplied by the system on the interface E.g. “GigabitEthernet2/0/39”',
      readOnly: true,
    }),
  ),
  neighbor_system_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'name supplied by the system on the interface E.g. neighbor system name E.g. “Kumar-Acc-SW.mist.local”',
      readOnly: true,
    }),
  ),
  org_id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  poe_disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'is the POE configured not be disabled.',
      readOnly: true,
    }),
  ),
  port_id: Schema.String.annotate({ readOnly: true }),
  port_mac: Schema.String.annotate({ description: 'interface mac address', readOnly: true }),
  rx_bytes: Schema.Number.check(Schema.isInt()).annotate({
    description: 'rx bytes',
    readOnly: true,
  }),
  rx_pkts: Schema.Number.check(Schema.isInt()).annotate({
    description: 'rx packets',
    readOnly: true,
  }),
  site_id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  speed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'port speed', readOnly: true }),
  ),
  tx_bytes: Schema.Number.check(Schema.isInt()).annotate({
    description: 'tx bytes',
    readOnly: true,
  }),
  tx_pkts: Schema.Number.check(Schema.isInt()).annotate({
    description: 'tx packets',
    readOnly: true,
  }),
  up: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'indicates if interface is up', readOnly: true }),
  ),
  xcvr_part_number: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Switch port statistics' })

export type StatsSwitchPortSchema = Schema.Schema.Type<typeof StatsSwitchPortSchema>

export const StatsUnconnectedClientsSchema = Schema.Struct({
  ap_mac: Schema.String.annotate({ description: 'mac address of the AP that heard the client' }),
  last_seen: Schema.Number.annotate({ description: 'last seen timestamp' }),
  mac: Schema.String.annotate({ description: 'mac address of the (unconnected) client' }),
  manufacture: Schema.String.annotate({
    description: 'device manufacture, through fingerprinting or OUI',
  }),
  map_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'map_id of the client (if known), or null',
    }),
  ),
  rssi: Schema.Number.check(Schema.isInt()).annotate({
    description: 'client RSSI observered by the AP that heard the client (in dBm)',
  }),
  x: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'x (in pixels) of user location on the map (if known)',
    }),
  ),
  y: Schema.Number.check(Schema.isInt()).annotate({
    description: 'y (in pixels) of user location on the map (if known)',
  }),
}).annotate({ description: 'Unconnected clients statistics' })

export type StatsUnconnectedClientsSchema = Schema.Schema.Type<typeof StatsUnconnectedClientsSchema>

export const StatsWantunnelSchema = Schema.Struct({
  auth_algo: Schema.optionalKey(
    Schema.String.annotate({ description: 'authentication algorithm' }),
  ),
  encrypt_algo: Schema.optionalKey(Schema.String.annotate({ description: 'encryption algorithm' })),
  ike_version: Schema.optionalKey(Schema.String.annotate({ description: 'ike version' })),
  ip: Schema.optionalKey(Schema.String.annotate({ description: 'ip address' })),
  last_event: Schema.optionalKey(
    Schema.String.annotate({ description: 'reason of why the tunnel is down' }),
  ),
  mac: Schema.optionalKey(Schema.String.annotate({ description: 'router mac address' })),
  node: Schema.optionalKey(Schema.String.annotate({ description: 'node0/node1' })),
  org_id: Schema.optionalKey(Schema.String),
  peer_host: Schema.optionalKey(Schema.String.annotate({ description: 'peer host' })),
  peer_ip: Schema.optionalKey(Schema.String.annotate({ description: 'peer ip address' })),
  protocol: Schema.optionalKey(Schema.Literals(['ipsec', 'gre'])),
  rx_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rx_pkts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  site_id: Schema.optionalKey(Schema.String),
  tunnel_name: Schema.optionalKey(Schema.String.annotate({ description: 'Mist Tunnel Name' })),
  tx_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tx_pkts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  up: Schema.optionalKey(Schema.Boolean),
  uptime: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'duration from first (or last) SA was established',
    }),
  ),
})

export type StatsWantunnelSchema = Schema.Schema.Type<typeof StatsWantunnelSchema>

export const StatsWxruleSchema = Schema.Struct({
  action: Schema.String,
  client_mac: Schema.Array(Schema.String),
  dst_allow_wxtags: Schema.Array(Schema.String),
  dst_deny_wxtags: Schema.Array(Schema.String),
  dst_wxtags: Schema.Array(Schema.String),
  name: Schema.String,
  order: Schema.Number.check(Schema.isInt()),
  src_wxtags: Schema.Array(Schema.String),
  usage: Schema.Struct({}),
}).annotate({ description: 'Wxrule statistics' })

export type StatsWxruleSchema = Schema.Schema.Type<typeof StatsWxruleSchema>

export const StatsZoneSchema = Schema.Struct({
  assets_waits: Schema.optionalKey(
    Schema.Struct({
      avg: Schema.Number.annotate({ description: 'average wait time in seconds' }),
      max: Schema.Number.annotate({ description: 'longest wait time in seconds' }),
      min: Schema.Number.annotate({ description: 'shortest wait time in seconds' }),
      p95: Schema.Number.annotate({ description: '95th percentile of all the wait time(s)' }),
    }).annotate({ description: 'ble asset wait time right now' }),
  ),
  clients_waits: Schema.optionalKey(
    Schema.Struct({
      avg: Schema.Number.annotate({ description: 'average wait time in seconds' }),
      max: Schema.Number.annotate({ description: 'longest wait time in seconds' }),
      min: Schema.Number.annotate({ description: 'shortest wait time in seconds' }),
      p95: Schema.Number.annotate({ description: '95th percentile of all the wait time(s)' }),
    }).annotate({ description: 'client wait time right now' }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'id of the zone' }),
  map_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'map_id of the zone' }),
  name: Schema.String.annotate({ description: 'name of the zone' }),
  num_assets: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of assets' }),
  ),
  num_clients: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'number of wifi clients (unconnected + connected)',
    }),
  ),
  num_sdkclients: Schema.Number.check(Schema.isInt()).annotate({
    description: 'number of sdk clients',
  }),
  sdkclients_waits: Schema.optionalKey(
    Schema.Struct({
      avg: Schema.Number.annotate({ description: 'average wait time in seconds' }),
      max: Schema.Number.annotate({ description: 'longest wait time in seconds' }),
      min: Schema.Number.annotate({ description: 'shortest wait time in seconds' }),
      p95: Schema.Number.annotate({ description: '95th percentile of all the wait time(s)' }),
    }).annotate({ description: 'sdkclient wait time right now' }),
  ),
}).annotate({ description: 'Zone statistics' })

export type StatsZoneSchema = Schema.Schema.Type<typeof StatsZoneSchema>

export const StatsZoneDetailsSchema = Schema.Struct({
  assets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'list of ble assets currently in the zone and when they entered',
    }),
  ),
  client_waits: Schema.Struct({
    avg: Schema.Number.check(Schema.isInt()).annotate({
      description: 'average wait time in seconds',
    }),
    max: Schema.Number.check(Schema.isInt()).annotate({
      description: 'longest wait time in seconds',
    }),
    min: Schema.Number.check(Schema.isInt()).annotate({
      description: 'shortest wait time in seconds',
    }),
    p95: Schema.Number.check(Schema.isInt()).annotate({
      description: '95th percentile of all the wait time(s)',
    }),
  }).annotate({ description: 'client wait time right now' }),
  clients: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'list of clients currently in the zone and when they entered',
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'id of the zone' }),
  map_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'map_id of the zone' }),
  name: Schema.String.annotate({ description: 'name of the zone' }),
  num_clients: Schema.Number.check(Schema.isInt()),
  num_sdkclients: Schema.Number.check(Schema.isInt()).annotate({
    description: 'sdkclient wait time right now',
  }),
  sdkclients: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'list of sdkclients currently in the zone and when they entered',
    }),
  ),
}).annotate({ description: 'Zone details statistics' })

export type StatsZoneDetailsSchema = Schema.Schema.Type<typeof StatsZoneDetailsSchema>

export const TemplateSchema = Schema.Struct({
  applies: Schema.optionalKey(
    Schema.Struct({
      org_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'org id, should be the same as the org, this shadows sitegroup_ids and site_ids',
        }),
      ),
      site_ids: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
          description: 'list of site ids',
        }),
      ),
      sitegroup_ids: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
          description: 'list of sitegroup ids',
        }),
      ),
    }).annotate({
      description:
        'where this template should be applied to, can be org_id, site_ids, sitegroup_ids',
    }),
  ),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  deviceprofile_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description: 'list of Device Profile ids',
    }),
  ),
  exceptions: Schema.optionalKey(
    Schema.Struct({
      site_ids: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
          description: 'list of site ids',
        }),
      ),
      sitegroup_ids: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
          description: 'list of sitegroup ids',
        }),
      ),
    }).annotate({ description: 'where this template should not be applied to (takes precedence)' }),
  ),
  filter_by_deviceprofile: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether to further filter by Device Profile' }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.String,
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
}).annotate({ description: 'Template' })

export type TemplateSchema = Schema.Schema.Type<typeof TemplateSchema>

export const TicketSchema = Schema.Struct({
  case_number: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  comments: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        attachments: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              content_type: Schema.optionalKey(Schema.String),
              content_url: Schema.optionalKey(Schema.String),
              size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        ),
        author: Schema.String,
        comment: Schema.String,
        created_at: Schema.Number.check(Schema.isInt()),
      }),
    ),
  ),
  created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  requester: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  requester_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'email of the requester' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['open', 'pending', 'solved', 'closed']).annotate({
      description:
        'Status open: ticket is open, Mist is working on it \n* pending: ticket is open and Requester attention is needed (e.g. Mist is asking for some more information) \n* solved: ticket is marked as solved / considered by Mist (requester can update it, causing it to re-open; or rate it) \n* closed: ticket is archived and cannot be changed',
    }),
  ),
  subject: Schema.String,
  type: Schema.String.annotate({ description: 'question (default) / bug / critical' }),
  updated_at: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
}).annotate({ description: 'Support Ticket' })

export type TicketSchema = Schema.Schema.Type<typeof TicketSchema>

export const VbeaconSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  major: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'bluetooth tag major' }),
  ),
  map_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'map where the device belongs to',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'a message that can be displayed when the sdkclient gets near the vbeacon',
    }),
  ),
  minor: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'bluetooth tag minor' }),
  ),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'name / label of the device' })),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  power: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-30),
    Schema.isLessThanOrEqualTo(100),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(4)))
    .annotate({
      description:
        'required if `power_mode`==`custom`, -30 - 100, in dBm. For default power_mode, power = 4 dBm.',
    }),
  power_mode: Schema.Literals(['default', 'custom'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('default')))
    .annotate({ description: 'default / custom' }),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'URL to show, optional' })),
  uuid: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'bluetooth tag UUID' }),
  ),
  wayfinding_nodename: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the name to be used in wayfinding_path or wayfinding_grid blob',
    }),
  ),
  x: Schema.optionalKey(Schema.Number.annotate({ description: 'x in pixel' })),
  y: Schema.optionalKey(Schema.Number.annotate({ description: 'y in pixel' })),
}).annotate({ description: 'vBeacon' })

export type VbeaconSchema = Schema.Schema.Type<typeof VbeaconSchema>

export const VpnSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  modified_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  paths: Schema.Record(
    Schema.String,
    Schema.Struct({
      bfd_profile: Schema.Literals(['broadband', 'lte']).pipe(
        Schema.withDecodingDefault(Effect.succeed('broadband')),
      ),
      ip: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'if different from the wan port' }),
      ),
    }),
  ),
}).annotate({ description: '' })

export type VpnSchema = Schema.Schema.Type<typeof VpnSchema>

export const WebhookSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'whether webhook is enabled',
  }),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  headers: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'custom headers : the headers name and value must be string, total bytes of headers name and value must be less than 1000',
    }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'name of the webhook' }),
  ),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  secret: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'only if `type`=`http-post`\nwhen `secret` is provided, two HTTP headers will be added:\n  * X-Mist-Signature-v2: HMAC_SHA256(secret, body)\n  * X-Mist-Signature: HMAC_SHA1(secret, body)',
    }),
  ),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  splunk_token: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'splunk token (If splunk_token is not defined for a type Splunk webhook, it will not send, regardless if the webhook receiver is configured to accept it.)',
    }),
  ),
  topics: Schema.Array(
    Schema.Literals([
      'alarms',
      'asset-raw',
      'asset-raw-rssi',
      'audits',
      'client-join',
      'client-sessions',
      'device-events',
      'device-updowns',
      'discovered-raw-rssi',
      'location',
      'mxedge-events',
      'nac-sessions',
      'occupancy-alerts',
      'rssizone',
      'sdkclient-scan-data',
      'vbeacon',
      'wifi-conn-raw',
      'wifi-unconn-raw',
      'zone',
    ]),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'N.B. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/nac-sessions topics are supported.',
    }),
  type: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['http-post', 'splunk'])).annotate({
      description: 'http-post (default) / splunk / google-pubsub / aws-sns',
    }),
  ),
  url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  verify_cert: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'when url uses HTTPS, whether to verify the certificate',
  }),
})

export type WebhookSchema = Schema.Schema.Type<typeof WebhookSchema>

export const WebhookAlarmsSchema = Schema.Struct({
  events: Schema.Array(
    Schema.Struct({
      aps: Schema.optionalKey(Schema.Array(Schema.String).annotate({ readOnly: true })),
      bssids: Schema.optionalKey(Schema.Array(Schema.String).annotate({ readOnly: true })),
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'If present, represents number of events of given type occurred in current interval, default=1',
          readOnly: true,
        }),
      ),
      event_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({ description: 'event id', readOnly: true }),
      ),
      for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
      id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
      last_seen: Schema.Number.annotate({ readOnly: true }),
      org_id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'org id',
        readOnly: true,
      }),
      site_id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'site id',
        readOnly: true,
      }),
      ssids: Schema.optionalKey(Schema.Array(Schema.String).annotate({ readOnly: true })),
      timestamp: Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
      type: Schema.String.annotate({ description: 'event type', readOnly: true }),
      update: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If presents, represents that this is an update to event with given id sent earlier. default=false',
          readOnly: true,
        }),
      ),
    }),
  )
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({ description: 'list of events' }),
  topic: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('alarms'))).annotate({
    description: 'topic subscribed to',
  }),
}).annotate({
  description:
    '**N.B.**: Fields like `aps`, `bssids`, `ssids` are event specific. They are relevant to this event type ( rogue-ap-detected). For a different event type, different fields may be sent. These don’t contain all affected entities and are representative samples of entities (capped at 10). For marvis action related events, we expose `details` to include more event specific details.\n\nEvents specific fields for other alarm event type can be found with API https://api.mist.com/api/v1/const/alarm_defs, under “fields” array of /alarm_defs response object.',
})

export type WebhookAlarmsSchema = Schema.Schema.Type<typeof WebhookAlarmsSchema>

export const WebhookAssetRawSchema = Schema.Struct({
  events: Schema.Array(
    Schema.Struct({
      asset_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'asset id' }),
      beam: Schema.Number.check(Schema.isInt()).annotate({
        description: 'antenna index, from 1-8, clock-wise starting from the LED',
      }),
      device_id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'device where the asset reading is from',
      }),
      ibeacon_major: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'iBeacon major' }),
      ),
      ibeacon_minor: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'iBeacon minor' }),
      ),
      ibeacon_uuid: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({ description: 'iBeacon UUID' }),
      ),
      mac: Schema.String.annotate({ description: 'MAC of the beacon' }),
      map_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'map id' }),
      mfg_company_id: Schema.Number.annotate({
        description: 'optional, BLE manufacturing company ID',
      }),
      mfg_data: Schema.String.annotate({
        description:
          'optional, BLE manufacturing data in hex byte-string format (ie: “112233AABBCC”)',
      }),
      rssi: Schema.Number.annotate({ description: 'signal strength' }),
      service_data_data: Schema.optionalKey(
        Schema.String.annotate({ description: 'optional, data from service data' }),
      ),
      service_data_last_rx_time: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'optional, last data transmit time from service data',
        }),
      ),
      service_data_rx_cnt: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'optional, data transmit count from service data',
        }),
      ),
      service_data_uuid: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'optional, UUID from service data',
        }),
      ),
      service_packets: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            service_data: Schema.optionalKey(
              Schema.String.annotate({ description: 'ata from service data' }),
            ),
            service_uuid: Schema.optionalKey(
              Schema.String.annotate({ description: 'UUID from service data' }),
            ),
          }),
        ).annotate({ description: 'list of service data packets heard from the asset/ beacon' }),
      ),
      site_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'site id' }),
      timestamp: Schema.Number,
    }),
  )
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({ description: 'list of events' }),
  topic: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('asset-raw'))).annotate({
    description: 'topic subscribed to',
  }),
}).annotate({ description: 'asset raw webhook' })

export type WebhookAssetRawSchema = Schema.Schema.Type<typeof WebhookAssetRawSchema>

export const WebhookAuditsSchema = Schema.Struct({
  events: Schema.Array(
    Schema.Struct({
      admin_name: Schema.String,
      device_id: Schema.String.check(Schema.isUUID()),
      id: Schema.String.check(Schema.isUUID()),
      message: Schema.String,
      org_id: Schema.String.check(Schema.isUUID()),
      site_id: Schema.String.check(Schema.isUUID()),
      src_ip: Schema.String,
      timestamp: Schema.Number,
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
  topic: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('audits'))),
}).annotate({ description: 'audit webhook' })

export type WebhookAuditsSchema = Schema.Schema.Type<typeof WebhookAuditsSchema>

export const WebhookClientJoinSchema = Schema.Struct({
  events: Schema.Array(
    Schema.Struct({
      ap: Schema.String.annotate({ description: 'mac address of the AP the client connected to' }),
      ap_name: Schema.String.annotate({
        description: 'user-friendly name of the AP the client connected to.',
      }),
      band: Schema.String.annotate({ description: '5GHz or 2.4GHz band' }),
      bssid: Schema.String,
      connect: Schema.Number.check(Schema.isInt()).annotate({
        description: 'time when the user connects',
      }),
      connect_float: Schema.Number.annotate({
        description: 'floating point connect timestamp with millisecond precision',
      }),
      mac: Schema.String.annotate({ description: 'the client’s mac' }),
      org_id: Schema.String.check(Schema.isUUID()),
      rssi: Schema.Number.annotate({ description: 'RSSI when the client associated' }),
      site_id: Schema.String.check(Schema.isUUID()),
      site_name: Schema.String,
      ssid: Schema.String.annotate({ description: 'ESSID' }),
      timestamp: Schema.Number,
      version: Schema.Number.annotate({ description: 'schema version of this message' }),
      wlan_id: Schema.String.check(Schema.isUUID()),
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
  topic: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('client-join'))),
}).annotate({ description: 'client join webhook' })

export type WebhookClientJoinSchema = Schema.Schema.Type<typeof WebhookClientJoinSchema>

export const WebhookClientSessionsSchema = Schema.Struct({
  events: Schema.Array(
    Schema.Struct({
      ap: Schema.String.annotate({
        description: 'mac address of the AP the client roamed or disconnected from',
      }),
      ap_name: Schema.String.annotate({
        description: 'user-friendly name of the AP the client roamed or disconnected from.',
      }),
      band: Schema.String.annotate({ description: '5GHz or 2.4GHz band' }),
      bssid: Schema.String,
      client_family: Schema.String.annotate({
        description: 'device family E.g. “Mac”, “iPhone”, “Apple watch”',
      }),
      client_manufacture: Schema.String.annotate({
        description: 'device manufacturer E.g. “Apple”',
      }),
      client_model: Schema.String.annotate({ description: 'device model E.g. “8+”, “XS”' }),
      client_os: Schema.String.annotate({
        description: 'device operating system E.g. “Mojave”, “Windows 10”, “Linux”',
      }),
      connect: Schema.Number.check(Schema.isInt()).annotate({
        description: 'time when the user connects',
      }),
      connect_float: Schema.Number.annotate({
        description: 'floating point connect timestamp with millisecond precision',
      }),
      disconnect: Schema.Number.check(Schema.isInt()).annotate({
        description: 'time when the user disconnects',
      }),
      disconnect_float: Schema.Number.annotate({
        description: 'floating point disconnect timestamp with millisecond precision',
      }),
      duration: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'the duration of the roamed or complete session indicated by termination_reason field.',
      }),
      mac: Schema.String.annotate({ description: 'the client’s mac' }),
      next_ap: Schema.String.annotate({ description: 'the AP the client has roamed to.' }),
      org_id: Schema.String.check(Schema.isUUID()),
      rssi: Schema.Number.annotate({
        description: 'latest average RSSI before the user disconnects',
      }),
      site_id: Schema.String.check(Schema.isUUID()),
      site_name: Schema.String,
      ssid: Schema.String,
      termination_reason: Schema.Number.check(Schema.isInt()).annotate({
        description:
          '1 disassociate - when the client disassociates. 2 inactive - when the client is timeout. 3 roamed - when the client is roamed between APs',
      }),
      timestamp: Schema.Number,
      version: Schema.Number.annotate({ description: 'schema version of this message' }),
      wlan_id: Schema.String.check(Schema.isUUID()),
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
  topic: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('client-sessions'))),
}).annotate({ description: 'client session webhook' })

export type WebhookClientSessionsSchema = Schema.Schema.Type<typeof WebhookClientSessionsSchema>

export const WebhookDeviceEventsSchema = Schema.Struct({
  events: Schema.Array(
    Schema.Struct({
      ap: Schema.optionalKey(
        Schema.String.annotate({
          description: '(will be deprecated soon; please use mac instead) ap mac',
        }),
      ),
      ap_name: Schema.optionalKey(
        Schema.String.annotate({
          description: '(will be deprecated soon; please use device_name instead) ap name',
        }),
      ),
      audit_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({ description: '(optional) audit id' }),
      ),
      device_name: Schema.String.annotate({ description: 'device name' }),
      device_type: Schema.Literals(['ap', 'switch', 'gateway']).annotate({
        description: 'device type (ap/switch/gateway)',
      }),
      ev_type: Schema.Literals(['notice', 'warn']).annotate({
        description: '(optional) event advisory (notice/warn)',
      }),
      mac: Schema.String.annotate({ description: 'device mac' }),
      org_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'org id' }),
      reason: Schema.optionalKey(
        Schema.String.annotate({ description: '(optional) event reason' }),
      ),
      site_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({ description: 'site id' }),
      ),
      site_name: Schema.optionalKey(Schema.String.annotate({ description: 'site name' })),
      text: Schema.optionalKey(
        Schema.String.annotate({ description: '(optional) event description' }),
      ),
      timestamp: Schema.Number.check(Schema.isInt()).annotate({
        description: 'time the event occurred e.g. 1565987313',
      }),
      type: Schema.String.annotate({ description: 'event type' }),
    }),
  )
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({ description: 'list of events' }),
  topic: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('device-events'))).annotate({
    description: 'topic subscribed to',
  }),
}).annotate({ description: 'device event  webhook' })

export type WebhookDeviceEventsSchema = Schema.Schema.Type<typeof WebhookDeviceEventsSchema>

export const WebhookDeviceUpdownsSchema = Schema.Struct({
  events: Schema.Array(
    Schema.Struct({
      ap: Schema.String.annotate({ readOnly: true }),
      ap_name: Schema.String.annotate({ readOnly: true }),
      for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
      org_id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
      site_id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
      site_name: Schema.String.annotate({ readOnly: true }),
      timestamp: Schema.Number,
      type: Schema.String.annotate({ readOnly: true }),
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
  topic: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('device-updowns'))),
}).annotate({ description: 'device up/down webhook' })

export type WebhookDeviceUpdownsSchema = Schema.Schema.Type<typeof WebhookDeviceUpdownsSchema>

export const WebhookDiscoveredRawRssiSchema = Schema.Struct({
  events: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        ap_loc: Schema.optionalKey(
          Schema.Array(Schema.Number).annotate({
            description: 'coordinates (if any) of reporting AP (updated once in 60s per client)',
          }),
        ),
        beam: Schema.Number.check(Schema.isInt()).annotate({
          description: 'antenna index, from 1-8, clock-wise starting from the LED',
        }),
        device_id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'device id of the reporting AP',
        }),
        ibeacon_major: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        ibeacon_minor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        ibeacon_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        is_asset: Schema.optionalKey(Schema.Boolean),
        mac: Schema.String.annotate({ description: 'MAC of the asset/ beacon' }),
        map_id: Schema.String.check(Schema.isUUID()),
        mfg_company_id: Schema.optionalKey(
          Schema.String.annotate({ description: 'BLE manufacturing company ID' }),
        ),
        mfg_data: Schema.optionalKey(
          Schema.String.annotate({
            description: 'BLE manufacturing data in hex byte-string format (ie: “112233AABBCC”)',
          }),
        ),
        org_id: Schema.String.check(Schema.isUUID()),
        rssi: Schema.Number.annotate({ description: 'signal strength' }),
        service_packets: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              service_data: Schema.optionalKey(Schema.String),
              service_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
            }),
          ),
        ),
        site_id: Schema.String.check(Schema.isUUID()),
        timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
  topic: Schema.String,
})

export type WebhookDiscoveredRawRssiSchema = Schema.Schema.Type<
  typeof WebhookDiscoveredRawRssiSchema
>

export const WebhookLocationSchema = Schema.Struct({
  events: Schema.Array(
    Schema.Struct({
      battery_voltage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      eddystone_uid_instance: Schema.optionalKey(Schema.String),
      eddystone_uid_namespace: Schema.optionalKey(Schema.String),
      eddystone_url_url: Schema.optionalKey(Schema.String),
      ibeacon_major: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      ibeacon_minor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      ibeacon_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'unique id of the client (a client would have different id for different org)',
      }),
      mac: Schema.optionalKey(Schema.String),
      map_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'map id' }),
      mfg_company_id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'optional, BLE manufacturing company ID',
        }),
      ),
      mfg_data: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'optional, BLE manufacturing data in hex byte-string format (ie "112233AABBCC")',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'name of the client, may be empty' }),
      ),
      site_id: Schema.String.check(Schema.isUUID()),
      timestamp: Schema.Number.check(Schema.isInt()).annotate({
        description: 'timestamp of the event, epoch',
      }),
      type: Schema.String,
      wifi_beacon_extended_info: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            frame_ctrl: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'frame control field of 802.11 header',
              }),
            ),
            payload: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Extended Info Payload associated with frame',
              }),
            ),
            seq_ctrl: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'sequence control field of 802.11 header',
              }),
            ),
          }),
        ).annotate({
          description:
            'optional, list of extended beacon info packets heard from the client, frame and sequence control included with the payload',
        }),
      ),
      x: Schema.Number.check(Schema.isInt()).annotate({ description: 'x, in meter' }),
      y: Schema.Number.check(Schema.isInt()).annotate({ description: 'y, in meter' }),
    }),
  )
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({ description: 'list of events' }),
  topic: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('location'))).annotate({
    description: 'topic subscribed to',
  }),
}).annotate({ description: 'location  webhook' })

export type WebhookLocationSchema = Schema.Schema.Type<typeof WebhookLocationSchema>

export const WebhookOccupancyAlertsSchema = Schema.Struct({
  events: Schema.Array(
    Schema.Struct({
      alert_events: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            current_occupancy: Schema.Number.check(Schema.isInt()),
            map_id: Schema.String.check(Schema.isUUID()),
            occupancy_limit: Schema.Number.check(Schema.isInt()),
            org_id: Schema.String.check(Schema.isUUID()),
            timestamp: Schema.Number,
            type: Schema.Literals(['COMPLIANCE-VIOLATION', 'COMPLIANCE-OK']).annotate({
              description: 'event type (COMPLIANCE-VIOLATION / COMPLIANCE-OK)',
            }),
            zone_id: Schema.String.check(Schema.isUUID()),
            zone_name: Schema.String,
          }),
        )
          .check(Schema.isMinLength(1), Schema.isUnique())
          .annotate({
            description:
              'list of occupancy alerts for non-compliance zones within the site detected around the same time',
            readOnly: true,
          }),
      ),
      for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
      site_id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
      site_name: Schema.String.annotate({ readOnly: true }),
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
  topic: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('occupancy-alerts'))),
}).annotate({ description: 'occupancy alert  webhook' })

export type WebhookOccupancyAlertsSchema = Schema.Schema.Type<typeof WebhookOccupancyAlertsSchema>

export const WebhookPingSchema = Schema.Struct({
  events: Schema.Array(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      name: Schema.String,
      site_id: Schema.String.check(Schema.isUUID()),
      timestamp: Schema.Number,
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
  topic: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ping'))),
}).annotate({ description: 'ping webhook' })

export type WebhookPingSchema = Schema.Schema.Type<typeof WebhookPingSchema>

export const WebhookSdkclientScanDataSchema = Schema.Struct({
  events: Schema.Array(
    Schema.Struct({
      connection_ap: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'mac address of the AP the client is connected to' }),
      connection_band: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: '5GHz or 2.4GHz band, of the BSSID the client is connected to' }),
      connection_bssid: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'BSSID of the AP the client is connected to' }),
      connection_channel: Schema.Number.check(Schema.isInt()).annotate({
        description: 'channel of the band the client is connected to',
      }),
      connection_rssi: Schema.Number.annotate({
        description: 'RSSI of the client’s connection to the AP/BSSID',
      }),
      last_seen: Schema.Number.annotate({ description: 'time client last seen with scan data' }),
      mac: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'the client’s mac' }),
      scan_data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ap: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'mac address of the AP associated with the BSSID scanned' }),
            band: Schema.Literals(['2.4', '5']).annotate({
              description: '5GHz or 2.4GHz band, associated with the BSSID scanned',
            }),
            bssid: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'BSSID found during client’s background scan for wifi' }),
            channel: Schema.Number.check(Schema.isInt()).annotate({
              description: 'channel of the band found in the scan',
            }),
            rssi: Schema.Number.annotate({
              description: 'client’s RSSI relative to the BSSID scanned',
            }),
            ssid: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'ESSID containing the BSSID scanned' }),
            timestamp: Schema.Number.annotate({
              description: 'time the scan of the particular BSSID occurred',
            }),
          }),
        ).check(Schema.isMinLength(1), Schema.isUnique()),
      ),
      site_id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Site ID' }),
    }),
  )
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({ readOnly: true }),
  topic: Schema.Literal('sdkclient-scan-data').pipe(
    Schema.withDecodingDefault(Effect.succeed('sdkclient-scan-data')),
  ),
}).annotate({ description: '' })

export type WebhookSdkclientScanDataSchema = Schema.Schema.Type<
  typeof WebhookSdkclientScanDataSchema
>

export const WebhookZoneSchema = Schema.Struct({
  events: Schema.Array(
    Schema.Struct({
      asset_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({ description: 'uuid of named asset' }),
      ),
      id: Schema.String.check(Schema.isUUID()).annotate({ description: 'uuid of SDK-client' }),
      mac: Schema.optionalKey(
        Schema.String.annotate({ description: 'mac address of wifi client or asset' }),
      ),
      map_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'map id' }),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'name of the client, may be empty' }),
      ),
      site_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'site id' }),
      timestamp: Schema.Number.check(Schema.isInt()).annotate({
        description: 'timestamp of the event, epoch',
      }),
      trigger: Schema.Literals(['enter', 'exit']).annotate({ description: 'enter / exit' }),
      type: Schema.String,
      zone_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'zone id' }),
    }),
  )
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({ description: 'list of events' }),
  topic: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('zone'))).annotate({
    description: 'topic subscribed to',
  }),
}).annotate({ description: 'zone webhook' })

export type WebhookZoneSchema = Schema.Schema.Type<typeof WebhookZoneSchema>

export const WiredClientResponseSchema = Schema.Struct({
  device_mac: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({ readOnly: true }),
  ),
  device_mac_port: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        device_mac: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        ip: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        port_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        port_parent: Schema.optionalKey(Schema.String),
        start: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        vlan: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
        when: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
      }).annotate({ readOnly: true }),
    )
      .check(Schema.isMinLength(1), Schema.isUnique())
      .annotate({ readOnly: true }),
  ),
  ip: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({ readOnly: true }),
  ),
  mac: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  org_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  port_id: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({ readOnly: true }),
  ),
  site_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  timestamp: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  vlan: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ description: '' })

export type WiredClientResponseSchema = Schema.Schema.Type<typeof WiredClientResponseSchema>

export const WlanPortalTemplateSchema = Schema.Struct({
  accessCodeAlternateEmail: Schema.optionalKey(
    Schema.String.annotate({ description: '“Please provide valid alternate email”' }),
  ),
  alignment: Schema.optionalKey(
    Schema.String.annotate({ description: 'defines alignment on portal. “left” is default.' }),
  ),
  authButtonAmazon: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for Amazon auth button' }),
  ),
  authButtonAzure: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for Azure auth button' }),
  ),
  authButtonEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for Email auth button' }),
  ),
  authButtonFacebook: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for Facebook auth button' }),
  ),
  authButtonGoogle: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for Google auth button' }),
  ),
  authButtonMicrosoft: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for Microsoft auth button' }),
  ),
  authButtonPassphrase: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for passphrase auth button' }),
  ),
  authButtonSms: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for SMS auth button' }),
  ),
  authButtonSponsor: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for Sponsor auth button' }),
  ),
  authLabel: Schema.optionalKey(Schema.String.annotate({ description: '“Connect to WiFi with”' })),
  backLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'label of the link to go back to /logon' }),
  ),
  color: Schema.optionalKey(Schema.String.annotate({ description: '“#1074bc”' })),
  colorDark: Schema.optionalKey(Schema.String.annotate({ description: '“#0b5183”' })),
  colorLight: Schema.optionalKey(Schema.String.annotate({ description: '“#3589c6”' })),
  company: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether company field is required',
  }),
  companyError: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message when company not provided' }),
  ),
  companyLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'label of company field' }),
  ),
  email: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether email field is required',
  }),
  emailAccessDomainError: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'error message when a user has valid social login but doesn’t match specified email domains.',
    }),
  ),
  emailCancel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Label for cancel confirmation code submission using email auth',
    }),
  ),
  emailCodeCancel: Schema.optionalKey(Schema.String),
  emailCodeError: Schema.optionalKey(
    Schema.String.annotate({ description: '“Please provide valid alternate email”' }),
  ),
  emailCodeFieldLabel: Schema.optionalKey(
    Schema.String.annotate({ description: '“Confirmation Code”' }),
  ),
  emailCodeMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: '“Enter the access number that was sent to your email address.”',
    }),
  ),
  emailCodeSubmit: Schema.optionalKey(Schema.String.annotate({ description: '“Sign In' })),
  emailCodeTitle: Schema.optionalKey(Schema.String.annotate({ description: '“Access Code”' })),
  emailError: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message when email not provided' }),
  ),
  emailFieldLabel: Schema.optionalKey(
    Schema.String.annotate({ description: '“Enter your email address”' }),
  ),
  emailLabel: Schema.optionalKey(Schema.String.annotate({ description: 'label of email field' })),
  emailMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '“We will email you an authentication code which you can use to connect to the WiFi network.”',
    }),
  ),
  emailSubmit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Label for confirmation code submit button using email auth',
    }),
  ),
  emailTitle: Schema.optionalKey(Schema.String.annotate({ description: '“Sign in with Email”' })),
  field1: Schema.optionalKey(Schema.Boolean.annotate({ description: 'whether to ask field1' })),
  field1Error: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message when field1 not provided' }),
  ),
  field1Label: Schema.optionalKey(Schema.String.annotate({ description: 'label of field1' })),
  field1Required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether field1 is required field' }),
  ),
  field2: Schema.optionalKey(Schema.Boolean.annotate({ description: 'whether to ask field2' })),
  field2Error: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message when field2 not provided' }),
  ),
  field2Label: Schema.optionalKey(Schema.String.annotate({ description: 'label of field2' })),
  field2Required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether field2 is required field' }),
  ),
  field3: Schema.optionalKey(Schema.Boolean.annotate({ description: 'whether to ask field3' })),
  field3Error: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message when field3 not provided' }),
  ),
  field3Label: Schema.optionalKey(Schema.String.annotate({ description: 'label of field3' })),
  field3Required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether field3 is required field' }),
  ),
  field4: Schema.optionalKey(Schema.Boolean.annotate({ description: 'whether to ask field4' })),
  field4Error: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message when field4 not provided' }),
  ),
  field4Label: Schema.optionalKey(Schema.String.annotate({ description: 'label of field4' })),
  field4Required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether field4 is required field' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: '“Please enjoy the complimentary Wifi”' }),
  ),
  name: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether name field is required',
  }),
  nameError: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message when name not provided' }),
  ),
  nameLabel: Schema.optionalKey(Schema.String.annotate({ description: 'label of name field' })),
  optout: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'whether to display “Do Not Store My Personal Information”',
    }),
  ),
  optoutLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for “Do Not Store My Personal Information”' }),
  ),
  pageTitle: Schema.String.annotate({ description: '“Welcome”' }),
  passphraseCancel: Schema.optionalKey(Schema.String.annotate({ description: '“Cancel”' })),
  passphraseError: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message when invalid passphrase is provided' }),
  ),
  passphraseLabel: Schema.optionalKey(Schema.String.annotate({ description: 'Passphrase' })),
  passphraseMessage: Schema.optionalKey(
    Schema.String.annotate({ description: '“Login using passphrase”' }),
  ),
  passphraseSubmit: Schema.optionalKey(Schema.String.annotate({ description: '“Sign in”' })),
  passphraseTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title for passphrase details page' }),
  ),
  poweredBy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'whether to show “Powered by Mist”',
  }),
  requiredFieldLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'label to denote required field' }),
  ),
  signInLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'label of the button to /signin' }),
  ),
  smsCarrierDefault: Schema.optionalKey(Schema.String.annotate({ description: '“Please Select”' })),
  smsCarrierError: Schema.optionalKey(
    Schema.String.annotate({ description: '“Please select a mobile carrier”' }),
  ),
  smsCarrierFieldLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for mobile carrier drop-down list' }),
  ),
  smsCodeCancel: Schema.optionalKey(
    Schema.String.annotate({ description: 'Label for cancel confirmation code submission' }),
  ),
  smsCodeError: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message when confirmation code is invalid' }),
  ),
  smsCodeFieldLabel: Schema.optionalKey(
    Schema.String.annotate({ description: '“Confirmation Code”' }),
  ),
  smsCodeMessage: Schema.optionalKey(
    Schema.String.annotate({ description: '“Enter the confirmation code”' }),
  ),
  smsCodeSubmit: Schema.optionalKey(
    Schema.String.annotate({ description: 'Label for confirmation code submit button' }),
  ),
  smsCodeTitle: Schema.optionalKey(Schema.String.annotate({ description: '“Access Code”' })),
  smsCountryFieldLabel: Schema.optionalKey(
    Schema.String.annotate({ description: '“Country Code”' }),
  ),
  smsCountryFormat: Schema.optionalKey(Schema.String.annotate({ description: '“+1”' })),
  smsHaveAccessCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Label for checkbox to specify that the user has access code',
    }),
  ),
  smsMessageFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'format of access code sms message. {{code}} and {{duration}} are place holders and should be retained as is.',
    }),
  ),
  smsNumberCancel: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for canceling mobile details for SMS auth' }),
  ),
  smsNumberError: Schema.optionalKey(
    Schema.String.annotate({ description: '“Invalid Mobile Number”' }),
  ),
  smsNumberFieldLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for field to provide mobile number' }),
  ),
  smsNumberFormat: Schema.optionalKey(
    Schema.String.annotate({ description: '“2125551212 (digits only)”' }),
  ),
  smsNumberMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
    }),
  ),
  smsNumberSubmit: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for submit button for code generation' }),
  ),
  smsNumberTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title for phone number details' }),
  ),
  smsUsernameFormat: Schema.optionalKey(Schema.String.annotate({ description: '“username”' })),
  smsValidityDuration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'how long confirmation code should be considered valid (in minutes)',
    }),
  ),
  sponsorBackLink: Schema.optionalKey(
    Schema.String.annotate({ description: '“Go back and edit request form”' }),
  ),
  sponsorCancel: Schema.optionalKey(Schema.String.annotate({ description: '“Cancel”' })),
  sponsorEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for Sponsor Email' }),
  ),
  sponsorEmailError: Schema.optionalKey(
    Schema.String.annotate({ description: '“Please provide valid sponsor email”' }),
  ),
  sponsorEmailTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'html template to replace/override default sponsor email template\n\nSponsor Email Template supports following template variables: \n * `approve_url`: Renders URL to approve the request; optionally &minutes=N query param can be appended to change the Authorization period of the guest, where N is a valid integer denoting number of minutes a guest remains authorized\n * `deny_url`: Renders URL to reject the request\n * `guest_email`: Renders Email ID of the guest\n * `guest_name`: Renders Name of the guest\n * `field1`: Renders value of the Custom Field 1\n * `field2`: Renders value of the Custom Field 2\n * `sponsor_link_validity_duration`: Renders validity time of the request (i.e. Approve/Deny URL)\n * `auth_expire_minutes`: Renders Wlan-level configured Guest Authorization Expiration time period (in minutes), If not configured then default (1 day in minutes)\n',
    }),
  ),
  sponsorInfoApproved: Schema.optionalKey(
    Schema.String.annotate({ description: '“Your request was approved by”' }),
  ),
  sponsorInfoDenied: Schema.optionalKey(
    Schema.String.annotate({ description: '“Your request was denied by”' }),
  ),
  sponsorInfoPending: Schema.optionalKey(
    Schema.String.annotate({ description: '“Your notification has been sent to”' }),
  ),
  sponsorName: Schema.optionalKey(
    Schema.String.annotate({ description: 'label for Sponsor Name' }),
  ),
  sponsorNameError: Schema.optionalKey(
    Schema.String.annotate({ description: '“Please provide sponsor’s name”' }),
  ),
  sponsorNotePending: Schema.optionalKey(
    Schema.String.annotate({ description: '“Please wait for them to acknowledge.”' }),
  ),
  sponsorRequestAccess: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '‘submit button label request Wifi Access and notify sponsor about guest request',
    }),
  ),
  sponsorSelectEmail: Schema.optionalKey(
    Schema.String.annotate({ description: '“Select Sponsor”' }),
  ),
  sponsorStatusApproved: Schema.optionalKey(
    Schema.String.annotate({ description: 'text to display if sponsor approves request' }),
  ),
  sponsorStatusDenied: Schema.optionalKey(
    Schema.String.annotate({ description: 'text to display when sponsor denies request' }),
  ),
  sponsorStatusPending: Schema.optionalKey(
    Schema.String.annotate({ description: 'text to display if request is still pending' }),
  ),
  sponsorSubmit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'submit button label to notify sponsor about guest request',
    }),
  ),
  sponsorsError: Schema.optionalKey(
    Schema.String.annotate({ description: '“Please select a sponsor”' }),
  ),
  sponsorsInfoApproved: Schema.optionalKey(
    Schema.String.annotate({ description: '“Your request was approved”' }),
  ),
  sponsorsInfoDenied: Schema.optionalKey(
    Schema.String.annotate({ description: '“Your request was denied”' }),
  ),
  sponsorsInfoPending: Schema.optionalKey(
    Schema.String.annotate({ description: '“Your notification has been sent to the sponsors”' }),
  ),
  tos: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  tosAcceptLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'prefix of the label of the link to go to /tos' }),
  ),
  tosError: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message when tos not accepted' }),
  ),
  tosLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'label of the link to go to /tos' }),
  ),
  tosText: Schema.optionalKey(
    Schema.String.annotate({ description: 'text of the Terms of Service' }),
  ),
}).annotate({ description: 'portal template wlan settings' })

export type WlanPortalTemplateSchema = Schema.Schema.Type<typeof WlanPortalTemplateSchema>

export const WxlanRuleSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literals(['allow', 'block']).annotate({ description: 'type of action, allow / block' }),
  ),
  blocked_apps: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'blocked apps (always blocking, ignoring action), the key of Get Application List',
    }),
  ),
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  dst_allow_wxtags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'tag list to indicate these tags are allowed access',
    }),
  ),
  dst_deny_wxtags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'tag list to indicate these tags are blocked access',
    }),
  ),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  order: Schema.Number.annotate({
    description:
      'the order how rules would be looked up, > 0 and bigger order got matched first, -1 means LAST, uniqueness not checked',
  }),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  src_wxtags: Schema.Array(Schema.String).annotate({
    description: 'tag list to determine if this rule would match',
  }),
}).annotate({ description: 'WXlan' })

export type WxlanRuleSchema = Schema.Schema.Type<typeof WxlanRuleSchema>

export const WxlanTagSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  last_ips: Schema.optionalKey(Schema.Array(Schema.String)),
  mac: Schema.optionalKey(Schema.NullOr(Schema.String)),
  match: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'ap_id',
        'app',
        'asset_mac',
        'client_mac',
        'hostname',
        'ip_range_subnet',
        'port',
        'radius_attr',
        'radius_group',
        'radius_username',
        'wlan_id',
        'psk_name',
        'psk_rule',
      ]),
    ),
  ),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.String.annotate({ description: 'The name' }),
  op: Schema.Literals(['in', 'not_in']).pipe(Schema.withDecodingDefault(Effect.succeed('in'))),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  resource_mac: Schema.optionalKey(Schema.NullOr(Schema.String)),
  services: Schema.optionalKey(Schema.Array(Schema.String)),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  specs: Schema.Array(
    Schema.Struct({
      port_range: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))).annotate({
        description: 'matched dst port, "0" means any',
      }),
      protocol: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('any'))).annotate({
        description:
          'tcp / udp / icmp / gre / any / ":protocol_number", `protocol_number` is between 1-254',
      }),
      subnets: Schema.Array(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(['0.0.0.0/0'])))
        .annotate({ description: 'matched dst subnet' }),
    }),
  ),
  subnet: Schema.optionalKey(Schema.String),
  type: Schema.Literals(['match', 'client', 'resource', 'subnet', 'spec']),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'list of values to match' }),
  ),
}).annotate({
  description:
    'WxLAN Tag\n* type:\n** client: created manually (e.g. on wireless client table, when they spot a device of interest, they can create an wxlan tag for it\n** resource: created automatically when we discover a network resource\n** subnet: create automatically when a subnet is discovered\n\n* match:\n** wlan_id, ap_id: values are a list of Wlan / Device ids\n** client_mac: values are a list of MAC addresses\n\n* radius_group: this is a smart tag that matches RADIUS-Filter-ID, Airespace-ACL-Name (VendorID=14179, VendorType=6) / Aruba-User-Role (VendorID=14823, VendorType=1)\n* radius_username: this matches the ATTR-User-Name(1)\n* radius_class: thie matches the ATTR-Class(25)\n* radius_attr: the values are [ “6=1”, “26=10.2.3.4” ], this support other RADIUS attributes where we know the type\n* radius_vendor: the values are [ “14179.10=1”, “14178.16=1.2.3.4” ], this matches vendor attributes and will be dynamically evaluated',
})

export type WxlanTagSchema = Schema.Schema.Type<typeof WxlanTagSchema>

export const WxlanTunnelSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  dmvpn: Schema.Struct({
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'whether DMVPN is enabled',
    }),
    holding_time: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'optional; the holding time for NHRP ‘registration requests’ and ‘resolution replies’ sent from the Mist AP (in seconds); default 600',
      }),
    ),
    host_routes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'optional; list of IPv4 DMVPN peer host ip-addresses to which traffic is forwarded',
      }),
    ),
  }).annotate({ description: 'Dynamic Multipoint VPN configurations' }),
  for_mgmt: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'determined during creation time and cannot be toggled. A management tunnel cannot be used by wxlan rule or by wlan',
  }),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  hello_interval: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(300),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(60)))
    .annotate({
      description:
        'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries.',
    }),
  hello_retries: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(2),
    Schema.isLessThanOrEqualTo(30),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(7))),
  hostname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'optional, overwrite the hostname in SCCRQ control message, default is “” or null, %H and %M can be used, which will be replace with corresponding values:\n* %H: name of the ap if provided (and will be stripped so it can be used for hostname) and fallbacks to MAC\n* %M: MAC (e.g. 5c5b350e0060)',
    }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  ipsec: Schema.Struct({
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'whether ipsec is enabled, requires DMVPN be enabled',
    }),
    psk: Schema.String.annotate({ description: 'ipsec pre-shared key' }),
  }).annotate({ description: 'IPSec-related configurations; requires DMVPN be enabled' }),
  is_static: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'whether it’s static/unmanaged (i.e. no control session). As the session configurations are not compatible, cannot be toggled.',
  }),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  mtu: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1500),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU' }),
  name: Schema.String.annotate({ description: 'The name of the tunnel' }),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  peers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'list of remote peers’ IP or hostname' }),
  ),
  router_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'optional, overwrite the router-id in SCCRQ control message, default is “0” or null, can also be an IPv4 address',
    }),
  ),
  secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'secret, ‘’ if no auth is used' }),
  ),
  sessions: Schema.Array(
    Schema.Struct({
      ap_as_session_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'if `use_ap_as_session_ids`==`true`, only apmac is supported right now. This is the name WLAN should use for wxtunnel_remote_id',
        }),
      ),
      comment: Schema.optionalKey(
        Schema.String.annotate({
          description: 'optional, user-specified string for display purpose',
        }),
      ),
      enable_cookie: Schema.optionalKey(Schema.Boolean),
      ethertype: Schema.optionalKey(Schema.Literals(['ethernet', 'vlan'])),
      local_session_id: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(4294967295),
        ).annotate({ description: '1-4294967295' }),
      ),
      'pseudo_802.1ad_enabled': Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'optional. Enables the pseudo 802.1ad QinQ mode where the AP device drops the outer vlan tag (QinQ). This mode is useful when tunneling Mist AP’s to some aggregation routers.',
      }),
      remote_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'remote-id of the session, has to be unique in the same tunnel',
        }),
      ),
      remote_session_id: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(4294967295),
        ).annotate({ description: '1-4294967295' }),
      ),
      use_ap_as_session_ids: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description: 'whether to use AP (last 4 bytes of MAC currently) as session ids',
      }),
    }),
  )
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({
      description:
        'sessions to be established with the tunnel. Has to be >= 1 in order for this tunnel to be useful. For management tunnel, it can only have 1',
    }),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  udp_port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'udp port if `use_udp`==`true`' }),
  ),
  use_udp: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'whether to use UDP instead of IP (proto=115, which is default of L2TPv3)',
  }),
}).annotate({ description: 'WxLAn Tunnel' })

export type WxlanTunnelSchema = Schema.Schema.Type<typeof WxlanTunnelSchema>

export const ZoneSchema = Schema.Struct({
  created_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  for_site: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  map_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'map where this zone is defined',
  }),
  modified_time: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.String.annotate({ description: 'The name of the zone' }),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  site_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  vertices: Schema.Array(
    Schema.Struct({
      x: Schema.Number.annotate({ description: 'x in pixel' }),
      y: Schema.Number.annotate({ description: 'y in pixel' }),
    }),
  )
    .check(Schema.isUnique())
    .annotate({
      description:
        'vertices used to define an area. It’s assumed that the last point connects to the first point and forms an closed area',
    }),
}).annotate({ description: 'Zone' })

export type ZoneSchema = Schema.Schema.Type<typeof ZoneSchema>
