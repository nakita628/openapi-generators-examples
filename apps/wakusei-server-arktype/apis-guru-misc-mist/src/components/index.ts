import { type } from 'arktype'

export const AssetOfInterestSchema = type({
  '_checkpoint_prep?': 'number',
  '_checkpoint_preparer?': 'number',
  '_checkpoint_scan?': 'number',
  '_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '_timestamp?': 'number',
  '_ttl?': 'number',
  'ap_mac?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'beam?': 'number',
  'by?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'curr_site?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'device_name?': 'string',
  'id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'last_seen?': 'number',
  'mac?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'manufacture?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'map_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'rssi?': 'number',
}).describe('')

export type AssetOfInterestSchema = typeof AssetOfInterestSchema.infer

export const InstallerDevicesSchema = type({
  'deviceprofile_name?': 'string',
  'for_site?': 'boolean',
  'height?': 'number',
  'map_id?': 'string.uuid',
  name: 'string',
  'orientation?': 'number',
  'replacing_mac?': type('string').describe('Onlif this is to replace an existing device'),
  'role?': type('string').describe('optional role for switch / gateway'),
  'site_id?': 'string.uuid',
  'site_name?': 'string',
  'x?': 'number',
  'y?': 'number',
})

export type InstallerDevicesSchema = typeof InstallerDevicesSchema.infer

export const ModelArrayStringSchema = type('string[]').describe('Claim Code')

export type ModelArrayStringSchema = typeof ModelArrayStringSchema.infer

export const ModelMlSchema = type({
  '[string]': type({ 'int?': 'number.integer', 'ple?': 'number.integer' }),
})

export type ModelMlSchema = typeof ModelMlSchema.infer

export const ModelObjectDeviceIdSchema = type({ device_id: 'string.uuid' })

export type ModelObjectDeviceIdSchema = typeof ModelObjectDeviceIdSchema.infer

export const ModelObjectEmailSchema = type({ email: 'string.email' })

export type ModelObjectEmailSchema = typeof ModelObjectEmailSchema.infer

export const ModelObjectMacsArrayStringSchema = type({ macs: 'string[]' })

export type ModelObjectMacsArrayStringSchema = typeof ModelObjectMacsArrayStringSchema.infer

export const MspSchema = type({
  'allow_mist?': 'boolean',
  'created_time?': 'number.integer',
  'id?': 'string.uuid',
  'logo_url?': type('string').describe('For advanced tier (uMSPs) only'),
  'name?': 'string',
  'tier?': "'base' | 'advanced'",
  'url?': type('string').describe('For advanced tier (uMSPs) only'),
})

export type MspSchema = typeof MspSchema.infer

export const OrgSiteSleWanResponseSchema = type({
  end: 'number',
  interval: 'number.integer',
  limit: 'number.integer',
  page: 'number.integer',
  results: type(
    type(
      type({
        'application-health?': 'number',
        'gateway-health?': 'number',
        'num_clients?': 'number',
        'num_gateways?': 'number',
        site_id: type('string.uuid').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'wan-link-health?': 'number',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  start: 'number',
  total: 'number.integer',
}).describe('')

export type OrgSiteSleWanResponseSchema = typeof OrgSiteSleWanResponseSchema.infer

export const OrgSiteSleWifiResponseSchema = type({
  end: 'number',
  interval: 'number.integer',
  limit: 'number.integer',
  page: 'number.integer',
  results: type(
    type(
      type({
        'ap-availability?': 'number',
        'ap-health?': 'number',
        'capacity?': 'number',
        'coverage?': 'number',
        'num_aps?': 'number',
        'num_clients?': 'number',
        'roaming?': 'number',
        site_id: type('string.uuid').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'successful-connect?': 'number',
        'throughput?': 'number',
        'time-to-connect?': 'number',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  start: 'number',
  total: 'number.integer',
}).describe('')

export type OrgSiteSleWifiResponseSchema = typeof OrgSiteSleWifiResponseSchema.infer

export const OrgSiteSleWiredResponseSchema = type({
  end: 'number',
  interval: 'number.integer',
  limit: 'number.integer',
  page: 'number.integer',
  results: type(
    type(
      type({
        'num_clients?': 'number',
        'num_switches?': 'number',
        site_id: type('string.uuid').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'switch-health?': 'number',
        'switch-stc?': 'number',
        'switch-throughput?': 'number',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  start: 'number',
  total: 'number.integer',
}).describe('')

export type OrgSiteSleWiredResponseSchema = typeof OrgSiteSleWiredResponseSchema.infer

export const AcctServerSchema = type({
  host: type('string').describe('ip / hostname of RADIUS server'),
  'keywrap_enabled?': 'boolean',
  'keywrap_format?': 'string',
  'keywrap_kek?': 'string',
  'keywrap_mack?': 'string',
  port: type('number.integer').describe('Acct port of RADIUS server'),
  secret: type('string').describe('secret of RADIUS server'),
}).describe('')

export type AcctServerSchema = typeof AcctServerSchema.infer

export const PrivilegesSchema = type({
  'for_site?': 'boolean',
  'msp_id?': type('string.uuid | null').describe('id of the MSP (if the org belongs to an MSP)'),
  'msp_logo_url?': type('string').describe(
    'logo of the MSP (if the MSP belongs to an Advanced tier)',
  ),
  'msp_name?': type('string | null').describe('name of the MSP (if the org belongs to an MSP)'),
  'msp_url?': type('string').describe(
    'custom url of the MSP (if the MSP belongs to an Advanced tier)',
  ),
  'name?': type('string').describe('name of the org/site/MSP depending on object scope'),
  'org_id?': type('string.uuid | null').describe('id of the org'),
  'org_name?': type('string').describe('name of the org (for a site belonging to org)'),
  'orggroup_ids?': type('string.uuid[]').describe(
    'list of orggroup ids (if the org belongs to an MSP)',
  ),
  role: type("'admin' | 'write' | 'read' | 'helpdesk' | 'installer'").describe(
    'access permissions',
  ),
  scope: type("'org' | 'site' | 'msp' | 'orggroup'").describe(
    'list of privileges the admin has on the MSP / OrgGroups / Orgs / Sites',
  ),
  'site_id?': type('string.uuid | null').describe('id of the site'),
  'sitegroup_ids?': type('string.uuid[]').describe('list of sitegroup ids'),
  'views?': type('string[]').describe(
    'Custom roles restrict Org users to specific UI views. This is useful for limiting UI access of Org users.\n\nYou can invite a new user or update existing users in your Org to this custom role. For this, specify view along with role when assigning privileges.\n\nBelow are the list of supported UI views. Note that this is UI only feature\nCustom roles restrict Org users to specific UI views. This is useful for limiting UI access of Org users.\n\nYou can invite a new user or update existing users in your Org to this custom role. For this, specify `view` along with `role` when assigning privileges.\n\nBelow are the list of supported UI views. Note that this is UI only feature\n\n| UI View | Description |\n| --- | --- |\n| `reporting` | full access to all analytics tools |\n| `marketing` | can view analytics and location maps |\n| `location` | can view and manage location maps |\n| `security` | can view and manage WLAN, rogues and authentication |\n| `switch_admin` | can view and manage Switch ports |\n| `mxedge_admin` | can view and manage Mist edges and Mist tunnels |\n| `lobby_admin` | full access to Org and Site Pre-shared keys |',
  ),
}).describe('Privilieges settings')

export type PrivilegesSchema = typeof PrivilegesSchema.infer

export const AdminSchema = type({
  'admin_id?': 'string.uuid',
  email: 'string.email',
  'enable_two_factor?': 'boolean',
  first_name: type('string').describe('for an invite, this is the original first name used'),
  'hours?': type('number.integer >= 1 & number.integer <= 168').describe(
    'how long the invite should be valid',
  ),
  last_name: type('string').describe('for an invite, this is the original last name used'),
  'oauth_google?': 'boolean',
  'phone?': type('string').describe('phone number (numbers only, including country code)'),
  'phone2?': type('string').describe(
    'secondary phone number (numbers only, including country code)',
  ),
  'privileges?': type(type(PrivilegesSchema).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of privileges the admin has on the MSP / Orgs / OrgGroups'),
  'session_expiry?': 'number.integer',
  'tags?': 'string[]',
  'two_factor_verified?': type('boolean').describe('two factor status'),
  'via_sso?': type('string').describe(
    'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
  ),
}).describe('Admin')

export type AdminSchema = typeof AdminSchema.infer

export const AlarmSchema = type({
  'ack_admin_id?': type('string.uuid').describe('UUID of the admin who acked the alarm'),
  'ack_admin_name?': type('string').describe('Name & Email ID of the admin who acked the alarm'),
  'acked?': type('boolean').describe('Whether the alarm is acked or not'),
  'acked_time?': type('number.integer').describe('Epoch (seconds) when the alarm was acked'),
  'aps?': type('string[]').describe(
    'additional information: List of MACs of the APs e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
  ),
  'bssids?': type('string[]').describe('List of BSSIDs'),
  count: type('number.integer').describe('Number of incident within an alarm window'),
  'gateways?': type('string[]').describe(
    'additional information: List of MACs of the gateways e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
  ),
  group: type('string').describe('Group of the alarm'),
  'hostnames?': type('string[]').describe(
    'additional information: List of Hostnames of the devices (AP/Switch/Gateway)',
  ),
  id: type('string.uuid').describe('UUID of the alarm'),
  last_seen: type('number.integer').describe(
    'Epoch (seconds) of the last incident/alarm within an alarm window',
  ),
  'note?': type('string').describe('Text describing the alarm'),
  'org_id?': type('string.uuid').describe('UUID of the org'),
  severity: type('string').describe('Severity of the alarm'),
  'site_id?': type('string.uuid').describe('UUID of the site'),
  'ssids?': type('string[]').describe('List of SSIDs'),
  'switches?': type('string[]').describe(
    'additional information: List of MACs of the switches e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
  ),
  timestamp: type('number.integer').describe('Epoch (seconds) of the first incident/alarm'),
  type: type('string').describe('Key-name of the alarm type'),
}).describe('additional information per alarm type    ')

export type AlarmSchema = typeof AlarmSchema.infer

export const DeliverySchema = type({
  'additional_emails?': type('string[]').describe(
    'List of additional email string to deliver the alarms via emails',
  ),
  enabled: type('boolean').describe('Whether to enable the alarm delivery via emails or not'),
  'to_org_admins?': type('boolean').describe(
    'Whether to deliver the alarms via emails to Org admins or not',
  ),
  'to_site_admins?': type('boolean').describe(
    'Whether to deliver the alarms via emails to Site admins or not',
  ),
}).describe('Delivery object to configure the alarm delivery')

export type DeliverySchema = typeof DeliverySchema.infer

export const AlarmtemplateSchema = type({
  'created_time?': 'number',
  delivery: DeliverySchema,
  'id?': 'string.uuid',
  'modified_time?': 'number',
  'name?': type('string').describe('Some string to name the alarm template'),
  'org_id?': 'string.uuid',
  rules: type({
    '[string]': type({ 'delivery?': DeliverySchema, 'enabled?': 'boolean' }),
  }).describe(
    'Alarm Rules object to configure the individual alarm keys/types. Property key is the alarm name.',
  ),
}).describe('Alarm Template')

export type AlarmtemplateSchema = typeof AlarmtemplateSchema.infer

export const AnomalySchema = type({
  events: type(type({})).array(),
  'since?': 'number',
  sle_baseline: 'number',
  sle_deviation: 'number',
  timestamp: 'number',
}).describe('Anomaly')

export type AnomalySchema = typeof AnomalySchema.infer

export const ApAeroscoutSchema = type({
  'enabled?': type('boolean').describe('whether to enable aeroscout config'),
  'host?': type('string | null').describe('required if enabled, aeroscout server host'),
  'locate_connected?': type('boolean').describe(
    'whether to enable the feature to allow wireless clients data received and sent to AES server for location calculation',
  ),
}).describe('Aeroscout AP settings')

export type ApAeroscoutSchema = typeof ApAeroscoutSchema.infer

export const ApBleSchema = type({
  'beacon_enabled?': type('boolean').describe('whether Mist beacons is enabled'),
  'beacon_rate?': type('number.integer').describe(
    'required if `beacon_rate_mode`==`custom`, 1-10, in number-beacons-per-second',
  ),
  'beacon_rate_mode?': "'default' | 'custom'",
  'beam_disabled?': type('number.integer[]').describe(
    'list of AP BLE location beam numbers (1-8) which should be disabled at the AP and not transmit location information (where beam 1 is oriented at the top the AP, growing counter-clock-wise, with 9 being the omni BLE beam)',
  ),
  'eddystone_uid_adv_power?': type('number.integer >= -100 & number.integer <= 20').describe(
    'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
  ),
  'eddystone_uid_beams?': 'string',
  'eddystone_uid_enabled?': type('boolean').describe(
    'only if `beacon_enabled`==`false`, Whether Eddystone-UID beacon is enabled',
  ),
  'eddystone_uid_freq_msec?': type('number.integer').describe(
    'Frequency (msec) of data emmit by Eddystone-UID beacon',
  ),
  'eddystone_uid_instance?': type('string').describe('Eddystone-UID instance for the device'),
  'eddystone_uid_namespace?': type('string').describe('Eddystone-UID namespace'),
  'eddystone_url_adv_power?': type('number.integer').describe(
    'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
  ),
  'eddystone_url_beams?': 'string',
  'eddystone_url_enabled?': type('boolean').describe(
    'only if `beacon_enabled`==`false`, Whether Eddystone-URL beacon is enabled',
  ),
  'eddystone_url_freq_msec?': type('number.integer').describe(
    'Frequency (msec) of data emmit by Eddystone-UID beacon',
  ),
  'eddystone_url_url?': type('string').describe('URL pointed by Eddystone-URL beacon'),
  'ibeacon_adv_power?': type('number.integer >= -100 & number.integer <= 20').describe(
    'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
  ),
  'ibeacon_beams?': 'string',
  'ibeacon_enabled?': type('boolean').describe(
    'can be enabled if `beacon_enabled`==`true`, whether to send iBeacon',
  ),
  'ibeacon_freq_msec?': type('number.integer').describe(
    'Frequency (msec) of data emmit for iBeacon',
  ),
  'ibeacon_major?': type('number.integer').describe('Major number for iBeacon'),
  'ibeacon_minor?': type('number.integer').describe('Minor number for iBeacon'),
  'ibeacon_uuid?': type('string.uuid').describe(
    'optional, if not specified, the same UUID as the beacon will be used',
  ),
  'power?': type('number.integer >= 1 & number.integer <= 10').describe(
    'required if `power_mode`==`custom`',
  ),
  'power_mode?': type('string').describe('default / custom'),
}).describe('BLE AP settings')

export type ApBleSchema = typeof ApBleSchema.infer

export const ApClientBridgeSchema = type({
  'auth?': type({
    'psk?': type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
    'type?': type("'open' | 'psk'").describe('wpa2-AES/CCMPp is assumed when `type`==`psk`'),
  }),
  'enabled?': type('boolean').describe(
    'when acted as client bridge:\n* only 5G radio can be used\n* will not serve as AP on any radios',
  ),
  'ssid?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('')

export type ApClientBridgeSchema = typeof ApClientBridgeSchema.infer

export const ApIotOutputSchema = type({
  'enabled?': type('boolean').describe('whether to enable a pin'),
  'name?': type('string').describe('optional; descriptive pin name'),
  'output?': type('boolean').describe(
    'whether the pin is configured as an output. DO and A1-A4 can be repurposed by changing',
  ),
  'pullup?': type("'internal' | 'external' | 'none'").describe(
    'the type of pull-up the pin uses (internal, external, none), default none',
  ),
  'value?': type('number.integer').describe('output pin signal level, default 0'),
}).describe('IoT output AP settings')

export type ApIotOutputSchema = typeof ApIotOutputSchema.infer

export const ApIotInputSchema = type({
  'enabled?': type('boolean').describe('whether to enable a pin'),
  'name?': type('string').describe('optional; descriptive pin name'),
  'pullup?': type("'internal' | 'external' | 'none'").describe(
    'the type of pull-up the pin uses (internal, external, none), default none',
  ),
}).describe('IoT Input AP settings')

export type ApIotInputSchema = typeof ApIotInputSchema.infer

export const ApIotSchema = type({
  'A1?': ApIotOutputSchema,
  'A2?': ApIotOutputSchema,
  'A3?': ApIotOutputSchema,
  'A4?': ApIotOutputSchema,
  'DI1?': ApIotInputSchema,
  'DI2?': ApIotInputSchema,
  'DO?': ApIotOutputSchema,
}).describe('IoT AP settings')

export type ApIotSchema = typeof ApIotSchema.infer

export const ApIpSchema = type({
  'dns?': type('string[]').describe('if `type`==`static`'),
  'dns_suffix?': type('string[]').describe('required if `type`==`static`'),
  'gateway?': type('string.ip.v4').describe('required if `type`==`static`'),
  'gateway6?': 'string.ip.v6',
  'ip?': type('string.ip.v4').describe('required if `type`==`static`'),
  'ip6?': 'string.ip.v6',
  'mtu?': 'number.integer',
  'netmask?': type('string.ip.v4').describe('required if `type`==`static`'),
  'netmask6?': 'string.ip.v6',
  'type?': type("'static' | 'dhcp'").describe('static / dhcp (default)'),
  'type6?': "'static' | 'dhcp'",
  'vlan_id?': type('number.integer').describe('management vlan id, default is 1 (untagged)'),
}).describe('IP AP settings')

export type ApIpSchema = typeof ApIpSchema.infer

export const ApLedSchema = type({
  'brightness?': 'number.integer',
  'enabled?': 'boolean',
}).describe('LED AP settings')

export type ApLedSchema = typeof ApLedSchema.infer

export const ApMeshSchema = type({
  'enabled?': type('boolean').describe('whether mesh is enabled on this AP'),
  'group?': type('number.integer | null').describe(
    'mesh group, base AP(s) will only allow remote AP(s) in the same mesh group to join, 1-9, optional',
  ),
  'role?': type("'base' | 'remote'").describe('base / remote'),
}).describe('Mesh AP settings')

export type ApMeshSchema = typeof ApMeshSchema.infer

export const AuthServerSchema = type({
  host: type('string').describe('ip / hostname of RADIUS server'),
  'keywrap_enabled?': 'boolean',
  'keywrap_format?': 'string',
  'keywrap_kek?': 'string',
  'keywrap_mack?': 'string',
  port: type('number.integer').describe('Auth port of RADIUS server'),
  secret: type('string').describe('secret of RADIUS server'),
}).describe('Authentication Server')

export type AuthServerSchema = typeof AuthServerSchema.infer

export const JunosRadiusConfigSchema = type({
  'acct_interim_interval?': type('number.integer >= 0 & number.integer <= 65535').describe(
    'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
  ),
  'acct_servers?': type(type(AcctServerSchema).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'auth_servers?': type(type(AuthServerSchema).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'auth_servers_retries?': type('number.integer').describe('radius auth session retries'),
  'auth_servers_timeout?': type('number.integer').describe('radius auth session timeout'),
  'coa_enabled?': 'boolean',
  'coa_port?': 'number.integer',
  'network?': type('string').describe(
    "use `network`or `source_ip`\nwhich network the RADIUS server resides, if there's static IP for this network, we'd use it as source-ip",
  ),
  'source_ip?': type('string').describe('use `network`or `source_ip`'),
}).describe('Junos Radius config')

export type JunosRadiusConfigSchema = typeof JunosRadiusConfigSchema.infer

export const RadsecSchema = type({
  'enabled?': 'boolean',
  'idle_timeout?': 'number.integer',
  'mxcluster_ids?': type('string.uuid[]').describe(
    'To use Org mxedges when this WLAN does not use mxtunnel, specify their mxcluster_ids.\nOrg mxedge(s) identified by mxcluster_ids',
  ),
  'server_name?': type('string').describe(
    'name of the server to verify (against the cacerts in Org Setting). Only if not Mist Edge.',
  ),
  'servers?': type(type({ 'host?': 'string', 'port?': 'number.integer' }))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of Radsec Servers. Only if not Mist Edge.'),
  'use_mxedge?': type('boolean').describe('use mxedge(s) as radsecproxy'),
  'use_site_mxedge?': type('boolean').describe(
    'To use Site mxedges when this WLAN does not use mxtunnel',
  ),
}).describe('Radsec settings')

export type RadsecSchema = typeof RadsecSchema.infer

export const ApPortConfigSchema = type({
  'additional_vlan_ids?': type('number.integer[]').describe(
    'additional VLAN IDs, only valid in mesh base mode',
  ),
  'disabled?': 'boolean',
  'dynamic_vlan?': type({
    'default_vlan_id?': 'number.integer',
    'enabled?': 'boolean',
    'type?': 'string',
    'vlans?': type({ '[string]': 'string' }),
  }).describe('optional dynamic vlan'),
  'enable_mac_auth?': type('boolean').describe(''),
  'forwarding?': "'all' | 'limited' | 'wxtunnel' | 'mxtunnel' | 'site_mxedge'",
  'mx_tunnel_id?': type('string.uuid').describe(
    'if `forwarding`==`mxtunnel`, vlan_ids comes from mxtunnel',
  ),
  'mxtunnel_name?': type('string').describe(
    'if `forwarding`==`site_mxedge`, vlan_ids comes from site_mxedge (`mxtunnels` under site setting)',
  ),
  'port_auth?': type("'none' | 'dot1x'").describe('When doing port auth'),
  'port_vlan_id?': type('number.integer').describe('if `forwrding`==`limited`'),
  'radius_config?': JunosRadiusConfigSchema,
  'radsec?': RadsecSchema,
  'vlan_id?': type('number.integer').describe(
    'optional to specify the vlan id for a tunnel if forwarding is for `wxtunnel`, `mxtunnel` or `site_mxedge`.\n* if vlan_id is not specified then it will use first one in vlan_ids[] of the mxtunnel.\n* if forwarding == site_mxedge, vlan_ids comes from site_mxedge (`mxtunnels` under site setting)',
  ),
  'vland_ids?': type('number.integer[]').describe('if `forwrding`==`limited`'),
  'wxtunnel_id?': type('string').describe(
    'if `forwarding`==`wxtunnel`, the port is bridged to the vlan of the session',
  ),
  'wxtunnel_remote_id?': type('string').describe(
    'if `forwarding`==`wxtunnel`, the port is bridged to the vlan of the session',
  ),
}).describe('')

export type ApPortConfigSchema = typeof ApPortConfigSchema.infer

export const ApRadioBandSchema = type({
  'allow_rrm_disable?': 'boolean',
  'ant_gain?': 'number.integer | null',
  'antenna_mode?': "'default' | '1x1' | '2x2' | '3x3' | '4x4'",
  'bandwidth?': type('20 | 40 | 80').describe(
    'channel width for the band, 20 / 40 / 80 / 160, 80 is only applicable for band_5 and 160 is only for band_6, ignored if channel is 0',
  ),
  'channel?': type('number.integer | null').describe(
    'For Device. (primary) channel for the band, 0 means using the Site Setting',
  ),
  'channels?': type('number.integer[] | null').describe(
    'For RFTemplates. List of channels, null or empty array means auto',
  ),
  'disabled?': type('boolean').describe('whether to disable the radio'),
  'power?': type('number.integer | null').describe(
    'TX power of the radio. For Devices, 0 mean using the Site Setting',
  ),
  'power_max?': type('number.integer | null').describe(
    'when power=0, max tx power to use, HW-specific values will be used if not set',
  ),
  'power_min?': type('number.integer | null').describe(
    'when power=0, min tx power to use, HW-specific values will be used if not set',
  ),
  'preamble?': "'short' | 'long' | 'auto'",
  'usage?': type("'24' | '5' | 'rrm'").describe('for band_24 radio'),
}).describe('Radio Band AP settings')

export type ApRadioBandSchema = typeof ApRadioBandSchema.infer

export const ApRadioSchema = type({
  'allow_rrm_disable?': 'boolean',
  'ant_gain_24?': type('number.integer').describe(
    'antenna gain for 2.4G - for models with external antenna only',
  ),
  'ant_gain_5?': type('number.integer').describe(
    'antenna gain for 5G - for models with external antenna only',
  ),
  'ant_gain_6?': type('number.integer').describe(
    'antenna gain for 6G - for models with external antenna only',
  ),
  'antenna_mode?': "'default' | '1x1' | '2x2' | '3x3' | '4x4'",
  'band_24?': ApRadioBandSchema,
  'band_24_usage?': type("'24' | '5' | 'auto'").describe(
    'if `band_24_usage`==`5`, by default, band_5 properties is used, if specific channel/bandwidth/power/... is desired, use the "band_5_on_24_radio"',
  ),
  'band_5?': ApRadioBandSchema,
  'band_5_on_24_radio?': ApRadioBandSchema,
  'band_6?': ApRadioBandSchema,
  'scanning_enabled?': type('boolean').describe('whether scanning radio is enabled'),
}).describe('Radio AP settings')

export type ApRadioSchema = typeof ApRadioSchema.infer

export const ApSwitchSettingSchema = type({
  'additional_vlan_ids?': type('number.integer[]').describe(
    'additional VLAN IDs, only valid in mesh base mode',
  ),
  'enable_vlan?': 'boolean',
  'port_vlan_id?': type('number.integer | string').describe('native VLAN id, optional'),
  'vlan_ids?': type('number.integer[]').describe('list of VLAN ids this'),
})

export type ApSwitchSettingSchema = typeof ApSwitchSettingSchema.infer

export const ApSwitchSchema = type({
  'enabled?': 'boolean',
  'eth0?': ApSwitchSettingSchema,
  'eth1?': ApSwitchSettingSchema,
  'eth2?': ApSwitchSettingSchema,
  'eth3?': ApSwitchSettingSchema,
  'module?': ApSwitchSettingSchema,
  'wds?': ApSwitchSettingSchema,
}).describe('for people who want to fully control the vlans (advanced)')

export type ApSwitchSchema = typeof ApSwitchSchema.infer

export const ApUsbSchema = type({
  'cacert?': type('string | null').describe('only if `type`==`imagotag`'),
  'channel?': type('number.integer').describe(
    'only if `type`==`imagotag`\nchannel selection, not needed by default, required for manual channel override only',
  ),
  'enabled?': type('boolean').describe('whether to enable any usb config'),
  'host?': type('string').describe('only if `type`==`imagotag`'),
  'port?': type('number.integer').describe('only if `type`==`imagotag`'),
  'type?': type("'imagotag' | 'solum' | 'hanshow'").describe('usb config type'),
  'verify_cert?': type('boolean').describe(
    'only if `type`==`imagotag`, whether to turn on SSL verification',
  ),
  'vlan_id?': type('number.integer').describe('only if `type`==`solum` or `type`==`hanshow`'),
}).describe('USB AP settings')

export type ApUsbSchema = typeof ApUsbSchema.infer

export const ApitokenSchema = type({
  'created_by?': type('string | null').describe(
    'for Org token only. email of the token creator / null if creator is deleted',
  ),
  'created_time?': 'number.integer',
  'id?': 'string.uuid',
  'key?': 'string',
  'last_used?': 'number.integer | null',
  'name?': type('string').describe('name of the token'),
  'org_id?': 'string.uuid',
  'privileges?': type(type(PrivilegesSchema).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of privileges the token has on the orgs/sites'),
}).describe('API Token')

export type ApitokenSchema = typeof ApitokenSchema.infer

export const AptemplateSchema = type({
  ap_matching: type({
    'enabled?': 'boolean',
    'rules?': type(
      type(
        type({
          'match_model?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'name?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'port_config?': type({ '[string]': ApPortConfigSchema }).describe(
            'The property key is the interface(s) name (e.g. "eth1,eth2")',
          ),
        }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  }),
  'created_time?': 'number',
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  'modified_time?': 'number',
  'org_id?': 'string.uuid',
  'site_id?': 'string.uuid',
  'wifi?': type({
    'cisco_enabled?': 'boolean',
    'disable_11k?': 'boolean',
    'disable_radios_when_power_constrained?': 'boolean',
    'enable_arp_spoof?': 'boolean',
    'enable_shared_radio_scanning?': 'boolean',
    'enabled?': 'boolean',
    'locate_connected?': 'boolean',
    'locate_unconnected?': 'boolean',
    'mesh_allow_dfs?': 'boolean',
    'mesh_enable_crm?': 'boolean',
    'mesh_enabled?': 'boolean',
    'proxy_arp?': 'boolean',
  }),
}).describe('')

export type AptemplateSchema = typeof AptemplateSchema.infer

export const AssetSchema = type({
  'created_time?': 'number',
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  mac: type('string').describe('bluetooth MAC'),
  'map_id?': 'string.uuid',
  'modified_time?': 'number',
  name: type('string').describe('name / label of the device'),
  'org_id?': 'string.uuid',
  'site_id?': 'string.uuid',
  'tag_id?': 'string.uuid',
}).describe('Asset')

export type AssetSchema = typeof AssetSchema.infer

export const AssetFilterSchema = type({
  'ap_mac?': 'string',
  'beam?': 'number.integer',
  'created_time?': 'number',
  'disasbled?': type('boolean').describe('whether the asset filter is disabled'),
  'eddystone_uid_namespace?': type('string').describe(
    'eddystone uid namespace used to filter assets',
  ),
  'eddystone_url?': type('string').describe('eddystone url used to filter assets'),
  'for_site?': 'boolean',
  'ibeacon_major?': type('number.integer').describe('ibeacon major value used to filter assets'),
  'ibeacon_uuid?': type('string.uuid').describe('ibeacon uuid used to filter assets'),
  'id?': 'string.uuid',
  'mfg_company_id?': type('number.integer').describe(
    'ble manufacturing-specific company-id used to filter assets',
  ),
  'modified_time?': 'number',
  name: 'string',
  'org_id?': 'string.uuid',
  'rssi?': 'number.integer',
  'service_uuid?': type('string.uuid').describe('ble service data uuid used to filter assets'),
  'site_id?': 'string.uuid',
}).describe('Asset Filter')

export type AssetFilterSchema = typeof AssetFilterSchema.infer

export const AutoPreemptionSchema = type({
  'day_of_week?': "'any' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'",
  'enabled?': type('boolean').describe('whether auto preemption should happen'),
  'time_of_day?': type('string').describe('any / HH:MM (24-hour format)'),
}).describe('schedule to preempt ap’s which are not connected to preferred peer')

export type AutoPreemptionSchema = typeof AutoPreemptionSchema.infer

export const BeaconSchema = type({
  'created_time?': 'number',
  'eddystone_instance?': type('string').describe(
    'Eddystone-UID instance (6 bytes) in hexstring format',
  ),
  'eddystone_namespace?': type('string').describe(
    'Eddystone-UID namespace (10 bytes) in hexstring format',
  ),
  'eddystone_url?': type('string').describe('Eddystone-URL url'),
  'for_site?': 'boolean',
  'ibeacon_major?': type('number.integer').describe('bluetooth tag major'),
  'ibeacon_minor?': type('number.integer').describe('bluetooth tag minor'),
  'ibeacon_uuid?': type('string.uuid').describe('bluetooth tag UUID'),
  'id?': 'string.uuid',
  'mac?': type('string').describe(
    'optiona, MAC of the beacon, currently used only to identify battery voltage',
  ),
  'map_id?': type('string.uuid').describe('map where the device belongs to'),
  'modified_time?': 'number',
  'name?': type('string').describe('name / label of the device'),
  'org_id?': 'string.uuid',
  'power?': type('number.integer >= -12 & number.integer <= 100').describe('in dBm'),
  'site_id?': 'string.uuid',
  'type?': "'ibeacon' | 'eddystone-uid' | 'eddystone-url'",
  'x?': type('number').describe('x in pixel'),
  'y?': type('number').describe('y in pixel'),
}).describe('Beacon')

export type BeaconSchema = typeof BeaconSchema.infer

export const CaptureSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type({
                  'ap_mac?': 'string | null',
                  'client_mac?': type('string | null').describe(
                    'client mac, required if `type`==`client`; optional otherwise',
                  ),
                  'duration?': type('number.integer <= 86400').describe(
                    'duration of the capture, in seconds',
                  ),
                  'includes_mcast?': 'boolean',
                  'max_pkt_len?': 'number.integer <= 2048',
                  'num_packets?': type('number.integer').describe(
                    'number of packets to capture, 0 for unlimited, default is 1024 for client-capture',
                  ),
                  'ssid?': type('string | null').describe('optional filter by ssid'),
                  type: type("'client'").describe('client'),
                }).describe('Initiate a Client Packet Capture'),
              ).or(
                type({
                  'ap_mac?': 'string | null',
                  'client_mac?': type('string | null').describe(
                    'client mac, required if `type`==`client`; optional otherwise',
                  ),
                  'duration?': type('number.integer <= 86400').describe(
                    'duration of the capture, in seconds',
                  ),
                  'includes_mcast?': 'boolean',
                  'max_pkt_len?': 'number.integer <= 2048',
                  'num_packets?': type('number.integer').describe(
                    'number of packets to capture, 0 for unlimited',
                  ),
                  'ssid?': type('string | null').describe('optional filter by ssid'),
                  type: type("'new_assoc'").describe('new-assoc'),
                }).describe('Initiate a packet Capture for New Wireless Client Associations'),
              ),
            ).or(
              type({
                'ap_mac?': 'string | null',
                'duration?': type('number.integer <= 86400').describe(
                  'duration of the capture, in seconds',
                ),
                'format?': type("'pcap' | 'string'").describe('pcap format'),
                'max_pkt_len?': type('number.integer <= 2048').describe(
                  'max_len of each packet to capture',
                ),
                'num_packets?': type('number.integer').describe(
                  'number of packets to capture, 0 for unlimited',
                ),
                'tcpdump_expression?': type('string').describe('tcpdump expression'),
                type: type("'wired'").describe('wired'),
              }).describe('Initiate a Wired Packet Capture'),
            ),
          ).or(
            type({
              'ap_mac?': 'string | null',
              'band?': "'24' | '5' | '6' | '24,5,6'",
              'duration?': type('number.integer <= 86400').describe(
                'duration of the cpture, in seconds',
              ),
              'format?': type("'pcap' | 'string'").describe('pcap format'),
              'max_pkt_len?': type('number.integer <= 2048').describe(
                'max_len of each packet to capture',
              ),
              'num_packets?': type('number.integer').describe(
                'number of packets to capture, 0 for unlimited',
              ),
              'ssid?': 'string',
              type: type("'wlan'").describe('wlan'),
              'wlan_id?': type('string.uuid').describe('WLAN ID'),
            }).describe('Initiate a WLAN Packet Capture'),
          ),
        ).or(
          type({
            'ap_mac?': 'string | null',
            'band?': type("'24' | '5' | '6' | '24,5,6'").describe('only used for radiotap'),
            'client_mac?': 'string | null',
            'duration?': type('number.integer <= 86400').describe(
              'duration of the cpture, in seconds',
            ),
            'format?': "'pcap' | 'stream'",
            'max_pkt_len?': type('number.integer <= 2048').describe(
              'max_len of each packet to capture',
            ),
            'num_packets?': type('number.integer >= 0').describe(
              'number of packets to capture, 0 for unlimited',
            ),
            'radiotap_tcpdump_expression?': type('string').describe(
              'tcpdump expression for radiotap interface (802.11 + radio headers)',
            ),
            'ssid?': 'string | null',
            'tcpdump_expression?': type('string').describe(
              'tcpdump expression common for wired,radiotap',
            ),
            type: type("'radiotap,wired'").describe('radiotap,wired'),
            'wired_tcpdump_expression?': type('string').describe('tcpdump expression for wired'),
            'wireless_tcpdump_expression?': type('string').describe(
              'tcpdump expression for radiotap interface (802.11)',
            ),
            'wlan_id?': type('string').describe('wlan id associated with the respective ssid.'),
          }).describe('Initiate a Radiotap Packet Capture and Wired Packet Capture'),
        ),
      ).or(
        type({
          'ap_mac?': 'string | null',
          'band?': "'24' | '5' | '6' | '24,5,6'",
          'client_mac?': 'string | null',
          'duration?': type('number.integer <= 86400').describe(
            'duration of the cpture, in seconds',
          ),
          'format?': "'pcap' | 'stream'",
          'max_pkt_len?': type('number.integer <= 2048').describe(
            'max_len of each packet to capture',
          ),
          'num_packets?': type('number.integer >= 0').describe(
            'number of packets to capture, 0 for unlimited',
          ),
          'ssid?': 'string',
          'tcpdump_expression?': type('string').describe('tcpdump expression specific to radiotap'),
          type: type("'radiotap'").describe('radiotap'),
          'wlan_id?': type('string').describe('wlan id associated with the respective ssid.'),
        }).describe('Initiate a Radiotap Packet Capture'),
      ),
    ).or(
      type({
        'duration?': type('number.integer >= 0 & number.integer <= 86400').describe(
          'duration of the cpture, in seconds',
        ),
        'format?': "'stream' | 'pcap'",
        'gateways?': type({
          '[string]': type({
            'ports?': type({
              '[string]': type({
                'tcpdump_expression?': type('string').describe('tcpdump expression per port'),
              }),
            }).describe('Property key is the port ID'),
          }),
        }).describe('List of SSRs. Property key is the SSR MAC'),
        'max_pkt_len?': type('number.integer >= 0 & number.integer <= 2048').describe(
          'max_len of each packet to capture',
        ),
        'num_packets?': type('number.integer >= 0').describe(
          'number of packets to capture, 0 for unlimited',
        ),
        type: "'gateway'",
      }),
    ),
  ).or(
    type({
      'ap_mac?': type('string | null').describe('filter by ap_mac'),
      'band?': type("'24' | '5' | '6'").describe('Only Single value allowed'),
      'channel?': type('string').describe(
        'specify the channel value where scan PCAP has to be started',
      ),
      'client_mac?': type('string').describe('filter by client mac'),
      'duration?': type('number.integer >= 0 & number.integer <= 86400').describe(
        'duration of the capture, in seconds',
      ),
      'format?': "'pcap' | 'stream'",
      'max_pkt_len?': type('number.integer >= 128 & number.integer <= 2048').describe(
        'max_len of each packet to capture',
      ),
      'num_packets?': type('number.integer').describe(
        'number of packets to capture, 0 for unlimited',
      ),
      'tcpdump_expression?': type('string').describe(
        'tcpdump expression, port specific if specified under ports dict, otherwise applicable across ports if specified at top level of payload. Port specific value overrides top level value when both exist.',
      ),
      type: 'string',
      'width?': type('string').describe('specify the bandwidth value with respect to the channel.'),
    }),
  ),
)
  .or(
    type({
      'duration?': type('number.integer >= 0 & number.integer <= 86400').describe(
        'duration of the capture, in seconds',
      ),
      'format?': "'pcap' | 'stream'",
      'max_pkt_len?': type('number.integer >= 128 & number.integer <= 2048').describe(
        'max_len of each packet to capture',
      ),
      'num_packets?': type('number.integer').describe(
        'number of packets to capture, 0 for unlimited',
      ),
      'switches?': type({
        '[string]': type({
          'ports?': type({ '[string]': type(type({})).or('null') }).describe(
            'Property key is the interface name',
          ),
        }),
      }).describe('Property key is the switch mac'),
      'tcpdump_expression?': type('string').describe(
        'tcpdump expression, port specific if specified under ports dict, otherwise applicable across ports if specified at top level of payload. Port specific value overrides top level value when both exist.',
      ),
      'type?': "'switch'",
    }),
  )
  .describe('')

export type CaptureSchema = typeof CaptureSchema.infer

export const CoaServerSchema = type({
  disable_event_timestamp_check: 'boolean',
  enabled: 'boolean',
  ip: 'string.ip.v4',
  port: 'string',
  secret: 'string',
}).describe('CoA Server')

export type CoaServerSchema = typeof CoaServerSchema.infer

export const ConstDeviceApSchema = type({
  'ap_type?': 'string',
  'band24?': type({
    'max_clients?': 'number.integer',
    'max_power?': 'number.integer',
    'min_power?': 'number.integer',
  }),
  'band5?': type({
    'max_clients?': 'number.integer',
    'max_power?': 'number.integer',
    'min_power?': 'number.integer',
  }),
  'band6?': type({
    'max_clients?': 'number.integer',
    'max_power?': 'number.integer',
    'min_power?': 'number.integer',
  }),
  'ce_dfs_ok?': 'boolean',
  'cisco_pace?': 'boolean',
  'description?': 'string',
  'disallowed_channels?': type({
    '[string]': type({ '[string]': 'number.integer[]' }).describe(
      'Property key is the RF band (e.g. "band5")',
    ),
  }).describe('Property key is a list of country codes (e.g. "GB, DE")'),
  'display?': 'string',
  'extio?': type({
    '[string]': type({ 'default_dir?': "'IN' | 'OUT'", 'input?': 'boolean', 'output?': 'boolean' }),
  }).describe('Property key is the GPIO port name (e.g. "D0", "A1")'),
  'fcc_dfs_ok?': 'boolean',
  'has_11ax?': 'boolean',
  'has_compass?': 'boolean',
  'has_ext_ant?': 'boolean',
  'has_extio?': 'boolean',
  'has_height?': 'boolean',
  'has_module_port?': 'boolean',
  'has_poe_out?': 'boolean',
  'has_scanning_radio?': 'boolean',
  'has_selectable_radio?': 'boolean',
  'has_usb?': 'boolean',
  'has_vble?': 'boolean',
  'has_wifi_band24?': 'boolean',
  'has_wifi_band5?': 'boolean',
  'has_wifi_band6?': 'boolean',
  'max_poe_out?': 'number.integer',
  'max_wlans?': 'number.integer',
  'model?': 'string',
  'other_dfs_ok?': 'boolean',
  'outdoor?': 'boolean',
  'radios?': type({ '[string]': 'string' }).describe(
    'Property key is the radio number (e.g. r0, r1, ...). Property value is the RF band (e.g. "24", "5", ...)',
  ),
  'shared_scanning_radio?': 'boolean',
  'type?': "'ap'",
  'unmanaged?': 'boolean',
  'vble?': type({
    'beacon_rate?': 'number.integer',
    'beams?': 'number.integer',
    'power?': 'number.integer',
  }),
}).describe('')

export type ConstDeviceApSchema = typeof ConstDeviceApSchema.infer

export const ConstDeviceGatewaySchema = type({
  'defaults?': type({
    '[string]': type('string').describe('list of interfaces names (e.g. "ge-0/0/3,ge-1/0/3")'),
  }).describe('Object Key is the interface type name (e.g. "lan_ports", "wan_ports", ...)'),
  'description?': 'string',
  'experimental?': 'boolean',
  'fans_pluggable?': 'boolean',
  'ha_node0_fpc?': 'number.integer',
  'ha_node1_fpc?': 'number.integer',
  'has_bgp?': 'boolean',
  'has_fxp0?': 'boolean',
  'has_ha_control?': 'boolean',
  'has_ha_data?': 'boolean',
  'has_irb?': 'boolean',
  'has_poe_out?': 'boolean',
  'has_snapshot?': 'boolean',
  'irb_disabled_by_default?': 'boolean',
  'model?': 'string',
  'number_fans?': 'number.integer',
  'oc_device?': 'boolean',
  'pic?': type({
    '[string]': type('string').describe('list of type and number of ports (e.g. "mge*8, ge*16")'),
  }).describe('Object Key is the PIC number'),
  'ports?': type({
    'display?': 'string',
    'pci_address?': 'string',
    'speed?': 'number.integer',
  }).describe('Object Key is the interface name (e.g. "ge-0/0/1", ...)'),
  'sub_required?': 'string',
  't128_device?': 'boolean',
  'type?': "'gateway'",
})

export type ConstDeviceGatewaySchema = typeof ConstDeviceGatewaySchema.infer

export const ConstDeviceSwitchSchema = type({
  'alias?': 'string',
  'defaults?': type({ '_ports?': 'string' }),
  'description?': 'string',
  'display?': 'string',
  'evolved_os?': 'boolean',
  'evpn_ri_type?': 'string',
  'experimental?': 'boolean',
  'fans_pluggable?': 'boolean',
  'has_bgp?': 'boolean',
  'has_ets?': 'boolean',
  'has_evpn?': 'boolean',
  'has_irb?': 'boolean',
  'has_poe_out?': 'boolean',
  'has_snapshot?': 'boolean',
  'has_vc?': 'boolean',
  'model?': 'string',
  'modular?': 'boolean',
  'no_shaping_rate?': 'boolean',
  'number_fans?': 'number.integer',
  'oc_device?': 'boolean',
  'oob_interface?': 'string',
  'packet_action_drop_only?': 'boolean',
  'pic?': type({
    '[string]': type('string').describe('list of type and number of ports (e.g. "mge*8, ge*16")'),
  }).describe('Object Key is the PIC number'),
  'sub_required?': 'string',
  'type?': "'switch'",
})

export type ConstDeviceSwitchSchema = typeof ConstDeviceSwitchSchema.infer

export const ConstDeviceUnknownSchema = type({
  'ap_type?': 'string',
  'description?': 'string',
  'display?': 'string',
  'has_extio?': 'boolean',
  'has_vble?': 'boolean',
  'has_wifi_band24?': 'boolean',
  'has_wifi_band5?': 'boolean',
  'model?': 'string',
  'unmanaged?': 'boolean',
})

export type ConstDeviceUnknownSchema = typeof ConstDeviceUnknownSchema.infer

export const CurdUiSettingsSchema = type({
  created_time: 'number',
  'defaultScopeId?': 'string',
  'defaultScopeType?': 'string',
  'defaultTimeRange?': type({
    'end?': 'number.integer',
    'endDate?': 'string',
    'interval?': 'string',
    'name?': 'string',
    'shortName?': 'string',
    'start?': 'number.integer',
    'usePreset?': 'boolean',
  }),
  description: 'string',
  for_site: 'boolean',
  id: 'string.uuid',
  'isCustomDataboard?': 'boolean',
  'isScopeLinked?': 'boolean',
  'isTimeRangeLinked?': 'boolean',
  modified_time: 'number',
  'name?': 'string',
  org_id: 'string.uuid',
  purpose: 'string',
  site_id: 'string.uuid',
  'tiles?': type(
    type(
      type({
        'chartBand?': 'string',
        'chartColor?': 'string',
        'chartDirection?': 'string',
        'chartRankBy?': 'string',
        'chartType?': 'string',
        'colspan?': 'number.integer',
        'column?': 'number.integer',
        'hideEmptyRows?': 'boolean',
        'id?': 'string',
        'metric?': type({ 'apiName?': 'string' }),
        'name?': 'string',
        'row?': 'number.integer',
        'rowspan?': 'number.integer',
        'scopeId?': 'string',
        'scopeType?': 'string',
        'sortedColumns?': 'unknown',
        'timeRange?': type({
          'end?': 'number',
          'endDate?': 'string',
          'interval?': 'string',
          'name?': 'string',
          'shortName?': 'string',
          'start?': 'number.integer',
          'usePreset?': 'boolean',
        }),
        'trendType?': 'string',
        'vizType?': 'string',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).describe('CURD UI Settings')

export type CurdUiSettingsSchema = typeof CurdUiSettingsSchema.infer

export const DeviceApSchema = type({
  'aeroscout?': ApAeroscoutSchema,
  'ble_config?': ApBleSchema,
  'centrak?': type({ 'enabled?': 'boolean' }),
  'client_bridge?': ApClientBridgeSchema,
  'created_time?': 'number',
  'deviceprofile_id?': 'string.uuid | null',
  'disable_eth1?': type('boolean').describe('whether to disable eth1 port'),
  'disable_eth2?': type('boolean').describe('whether to disable eth2 port'),
  'disable_eth3?': type('boolean').describe('whether to disable eth3 port'),
  'disable_module?': type('boolean').describe('whether to disable module port'),
  'for_site?': 'boolean',
  'height?': type('number').describe('height, in meters, optional'),
  'id?': 'string.uuid',
  'image1_url?': 'string | null',
  'image2_url?': 'string | null',
  'image3_url?': 'string | null',
  'iot_config?': ApIotSchema,
  'ip_config?': ApIpSchema,
  'led?': ApLedSchema,
  'locked?': type('boolean').describe('whether this map is considered locked down'),
  'map_id?': type('string.uuid').describe('map where the device belongs to'),
  'mesh?': ApMeshSchema,
  'modified_time?': 'number',
  'name?': 'string',
  'notes?': type('string').describe('any notes about this AP'),
  'ntp_servers?': 'string[]',
  'org_id?': 'string.uuid',
  'orientation?': type('number >= 0 & number <= 359').describe(
    'orientation, 0-359, in degrees, up is 0, right is 90.',
  ),
  'poe_passthrough?': type('boolean').describe(
    'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
  ),
  'port_config?': type({ '[string]': ApPortConfigSchema }).describe(
    'eth0 is allowed in mesh relay mode, otherwise eth0 is not allowed here. \nThe property key is the interface(s) name (e.g. "eth1" or"eth1,eth2")',
  ),
  'pwr_config?': type({
    'base?': type('number').describe(
      'additional power to request during negotiating with PSE over PoE, in mW',
    ),
    'prefer_usb_over_wifi?': type('boolean').describe(
      'whether to enable power out to peripheral, meanwhile will reduce power to wifi (only for AP45 at power mode)',
    ),
  }).describe('power related configs'),
  'radio_config?': ApRadioSchema,
  'site_id?': 'string.uuid',
  'uplink_port_config?': type({
    'dot1x?': type('boolean').describe(
      "Whether to do 802.1x against uplink switch. When enaled, AP cert will be used to do EAP-TLS and the Org's CA Cert has to be provisioned at the switch",
    ),
  }),
  'usb_config?': ApUsbSchema,
  'vars?': type({}).describe(
    'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
  ),
  'x?': type('number').describe('x in pixel'),
  'y?': type('number').describe('y in pixel'),
}).describe('AP')

export type DeviceApSchema = typeof DeviceApSchema.infer

export const JunosDhcpdSchema = type({ 'enabled?': 'boolean' })
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['enabled'].includes(key) ||
        type({
          'dns_servers?': type('string[]').describe(
            'if `type`==`local` - optional, if not defined, system one will be used',
          ),
          'dns_suffix?': type('string[]').describe(
            'if `type`==`local` - optional, if not defined, system one will be used',
          ),
          'fixed_bindings?': type({
            '[string]': type({ 'ip?': 'string', 'name?': 'string' }),
          }).describe('The property key is the MAC Address'),
          'gateway?': type('string').describe(
            'if `type`==`local` - optional, `ip` will be used if not provided',
          ),
          'ip_end?': type('string').describe('if `type`==`local`'),
          'ip_start?': type('string').describe('if `type`==`local`'),
          'options?': type({
            '[string]': type({
              'type?':
                "'string' | 'boolean' | 'ip' | 'hex' | 'int16' | 'int32' | 'uint16' | 'uint32'",
              'value?': 'string',
            }),
          }).describe('Property key is the DHCP option number'),
          'servers?': type('string[]').describe('if `type`==`relay`'),
          'type?': type("'local' | 'relay'").describe('DHCP Server (local) or DHCP Relay (relay)'),
          'vendor_encapulated?': type({
            '[string]': type({
              'type?':
                "'string' | 'boolean' | 'ip' | 'hex' | 'int16' | 'int32' | 'uint16' | 'uint32'",
              'value?': 'string',
            }),
          }).describe(
            'Property key is <enterprise number>:<sub option code>, with\n* enterprise number: 1-65535  (https://www.iana.org/assignments/enterprise-numbers/enterprise-numbers)\n* sub option code: 1-255, sub-option code',
          ),
        }).allows(value),
    ),
  )
  .describe('if DHCP Server/Relay is intended. The property key is the network name')

export type JunosDhcpdSchema = typeof JunosDhcpdSchema.infer

export const JunosIpConfigSchema = type({
  'dns?': 'string[]',
  'dns_suffix?': 'string[]',
  'gateway?': 'string',
  'ip?': 'string',
  'netmask?': type('string').describe('used only if `subnet` is not specified in `networks`'),
  'network?': type('string').describe(
    'the network where this mgmt IP reside, this will be used as default network for outbound-ssh, dns, ntp, dns, tacplus, radius, syslog, snmp',
  ),
  'type?': "'static' | 'dynamic'",
  'use_mgmt_vrf?': type('boolean').describe(
    'for host-out traffic (NTP/TACPLUS/RADIUS/SYSLOG/SNMP)',
  ),
}).describe('Junos IP Config')

export type JunosIpConfigSchema = typeof JunosIpConfigSchema.infer

export const JunosOobIpConfigSchema = type({
  'dns?': 'string[]',
  'dns_suffix?': 'string[]',
  'gateway?': 'string',
  'ip?': 'string',
  'netmask?': type('string').describe('used only if `subnet` is not specified in `networks`'),
  'network?': type('string').describe('optional, the network to be used for mgmt'),
  'type?': "'static' | 'dynamic'",
  'use_mgmt_vrf?': type('boolean').describe(
    'if supported on the platform. If enabled, DNS will be using this routing-instance, too',
  ),
  'use_mgmt_vrf_for_host_out?': type('boolean').describe(
    'whether to use `mgmt_junos` for host-out traffic (NTP/TACPLUS/RADIUS/SYSLOG/SNMP), if alternative service is desired',
  ),
})
  .narrow((data) =>
    Object.entries(data).every(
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
        type({
          'ip?': 'string',
          'netmask?': type('string').describe(
            'used only if `subnet` is not specified in `networks`',
          ),
          'network?': type('string').describe('optional, the network to be used for mgmt'),
          'type?': "'static' | 'dynamic'",
        })
          .describe(
            '- If HA configuration: key parameter will be nodeX (eg: node1)\n- If there are 2 routing engines, re1 mgmt IP has to be set separately (if desired): key parameter = `re1`',
          )
          .allows(value),
    ),
  )
  .describe('Junos out-of-band (vme/em0/fxp0) IP config')

export type JunosOobIpConfigSchema = typeof JunosOobIpConfigSchema.infer

export const JunosIpConfigGatewaySchema = type({
  'dns?': type('string[]').describe('except for out-of-band interface (vme/em0/fxp0)'),
  'dns_suffix?': type('string[]').describe('except for out-of-band interface (vme/em0/fxp0)'),
  'gateway?': type('string').describe('except for out-of-band interface (vme/em0/fxp0)'),
  'ip?': 'string',
  'netmask?': type('string').describe('used only if `subnet` is not specified in `networks`'),
  'network?': type('string').describe('optional, the network to be used for mgmt'),
  'poser_password?': type('string').describe('if `type`==`pppoe`'),
  'ppoe_username?': type('string').describe('if `type`==`pppoe`'),
  'pppoe_auth?': type("'none' | 'chap' | 'pap'").describe('if `type`==`pppoe`'),
  'type?': "'dhcp' | 'static' | 'ppoe'",
}).describe('Junos IP Config')

export type JunosIpConfigGatewaySchema = typeof JunosIpConfigGatewaySchema.infer

export const JunosPortConfigGatewaySchema = type({
  'description?': 'string',
  'disable_autoneg?': 'boolean',
  'dsl_config?': type({
    'ppoe_auth?': "'none' | 'chap' | 'pap'",
    'ppoe_password?': 'string',
    'ppoe_username?': 'string',
  }).describe('if `wan_type`==`dsl`'),
  'duplex?': "'half' | 'full' | 'auto'",
  'ip_config?': JunosIpConfigGatewaySchema,
  'lte_apn?': type('string').describe('if `wan_type`==`lte`'),
  'lte_auth?': type("'none' | 'chap' | 'pap'").describe('if `wan_type`==`lte`'),
  'lte_backup?': 'boolean',
  'lte_password?': type('string').describe('if `wan_type`==`lte`'),
  'lte_username?': type('string').describe('if `wan_type`==`lte`'),
  'mtu?': 'number.integer',
  'name?': type('string').describe("name that we'll use to derive config"),
  'networks?': type('string[]').describe('if `usage`==`lan`'),
  'outer_vlan_id?': type('number.integer').describe('for Q-in-Q'),
  'pci_address?': type('string').describe('For 128T only'),
  'poe_disabled?': 'boolean',
  'port_network?': type('string').describe('if `usage`==`lan`'),
  'preserve_dscp?': type('boolean').describe(
    'whether to preserve dscp when sending traffic over VPN (SSR-only)',
  ),
  'redundant?': type('boolean').describe('if HA mode'),
  'reth_idx?': type('number.integer').describe('if HA mode'),
  'reth_node?': type('string').describe('if HA mode'),
  'speed?': 'string',
  'svr_port_range?': type('string').describe('For 128T only'),
  'traffic_shaping?': type({
    'class_percentages?': type('number.integer[]').describe(
      'percentages for differet class of traffic: high / medium / low / best-effort\nsum must be equal to 100',
    ),
    'enabled?': 'boolean',
  }),
  usage: type("'lan' | 'wan' | 'ha_data' | 'ha_control'").describe('port usage name'),
  'vlan_id?': type('number.integer').describe('if WAN interface is on a VLAN'),
  'vpn_paths?': type({
    '[string]': type({
      'bfd_profile?': "'lte' | 'broadband'",
      'bfd_udp_transform?': 'boolean',
      'role?': "'spoke' | 'hub'",
      'traffic_shaping?': type({
        'class_percentage?': type('number.integer[]').describe(
          'percentages for differet class of traffic: high / medium / low / best-effort\nsum must be equal to 100',
        ),
        'enabled?': 'boolean',
        'max_tx_kbps?': 'number.integer',
      }),
    }),
  }),
  'wan_ext_ip?': type('string').describe(
    'optional, if spoke should reach this port by a different IP',
  ),
  'wan_source_nat?': type({
    'disabled?': type('boolean').describe('or to disable the source-nat'),
    'nat_pool?': type('string').describe('if alternative nat_pool is desired'),
  }).describe(
    'optional, by default, source-NAT is performed on all WAN Ports using the interface-ip',
  ),
  'wan_type?': type("'broadband' | 'dsl' | 'lte'").describe('if `usage`==`wan`'),
}).describe('Gateway port config')

export type JunosPortConfigGatewaySchema = typeof JunosPortConfigGatewaySchema.infer

export const DeviceGatewaySchema = type({
  'additional_config_cmds?': 'string[]',
  'created_time?': 'number',
  'deviceprofile_id?': 'string.uuid',
  'dhcpd_config?': JunosDhcpdSchema,
  'extra_routes?': type({ '[string]': type({ 'via?': 'string' }) }).describe(
    'The property key is the destination',
  ),
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  'image1_url?': 'string',
  'image2_url?': 'string',
  'image3_url?': 'string',
  'ip_config?': JunosIpConfigSchema,
  'managed?': 'boolean',
  'modified_time?': 'number',
  'msp_id?': 'string.uuid',
  'name?': 'string',
  'networks?': type({ '[string]': type({ 'vlan_id?': 'number.integer' }) }).describe(
    'The property key is the network name or a CIDR',
  ),
  'ntp_servers?': 'string[]',
  'oob_ip_config?': JunosOobIpConfigSchema,
  'org_id?': 'string.uuid',
  'port_config?': type({ '[string]': JunosPortConfigGatewaySchema }).describe(
    'The property key is the port name or range (e.g. "ge-0/0/0-10")',
  ),
  'site_id?': 'string.uuid',
  'vars?': type({}),
}).describe('device gateway')

export type DeviceGatewaySchema = typeof DeviceGatewaySchema.infer

export const DeviceOtherSchema = type({
  'created_time?': 'number.integer',
  'device_mac?': 'string',
  'id?': 'string',
  'mac?': 'string',
  'model?': 'string',
  'modified_time?': 'number.integer',
  'name?': 'string',
  'org_id?': 'string',
  'serial?': 'string',
  'site_id?': 'string',
  'vendor?': 'string',
})

export type DeviceOtherSchema = typeof DeviceOtherSchema.infer

export const DeviceSearchApSchema = type({
  'band_24_bandwith?': type('string').describe('Bandwith of band_24'),
  'band_24_channel?': type('number.integer').describe('Channel of band_24'),
  'band_24_power?': 'number.integer',
  'band_5_bandwith?': type('string').describe('Bandwith of band_5'),
  'band_5_channel?': type('number.integer').describe('Channel of band_5'),
  'band_5_power?': 'number.integer',
  'band_6_bandwith?': 'string',
  'band_6_channel?': type('number.integer').describe('Channel of band_6'),
  'band_6_power?': 'number.integer',
  'eth0_port_speed?': type('number.integer').describe('Port speed of eth0'),
  'ext_ip?': 'string',
  'hostname?': type('string[]').describe('partial / full hostname'),
  'ip?': type('string').describe('ip address'),
  'lldp_mgmt_addr?': type('string').describe('LLDP management ip address'),
  'lldp_port_desc?': 'string',
  'lldp_port_id?': type('string').describe('LLDP port id'),
  'lldp_power_allocated?': 'number.integer',
  'lldp_power_draw?': 'number.integer',
  'lldp_system_desc?': type('string').describe('LLDP system description'),
  'lldp_system_name?': type('string').describe('LLDP system name'),
  'mac?': type('string').describe('device model'),
  'model?': 'string',
  'mxedge_id?': type('string').describe('Mist Edge id, if AP is connecting to a Mist Edge'),
  'mxtunnel_status?': type('string').describe('MxTunnel status'),
  'org_id?': 'string',
  'power_constrained?': 'boolean',
  'site_id?': type('string').describe('site id'),
  'sku?': 'string',
  'timestamp?': 'number',
  'uptime?': 'number.integer',
  'version?': type('string').describe('version'),
}).describe('')

export type DeviceSearchApSchema = typeof DeviceSearchApSchema.infer

export const DeviceSearchSwitchGatewaySchema = type({
  'ext_ip?': 'string',
  'hostname?': 'string[]',
  'ip?': 'string',
  'last_hostname?': 'string',
  'mac?': 'string',
  'model?': 'string',
  'num_members?': 'number.integer',
  'org_id?': 'string',
  'site_id?': 'string',
  'timestamp?': 'number',
  'type?': 'string',
  'uptime?': 'number.integer',
  'version?': 'string',
})

export type DeviceSearchSwitchGatewaySchema = typeof DeviceSearchSwitchGatewaySchema.infer

export const JunosAclPoliciesSchema = type({
  'allow_dst_tags?': type('string[]').describe(
    '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
  ),
  'deny_dst_tags?': type('string[]').describe(
    '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
  ),
  'name?': 'string',
  'src_tags?': 'string[]',
}).describe(
  '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
)

export type JunosAclPoliciesSchema = typeof JunosAclPoliciesSchema.infer

export const JunosAclTagsSchema = type({
  'gbp_tag?': type('number').describe(
    'required if\n- `type`==`dynamic_gbp` (gbp_tag received from RADIUS)\n- `type`==`static_gbp` (applying gbp tag against matching conditions)',
  ),
  'macs?': type('string[]').describe(
    'required if \n- `type`==`mac`\n- `type`==`static_gbp` if from matching mac',
  ),
  'network?': type('string').describe(
    'if:\n- `type`==`mac` (optional. default is `any`)\n- `type`==`subnet` (optional. default is `any`)\n- `type`==`network`\n- `type`==`resource` (optional. default is `any`)\n- `type`==`static_gbp` if from matching network (vlan)',
  ),
  'radius_group?': type('string').describe(
    'required if \n- `type`==`radius_group` \n- `type`==`static_gbp` if from matching radius_group',
  ),
  'specs?': type(
    type({
      'port_range?': type('number.integer').describe('matched dst port, "0" means any'),
      'protocol?': type('string').describe(
        '`tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`. `protocol_number` is between 1-254',
      ),
    }),
  )
    .array()
    .describe('if `type`==`resource`\nempty means unrestricted, i.e. any'),
  'subnets?': type('string[]').describe(
    'if \n- `type`==`subnet` \n- `type`==`resource` (optional. default is `any`)\n- `type`==`static_gbp` if from matching subnet',
  ),
  type: "'mac' | 'subnet' | 'network' | 'radius_group' | 'any' | 'resource' | 'dynamic_gbp' | 'static_gbp'",
})

export type JunosAclTagsSchema = typeof JunosAclTagsSchema.infer

export const JunosDhcpSnoopingSchema = type({
  'all_networks?': 'boolean',
  'enable_arp_spoof_check?': type('boolean').describe('Enable for dynamic ARP inspection check '),
  'enable_ip_source_guard?': type('boolean').describe(
    'Enable for check for forging source IP address',
  ),
  'enabled?': 'boolean',
  'networks?': type('string[]').describe(
    'if `all_networks`==`false`, list of network with DHCP snooping enabled',
  ),
}).describe('')

export type JunosDhcpSnoopingSchema = typeof JunosDhcpSnoopingSchema.infer

export const JunosEvpnConfigSchema = type({
  'enabled?': 'boolean',
  'role?': "'core' | 'distribution' | 'access'",
}).describe('EVPN Junos settings')

export type JunosEvpnConfigSchema = typeof JunosEvpnConfigSchema.infer

export const JunosNetworksSchema = type({
  'dns?': 'string[]',
  'dns_suffix?': 'string[]',
  'gateway?': 'string',
  'ospf_interface_type?': 'string',
  'subnet?': type('string').describe(
    'optional for pure switching, required when L3 / routing features are used',
  ),
  vlan_id: 'number.integer',
  'zone?': type('string').describe('used for gateway'),
}).describe(
  'A network represents a network segment. It can either represent a VLAN (then usually ties to a L3 subnet), optionally associate it with a subnet which can later be used to create addition routes. Used for ports doing `family ethernet-switching`. It can also be a pure L3-subnet that can then be used against a port that with `family inet`.',
)

export type JunosNetworksSchema = typeof JunosNetworksSchema.infer

export const JunosOspfConfigSchema = type({
  'areas?': type({
    '[string]': type({
      'no_summary?': type('boolean').describe(
        'for a stub/nssa area, where to avoid forwarding type-3 LSA to this area',
      ),
    }),
  }).describe(
    'OSPF areas to run on this device and the corresponding per-area-specific configs. The property key is the area',
  ),
  'enabled?': type('boolean').describe('whether to rung OSPF on this device'),
}).describe('Junos OSPF config')

export type JunosOspfConfigSchema = typeof JunosOspfConfigSchema.infer

export const JunosOtherIpConfigsSchema = type({
  'evpn_anycast?': type('boolean').describe('for EVPN, if anycast is desired'),
  'ip?': type('string').describe('required if `type`==`static`'),
  'netmask?': type('string').describe(
    'optional, `subnet` from `network` definition will be used if defined  ',
  ),
  'type?': "'static' | 'dhcp'",
}).describe("optional, if it's required to have switch's L3 presense on a network/vlan")

export type JunosOtherIpConfigsSchema = typeof JunosOtherIpConfigsSchema.infer

export const JunosPortConfigSchema = type({
  'ae_disable_lacp?': type('boolean').describe('To disable LACP support for the AE interface'),
  'ae_idx?': type('number.integer').describe('Users could force to use the designated AE name'),
  'aggregated?': 'boolean',
  'critical?': type('boolean').describe('if want to generate port up/down alarm'),
  'description?': 'string',
  'disable_autoneg?': type('boolean').describe(
    'if `speed` and `duplex` are specified, whether to disable autonegotiation',
  ),
  'duplex?': "'auto' | 'full' | 'half'",
  'dynamic_usage?': type('string | null').describe(
    'Enable dynamic usage for this port. Set to `dynamic` to enable.',
  ),
  'esilag?': 'boolean',
  'mtu?': type('number.integer').describe(
    'media maximum transmission unit (MTU) is the largest data unit that can be forwarded without fragmentation',
  ),
  'no_local_overwrite?': type('boolean').describe('prevent helpdesk to override the port config'),
  'poe_disabled?': 'boolean',
  'speed?': "'auto' | '10m' | '100m' | '1g' | '2.5g' | '5g'",
  usage: type('string').describe(
    'port usage name. \n\nIf EVPN is used, use `evpn_uplink`or `evpn_downlink`',
  ),
}).describe('Switch port config')

export type JunosPortConfigSchema = typeof JunosPortConfigSchema.infer

export const JunosPortMirrorSchema = type({
  'egress_port_ids?': type('string[]').describe(
    'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
  ),
  'filter?': type({}),
  'ingress_networks?': type('string[]').describe(
    'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
  ),
  'ingress_port_ids?': type('string[]').describe(
    'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
  ),
  'output_network?': 'string',
  'output_port_id?': type('string').describe(
    'only one of of `output_port_id` or `output_network` should be specified',
  ),
})

export type JunosPortMirrorSchema = typeof JunosPortMirrorSchema.infer

export const JunosStormControlSchema = type({
  'no_broadcast?': type('boolean').describe(
    'whether to disable storm control on broadcast traffic',
  ),
  'no_multicast?': type('boolean').describe(
    'whether to disable storm control on multicast traffic',
  ),
  'no_registered_multicast?': type('boolean').describe(
    'whether to disable storm control on registered multicast traffic',
  ),
  'no_unknown_unicast?': type('boolean').describe(
    'whether to disable storm control on unknown unicast traffic',
  ),
  'percentage?': type('number.integer >= 0 & number.integer <= 100').describe(
    'bandwidth-percentage, configures the storm control level as a percentage of the available bandwidth',
  ),
}).describe('Switch storm control')

export type JunosStormControlSchema = typeof JunosStormControlSchema.infer

export const JunosPortUsagesSchema = type({
  'all_networks?': type('boolean').describe(
    'if `mode`==`trunk`, whether to trunk all network/vlans',
  ),
  'allow_dhcpd?': type('boolean').describe(
    'if DHCP snooping is enabled, whether DHCP server is allowed on the interfaces with. All the interfaces from port configs using this port usage are effected. Please notice that allow_dhcpd is a tri-state.\n\nWhen it is not defined, it means using the system’s default setting which depends on whether the port is a access or trunk port.',
  ),
  'bypass_auth_when_server_down?': type('boolean').describe(
    'if `port_auth`==`dot1x`, whether to allow the device to connect if RADIUS server is down',
  ),
  'description?': type('string').describe('description'),
  'disable_autoneg?': type('boolean').describe(
    'if speed and duplex are specified, whether to disable autonegotiation',
  ),
  'disabled?': type('boolean').describe('whether the port is disabled'),
  'duplex?': type("'half' | 'full' | 'auto'").describe(
    'link connection mode, choices are auto (default), full, and half',
  ),
  'enable_mac_auth?': type('boolean').describe(
    'if `port_auth`==`dot1x`, whether to enable MAC Auth',
  ),
  'enable_qos?': 'boolean',
  'guest_network?': type('string').describe(
    'if `port_auth`==`dot1x`, which network to put the device into if the device cannot do dot1x. default is null (i.e. not allowed)',
  ),
  'mac_auth_only?': type('boolean').describe('only effect once `enable_mac_auth`==`true`'),
  'mac_limit?': type('number.integer >= 0').describe(
    'max number of mac addresses, default is 0 for unlimited, otherwise range is 1 or higher, with upper bound constrained by platform',
  ),
  'mode?': type("'access' | 'trunk' | 'inet' | 'wan'").describe('access (default) / trunk'),
  'mtu?': type('number.integer').describe(
    'media maximum transmission unit (MTU) is the largest data unit that can be forwarded without fragmentation. The default value is 1514.',
  ),
  'networks?': type('string[]').describe('if `mode`==`trunk`, the list of network/vlans'),
  'persist_mac?': type('boolean').describe(
    'if `mode`==`access` and `port_auth`!=`dot1x`, whether the port should retain dynamically learned MAC addresses',
  ),
  'poe_disabled?': type('boolean').describe('whether PoE capabilities are disabled for a port'),
  'port_auth?': type('string').describe('if dot1x is desired, set to dot1x'),
  'port_network?': type('string').describe('native network/vlan for untagged traffic'),
  'rejected_network?': type('boolean').describe(
    'if `port_auth`==`dot1x`, when radius server reject / fails',
  ),
  'speed?': type('string').describe('speed, default is auto to automatically negotiate speed'),
  'storm_control?': JunosStormControlSchema,
  'stp_edge?': type('boolean').describe(
    'when enabled, the port is not expected to receive BPDU frames',
  ),
  'voip_network?': type('string').describe(
    'network/vlan for voip traffic, must also set port_network. to authenticate device, set port_auth',
  ),
}).describe('Junos port usages')

export type JunosPortUsagesSchema = typeof JunosPortUsagesSchema.infer

export const JunosPortUsagesDynamicSchema = type({
  mode: "'dynamic'",
  'reset_default_when?': type("'none' | 'link_down'").describe(
    'Control when the DPC port should be changed to the default port usage\nConfiguring to none will let the DPC port keep at the current port usage.',
  ),
  'rules?': type(
    type({
      'equals?': 'string',
      'equals_any?': type('string[]').describe('use `equals_any` to match any item in a list'),
      'expression?': type('string').describe(
        '"[0:3]":"abcdef" -> "abc"\n"split(.)[1]": "a.b.c" -> "b"\n"split(-)[1][0:3]: "a1234-b5678-c90" -> "b56"',
      ),
      src: "'lldp_chassis_id' | 'lldp_system_name' | 'lldp_serial_number' | 'lldp_hardware_revision' | 'lldp_manufacturer_name' | 'lldp_oui' | 'radius_username' | 'radius_usermac' | 'radius_dynamicfilter' | 'link_peermac'",
      'usage?': type('string').describe('`port_usage` name'),
    }),
  ).array(),
}).describe(
  'This is a special mode where the actually usage is determined by a set of rules the port will start with `access` mode and isolated depending on the rules, if resolved, the port will have the resolved usage applied.',
)

export type JunosPortUsagesDynamicSchema = typeof JunosPortUsagesDynamicSchema.infer

export const JunosVrfConfigSchema = type({
  'enabled?': type('boolean').describe('whether to enable VRF (when supported on the device)'),
})

export type JunosVrfConfigSchema = typeof JunosVrfConfigSchema.infer

export const JunosVrrpConfigSchema = type({
  'enabled?': 'boolean',
  'groups?': type({ '{vrrp_group}?': type({ 'priority?': 'number.integer' }) }),
}).describe('Junos VRRP config')

export type JunosVrrpConfigSchema = typeof JunosVrrpConfigSchema.infer

export const DeviceSwitchSchema = type({
  'acl_policies?': type(JunosAclPoliciesSchema).array(),
  'acl_tags?': type({ 'any?': type({ 'type?': 'string' }).describe('implicit, cannot override') })
    .narrow((data) =>
      Object.entries(data).every(
        ([key, value]) => ['any'].includes(key) || JunosAclTagsSchema.allows(value),
      ),
    )
    .describe('ACL Tags to identify traffic source or destination. Key name is the tag name'),
  'additional_config_cmds?': 'string[]',
  'created_time?': 'number',
  'deviceprofile_id?': 'string.uuid',
  'dhcp_config?': JunosDhcpdSchema,
  'dhcp_snooping?': JunosDhcpSnoopingSchema,
  'disable_auto_config?': type('boolean').describe(
    'for a claimed switch, we control the configs by default. This option (disables the behavior)',
  ),
  'dns_servers?': type('string[]').describe(
    'Global dns settings. To keep compatibility, dns settings in `ip_config` and `oob_ip_config` will overwrite this setting',
  ),
  'dns_suffix?': type('string[]').describe(
    'Global dns settings. To keep compatibility, dns settings in `ip_config` and `oob_ip_config` will overwrite this setting',
  ),
  'evpn_config?': JunosEvpnConfigSchema,
  'extra_routes?': type({
    '[string]': type({ 'via?': type('string').describe('next-hop IP Address') }),
  }).describe('The property key is the network name or a CIDR'),
  'id?': 'string.uuid',
  'image1_url?': 'string | null',
  'image2_url?': 'string | null',
  'image3_url?': 'string | null',
  'ip_config?': JunosIpConfigSchema,
  'managed?': type('boolean').describe(
    'for an adopted switch, we don’t overwrite their existing configs automatically',
  ),
  'modified_time?': 'number',
  'name?': 'string',
  'networks?': JunosNetworksSchema,
  'notes?': 'string',
  'ntp_servers?': type('string[]').describe(
    'list of NTP servers specific to this device. By default, those in Site Settings will be used',
  ),
  'oob_ip_config?': JunosOobIpConfigSchema,
  'org_id?': 'string.uuid',
  'ospf_config?': JunosOspfConfigSchema,
  'other_ip_configs?': type({ '[string]': JunosOtherIpConfigsSchema }).describe(
    'The property key is the network name',
  ),
  'port_config?': type({ '[string]': JunosPortConfigSchema }).describe(
    'The property key is the port name or range (e.g. "ge-0/0/0-10")',
  ),
  'port_mirroring?': type({ 'port_mirror?': JunosPortMirrorSchema }),
  'port_usages?': type({ 'dynamic?': JunosPortUsagesDynamicSchema })
    .narrow((data) =>
      Object.entries(data).every(
        ([key, value]) => ['dynamic'].includes(key) || JunosPortUsagesSchema.allows(value),
      ),
    )
    .describe('The property key is the port profile name'),
  'radius_config?': JunosRadiusConfigSchema,
  'role?': "'access' | 'aggregation'",
  'router_id?': type('string').describe('used for OSPF / BGP / EVPN'),
  'site_id?': 'string.uuid',
  'vars?': type({}).describe(
    'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
  ),
  'virtual_chassis?': type({
    'members?': type(
      type({
        'mac?': type('string').describe('fpc0, same as the mac of device_id'),
        'vc_role?': type("'master' | 'linecard' | 'backup'").describe(
          'Both vc_role master and backup will be matched to routing-engine role in Junos preprovisioned VC config',
        ),
      }),
    )
      .array()
      .describe('list of Virtual Chassis mem'),
    'preprovisioned?': type('boolean').describe(
      'to configure whether the VC is preprovisioned or nonprovisioned',
    ),
  }).describe('required for preprovisioned Virtual Chassis'),
  'vrf_config?': JunosVrfConfigSchema,
  'vrrp_config?': JunosVrrpConfigSchema,
}).describe(
  'Switch Configuration\nYou can configure `port_usages` and `networks` settings at the device level, but most of the time it\'s better use the Site Setting to achieve better consistency and be able to re-use the same settings across switches entries defined here will "replace" those defined in Site Setting/Network Template',
)

export type DeviceSwitchSchema = typeof DeviceSwitchSchema.infer

export const DeviceSwitchVcSchema = type({
  'member?': type('number.integer').describe('Only if `op`==`renumber`'),
  'members?': type(
    type({
      'mac?': type('string').describe('same as the mac of device_id. Required if `op`==`add`'),
      'member?': type('number.integer').describe(
        'Required if `op`==`remove`. Optional if `op`==`add`',
      ),
      'vc_ports?': type('string[]').describe('Optional. Only if `op`==`add`'),
      'vc_role?': type("'master' | 'backup' | 'linecard'").describe(
        'Optional. Only if `op`==`add`',
      ),
    }),
  ).array(),
  'new-member?': type('number.integer').describe('Only if `op`==`renumber`'),
  'op?': "'add' | 'remove' | 'renumber'",
}).describe('Virtual Chassis')

export type DeviceSwitchVcSchema = typeof DeviceSwitchVcSchema.infer

export const DeviceUpgradeSchema = type({
  'canary_phases?': type('number.integer[]').describe(
    'phases for canary deployment. Each phase represents percentage of AP’s that need to be upgraded. default is [1, 10, 50, 100]',
  ),
  'device_ids?': 'string[]',
  'enable_p2p?': type('boolean').describe('whether to allow local AP-to-AP FW upgrade'),
  'force?': type('boolean').describe(
    'true will force upgrade when requested version is same as running version',
  ),
  'max_failure_percentage?': type('number >= 0 & number <= 100').describe(
    'percentage of failures allowed across the entire upgrade(not applicable for `big_bang`)',
  ),
  'max_failures?': type('number.integer[]').describe(
    'number of failures allowed within each phase(applicable for `canary` or `rrm`). Will be used if provided, else max_failure_percentage will be used',
  ),
  'models?': 'string[]',
  'p2p_cluster_size?': 'number.integer >= 0',
  'p2p_parallelism?': type('number.integer').describe(
    'number of parallel p2p download batches to creat',
  ),
  'reboot?': type('boolean').describe(
    'Reboot device immediately after upgrade is completed (Available on Junos OS devices)',
  ),
  'reboot_at?': type('number').describe(
    'reboot start time in epoch seconds, default is `start_time`',
  ),
  'rrm_first_batch_percentage?': type('number.integer').describe(
    'percentage of AP’s that need to be present in the first rrm batch',
  ),
  'rrm_max_batch_percentage?': type('number.integer').describe(
    'max percentage of AP’s that need to be present in each rrm batch',
  ),
  'rrm_mesh_upgrade?': type('string').describe(
    'sequential or parallel (default parallel). Whether to upgrade mesh AP’s parallelly or sequentially at the end of the upgrade',
  ),
  'rrm_node_order?': type("'fringe_to_center' | 'center_to_fringe'").describe(
    'Used in rrm to determine whether to start upgrade from fringe or center AP’s',
  ),
  'rrm_slow_ramp?': type('boolean').describe('true will make rrm batch sizes slowly ramp up'),
  'snapshot?': type('boolean').describe(
    'Perform recovery snapshot after device is rebooted (Available on Junos OS devices)',
  ),
  'start_time?': type('number').describe('upgrade start time in epoch seconds, default is now'),
  'strategy?': type("'big_bang' | 'canary' | 'serial' | 'rrm'").describe(
    '`big_bang` (upgrade all at once), `serial` (one at a time), `canary` or `rrm`',
  ),
  'version?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('')

export type DeviceUpgradeSchema = typeof DeviceUpgradeSchema.infer

export const DeviceUpgradeResponseSchema = type({
  'counts?': type({
    'download_requested?': type('number.integer').describe(
      'count of devices which cloud has requested to download firmware',
    ),
    'downloaded?': type('number.integer').describe(
      'count of ap’s which have the firmware downloaded',
    ),
    'failed?': type('number.integer').describe('count of devices which have failed to upgrade'),
    'reboot_in_progress?': type('number.integer').describe('count of devices which are rebooting'),
    'rebooted?': type('number.integer').describe(
      'count of devices which have rebooted successfully',
    ),
    'scheduled?': type('number.integer').describe(
      'count of devices which cloud has scheduled an upgrade for',
    ),
    'skipped?': type('number.integer').describe(
      'count of devices which skipped upgrade since requested version was same as running version. Use force to always upgrade',
    ),
    'total?': type('number.integer').describe('count of devices part of this upgrade'),
    'upgraded?': type('number.integer').describe(
      'count of devices which have upgraded successfully',
    ),
  }),
  'current_phase?': type('number.integer').describe('current canary or rrm phase in progress'),
  'enable_p2p?': type('boolean').describe('whether to allow local AP-to-AP FW upgrade'),
  'force?': type('boolean').describe(
    'whether to force upgrade when requested version is same as running version',
  ),
  id: type('string.uuid')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('unique id for the upgrade'),
  'max_failure_percentage?': type('number.integer').describe('percentage of failures allowed'),
  'max_failures?': type('number.integer[]').describe(
    'number of failures allowed within a canary phase or serial rollout',
  ),
  'reboot_at?': type('number.integer').describe('reboot start time in epoch'),
  'start_time?': type('number').describe('firmware download start time in epoch'),
  'status?': type("'created' | 'completed' | 'canceled' | 'downloading'").describe(
    'status upgrade is in',
  ),
  'strategy?': type("'big_bang'").describe('upgrade strategy'),
  'target_version?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('version to upgrade to'),
  'upgrade_plan?': type({}).describe(
    'a dictionary of rrm phase number to devices part of that phase',
  ),
}).describe('')

export type DeviceUpgradeResponseSchema = typeof DeviceUpgradeResponseSchema.infer

export const DeviceprofileSchema = type({
  'aeroscout?': ApAeroscoutSchema,
  'ble_config?': ApBleSchema,
  'created_time?': 'number',
  'disable_eth1?': type('boolean').describe('whether to disable eth1 port'),
  'disable_eth2?': type('boolean').describe('whether to disable eth2 port'),
  'disable_eth3?': type('boolean').describe('whether to disable eth3 port'),
  'disable_module?': type('boolean').describe('whether to disable module port'),
  'for_site?': 'boolean',
  'height?': type('number | null').describe('Device Only. Height, in meters, optional'),
  'id?': 'string.uuid',
  'iot_config?': ApIotSchema,
  'ip_config?': ApIpSchema,
  'led?': ApLedSchema,
  'map_id?': type('string.uuid | null').describe('Device Only.. Map where the device belongs to'),
  'mesh?': ApMeshSchema,
  'modified_time?': 'number',
  'name?': 'string | null',
  'notes?': type('string | null').describe('Device Only. Any notes about this AP'),
  'ntp_servers?': 'string[]',
  'org_id?': 'string.uuid',
  'orientation?': type('number >= 0 & number <= 359').describe(
    'Device Only. Orientation, 0-359, in degrees, up is 0, right is 90.',
  ),
  'orientation_overwrite?': type('boolean').describe('whether the user overwrite the orientation'),
  'poe_passthrough?': type('boolean').describe(
    'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
  ),
  'port_config?': type({ '[string]': ApPortConfigSchema }).describe(
    'The property key is the interface(s) name (e.g. "eth1,eth2")',
  ),
  'pwr_config?': type({
    'base?': type('number').describe(
      'additional power to request during negotiating with PSE over PoE, in mW',
    ),
  }).describe('power related configs'),
  'radio_config?': ApRadioSchema,
  'site_id?': 'string.uuid',
  'switch_config?': ApSwitchSchema,
  'type?': "'ap' | 'switch' | 'gateway'",
  'usb_config?': ApUsbSchema,
  'vars?': type({}).describe(
    'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
  ),
  'x?': type('number | null').describe('Device Only. x in pixel'),
  'y?': type('number | null').describe('Device Only. y in pixel'),
}).describe('Device Profile')

export type DeviceprofileSchema = typeof DeviceprofileSchema.infer

export const EventCallSchema = type({
  'app?': 'string',
  'audio_quality?': 'string',
  'meeting_id?': 'string',
  'org_id?': 'string',
  'reason?': 'string',
  'screen_share_quality?': 'string',
  'site_id?': 'string',
  'timestamp?': 'number.integer',
  'type?': 'string',
  'video_quality?': 'string',
  'wcid?': 'string',
})

export type EventCallSchema = typeof EventCallSchema.infer

export const EventsClientSchema = type({
  'ap?': 'string',
  band: "'24' | '5'",
  'bssid?': 'string',
  'channel?': 'number.integer',
  proto: type("'a' | 'b' | 'g' | 'n' | 'ac' | 'ax'").describe('b / g / n / a / ac'),
  'ssid?': 'string',
  'text?': 'string',
  timestamp: 'number',
  'type?': type('string').describe('event type, e.g. MARVIS_EVENT_CLIENT_FBT_FAILURE'),
  'type_code?': type('number.integer').describe('for assoc/disassoc events'),
  'wlan_id?': 'string.uuid',
}).describe('client events')

export type EventsClientSchema = typeof EventsClientSchema.infer

export const EventsDeviceApSchema = type({
  'last_reboot_time?': 'number',
  'text?': 'string',
  timestamp: 'number',
  'type?': 'string',
  'type_code?': 'number.integer',
}).describe('ap events')

export type EventsDeviceApSchema = typeof EventsDeviceApSchema.infer

export const EventsRogueSchema = type({
  ap: 'string',
  bssid: 'string',
  channel: 'number.integer',
  rssi: 'number.integer',
  ssid: 'string',
  timestamp: 'number',
}).describe('rogue events')

export type EventsRogueSchema = typeof EventsRogueSchema.infer

export const EventsSkyatpSchema = type({
  device_mac: 'string',
  'for_site?': 'boolean',
  ip: 'string',
  mac: 'string',
  org_id: 'string.uuid',
  site_id: 'string.uuid',
  threat_level: 'number.integer',
  timestamp: 'number',
  type: 'string',
}).describe('SkyATP events')

export type EventsSkyatpSchema = typeof EventsSkyatpSchema.infer

export const JunosBgpConfigSchema = type({
  'auth_key?': 'string',
  'bfd_minimum_interval?': type('number.integer >= 0 & number.integer <= 255000').describe(
    'default:\n* 1000 if `type`==`external``\n* 350  `type`==`internal`',
  ),
  'communities?': type(
    type({ 'id?': 'string', 'local_preference?': 'number.integer', 'vpn_name?': 'string' }),
  ).array(),
  'disable_bfd?': type('boolean').describe(
    'BFD provides faster path failure detection and is enabled by default',
  ),
  'export?': 'string',
  'export_policy?': type('string').describe(
    'default export policies if no per-neighbor policies defined',
  ),
  'graceful_restart_time?': type('number.integer >= 0 & number.integer <= 4095').describe(
    '`0` means disable',
  ),
  'hold_time?': 'number.integer >= 0 & number.integer <= 65535',
  'import?': 'string',
  'import_policy?': type('string').describe(
    'default import policies if no per-neighbor policies defined',
  ),
  'local_as?': 'number.integer',
  'neighbor_as?': 'number.integer',
  'neighbors?': type({
    '[string]': type({
      'export_policy?': 'string',
      'hold_time?': 'number.integer >= 0 & number.integer <= 65535',
      'import_policy?': 'string',
      'multihop_ttl?': type('number.integer >= 0 & number.integer <= 255').describe(
        'assuming BGP neighbor is directly connected',
      ),
      'neighbor_as?': 'number.integer',
    }),
  }).describe('if per-neighbor as is desired. Property key is the neighbor address'),
  'networks?': type('string[]').describe(
    'if `type`!=`external`or `via`==`wan`networks where we expect BGP neighbor to connect to/from',
  ),
  'type?': "'internal' | 'external'",
  'via?': type("'lan' | 'wan'").describe('network name'),
  'vpn_name?': 'string',
  'wan_name?': type('string').describe('if `via`==`wan`'),
})

export type JunosBgpConfigSchema = typeof JunosBgpConfigSchema.infer

export const TemplateGatewayMatchingSchema = type({
  'enable?': 'boolean',
  'rules?': type(
    type(
      type({
        'additional_config_cmds?': 'string[]',
        'name?': 'string',
        'port_config?': type({ '[string]': JunosPortConfigSchema }),
      }).narrow((data) =>
        Object.entries(data).every(
          ([key, value]) =>
            ['additional_config_cmds', 'name', 'port_config'].includes(key) ||
            type('string')
              .describe(
                'property key define the type of matchine. e.g: `match_name[0:3]`, `match_model[0-6]` or   `match_role`',
              )
              .allows(value),
        ),
      ),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).describe('Gateway matching')

export type TemplateGatewayMatchingSchema = typeof TemplateGatewayMatchingSchema.infer

export const NetworkSchema = type({
  'created_time?': 'number',
  'disallow_mist_services?': type('boolean').describe(
    'whether to disallow Mist Devices in the network',
  ),
  'gateway?': 'string.ip.v4',
  'hosts?': type({ '[string]': type({ 'external_ips?': 'string', 'ips?': 'string' }) }),
  'id?': 'string.uuid',
  'internal_access?': type({ 'enabled?': 'boolean' }),
  'internet_access?': type({
    'create_simple_service_policy?': 'boolean',
    'destination_nat?': type({
      '[string]': type({ 'internal_ip?': 'string', 'name?': 'string', 'port?': 'string' }),
    }).describe(
      'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
    ),
    'enabled?': 'boolean',
    'restricted?': type('boolean').describe(
      'by default, all access is allowed, to only allow certain traffic, make `restricted`=`true` and define service_policies',
    ),
    'static_nat?': type({
      '[string]': type({ 'internal_ip?': 'string', 'name?': 'string' }),
    }).describe(
      'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
    ),
  }).describe('whether this network has direct internet access'),
  'isolation?': type('boolean').describe(
    'whether to allow clients in the network to talk to each other',
  ),
  'modified_time?': 'number',
  'name?': 'string',
  'org_id?': 'string.uuid',
  'subnet?': 'string',
  'tenants?': type({ '[string]': type({ 'addresses?': 'string' }) }),
  'vlan_id?': 'number.integer',
  'vpn_access?': type({
    '[string]': type({
      'allow_ping?': type('boolean').describe(
        'whether to allow ping from vpn into this routed network',
      ),
      'destination_nat?': type({
        '[string]': type({ 'name?': 'string', 'port?': 'string', 'to?': 'string' }),
      }).describe(
        'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
      ),
      'nat_pool?': type('string').describe(
        'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
      ),
      'routed?': type('boolean').describe('whether this network is routable'),
      'source_nat?': type({
        'exteral_ip?': type('string').describe(
          "when `nat_pool` is used with {{VARS}} in bigger deployments with lots of spokes for source_nat and static_nat to work, we need the summarized subnet to set up Hub's policy correctly",
        ),
      }).describe(
        'if `routed`==`false` (usually at Spoke), but some hosts needs to be reachable from Hub',
      ),
      'static_nat?': type({ '[string]': type({ 'name?': 'string', 'to?': 'string' }) }).describe(
        'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
      ),
      'summarized_nat_pool?': 'string',
    }),
  }).describe('whether this network can be accessed from vpn'),
}).describe(
  'Networks are usually subnets that have cross-site significance. `networks`in Org Settings will got merged into `networks`in Site Setting. For gateways, they can be used to define Service Routes.',
)

export type NetworkSchema = typeof NetworkSchema.infer

export const JunosRoutingPolicySchema = type({
  'terms?': type(
    type({
      'action?': type({
        'accept?': 'boolean',
        'community?': type('string[]').describe('when used as export policy, optional'),
        'exclude_as_path?': type('string[]').describe(
          'when used as export policy, optional. To exclude certain AS ',
        ),
        'export_communitites?': type('string[]').describe('when used as export policy, optional'),
        'local_preference?': type('string').describe(
          'optional, for an import policy, local_preference can be changed',
        ),
        'prepend_as_path?': type('string[]').describe(
          'when used as export policy, optional. By default, the local AS will be prepended, to change it',
        ),
        'summarize?': type('string').describe(
          'for an export policy, summarization/aggregation can be added',
        ),
      }).describe('when used as import policy'),
      'matching?': type({
        'as_path?': type('string[]').describe('takes regular expression'),
        'community?': 'string[]',
        'network?': 'string[]',
        'prefix?': type('string[]').describe(
          'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
        ),
        'protocol?': type('string[]').describe('`direct`, `bgp`, `osp`, ...'),
        'route_exists?': type({
          'route?': 'string',
          'vrf_name?': type('string').describe(
            'name of the vrf instance\nit can also be the name of the VPN or wan if they',
          ),
        }),
        'vpn_name?': type('string[]').describe(
          "for a lan/wan bgp_config's export policy to vpn/overlay",
        ),
        'vpn_path?': type('string[]').describe(
          "for a vpn bgp_config's import policy (usually on spoke)",
        ),
      }).describe(
        'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
      ),
    }),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
    ),
})

export type JunosRoutingPolicySchema = typeof JunosRoutingPolicySchema.infer

export const JunosIdpConfigSchema = type({
  'alert_only?': 'string',
  'enabled?': 'boolean',
  'profile?': "'strict' | 'standard'",
}).describe('')

export type JunosIdpConfigSchema = typeof JunosIdpConfigSchema.infer

export const GatewaytemplateTunnelConfigsSchema = type({
  'ike_lifetime?': type('number.integer').describe('Only if:\n* `provider`== `custom-ipsec`'),
  'ike_mode?': type("'main' | 'aggressive'").describe('Only if:\n* `provider`== `custom-ipsec`'),
  'ike_proposals?': type(
    type({
      'auth_algo?': "'sha1' | 'sha2' | 'md5'",
      'dh_group?': type(
        "'1' | '2' | '5' | '14' | '15' | '16' | '19' | '20' | '21' | '24'",
      ).describe(
        '* 1 \n* 2 (1024-bit) \n* 5\n* 14 (default, 2048-bit)\n* 15 (3072-bit) \n* 16 (4096-bit)\n* 19 (256-bit ECP)\n* 20 (384-bit ECP)\n* 21 (521-bit ECP) \n* 24 (2048-bit ECP)',
      ),
      'enc_algo?': "'aes256' | '3des' | 'aes128' | 'aes_gcm256' | 'aes_gcm128' | null",
    }),
  )
    .array()
    .describe('if `provider`== `custom-ipsec`'),
  'ipsec_lifetime?': type('number.integer').describe('if `provider`== `custom-ipsec`'),
  'ipsec_proposals?': type(
    type({
      'auth_algo?': "'sha1' | 'sha2' | 'md5'",
      'dh_group?': type(
        "'1' | '2' | '5' | '14' | '15' | '16' | '19' | '20' | '21' | '24'",
      ).describe(
        'Only if:\n* `provider`== `custom-ipsec`\nValues:\n* 1 \n* 2 (1024-bit) \n* 5\n* 14 (default, 2048-bit) \n* 15 (3072-bit) \n* 16 (4096-bit)\n* 19 (256-bit ECP)\n* 20 (384-bit ECP)\n* 21 (521-bit ECP) \n* 24 (2048-bit ECP)',
      ),
      'enc_algo?': "'aes256' | '3des' | 'aes128' | 'aes_gcm128' | 'aes_gcm256' | null",
    }),
  )
    .array()
    .describe('Only if:\n* `provider`== `custom-ipsec`'),
  'local_id?': type('string').describe(
    'Only if:\n* `provider`== `zscaler-ipsec`\n* `provider`==`jse-ipsec`\n* `provider`== `custom-ipsec`',
  ),
  'mode?': "'active-standby' | 'active-active'",
  'primary?': type({
    'hosts?': type(type('string').describe('IP Address of the remote host')).array(),
    'internal_ips?': type('string[]').describe(
      'Only if:\n* `provider`== `zscaler-gre` \n* `provider`== `custom-gre`',
    ),
    'probe_ips?': 'string[]',
    'remote_ids?': type('string[]').describe('Only if:\n* `provider`== `custom-ipsec`'),
    'wan_names?': 'string[]',
  }),
  'probe?': type({
    'interval?': type('number.integer').describe('how often to trigger the probe'),
    'threshold?': type('number.integer').describe(
      'number of consecutive misses before declaring the tunnel down',
    ),
    'timeout?': type('number.integer').describe(
      'time within which to complete the connectivity check',
    ),
    'type?': "'icmp' | 'http'",
  }).describe('Only if:\n* `provider`== `custom-ipsec`'),
  'protocol?': type("'ipsec' | 'gre'").describe('Only if:\n* `provider`== `custom-ipsec`'),
  'provider?': "'zscaler-ipsec' | 'zscaler-gre' | 'customer-gre' | 'jse-ipsec' | 'custom-ipsec'",
  'psk?': type('string').describe(
    'Only if:\n* `provider`== `zscaler-ipsec`\n* `provider`==`jse-ipsec`\n* `provider`== `custom-ipsec`',
  ),
  'secondary?': type({
    'hosts?': type(type('string').describe('IP Address of the remote host')).array(),
    'internal_ips?': type('string[]').describe('Only if:\n* `provider`== `custom-ipsec`'),
    'probe_ips?': 'string[]',
    'remote_ids?': type('string[]').describe('Only if: \n* `provider`== `custom-ipsec`'),
    'wan_names?': 'string[]',
  }),
  'version?': type("'1' | '2'").describe(
    'Only if:\n* `provider`== `custom-gre` \n* `provider`== `custom-ipsec`',
  ),
})

export type GatewaytemplateTunnelConfigsSchema = typeof GatewaytemplateTunnelConfigsSchema.infer

export const GatewaytemplateSchema = type({
  'additional_config_cmds?': 'string[]',
  'bgp_config?': type({ '[string]': JunosBgpConfigSchema }),
  'created_time?': 'number',
  'dhcpd_config?': type({
    '[string]': type({
      'dns_servers?': 'string.ip.v4[]',
      'dns_suffix?': 'string[]',
      'fixed_bindings?': type({
        '[string]': type({ ip: 'string.ip.v4', 'name?': 'string' }),
      }).describe('The property key is the device MAC address'),
      'gateway?': 'string.ip.v4',
      'ip_end?': 'string.ip.v4',
      'ip_start?': 'string.ip.v4',
      'servers?': 'string.ip.v4[]',
      'type?': "'local' | 'relay'",
    }),
  }).describe('The property key is the network name'),
  'extra_routes?': type({
    '[string]': type({ 'via?': 'string.ip.v4' }).describe(
      'The property key is a CIDR or name from `networks`',
    ),
  }),
  'gateway_matching?': TemplateGatewayMatchingSchema,
  'id?': 'string.uuid',
  'ip_configs?': type({
    '[string]': type({ 'ip?': 'string.ip.v4', 'netmask?': 'string' }),
  }).describe('The property key is the network name'),
  'modified_time?': 'number',
  name: 'string',
  'networks?': type({ '[string]': NetworkSchema }).describe('The property key is the network name'),
  'oob_ip_config?': JunosOobIpConfigSchema,
  'org_id?': 'string.uuid',
  'path_preferences?': type({
    '[string]': type({
      'paths?': type({
        'cost?': 'number.integer',
        'gateway_ip?': type('string').describe(
          'if `type`==`local`, if a different gateway is desired',
        ),
        'internet_access?': type('boolean').describe(
          'when `type`==`vpn`, if this vpn path can be used for internet',
        ),
        'name?': 'string',
        'networks?': type('string[]').describe('if `type`==`local`'),
        'target_ips?': type('string[]').describe(
          'if `type`==`local`, if destination IP is to be replaced',
        ),
        'type?': "'local' | 'wan' | 'vpn' | 'tunnel'",
      }),
      'strategy?': "'ordered' | 'weighted' | 'ecmp'",
    }).describe('The property key is the path name'),
  }).describe('experimental'),
  'port_config?': type({ '[string]': JunosPortConfigGatewaySchema }).describe(
    'The property key is the port(s) name or range (e.g. "ge-0/0/0-10")',
  ),
  'routing_policies?': type({ '[string]': JunosRoutingPolicySchema }).describe(
    'The property key is the routing policy name',
  ),
  'service_policies?': type(
    type({
      'action?': "'allow' | 'deny'",
      'ewf?': type(
        type({
          'alert_only?': 'boolean',
          'block_message?': 'string',
          'enabled?': 'boolean',
          'profille?': "'strict' | 'standard'",
        }),
      ).array(),
      'idp?': JunosIdpConfigSchema,
      'local_routing?': type('boolean').describe('access within the same VRF'),
      'name?': 'string',
      'path_preferences?': type('string').describe(
        'by default, we derive all paths available and use them\noptionally, you can customize by using `path_preference`',
      ),
      'servicepolicy_id?': type('string.uuid').describe(
        'used to link servicepolicy defined at org level and overwrite some attributes',
      ),
      'services?': 'string[]',
      'tenants?': 'string[]',
    }),
  ).array(),
  'tunnel_configs?': type({ '[string]': GatewaytemplateTunnelConfigsSchema }).describe(
    'Property key is the tunnel name',
  ),
  'type?': "'standalone' | 'spoke' | 'hub'",
}).describe('Gateway Template is applied to a site for gateway(s) in a site.')

export type GatewaytemplateSchema = typeof GatewaytemplateSchema.infer

export const GuestSchema = type({
  'authorized?': type('boolean').describe('whether the guest is current authorized'),
  'authorized_expiring_time?': type('number.integer').describe(
    'when the authorization would expire',
  ),
  'authorized_time?': type('number.integer').describe('when the guest was authorized'),
  'company?': type('string').describe('optional, the info provided by user'),
  'email?': type('string.email').describe('optional, the info provided by user'),
  'field1?': type('string').describe('optional, the info provided by user'),
  'field2?': 'string',
  'field3?': 'string',
  'field4?': 'string',
  'mac?': type('string').describe('mac'),
  'minutes?': type('number.integer').describe('minutes, the maximum is 259200 (180 days)'),
  'name?': type('string').describe('optional, the info provided by user'),
  'ssid?': 'string',
  'wlan_id?': 'string.uuid',
}).describe('Guest')

export type GuestSchema = typeof GuestSchema.infer

export const ImageUploadSchema = type({
  'file?': type('File').describe('binary file'),
  'json?': type('string').describe('JSON string describing your upload'),
  'file {}': 'unknown',
})

export type ImageUploadSchema = typeof ImageUploadSchema.infer

export const InventorySchema = type({
  'adopted?': type('boolean').describe(
    'only if `type`==`switch` or `type`==`gateway`\nwhether the switch/gateway is adopted',
  ),
  'connected?': type('boolean').describe('whether the device is connected'),
  'created_time?': type('number.integer').describe('inventory created time, in epoch'),
  'deviceprofile_id?': type('string | null').describe(
    'deviceprofile id if assigned, null if not assigned',
  ),
  'hw_rev?': type('string').describe('device hardware revision number'),
  'id?': type('string').describe('device id'),
  'jsi?': 'boolean',
  'mac?': type('string').describe('device MAC address'),
  'magic?': type('string').describe('device claim code'),
  'model?': type('string').describe('device model'),
  'modified_time?': type('number.integer').describe('inventory last modified time, in epoch'),
  'name?': type('string').describe('device name if assigned'),
  'org_id?': type('string').describe('org id'),
  'serial?': type('string').describe('device serial'),
  'site_id?': type('string | null').describe('site id if assigned, null if not assigned'),
  'sku?': type('string').describe('device stock keeping unit'),
  'type?': type("'ap' | 'switch' | 'gateway'").describe('device type'),
})

export type InventorySchema = typeof InventorySchema.infer

export const JunosEvpnOptionsSchema = type({
  'core_as_border?': type('boolean').describe(
    'optional, for ERB or CLOS, you can either use esilag to upstream routers or to also be the virtual-gateway\nwhen `routed_at` != `core`, whether to do virtual-gateway at core as well',
  ),
  'overlay?': type({ 'as?': type('number.integer').describe('optional, these are defaults') }),
  'per_vlan_vga_v4_mac?': type('boolean').describe(
    "by default, JUNOS uses 00-00-5e-00-01-01 as the virtual-gateway-address's v4-mac\nif enabled, 00-00-5e-00-XX-YY will be used (where XX=vlan_id/256, YY=vlan_id%256)",
  ),
  'routed_at?': type("'edge' | 'core' | 'distribution'").describe(
    'optional, where virtual-gateway should reside',
  ),
  'underlay?': type({
    'as_base?': 'number.integer',
    'routed_id_prefix?': 'string',
    'subnet?': 'string',
  }),
}).describe('EVPN Options')

export type JunosEvpnOptionsSchema = typeof JunosEvpnOptionsSchema.infer

export const JunosEvpnTopologySchema = type({
  'id?': 'string',
  'name?': 'string',
  'pod_names?': type({ '[string]': 'string' }).describe('Property key is the pod number'),
  switches: type(
    type({
      'deviceprofile_id?': 'string',
      'downlink_ips?': 'string[]',
      'downlinks?': 'string[]',
      'esilaglinks?': 'string[]',
      'evpn_id?': 'number.integer',
      'mac?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'pod?': type('number.integer >= 1 & number.integer <= 255').describe(
        'optionally, for distribution / access / esilag-access, they can be placed into different pods.\ne.g. \n* for CLOS, to group dist / access switches into pods\n* for ERB/CRB, to group dist / esilag-access into pods',
      ),
      'role?': type(
        "'core' | 'distribution' | 'access' | 'collapsed-core' | 'none' | 'esilag-access'",
      ).describe('use `role`==`none` to remove a switch from the topology'),
      'site_id?': 'string',
      'uplinks?': 'string[]',
    }),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type JunosEvpnTopologySchema = typeof JunosEvpnTopologySchema.infer

export const JunosOspfAreasSchema = type({
  'networks?': type({
    '[string]': type({
      'auth_keys?': type({ '[string]': 'string' }).describe(
        'if `auth_type`==`md5`. The property key is the key number',
      ),
      'auth_password?': type('string').describe(
        'if `auth_type`==`password`, the password, max length is 8',
      ),
      'auth_type?': type("'none' | 'md5' | 'password'").describe('auth type'),
      'dead_interval?': 'number.integer >= 1 & number.integer <= 65535',
      'hello_interval?': 'number.integer >= 1 & number.integer <= 255',
      'interface_type?': type("'nbma' | 'p2p' | 'p2mp'").describe(
        'interface type (nbma = non-broadcast multi-access)',
      ),
      'passive?': type('boolean').describe('whether to send OSPF-Hello'),
    }),
  }).describe('networks to participate in an OSPF area. The property key is the network name'),
  'type?': type("'default' | 'stub' | 'nssa'").describe(
    'OSPF type, default (default) / stub / nssa',
  ),
}).describe('Junos OSPF areas')

export type JunosOspfAreasSchema = typeof JunosOspfAreasSchema.infer

export const JunosSnmpConfigSchema = type({
  'client_list?': type(type({ 'client_list_name?': 'string', 'clients?': 'string[]' })).array(),
  'contact?': 'string',
  'description?': 'string',
  'enabled?': 'boolean',
  'engine_id?': "'local' | 'engine-id-suffix' | 'use-default-ip-address' | 'use-mac-address'",
  'location?': 'string',
  'name?': 'string',
  'trap_groups?': type(
    type({
      'categories?': 'string[]',
      'group_name?': type('string').describe(
        'Categories list can refer to https://www.juniper.net/documentation/software/topics/task/configuration/snmp-trap-groups-configuring-junos-nm.html',
      ),
      'targets?': 'string[]',
      'version?': "'v1' | 'v2' | 'all'",
    }),
  ).array(),
  'v2c_config?': type(
    type({
      'authorization?': 'string',
      'client_list_name?': type('string').describe(
        'client_list_name here should refer to client_list above',
      ),
      'community_name?': 'string',
      'view?': type('string').describe('view name here should be defined in views above'),
    }),
  ).array(),
  'v3_config?': type({
    'notify?': type(
      type({ 'name?': 'string', 'tag?': 'string', 'type?': "'trap' | 'inform'" }),
    ).array(),
    'notify_filter?': type(
      type({
        'contents?': type(type({ 'include?': 'boolean', 'oid?': 'string' })).array(),
        'profile_name?': 'string',
      }),
    ).array(),
    'target_address?': type(
      type({
        'address?': 'string',
        'address_mask?': 'string',
        'port?': 'number.integer',
        'tag_list?': type('string').describe('<refer to notify tag, can be multiple with blank'),
        'target_address_name?': 'string',
        'target_parameters?': type('string').describe('refer to notify target parameters name'),
      }),
    ).array(),
    'target_parameters?': type(
      type({
        'message_processing_model?': "'v1' | 'v2c' | 'v3'",
        'name?': 'string',
        'notify_filter?': type('string').describe('refer to profile-name in notify-filter'),
        'security_level?': "'authentication' | 'none' | 'privacy'",
        'security_model?': "'usm' | 'v1' | 'v2c'",
        'security_name?': type('string').describe('refer to security_name in usm'),
      }),
    ).array(),
    'usm?': type({
      'engine-id?': type('string').describe('required only if `engine_type`==`remote_engine`'),
      'engine_type?': "'remote_engine' | 'local_engine'",
      'users?': type(
        type({
          'authentication_password?': type('string')
            .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
            .describe(
              'Not required if `authentication_type`==`authentication-none`\ninclude alphabetic, numeric, and special characters, but it cannot include control characters. ',
            ),
          'authentication_type?': type(
            "'authentication-md5' | 'authentication-sha' | 'authentication-sha224' | 'authentication-sha256' | 'authentication-sha384' | 'authentication-sha512' | 'authentication-none'",
          ).describe('sha224, sha256, sha384, sha512 are supported in 21.1 and newer release'),
          'encryption_password?': type('string')
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
            .describe(
              'Not required if `encryption_type`==`privacy-none`\ninclude alphabetic, numeric, and special characters, but it cannot include control characters',
            ),
          'encryption_type?': "'privacy-aes128' | 'privacy-des' | 'privacy-3des' | 'privacy-none'",
          'name?': 'string',
        }),
      ).array(),
    }),
    'vacm?': type({
      'access?': type(
        type({
          'group_name?': 'string',
          'prefix_list?': type(
            type({
              'context_prefix?': type('string').describe(
                'only required if `type`==`context_prefix`',
              ),
              'notify_view?': type('string').describe('refer to view name'),
              'read_view?': type('string').describe('refer to view name'),
              'security_level?': "'privacy' | 'authentication' | 'none'",
              'security_model?': "'any' | 'usm' | 'v1' | 'v2c'",
              'type?': "'default_context_prefix'",
              'write_view?': type('string').describe('refer to view name'),
            }),
          ).array(),
        }),
      ).array(),
      'security_to_group?': type({
        'content?': type(
          type({
            'group?': type('string').describe('refer to group_name under access'),
            'security_name?': 'string',
          }),
        ).array(),
        'security_model?': "'usm' | 'v1' | 'v2c'",
      }),
    }),
  }),
  'views?': type({
    'include?': type('boolean').describe('if the root oid configured is included'),
    'oid?': 'string',
    'view_name?': 'string',
  }),
})

export type JunosSnmpConfigSchema = typeof JunosSnmpConfigSchema.infer

export const JunosVrfInstanceSchema = type({
  extra_routes: type({
    '[string]': type({ 'via?': 'string.ip.v4' }).describe('The property key is a CIDR'),
  }),
  networks: 'string[]',
}).describe('')

export type JunosVrfInstanceSchema = typeof JunosVrfInstanceSchema.infer

export const JunosVrrpGroupSchema = type({
  'auth_key?': type('string').describe('if `auth_type`==`md5`'),
  'auth_password?': type('string').describe('if `auth_type`==`simple`'),
  'auth_type?': "'md5' | 'simple'",
  'networks?': type({ '[string]': type({ 'ip?': 'string' }) }).describe(
    'The property key is the network name',
  ),
}).describe('Junos VRRP group')

export type JunosVrrpGroupSchema = typeof JunosVrrpGroupSchema.infer

export const LicenseSchema = type({
  'amendments?': type(
    type({
      'created_time?': 'number',
      'end_time?': 'number.integer',
      'id?': 'string',
      'modified_time?': 'number',
      'quantity?': 'number.integer',
      'start_time?': 'number.integer',
      'subscription_id?': 'string',
      'type?': type.enumerated(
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
      ),
    }),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'entitled?': type({ '[string]': 'number.integer' }).describe(
    'Property key is license type (e.g. SUB-MAN)  and Property value is the number of licenses entitled.',
  ),
  'licenses?': type(
    type({
      'created_time?': 'number',
      'end_time?': type('number.integer').describe('end date of the license term'),
      'id?': 'string.uuid',
      'modified_time?': 'number',
      'order_id?': 'string',
      'org_id?': 'string.uuid',
      'quantity?': type('number.integer').describe('number of devices entitled for this license'),
      'remaining_quantity?': type('number.integer').describe(
        'Number of licences left in this subscription',
      ),
      'start_time?': type('number.integer').describe('start date of the license term'),
      'subscription_id?': 'string',
      'type?': type.enumerated(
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
      ),
    }),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of registered licenses'),
  'summary?': type({ '[string]': 'number.integer' }).describe(
    'Property key is license type (e.g. SUB-MAN) and Property value is the number of licenses consumed.',
  ),
}).describe('License')

export type LicenseSchema = typeof LicenseSchema.infer

export const MapNodeSchema = type({
  'edges?': type({ '[string]': 'string' }),
  name: 'string',
  'position?': type({ x: 'number', y: 'number' }),
}).describe('Nodes on maps')

export type MapNodeSchema = typeof MapNodeSchema.infer

export const MapSchema = type({
  'created_time?': 'number',
  'flags?': type({}).describe('name/val pair objects for location engine to use'),
  'for_site?': 'boolean',
  'height?': type('number').describe('when type=image, height of the image map'),
  'height_m?': 'number',
  'id?': 'string.uuid',
  'latlng_br?': type({ 'lat?': 'string', 'lng?': 'string' }).describe(
    'when type=google, latitude / longitude of the bottom-right corner',
  ),
  'latlng_tl?': type({ 'lat?': 'string', 'lng?': 'string' }).describe(
    'when type=google, latitude / longitude of the top-left corner',
  ),
  'locked?': type('boolean').describe('whether this map is considered locked down'),
  'modified_time?': 'number',
  'name?': type('string').describe('The name of the map'),
  'occupancy_limit?': 'number.integer',
  'org_id?': 'string.uuid',
  'orientation?': type('number').describe(
    'orientation of the map, 0 means up is north, 90 means up is west',
  ),
  'origin_x?': type('number').describe('the user-annotated x origin, pixels'),
  'origin_y?': type('number').describe('the user-annotated y origin, pixels'),
  'ppm?': type('number').describe('when type=image, pixels per meter'),
  'site_id?': 'string.uuid',
  'sitesurvey_path?': type(
    type(
      type({
        'coordinate?': 'string',
        'id?': 'string.uuid',
        'name?': 'string',
        'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 0'))
    .describe('sitesurvey_path'),
  'thumbnail_url?': type('string').describe(
    'when type=image, the url for the thumbnail image / preview',
  ),
  'type?': "'image' | 'google'",
  'url?': type('string').describe('when type=image, the url'),
  'use_auto_orientation?': type('boolean').describe(
    'whether this map uses autooreintation values or ignores them',
  ),
  'use_auto_placement?': type('boolean').describe(
    'whether this map uses autoplacement values or ignores them',
  ),
  'view?': type("'roadmap' | 'satellite' | 'hybrid' | 'terrain' | null").describe(
    'when type=google',
  ),
  'wall_path?': type({
    'coordinate?': 'string',
    'name?': 'string',
    'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
  }).describe('a JSON blob for wall definition (same format as wayfinding_path)'),
  'wayfinding?': type({
    'micello?': type({
      'account_key?': 'string',
      'default_level_id?': 'number.integer',
      'map_id?': 'string.uuid',
    }),
    'snap_to_path?': 'boolean',
  }).describe('properties related to wayfinding'),
  'wayfinding_path?': type({
    'coordinate?': 'string',
    'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
  }).describe('a JSON blob for wayfinding (using Dijkstra’s algorithm)'),
  'width?': type('number').describe('when type=image, width of the image map'),
  'width_m?': 'number',
}).describe('Map')

export type MapSchema = typeof MapSchema.infer

export const MxedgeDasSchema = type({
  'coa_servers?': type(
    type({
      'disable_event_timestamp_check?': type('boolean').describe(
        'whether to disable Event-Timestamp Check',
      ),
      'enabled?': 'boolean',
      'host?': type('string').describe('this server configured to send CoA|DM to mist edges'),
      'port?': type('number.integer').describe('mist edges will allow this host on this port'),
      'secret?': 'string',
    }),
  )
    .array()
    .describe('dynamic authorization clients configured to send CoA|DM to mist edges on port 3799'),
  'enabled?': 'boolean',
}).describe('configure cloud-assisted dynamic authorization service on this cluster of mist edges')

export type MxedgeDasSchema = typeof MxedgeDasSchema.infer

export const MxclusterNacSchema = type({
  'acct_server_port?': 'number.integer',
  'auth_server_port?': 'number.integer',
  'client_ips?': type({
    '[string]': type({
      'secret?': type('string').describe('if different from above'),
      'site_id?': type('string.uuid').describe('present only for 3rd party clients'),
      'vendor?': type('string').describe("if not specified, we'll try to determine it dynamically"),
    }).describe('Property key is the RADIUS Client IP/Subnet.'),
  }),
  'enabled?': 'boolean',
  'secret?': 'string',
}).describe('')

export type MxclusterNacSchema = typeof MxclusterNacSchema.infer

export const MxclusterRadsecSchema = type({
  'acct_servers?': type(
    type({
      'host?': type('string').describe('ip / hostname of RADIUS server'),
      'port?': type('number.integer').describe('Acct port of RADIUS server'),
      'secret?': type('string').describe('secret of RADIUS server'),
      'ssids?': type('string[]').describe(
        'list of ssids that will use this server if match_ssid is true and match is found',
      ),
    }),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
    ),
  'auth_servers?': type(
    type({
      'host?': type('string').describe('ip / hostname of RADIUS server'),
      'keywrap_enabled?': type('boolean').describe(
        'if used for Mist APs, enable keywrap algorithm. Default is false',
      ),
      'keywrap_format?': type("'hex' | 'ascii'").describe('if used for Mist APs'),
      'keywrap_kek?': type('string').describe('if used for Mist APs, encryption key'),
      'keywrap_mack?': type('string').describe(
        'if used for Mist APs, Message Authentication Code Key',
      ),
      'port?': type('number.integer').describe('Auth port of RADIUS server'),
      'secret?': type('string').describe('secret of RADIUS server'),
      'ssids?': type('string[]').describe(
        'list of ssids that will use this server if match_ssid is true and match is found',
      ),
    }),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'list of RADIUS authentication servers, order matters where the first one is treated as primary',
    ),
  'enabled?': type('boolean').describe(
    'whether to enable service on Mist Edge i.e. RADIUS proxy over TLS',
  ),
  'match_ssid?': type('boolean').describe(
    'whether to match ssid in request message to select from a subset of RADIUS servers',
  ),
  'proxy_hosts?': type('string[]').describe(
    'hostnames or IPs for Mist AP to use as the TLS Server (i.e. they are reachable from AP) in addition to `tunterm_hosts`',
  ),
  'server_selection?': type("'ordered' | 'unordered'").describe(
    'ordered (default) / unordered. When ordered, Mist Edge will prefer and go back to the first radius server if possible',
  ),
  'source?': type("'tunnel' | 'oob' | 'any'").describe(
    'Specify source address to use when connecting to RADIUS servers',
  ),
}).describe('MxEdge Radsec Configuration')

export type MxclusterRadsecSchema = typeof MxclusterRadsecSchema.infer

export const SiteTuntermMonitoringSchema = type({
  'host?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('can be ip, ipv6, hostname'),
  'port?': type('number.integer').describe('when `protocol`==`tcp`'),
  'protocol?': "'arp' | 'ping' | 'tcp'",
  'timeout?': 'number.integer',
})

export type SiteTuntermMonitoringSchema = typeof SiteTuntermMonitoringSchema.infer

export const MxclusterSchema = type({
  'created_time?': 'number',
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  'mist_das?': MxedgeDasSchema,
  'mist_nac?': MxclusterNacSchema,
  'modified_time?': 'number',
  'name?': 'string',
  'org_id?': 'string.uuid',
  'proxy?': type({ 'url?': 'string' }).describe('Proxy Configuration to talk to Mist'),
  'radsec?': MxclusterRadsecSchema,
  'radsec_tls?': type({ 'keypair?': 'string' }),
  'site_id?': 'string.uuid',
  'tunterm_ap_subnets?': type('string[]').describe(
    'list of subnets where we allow AP to establish Mist Tunnels from',
  ),
  'tunterm_dhcpd_config?': type({
    'enabled?': 'boolean',
    'servers?': 'string[]',
    'type?': "'relay'",
  })
    .narrow((data) =>
      Object.entries(data).every(
        ([key, value]) =>
          ['enabled', 'servers', 'type'].includes(key) ||
          type({ 'enabled?': 'boolean', 'servers?': 'string[]', 'type?': "'relay'" }).allows(value),
      ),
    )
    .describe(
      'DHCP server/relay configuration of Mist Tunneled VLANs. The property key is the VLAN ID',
    ),
  'tunterm_extra_routes?': type({ '[string]': type({ 'via?': 'string' }) }).describe(
    'extra routes for Mist Tunneled VLANs. The property key is a CIDR',
  ),
  'tunterm_hosts?': type('string[]').describe(
    'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
  ),
  'tunterm_hosts_order?': type('number.integer[]').describe('list of index of tunterm_hosts'),
  'tunterm_hosts_selection?': type("'shuffle' | 'shuffle-by-site' | 'ordered'").describe(
    'Ordering of tunterm_hosts for mxedge within the same mxcluster. \n* When `shuffle`, the ordering of tunterm_hosts is randomized by the device’s MAC. \n* When `shuffle-by-site`, we shuffle by site_id+tunnel_id (so when client connects to a specific Tunnel, it will go to the same (order of) mxedge, and we load-balancing between tunnels). \n* When `ordered`, the order is decided by tunterm_hosts_order',
  ),
  'tunterm_monitoring?': type(SiteTuntermMonitoringSchema).array(),
  'tunterm_monitoring_disabled?': 'boolean',
}).describe('mxCluster')

export type MxclusterSchema = typeof MxclusterSchema.infer

export const MxedgeSchema = type({
  'created_time?': 'number',
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  'magic?': 'string',
  model: 'string',
  'modified_time?': 'number',
  'mxagent_registered?': 'boolean',
  'mxcluster_id?': type('string.uuid').describe('MxCluster this MxEdge belongs to'),
  'mxedge_mgmt?': type({ 'mist_password?': 'string', 'root_password?': 'string' }),
  name: 'string',
  'ntp_servers?': 'string[]',
  'oob_ip_config?': type({
    'dns?': type('string[]').describe('if `type`=`static`'),
    'gateway?': type('string').describe('if `type`=`static`'),
    'ip?': type('string').describe('if `type`=`static`'),
    'netmask?': type('string').describe('if `type`=`static`'),
    'type?': "'static' | 'dhcp'",
  }).describe('ip configuration of the Mist Edge out-of-band management interface'),
  'org_id?': 'string.uuid',
  'proxy?': type({ 'url?': type('string').describe('Proxy Configuration to talk to Mist') }),
  'services?': type('string[]').describe('list of services to run, tunterm only for now'),
  'site_id?': 'string.uuid',
  'tunterm_dhcpd_config?': type({
    'enabled?': 'boolean',
    'servers?': type('string[]').describe('list of DHCP servers; required if `type`==`relay`'),
    'type?': "'relay'",
  })
    .narrow((data) =>
      Object.entries(data).every(
        ([key, value]) =>
          ['enabled', 'servers', 'type'].includes(key) ||
          type({
            'enabled?': 'boolean',
            'servers?': type('string[]').describe(
              'list of DHCP servers; required if `type`==`relay`',
            ),
            'type?': "'relay'",
          }).allows(value),
      ),
    )
    .describe('global and per-VLAN. The property key is the VLAN ID'),
  'tunterm_extra_routes?': type({ '[string]': type({ 'via?': 'string' }) }).describe(
    'The property key is a CIDR',
  ),
  'tunterm_igmp_snooping_config?': type({
    'enabled?': 'boolean',
    'querier?': type({
      'max_response_time?': type('number.integer').describe(
        'querier’s query response interval, in tenths-of-seconds',
      ),
      'mtu?': type('number.integer').describe(
        'the MTU we use (needed when forming large IGMPv3 Reports)',
      ),
      'query_interval?': type('number.integer').describe('querier’s query interval, in seconds'),
      'robustness?': type('number.integer >= 1 & number.integer <= 7').describe(
        'querier’s robustness ',
      ),
      'version?': type('number.integer').describe('querier’s maximum protocol version'),
    }),
    'vlan_ids?': type('number.integer[]').describe(
      'the list of vlans on which tunterm performs IGMP snooping',
    ),
  }),
  'tunterm_ip_config?': type({
    gateway: 'string',
    ip: type('string').describe('untagged VLAN'),
    netmask: 'string',
  }).describe('ip configuration of the Mist Tunnel interface'),
  'tunterm_monitoring?': type(SiteTuntermMonitoringSchema).array(),
  'tunterm_other_ip_configs?': type({
    '[string]': type({ ip: 'string', netmask: 'string' }),
  }).describe('ip configs by VLAN ID. The property key is the VLAN ID'),
  'tunterm_port_config?': type({
    'downstream_ports?': type('string[]').describe(
      'list of ports to be used for downstream (to AP) purpose',
    ),
    'separate_upstream_downstream?': type('boolean').describe(
      'weather to separate upstream / downstream ports. default is false where all ports will be used.',
    ),
    'upstream_port_vlan_id?': type('number.integer').describe('native VLAN id for upstream ports'),
    'upstream_ports?': type('string[]').describe(
      'list of ports to be used for upstrea purpose (to LAN)',
    ),
  }).describe('ethernet port configurations'),
  'tunterm_registered?': 'boolean',
  'tunterm_switch_config?': type({ 'enabled?': 'boolean' })
    .narrow((data) =>
      Object.entries(data).every(
        ([key, value]) =>
          ['enabled'].includes(key) ||
          type({
            'port_vlan_id?': 'number.integer',
            'vlan_ids?': type('number.integer | string').array(),
          }).allows(value),
      ),
    )
    .describe('if custom vlan settings are desired'),
  'versions?': type({ 'mxagent?': 'string', 'tuntnerm?': 'string' }),
}).describe('MxEdge')

export type MxedgeSchema = typeof MxedgeSchema.infer

export const MxedgeMgmtSchema = type({ 'mist_password?': 'string', 'root_password?': 'string' })

export type MxedgeMgmtSchema = typeof MxedgeMgmtSchema.infer

export const MxedgeUpgradeResponseSchema = type({
  channel: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  counts: type({
    failed: 'number.integer',
    queued: 'number.integer',
    success: 'number.integer',
    upgrading: 'number.integer',
  }),
  id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  status: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  strategy: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  versions: type({}),
}).describe('')

export type MxedgeUpgradeResponseSchema = typeof MxedgeUpgradeResponseSchema.infer

export const MxtunnelSchema = type({
  'anchor_mxtunnel_ids?': type('string.uuid[]').describe(
    'list of anchor mxtunnels used for forming edge to edge tunnels',
  ),
  'auto_preemption?': type({
    'day_of_week?': "'any' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'",
    'enabled?': type('boolean').describe('whether auto preemption should happen'),
    'time_of_day?': type('string').describe(
      'any / HH:MM (24-hour format). Preemption will happen within 15 mins of this time',
    ),
  }),
  'created_time?': 'number',
  'for_site?': 'boolean',
  'hello_interval?': type('number.integer >= 1 & number.integer <= 300 | null').describe(
    'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by `hello_retries`.',
  ),
  'hello_retries?': 'number.integer >= 2 & number.integer <= 30 | null',
  'id?': 'string.uuid',
  'ipsec?': type({
    'dns_servers?': 'string[] | null',
    'dns_suffix?': 'string[]',
    'enabled?': 'boolean',
    'extra_routes?': type(type({ 'dest?': 'string', 'next_hop?': 'string.ip.v4' })).array(),
    'split_tunnel?': 'boolean',
    'use_mxedge?': 'boolean',
  }),
  'modified_time?': 'number',
  'mtu?': type('number.integer >= 0 & number.integer <= 1500').describe(
    '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
  ),
  'mxcluster_ids?': type('string.uuid[]').describe('list of mxclusters to deploy this tunnel to'),
  'name?': 'string | null',
  'org_id?': 'string.uuid',
  'protocol?': "'udp' | 'ip'",
  'site_id?': 'string.uuid',
  'vlan_ids?': type('number.integer[]').describe('list of vlan_ids that will be used'),
}).describe('MxTunnel')

export type MxtunnelSchema = typeof MxtunnelSchema.infer

export const NacRuleMatchingSchema = type({
  'auth_type?': "'cert' | 'idp' | 'mab' | 'psk'",
  'nactags?': 'string[]',
  'port_types?': type("'wireless' | 'wired'").array(),
  'site_ids?': type('string.uuid[]').describe('list of site ids to match'),
  'sitegroup_ids?': type('string.uuid[]').describe('list of sitegroup ids to match'),
})

export type NacRuleMatchingSchema = typeof NacRuleMatchingSchema.infer

export const NacRuleSchema = type({
  action: "'allow' | 'block'",
  'apply_tags?': type('string[]').describe('all optional, this goes into Access-Accept'),
  'created_time?': 'number.integer',
  'enabled?': type('boolean').describe('enabled or not'),
  'id?': type('string.uuid').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'matching?': NacRuleMatchingSchema,
  'modified_time?': 'number.integer',
  name: 'string',
  'not_matching?': NacRuleMatchingSchema,
  'order?': type('number').describe('the order of the rule, lower value implies higher priority'),
  'org_id?': 'string.uuid',
})

export type NacRuleSchema = typeof NacRuleSchema.infer

export const NacTagSchema = type({
  'created_time?': 'number',
  'gbp_tag?': type('number.integer').describe('if `type`==`gbp_tag`'),
  'id?': 'string.uuid',
  'match?': type(
    "'vendor' | 'idp_role' | 'cert_cn' | 'cert_sub' | 'cert_serial' | 'cert_issuer' | 'cert_san' | 'realm' | 'user_name' | 'ssid' | 'client_mac'",
  ).describe('if `type`==`match`'),
  'modified_time?': 'number',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'org_id?': 'string.uuid',
  'radius_group?': type('string').describe('if `type`==`radius_group`'),
  type: "'match' | 'radius_group' | 'vlan' | 'gbp_tag'",
  'values?': type('string[]').describe('if `type`==`match`'),
  'vlan?': type('string').describe('if `type`==`vlan`'),
})

export type NacTagSchema = typeof NacTagSchema.infer

export const RemoteSyslogSchema = type({
  'archive?': type({ 'files?': 'number.integer', 'size?': 'string' }),
  'console?': type({
    'contents?': type(
      type({
        'facility?':
          "'any' | 'authorization' | 'conflict-log' | 'change-log' | 'daemon' | 'dfc' | 'kernel' | 'interactive-commands' | 'ftp' | 'firewall' | 'external' | 'pfe' | 'ntp' | 'security' | 'user'",
        'severity?':
          "'any' | 'alert' | 'emergency' | 'critical' | 'warning' | 'info' | 'notice' | 'error'",
      }),
    ).array(),
  }),
  'enabled?': 'boolean',
  'files?': type(
    type({
      'archive?': type({ 'files?': 'number.integer', 'size?': 'string' }),
      'contents?': type(
        type({
          'facility?':
            "'any' | 'authorization' | 'conflict-log' | 'change-log' | 'daemon' | 'dfc' | 'kernel' | 'interactive-commands' | 'ftp' | 'firewall' | 'external' | 'pfe' | 'ntp' | 'security' | 'user'",
          'severity?':
            "'any' | 'alert' | 'emergency' | 'critical' | 'warning' | 'info' | 'notice' | 'error'",
        }),
      ).array(),
      'explicit_priority?': 'boolean',
      'file?': 'string',
      'match?': 'string',
      'structured_data?': 'boolean',
    }),
  ).array(),
  'network?': type('string').describe(
    'if source_address is configured, will use the vlan firstly otherwise use source_ip',
  ),
  'send_to_all_servers?': 'boolean',
  'servers?': type(
    type({
      'contents?': type(
        type({
          'facility?':
            "'any' | 'authorization' | 'conflict-log' | 'change-log' | 'daemon' | 'dfc' | 'kernel' | 'interactive-commands' | 'ftp' | 'firewall' | 'external' | 'pfe' | 'ntp' | 'security' | 'user'",
          'severity?':
            "'any' | 'alert' | 'emergency' | 'critical' | 'warning' | 'info' | 'notice' | 'error'",
        }),
      ).array(),
      'explicit_priority?': 'boolean',
      'facility?':
        "'any' | 'authorization' | 'conflict-log' | 'change-log' | 'daemon' | 'dfc' | 'kernel' | 'interactive-commands' | 'ftp' | 'firewall' | 'external' | 'pfe' | 'ntp' | 'security' | 'user'",
      'host?': 'string',
      'match?': 'string',
      'port?': 'number.integer',
      'protocol?': "'udp' | 'tcp'",
      'routing_instance?': 'string',
      'severity?':
        "'any' | 'alert' | 'emergency' | 'critical' | 'warning' | 'info' | 'notice' | 'error'",
      'source_address?': type('string').describe(
        'if source_address is configured, will use the vlan firstly otherwise use source_ip',
      ),
      'structured_data?': 'boolean',
      'tag?': 'string',
    }),
  ).array(),
  'time_format?': "'millisecond' | 'year' | 'year millisecond'",
  'users?': type(
    type({
      'contents?': type(
        type({
          'facility?':
            "'any' | 'authorization' | 'conflict-log' | 'change-log' | 'daemon' | 'dfc' | 'kernel' | 'interactive-commands' | 'ftp' | 'firewall' | 'external' | 'pfe' | 'ntp' | 'security' | 'user'",
          'severity?':
            "'any' | 'alert' | 'emergency' | 'critical' | 'warning' | 'info' | 'notice' | 'error'",
        }),
      ).array(),
      'match?': 'string',
      'user?': 'string',
    }),
  ).array(),
})

export type RemoteSyslogSchema = typeof RemoteSyslogSchema.infer

export const TemplateSwitchMatchingSchema = type({
  'enable?': 'boolean',
  'rules?': type(
    type(
      type({
        'additional_config_cmds?': 'string[]',
        'match_role?': type('string').describe('role to match'),
        'name?': 'string',
        'port_config?': type({ '[string]': JunosPortConfigSchema }),
        'switch_mgmt?': type({
          'ap_affinity_threshold?': 'string',
          'config_revert_timer?': 'number.integer',
          'dhcp_option_fqdn?': type('boolean').describe(
            'Enable to provide the FQDN with DHCP option 81',
          ),
          'mxedge_proxy_host?': 'string',
          'mxedge_proxy_port?': 'number.integer',
          'use_mxedge_proxy?': 'boolean',
        }),
      }).narrow((data) =>
        Object.entries(data).every(
          ([key, value]) =>
            ['additional_config_cmds', 'match_role', 'name', 'port_config', 'switch_mgmt'].includes(
              key,
            ) ||
            type('string')
              .describe(
                'property key define the type of matching, value is the string to match. e.g: `match_name[0:3]`, `match_name[2:6]`, `match_model`,  `match_model[0-6]`',
              )
              .allows(value),
        ),
      ),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).describe('Switch template')

export type TemplateSwitchMatchingSchema = typeof TemplateSwitchMatchingSchema.infer

export const NetworktemplateSchema = type({
  'additional_config_cmds?': 'string[]',
  'created_time?': 'number',
  'dhcp_snooping?': JunosDhcpSnoopingSchema,
  'dns_servers?': 'string[]',
  'dns_suffix?': 'string[]',
  'extra_routes?': type({
    '[string]': type({ 'via?': type('string').describe('Next-hop address') }).describe(
      'Property key is the destination CIDR or network name',
    ),
  }),
  'group_tags?': type({}),
  'id?': 'string.uuid',
  'mist_nac?': type({ 'enabled?': 'boolean', 'network?': 'string' }).describe(
    'enable mist_nac to use radsec',
  ),
  'modified_time?': 'number',
  'name?': 'string',
  'networks?': type({
    '[string]': type({ 'subnet?': 'string', 'vlan_id?': 'number.integer' }),
  }).describe('The property key is network name'),
  'ntp_servers?': 'string[]',
  'org_id?': 'string.uuid',
  'port_usages?': type({ 'dynamic?': JunosPortUsagesDynamicSchema })
    .narrow((data) =>
      Object.entries(data).every(
        ([key, value]) => ['dynamic'].includes(key) || JunosPortUsagesSchema.allows(value),
      ),
    )
    .describe('The property key is the port profile name'),
  'radius_config?': JunosRadiusConfigSchema,
  'remote_syslog?': RemoteSyslogSchema,
  'snmp_config?': JunosSnmpConfigSchema,
  'switch_matching?': TemplateSwitchMatchingSchema,
  'switch_mgmt?': type({
    'config_revert?': 'number.integer',
    'protect_re?': type({ 'enabled?': 'boolean' }),
    'root_password?': 'string',
    'tacacs?': type({
      'acct_servers?': type(
        type({
          'host?': 'string',
          'port?': 'string',
          'secret?': 'string',
          'timeout?': 'number.integer',
        }),
      ).array(),
      'enabled?': 'boolean',
      'network?': 'string',
      'tacplus_servers?': type(
        type({
          'host?': 'string',
          'port?': 'string',
          'secret?': 'string',
          'timeout?': 'number.integer',
        }),
      ).array(),
    }),
  }),
  'vrf_config?': type({ 'enabled?': 'boolean' }),
  'vrf_instances?': type({
    '[string]': type({
      'extra_routes?': type({
        '[string]': type({ 'via?': type('string').describe('Next-hop address') }),
      }).describe('Property key is the destination CIDR (e.g. "10.0.0.0/8")'),
      'networks?': 'string[]',
    }),
  }).describe('Property key is the VRF name'),
}).describe('Network Template')

export type NetworktemplateSchema = typeof NetworktemplateSchema.infer

export const NoteSchema = type({
  'note?': type('string').describe('Some text note describing the intent'),
})

export type NoteSchema = typeof NoteSchema.infer

export const OauthAppStatusSchema = type({
  'accounts?': type(
    type({
      'account_id?': type('string').describe('Linked apps(zoom/teams) account id'),
      'error?': type('string').describe(
        'This error is provided only when the apps(zoom) account refresh token fails in the backend',
      ),
      'last_status?': type('number.integer | string').describe(
        'Is the last data pull for apps(zoom/teams) account is successful or not',
      ),
      'last_sync?': 'number.integer | string',
      'linked_by?': type('string').describe(
        'First name of the user who linked the apps(zoom/teams) account',
      ),
      'name?': type('string').describe(
        'Name of the company whose (zoom/teams) account mist has subscribed to',
      ),
    }),
  )
    .array()
    .describe('List of linked apps(zoom/teams) account details'),
  'authorization_url?': type('string').describe('Only if `forward_url` is set in the request'),
  'linked?': type('boolean').describe(
    'OAuth application linked status, is mist portal authorized with the OAuth appliation',
  ),
})

export type OauthAppStatusSchema = typeof OauthAppStatusSchema.infer

export const OrgSchema = type({
  'alarmtemplate_id?': 'string.uuid | null',
  'allow_mist?': 'boolean',
  'created_time?': 'number',
  'id?': 'string.uuid',
  'modified_time?': 'number',
  'msp_id?': 'string.uuid | null',
  name: 'string',
  'orggroup_ids?': 'string.uuid[]',
  'session_expiry?': 'number',
}).describe(
  'An organization usualy represents a customer - which has inventories, licenses. An Organization can contain multiple sites. A site usually represents a deployment at the same location (a campus, an office).',
)

export type OrgSchema = typeof OrgSchema.infer

export const OrgAutoRulesSchema = type({
  'expression?': type('string | null').describe(
    '"[0:3]"            // "abcdef" -> "abc"\n"split(.)[1]"      // "a.b.c" -> "b"\n"split(-)[1][0:3]" // "a1234-b5678-c90" -> "b56"  ',
  ),
  'model?': 'string',
  'prefix?': 'string | null',
  src: "'name' | 'subnet' | 'lldp_system_name' | 'dns_suffix' | 'model' | 'lldp_port_desc'",
  'subnet?': 'string',
  'suffix?': 'string | null',
  'value?': 'string',
}).describe('auto_rules in org settings')

export type OrgAutoRulesSchema = typeof OrgAutoRulesSchema.infer

export const OrgDeviceUpgradeResponseSchema = type({
  'enable_p2p?': type('boolean').describe('whether to allow local AP-to-AP FW upgrade'),
  'force?': type('boolean').describe(
    'whether to force upgrade when requested version is same as running version',
  ),
  id: type('string.uuid')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('unique id for the upgrade'),
  'start_time?': type('number').describe('upgrade start time in epoch'),
  'status?': type("'created' | 'in_progress' | 'completed' | 'canceled'").describe(
    'status upgrade is in',
  ),
  'strategy?': type("'big_bang'").describe('upgrade strategy'),
  'target_version?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('version to upgrade to'),
  'upgrades?': type(
    type({
      'site_id?': 'string.uuid',
      'upgrade?': type({
        'id?': 'string.uuid',
        'start_time?': type('number.integer').describe('upgrade start time in epoch'),
        'status?': type("'created' | 'in_progress' | 'completed' | 'cancelled'").describe(
          'status upgrade is in',
        ),
        'targets?': type({
          'downloaded?': type('string.uuid[]').describe(
            'devices which have the firmware downloaded',
          ),
          'failed?': type('string.uuid[]').describe('devices which have the failed to upgrade'),
          'reboot_in_progress?': type('string.uuid[]').describe('devices which are rebooting'),
          'rebooted?': type('string.uuid[]').describe('devices which have rebooted successfully'),
          'scheduled?': type('string.uuid[]').describe(
            'devices which cloud has scheduled an upgrade',
          ),
          'skipped?': type('string.uuid[]').describe(
            'devices which have skipped upgrade since requested version was same as running version. Use `force` to always upgrade',
          ),
          'upgraded?': type('string.uuid[]').describe('devices which have upgraded successfully'),
        }),
      }),
    }),
  ).array(),
})

export type OrgDeviceUpgradeResponseSchema = typeof OrgDeviceUpgradeResponseSchema.infer

export const OrgInfoSchema = type({
  'alarmtemplate_id?': 'string.uuid | null',
  'allow_mist?': 'boolean',
  'created_time?': 'number',
  id: 'string.uuid',
  'modified_time?': 'number',
  'msp_id?': 'string.uuid',
  'msp_logo_url?': type('string.url').describe(
    'logo uploaded by the MSP with advanced tier, only present if provided',
  ),
  'msp_name?': type('string').describe('name of the msp the org belongs to'),
  name: 'string',
  'orggroup_ids?': 'string.uuid[]',
  'session_expiry?': 'number',
}).describe('')

export type OrgInfoSchema = typeof OrgInfoSchema.infer

export const TacacsSchema = type({
  'acct_servers?': type(
    type({
      'host?': 'string',
      'port?': 'number.integer',
      'secret?': 'string',
      'timeout?': 'number.integer >= 1 & number.integer <= 90',
    }),
  ).array(),
  'enabled?': 'boolean',
  'network?': type('string').describe('which network the TACACS server resides'),
  'tacplus_servers?': type(
    type({
      'host?': 'string',
      'port?': 'number.integer',
      'secret?': 'string',
      'timeout?': 'number.integer >= 1 & number.integer <= 90',
    }),
  ).array(),
})

export type TacacsSchema = typeof TacacsSchema.infer

export const SimpleAlertSchema = type({
  'arp_failure?': type({
    'client_count?': 'number.integer',
    'duration?': type('number.integer >= 5 & number.integer <= 60').describe(
      'failing within minutes',
    ),
    'incident_count?': 'number.integer',
  }),
  'dhcp_failure?': type({
    'client_count?': 'number.integer',
    'duration?': type('number.integer >= 5 & number.integer <= 60').describe(
      'failing within minutes',
    ),
    'incident_count?': 'number.integer',
  }),
  'dns_failure?': type({
    'client_count?': 'number.integer',
    'duration?': type('number.integer >= 5 & number.integer <= 60').describe(
      'failing within minutes',
    ),
    'incident_count?': 'number.integer',
  }),
}).describe(
  'Set of heuristic rules will be enabled when marvis subscription is not available.\nIt triggers when, in a Z minute window, there are more than Y distinct client encountring over X failures',
)

export type SimpleAlertSchema = typeof SimpleAlertSchema.infer

export const OrgSettingSchema = type({
  'auto_device_naming?': type({
    'enable?': 'boolean',
    'rules?': type(type(OrgAutoRulesSchema).array()).or('null'),
  }),
  'auto_deviceprofile_assignment?': type({
    'enable?': 'boolean',
    'rules?': type(type(OrgAutoRulesSchema).array()).or('null'),
  }),
  'auto_site_assignment?': type({
    'enable?': 'boolean',
    'rules?': type(type(OrgAutoRulesSchema).array()).or('null'),
  }),
  'blacklist_url?': 'string',
  'cacerts?': type('string[]').describe('list of PEM-encoded ca certs'),
  'celona?': type({ 'api_key?': 'string', 'api_prefix?': 'string' }),
  'cloudshark?': type({
    'apitoken?': 'string',
    'url?': type('string').describe('if using CS Enteprise'),
  }),
  'cradlepoint?': type({
    'cp_api_id?': 'string',
    'cp_api_key?': 'string',
    'ecm_api_id?': 'string',
    'ecm_api_key?': 'string',
  }),
  'created_time?': 'number',
  'device_cert?': type({ 'cert?': 'string', 'key?': 'string' }).describe(
    'common device cert, optional',
  ),
  'device_updown_threshold?': type('number.integer >= 0 & number.integer <= 30').describe(
    'enable threshold-based device down delivery via \n1) device-updowns webhooks topic, \n2) Mist Alert Framework; e.g. send AP/SW/GW down event only if AP/SW/GW Up is not seen within the threshold in minutes; 0 - 240, default is 0 (trigger immediate)',
  ),
  'disable_pcap?': type('boolean').describe(
    'whether to disallow Mist to analyze pcap files (this is required for marvis pcap)',
  ),
  'for_site?': 'boolean',
  'gateway_mgmt?': type({
    'app_probing?': type({
      'apps?': type('string[]').describe('app-keys from /api/v1/const/applications'),
    }),
    'app_usage?': 'boolean',
    'tacacs?': TacacsSchema,
  }),
  'id?': 'string.uuid',
  'installer?': type({
    'allow_all_devices?': 'boolean',
    'allow_all_sites?': 'boolean',
    'extra_site_ids?': 'string.uuid[]',
    'grace_period?': 'number',
  }),
  'juniper?': type({
    'accounts?': type(type({ 'linked_by?': 'string', 'name?': 'string' })).array(),
    'customer_name?': 'string',
    'linked?': 'boolean',
  }),
  'mgmt?': type({
    'mxtunnel_ids?': type('string.uuid[]').describe('list of Mist Tunnels'),
    'use_mxtunnel?': type('boolean').describe(
      'whether to use Mist Tunnel for mgmt connectivity,  this takes precedence over use_wxtunnel',
    ),
    'use_wxtunnel?': type('boolean').describe('whether to use wxtunnel for mgmt connectivity'),
  }).describe('management-related properties'),
  'mist_nac?': type({
    'cacerts?': type('string').describe('the CA certs we use to verify client certs'),
    'default_idp_id?': type('string').describe(
      'use this IDP when no explicit realm present in the incoming username/CN OR when no IDP is explicitly mapped to the incoming realm.',
    ),
    'idps?': type(
      type({
        'id?': 'string',
        'realm?': type('string[]').describe(
          'which realm should trigger this IDP.\nwe extract user realm from\n1. Username-AVP (`mist.com` from john@mist.com)\n2. Cert CN ',
        ),
      }),
    ).array(),
    'server_cert?': type({ 'cert?': 'string', 'key?': 'string' }).describe(
      'radius server cert to be presented in EAP TLS',
    ),
  }),
  'modified_time?': 'number',
  'msp_id?': 'string.uuid',
  'mxedge_mgmt?': MxedgeMgmtSchema,
  'org_id?': 'string.uuid',
  'password_policy?': type({
    'enabled?': type('boolean').describe('whether the policy is enabled'),
    'freshness?': type('number.integer').describe('days, required if password policy is enabled'),
    'min_length?': type('number.integer').describe('required password length'),
    'requires_special_char?': type('boolean').describe('whether to require special character'),
    'requires_two_factor_auth?': type('boolean').describe('whether to require two-factor auth'),
  }).describe('password policy'),
  'pcap?': type({
    'bucket?': 'string',
    'max_pkt_len?': type('number.integer <= 128').describe(
      'max_len of non-management packets to capture',
    ),
  }),
  'pcap_bucket_verified?': 'boolean',
  'remote_syslog?': RemoteSyslogSchema,
  'security?': type({
    'disable_local_ssh?': type('boolean').describe(
      'whether to disable local SSH (by default, local SSH is enabled with allow_mist in Org is enabled',
    ),
    'fips_zeroize_password?': type('string').describe(
      'password required to zeroize devices (FIPS) on site level',
    ),
    'limit_ssh_access?': type('boolean').describe(
      'whether to allow certain SSH keys to SSH into the AP (see Site:Setting)',
    ),
  }),
  'simple_alert?': SimpleAlertSchema,
  'site_id?': 'string.uuid',
  'switch_mgmt?': type({
    'ap_affinity_threshold?': type('number.integer').describe(
      'If the field is set in both site/setting and org/setting, the value from site/setting will be used.',
    ),
  }),
  'tags?': type('string[]').describe('list of tags'),
  'ui_idle_timeout?': type('number.integer >= 0 & number.integer <= 480').describe(
    'automatically logout the user when UI session is inactive. `0` means disabled',
  ),
  'vpn_options?': type({ 'as_base?': 'number.integer >= 1 & number.integer <= 4294967295' }),
}).describe('Org Settings')

export type OrgSettingSchema = typeof OrgSettingSchema.infer

export const OrggroupSchema = type({
  'created_time?': 'number',
  'id?': 'string.uuid',
  'modified_time?': 'number',
  'msp_id?': 'string.uuid',
  name: 'string',
  'org_ids?': 'string.uuid[]',
}).describe('Organizations Group')

export type OrggroupSchema = typeof OrggroupSchema.infer

export const PortalTemplateSchema = type({
  'accessCodeAlternateEmail?': type('string').describe('“Please provide valid alternate email”'),
  'alignment?': type('string').describe('defines alignment on portal. “left” is default.'),
  'authButtonAmazon?': type('string').describe('label for Amazon auth button'),
  'authButtonAzure?': type('string').describe('label for Azure auth button'),
  'authButtonEmail?': type('string').describe('label for Email auth button'),
  'authButtonFacebook?': type('string').describe('label for Facebook auth button'),
  'authButtonGoogle?': type('string').describe('label for Google auth button'),
  'authButtonMicrosoft?': type('string').describe('label for Microsoft auth button'),
  'authButtonPassphrase?': type('string').describe('label for passphrase auth button'),
  'authButtonSms?': type('string').describe('label for SMS auth button'),
  'authButtonSponsor?': type('string').describe('label for Sponsor auth button'),
  'authLabel?': type('string').describe('“Connect to WiFi with”'),
  'backLink?': type('string').describe('label of the link to go back to /logon'),
  'color?': type('string').describe('“#1074bc”'),
  'colorDark?': type('string').describe('“#0b5183”'),
  'colorLight?': type('string').describe('“#3589c6”'),
  'company?': type('boolean').describe('whether company field is required'),
  'companyError?': type('string').describe('error message when company not provided'),
  'companyLabel?': type('string').describe('label of company field'),
  'created_time?': 'number',
  'email?': type('boolean').describe('whether email field is required'),
  'emailAccessDomainError?': type('string').describe(
    'error message when a user has valid social login but doesn’t match specified email domains.',
  ),
  'emailCancel?': type('string').describe('“Cancel”'),
  'emailCodeError?': type('string').describe('“Please provide valid alternate email”'),
  'emailError?': type('string').describe('error message when email not provided'),
  'emailFieldLabel?': type('string').describe('“Enter your email address”'),
  'emailLabel?': type('string').describe('label of email field'),
  'emailMessage?': type('string').describe(
    '“We will email you an authentication code which you can use to connect to the WiFi network.”',
  ),
  'emailSubmit?': type('string').describe('“Send Access Code”'),
  'emailTitle?': type('string').describe('“Sign in with Email”'),
  'field1?': type('boolean').describe('whether to ask field1'),
  'field1Error?': type('string').describe('error message when field1 not provided'),
  'field1Label?': type('string').describe('label of field1'),
  'field1Required?': type('boolean').describe('whether field1 is required field'),
  'field2?': type('boolean').describe('whether to ask field2'),
  'field2Error?': type('string').describe('error message when field2 not provided'),
  'field2Label?': type('string').describe('label of field2'),
  'field2Required?': type('boolean').describe('whether field2 is required field'),
  'field3?': type('boolean').describe('whether to ask field3'),
  'field3Error?': type('string').describe('error message when field3 not provided'),
  'field3Label?': type('string').describe('label of field3'),
  'field3Required?': type('boolean').describe('whether field3 is required field'),
  'field4?': type('boolean').describe('whether to ask field4'),
  'field4Error?': type('string').describe('error message when field4 not provided'),
  'field4Label?': type('string').describe('label of field4'),
  'field4Required?': type('boolean').describe('whether field4 is required field'),
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  'message?': type('string').describe('“Please enjoy the complimentary Wifi”'),
  'modified_time?': 'number',
  'name?': type('boolean').describe('whether name field is required'),
  'nameError?': type('string').describe('error message when name not provided'),
  'nameLabel?': type('string').describe('label of name field'),
  'optout?': type('boolean').describe('whether to display “Do Not Store My Personal Information”'),
  'optoutLabel?': type('string').describe('label for “Do Not Store My Personal Information”'),
  'org_id?': 'string.uuid',
  pageTitle: type('string').describe('“Welcome”'),
  'passphraseCancel?': type('string').describe('“Cancel”'),
  'passphraseError?': type('string').describe('error message when invalid passphrase is provided'),
  'passphraseLabel?': type('string').describe('Passphrase'),
  'passphraseMessage?': type('string').describe('“Login using passphrase”'),
  'passphraseSubmit?': type('string').describe('“Sign in”'),
  'passphraseTitle?': type('string').describe('Title for passphrase details page'),
  'poweredBy?': type('boolean').describe('whether to show “Powered by Mist”'),
  'requiredFieldLabel?': type('string').describe('label to denote required field'),
  'signInLabel?': type('string').describe('label of the button to /signin'),
  'site_id?': 'string.uuid',
  'smsCarrierDefault?': type('string').describe('“Please Select”'),
  'smsCarrierError?': type('string').describe('“Please select a mobile carrier”'),
  'smsCarrierFieldLabel?': type('string').describe('label for mobile carrier drop-down list'),
  'smsCodeCancel?': type('string').describe('Label for cancel confirmation code submission'),
  'smsCodeError?': type('string').describe('error message when confirmation code is invalid'),
  'smsCodeFieldLabel?': type('string').describe('“Confirmation Code”'),
  'smsCodeMessage?': type('string').describe('“Enter the confirmation code”'),
  'smsCodeSubmit?': type('string').describe('Label for confirmation code submit button'),
  'smsCodeTitle?': type('string').describe('“Access Code”'),
  'smsCountryFieldLabel?': type('string').describe('“Country Code”'),
  'smsCountryFormat?': type('string').describe('“+1”'),
  'smsHaveAccessCode?': type('string').describe(
    'Label for checkbox to specify that the user has access code',
  ),
  'smsMessageFormat?': type('string').describe(
    'format of access code sms message. {{code}} and {{duration}} are place holders and should be retained as is.',
  ),
  'smsNumberCancel?': type('string').describe('label for canceling mobile details for SMS auth'),
  'smsNumberError?': type('string').describe('“Invalid Mobile Number”'),
  'smsNumberFieldLabel?': type('string').describe('label for field to provide mobile number'),
  'smsNumberFormat?': type('string').describe('“2125551212 (digits only)”'),
  'smsNumberMessage?': type('string').describe(
    '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
  ),
  'smsNumberSubmit?': type('string').describe('label for submit button for code generation'),
  'smsNumberTitle?': type('string').describe('Title for phone number details'),
  'smsUsernameFormat?': type('string').describe('“username”'),
  'smsValidityDuration?': type('number').describe(
    'how long confirmation code should be considered valid (in minutes)',
  ),
  'sponsorBackLink?': type('string').describe('“Go back and edit request form”'),
  'sponsorCancel?': type('string').describe('“Cancel”'),
  'sponsorEmail?': type('string').describe('label for Sponsor Email'),
  'sponsorEmailError?': type('string').describe('“Please provide valid sponsor email”'),
  'sponsorEmailTemplate?': type('string').describe(
    '“html template to replace/override default sponsor email template”',
  ),
  'sponsorInfoApproved?': type('string').describe('“Your request was approved by”'),
  'sponsorInfoDenied?': type('string').describe('“Your request was denied by”'),
  'sponsorInfoPending?': type('string').describe('“Your notification has been sent to”'),
  'sponsorName?': type('string').describe('label for Sponsor Name'),
  'sponsorNameError?': type('string').describe('“Please provide sponsor’s name”'),
  'sponsorNotePending?': type('string').describe('“Please wait for them to acknowledge.”'),
  'sponsorStatusApproved?': type('string').describe('text to display if sponsor approves request'),
  'sponsorStatusDenied?': type('string').describe('text to display when sponsor denies request'),
  'sponsorStatusPending?': type('string').describe('text to display if request is still pending'),
  'sponsorSubmit?': type('string').describe(
    'submit button label to notify sponsor about guest request',
  ),
  'tos?': 'boolean',
  'tosAcceptLabel?': type('string').describe('prefix of the label of the link to go to /tos'),
  'tosError?': type('string').describe('error message when tos not accepted'),
  'tosLink?': type('string').describe('label of the link to go to /tos'),
  'tosText?': type('string').describe('text of the Terms of Service'),
}).describe('Portal Template')

export type PortalTemplateSchema = typeof PortalTemplateSchema.infer

export const PskSchema = type({
  'admin_sso_id?': type('string').describe('sso id for psk created from psk portal'),
  'created_time?': 'number',
  'email?': type('string').describe('email to send psk expiring notifications to'),
  'expire_time?': type('number.integer | null').describe(
    'Expire time for this PSK key (epoch time in seconds). Default `null` (as no expiration)',
  ),
  'expiry_notification_time?': type('number.integer').describe(
    'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
  ),
  'id?': 'string.uuid',
  'mac?': type('string').describe(
    'if `usage`==`single`, the mac that this PSK ties to, empty if `auto-binding`',
  ),
  'max_usage?': type('number.integer').describe(
    'For Org PSK Only. Max concurrent users for this PSK key. Default is 0 (unlimited)',
  ),
  'modified_time?': 'number',
  name: 'string',
  'note?': 'string',
  'notify_expiry?': type('boolean').describe(
    'If set to true, reminder notification will be sent when psk is about to expire',
  ),
  'notify_on_create_or_edit?': type('boolean').describe(
    'If set to true, notification will be sent when psk is created or edited',
  ),
  'old_passphrase?': type('string').describe(
    'previous passphrase of the PSK if it has been rotated',
  ),
  'org_id?': 'string.uuid',
  passphrase: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('passphrase of the PSK (8-63 character or 64 in hex)'),
  'role?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  'site_id?': 'string.uuid',
  ssid: type('string').describe('SSID this PSK should be applicable to'),
  'usage?': "'multi' | 'single'",
  'vlan_id?': type('number.integer').describe('VLAN for this PSK key'),
}).describe('PSK')

export type PskSchema = typeof PskSchema.infer

export const PskPortalSchema = type({
  'auth?': type("'sso' | 'sponsor'").describe('Note: `sponsor` not yet available'),
  'bg_image_url?': 'string',
  'cleanup_psk?': type('boolean').describe(
    'used to cleanup exited psk when portal delete or ssid changed',
  ),
  'created_time?': 'number.integer',
  'expire_time?': type('number.integer').describe('unit min'),
  'expiry_notification_time?': type('number.integer').describe(
    'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
  ),
  'hide_psks_created_by_other_admins?': type('boolean').describe('only if `type`==`admin`'),
  'id?': 'string',
  'max_usage?': type('number.integer').describe('`max_usage`==`0` means unlimited'),
  'modified_time?': 'number.integer',
  name: 'string',
  'notify_expiry?': type('boolean').describe(
    'If set to true, reminder notification will be sent when psk is about to expire',
  ),
  'notify_on_create_or_edit?': 'boolean',
  'org_id?': 'string',
  'passphrase_rules?': type({
    'alphaberts_enabled?': 'boolean',
    'length?': 'number.integer >= 8 & number.integer <= 63',
    'max_length?': type('number.integer >= 8 & number.integer <= 63').describe(
      'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
    ),
    'min_length?': type('number.integer >= 8 & number.integer <= 63').describe(
      'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
    ),
    'numerics_enabled?': 'boolean',
    'symbols?': 'string',
    'symbols_enabled?': 'boolean',
  }),
  'required_fields?': type('string[]').describe(
    'what information to ask for (email is required by default)',
  ),
  'role?': 'string',
  ssid: type('string').describe('intended SSID'),
  'sso?': type({
    'allowed_roles?': type('string[]').describe(
      '// allowed roles for accessing psk portal, if none, any role is permitted',
    ),
    'idp_cert?': 'string',
    'idp_sign_algo?': 'string',
    'idp_sso_url?': 'string',
    'issuer?': 'string',
    'nameid_format?': 'string',
    'role_mapping?': type({ '[string]': 'string' }).describe(
      'Property key is the role name, property value is the SSO Attribute',
    ),
    'use_sso_role_for_psk_role?': type('boolean').describe(
      'if enabled, the `role` above will be ignored',
    ),
  }).describe('if `auth`==`sso`'),
  'template_url?': type('string').describe('UI customization'),
  'thumbnail_url?': 'string',
  'type?': type("'byod' | 'admin'").describe('for personal psk portal'),
  'vlan_id?': 'number.integer',
})

export type PskPortalSchema = typeof PskPortalSchema.infer

export const ResponseInventorySchema = type({
  'added?': 'string[]',
  'duplicated?': 'string[]',
  'error?': 'string[]',
  'inventory_added?': type(
    type(
      type({ mac: 'string', magic: 'string', model: 'string', serial: 'string', type: 'string' }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'inventory_duplicated?': type(
    type(
      type({ mac: 'string', magic: 'string', model: 'string', serial: 'string', type: 'string' }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type ResponseInventorySchema = typeof ResponseInventorySchema.infer

export const RfdiagSchema = type({
  'duration?': type('number.integer <= 180').describe(
    'recording length in seconds, max is 180. Default value is also 180.',
  ),
  'mac?': type('string').describe('if `type`==`client` or `asset`, mac of the device'),
  name: type('string').describe(
    'name of the recording, the name of the sdk client would be a good default choice',
  ),
  'sdkclient_id?': type('string.uuid').describe(
    'if `type`==`sdkclient`, sdkclient_id of this recording',
  ),
  type: type("'sdkclient' | 'client' | 'asset'").describe('sdkclient / client/ asset'),
}).describe('RF Diag')

export type RfdiagSchema = typeof RfdiagSchema.infer

export const RfdiagResponseSchema = type(
  type(
    type({
      'asset_id?': type('string.uuid').describe('if `type`==`asset`, id of the asset'),
      'asset_name?': type('string').describe('if `type`==`asset`, name of the asset'),
      'client_name?': type('string').describe('if `type`==`client`, hostname of the client'),
      duration: type('number.integer').describe('recording length in seconds, max is 120'),
      end_time: type('number.integer').describe('timestamp of end of recording'),
      frame_count: type('number.integer').describe('Number of frames in the output'),
      'id?': 'string',
      'mac?': type('string').describe('if `type`==`client` or `asset`, mac of the device'),
      map_id: 'string.uuid',
      name: 'string',
      'next?': type('string').describe(
        'Optional. id of the next recoding if present. Only valid for site survey.',
      ),
      raw_events: type('string').describe(
        'URL to a JSON file that contains array of raw location diag events',
      ),
      ready: type('boolean').describe('whether it’s ready for playback'),
      'sdkclient_id?': type('string.uuid').describe(
        'if `type`==`sdkclient`, sdkclient_id of this recording',
      ),
      'sdkclient_name?': type('string').describe('if `type`==`sdkclient`, name of the sdkclient'),
      'sdkclient_uuid?': type('string.uuid').describe(
        'if `type`==`sdkclient`, device_id of sdkclient',
      ),
      start_time: type('number.integer').describe('timestamp of the recording (the start)'),
      type: type("'sdkclient' | 'client' | 'asset'").describe('sdkclient / client / asset'),
      url: type('string').describe(
        'URL to a JSON file that contains an array of frames, each frame is the same format',
      ),
    }),
  ).array(),
)
  .and(type('unknown[] >= 1'))
  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
  .describe('RF Diag response')

export type RfdiagResponseSchema = typeof RfdiagResponseSchema.infer

export const RftemplateSchema = type({
  'ant_gain_24?': 'number.integer',
  'ant_gain_5?': 'number.integer',
  'band_24?': ApRadioBandSchema,
  'band_24_usage?': type("'24' | '5' | 'auto'").describe(
    'If `band_24_usage`==`5`, by default, `band_5` properties is used, if specific channel/bandwidth/power/... If desired, use `band_5_on_24_radio`',
  ),
  'band_5?': ApRadioBandSchema,
  'band_5_on_24_radio?': ApRadioBandSchema,
  'country_code?': type('string').describe(
    'optional, country code to use. If specified, this gets applied to all sites using the RF Template',
  ),
  'created_time?': 'number',
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  'model_specific?': type({
    '[string]': type({ 'band_24?': ApRadioBandSchema, 'band_5?': ApRadioBandSchema }),
  }).describe(
    'overwrites for a specific model. If a band is specified, it will shadow the default. The property key is the model name (e.g. "AP63")',
  ),
  'modified_time?': 'number',
  name: type('string').describe('The name of the RF template'),
  'org_id?': 'string.uuid',
  'scanning_enabled?': type('boolean').describe('whether scanning radio is enabled'),
  'site_id?': 'string.uuid',
}).describe('RF Template')

export type RftemplateSchema = typeof RftemplateSchema.infer

export const RrmBandSchema = type({
  'bandwidth?': type('20 | 40 | 80 | 160').describe('proposed bandwidth'),
  'channel?': type('number.integer').describe('proposed channel'),
  'curr_bandwidht?': type('20 | 40 | 80 | 160').describe('current bandwidth'),
  'curr_channel?': type('number.integer').describe('current channel'),
  'curr_power?': type('number.integer').describe('current tx power'),
  'curr_usage?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('current radio band'),
  'power?': type('number.integer').describe('proposed tx power'),
  'usage?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('proposed radio band'),
}).describe('')

export type RrmBandSchema = typeof RrmBandSchema.infer

export const RrmBandMetricSchema = type({
  cochannel_neighbors: type('number').describe('average number of co-channel neighbors'),
  density: type('number >= 0 & number <= 1').describe(
    'defined by how APs can hear from one and another, 0 - 1 (everyone can hear everyone)',
  ),
  neighbors: type('number').describe('average number of neighbors'),
  noise: type('number').describe('average noise in dBm'),
}).describe('')

export type RrmBandMetricSchema = typeof RrmBandMetricSchema.infer

export const RrmSchema = type({
  band_24: type({ '[string]': RrmBandSchema }).describe(
    'proposal on band 2.4G, key is ap_id, value is the proposal',
  ),
  band_24_metric: RrmBandMetricSchema,
  band_5: type({ '[string]': RrmBandSchema }).describe(
    'proposal on band 5G, key is ap_id, value is the proposal',
  ),
  band_5_metric: RrmBandMetricSchema,
  'band_6?': type({ '[string]': RrmBandSchema }).describe(
    'proposal on band 6G, key is ap_id, value is the proposal',
  ),
  'band_6_metric?': RrmBandMetricSchema,
  rftemplate: RftemplateSchema,
  rftemplate_id: 'string.uuid',
  rftemplate_name: 'string',
  status: "'unknown' | 'updating' | 'ready'",
  timestamp: type('number').describe('time where the status was updated'),
}).describe('RRM')

export type RrmSchema = typeof RrmSchema.infer

export const RssizoneSchema = type({
  'created_time?': 'number',
  devices: type(
    type({ device_id: 'string.uuid', rssi: type('number.integer').describe('RSSI threshold') }),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of devices and the respective RSSI values to be considered in the zone'),
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  'modified_time?': 'number',
  'name?': type('string').describe('The name of the zone'),
  'org_id?': 'string.uuid',
  'site_id?': 'string.uuid',
}).describe('RSSI Zone')

export type RssizoneSchema = typeof RssizoneSchema.infer

export const SdkinviteSchema = type({
  'created_time?': 'number',
  'enabled?': 'boolean',
  'expire_time?': 'number.integer',
  'id?': 'string.uuid',
  'modified_time?': 'number',
  name: type('string').describe('name, will show up in mobile'),
  'org_id?': 'string.uuid',
  'quota?': type('number.integer').describe('number of time this invite can be used'),
  'quota_limited?': type('boolean').describe('whether quota limiting is enabled'),
  'site_id?': 'string.uuid',
}).describe('SDK invite')

export type SdkinviteSchema = typeof SdkinviteSchema.infer

export const SdktemplateSchema = type({
  'bg_image?': 'string',
  'btn_flr_bgcolor?': 'string',
  'created_time?': 'number',
  'default?': type('boolean').describe(
    'whether this is the default template when there are multiple templates',
  ),
  'for_site?': 'boolean',
  'header_txt?': 'string',
  'id?': 'string.uuid',
  'modified_time?': 'number',
  name: type('string').describe('name for identification purpose'),
  'org_id?': 'string.uuid',
  'search_txtcolor?': 'string',
  'site_id?': 'string.uuid',
  'welcome_msg?': 'string',
}).describe('SDK Template')

export type SdktemplateSchema = typeof SdktemplateSchema.infer

export const WlanAirwatchSchema = type({
  'api_key?': type('string').describe('API Key'),
  'console_url?': type('string').describe('console URL'),
  'enabled?': 'boolean',
  'password?': type('string').describe('password'),
  'username?': type('string').describe('username'),
}).describe('airwatch wlan settings')

export type WlanAirwatchSchema = typeof WlanAirwatchSchema.infer

export const WlanAppQosSchema = type({
  'apps?': type({
    'skype-business-video?': type({
      'dscp?': 'number.integer',
      'dst_subnet?': 'string',
      'src_subnet?': 'string',
    }),
    'skype-business-voice?': type({ 'dscp?': 'number.integer' }),
  }),
  'enabled?': 'boolean',
  'others?': type(
    type(
      type({
        'dscp?': 'number.integer',
        'dst_subnet?': 'string',
        'port_ranges?': 'string',
        'protocol?': 'string',
        'src_subnet?': 'string',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).describe('app qos wlan settings')

export type WlanAppQosSchema = typeof WlanAppQosSchema.infer

export const WlanAuthSchema = type({
  'anticlog_threshold?': type('number.integer >= 16 & number.integer <= 32').describe(
    'SAE anti-clogging token threshold',
  ),
  'eap_reauth?': type('boolean').describe('whether to trigger EAP reauth when the session ends'),
  'enable_mac_auth?': type('boolean').describe(
    'whether to enable MAC Auth, uses the same auth_servers',
  ),
  'key_idx?': type('number.integer >= 1 & number.integer <= 4').describe('when type=wep'),
  'keys?': type('string | null')
    .array()
    .describe(
      'when type=wep, four 10-character or 26-character hex string, null can be used. All keys, if provided, have to be in the same length',
    ),
  'multi_psk_only?': type('boolean').describe('whether to only use multi_psk'),
  'owe?': 'string',
  'pairwise?': type('string | null')
    .array()
    .describe('when type=psk / eap, one or more of wpa2-ccmp / wpa1-tkip / wpa1-ccmp / wpa2-tkip'),
  'private_wlan?': type('boolean').describe(
    'whether private wlan is enabled. only applicable to multi_psk mode',
  ),
  'psk?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  )
    .or('null')
    .describe('when type=psk, 8-64 characters, or 64 hex characters'),
  type: "'open' | 'psk' | 'wep' | 'eap' | 'psk-tkip' | 'psk-wpa2-tkip'",
  'wep_as_secondary_auth?': type('boolean').describe('enable WEP as secondary auth'),
}).describe('authentication wlan settings')

export type WlanAuthSchema = typeof WlanAuthSchema.infer

export const WlanBonjourSchema = type({
  additional_vlan_ids: type('number.integer[]').describe(
    'additional VLAN IDs (on the LAN side or from other WLANs) should we be forwarding bonjour queries/responses',
  ),
  'enabled?': type('boolean').describe(
    'whether to enable bonjour for this WLAN. Once enabled, limit_bcast is assumed true, allow_mdns is assumed false',
  ),
  services: type({
    '[string]': type({
      'disable_local?': type('boolean').describe(
        'whether to prevent wireless clients to discover bonjour devices on the same WLAN',
      ),
      'radius_groups?': type('string[]').describe(
        'optional, if the service is further restricted for certain RADIUS groups',
      ),
      'scope?': type('string').describe(
        'how bonjour services should be discovered for the same WLAN, same_site (default) / same_map / same_ap',
      ),
    }),
  }).describe('what services are allowed'),
}).describe('bonjour gateway wlan settings')

export type WlanBonjourSchema = typeof WlanBonjourSchema.infer

export const WlanCiscoCwaSchema = type({
  'allowed_hostnames?': type('string[]').describe(
    'list of hostnames without http(s):// (matched by substring)',
  ),
  'allowed_subnets?': type('string[]').describe('list of CIDRs'),
  'blocked_subnets?': type('string[]').describe('list of blocked CIDRs'),
  'enabled?': 'boolean',
}).describe(
  'Cisco CWA (central web authentication) required RADIUS with COA in order to work. See CWA: https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine/115732-central-web-auth-00.html\n',
)

export type WlanCiscoCwaSchema = typeof WlanCiscoCwaSchema.infer

export const WlanHotspot20Schema = type({
  'enabled?': type('boolean').describe('whether to enable hotspot 2.0 config'),
  'operators?': type('string[]').describe(
    'list of operators to support, options: att, google, tmobile, charter, boingo, hughes_systique, single_digits, global_reach',
  ),
  'venue_name?': type('string').describe('venue name, default is site name'),
}).describe('hostspot 2.0 wlan settings')

export type WlanHotspot20Schema = typeof WlanHotspot20Schema.infer

export const WlanPortalSchema = type({
  'amazon_client_id?': type('string | null').describe(
    'amazon OAuth2 client id. This is optional. If not provided, it will use a default one.',
  ),
  'amazon_client_secret?': type('string | null').describe(
    'amazon OAuth2 client secret. If amazon_client_id was provided, provide a correspoinding value. Else leave blank.',
  ),
  'amazon_email_domains?': type('string[]').describe(
    'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
  ),
  'amazon_enabled?': type('boolean').describe('whether amazon is enabled as a login method'),
  'auth?': type("'none' | 'email' | 'external' | 'sso' | null").describe('authentication scheme'),
  'azure_client_id?': type('string | null').describe('azure active directory app client id'),
  'azure_client_secret?': type('string | null').describe(
    'azure active directory app client secret',
  ),
  'azure_enabled?': type('boolean').describe(
    'whether Azure Active Directory is enabled as a login method',
  ),
  'azure_tenant_id?': type('string | null').describe('azure active directory tenant id.'),
  'broadnet_password?': type('string').describe('when `sms_provider`==`broadnet`'),
  'broadnet_sid?': type('string').describe('when `sms_provider`==`broadnet`'),
  'broadnet_user_id?': type('string').describe('when `sms_provider`==`broadnet`'),
  'bypass_when_cloud_down?': type('boolean').describe(
    'whether to bypass the guest portal when cloud not reachable (and apply the default policies)',
  ),
  'clickatell_api_key?': type('string').describe('when `sms_provider`==`clickatell`'),
  'cross_site?': type('boolean').describe(
    'whether to allow guest to roam between sites of same org without reauthentication',
  ),
  'email_enabled?': type('boolean').describe(
    'whether email (access code verification) is enabled as a login method',
  ),
  'enabled?': type('boolean').describe('whether guest portal is enabled'),
  'expire?': type('number').describe('how long to remain authorized, in minutes'),
  'external_portal_url?': type('string').describe(
    'external portal URL (e.g. https://host/url) where we can append our query parameters to',
  ),
  'facebook_client_id?': type('string | null').describe(
    'facebook OAuth2 app id. This is optional. If not provided, it will use a default one.',
  ),
  'facebook_client_secret?': type('string | null').describe(
    'facebook OAuth2 app secret. If facebook_client_id was provided, provide a correspoinding value. Else leave blank.',
  ),
  'facebook_email_domains?': type('string[]').describe(
    'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
  ),
  'facebook_enabled?': type('boolean').describe('whether facebook is enabled as a login method'),
  'forward?': type('boolean').describe(
    'whether to forward the user to another URL after authorized',
  ),
  'forward_url?': type('string | null').describe('the URL to forward the user to'),
  'google_client_id?': type('string | null').describe(
    'Google OAuth2 app id. This is optional. If not provided, it will use a default one.',
  ),
  'google_client_secret?': type('string | null').describe(
    'Google OAuth2 app secret. If google_client_id was provided, provide a correspoinding value. Else leave blank.',
  ),
  'google_email_domains?': type('string[]').describe(
    'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
  ),
  'google_enabled?': type('boolean').describe('whether google is enabled as login method'),
  'gupshup_password?': type('string').describe('when `sms_provider`==`gupshup`'),
  'gupshup_userid?': type('string').describe('when `sms_provider`==`gupshup`'),
  'microsoft_client_id?': type('string | null').describe(
    'microsoft 365 OAuth2 client id. This is optional. If not provided, it will use a default one.',
  ),
  'microsoft_client_secret?': type('string | null').describe(
    'microsoft 365 OAuth2 client secret. If microsoft_client_id was provided, provide a correspoinding value. Else leave blank.',
  ),
  'microsoft_email_domains?': type('string[]').describe(
    'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
  ),
  'microsoft_enabled?': type('boolean').describe(
    'whether microsoft 365 is enabled as a login method',
  ),
  'passphrase_enabled?': type('boolean').describe('whether password is enabled'),
  'password?': type('string | null').describe('passphrase'),
  'portal_allowed_hostnames?': type('string').describe(
    'list of hostnames without http(s):// (matched by substring)',
  ),
  'portal_allowed_subnets?': type('string').describe('list of CIDRs'),
  'portal_api_secret?': type('string').describe(
    'api secret (auto-generated) that can be used to sign guest authorization requests',
  ),
  'portal_denied_hostnames?': type('string').describe(
    'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
  ),
  'portal_image?': type('string').describe('Url of portal background image'),
  'portal_sso_url?': type('string').describe('for SAML, this is used as the ACS URL'),
  'predefined_sponsors_enabled?': type('boolean').describe(
    'whether to show list of sponsor emails mentioned in `sponsors` object as a dropdown. If both `sponsor_notify_all` and `predefined_sponsors_enabled` are false, behaviour is acc to `sponsor_email_domains\\',
  ),
  'privacy?': 'boolean',
  'puzzel_password?': type('string').describe('when `sms_provider`==`puzzel`'),
  'puzzel_service_id?': type('string').describe('when `sms_provider`==`puzzel`'),
  'puzzel_username?': type('string').describe('when `sms_provider`==`puzzel`'),
  'smsMessageFormat?': 'string',
  'sms_enabled?': type('boolean').describe('whether sms is enabled as a login method'),
  'sms_provider?':
    "'manual' | 'twilio' | 'broadnet' | 'clickatell' | 'puzzel' | 'gupshup' | 'telstra'",
  'sponsor_auto_approve?': type('boolean').describe('if `sponsor_auto_approve`==`false'),
  'sponsor_email_domains?': type('string[]').describe(
    'list of domain allowed for sponsor email. Required if `sponsor_enabled` is `true` and `sponsors` is empty.',
  ),
  'sponsor_enabled?': type('boolean').describe('whether sponsor is enabled'),
  'sponsor_link_validity_duration?': type('string').describe(
    'how long to remain valid sponsored guest request approve/deny link received in email, in minutes.',
  ),
  'sponsor_notify_all?': type('boolean').describe(
    'whether to notify all sponsors that are mentioned in `sponsors` object. Both `sponsor_notify_all` and `predefined_sponsors_enabled` should be true in order to notify sponsors. If true, email sent to 10 sponsors in no particular order.',
  ),
  'sponsors?': type({ '[string]': 'string' }).describe(
    'object of allowed sponsors email with name. Required if `sponsor_enabled` is `true` and `sponsor_email_domains` is empty.',
  ),
  'sso_default_role?': type('string').describe(
    'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
  ),
  'sso_forced_role?': 'string',
  'sso_idp_cert?': type('string').describe('IDP Cert (used to verify the signed response)'),
  'sso_idp_sign_algo?': type('string').describe('signing algorithm for SAML Assertion'),
  'sso_idp_sso_url?': type('string').describe('IDP Single-Sign-On URL'),
  'sso_issuer?': type('string').describe('IDP issuer URL'),
  'sso_nameid_format?': "'email' | 'unspecified'",
  'telstra_client_id?': type('string').describe(
    'when `sms_provider`==`telstra`, Client ID provided by Telstra',
  ),
  'telstra_client_secret?': type('string').describe(
    'when `sms_provider`==`telstra`, Client secret provided by Telstra',
  ),
  'thumbnail?': type('string').describe('Url of portal background image thumbnail'),
  'twilio_auth_token?': type('string | null').describe(
    'when `sms_provider`==`twilio`, Auth token account with twilio account',
  ),
  'twilio_phone_number?': type('string | null').describe(
    'when `sms_provider`==`twilio`, Twilio phone number associated with the account. See example for accepted format.',
  ),
  'twilio_sid?': type('string | null').describe(
    'when `sms_provider`==`twilio`, Account SID provided by Twilio',
  ),
}).describe('portal wlan settings')

export type WlanPortalSchema = typeof WlanPortalSchema.infer

export const WlanDataratesSchema = type({
  'ht?': type('string | null').describe(
    'MCS bitmasks for 4 streams (16-bit for each stream, MCS0 is least significant bit), e.g. 00ff 00f0 001f limits HT rates to MCS 0-7 for 1 stream, MCS 4-7 for 2 stream (i.e. MCS 12-15), MCS 1-5 for 3 stream (i.e. MCS 16-20)',
  ),
  'legacy?': type('string[]').describe(
    'list of supported rates (IE=1) and extended supported rates (IE=50) for custom template, append ‘b’ at the end to indicate a rate being basic/mandatory. If `template`==`custom` is configured and legacy does not define at least one basic rate, it will use `no-legacy` default values',
  ),
  'min_rssi?': type('number.integer').describe(
    'Minimum RSSI for client to connect, 0 means not enforcing',
  ),
  'template?': type('string | null').describe(
    '* `no-legacy`: no 11b\n* `compatible`: all, like before, default setting that Broadcom/Atheros used\n* `legacy-only`: disable 802.11n and 802.11ac \n* `high-density`: no 11b, no low rates\n* `custom`: user defined',
  ),
  'vht?': type('string').describe(
    'MCS bitmasks for 4 streams (16-bit for each stream, MCS0 is least significant bit), e.g. 03ff 01ff 00ff limits VHT rates to MCS 0-9 for 1 stream, MCS 0-8 for 2 streams, and MCS 0-7 for 3 streams.',
  ),
}).describe('data rates wlan settings')

export type WlanDataratesSchema = typeof WlanDataratesSchema.infer

export const WlanSchema = type({
  'acct_interim_interval?': type('number.integer >= 0 & number.integer <= 65535').describe(
    'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
  ),
  'acct_servers?': type(AcctServerSchema)
    .array()
    .describe(
      'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
    ),
  'airwatch?': WlanAirwatchSchema,
  'allow_ipv6_ndp?': type('boolean').describe(
    'only applicable when limit_bcast==true, which allows or disallows ipv6 Neighbor Discovery packets to go through',
  ),
  'allow_mdns?': type('boolean').describe(
    'only applicable when limit_bcast==true, which allows mDNS / Bonjour packets to go through',
  ),
  'allow_ssdp?': type('boolean').describe(
    'only applicable when `limit_bcast`==`tru`e, which allows SSDP',
  ),
  'ap_ids?': type('string.uuid[] | null').describe('list of device ids'),
  'app_limit?': type({
    'apps?': type({}).describe(
      'map from app key to bandwidth in kbps. app key defined in Get Application List',
    ),
    'enabled?': 'boolean',
    'wxtag_ids?': type({}).describe(
      'map from wxtag_id of Hostname Wxlan Tags to bandwidth in kbps',
    ),
  }).describe('bandwidth limiting for apps (applies to up/down)'),
  'app_qos?': WlanAppQosSchema,
  'apply_to?': "'site' | 'wxtags' | 'aps' | null",
  'arp_filter?': type('boolean').describe('whether to enable smart arp filter'),
  'auth?': WlanAuthSchema,
  'auth_server_selection?': type("'ordered' | 'unordered' | null").describe(
    'When ordered, AP will prefer and go back to the first server if possible',
  ),
  'auth_servers?': type(AuthServerSchema)
    .array()
    .describe(
      'list of RADIUS authentication servers, at least one is needed if `auth type`==`eap`, order matters where the first one is treated as primary',
    ),
  'auth_servers_nas_id?': type('string | null').describe(
    'optional, up to 48 bytes, will be dynamically generated if not provided. used only for authentication servers',
  ),
  'auth_servers_nas_ip?': type('string | null').describe('optional, NAS-IP-ADDRESS to use'),
  'auth_servers_retries?': type('number.integer').describe('radius auth session retries'),
  'auth_servers_timeout?': type('number.integer').describe('radius auth session timeout'),
  'band?': type('string').describe(
    '`band` is deprecated and kept for backward compability. Use bands instead',
  ),
  'band_steer?': type('boolean').describe(
    'whether to enable band_steering, this works only when band==both',
  ),
  'band_steer_force_band5?': type('boolean').describe(
    'force dual-band capable client to connect to 5G',
  ),
  'bands?': type("'24' | '5' | '6'")
    .array()
    .describe('list of radios that the wlan should apply to'),
  'block_blacklist_clients?': type('boolean').describe(
    'whether to block the clients in the blacklist (up to first 256 macs)',
  ),
  'bonjour?': WlanBonjourSchema,
  'cisco_cwa?': WlanCiscoCwaSchema,
  'client_limit_down?': type('number.integer').describe('kbps'),
  'client_limit_down_enabled?': type('boolean').describe(
    'if downlink limiting per-client is enabled',
  ),
  'client_limit_up?': type('number.integer').describe('kbps'),
  'client_limit_up_enabled?': type('boolean').describe('if uplink limiting per-client is enabled'),
  'coa_servers?': type(type(CoaServerSchema).array())
    .or('null')
    .describe('list of COA (change of authorization) servers, optional'),
  'created_time?': 'number',
  'disable_11ax?': type('boolean').describe('some old WLAN drivers may not be compatible'),
  'disable_ht_vht_rates?': type('boolean').describe('to disable ht or vht rates'),
  'disable_uapsd?': type('boolean').describe('whether to disable U-APSD'),
  'disable_v1_roam_notify?': type('boolean').describe(
    'disable sending v2 roam notification messages',
  ),
  'disable_v2_roam_notify?': type('boolean').describe(
    'disable sending v2 roam notification messages',
  ),
  'disable_wmm?': type('boolean').describe('whether to disable WMM'),
  'dns_server_rewrite?': type(
    type({
      'enabled?': 'boolean',
      'radius_groups?': type({}).describe(
        'map between radius_group and the desired DNS server (IPv4 only)',
      ),
    }),
  )
    .or('null')
    .describe(
      'for radius_group-based DNS server (rewrite DNS request depending on the Group RADIUS server returns)',
    ),
  'dtim?': 'number.integer',
  'dynamic_psk?': type(
    type({
      'default_psk?': type('string')
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('default PSK to use if cloud WLC is not available, 8-63 characters'),
      'default_vlan_id?': 'number.integer | null',
      'enabled?': 'boolean',
      'source?': "'radius' | 'cloud_psks'",
      'vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null').array(),
    }),
  )
    .or('null')
    .describe(
      'for dynamic PSK where we get per-user PSK from Radius\ndynamic_psk allows PSK to be selected at runtime depending on context (wlan/site/user/...) thus following configurations are assumed (currently)\n- PSK will come from RADIUS server\n- AP sends client MAC as username ans password (i.e. `enable_mac_auth` is assumed)\n- AP sends BSSID:SSID as Caller-Station-ID\n- `auth_servers` is required\n- PSK will come from cloud WLC if source is cloud_psks\n- default_psk will be used if cloud WLC is not available\n- `multi_psk_only` and `psk` is ignored\n- `pairwise` can only be wpa2-ccmp (for now, wpa3 support on the roadmap)',
    ),
  'dynamic_vlan?': type(
    type({
      'default_vlan_id?': type('number.integer >= 1 & number.integer <= 4094 | null').describe(
        'vlan_id to use when there’s no match from RADIUS',
      ),
      'enabled?': type('boolean').describe('whether to enable dynamic vlan'),
      'local_vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null')
        .array()
        .describe('vlan_ids to be locally bridged'),
      'type?': type("'standard' | 'airespace-interface-name' | null").describe(
        'standard (using Tunnel-Private-Group-ID, widely supported), airespace-interface-name (Airespace/Cisco)',
      ),
      'vlans?': type({ '[string]': 'string' }).describe(
        'map between vlan_id (as string) to airespace interface names (comma-separated) or null for stndard mapping',
      ),
    }),
  )
    .or('null')
    .describe('for 802.1x'),
  'enable_local_keycaching?': type('boolean').describe('enable AP-AP keycaching via multicast'),
  'enable_wireless_bridging?': type('boolean').describe(
    'whether to enable wireless bridging, which allows more broadcast packets to go through\n(allows forwarding of DHCP response to client not associated with the AP)',
  ),
  'enabled?': type('boolean').describe('if this wlan is enabled'),
  'for_site?': 'boolean',
  'hide_ssid?': type('boolean').describe('whether to hide SSID in beacon'),
  'hostname_ie?': type('boolean').describe(
    'include hostname inside IE in AP beacons / probe responses',
  ),
  'hotspot20?': WlanHotspot20Schema,
  'id?': 'string.uuid',
  'interface?': type(
    "'all' | 'eth0' | 'eth1' | 'eth2' | 'eth3' | 'wxtunnel' | 'mxtunnel' | 'site_mxedge'",
  ).describe('where this WLAN will be connected to'),
  'isolation?': type('boolean').describe('whether to allow clients to talk to each other'),
  'l2_isolation?': type('boolean').describe(
    'if isolation is enabled, whether to deny clients to talk to L2 on the LAN',
  ),
  'legacy_overds?': type('boolean').describe(
    'legacy devices requires the Over-DS (for Fast BSS Transition) bit set (while our chip doesn’t support it). Warning! Enabling this will cause problem for iOS devices.',
  ),
  'limit_bcast?': type('boolean').describe(
    'whether to limit broadcast packets going to wireless (i.e. only allow certain bcast packets to go through)',
  ),
  'limit_probe_response?': type('boolean').describe(
    'limit probe response base on some heuristic rules',
  ),
  'max_idletime?': type('number.integer >= 60 & number.integer <= 86400').describe(
    'max idle time in seconds',
  ),
  'mist_nac?': type({
    'enabled?': type('boolean').describe(
      'when enabled:\n* `auth_servers` is ignored\n* `acct_servers` is ignored\n* `auth_servers_*` are ignored\n* `coa_servers` is ignored\n* `radsec` is ignored',
    ),
  }),
  'modified_time?': 'number',
  'msp_id?': 'string.uuid',
  'mxtunnel?': type({}).describe(
    'when `interface`=`site_medge`, the definition of the Mist Tunnels (key is the name)',
  ),
  'mxtunnel_id?': type('string.uuid | null').describe(
    'when `interface`=`mxtunnel`, id of the Mist Tunnel',
  ),
  'mxtunnel_name?': type('string | null').describe(
    'when `interface`=`site_medge`, name of the mxtunnel that in mxtunnels under Site Setting',
  ),
  'no_static_dns?': type('boolean').describe(
    'whether to only allow client to use DNS that we’ve learned from DHCP response',
  ),
  'no_static_ip?': type('boolean').describe(
    'whether to only allow client that we’ve learned from DHCP exchange to talk',
  ),
  'org_id?': 'string.uuid',
  'portal?': WlanPortalSchema,
  'portal_allowed_hostnames?': type('string[]').describe(
    'list of hostnames without http(s):// (matched by substring)',
  ),
  'portal_allowed_subnets?': type('string[]').describe('list of CIDRs'),
  'portal_api_secret?': type('string | null').describe(
    'api secret (auto-generated) that can be used to sign guest authorization requests',
  ),
  'portal_denied_hostnames?': type('string[]').describe(
    'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
  ),
  'portal_image?': type('string.url | null').describe('Url of portal background image'),
  'portal_sso_url?': 'string | null',
  'portal_template_url?': type('string | null').describe(
    'N.B portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
  ),
  'qos?': type({
    'class?': "'background' | 'best_effort' | 'video' | 'voice'",
    'overwrite?': type('boolean').describe('whether to overwrite QoS'),
  }),
  'radsec?': RadsecSchema,
  'rateset?': type({ '5?': WlanDataratesSchema, '24?': WlanDataratesSchema }),
  'roam_mode?': "'none' | 'NONE' | 'OKC' | '11r' | null",
  'schedule?': type({
    'enabled?': 'boolean',
    'hours?': type({}).describe(
      'time ranges, the key is mon / tue / wed / thu / fri / sat / sun, the value is time range in “HH:MM-HH:MM” (24-hour format), the minimum resolution is 30 minute',
    ),
  }).describe('WLAN operating schedule, default is disabled'),
  'site_id?': 'string.uuid',
  'sle_excluded?': type('boolean').describe('whether to exclude this WLAN from SLE metrics'),
  ssid: type('string').describe('the name of the SSID'),
  'template_id?': 'string.uuid | null',
  'thumbnail?': type('string.url | null').describe('Url of portal background image thumbnail'),
  'use_eapol_v1?': type('boolean').describe(
    'if `auth.type`==’eap’ or ‘psk’, should only be set for legacy client, such as pre-2004, 802.11b devices',
  ),
  'vlan_enabled?': type('boolean').describe('if vlan tagging is enabled'),
  'vlan_id?': 'number.integer >= 1 & number.integer <= 4094 | null',
  'vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null')
    .array()
    .describe('list of VLAN ids'),
  'vlan_pooling?': type('boolean').describe(
    'vlan pooling allows AP to place client on different VLAN using a deterministic algorithm',
  ),
  'wlan_limit_down?': type('number.integer').describe('kbps'),
  'wlan_limit_down_enabled?': type('boolean').describe(
    'if downlink limiting for whole wlan is enabled',
  ),
  'wlan_limit_up?': type('number.integer').describe('kbps'),
  'wlan_limit_up_enabled?': type('boolean').describe(
    'if uplink limiting for whole wlan is enabled',
  ),
  'wxtag_ids?': type('string.uuid[] | null').describe('list of wxtag_ids'),
  'wxtunnel_id?': type('string | null').describe(
    'when `interface`=`wxtunnel`, id of the WXLAN Tunnel',
  ),
  'wxtunnel_remote_id?': type('string | null').describe(
    'when `interface`=`wxtunnel`, remote tunnel identifier',
  ),
}).describe(
  'WLAN\n\n**Note**: portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
)

export type WlanSchema = typeof WlanSchema.infer

export const SecpolicySchema = type({
  'created_time?': 'number',
  'id?': 'string.uuid',
  'modified_time?': 'number',
  'name?': 'string',
  'org_id?': 'string.uuid',
  'site_id?': 'string.uuid',
  'wlans?': type(type(WlanSchema).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).describe(
  'Security Policy is designed to audit / catch discripancies between “what’s intended to be running” versus “what’s actually running” in a network. Many big organizations have separated Security and IT team (for good reasons). Each site can be assigned a security policy. Whenever an AP is provisioned, the configuration will be checked against the security policy. Any violations will be flagged in Device Config History where you can search for the when and where the violation occurs.',
)

export type SecpolicySchema = typeof SecpolicySchema.infer

export const ServiceSchema = type({
  'addresses?': type('string[]').describe(
    'if `type`==`custom`, the subnets where the service resides (if more specific is required)',
  ),
  'app_caetgories?': type('string[]').describe(
    'list of application categories are available through /api/v1/const/app_categories',
  ),
  'apps?': type('string[]').describe(
    'when `type`==`app`, comes from `/api/v1/const/apps`\nwhen `type`==`app_categories`, comes from `/api/v1/const/app_categories`',
  ),
  'created_time?': 'number.integer',
  'description?': 'string',
  'dscp?': type('number.integer').describe('when `traffic_type`==`custom`'),
  'failover_policy?': "'revertable' | 'non-revertable'",
  'hostnames?': type('string[]').describe('if `type`==`custom`'),
  'id?': 'string.uuid',
  'max_jitter?': type('number.integer').describe(
    'when `traffic_type`==`custom`, for uplink selection',
  ),
  'max_latency?': type('string').describe('when `traffic_type`==`custom`, for uplink selection'),
  'max_loss?': type('number.integer').describe(
    'when `traffic_type`==`custom`, for uplink selection',
  ),
  'modified_time?': 'number.integer',
  'name?': 'string',
  'org_id?': 'string.uuid',
  'sle_enabled?': type('boolean').describe('whether to enable measure SLE'),
  'specs?': type(
    type({
      'port_range?': 'number.integer',
      'protocol?': type('string').describe(
        '`https`/ `tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`.\n`protocol_number` is between 1-254',
      ),
    }),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('when `type`==`addresses` or `type`==`hostnames`'),
  'traffic_class?': type("'best_effort' | 'high' | 'medium' | 'low'").describe(
    'when `traffic_type`==`custom`',
  ),
  'traffic_type?': type('string').describe(
    "values from `/api/v1/consts/traffic_types`\n* when `type`==`apps`, we'll choose traffic_type automatically\n* when `type`==`addresses` or `type`==`hostnames`, you can provide your own settings (optional)",
  ),
  'type?': "'app' | 'app_categories' | 'custom'",
  'vpn_name?': "'addresses' | 'apps' | 'local' | 'hostname'",
}).describe('WIP')

export type ServiceSchema = typeof ServiceSchema.infer

export const ServicePolicySchema = type({
  action: "'allow' | 'deny'",
  'created_time?': 'number',
  'id?': 'string',
  'modified_time?': 'number',
  name: 'string',
  'org_id?': 'string',
  services: 'string[]',
  tenants: 'string[]',
}).describe('')

export type ServicePolicySchema = typeof ServicePolicySchema.infer

export const SiteSchema = type({
  '?': type('string.uuid').describe('Site Template ID'),
  'address?': type('string').describe('full address of the site'),
  'alarmtemplate_id?': type('string.uuid | null').describe(
    'Alarm Template ID, this takes precedence over the Org-level alarmtemplate_id',
  ),
  'aptemplate_id?': type('string').describe('AP Template ID, used by APs'),
  'country_code?': type('string').describe(
    'country code for the site (for AP config generation), in two-character',
  ),
  'created_time?': 'number',
  'gatewaytemplate_id?': type('string.uuid | null').describe(
    'Gateway Template ID, used by gateways',
  ),
  'id?': 'string.uuid',
  'latlng?': type({
    'lat?': type('number').describe('latitude'),
    'lng?': type('number').describe('longitude'),
  }).describe('site location'),
  'modified_time?': 'number',
  name: 'string',
  'networktemplate_id?': type('string.uuid | null').describe(
    'Network Template ID, this takes precedence over Site Settings',
  ),
  'notes?': type('string').describe('optional, any notes about the site'),
  'org_id?': 'string.uuid',
  'rftemplate_id?': type('string.uuid | null').describe(
    'RF Template ID, this takes precedence over Site Settings',
  ),
  'secpolicy_id?': type('string.uuid | null').describe('SecPolicy ID'),
  'sitegroup_ids?': type('string.uuid[]').describe('sitegroups this site belongs to'),
  'timezone?': type('string').describe('Timezone the site is at'),
}).describe('Site')

export type SiteSchema = typeof SiteSchema.infer

export const SiteAutoUpgradeSchema = type({
  'custom_versions?': type({ '[string]': 'string' }).describe(
    'custom versions for different models. The property key is the model name (e.g. "AP41")',
  ),
  'day_of_week?': "'any' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun' | '' | null",
  'enabled?': type('boolean').describe(
    'whether auto upgrade should happen (Note that Mist may auto-upgrade if the version is not supported)',
  ),
  'time_of_day?': type('string').describe(
    'any / HH:MM (24-hour format), upgrade will happen within up to 1-hour from this time',
  ),
  'version?': type("'beta' | 'stable' | 'custom'").describe('desired version'),
}).describe('Auto Upgrade Settings')

export type SiteAutoUpgradeSchema = typeof SiteAutoUpgradeSchema.infer

export const SiteEngagementSchema = type({
  dwell_tag_names: type({
    bounce: 'string',
    engaged: 'string',
    passerby: 'string',
    stationed: 'string',
  }),
  'dwell_tags?': type({
    'bounce?': 'string | null',
    'engaged?': 'string | null',
    'passerby?': 'string | null',
    'stationed?': 'string | null',
  }).describe(
    'add tags to visits within the duration (in seconds), available tags (passerby, bounce, engaged, stationed)',
  ),
  'hours?': type({
    'fri?': 'string',
    'mon?': 'string',
    'sta?': 'string',
    'sun?': 'string',
    'thu?': 'string',
    'tue?': 'string',
    'wed?': 'string',
  }).describe(
    'hours of operation filter, the available days (mon, tue, wed, thu, fri, sat, sun). \n\n**Note**: If the dow is not defined then it’s treated as 00:00-23:59.',
  ),
  'max_dwell?': type('number.integer <= 68400').describe(
    'max time, default is 43200(12h), max is 68400 (18h)',
  ),
  'min_dwell?': type('number.integer >= 0').describe('min time'),
}).describe(
  '**Note**: if hours does not exist, it’s treated as everyday of the week, 00:00-23:59. Currently we don’t allow multiple ranges for the same day\n\n**Note**: default values for `dwell_tags`: passerby (1,300) bounce (301, 14400) engaged (14401, 28800) stationed (28801, 42000)\n\n**Note**: default values for `dwell_tag_names`: passerby = “Passerby”, bounce = “Visitor”, engaged = “Associates”, stationed = “Assets”',
)

export type SiteEngagementSchema = typeof SiteEngagementSchema.infer

export const SiteGatewaySchema = type({
  'admin_sshkeys?': type('string[]').describe('for SSR only, as direct root access is not allowed'),
  'app_probing?': type({
    'apps?': 'string[]',
    'custom_apps?': type(
      type({
        'app_type?': 'string',
        'hostname?': 'string[]',
        'name?': 'string',
        'protocol?': "'http' | 'tcp' | 'udp'",
      }),
    ).array(),
    'enabled?': 'boolean',
  }),
  'app_usage?': type('boolean').describe('consumes uplink bandwidth, requires WA license'),
  'config_revert_timer?': type('number >= 1 & number <= 30').describe(
    'he rollback timer for commit confirmed',
  ),
  'probe_hosts?': 'string[]',
  'root_password?': type('string').describe('for SRX only'),
  'security_log_source_address?': 'string',
  'security_log_source_interface?': 'string',
}).describe('Gateway Site settings')

export type SiteGatewaySchema = typeof SiteGatewaySchema.infer

export const SiteMxtunnelSchema = type({
  'ap_subnets?': type('string[]').describe(
    'list of subnets where we allow AP to establish Mist Tunnels from',
  ),
  'clusters?': type(type({ 'name?': 'string', 'tunterm_hosts?': 'string[]' }))
    .array()
    .describe('for AP, how to connect to tunterm or radsecproxy'),
  'created_time?': 'number',
  'for_site?': 'boolean',
  'hello_interval?': type('number.integer >= 1 & number.integer <= 300').describe(
    'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries',
  ),
  'hello_retries?': 'number.integer >= 2 & number.integer <= 30',
  'hosts?': type('string[]').describe(
    'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
  ),
  'id?': 'string.uuid',
  'modified_time?': 'number',
  'mtu?': type('number.integer >= 0 & number.integer <= 1500').describe(
    '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
  ),
  'org_id?': 'string.uuid',
  'protocol?': "'udp' | 'ip'",
  'radsec?': type({
    'acct_servers?': type(AcctServerSchema).array(),
    'auth_servers?': type(AuthServerSchema).array(),
    'enabled?': 'boolean',
    'use_mxedge?': 'boolean',
  }),
  'site_id?': 'string.uuid',
  'vlan_ids?': type('number.integer | string')
    .array()
    .describe('list of vlan_ids that will be use'),
}).describe('Site MxTunnel')

export type SiteMxtunnelSchema = typeof SiteMxtunnelSchema.infer

export const SiteOccupancyAnalyticsSchema = type({
  'assets_enabled?': type('boolean').describe(
    'indicate whether named BLE assets should be included in the zone occupancy calculation',
  ),
  'clients_enabled?': type('boolean').describe(
    'indicate whether connected WiFi clients should be included in the zone occupancy calculation',
  ),
  'min_duration?': type('number.integer').describe('minimum duration'),
  'sdkclients_enabled?': type('boolean').describe(
    'indicate whether SDK clients should be included in the zone occupancy calculation',
  ),
  'unconnected_clients_enabled?': type('boolean').describe(
    'indicate whether unconnected WiFi clients should be included in the zone occupancy calculation',
  ),
}).describe('Occupancy Analytics settings')

export type SiteOccupancyAnalyticsSchema = typeof SiteOccupancyAnalyticsSchema.infer

export const SiteRogueSchema = type({
  'enabled?': type('boolean').describe('whether or not rogue detection is enabled'),
  'honeypot_enabled?': type('boolean').describe('whether or not honeypot detection is enabled'),
  'min_duration?': type('number.integer <= 59').describe(
    'minimum duration for a bssid to be considered rogue',
  ),
  'min_rssi?': type('number.integer >= -85').describe(
    'minimum RSSI for an AP to be considered rogue (ignoring APs that’s far away)',
  ),
  'whitelisted_bssids?': type('string[]').describe(
    'list of BSSIDs to whitelist. Ex: "cc-:8e-:6f-:d4-:bf-:16", "cc-8e-6f-d4-bf-16", "cc-73-*", "cc:82:*"',
  ),
  'whitelisted_ssids?': type('string[]').describe('list of SSIDs to whitelist'),
}).describe('Rogue site settings')

export type SiteRogueSchema = typeof SiteRogueSchema.infer

export const SiteSsrSchema = type({
  'conductor_hosts?': 'string[]',
  'disable_stats?': 'boolean',
}).describe('')

export type SiteSsrSchema = typeof SiteSsrSchema.infer

export const SiteSwitchSchema = type({
  'ap_affinity_threshold?': type('number.integer').describe(
    'ap_affinity_threshold ap_affinity_threshold can be added as a field under site/setting. By default this value is set to 12. If the field is set in both site/setting and org/setting, the value from site/setting will be used.',
  ),
  'config_revert_timer?': type('number >= 1 & number <= 30').describe(
    'the rollback timer for commit confirmed',
  ),
  'dhcp_option_fqdn?': type('boolean').describe('Enable to provide the FQDN with DHCP option 81'),
  'mxedge_proxy_host?': 'string',
  'mxedge_proxy_port?': 'number.integer',
  'protect_re?': type({
    'allowed_services?': type('string[]').describe("optionally, services we'll allow"),
    'custom?': type(
      type({
        'port_range?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 6553 || ctx.mustBe('at most 6553 characters'))
          .describe('matched dst port, `0` means any'),
        'protocol?': "'tcp' | 'udp' | 'icmp' | 'any'",
        'subnets?': 'string[]',
      }),
    ).array(),
    'enabled?': type('boolean').describe(
      'when enabled, all traffic that is not essential to our operation will be dropped\ne.g. ntp / dns / traffic to mist will be allowed by default',
    ),
    'trusted_hosts?': type('string[]').describe(
      "when `enabled`==`true`, all traffic that is not essential to our operation will be dropped (e.g. if dhcpd is enabled, we'll make sure it works)",
    ),
  }).describe('restrict inbound-traffic to host  (draft)'),
  'root_password?': 'string',
  'use_mxedge_proxy?': type('boolean').describe('to use mxedge as proxy'),
}).describe('Switch site settings')

export type SiteSwitchSchema = typeof SiteSwitchSchema.infer

export const SiteWidsSchema = type({
  'repeated_auth_failures?': type({
    'duration?': type('number').describe(
      'window where a trigger will be detected and action to be taken (in seconds)',
    ),
    'threshold?': type('number.integer').describe('count of events to trigger'),
  }),
}).describe('WIDS site settings')

export type SiteWidsSchema = typeof SiteWidsSchema.infer

export const SiteWifiSchema = type({
  'cisco_enabled?': 'boolean',
  'disable_11k?': type('boolean').describe('whether to disable 11k'),
  'disable_radios_when_power_constrained?': 'boolean',
  'enable_arp_spoof_check?': type('boolean').describe(
    'when proxy_arp is enabled, check for arp spoofing.',
  ),
  'enable_channel_144?': type('boolean').describe(
    'whether to enable channel 144 (some older clients may not support it)',
  ),
  'enable_shared_radio_scanning?': 'boolean',
  'enable_vna?': type('boolean').describe(
    'enable Virtual Network Assistant (using SUB-VNA license)',
  ),
  'enabled?': type('boolean').describe('enable WIFI feature (using SUB-MAN license)'),
  'locate_connected?': type('boolean').describe('whether to locate connected clients'),
  'locate_unconnected?': type('boolean').describe('whether to locate unconnected clients'),
  'mesh_allow_dfs?': type('boolean').describe(
    'whether to allow Mesh to use DFS channels. For DFS channels, Remote Mesh AP would have to do CAC when scanning for new Base AP, which is slow and will distrupt the connection. If roaming is desired, keep it disabled.',
  ),
  'mesh_enable_crm?': type('boolean').describe('used to enable/disable CRM'),
  'mesh_enabled?': type('boolean').describe('whether to enable Mesh feature for the site'),
  'mesh_psk?': type('string').describe(
    'optional passphrase of mesh networking, default is generated randomly',
  ),
  'mesh_ssid?': type('string').describe(
    'optional ssid of mesh networking, default is based on site_id',
  ),
  'proxy_arp?': type("'default' | 'enabled' | 'disabled'").describe('default / enabled / disabled'),
}).describe('Wi-Fi site settings')

export type SiteWifiSchema = typeof SiteWifiSchema.infer

export const SiteZoneOccupancyAlertSchema = type({
  'email_notifiers?': type('string[]').describe(
    'list of email addresses to send email notifications when the alert threshold is reached',
  ),
  'enabled?': type('boolean').describe(
    'indicate whether zone occupancy alert is enabled for the site',
  ),
  'threshold?': type('number.integer >= 0 & number.integer <= 30').describe(
    'sending zone-occupancy-alert webhook message only if a zone stays non-compliant (i.e. actual occupancy > occupancy_limit) for a minimum duration specified in the threshold, in minutes',
  ),
}).describe('Zone Occupancy alert site settings')

export type SiteZoneOccupancyAlertSchema = typeof SiteZoneOccupancyAlertSchema.infer

export const SiteSettingSchema = type({
  'additional_config_cmds?': type('string[]').describe(
    'additional CLI commands to append to the generated switches config ',
  ),
  'analytic?': type({
    'enabled?': type('boolean').describe(
      'enable Advanced Analytic feature (using SUB-ANA license)',
    ),
  }),
  'ap_matching?': type({
    'enabled?': 'boolean',
    'rules?': type(
      type({
        'match_model?': 'string',
        'name?': 'string',
        'port_config?': type({ '[string]': ApPortConfigSchema }).describe(
          'The property key is the interface(s) (e.g. "eth1,eth2")',
        ),
      }),
    ).array(),
  }),
  'ap_port_config?': type({
    'model_specific?': type({
      '[string]': type({ '[string]': ApPortConfigSchema }).describe(
        'the property key is the interface(s) (e.g. "eth1,eth2")',
      ),
    }).describe('the property key is the AP model (e.g "AP32")'),
  }),
  'auto_placement?': type({ 'orientation?': 'number', 'x?': 'number', 'y?': 'number' }).describe(
    "if we're able to determine its x/y/orientation, this will be populated",
  ),
  'auto_preemption?': AutoPreemptionSchema,
  'auto_upgrade?': SiteAutoUpgradeSchema,
  'blacklist_url?': 'string',
  'ble_config?': ApBleSchema,
  'config_auto_revert?': type('boolean').describe('whether to enable ap auto config revert'),
  'created_time?': 'number',
  'device_updown_threshold?': type('number.integer >= 0 & number.integer <= 30').describe(
    'sending AP_DISCONNECTED event in device-updowns only if AP_CONNECTED is not seen within the threshold, in minutes',
  ),
  'dns_servers?': type('string[]').describe('list of NTP servers'),
  'dns_suffix?': type('string[]').describe('list of NTP servers'),
  'enable_channel_144?': type('boolean').describe(
    'whether to enable channel 144 (some older clients may not support it)',
  ),
  'engagement?': SiteEngagementSchema,
  'evpn_options?': JunosEvpnOptionsSchema,
  'flags?': type({ '[string]': 'string' }).describe(
    'name/val pair objects for location engine to use',
  ),
  'for_site?': 'boolean',
  'gateway_additional_config_cmds?': type('string[]').describe(
    'additional CLI commands to append to the generated config for gateways\n\n**Note**: no check is done',
  ),
  'gateway_mgmt?': SiteGatewaySchema,
  'id?': 'string.uuid',
  'led?': ApLedSchema,
  'modified_time?': 'number',
  'mxedge?': type({ 'mist_das?': MxedgeDasSchema, 'radsec?': MxclusterRadsecSchema }).describe(
    'site mist edges form a cluster of radsecproxy servers',
  ),
  'mxedge_mgmt?': MxedgeMgmtSchema,
  'mxtunnels?': SiteMxtunnelSchema,
  'networks?': type({ '[string]': JunosNetworksSchema }).describe(
    'the property key is the network name',
  ),
  'ntp_servers?': type('string[]').describe('list of NTP servers'),
  'occupancy?': SiteOccupancyAnalyticsSchema,
  'org_id?': 'string.uuid',
  'ospf_areas?': type({ '[string]': JunosOspfAreasSchema }).describe(
    'the property key is the OSPF area',
  ),
  'persist_config_on_device?': type('boolean').describe('whether to store the config on AP'),
  'port_usages?': type({ 'dynamic?': JunosPortUsagesDynamicSchema })
    .narrow((data) =>
      Object.entries(data).every(
        ([key, value]) => ['dynamic'].includes(key) || JunosPortUsagesSchema.allows(value),
      ),
    )
    .describe('the property key is the port usage name'),
  'proxy?': type({ 'url?': 'string' }).describe(
    'Proxy Configuration for APs and Site Edges to talk to Mist',
  ),
  'radio_config?': ApRadioSchema,
  'radius_config?': JunosRadiusConfigSchema,
  'remote_syslog?': RemoteSyslogSchema,
  'report_gatt?': type('boolean').describe(
    'whether AP should periodically connect to BLE devices and report GATT device info (device name, manufacturer name, serial number, battery %, temperature, humidity)',
  ),
  'rogue?': SiteRogueSchema,
  'rtsa?': type({
    'app_waking?': 'boolean',
    'disable_dead_reckoning?': 'boolean',
    'disable_pressure_sensor?': 'boolean',
    'enabled?': 'boolean',
    'track_asset?': type('boolean').describe('asset tracking related'),
  }).describe('managed mobility'),
  'simple_alert?': SimpleAlertSchema,
  'site_id?': 'string.uuid',
  'skyatp?': type({ 'enabled?': 'boolean', 'send_ip_mac_mapping?': 'boolean' }),
  'srx_app?': type({ 'enabled?': 'boolean' }),
  'ssh_keys?': type('string[]').describe(
    'when limit_ssh_access = true in Org Setting, list of SSH public keys provided by Mist Support to install onto APs (see Org:Setting)',
  ),
  'ssr?': SiteSsrSchema,
  'status_portal?': type({ 'enabled?': 'boolean', 'hostnames?': 'string[]' }),
  'switch_matching?': type({
    'additional_config_cmds?': type('string[]').describe(
      'additional CLI commands to append if this rule matches\nNOTE: no check is done',
    ),
    'enabled?': 'boolean',
    'rules?': type(
      type({
        'additionalProperty?': type('string').describe(
          'Property key is `match_name[x:y]`, where x and y are the first and the last characters of the string to match. Value is the string to match.',
        ),
        'match_model?': 'string',
        'name?': 'string',
        'port_config?': type({ '[string]': type({ 'usage?': 'string' }) }).describe(
          'Object key is a comma separated list of interface names or interface ranges (e.g. ge-0/0/0, ge-0/0/0-5)',
        ),
      }),
    ).array(),
  }),
  'switch_mgmt?': SiteSwitchSchema,
  'track_anonymous_devices?': type('boolean').describe(
    'whether to track anonymous BLE assets (requires ‘track_asset’ enabled)',
  ),
  'tunterm_monitoring?': type(SiteTuntermMonitoringSchema).array(),
  'tunterm_monitoring_disabled?': 'boolean',
  'vars?': type({ '[string]': type('string').describe('the property key is the var name') }),
  'vna?': type({
    'enabled?': type('boolean').describe(
      'enable Virtual Network Assistant (using SUB-VNA license). This applied to AP / Switch / Gateway',
    ),
  }),
  'vrf_instances?': type({ '[string]': JunosVrfInstanceSchema }).describe(
    'the property key is the network name',
  ),
  'vrrp_groups?': type({ '[string]': JunosVrrpGroupSchema }).describe(
    'the property key is the vrrp group',
  ),
  'wan_vna?': type({ 'enabled?': 'boolean' }),
  'watched_station_url?': 'string',
  'whitelist_url?': 'string',
  'wids?': SiteWidsSchema,
  'wifi?': SiteWifiSchema,
  'wired_vna?': type({ 'enabled?': 'boolean' }),
  'zone_occupancy_alert?': SiteZoneOccupancyAlertSchema,
}).describe('Site Settings')

export type SiteSettingSchema = typeof SiteSettingSchema.infer

export const SitegroupSchema = type({
  'created_time?': 'number',
  'id?': 'string.uuid',
  'modified_time?': 'number',
  name: 'string',
  'org_id?': 'string.uuid',
  'site_ids?': 'string.uuid[]',
}).describe('Sites Group')

export type SitegroupSchema = typeof SitegroupSchema.infer

export const SitetemplateSchema = type({
  'auto_upgrade?': type({
    'day_of_week?': 'string',
    'enabled?': 'boolean',
    'time_of_day?': 'string',
    'version?': 'string',
  }),
  'name?': 'string',
  'vars?': type({ 'SSID_STR?': 'string', 'VLAN_ID?': 'string' }),
})

export type SitetemplateSchema = typeof SitetemplateSchema.infer

export const SleClassifierSummarySchema = type({
  classifier: type({
    impact: type({ num_aps: 'number', num_users: 'number' }),
    interval: 'number',
    name: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
    samples: type({ degraded: 'number[]', duration: 'number[]', total: 'number[]' }),
    x_label: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
    y_label: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  }),
  end: 'number',
  failures: type(type({})).array(),
  impact: type({
    num_aps: 'number',
    num_users: 'number',
    total_aps: 'number',
    total_users: 'number',
  }),
  metric: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  start: 'number',
}).describe('')

export type SleClassifierSummarySchema = typeof SleClassifierSummarySchema.infer

export const SleHistogramSchema = type({
  data: type(type(type({ 'range?': type('number | null').array(), value: 'number' })).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  end: 'number',
  metric: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  start: 'number',
  x_label: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  y_label: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('')

export type SleHistogramSchema = typeof SleHistogramSchema.infer

export const SleImpactSummarySchema = type({
  ap: type(
    type(
      type({
        ap_mac: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        degraded: 'number',
        duration: 'number',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        total: 'number',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  band: type(
    type(
      type({
        band: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        degraded: 'number',
        duration: 'number',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        total: 'number',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  classifier: 'string',
  device_os: type(
    type(
      type({
        degraded: 'number',
        device_os: 'string',
        duration: 'number',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        total: 'number',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  device_type: type(
    type(
      type({
        degraded: 'number',
        device_type: 'string',
        duration: 'number',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        total: 'number',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  end: 'number',
  failure: 'string',
  metric: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  start: 'number',
  wlan: type(
    type(
      type({
        degraded: 'number',
        duration: 'number',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        total: 'number',
        wlan_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).describe('')

export type SleImpactSummarySchema = typeof SleImpactSummarySchema.infer

export const SleImpactedApplicationsSchema = type({
  'apps?': type(
    type({
      'app?': 'string',
      'degraded?': 'number.integer',
      'duration?': 'number.integer',
      'name?': 'string',
      'threshold?': 'number.integer',
      'total?': 'number.integer',
    }),
  ).array(),
  'classifier?': 'string',
  'end?': 'number.integer',
  'failure?': 'string',
  'limit?': 'string',
  'metric?': 'string',
  'page?': 'number.integer',
  'start?': 'number.integer',
  'total_count?': 'number.integer',
})

export type SleImpactedApplicationsSchema = typeof SleImpactedApplicationsSchema.infer

export const SleImpactedApsSchema = type({
  aps: type(
    type(
      type({
        ap_mac: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        degraded: 'number',
        duration: 'number',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        total: 'number',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  classifier: 'string',
  end: 'number',
  failure: 'string',
  limit: 'number',
  metric: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  page: 'number',
  start: 'number',
  total_count: 'number',
}).describe('')

export type SleImpactedApsSchema = typeof SleImpactedApsSchema.infer

export const SleImpactedChassisSchema = type({
  'chassis?': type(
    type({
      'chassis?': 'string',
      'degraded?': 'number',
      'duration?': 'number',
      'role?': 'string',
      'switch_mac?': 'string',
      'switch_name?': 'string',
      'total?': 'number',
    }),
  ).array(),
  'classifier?': 'string',
  'end?': 'number.integer',
  'failure?': 'string',
  'limit?': 'number.integer',
  'metric?': 'string',
  'page?': 'number.integer',
  'start?': 'number.integer',
  'total_count?': 'number.integer',
})

export type SleImpactedChassisSchema = typeof SleImpactedChassisSchema.infer

export const SleImpactedClientsSchema = type({
  'classifier?': 'string',
  'clients?': type(
    type({
      'degraded?': 'number.integer',
      'duration?': 'number.integer',
      'mac?': 'string',
      'name?': 'string',
      'switches?': type(
        type({ 'interfaces?': 'string[]', 'switch_mac?': 'string', 'switch_name?': 'string' }),
      ).array(),
      'total?': 'number.integer',
    }),
  ).array(),
  'end?': 'number.integer',
  'failure?': 'string',
  'limit?': 'number.integer',
  'metric?': 'string',
  'page?': 'number.integer',
  'start?': 'number.integer',
  'total_count?': 'number.integer',
})

export type SleImpactedClientsSchema = typeof SleImpactedClientsSchema.infer

export const SleImpactedGatewaysSchema = type({
  'classifier?': 'string',
  'end?': 'number.integer',
  'failure?': 'string',
  'gateways?': type(
    type({
      'degraded?': 'number',
      'duration?': 'number.integer',
      'gateway_mac?': 'string',
      'gateway_model?': 'string',
      'gateway_version?': 'string',
      'name?': 'string',
      'total?': 'number.integer',
    }),
  ).array(),
  'limit?': 'number.integer',
  'metric?': 'string',
  'page?': 'number.integer',
  'start?': 'number.integer',
  'total_count?': 'number.integer',
})

export type SleImpactedGatewaysSchema = typeof SleImpactedGatewaysSchema.infer

export const SleImpactedInterfacesSchema = type({
  'classifier?': 'string',
  'end?': 'number.integer',
  'failure?': 'string',
  'interfaces?': type(
    type({
      'degraded?': 'number',
      'duration?': 'number',
      'interface_name?': 'string',
      'switch_mac?': 'string',
      'switch_name?': 'string',
      'total?': 'number',
    }),
  ).array(),
  'limit?': 'number.integer',
  'metric?': 'string',
  'page?': 'number.integer',
  'start?': 'number.integer',
  'total_count?': 'number.integer',
})

export type SleImpactedInterfacesSchema = typeof SleImpactedInterfacesSchema.infer

export const SleImpactedSwitchesSchema = type({
  'classifier?': 'string',
  'end?': 'number.integer',
  'failure?': 'string',
  'limit?': 'number.integer',
  'metric?': 'string',
  'page?': 'number.integer',
  'start?': 'number.integer',
  'switches?': type(
    type({
      'degraded?': 'number',
      'duration?': 'number',
      'interface?': 'string[]',
      'name?': 'string',
      'switch_mac?': 'string',
      'switch_model?': 'string',
      'switch_version?': 'string',
      'total?': 'number',
    }),
  ).array(),
  'total_count?': 'number.integer',
})

export type SleImpactedSwitchesSchema = typeof SleImpactedSwitchesSchema.infer

export const SleImpactedUsersSchema = type({
  classifier: 'string',
  end: 'number',
  failure: 'string',
  limit: 'number',
  metric: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  page: 'number',
  start: 'number',
  total_count: 'number',
  users: type(
    type(
      type({
        ap_mac: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        ap_name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        degraded: 'number',
        device_os: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        device_type: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        duration: 'number',
        mac: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        ssid: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        total: 'number',
        wlan_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).describe('')

export type SleImpactedUsersSchema = typeof SleImpactedUsersSchema.infer

export const SleSummarySchema = type({
  classifiers: type(
    type(
      type({
        'impact?': type({
          num_aps: 'number',
          num_users: 'number',
          total_aps: 'number',
          total_users: 'number',
        }),
        interval: 'number',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'samples?': type({ degraded: 'number[]', duration: 'number[]', total: 'number[]' }),
        x_label: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        y_label: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  end: 'number',
  events: type(type({})).array(),
  impact: type({
    num_aps: 'number',
    num_users: 'number',
    total_aps: 'number',
    total_users: 'number',
  }),
  sle: type({
    interval: 'number',
    name: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
    samples: type({ degraded: 'number[]', total: 'number[]', value: 'number[]' }),
    x_label: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
    y_label: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  }),
  start: 'number',
}).describe('')

export type SleSummarySchema = typeof SleSummarySchema.infer

export const SleThresholdSchema = type({
  'default?': 'number',
  'direction?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'maximum?': 'number',
  'metric?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'minimum?': 'number',
  'threshold?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'units?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('')

export type SleThresholdSchema = typeof SleThresholdSchema.infer

export const SsoSchema = type({
  'created_time?': 'number',
  'custom_logout_url?': type('string').describe(
    'optional, a URL we will redirect the user after user logout from Mist (for some IdP which supports a custom logout URL that is different from SP-initiated SLO process)',
  ),
  'default_role?': type('string').describe(
    'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
  ),
  'domain?': 'string',
  'id?': 'string.uuid',
  'idp_cert?': type('string').describe(
    'if `idp_type`==`saml`. IDP Cert (used to verify the signed response)',
  ),
  'idp_sign_algo?': type('string').describe(
    'if `idp_type`==`saml`. Signing algorithm for SAML Assertion',
  ),
  'idp_sso_url?': type('string').describe('IDP Single-Sign-On URL'),
  'idp_type?': "'saml' | 'ldap' | 'oauth'",
  'ignore_unmatched_roles?': type('boolean').describe(
    'ignore any unmatched roles provided in assertion. By default, an assertion is treated as invalid for any unmatched role',
  ),
  'issuer?': type('string').describe('if `idp_type`==`saml`. IDP issuer URL'),
  'ldap_base_dn?': type('string').describe('if `idp_type`==`ldap`'),
  'ldap_bind_dn?': type('string').describe('if `idp_type`==`ldap`'),
  'ldap_bind_password?': type('string').describe('if `idp_type`==`ldap`'),
  'ldap_certs?': type('string[]').describe('if `idp_type`==`ldap`'),
  'ldap_client_cert?': type('string').describe('if `idp_type`==`ldap`'),
  'ldap_client_key?': type('string').describe('if `idp_type`==`ldap`'),
  'ldap_group_attr?': type('string').describe('if `idp_type`==`ldap`'),
  'ldap_group_dn?': type('string').describe('if `ldap_type`==`custom`'),
  'ldap_group_filter?': type('string').describe('if `ldap_type`==`custom`'),
  'ldap_server_hosts?': type('string[]').describe('if `idp_type`==`ldap`'),
  'ldap_type?': type("'ad' | 'okta' | 'custom'").describe('if `idp_type`==`ldap`'),
  'ldap_user_filter?': type('string').describe(
    '* if `ldap_type`==`ad`: "(CN=%s)"\n* if `ldap_type`==`okta`: "(uid=%s)"\n* if `ldap_type`==`custom`',
  ),
  'modified_time?': 'number',
  'msp_id?': 'string.uuid',
  name: type('string').describe('name'),
  'nameid_format?': type("'email' | 'unspecified'").describe('if `idp_type`==`saml`'),
  'oauth_cc_client_id?': type('string').describe('if `oauth_type`==`okta`, Client Credentials'),
  'oauth_cc_client_secret?': type('string').describe(
    'if `oauth_type`==`okta`, oauth_cc_client_secret is RSA private key, of the form "-----BEGIN RSA PRIVATE KEY--...."',
  ),
  'oauth_discovery_url?': type('string').describe('if `idp_type`==`oauth`'),
  'oauth_ropc_client_id?': type('string').describe('ropc = Resource Owner Password Credentials'),
  'oauth_ropc_secret?': type('string').describe(
    'oauth_ropc_client_secret can be empty if oauth_type is azure',
  ),
  'oauth_tenant_id?': type('string').describe('if `oauth_type`==`okta`, oauth_tenant_id'),
  'oauth_type?': "'azure' | 'okta'",
  'org_id?': 'string.uuid',
  'role_attr_extraction?': type('string').describe(
    'optional, custom role attribute parsing scheme\n\nSupported Role Parsing Schemes\n<table><tr><th>Name</th><th>Scheme</th></tr><tr><td>cn</td><td><ul><li>The expected role attribute format in SAML Assertion is “CN=cn,OU=ou1,OU=ou2,…”</li><li>CN (the key) is case insensitive and exactly 1 CN is expected (or the entire entry will be ignored)</li><li>E.g. if role attribute is “CN=cn,OU=ou1,OU=ou2” then parsed role value is “cn”</li></ul></td></tr></table>',
  ),
  'role_attr_from?': type('string').describe(
    ' name of the attribute in SAML Assertion to extract role from',
  ),
  'site_id?': 'string.uuid',
  'type?': 'string',
}).describe('SSO')

export type SsoSchema = typeof SsoSchema.infer

export const SsoroleSchema = type({
  'created_time?': 'number',
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  'modified_time?': 'number',
  'msp_id?': 'string.uuid',
  name: 'string',
  'org_id?': 'string.uuid',
  privileges: type(type(PrivilegesSchema).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'site_id?': 'string.uuid',
}).describe('SSO Role response')

export type SsoroleSchema = typeof SsoroleSchema.infer

export const SsrUpgradeResponseSchema = type({
  channel: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  counts: type({
    failed: 'number.integer',
    queued: 'number.integer',
    success: 'number.integer',
    upgrading: 'number.integer',
  }),
  device_type: 'string',
  id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  status: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  strategy: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  versions: type({}),
}).describe('')

export type SsrUpgradeResponseSchema = typeof SsrUpgradeResponseSchema.infer

export const StatsAssetSchema = type({
  'battery_voltage?': type('number').describe('battery voltage, in mV'),
  'eddystone_uid_instance?': 'string',
  'eddystone_uid_namespace?': 'string',
  'eddystone_url_url?': 'string',
  'ibeacon_major?': 'number.integer',
  'ibeacon_minor?': 'number.integer',
  'ibeacon_uuid?': 'string.uuid',
  'last_seen?': type('number').describe('last seen timestamp'),
  mac: type('string').describe('bluetooth MAC'),
  'map_id?': type('string.uuid').describe('map where the device belongs to'),
  'name?': type('string').describe('name / label of the device'),
  'rssizones?': type(type({ 'id?': 'string.uuid', 'since?': 'number' }))
    .array()
    .describe('only send this for individual asset stat'),
  'x?': type('number').describe('x in pixel'),
  'y?': type('number').describe('y in pixel'),
  'zones?': type(type({ 'id?': 'string.uuid', 'since?': 'number' }))
    .array()
    .describe('only send this for individual asset stat'),
}).describe('Asset statistics')

export type StatsAssetSchema = typeof StatsAssetSchema.infer

export const StatsBeaconSchema = type(
  type(
    type({
      'battery_voltage?': type('number').describe('battery voltage, in mV'),
      'eddystone_instance?': 'string',
      'eddystone_namespace?': 'string',
      last_seen: 'number',
      mac: 'string',
      map_id: 'string.uuid',
      name: 'string',
      power: 'number.integer',
      type: 'string',
      x: 'number',
      y: 'number',
    }),
  ).array(),
)
  .and(type('unknown[] >= 1'))
  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
  .describe('Beacon statistics')

export type StatsBeaconSchema = typeof StatsBeaconSchema.infer

export const StatsBgpSchema = type({
  'for_overlay?': type('boolean').describe('if this is created for overlay'),
  'local_as?': type('number.integer').describe('AS'),
  'mac?': type('string').describe('router mac address'),
  'neighbor?': 'string',
  'neighbor_as?': 'number.integer',
  'neighbor_mac?': type('string').describe("if it's another device in the same org"),
  'org_id?': type('string').describe('router org ID'),
  'rx_pkts?': 'number.integer',
  'rx_routes?': type('number.integer').describe('number of received routes'),
  'site_id?': type('string').describe('router site ID'),
  'state?': "'idle' | 'connect' | 'active' | 'open_sent' | 'open_config' | 'established'",
  'timestamp?': 'number',
  'tx_pkts?': 'number.integer',
  'tx_routes?': 'number.integer',
  'up?': 'boolean',
  'uptime?': 'number.integer',
  'vrf_name?': 'string',
})

export type StatsBgpSchema = typeof StatsBgpSchema.infer

export const StatsCallSchema = type({
  'app?': 'string',
  'audio_quality?': 'number.integer',
  'end_time?': 'number.integer',
  'mac?': 'string',
  'meeting_id?': 'string',
  'org_id?': 'string',
  'rating?': 'number.integer',
  'screen_share_quality?': 'number.integer',
  'site_id?': 'string',
  'start_time?': 'number.integer',
  'video_quality?': 'number.integer',
})

export type StatsCallSchema = typeof StatsCallSchema.infer

export const StatsClientSchema = type({
  _ttl: type('number').describe('TTL of the validity of the stat'),
  'accuracy?': type('number.integer').describe('estimated clinet location accuracy, in meter'),
  'airespace_ifname?': 'string',
  'airwatch?': type({ authorized: 'boolean' }).describe('information if airwatch enabled'),
  ap_id: type('string.uuid').describe('AP ID the client is connected to'),
  ap_mac: type('string').describe('AP the client is connected to'),
  band: "'24' | '5'",
  channel: type('number.integer').describe('current channel'),
  dual_band: type('boolean').describe(
    'whether the client is dual-band capable (determined by whether we’ve seen probe requests from both bands)',
  ),
  family: type('string').describe(
    'device family, through fingerprinting. iPod / Nexus Galaxy / Windows Mobile or CE …',
  ),
  'guest?': type({
    authorized: type('boolean').describe('whether this guest is authorized'),
    authorized_expiring_time: type('number').describe('when the guest authorization will expire'),
    authorized_time: type('number').describe('when the guest is authorized'),
    company: 'string',
    email: 'string',
    field1: 'string',
    name: 'string',
  }).describe('information about this portal'),
  hostname: type('string').describe('hostname that we learned from sniffing DHCP'),
  idle_time: type('number').describe(
    'how long, in seconds, has the client been idle (since the last RX packet)',
  ),
  ip: 'string.ip.v4',
  'ip6?': 'string.ip.v6',
  is_guest: type('boolean').describe('whether this is a guest'),
  key_mgmt: type('string').describe('e.g. WPA2-PSK/CCMP'),
  last_seen: type('number').describe('last seen timestamp'),
  mac: type('string').describe('client mac'),
  manufacture: type('string').describe('device manufacture, through fingerprinting or OUI'),
  'map_id?': type('string.uuid').describe('estimated client location - map_id'),
  model: type('string').describe('device model, may be available if we can identify them'),
  'num_locating_aps?': type('number.integer').describe('number of APs used to locate this client'),
  os: type('string').describe('device os, through fingerprinting'),
  power_saving: type('boolean').describe('if it’s currently in power-save mode'),
  proto: "'a' | 'b' | 'g' | 'n' | 'ac' | 'ax'",
  'psk_id?': type('string.uuid').describe('PSK id (if multi-psk is used)'),
  rssi: type('number').describe('signal strength'),
  rx_bps: type('number').describe(
    'rate of receiving traffic from the clients, bits/seconds, last known',
  ),
  rx_bytes: type('number').describe('amount of traffic received from client since client connects'),
  rx_packets: type('number').describe(
    'amount of traffic received from client since client connects',
  ),
  rx_rate: type('number').describe('RX Rate, Mbps'),
  rx_retries: type('number').describe('amount of rx retries'),
  snr: type('number').describe('signal over noise'),
  ssid: type('string').describe('SSID the client is connected to'),
  tx_bps: type('number').describe(
    'rate of transmitting traffic to the clients, bits/seconds, last known',
  ),
  tx_bytes: type('number').describe('amount of traffic sent to client since client connects'),
  tx_packets: type('number').describe('amount of traffic sent to client since client connects'),
  tx_rate: type('number').describe('TX Rate, Mbps'),
  tx_retries: type('number').describe('amount of tx retries'),
  'type?': type('string').describe(
    'client’s type, regular / vip / resource / blocked (if client object is created)',
  ),
  uptime: type('number').describe('how long, in seconds, has the client been connected'),
  username: type('string').describe(
    'username that we learned from 802.1X exchange or Per-user PSK or User Portal',
  ),
  'vlan_id?': type('number.integer').describe('vlan id, could be empty (from older AP)'),
  wlan_id: type('string.uuid').describe('WLAN ID the client is connected to'),
  'x?': type('number').describe('estimated client location in pixels'),
  'x_m?': type('number').describe('estimated client location in meter'),
  'y?': type('number').describe('estimated client location in pixels'),
  'y_m?': type('number').describe('estimated client location in meter'),
}).describe('Client statistics')

export type StatsClientSchema = typeof StatsClientSchema.infer

export const StatsClientDetailSchema = type(
  type(
    type({
      _ttl: type('number').describe('TTL of the validity of the stat'),
      'accuracy?': type('number.integer').describe('estimated client location accuracy, in meter'),
      'airespace_ifname?': 'string',
      'airwatch?': type({ authorized: 'boolean' }).describe('information if airwatch enabled'),
      ap_id: type('string.uuid').describe('AP ID the client is connected to'),
      ap_mac: type('string').describe('AP the client is connected to'),
      band: "'24' | '5'",
      channel: type('number.integer').describe('current channel'),
      dual_band: type('boolean').describe(
        'whether the client is dual-band capable (determined by whether we’ve seen probe requests from both bands)',
      ),
      family: type('string').describe(
        'device family, through fingerprinting. iPod / Nexus Galaxy / Windows Mobile or CE …',
      ),
      'guest?': type({
        authorized: type('boolean').describe('whether this guest is authorized'),
        authorized_expiring_time: type('number').describe(
          'when the guest authorization will expire',
        ),
        authorized_time: type('number').describe('when the guest is authorized'),
        company: 'string',
        email: 'string',
        field1: 'string',
        name: 'string',
      }).describe('information about this portal'),
      hostname: type('string').describe('hostname that we learned from sniffing DHCP'),
      idle_time: type('number').describe(
        'how long, in seconds, has the client been idle (since the last RX packet)',
      ),
      ip: 'string',
      is_guest: type('boolean').describe('whether this is a guest'),
      key_mgmt: type('string').describe('e.g. WPA2-PSK/CCMP'),
      last_seen: type('number').describe('last seen timestamp'),
      mac: type('string').describe('client mac'),
      manufacture: type('string').describe('device manufacture, through fingerprinting or OUI'),
      'map_id?': type('string.uuid').describe('estimated client location - map_id'),
      model: type('string').describe('device model, may be available if we can identify them'),
      'num_locating_aps?': type('number.integer').describe(
        'number of APs used to locate this client',
      ),
      os: type('string').describe('device os, through fingerprinting'),
      power_saving: type('boolean').describe('if it’s currently in power-save mode'),
      proto: "'a' | 'b' | 'g' | 'n' | 'ac' | 'ax'",
      'psk_id?': type('string.uuid').describe('PSK id (if multi-psk is used)'),
      rssi: type('number').describe('signal strength'),
      'rssizones?': type(type({ 'id?': 'string.uuid', 'since?': 'number.integer' }))
        .array()
        .describe('list of rssizone_id’s where client is in and since when (if known)'),
      rx_bps: type('number').describe(
        'rate of receiving traffic from the clients, bits/seconds, last known',
      ),
      rx_bytes: type('number').describe(
        'amount of traffic received from client since client connects',
      ),
      rx_packets: type('number').describe(
        'amount of traffic received from client since client connects',
      ),
      rx_rate: type('number').describe('RX Rate, Mbps'),
      rx_retries: type('number').describe('amount of rx retries'),
      snr: type('number').describe('signal over noise'),
      ssid: type('string').describe('SSID the client is connected to'),
      tx_bps: type('number').describe(
        'rate of transmitting traffic to the clients, bits/seconds, last known',
      ),
      tx_bytes: type('number').describe('amount of traffic sent to client since client connects'),
      tx_packets: type('number').describe('amount of traffic sent to client since client connects'),
      tx_rate: type('number').describe('TX Rate, Mbps'),
      tx_retries: type('number').describe('amount of tx retries'),
      'type?': type('string').describe(
        'client’s type, regular / vip / resource / blocked (if client object is created)',
      ),
      uptime: type('number').describe('how long, in seconds, has the client been connected'),
      username: type('string').describe(
        'username that we learned from 802.1X exchange or Per-user PSK or User Portal',
      ),
      'vbeacons?': type(type({ 'id?': 'string.uuid', 'since?': 'number.integer' }))
        .array()
        .describe('list of beacon_id’s where the client is in and since when (if known)'),
      'vlan_id?': type('number.integer').describe('vlan id, could be empty (from older AP)'),
      wlan_id: type('string.uuid').describe('WLAN ID the client is connected to'),
      'wxrule_id?': type('string.uuid').describe(
        'current WxlanRule using for a Client or an authorized Guest (portal user). null if default rule is matched.',
      ),
      'wxrule_usage?': type(type({ 'tag_id?': 'string.uuid', 'usage?': 'number.integer' }))
        .array()
        .describe('current WxlanRule usage per tag_id'),
      'x?': type('number').describe('estimated clinet location in pixels'),
      'x_m?': type('number').describe('estimated client location in meter'),
      'y?': type('number').describe('estimated clinet location in pixels'),
      'y_m?': type('number').describe('estimated client location in meter'),
      'zones?': type(type({ 'id?': 'string.uuid', 'since?': 'number.integer' }))
        .array()
        .describe('list of zone_id’s where client is in and since when (if known)'),
    }),
  ).array(),
)
  .and(type('unknown[] >= 1'))
  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
  .describe('Client statistics')

export type StatsClientDetailSchema = typeof StatsClientDetailSchema.infer

export const StatsClientWiredSchema = type({
  '_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '_ttl?': type('number').describe('TTL of the validity of the stat'),
  'auth_state?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('client authorization status'),
  'device_id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Device ID the client is connected to'),
  'eth_port?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('port on AP where the wired client is connected'),
  'last_seen?': type('number').describe('time when last Tx/Rx observed'),
  mac: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('client mac'),
  'rx_bytes?': type('number').describe('amount of traffic sent to client since client connects'),
  'rx_pkts?': type('number').describe('amount of traffic sent to client since client connects'),
  'site_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'tx_bytes?': type('number').describe(
    '\tamount of traffic received from client since client connects',
  ),
  'tx_pkts?': type('number').describe(
    'amount of traffic received from client since client connects',
  ),
  'uptime?': type('number').describe('how long, in seconds, has the client been connected'),
  'vlan_id?': type('number').describe('vlan id, could be empty'),
}).describe('')

export type StatsClientWiredSchema = typeof StatsClientWiredSchema.infer

export const StatsDeviceApSchema = type({
  'ble_config?': type({
    'beacon_rate?': 'number.integer',
    'beacon_rate_model?': 'string',
    'beam_disabled?': 'number.integer[]',
    'power?': 'number.integer',
    'power_mode?': 'string',
  }),
  'ble_stat?': type({
    'beacon_rate?': 'number.integer',
    'eddystone_uid_enabled?': 'boolean',
    'eddystone_uid_freq_msec?': 'number.integer',
    'eddystone_uid_instance?': 'string',
    'eddystone_uid_namespace?': 'string',
    'eddystone_url_enabled?': 'boolean',
    'eddystone_url_freq_msec?': type('number.integer').describe(
      'Frequency (msec) of data emmit by Eddystone-UID beacon',
    ),
    'eddystone_url_url?': 'string',
    'ibeacon_enabled?': 'boolean',
    'ibeacon_major?': 'number.integer',
    'ibeacon_minor?': 'number.integer',
    'ibeacon_uuid?': 'string.uuid',
    'major?': 'number.integer',
    'minors?': 'number.integer[]',
    'power?': 'number.integer',
    'rx_bytes?': 'number.integer',
    'rx_pkts?': 'number.integer',
    'tx_bytes?': 'number.integer',
    'tx_pkts?': 'number.integer',
    'tx_resets?': type('number.integer').describe('resets due to tx hung'),
    'uuid?': 'string.uuid',
  }),
  'cert_expiry?': 'number',
  'env_stat?': type({
    'accel_x?': 'number',
    'accel_y?': 'number',
    'accel_z?': 'number',
    'ambient_temp?': 'number.integer',
    'attitude?': 'number.integer',
    'cpu_temp?': 'number.integer',
    'humidity?': 'number.integer',
    'magne_x?': 'number',
    'magne_y?': 'number',
    'magne_z?': 'number',
    'pressure?': 'number.integer',
    'vcore_voltage?': 'number',
  }).describe(
    'device environment, including CPU temperature, Ambient temperature, Humidity, Attitude, Pressure, Accelerometers, Magnetometers and vCore Voltage',
  ),
  'ext_ip?': 'string',
  'fwupdate?': type({
    'progress?': 'number.integer',
    'status?': 'string',
    'status_id?': 'number.integer',
    'timestamp?': 'number.integer',
  }),
  'iot_stat?': type({ 'DI2?': type({ 'value?': 'number.integer' }) }),
  'ip?': 'string',
  'ip_config?': type({
    'dns?': 'string[]',
    'dns_suffix?': 'string[]',
    'gateway?': 'string',
    'ip?': 'string',
    'netmask?': 'string',
    'type?': 'string',
  }),
  'ip_stat?': type({
    'dns?': 'string[]',
    'dns_suffix?': 'string[]',
    'gateway?': 'string',
    'gateway6?': 'string',
    'ip?': 'string',
    'ip6?': 'string',
    'ips?': type({ '[string]': type('string').describe('the property key is the VLAN name') }),
    'netmask?': 'string',
    'netmask6?': 'string',
  }),
  'l2tp_stat?': type({
    '[string]': type({
      'sessions?': type(
        type(
          type({
            'local_sid?': type('number.integer').describe(
              'remote sessions id (dynamically unless Tunnel is said to be static)',
            ),
            'remote_id?': type('string').describe('WxlanTunnel Remote ID (user-configured)'),
            'remote_sid?': type('number.integer').describe(
              'remote sessions id (dynamically unless Tunnel is said to be static)',
            ),
            'state?': 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('list of sessions'),
      'state?': type('string').describe(
        'idle / wait-ctrl-reply / wait-ctrl-conn / established / established_with_sessions',
      ),
      'uptime?': type('number.integer').describe('uptime'),
      'wxtunnel_id?': type('string.uuid').describe('WxlanTunnel ID'),
    }).describe('the property key is the L2TP tunnel id'),
  }).describe('l2tp tunnel status (key is the wxtunnel_id)'),
  'last_seen?': type('number').describe('last seen timestamp'),
  'last_trouble?': type({ code: 'string', timestamp: 'number.integer' }),
  'led?': type({ 'brightness?': 'number.integer', 'enabled?': 'boolean' }),
  'lldp_stat?': type({
    'chassis_id?': 'string',
    'lldp_med_supported?': type('boolean').describe('whether it support LLDP-MED'),
    'mgmt_addr?': type('string').describe(
      'switch’s management address (if advertised), can be IPv4, IPv6, or MAC',
    ),
    'port_desc?': type('string').describe('port description, e.g. “2/20”, “Port 2 on Switch0”'),
    'power_allocated?': type('number').describe('in mW, provided/allocated by PSE'),
    'power_draw?': type('number').describe('in mW, total power needed by PD'),
    'power_request_count?': type('number.integer').describe(
      'number of negotiations, if it keeps increasing, we don’t have a stable power',
    ),
    'power_requested?': type('number').describe('in mW, the current power requested by PD'),
    'system_desc?': type('string').describe(
      'description provided by switch, e.g. “HP J9729A 2920-48G-POE+ Switch”',
    ),
    'system_name?': type('string').describe('name of the switch, e.g. “TC2-OWL-Stack-01”'),
  }).describe('LLDP Stat (neighbor information, power negotiations)'),
  'locating?': 'boolean',
  'locked?': type('boolean').describe(
    'whether this AP is considered locked (placement / orientation has been vetted)',
  ),
  mac: type('string').describe('device mac'),
  'map_id?': 'string.uuid',
  'mesh_downlinks?': type({
    '[string]': type({
      'band?': 'string',
      'channel?': 'number.integer',
      'idle_time?': 'number.integer',
      'last_seen?': 'number.integer',
      'proto?': 'string',
      'rssi?': 'number.integer',
      'rx_bps?': 'number.integer',
      'rx_bytes?': 'number.integer',
      'rx_packets?': 'number.integer',
      'rx_rate?': 'number.integer',
      'rx_retries?': 'number.integer',
      'site_id?': 'string.uuid',
      'snr?': 'number.integer',
      'tx_bps?': 'number.integer',
      'tx_bytes?': 'number.integer',
      'tx_packets?': 'number.integer',
      'tx_rate?': 'number.integer',
      'tx_retries?': 'number.integer',
    }).describe('the property key is the mesh downlink id'),
  }),
  'mesh_uplink?': type({
    'band?': 'string',
    'channel?': 'number.integer',
    'idle_time?': 'number.integer',
    'last_seen?': 'number.integer',
    'proto?': 'string',
    'rssi?': 'number.integer',
    'rx_bps?': 'number.integer',
    'rx_bytes?': 'number.integer',
    'rx_packets?': 'number.integer',
    'rx_rate?': 'number.integer',
    'rx_retries?': 'number.integer',
    'snr?': 'number.integer',
    'tx_bps?': 'number.integer',
    'tx_bytes?': 'number.integer',
    'tx_packets?': 'number.integer',
    'tx_rate?': 'number.integer',
    'tx_retries?': 'number.integer',
    'uplink_ap_id?': 'string.uuid',
    'uplink_site_id?': 'string.uuid',
  }),
  model: type('string').describe('device model'),
  'mount?': 'string',
  'name?': 'string',
  'num_clients?': type('number.integer').describe(
    'how many wireless clients are currently connected',
  ),
  'port_stat?': type({
    '[string]': type({
      'full_duplex?': 'boolean',
      'rx_bytes?': 'number',
      'rx_errors?': 'number',
      'rx_pkts?': 'number',
      'speed?': 'number.integer',
      'tx_bytes?': 'number',
      'tx_pkts?': 'number',
      'up?': 'boolean',
    }),
  }),
  'power_budget?': type('number').describe('in mW, surplus if positie or deficit if negative'),
  'power_src?': type('string').describe(
    'DC Input / PoE 802.3at / PoE 802.3af / LLDP / ? (unknown)',
  ),
  'radio_config?': type({
    'band_24?': type({
      'bandwidth?': 'number',
      'channel?': 'number.integer',
      'dynamic_chaining_enabled?': 'boolean',
      'power?': 'number',
      'rx_chain?': 'number.integer',
      'tx_chain?': 'number.integer',
    }),
    'band_5?': type({
      'bandwidth?': 'number',
      'channel?': 'number.integer',
      'dynamic_chaining_enabled?': 'boolean',
      'power?': 'number',
      'rx_chain?': 'number.integer',
      'tx_chain?': 'number.integer',
    }),
    'band_6?': type({
      'bandwidth?': 'number',
      'channel?': 'number.integer',
      'dynamic_chaining_enabled?': 'boolean',
      'power?': 'number',
      'rx_chain?': 'number.integer',
      'tx_chain?': 'number.integer',
    }),
    'scanning_enabled?': 'boolean',
  }),
  'radio_stat?': type({
    'band_24?': type({
      'bandwidth?': type('20 | 40').describe('current channel bandwidth'),
      'channel?': type('number.integer').describe('current channel the radio is running on'),
      'dynamic_chaining_enalbed?': type('boolean').describe('Use dynamic chaining for downlink'),
      'mac?': type('string').describe(
        'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
      ),
      'num_clients?': type('number.integer').describe('number of clients'),
      'power?': type('number.integer').describe('transmit power (in dBm)'),
      'rx_bytes?': 'number',
      'rx_pkts?': 'number',
      'tx_bytes?': 'number',
      'tx_pkts?': 'number',
      'util_all?': type('number.integer').describe('all utilization in percentage'),
      'util_non_wifi?': type('number.integer').describe(
        'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
      ),
      'util_rx_in_bss?': type('number.integer').describe(
        'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
      ),
      'util_rx_other_bss?': type('number.integer').describe(
        'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
      ),
      'util_tx?': type('number.integer').describe('transmission utilization in percentage'),
      'util_unknown_wifi?': type('number.integer').describe(
        'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
      ),
    }).describe('radio stat of 2.4G radio'),
    'band_5?': type({
      'bandwidth?': type('20 | 40 | 80').describe('current channel bandwidth'),
      'channel?': type('number.integer').describe('current channel the radio is running on'),
      'dynamic_chaining_enalbed?': type('boolean').describe('Use dynamic chaining for downlink'),
      'mac?': type('string').describe(
        'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
      ),
      'num_clients?': 'number',
      'power?': type('number.integer').describe('transmit power (in dBm)'),
      'rx_bytes?': 'number',
      'rx_pkts?': 'number',
      'tx_bytes?': 'number',
      'tx_pkts?': 'number',
      'util_all?': type('number.integer').describe('all utilization in percentage'),
      'util_non_wifi?': type('number.integer').describe(
        'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
      ),
      'util_rx_in_bss?': type('number.integer').describe(
        'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
      ),
      'util_rx_other_bss?': type('number.integer').describe(
        'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
      ),
      'util_tx?': type('number.integer').describe('transmission utilization in percentage'),
      'util_unknown_wifi?': type('number.integer').describe(
        'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
      ),
    }).describe('radio stat of 5G radio'),
    'band_6?': type({
      'bandwidth?': type('20 | 40 | 80 | 160').describe('current channel bandwidth'),
      'channel?': type('number.integer').describe('current channel the radio is running on'),
      'dynamic_chaining_enalbed?': type('boolean').describe('Use dynamic chaining for downlink'),
      'mac?': type('string').describe(
        'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
      ),
      'num_clients?': 'number',
      'power?': type('number.integer').describe('transmit power (in dBm)'),
      'rx_bytes?': 'number',
      'rx_pkts?': 'number',
      'tx_bytes?': 'number',
      'tx_pkts?': 'number',
      'util_all?': type('number.integer').describe('all utilization in percentage'),
      'util_non_wifi?': type('number.integer').describe(
        'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
      ),
      'util_rx_in_bss?': type('number.integer').describe(
        'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
      ),
      'util_rx_other_bss?': type('number.integer').describe(
        'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
      ),
      'util_tx?': type('number.integer').describe('transmission utilization in percentage'),
      'util_unknown_wifi?': type('number.integer').describe(
        'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
      ),
    }).describe('radio stat of 6G radio'),
  }).describe('a map of radio stats, key can be band_24 / band_5'),
  'rx_bps?': 'number',
  'rx_bytes?': 'number.integer',
  'rx_pkts?': 'number.integer',
  'serial?': type('string').describe('serial'),
  'status?': "'connected' | 'disconnected' | 'restarting' | 'upgrading'",
  'tx_bps?': 'number',
  'tx_bytes?': 'number',
  'tx_pkts?': 'number',
  'type?': type('string').describe('device type, ap / ble'),
  'uptime?': type('number').describe('how long, in seconds, has the device been up (or rebooted)'),
  'usb_stat?': type({
    'channel?': 'number.integer',
    'connected?': 'boolean',
    'last_activity?': 'number.integer',
    'type?': 'string',
    'up?': 'boolean',
  }),
  'version?': 'string',
  'x?': 'number',
  'y?': 'number',
}).describe('AP statistics')

export type StatsDeviceApSchema = typeof StatsDeviceApSchema.infer

export const StatsDeviceGatewaySchema = type({
  'cluster_stat?': type({ '[string]': type({ 'status?': 'string' }) }),
  'cpu2_stat?': 'string',
  'cpu_stat?': type({
    'idle?': 'number',
    'interrupt?': 'number',
    'load_avg?': type(type({})).array(),
    'system?': 'number',
    'user?': 'number',
  }),
  'hostname?': 'string',
  'ip?': type('string').describe('IP address'),
  'ip_stat?': type({
    'dns?': type(type({})).array(),
    'dns_suffix?': type(type({})).array(),
    'gateway?': 'string',
    'gateway6?': 'string',
    'ip?': 'string',
    'ip6?': 'string',
    'ips?': type({ '{vlan}?': 'string' }),
    'netmask?': 'string',
    'netmask6?': 'string',
  }),
  'last_seen?': type('number').describe('last seen timestamp'),
  mac: type('string').describe('device mac'),
  'memory_stat?': type({ usage: 'number' }),
  'model?': type('string').describe('device model'),
  'module2_stat?': 'string',
  'module_stat?': type(
    type(
      type({
        'fans?': type(
          type(type({ 'airflow?': 'string', 'name?': 'string', 'status?': 'string' })).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'model?': 'string',
        'poe?': type({ 'max_power?': 'number', 'power_draw?': 'number' }),
        'psus?': type(type(type({ 'name?': 'string', 'status?': 'string' })).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'serial?': 'string',
        'temperatures?': type(
          type(type({ 'celsius?': 'number', 'name?': 'string', 'status?': 'string' })).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'vc_links?': type(
          type(
            type({
              'neighbor_module_idx?': 'number.integer',
              'neighbor_port_id?': 'string',
              'port_id?': 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'vc_role?': 'string',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'name?': 'string',
  'serial?': type('string').describe('serial'),
  'spu2_stat?': 'string',
  'spu_stat?': type({
    'cpu?': 'number',
    'memory?': 'number',
    'sessions?': type({
      'current?': 'number',
      'max?': 'number',
      'pending?': 'number',
      'valid?': 'number',
    }),
  }),
  'status?': 'string',
  'type?': 'string',
  'uptime?': 'number',
  'version?': 'string',
}).describe('Gateway statistics')

export type StatsDeviceGatewaySchema = typeof StatsDeviceGatewaySchema.infer

export const StatsDeviceOtherSchema = type({
  'last_config?': 'number.integer',
  'last_seen?': 'number.integer',
  'mac?': 'string',
  'uptime?': 'number.integer',
  'vendor?': 'string',
  'vendor_specific?': type({}),
  'version?': 'string',
})

export type StatsDeviceOtherSchema = typeof StatsDeviceOtherSchema.infer

export const StatsDeviceSwitchSchema = type({
  'cpu_stat?': type({
    'idle?': type('number.integer').describe('Percentage of CPU time that is idle'),
    'interrupt?': type('number.integer').describe(
      'Percentage of CPU time being used by interrupts',
    ),
    'load_avg?': type(type({})).array().describe('Load averages for the last 1, 5, and 15 minutes'),
    'system?': type('number.integer').describe(
      'Percentage of CPU time being used by system processes',
    ),
    'user?': type('number.integer').describe('Percentage of CPU time being used by user processe'),
  }),
  'hostname?': 'string',
  'if_stat?': type({
    '[string]': type({
      'ips?': 'string[]',
      'port_id?': 'string',
      'rx_bytes?': 'number.integer',
      'rx_pkts?': 'number.integer',
      'tx_bytes?': 'number.integer',
      'tx_pkts?': 'number.integer',
      'up?': 'boolean',
    }),
  }).describe('Property key is the interface name'),
  'ip?': 'string',
  'ip_stat?': type({
    'dns?': type(type({})).array(),
    'dns_suffix?': type(type({})).array(),
    'gateway?': 'string',
    'gateway6?': 'string',
    'ip?': 'string',
    'ip6?': 'string',
    'ips?': type({ 'vlan1?': 'string', 'vlan193?': 'string', 'vlan3157?': 'string' }),
    'netmask?': 'string',
    'netmask6?': 'string',
  }),
  'last_seen?': 'number',
  'last_trouble?': type({
    'code?': type('string').describe(
      'Codes:\n- 102   No DHCP lease received on any interface\n- 103   No default gateway\n- 104   Gateway unreachable\n- 105   No DNS server\n- 106   DNS lookup failed\n- 108   Agent cannot connect to controller\n- 109   Authentication failed\n- 110   Underlying service (i.e. Netconf/SSH/HTTPS) is down\n- 113   DNS failure with Mist cloud\n- 114   Empty DNS response with Mist cloud',
    ),
    'timestamp?': 'number.integer',
  }).describe('last trouble code of switch'),
  'mac?': 'string',
  'memory_stat?': type({ 'usage?': 'number' }).describe(
    'memory usage stat (for virtual chassis, memory usage of master RE)',
  ),
  'model?': 'string',
  'module_stat?': type(
    type(
      type({
        'fans?': type(
          type(type({ 'airflow?': 'string', 'name?': 'string', 'status?': 'string' })).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'model?': 'string',
        'pics?': type({
          'idx?': 'number.integer',
          'port_groups?': type(type({ 'count?': 'number.integer', 'type?': 'string' })).array(),
        }),
        'poe?': type({ 'max_power?': 'number', 'power_draw?': 'number' }),
        'psus?': type(type(type({ 'name?': 'string', 'status?': 'string' })).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'serial?': 'string',
        'temperatures?': type(
          type(type({ 'celsius?': 'number', 'name?': 'string', 'status?': 'string' })).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'vc_links?': type(
          type(
            type({
              'neighbor_module_idx?': 'number.integer',
              'neighbor_port_id?': 'string',
              'port_id?': 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'vc_role?': 'string',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'name?': 'string',
  'serial?': 'string',
  'status?': 'string',
  'type?': 'string',
  'uptime?': 'number',
  'version?': 'string',
}).describe('Switch statistics')

export type StatsDeviceSwitchSchema = typeof StatsDeviceSwitchSchema.infer

export const StatsMxedgeSchema = type({
  'cpu_stat?': type({
    'cpus?': type({
      '[string]': type({
        'idle?': 'number.integer',
        'interrupt?': 'number.integer',
        'system?': 'number.integer',
        'usage?': 'number.integer',
        'user?': 'number.integer',
      }),
    }),
    'idle?': type('number.integer').describe(
      'percentage of Idle, Idle/(Idle + Busy) since last sampling',
    ),
    'interrupt?': type('number.integer').describe(
      'percentage of Interrupt, (Irq + SoftIrq)/(Idle + Busy) since last sampling',
    ),
    'system?': type('number.integer').describe(
      'percentage of System, System/(Idle + Busy) since last sampling',
    ),
    'usage?': type('number.integer').describe(
      'percentage of load, Busy/(Idle + Busy) since last sampling',
    ),
    'user?': type('number.integer').describe(
      'percentage of User, User/(Idle + Busy) since last sampling',
    ),
  }).describe('CPU/core stats list'),
  'created_time?': 'number.integer',
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  'ip_stat?': type({
    'ip?': 'string',
    'ips?': type({ '[string]': 'string' }).describe(
      'Property key is the interface name. IPs for each net interface',
    ),
    'macs?': type({
      '[string]': type('string').describe('MAC addresses for each net interface'),
    }).describe('Property key is the interface name. MAC for each net interface'),
  }).describe('OOBM IP stats'),
  'lag_stat?': type({
    '[string]': type({
      'active_ports?': type('string[]').describe(
        'list of ports active on the LAG defined by the LACP',
      ),
    }),
  }).describe('Stat for LAG (Link Aggregation Group). Property key is the LAG name'),
  'last_seen?': 'number.integer',
  'mac?': 'string',
  'memory_stat?': type({
    'active?': type('number.integer').describe(
      'The amount of memory, in kibibytes, that has been used more recently and is usually not reclaimed unless absolutely necessary.',
    ),
    'available?': type('number.integer').describe(
      'An estimate of how much memory is available for starting new applications, without swapping.',
    ),
    'buffers?': type('number.integer').describe(
      'The amount, in kibibytes, of temporary storage for raw disk blocks.',
    ),
    'cached?': type('number.integer').describe(
      'The amount of physical RAM, in kibibytes, used as cache memory.',
    ),
    'free?': type('number.integer').describe(
      'The amount of physical RAM, in kibibytes, left unused by the system',
    ),
    'inactive?': type('number.integer').describe(
      'The amount of memory, in kibibytes, that has been used less recently and is more eligible to be reclaimed for other purposes.',
    ),
    'swap_cached?': type('number.integer').describe(
      'The amount of memory, in kibibytes, that has once been moved into swap, then back into the main memory, but still also remains in the swapfile.',
    ),
    'swap_free?': type('number.integer').describe('The total amount of swap free, in kibibytes.'),
    'swap_total?': type('number.integer').describe(
      'The total amount of swap available, in kibibytes.',
    ),
    'total?': type('number.integer').describe(
      'Total amount of usable RAM, in kibibytes, which is physical RAM minus a number of reserved bits and the kernel binary code',
    ),
    'usage?': 'number.integer',
  }).describe('Memory usage'),
  'model?': 'string',
  'modified_time?': 'number.integer',
  'mxagent_registered?': 'boolean',
  'mxcluster_id?': 'string.uuid',
  'name?': type('string').describe('The name of the tunnel'),
  'num_tunnels?': 'number.integer',
  'org_id?': 'string.uuid',
  'port_stat?': type({
    '[string]': type({
      'full_duplex?': 'boolean',
      'mac?': 'string',
      'rx_bytes?': 'number',
      'rx_errors?': 'number.integer',
      'rx_pkts?': 'number.integer',
      'speed?': 'number.integer',
      'state?': 'string',
      'tx_bytes?': 'number.integer',
      'tx_errors?': 'number.integer',
      'tx_pkts?': 'number.integer',
      'up?': 'boolean',
    }),
  }),
  'sensor_stat?': type({}),
  'service_stat?': type({
    'mxagent?': type({
      'ext_ip?': type('string').describe(
        'external IP from ep-terminator’s point of view. valid only for service having its own cloud connection',
      ),
      'last_seen?': type('number.integer').describe(
        'timestamp when the last stats is seen (cloud unix time, in second). valid only for service having its own stats or whole system (last among last_seen of all services)',
      ),
      'package_state?': type('string').describe('package/service installation state.'),
      'package_version?': type('string').describe('package/service installation state.'),
      'running_state?': type('string').describe('service running state.'),
      'uptime?': type('number.integer').describe('service uptime.'),
    }),
    'tunterm?': type({
      'ext_ip?': type('string').describe(
        'external IP from ep-terminator’s point of view. valid only for service having its own cloud connection',
      ),
      'last_seen?': type('number.integer').describe(
        'timestamp when the last stats is seen (cloud unix time, in second). valid only for service having its own stats or whole system (last among last_seen of all services)',
      ),
      'package_state?': type('string').describe('package/service installation state.'),
      'package_version?': type('string').describe('package/service installation state.'),
      'running_state?': type('string').describe('service running state.'),
      'uptime?': type('number.integer').describe('service uptime.'),
    }),
  }).describe('stat for each services'),
  'services?': type(type({})).array(),
  'site_id?': 'string.uuid',
  'status?': 'string',
  'tunterm_id?': 'string.uuid',
  'tunterm_ip_config?': type({ 'gateway?': 'string', 'ip?': 'string', 'netmask?': 'string' }),
  'tunterm_port_config?': type({
    'downstream_ports?': type(type({})).array(),
    'separate_upstream_downstream?': 'boolean',
    'upstream_ports?': type(type({})).array(),
  }),
  'tunterm_registered?': 'boolean',
  'tunterm_stat?': type({ 'monitoring_failed?': 'boolean' }),
  'uptime?': 'number.integer',
  'virtualization_type?': type('string').describe('Virtualization environment'),
}).describe('')

export type StatsMxedgeSchema = typeof StatsMxedgeSchema.infer

export const StatsMxtunnelSchema = type({
  'ap?': 'string',
  'for_site?': 'boolean',
  'last_seen?': 'number.integer',
  'mxcluster_id?': 'string.uuid',
  'mxedge_id?': 'string.uuid',
  'mxtunnel_id?': 'string.uuid',
  'org_id?': 'string.uuid',
  'peer_mxedge_id?': type('string.uuid').describe(
    'MxEdge ID of the peer(mist edge to mist edge tunnel)',
  ),
  'remote_ip?': 'string',
  'remote_port?': 'number.integer',
  'rx_control_pkts?': 'number.integer',
  'sessions?': type(
    type(
      type({
        local_sid: type('number.integer').describe(
          'remote sessions id (dynamically unless Tunnel is said to be static)',
        ),
        remote_id: type('string').describe('WxlanTunnel Remote ID'),
        remote_sid: type('number.integer').describe(
          'remote sessions id (dynamically unless Tunnel is said to be static)',
        ),
        state: 'string',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of sessions\n'),
  'site_id?': 'string.uuid',
  'state?': type(
    "'idle' | 'wait-ctrl-reply' | 'wait-ctrl-conn' | 'established' | 'established_with_session'",
  ).describe('idle / wait-ctrl-reply / wait-ctrl-conn / established / established_with_sessions'),
  'tx_control_pkts?': 'number.integer',
  'uptime?': 'number.integer',
}).describe('MxTunnels statistics ')

export type StatsMxtunnelSchema = typeof StatsMxtunnelSchema.infer

export const StatsOrgSchema = type({
  alarmtemplate_id: 'string.uuid',
  allow_mist: 'boolean',
  created_time: 'number',
  id: 'string.uuid',
  modified_time: 'number',
  msp_id: 'string.uuid',
  name: 'string',
  num_devices: 'number.integer',
  num_devices_connected: 'number.integer',
  num_devices_disconnected: 'number.integer',
  num_inventory: 'number.integer',
  num_sites: 'number.integer',
  orggroup_ids: 'string.uuid[]',
  session_expiry: 'number.integer',
  sle: type(
    type(
      type({ path: 'string', 'user_minutes?': type({ ok: 'number', total: 'number' }) }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).describe('Org statistics')

export type StatsOrgSchema = typeof StatsOrgSchema.infer

export const StatsSdkclientSchema = type({
  id: 'string.uuid',
  last_seen: type('number').describe('last seen timestamp'),
  'map_id?': type('string.uuid | null').describe('map_id of the sdk client (if known), or null'),
  'name?': type('string').describe('name of the sdk client (if provided)'),
  network_connection: type({
    mac: 'string',
    rssi: 'number',
    signal_level: 'number',
    type: 'string',
  }).describe(
    'various network connection info for the SDK client (if known, else omitted), with RSSI in dBm, and signal level as',
  ),
  uuid: type('string.uuid').describe('uuid of the sdk client'),
  'x?': type('number').describe('x (in pixels) of user location on the map (if known)'),
  'y?': type('number').describe('y (in pixels) of user location on the map (if known)'),
}).describe('SDK Client statistics')

export type StatsSdkclientSchema = typeof StatsSdkclientSchema.infer

export const StatsSdkclientDetailsSchema = type({
  id: 'string.uuid',
  last_seen: type('number').describe('last seen timestamp'),
  'map_id?': type('string.uuid | null').describe('map_id of the sdk client (if known), or null'),
  'name?': type('string').describe('name of the sdk client (if provided)'),
  'network_connection?': type({
    mac: 'string',
    rssi: 'number',
    signal_level: 'number',
    type: 'string',
  }).describe(
    'various network connection info for the SDK client (if known, else omitted), with RSSI in dBm, and signal level as',
  ),
  uuid: type('string.uuid').describe('uuid of the sdk client'),
  'vbeacons?': type(type(type({ id: 'string.uuid', since: 'number' })).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of beacon_id’s of the sdk client is in and since when (if known)'),
  'x?': type('number').describe('x (in pixels) of user location on the map (if known)'),
  'y?': type('number').describe('y (in pixels) of user location on the map (if known)'),
  'zones?': type(type(type({ id: 'string.uuid', since: 'number' })).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of zone_id’s of the sdk client is in and since when (if known)'),
}).describe('SDK Client Details statistics')

export type StatsSdkclientDetailsSchema = typeof StatsSdkclientDetailsSchema.infer

export const StatsSiteSchema = type({
  address: 'string',
  alarmtemplate_id: 'string.uuid',
  country_code: 'string',
  created_time: 'number',
  id: 'string.uuid',
  lat: 'number',
  latlng: type({ lat: 'number', lng: 'number' }),
  lng: 'number',
  modified_time: 'number',
  msp_id: 'string',
  name: 'string',
  networktemplate_id: 'string.uuid',
  num_ap: 'number.integer',
  num_ap_connected: 'number.integer',
  num_clients: 'number.integer',
  num_devices: 'number.integer',
  num_devices_connected: 'number.integer',
  num_gateway: 'number.integer',
  num_gateway_connected: 'number.integer',
  num_switch: 'number.integer',
  num_switch_connected: 'number.integer',
  org_id: 'string.uuid',
  rftemplate_id: 'string.uuid',
  'secpolicy_id?': 'unknown',
  sitegroup_ids: 'string.uuid[]',
  timezone: 'string',
  tzoffset: 'number.integer',
}).describe('Site statistics')

export type StatsSiteSchema = typeof StatsSiteSchema.infer

export const StatsSwitchPortSchema = type({
  'for_site?': 'boolean',
  mac: 'string',
  neighbor_mac: type('string').describe('chassis identifier of the chassis type listed'),
  'neighbor_port_desc?': type('string').describe(
    'description supplied by the system on the interface E.g. “GigabitEthernet2/0/39”',
  ),
  'neighbor_system_name?': type('string').describe(
    'name supplied by the system on the interface E.g. neighbor system name E.g. “Kumar-Acc-SW.mist.local”',
  ),
  org_id: 'string.uuid',
  'poe_disabled?': type('boolean').describe('is the POE configured not be disabled.'),
  port_id: 'string',
  port_mac: type('string').describe('interface mac address'),
  rx_bytes: type('number.integer').describe('rx bytes'),
  rx_pkts: type('number.integer').describe('rx packets'),
  site_id: 'string.uuid',
  'speed?': type('number.integer').describe('port speed'),
  tx_bytes: type('number.integer').describe('tx bytes'),
  tx_pkts: type('number.integer').describe('tx packets'),
  'up?': type('boolean').describe('indicates if interface is up'),
  'xcvr_part_number?': 'string',
}).describe('Switch port statistics')

export type StatsSwitchPortSchema = typeof StatsSwitchPortSchema.infer

export const StatsUnconnectedClientsSchema = type({
  ap_mac: type('string').describe('mac address of the AP that heard the client'),
  last_seen: type('number').describe('last seen timestamp'),
  mac: type('string').describe('mac address of the (unconnected) client'),
  manufacture: type('string').describe('device manufacture, through fingerprinting or OUI'),
  'map_id?': type('string.uuid | null').describe('map_id of the client (if known), or null'),
  rssi: type('number.integer').describe(
    'client RSSI observered by the AP that heard the client (in dBm)',
  ),
  'x?': type('number.integer').describe('x (in pixels) of user location on the map (if known)'),
  y: type('number.integer').describe('y (in pixels) of user location on the map (if known)'),
}).describe('Unconnected clients statistics')

export type StatsUnconnectedClientsSchema = typeof StatsUnconnectedClientsSchema.infer

export const StatsWantunnelSchema = type({
  'auth_algo?': type('string').describe('authentication algorithm'),
  'encrypt_algo?': type('string').describe('encryption algorithm'),
  'ike_version?': type('string').describe('ike version'),
  'ip?': type('string').describe('ip address'),
  'last_event?': type('string').describe('reason of why the tunnel is down'),
  'mac?': type('string').describe('router mac address'),
  'node?': type('string').describe('node0/node1'),
  'org_id?': 'string',
  'peer_host?': type('string').describe('peer host'),
  'peer_ip?': type('string').describe('peer ip address'),
  'protocol?': "'ipsec' | 'gre'",
  'rx_bytes?': 'number.integer',
  'rx_pkts?': 'number.integer',
  'site_id?': 'string',
  'tunnel_name?': type('string').describe('Mist Tunnel Name'),
  'tx_bytes?': 'number.integer',
  'tx_pkts?': 'number.integer',
  'up?': 'boolean',
  'uptime?': type('number.integer').describe('duration from first (or last) SA was established'),
})

export type StatsWantunnelSchema = typeof StatsWantunnelSchema.infer

export const StatsWxruleSchema = type({
  action: 'string',
  client_mac: 'string[]',
  dst_allow_wxtags: 'string[]',
  dst_deny_wxtags: 'string[]',
  dst_wxtags: 'string[]',
  name: 'string',
  order: 'number.integer',
  src_wxtags: 'string[]',
  usage: type({}),
}).describe('Wxrule statistics')

export type StatsWxruleSchema = typeof StatsWxruleSchema.infer

export const StatsZoneSchema = type({
  'assets_waits?': type({
    avg: type('number').describe('average wait time in seconds'),
    max: type('number').describe('longest wait time in seconds'),
    min: type('number').describe('shortest wait time in seconds'),
    p95: type('number').describe('95th percentile of all the wait time(s)'),
  }).describe('ble asset wait time right now'),
  'clients_waits?': type({
    avg: type('number').describe('average wait time in seconds'),
    max: type('number').describe('longest wait time in seconds'),
    min: type('number').describe('shortest wait time in seconds'),
    p95: type('number').describe('95th percentile of all the wait time(s)'),
  }).describe('client wait time right now'),
  id: type('string.uuid').describe('id of the zone'),
  map_id: type('string.uuid').describe('map_id of the zone'),
  name: type('string').describe('name of the zone'),
  'num_assets?': type('number.integer').describe('number of assets'),
  'num_clients?': type('number.integer').describe(
    'number of wifi clients (unconnected + connected)',
  ),
  num_sdkclients: type('number.integer').describe('number of sdk clients'),
  'sdkclients_waits?': type({
    avg: type('number').describe('average wait time in seconds'),
    max: type('number').describe('longest wait time in seconds'),
    min: type('number').describe('shortest wait time in seconds'),
    p95: type('number').describe('95th percentile of all the wait time(s)'),
  }).describe('sdkclient wait time right now'),
}).describe('Zone statistics')

export type StatsZoneSchema = typeof StatsZoneSchema.infer

export const StatsZoneDetailsSchema = type({
  'assets?': type('string[]').describe(
    'list of ble assets currently in the zone and when they entered',
  ),
  client_waits: type({
    avg: type('number.integer').describe('average wait time in seconds'),
    max: type('number.integer').describe('longest wait time in seconds'),
    min: type('number.integer').describe('shortest wait time in seconds'),
    p95: type('number.integer').describe('95th percentile of all the wait time(s)'),
  }).describe('client wait time right now'),
  'clients?': type('string[]').describe(
    'list of clients currently in the zone and when they entered',
  ),
  id: type('string.uuid').describe('id of the zone'),
  map_id: type('string.uuid').describe('map_id of the zone'),
  name: type('string').describe('name of the zone'),
  num_clients: 'number.integer',
  num_sdkclients: type('number.integer').describe('sdkclient wait time right now'),
  'sdkclients?': type('string[]').describe(
    'list of sdkclients currently in the zone and when they entered',
  ),
}).describe('Zone details statistics')

export type StatsZoneDetailsSchema = typeof StatsZoneDetailsSchema.infer

export const TemplateSchema = type({
  'applies?': type({
    'org_id?': type('string.uuid').describe(
      'org id, should be the same as the org, this shadows sitegroup_ids and site_ids',
    ),
    'site_ids?': type('string.uuid[]').describe('list of site ids'),
    'sitegroup_ids?': type('string.uuid[]').describe('list of sitegroup ids'),
  }).describe('where this template should be applied to, can be org_id, site_ids, sitegroup_ids'),
  'created_time?': 'number',
  'deviceprofile_ids?': type('string.uuid[]').describe('list of Device Profile ids'),
  'exceptions?': type({
    'site_ids?': type('string.uuid[]').describe('list of site ids'),
    'sitegroup_ids?': type('string.uuid[]').describe('list of sitegroup ids'),
  }).describe('where this template should not be applied to (takes precedence)'),
  'filter_by_deviceprofile?': type('boolean').describe(
    'whether to further filter by Device Profile',
  ),
  'id?': 'string.uuid',
  'modified_time?': 'number',
  name: 'string',
  'org_id?': 'string.uuid',
}).describe('Template')

export type TemplateSchema = typeof TemplateSchema.infer

export const TicketSchema = type({
  'case_number?': 'string',
  'comments?': type(
    type({
      'attachments?': type(
        type({ 'content_type?': 'string', 'content_url?': 'string', 'size?': 'number.integer' }),
      ).array(),
      author: 'string',
      comment: 'string',
      created_at: 'number.integer',
    }),
  ).array(),
  'created_at?': 'number.integer',
  'id?': 'string.uuid',
  'requester?': 'string',
  'requester_email?': type('string.email').describe('email of the requester'),
  'status?': type("'open' | 'pending' | 'solved' | 'closed'").describe(
    'Status open: ticket is open, Mist is working on it \n* pending: ticket is open and Requester attention is needed (e.g. Mist is asking for some more information) \n* solved: ticket is marked as solved / considered by Mist (requester can update it, causing it to re-open; or rate it) \n* closed: ticket is archived and cannot be changed',
  ),
  subject: 'string',
  type: type('string').describe('question (default) / bug / critical'),
  'updated_at?': 'number.integer',
}).describe('Support Ticket')

export type TicketSchema = typeof TicketSchema.infer

export const VbeaconSchema = type({
  'created_time?': 'number',
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  'major?': type('number.integer').describe('bluetooth tag major'),
  'map_id?': type('string.uuid').describe('map where the device belongs to'),
  'message?': type('string').describe(
    'a message that can be displayed when the sdkclient gets near the vbeacon',
  ),
  'minor?': type('number.integer').describe('bluetooth tag minor'),
  'modified_time?': 'number',
  'name?': type('string').describe('name / label of the device'),
  'org_id?': 'string.uuid',
  'power?': type('number.integer >= -30 & number.integer <= 100').describe(
    'required if `power_mode`==`custom`, -30 - 100, in dBm. For default power_mode, power = 4 dBm.',
  ),
  'power_mode?': type("'default' | 'custom'").describe('default / custom'),
  'site_id?': 'string.uuid',
  'url?': type('string').describe('URL to show, optional'),
  'uuid?': type('string.uuid').describe('bluetooth tag UUID'),
  'wayfinding_nodename?': type('string').describe(
    'the name to be used in wayfinding_path or wayfinding_grid blob',
  ),
  'x?': type('number').describe('x in pixel'),
  'y?': type('number').describe('y in pixel'),
}).describe('vBeacon')

export type VbeaconSchema = typeof VbeaconSchema.infer

export const VpnSchema = type({
  'created_time?': 'number.integer',
  'id?': 'string.uuid',
  'modified_time?': 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'org_id?': 'string.uuid',
  paths: type({
    '[string]': type({
      'bfd_profile?': "'broadband' | 'lte'",
      'ip?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('if different from the wan port'),
    }),
  }),
}).describe('')

export type VpnSchema = typeof VpnSchema.infer

export const WebhookSchema = type({
  'created_time?': 'number',
  'enabled?': type('boolean').describe('whether webhook is enabled'),
  'for_site?': 'boolean',
  'headers?': type(type({}))
    .or('null')
    .describe(
      'custom headers : the headers name and value must be string, total bytes of headers name and value must be less than 1000',
    ),
  'id?': 'string.uuid',
  'modified_time?': 'number',
  'name?': type('string | null').describe('name of the webhook'),
  'org_id?': 'string.uuid',
  'secret?': type('string | null').describe(
    'only if `type`=`http-post`\nwhen `secret` is provided, two HTTP headers will be added:\n  * X-Mist-Signature-v2: HMAC_SHA256(secret, body)\n  * X-Mist-Signature: HMAC_SHA1(secret, body)',
  ),
  'site_id?': 'string.uuid',
  'splunk_token?': type('string | null').describe(
    'splunk token (If splunk_token is not defined for a type Splunk webhook, it will not send, regardless if the webhook receiver is configured to accept it.)',
  ),
  'topics?': type(
    type.enumerated(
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
    ),
  )
    .array()
    .describe(
      'N.B. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/nac-sessions topics are supported.',
    ),
  'type?': type("'http-post' | 'splunk' | null").describe(
    'http-post (default) / splunk / google-pubsub / aws-sns',
  ),
  'url?': 'string | null',
  'verify_cert?': type('boolean').describe(
    'when url uses HTTPS, whether to verify the certificate',
  ),
})

export type WebhookSchema = typeof WebhookSchema.infer

export const WebhookAlarmsSchema = type({
  events: type(
    type(
      type({
        'aps?': 'string[]',
        'bssids?': 'string[]',
        'count?': type('number.integer').describe(
          'If present, represents number of events of given type occurred in current interval, default=1',
        ),
        'event_id?': type('string.uuid').describe('event id'),
        'for_site?': 'boolean',
        id: 'string.uuid',
        last_seen: 'number',
        org_id: type('string.uuid').describe('org id'),
        site_id: type('string.uuid').describe('site id'),
        'ssids?': 'string[]',
        timestamp: 'number.integer',
        type: type('string').describe('event type'),
        'update?': type('boolean').describe(
          'If presents, represents that this is an update to event with given id sent earlier. default=false',
        ),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of events'),
  topic: type('string').describe('topic subscribed to'),
}).describe(
  '**N.B.**: Fields like `aps`, `bssids`, `ssids` are event specific. They are relevant to this event type ( rogue-ap-detected). For a different event type, different fields may be sent. These don’t contain all affected entities and are representative samples of entities (capped at 10). For marvis action related events, we expose `details` to include more event specific details.\n\nEvents specific fields for other alarm event type can be found with API https://api.mist.com/api/v1/const/alarm_defs, under “fields” array of /alarm_defs response object.',
)

export type WebhookAlarmsSchema = typeof WebhookAlarmsSchema.infer

export const WebhookAssetRawSchema = type({
  events: type(
    type(
      type({
        asset_id: type('string.uuid').describe('asset id'),
        beam: type('number.integer').describe(
          'antenna index, from 1-8, clock-wise starting from the LED',
        ),
        device_id: type('string.uuid').describe('device where the asset reading is from'),
        'ibeacon_major?': type('number.integer').describe('iBeacon major'),
        'ibeacon_minor?': type('number.integer').describe('iBeacon minor'),
        'ibeacon_uuid?': type('string.uuid').describe('iBeacon UUID'),
        mac: type('string').describe('MAC of the beacon'),
        map_id: type('string.uuid').describe('map id'),
        mfg_company_id: type('number').describe('optional, BLE manufacturing company ID'),
        mfg_data: type('string').describe(
          'optional, BLE manufacturing data in hex byte-string format (ie: “112233AABBCC”)',
        ),
        rssi: type('number').describe('signal strength'),
        'service_data_data?': type('string').describe('optional, data from service data'),
        'service_data_last_rx_time?': type('number.integer').describe(
          'optional, last data transmit time from service data',
        ),
        'service_data_rx_cnt?': type('number.integer').describe(
          'optional, data transmit count from service data',
        ),
        'service_data_uuid?': type('string.uuid').describe('optional, UUID from service data'),
        'service_packets?': type(
          type({
            'service_data?': type('string').describe('ata from service data'),
            'service_uuid?': type('string').describe('UUID from service data'),
          }),
        )
          .array()
          .describe('list of service data packets heard from the asset/ beacon'),
        site_id: type('string.uuid').describe('site id'),
        timestamp: 'number',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of events'),
  topic: type('string').describe('topic subscribed to'),
}).describe('asset raw webhook')

export type WebhookAssetRawSchema = typeof WebhookAssetRawSchema.infer

export const WebhookAuditsSchema = type({
  events: type(
    type(
      type({
        admin_name: 'string',
        device_id: 'string.uuid',
        id: 'string.uuid',
        message: 'string',
        org_id: 'string.uuid',
        site_id: 'string.uuid',
        src_ip: 'string',
        timestamp: 'number',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  topic: 'string',
}).describe('audit webhook')

export type WebhookAuditsSchema = typeof WebhookAuditsSchema.infer

export const WebhookClientJoinSchema = type({
  events: type(
    type(
      type({
        ap: type('string').describe('mac address of the AP the client connected to'),
        ap_name: type('string').describe('user-friendly name of the AP the client connected to.'),
        band: type('string').describe('5GHz or 2.4GHz band'),
        bssid: 'string',
        connect: type('number.integer').describe('time when the user connects'),
        connect_float: type('number').describe(
          'floating point connect timestamp with millisecond precision',
        ),
        mac: type('string').describe('the client’s mac'),
        org_id: 'string.uuid',
        rssi: type('number').describe('RSSI when the client associated'),
        site_id: 'string.uuid',
        site_name: 'string',
        ssid: type('string').describe('ESSID'),
        timestamp: 'number',
        version: type('number').describe('schema version of this message'),
        wlan_id: 'string.uuid',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  topic: 'string',
}).describe('client join webhook')

export type WebhookClientJoinSchema = typeof WebhookClientJoinSchema.infer

export const WebhookClientSessionsSchema = type({
  events: type(
    type(
      type({
        ap: type('string').describe('mac address of the AP the client roamed or disconnected from'),
        ap_name: type('string').describe(
          'user-friendly name of the AP the client roamed or disconnected from.',
        ),
        band: type('string').describe('5GHz or 2.4GHz band'),
        bssid: 'string',
        client_family: type('string').describe('device family E.g. “Mac”, “iPhone”, “Apple watch”'),
        client_manufacture: type('string').describe('device manufacturer E.g. “Apple”'),
        client_model: type('string').describe('device model E.g. “8+”, “XS”'),
        client_os: type('string').describe(
          'device operating system E.g. “Mojave”, “Windows 10”, “Linux”',
        ),
        connect: type('number.integer').describe('time when the user connects'),
        connect_float: type('number').describe(
          'floating point connect timestamp with millisecond precision',
        ),
        disconnect: type('number.integer').describe('time when the user disconnects'),
        disconnect_float: type('number').describe(
          'floating point disconnect timestamp with millisecond precision',
        ),
        duration: type('number.integer').describe(
          'the duration of the roamed or complete session indicated by termination_reason field.',
        ),
        mac: type('string').describe('the client’s mac'),
        next_ap: type('string').describe('the AP the client has roamed to.'),
        org_id: 'string.uuid',
        rssi: type('number').describe('latest average RSSI before the user disconnects'),
        site_id: 'string.uuid',
        site_name: 'string',
        ssid: 'string',
        termination_reason: type('number.integer').describe(
          '1 disassociate - when the client disassociates. 2 inactive - when the client is timeout. 3 roamed - when the client is roamed between APs',
        ),
        timestamp: 'number',
        version: type('number').describe('schema version of this message'),
        wlan_id: 'string.uuid',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  topic: 'string',
}).describe('client session webhook')

export type WebhookClientSessionsSchema = typeof WebhookClientSessionsSchema.infer

export const WebhookDeviceEventsSchema = type({
  events: type(
    type(
      type({
        'ap?': type('string').describe('(will be deprecated soon; please use mac instead) ap mac'),
        'ap_name?': type('string').describe(
          '(will be deprecated soon; please use device_name instead) ap name',
        ),
        'audit_id?': type('string.uuid').describe('(optional) audit id'),
        device_name: type('string').describe('device name'),
        device_type: type("'ap' | 'switch' | 'gateway'").describe(
          'device type (ap/switch/gateway)',
        ),
        ev_type: type("'notice' | 'warn'").describe('(optional) event advisory (notice/warn)'),
        mac: type('string').describe('device mac'),
        org_id: type('string.uuid').describe('org id'),
        'reason?': type('string').describe('(optional) event reason'),
        'site_id?': type('string.uuid').describe('site id'),
        'site_name?': type('string').describe('site name'),
        'text?': type('string').describe('(optional) event description'),
        timestamp: type('number.integer').describe('time the event occurred e.g. 1565987313'),
        type: type('string').describe('event type'),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of events'),
  topic: type('string').describe('topic subscribed to'),
}).describe('device event  webhook')

export type WebhookDeviceEventsSchema = typeof WebhookDeviceEventsSchema.infer

export const WebhookDeviceUpdownsSchema = type({
  events: type(
    type(
      type({
        ap: 'string',
        ap_name: 'string',
        'for_site?': 'boolean',
        org_id: 'string.uuid',
        site_id: 'string.uuid',
        site_name: 'string',
        timestamp: 'number',
        type: 'string',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  topic: 'string',
}).describe('device up/down webhook')

export type WebhookDeviceUpdownsSchema = typeof WebhookDeviceUpdownsSchema.infer

export const WebhookDiscoveredRawRssiSchema = type({
  'events?': type(
    type({
      'ap_loc?': type('number[]').describe(
        'coordinates (if any) of reporting AP (updated once in 60s per client)',
      ),
      beam: type('number.integer').describe(
        'antenna index, from 1-8, clock-wise starting from the LED',
      ),
      device_id: type('string.uuid').describe('device id of the reporting AP'),
      'ibeacon_major?': 'number.integer',
      'ibeacon_minor?': 'number.integer',
      'ibeacon_uuid?': 'string.uuid',
      'is_asset?': 'boolean',
      mac: type('string').describe('MAC of the asset/ beacon'),
      map_id: 'string.uuid',
      'mfg_company_id?': type('string').describe('BLE manufacturing company ID'),
      'mfg_data?': type('string').describe(
        'BLE manufacturing data in hex byte-string format (ie: “112233AABBCC”)',
      ),
      org_id: 'string.uuid',
      rssi: type('number').describe('signal strength'),
      'service_packets?': type(
        type({ 'service_data?': 'string', 'service_uuid?': 'string.uuid' }),
      ).array(),
      site_id: 'string.uuid',
      'timestamp?': 'number.integer',
    }),
  ).array(),
  topic: 'string',
})

export type WebhookDiscoveredRawRssiSchema = typeof WebhookDiscoveredRawRssiSchema.infer

export const WebhookLocationSchema = type({
  events: type(
    type(
      type({
        'battery_voltage?': 'number.integer',
        'eddystone_uid_instance?': 'string',
        'eddystone_uid_namespace?': 'string',
        'eddystone_url_url?': 'string',
        'ibeacon_major?': 'number.integer',
        'ibeacon_minor?': 'number.integer',
        'ibeacon_uuid?': 'string.uuid',
        id: type('string.uuid').describe(
          'unique id of the client (a client would have different id for different org)',
        ),
        'mac?': 'string',
        map_id: type('string.uuid').describe('map id'),
        'mfg_company_id?': type('number.integer').describe(
          'optional, BLE manufacturing company ID',
        ),
        'mfg_data?': type('string').describe(
          'optional, BLE manufacturing data in hex byte-string format (ie "112233AABBCC")',
        ),
        'name?': type('string').describe('name of the client, may be empty'),
        site_id: 'string.uuid',
        timestamp: type('number.integer').describe('timestamp of the event, epoch'),
        type: 'string',
        'wifi_beacon_extended_info?': type(
          type({
            'frame_ctrl?': type('number.integer').describe('frame control field of 802.11 header'),
            'payload?': type('string').describe('Extended Info Payload associated with frame'),
            'seq_ctrl?': type('number.integer').describe('sequence control field of 802.11 header'),
          }),
        )
          .array()
          .describe(
            'optional, list of extended beacon info packets heard from the client, frame and sequence control included with the payload',
          ),
        x: type('number.integer').describe('x, in meter'),
        y: type('number.integer').describe('y, in meter'),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of events'),
  topic: type('string').describe('topic subscribed to'),
}).describe('location  webhook')

export type WebhookLocationSchema = typeof WebhookLocationSchema.infer

export const WebhookOccupancyAlertsSchema = type({
  events: type(
    type(
      type({
        'alert_events?': type(
          type(
            type({
              current_occupancy: 'number.integer',
              map_id: 'string.uuid',
              occupancy_limit: 'number.integer',
              org_id: 'string.uuid',
              timestamp: 'number',
              type: type("'COMPLIANCE-VIOLATION' | 'COMPLIANCE-OK'").describe(
                'event type (COMPLIANCE-VIOLATION / COMPLIANCE-OK)',
              ),
              zone_id: 'string.uuid',
              zone_name: 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'list of occupancy alerts for non-compliance zones within the site detected around the same time',
          ),
        'for_site?': 'boolean',
        site_id: 'string.uuid',
        site_name: 'string',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  topic: 'string',
}).describe('occupancy alert  webhook')

export type WebhookOccupancyAlertsSchema = typeof WebhookOccupancyAlertsSchema.infer

export const WebhookPingSchema = type({
  events: type(
    type(
      type({ id: 'string.uuid', name: 'string', site_id: 'string.uuid', timestamp: 'number' }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  topic: 'string',
}).describe('ping webhook')

export type WebhookPingSchema = typeof WebhookPingSchema.infer

export const WebhookSdkclientScanDataSchema = type({
  events: type(
    type(
      type({
        connection_ap: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('mac address of the AP the client is connected to'),
        connection_band: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('5GHz or 2.4GHz band, of the BSSID the client is connected to'),
        connection_bssid: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('BSSID of the AP the client is connected to'),
        connection_channel: type('number.integer').describe(
          'channel of the band the client is connected to',
        ),
        connection_rssi: type('number').describe('RSSI of the client’s connection to the AP/BSSID'),
        last_seen: type('number').describe('time client last seen with scan data'),
        mac: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('the client’s mac'),
        'scan_data?': type(
          type(
            type({
              ap: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe('mac address of the AP associated with the BSSID scanned'),
              band: type("'2.4' | '5'").describe(
                '5GHz or 2.4GHz band, associated with the BSSID scanned',
              ),
              bssid: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe('BSSID found during client’s background scan for wifi'),
              channel: type('number.integer').describe('channel of the band found in the scan'),
              rssi: type('number').describe('client’s RSSI relative to the BSSID scanned'),
              ssid: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe('ESSID containing the BSSID scanned'),
              timestamp: type('number').describe('time the scan of the particular BSSID occurred'),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        site_id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Site ID'),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  topic: "'sdkclient-scan-data'",
}).describe('')

export type WebhookSdkclientScanDataSchema = typeof WebhookSdkclientScanDataSchema.infer

export const WebhookZoneSchema = type({
  events: type(
    type(
      type({
        'asset_id?': type('string.uuid').describe('uuid of named asset'),
        id: type('string.uuid').describe('uuid of SDK-client'),
        'mac?': type('string').describe('mac address of wifi client or asset'),
        map_id: type('string.uuid').describe('map id'),
        'name?': type('string').describe('name of the client, may be empty'),
        site_id: type('string.uuid').describe('site id'),
        timestamp: type('number.integer').describe('timestamp of the event, epoch'),
        trigger: type("'enter' | 'exit'").describe('enter / exit'),
        type: 'string',
        zone_id: type('string.uuid').describe('zone id'),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('list of events'),
  topic: type('string').describe('topic subscribed to'),
}).describe('zone webhook')

export type WebhookZoneSchema = typeof WebhookZoneSchema.infer

export const WiredClientResponseSchema = type({
  'device_mac?': 'string[]',
  'device_mac_port?': type(
    type(
      type({
        'device_mac?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'ip?': 'string',
        'port_id?': 'string',
        'port_parent?': 'string',
        'start?': 'string',
        'vlan?': 'number.integer',
        'when?': 'string',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'ip?': 'string[]',
  'mac?': 'string',
  'org_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'port_id?': 'string[]',
  'site_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'timestamp?': 'number',
  'vlan?': 'number.integer[]',
}).describe('')

export type WiredClientResponseSchema = typeof WiredClientResponseSchema.infer

export const WlanPortalTemplateSchema = type({
  'accessCodeAlternateEmail?': type('string').describe('“Please provide valid alternate email”'),
  'alignment?': type('string').describe('defines alignment on portal. “left” is default.'),
  'authButtonAmazon?': type('string').describe('label for Amazon auth button'),
  'authButtonAzure?': type('string').describe('label for Azure auth button'),
  'authButtonEmail?': type('string').describe('label for Email auth button'),
  'authButtonFacebook?': type('string').describe('label for Facebook auth button'),
  'authButtonGoogle?': type('string').describe('label for Google auth button'),
  'authButtonMicrosoft?': type('string').describe('label for Microsoft auth button'),
  'authButtonPassphrase?': type('string').describe('label for passphrase auth button'),
  'authButtonSms?': type('string').describe('label for SMS auth button'),
  'authButtonSponsor?': type('string').describe('label for Sponsor auth button'),
  'authLabel?': type('string').describe('“Connect to WiFi with”'),
  'backLink?': type('string').describe('label of the link to go back to /logon'),
  'color?': type('string').describe('“#1074bc”'),
  'colorDark?': type('string').describe('“#0b5183”'),
  'colorLight?': type('string').describe('“#3589c6”'),
  'company?': type('boolean').describe('whether company field is required'),
  'companyError?': type('string').describe('error message when company not provided'),
  'companyLabel?': type('string').describe('label of company field'),
  'email?': type('boolean').describe('whether email field is required'),
  'emailAccessDomainError?': type('string').describe(
    'error message when a user has valid social login but doesn’t match specified email domains.',
  ),
  'emailCancel?': type('string').describe(
    'Label for cancel confirmation code submission using email auth',
  ),
  'emailCodeCancel?': 'string',
  'emailCodeError?': type('string').describe('“Please provide valid alternate email”'),
  'emailCodeFieldLabel?': type('string').describe('“Confirmation Code”'),
  'emailCodeMessage?': type('string').describe(
    '“Enter the access number that was sent to your email address.”',
  ),
  'emailCodeSubmit?': type('string').describe('“Sign In'),
  'emailCodeTitle?': type('string').describe('“Access Code”'),
  'emailError?': type('string').describe('error message when email not provided'),
  'emailFieldLabel?': type('string').describe('“Enter your email address”'),
  'emailLabel?': type('string').describe('label of email field'),
  'emailMessage?': type('string').describe(
    '“We will email you an authentication code which you can use to connect to the WiFi network.”',
  ),
  'emailSubmit?': type('string').describe(
    'Label for confirmation code submit button using email auth',
  ),
  'emailTitle?': type('string').describe('“Sign in with Email”'),
  'field1?': type('boolean').describe('whether to ask field1'),
  'field1Error?': type('string').describe('error message when field1 not provided'),
  'field1Label?': type('string').describe('label of field1'),
  'field1Required?': type('boolean').describe('whether field1 is required field'),
  'field2?': type('boolean').describe('whether to ask field2'),
  'field2Error?': type('string').describe('error message when field2 not provided'),
  'field2Label?': type('string').describe('label of field2'),
  'field2Required?': type('boolean').describe('whether field2 is required field'),
  'field3?': type('boolean').describe('whether to ask field3'),
  'field3Error?': type('string').describe('error message when field3 not provided'),
  'field3Label?': type('string').describe('label of field3'),
  'field3Required?': type('boolean').describe('whether field3 is required field'),
  'field4?': type('boolean').describe('whether to ask field4'),
  'field4Error?': type('string').describe('error message when field4 not provided'),
  'field4Label?': type('string').describe('label of field4'),
  'field4Required?': type('boolean').describe('whether field4 is required field'),
  'message?': type('string').describe('“Please enjoy the complimentary Wifi”'),
  'name?': type('boolean').describe('whether name field is required'),
  'nameError?': type('string').describe('error message when name not provided'),
  'nameLabel?': type('string').describe('label of name field'),
  'optout?': type('boolean').describe('whether to display “Do Not Store My Personal Information”'),
  'optoutLabel?': type('string').describe('label for “Do Not Store My Personal Information”'),
  pageTitle: type('string').describe('“Welcome”'),
  'passphraseCancel?': type('string').describe('“Cancel”'),
  'passphraseError?': type('string').describe('error message when invalid passphrase is provided'),
  'passphraseLabel?': type('string').describe('Passphrase'),
  'passphraseMessage?': type('string').describe('“Login using passphrase”'),
  'passphraseSubmit?': type('string').describe('“Sign in”'),
  'passphraseTitle?': type('string').describe('Title for passphrase details page'),
  'poweredBy?': type('boolean').describe('whether to show “Powered by Mist”'),
  'requiredFieldLabel?': type('string').describe('label to denote required field'),
  'signInLabel?': type('string').describe('label of the button to /signin'),
  'smsCarrierDefault?': type('string').describe('“Please Select”'),
  'smsCarrierError?': type('string').describe('“Please select a mobile carrier”'),
  'smsCarrierFieldLabel?': type('string').describe('label for mobile carrier drop-down list'),
  'smsCodeCancel?': type('string').describe('Label for cancel confirmation code submission'),
  'smsCodeError?': type('string').describe('error message when confirmation code is invalid'),
  'smsCodeFieldLabel?': type('string').describe('“Confirmation Code”'),
  'smsCodeMessage?': type('string').describe('“Enter the confirmation code”'),
  'smsCodeSubmit?': type('string').describe('Label for confirmation code submit button'),
  'smsCodeTitle?': type('string').describe('“Access Code”'),
  'smsCountryFieldLabel?': type('string').describe('“Country Code”'),
  'smsCountryFormat?': type('string').describe('“+1”'),
  'smsHaveAccessCode?': type('string').describe(
    'Label for checkbox to specify that the user has access code',
  ),
  'smsMessageFormat?': type('string').describe(
    'format of access code sms message. {{code}} and {{duration}} are place holders and should be retained as is.',
  ),
  'smsNumberCancel?': type('string').describe('label for canceling mobile details for SMS auth'),
  'smsNumberError?': type('string').describe('“Invalid Mobile Number”'),
  'smsNumberFieldLabel?': type('string').describe('label for field to provide mobile number'),
  'smsNumberFormat?': type('string').describe('“2125551212 (digits only)”'),
  'smsNumberMessage?': type('string').describe(
    '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
  ),
  'smsNumberSubmit?': type('string').describe('label for submit button for code generation'),
  'smsNumberTitle?': type('string').describe('Title for phone number details'),
  'smsUsernameFormat?': type('string').describe('“username”'),
  'smsValidityDuration?': type('number.integer').describe(
    'how long confirmation code should be considered valid (in minutes)',
  ),
  'sponsorBackLink?': type('string').describe('“Go back and edit request form”'),
  'sponsorCancel?': type('string').describe('“Cancel”'),
  'sponsorEmail?': type('string').describe('label for Sponsor Email'),
  'sponsorEmailError?': type('string').describe('“Please provide valid sponsor email”'),
  'sponsorEmailTemplate?': type('string').describe(
    'html template to replace/override default sponsor email template\n\nSponsor Email Template supports following template variables: \n * `approve_url`: Renders URL to approve the request; optionally &minutes=N query param can be appended to change the Authorization period of the guest, where N is a valid integer denoting number of minutes a guest remains authorized\n * `deny_url`: Renders URL to reject the request\n * `guest_email`: Renders Email ID of the guest\n * `guest_name`: Renders Name of the guest\n * `field1`: Renders value of the Custom Field 1\n * `field2`: Renders value of the Custom Field 2\n * `sponsor_link_validity_duration`: Renders validity time of the request (i.e. Approve/Deny URL)\n * `auth_expire_minutes`: Renders Wlan-level configured Guest Authorization Expiration time period (in minutes), If not configured then default (1 day in minutes)\n',
  ),
  'sponsorInfoApproved?': type('string').describe('“Your request was approved by”'),
  'sponsorInfoDenied?': type('string').describe('“Your request was denied by”'),
  'sponsorInfoPending?': type('string').describe('“Your notification has been sent to”'),
  'sponsorName?': type('string').describe('label for Sponsor Name'),
  'sponsorNameError?': type('string').describe('“Please provide sponsor’s name”'),
  'sponsorNotePending?': type('string').describe('“Please wait for them to acknowledge.”'),
  'sponsorRequestAccess?': type('string').describe(
    '‘submit button label request Wifi Access and notify sponsor about guest request',
  ),
  'sponsorSelectEmail?': type('string').describe('“Select Sponsor”'),
  'sponsorStatusApproved?': type('string').describe('text to display if sponsor approves request'),
  'sponsorStatusDenied?': type('string').describe('text to display when sponsor denies request'),
  'sponsorStatusPending?': type('string').describe('text to display if request is still pending'),
  'sponsorSubmit?': type('string').describe(
    'submit button label to notify sponsor about guest request',
  ),
  'sponsorsError?': type('string').describe('“Please select a sponsor”'),
  'sponsorsInfoApproved?': type('string').describe('“Your request was approved”'),
  'sponsorsInfoDenied?': type('string').describe('“Your request was denied”'),
  'sponsorsInfoPending?': type('string').describe(
    '“Your notification has been sent to the sponsors”',
  ),
  'tos?': 'boolean',
  'tosAcceptLabel?': type('string').describe('prefix of the label of the link to go to /tos'),
  'tosError?': type('string').describe('error message when tos not accepted'),
  'tosLink?': type('string').describe('label of the link to go to /tos'),
  'tosText?': type('string').describe('text of the Terms of Service'),
}).describe('portal template wlan settings')

export type WlanPortalTemplateSchema = typeof WlanPortalTemplateSchema.infer

export const WxlanRuleSchema = type({
  'action?': type("'allow' | 'block'").describe('type of action, allow / block'),
  'blocked_apps?': type('string[]').describe(
    'blocked apps (always blocking, ignoring action), the key of Get Application List',
  ),
  'created_time?': 'number',
  'dst_allow_wxtags?': type('string[]').describe(
    'tag list to indicate these tags are allowed access',
  ),
  'dst_deny_wxtags?': type('string[]').describe(
    'tag list to indicate these tags are blocked access',
  ),
  'enabled?': 'boolean',
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  'modified_time?': 'number',
  order: type('number').describe(
    'the order how rules would be looked up, > 0 and bigger order got matched first, -1 means LAST, uniqueness not checked',
  ),
  'org_id?': 'string.uuid',
  'site_id?': 'string.uuid',
  src_wxtags: type('string[]').describe('tag list to determine if this rule would match'),
}).describe('WXlan')

export type WxlanRuleSchema = typeof WxlanRuleSchema.infer

export const WxlanTagSchema = type({
  'created_time?': 'number',
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  'last_ips?': 'string[]',
  'mac?': 'string | null',
  'match?': type(
    "'ap_id' | 'app' | 'asset_mac' | 'client_mac' | 'hostname' | 'ip_range_subnet' | 'port' | 'radius_attr' | 'radius_group' | 'radius_username' | 'wlan_id' | 'psk_name' | 'psk_rule'",
  ).or('null'),
  'modified_time?': 'number',
  name: type('string').describe('The name'),
  'op?': "'in' | 'not_in'",
  'org_id?': 'string.uuid',
  'resource_mac?': 'string | null',
  'services?': 'string[]',
  'site_id?': 'string.uuid',
  'specs?': type(
    type({
      'port_range?': type('string').describe('matched dst port, "0" means any'),
      'protocol?': type('string').describe(
        'tcp / udp / icmp / gre / any / ":protocol_number", `protocol_number` is between 1-254',
      ),
      'subnets?': type('string[]').describe('matched dst subnet'),
    }),
  ).array(),
  'subnet?': 'string',
  type: "'match' | 'client' | 'resource' | 'subnet' | 'spec'",
  'values?': type('string[]').describe('list of values to match'),
}).describe(
  'WxLAN Tag\n* type:\n** client: created manually (e.g. on wireless client table, when they spot a device of interest, they can create an wxlan tag for it\n** resource: created automatically when we discover a network resource\n** subnet: create automatically when a subnet is discovered\n\n* match:\n** wlan_id, ap_id: values are a list of Wlan / Device ids\n** client_mac: values are a list of MAC addresses\n\n* radius_group: this is a smart tag that matches RADIUS-Filter-ID, Airespace-ACL-Name (VendorID=14179, VendorType=6) / Aruba-User-Role (VendorID=14823, VendorType=1)\n* radius_username: this matches the ATTR-User-Name(1)\n* radius_class: thie matches the ATTR-Class(25)\n* radius_attr: the values are [ “6=1”, “26=10.2.3.4” ], this support other RADIUS attributes where we know the type\n* radius_vendor: the values are [ “14179.10=1”, “14178.16=1.2.3.4” ], this matches vendor attributes and will be dynamically evaluated',
)

export type WxlanTagSchema = typeof WxlanTagSchema.infer

export const WxlanTunnelSchema = type({
  'created_time?': 'number',
  'dmvpn?': type({
    'enabled?': type('boolean').describe('whether DMVPN is enabled'),
    'holding_time?': type('number.integer').describe(
      'optional; the holding time for NHRP ‘registration requests’ and ‘resolution replies’ sent from the Mist AP (in seconds); default 600',
    ),
    'host_routes?': type('string[]').describe(
      'optional; list of IPv4 DMVPN peer host ip-addresses to which traffic is forwarded',
    ),
  }).describe('Dynamic Multipoint VPN configurations'),
  'for_mgmt?': type('boolean').describe(
    'determined during creation time and cannot be toggled. A management tunnel cannot be used by wxlan rule or by wlan',
  ),
  'for_site?': 'boolean',
  'hello_interval?': type('number.integer >= 1 & number.integer <= 300').describe(
    'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries.',
  ),
  'hello_retries?': 'number.integer >= 2 & number.integer <= 30',
  'hostname?': type('string').describe(
    'optional, overwrite the hostname in SCCRQ control message, default is “” or null, %H and %M can be used, which will be replace with corresponding values:\n* %H: name of the ap if provided (and will be stripped so it can be used for hostname) and fallbacks to MAC\n* %M: MAC (e.g. 5c5b350e0060)',
  ),
  'id?': 'string.uuid',
  'ipsec?': type({
    'enabled?': type('boolean').describe('whether ipsec is enabled, requires DMVPN be enabled'),
    psk: type('string').describe('ipsec pre-shared key'),
  }).describe('IPSec-related configurations; requires DMVPN be enabled'),
  'is_static?': type('boolean').describe(
    'whether it’s static/unmanaged (i.e. no control session). As the session configurations are not compatible, cannot be toggled.',
  ),
  'modified_time?': 'number',
  'mtu?': type('number.integer >= 0 & number.integer <= 1500').describe(
    '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
  ),
  name: type('string').describe('The name of the tunnel'),
  'org_id?': 'string.uuid',
  'peers?': type('string[]').describe('list of remote peers’ IP or hostname'),
  'router_id?': type('string').describe(
    'optional, overwrite the router-id in SCCRQ control message, default is “0” or null, can also be an IPv4 address',
  ),
  'secret?': type('string').describe('secret, ‘’ if no auth is used'),
  'sessions?': type(
    type(
      type({
        'ap_as_session_id?': type('string').describe(
          'if `use_ap_as_session_ids`==`true`, only apmac is supported right now. This is the name WLAN should use for wxtunnel_remote_id',
        ),
        'comment?': type('string').describe('optional, user-specified string for display purpose'),
        'enable_cookie?': 'boolean',
        'ethertype?': "'ethernet' | 'vlan'",
        'local_session_id?': type('number.integer >= 1 & number.integer <= 4294967295').describe(
          '1-4294967295',
        ),
        'pseudo_802.1ad_enabled?': type('boolean').describe(
          'optional. Enables the pseudo 802.1ad QinQ mode where the AP device drops the outer vlan tag (QinQ). This mode is useful when tunneling Mist AP’s to some aggregation routers.',
        ),
        'remote_id?': type('string').describe(
          'remote-id of the session, has to be unique in the same tunnel',
        ),
        'remote_session_id?': type('number.integer >= 1 & number.integer <= 4294967295').describe(
          '1-4294967295',
        ),
        'use_ap_as_session_ids?': type('boolean').describe(
          'whether to use AP (last 4 bytes of MAC currently) as session ids',
        ),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'sessions to be established with the tunnel. Has to be >= 1 in order for this tunnel to be useful. For management tunnel, it can only have 1',
    ),
  'site_id?': 'string.uuid',
  'udp_port?': type('number.integer').describe('udp port if `use_udp`==`true`'),
  'use_udp?': type('boolean').describe(
    'whether to use UDP instead of IP (proto=115, which is default of L2TPv3)',
  ),
}).describe('WxLAn Tunnel')

export type WxlanTunnelSchema = typeof WxlanTunnelSchema.infer

export const ZoneSchema = type({
  'created_time?': 'number',
  'for_site?': 'boolean',
  'id?': 'string.uuid',
  map_id: type('string.uuid').describe('map where this zone is defined'),
  'modified_time?': 'number',
  name: type('string').describe('The name of the zone'),
  'org_id?': 'string.uuid',
  'site_id?': 'string.uuid',
  vertices: type(
    type({ x: type('number').describe('x in pixel'), y: type('number').describe('y in pixel') }),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'vertices used to define an area. It’s assumed that the last point connects to the first point and forms an closed area',
    ),
}).describe('Zone')

export type ZoneSchema = typeof ZoneSchema.infer
