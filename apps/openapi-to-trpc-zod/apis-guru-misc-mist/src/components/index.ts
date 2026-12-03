import * as z from 'zod'

export const AssetOfInterestSchema = z
  .object({
    _checkpoint_prep: z.number().exactOptional(),
    _checkpoint_preparer: z.number().exactOptional(),
    _checkpoint_scan: z.number().exactOptional(),
    _id: z.string().min(1).exactOptional(),
    _timestamp: z.number().exactOptional(),
    _ttl: z.number().exactOptional(),
    ap_mac: z.string().min(1).exactOptional(),
    beam: z.number().exactOptional(),
    by: z.string().min(1).exactOptional(),
    curr_site: z.string().min(1).exactOptional(),
    device_name: z.string().exactOptional(),
    id: z.string().min(1).exactOptional(),
    last_seen: z.number().exactOptional(),
    mac: z.string().min(1).exactOptional(),
    manufacture: z.string().min(1).exactOptional(),
    map_id: z.string().min(1).exactOptional(),
    name: z.string().min(1).exactOptional(),
    rssi: z.number().exactOptional(),
  })
  .meta({ description: '' })

export type AssetOfInterestSchema = z.infer<typeof AssetOfInterestSchema>

export const InstallerDevicesSchema = z.object({
  deviceprofile_name: z.string().exactOptional(),
  for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
  height: z.number().exactOptional(),
  map_id: z.uuid().exactOptional(),
  name: z.string(),
  orientation: z.number().exactOptional(),
  replacing_mac: z
    .string()
    .meta({ description: 'Onlif this is to replace an existing device' })
    .exactOptional(),
  role: z.string().meta({ description: 'optional role for switch / gateway' }).exactOptional(),
  site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  site_name: z.string().exactOptional(),
  x: z.number().exactOptional(),
  y: z.number().exactOptional(),
})

export type InstallerDevicesSchema = z.infer<typeof InstallerDevicesSchema>

export const ModelArrayStringSchema = z.array(z.string()).meta({ description: 'Claim Code' })

export type ModelArrayStringSchema = z.infer<typeof ModelArrayStringSchema>

export const ModelMlSchema = z.record(
  z.string(),
  z.object({ int: z.int().exactOptional(), ple: z.int().exactOptional() }),
)

export type ModelMlSchema = z.infer<typeof ModelMlSchema>

export const ModelObjectDeviceIdSchema = z.object({ device_id: z.uuid() })

export type ModelObjectDeviceIdSchema = z.infer<typeof ModelObjectDeviceIdSchema>

export const ModelObjectEmailSchema = z.object({ email: z.email() })

export type ModelObjectEmailSchema = z.infer<typeof ModelObjectEmailSchema>

export const ModelObjectMacsArrayStringSchema = z.object({ macs: z.array(z.string()) })

export type ModelObjectMacsArrayStringSchema = z.infer<typeof ModelObjectMacsArrayStringSchema>

export const MspSchema = z.object({
  allow_mist: z.boolean().exactOptional(),
  created_time: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.uuid().exactOptional(),
  logo_url: z.string().meta({ description: 'For advanced tier (uMSPs) only' }).exactOptional(),
  name: z.string().exactOptional(),
  tier: z.enum(['base', 'advanced']).default('base').exactOptional(),
  url: z.string().meta({ description: 'For advanced tier (uMSPs) only' }).exactOptional(),
})

export type MspSchema = z.infer<typeof MspSchema>

export const OrgSiteSleWanResponseSchema = z
  .object({
    end: z.number(),
    interval: z.int(),
    limit: z.int(),
    page: z.int(),
    results: z
      .array(
        z.object({
          'application-health': z.number().exactOptional(),
          'gateway-health': z.number().exactOptional(),
          num_clients: z.number().exactOptional(),
          num_gateways: z.number().exactOptional(),
          site_id: z.uuid().min(1),
          'wan-link-health': z.number().exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    start: z.number(),
    total: z.int(),
  })
  .meta({ description: '' })

export type OrgSiteSleWanResponseSchema = z.infer<typeof OrgSiteSleWanResponseSchema>

export const OrgSiteSleWifiResponseSchema = z
  .object({
    end: z.number(),
    interval: z.int(),
    limit: z.int(),
    page: z.int(),
    results: z
      .array(
        z.object({
          'ap-availability': z.number().exactOptional(),
          'ap-health': z.number().exactOptional(),
          capacity: z.number().exactOptional(),
          coverage: z.number().exactOptional(),
          num_aps: z.number().exactOptional(),
          num_clients: z.number().exactOptional(),
          roaming: z.number().exactOptional(),
          site_id: z.uuid().min(1),
          'successful-connect': z.number().exactOptional(),
          throughput: z.number().exactOptional(),
          'time-to-connect': z.number().exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    start: z.number(),
    total: z.int(),
  })
  .meta({ description: '' })

export type OrgSiteSleWifiResponseSchema = z.infer<typeof OrgSiteSleWifiResponseSchema>

export const OrgSiteSleWiredResponseSchema = z
  .object({
    end: z.number(),
    interval: z.int(),
    limit: z.int(),
    page: z.int(),
    results: z
      .array(
        z.object({
          num_clients: z.number().exactOptional(),
          num_switches: z.number().exactOptional(),
          site_id: z.uuid().min(1),
          'switch-health': z.number().exactOptional(),
          'switch-stc': z.number().exactOptional(),
          'switch-throughput': z.number().exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    start: z.number(),
    total: z.int(),
  })
  .meta({ description: '' })

export type OrgSiteSleWiredResponseSchema = z.infer<typeof OrgSiteSleWiredResponseSchema>

export const AcctServerSchema = z
  .object({
    host: z.string().meta({ description: 'ip / hostname of RADIUS server' }),
    keywrap_enabled: z.boolean().exactOptional(),
    keywrap_format: z.string().exactOptional(),
    keywrap_kek: z.string().exactOptional(),
    keywrap_mack: z.string().exactOptional(),
    port: z.int().default(1813).meta({ description: 'Acct port of RADIUS server' }),
    secret: z.string().meta({ description: 'secret of RADIUS server' }),
  })
  .meta({ description: '' })

export type AcctServerSchema = z.infer<typeof AcctServerSchema>

export const PrivilegesSchema = z
  .object({
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    msp_id: z
      .uuid()
      .nullable()
      .meta({ description: 'id of the MSP (if the org belongs to an MSP)' })
      .exactOptional(),
    msp_logo_url: z
      .string()
      .meta({ description: 'logo of the MSP (if the MSP belongs to an Advanced tier)' })
      .exactOptional(),
    msp_name: z
      .string()
      .nullable()
      .meta({ description: 'name of the MSP (if the org belongs to an MSP)' })
      .exactOptional(),
    msp_url: z
      .string()
      .meta({ description: 'custom url of the MSP (if the MSP belongs to an Advanced tier)' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'name of the org/site/MSP depending on object scope' })
      .exactOptional(),
    org_id: z.uuid().nullable().meta({ description: 'id of the org' }).exactOptional(),
    org_name: z
      .string()
      .meta({ description: 'name of the org (for a site belonging to org)' })
      .exactOptional(),
    orggroup_ids: z
      .array(z.uuid())
      .meta({ description: 'list of orggroup ids (if the org belongs to an MSP)' })
      .exactOptional(),
    role: z
      .enum(['admin', 'write', 'read', 'helpdesk', 'installer'])
      .meta({ description: 'access permissions' }),
    scope: z
      .enum(['org', 'site', 'msp', 'orggroup'])
      .meta({
        description: 'list of privileges the admin has on the MSP / OrgGroups / Orgs / Sites',
      }),
    site_id: z.uuid().nullable().meta({ description: 'id of the site' }).exactOptional(),
    sitegroup_ids: z.array(z.uuid()).meta({ description: 'list of sitegroup ids' }).exactOptional(),
    views: z
      .array(z.string())
      .meta({
        description:
          'Custom roles restrict Org users to specific UI views. This is useful for limiting UI access of Org users.\n\nYou can invite a new user or update existing users in your Org to this custom role. For this, specify view along with role when assigning privileges.\n\nBelow are the list of supported UI views. Note that this is UI only feature\nCustom roles restrict Org users to specific UI views. This is useful for limiting UI access of Org users.\n\nYou can invite a new user or update existing users in your Org to this custom role. For this, specify `view` along with `role` when assigning privileges.\n\nBelow are the list of supported UI views. Note that this is UI only feature\n\n| UI View | Description |\n| --- | --- |\n| `reporting` | full access to all analytics tools |\n| `marketing` | can view analytics and location maps |\n| `location` | can view and manage location maps |\n| `security` | can view and manage WLAN, rogues and authentication |\n| `switch_admin` | can view and manage Switch ports |\n| `mxedge_admin` | can view and manage Mist edges and Mist tunnels |\n| `lobby_admin` | full access to Org and Site Pre-shared keys |',
      })
      .exactOptional(),
  })
  .meta({ description: 'Privilieges settings' })

export type PrivilegesSchema = z.infer<typeof PrivilegesSchema>

export const AdminSchema = z
  .object({
    admin_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    email: z.email(),
    enable_two_factor: z.boolean().meta({ readOnly: true }).exactOptional(),
    first_name: z
      .string()
      .meta({ description: 'for an invite, this is the original first name used' }),
    hours: z
      .int()
      .min(1)
      .max(168)
      .default(24)
      .meta({ description: 'how long the invite should be valid' })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: 'for an invite, this is the original last name used' }),
    oauth_google: z.boolean().meta({ readOnly: true }).exactOptional(),
    phone: z
      .string()
      .meta({ description: 'phone number (numbers only, including country code)' })
      .exactOptional(),
    phone2: z
      .string()
      .meta({ description: 'secondary phone number (numbers only, including country code)' })
      .exactOptional(),
    privileges: z
      .array(PrivilegesSchema)
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'list of privileges the admin has on the MSP / Orgs / OrgGroups',
        readOnly: true,
      })
      .exactOptional(),
    session_expiry: z.int().meta({ readOnly: true }).exactOptional(),
    tags: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
    two_factor_verified: z
      .boolean()
      .meta({ description: 'two factor status', readOnly: true })
      .exactOptional(),
    via_sso: z
      .string()
      .meta({
        description:
          'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Admin' })

export type AdminSchema = z.infer<typeof AdminSchema>

export const AlarmSchema = z
  .object({
    ack_admin_id: z
      .uuid()
      .meta({ description: 'UUID of the admin who acked the alarm' })
      .exactOptional(),
    ack_admin_name: z
      .string()
      .meta({ description: 'Name & Email ID of the admin who acked the alarm' })
      .exactOptional(),
    acked: z.boolean().meta({ description: 'Whether the alarm is acked or not' }).exactOptional(),
    acked_time: z
      .int()
      .meta({ description: 'Epoch (seconds) when the alarm was acked', readOnly: true })
      .exactOptional(),
    aps: z
      .array(z.string())
      .meta({
        description:
          'additional information: List of MACs of the APs e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
      })
      .exactOptional(),
    bssids: z.array(z.string()).meta({ description: 'List of BSSIDs' }).exactOptional(),
    count: z
      .int()
      .meta({ description: 'Number of incident within an alarm window', readOnly: true }),
    gateways: z
      .array(z.string())
      .meta({
        description:
          'additional information: List of MACs of the gateways e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
      })
      .exactOptional(),
    group: z.string().meta({ description: 'Group of the alarm' }),
    hostnames: z
      .array(z.string())
      .meta({
        description: 'additional information: List of Hostnames of the devices (AP/Switch/Gateway)',
      })
      .exactOptional(),
    id: z.uuid().meta({ description: 'UUID of the alarm', readOnly: true }),
    last_seen: z
      .int()
      .meta({ description: 'Epoch (seconds) of the last incident/alarm within an alarm window' }),
    note: z.string().meta({ description: 'Text describing the alarm' }).exactOptional(),
    org_id: z.uuid().meta({ description: 'UUID of the org' }).exactOptional(),
    severity: z.string().meta({ description: 'Severity of the alarm' }),
    site_id: z.uuid().meta({ description: 'UUID of the site', readOnly: true }).exactOptional(),
    ssids: z.array(z.string()).meta({ description: 'List of SSIDs' }).exactOptional(),
    switches: z
      .array(z.string())
      .meta({
        description:
          'additional information: List of MACs of the switches e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
      })
      .exactOptional(),
    timestamp: z
      .int()
      .meta({ description: 'Epoch (seconds) of the first incident/alarm', readOnly: true }),
    type: z.string().meta({ description: 'Key-name of the alarm type', readOnly: true }),
  })
  .meta({ description: 'additional information per alarm type    ' })

export type AlarmSchema = z.infer<typeof AlarmSchema>

export const DeliverySchema = z
  .object({
    additional_emails: z
      .array(z.string())
      .meta({ description: 'List of additional email string to deliver the alarms via emails' })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Whether to enable the alarm delivery via emails or not' }),
    to_org_admins: z
      .boolean()
      .meta({ description: 'Whether to deliver the alarms via emails to Org admins or not' })
      .exactOptional(),
    to_site_admins: z
      .boolean()
      .meta({ description: 'Whether to deliver the alarms via emails to Site admins or not' })
      .exactOptional(),
  })
  .meta({ description: 'Delivery object to configure the alarm delivery' })

export type DeliverySchema = z.infer<typeof DeliverySchema>

export const AlarmtemplateSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    delivery: DeliverySchema,
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Some string to name the alarm template' })
      .exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    rules: z
      .record(
        z.string(),
        z.object({
          delivery: DeliverySchema.exactOptional(),
          enabled: z.boolean().exactOptional(),
        }),
      )
      .meta({
        description:
          'Alarm Rules object to configure the individual alarm keys/types. Property key is the alarm name.',
      }),
  })
  .meta({ description: 'Alarm Template' })

export type AlarmtemplateSchema = z.infer<typeof AlarmtemplateSchema>

export const AnomalySchema = z
  .object({
    events: z.array(z.object({}).meta({ readOnly: true })).meta({ readOnly: true }),
    since: z.number().meta({ readOnly: true }).exactOptional(),
    sle_baseline: z.number().meta({ readOnly: true }),
    sle_deviation: z.number().meta({ readOnly: true }),
    timestamp: z.number().meta({ readOnly: true }),
  })
  .meta({ description: 'Anomaly' })

export type AnomalySchema = z.infer<typeof AnomalySchema>

export const ApAeroscoutSchema = z
  .object({
    enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to enable aeroscout config' })
      .exactOptional(),
    host: z
      .string()
      .nullable()
      .meta({ description: 'required if enabled, aeroscout server host' })
      .exactOptional(),
    locate_connected: z
      .boolean()
      .meta({
        description:
          'whether to enable the feature to allow wireless clients data received and sent to AES server for location calculation',
      })
      .exactOptional(),
  })
  .meta({ description: 'Aeroscout AP settings' })

export type ApAeroscoutSchema = z.infer<typeof ApAeroscoutSchema>

export const ApBleSchema = z
  .object({
    beacon_enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'whether Mist beacons is enabled' })
      .exactOptional(),
    beacon_rate: z
      .int()
      .meta({
        description: 'required if `beacon_rate_mode`==`custom`, 1-10, in number-beacons-per-second',
      })
      .exactOptional(),
    beacon_rate_mode: z.enum(['default', 'custom']).default('default').exactOptional(),
    beam_disabled: z
      .array(z.int())
      .meta({
        description:
          'list of AP BLE location beam numbers (1-8) which should be disabled at the AP and not transmit location information (where beam 1 is oriented at the top the AP, growing counter-clock-wise, with 9 being the omni BLE beam)',
      })
      .exactOptional(),
    eddystone_uid_adv_power: z
      .int()
      .min(-100)
      .max(20)
      .meta({
        description: 'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
      })
      .exactOptional(),
    eddystone_uid_beams: z.string().exactOptional(),
    eddystone_uid_enabled: z
      .boolean()
      .meta({
        description: 'only if `beacon_enabled`==`false`, Whether Eddystone-UID beacon is enabled',
      })
      .exactOptional(),
    eddystone_uid_freq_msec: z
      .int()
      .meta({ description: 'Frequency (msec) of data emmit by Eddystone-UID beacon' })
      .exactOptional(),
    eddystone_uid_instance: z
      .string()
      .meta({ description: 'Eddystone-UID instance for the device' })
      .exactOptional(),
    eddystone_uid_namespace: z
      .string()
      .meta({ description: 'Eddystone-UID namespace' })
      .exactOptional(),
    eddystone_url_adv_power: z
      .int()
      .meta({
        description: 'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
      })
      .exactOptional(),
    eddystone_url_beams: z.string().exactOptional(),
    eddystone_url_enabled: z
      .boolean()
      .meta({
        description: 'only if `beacon_enabled`==`false`, Whether Eddystone-URL beacon is enabled',
      })
      .exactOptional(),
    eddystone_url_freq_msec: z
      .int()
      .meta({ description: 'Frequency (msec) of data emmit by Eddystone-UID beacon' })
      .exactOptional(),
    eddystone_url_url: z
      .string()
      .meta({ description: 'URL pointed by Eddystone-URL beacon' })
      .exactOptional(),
    ibeacon_adv_power: z
      .int()
      .min(-100)
      .max(20)
      .meta({
        description: 'advertised TX Power, -100 to 20 (dBm), omit this attribute to use default',
      })
      .exactOptional(),
    ibeacon_beams: z.string().exactOptional(),
    ibeacon_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'can be enabled if `beacon_enabled`==`true`, whether to send iBeacon' })
      .exactOptional(),
    ibeacon_freq_msec: z
      .int()
      .meta({ description: 'Frequency (msec) of data emmit for iBeacon' })
      .exactOptional(),
    ibeacon_major: z.int().meta({ description: 'Major number for iBeacon' }).exactOptional(),
    ibeacon_minor: z.int().meta({ description: 'Minor number for iBeacon' }).exactOptional(),
    ibeacon_uuid: z
      .uuid()
      .meta({ description: 'optional, if not specified, the same UUID as the beacon will be used' })
      .exactOptional(),
    power: z
      .int()
      .min(1)
      .max(10)
      .default(9)
      .meta({ description: 'required if `power_mode`==`custom`' })
      .exactOptional(),
    power_mode: z.string().meta({ description: 'default / custom' }).exactOptional(),
  })
  .meta({ description: 'BLE AP settings' })

export type ApBleSchema = z.infer<typeof ApBleSchema>

export const ApClientBridgeSchema = z
  .object({
    auth: z
      .object({
        psk: z.string().min(1).exactOptional(),
        type: z
          .enum(['open', 'psk'])
          .default('psk')
          .meta({ description: 'wpa2-AES/CCMPp is assumed when `type`==`psk`' })
          .exactOptional(),
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description:
          'when acted as client bridge:\n* only 5G radio can be used\n* will not serve as AP on any radios',
      })
      .exactOptional(),
    ssid: z.string().min(1).exactOptional(),
  })
  .meta({ description: '' })

export type ApClientBridgeSchema = z.infer<typeof ApClientBridgeSchema>

export const ApIotOutputSchema = z
  .object({
    enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to enable a pin' })
      .exactOptional(),
    name: z.string().meta({ description: 'optional; descriptive pin name' }).exactOptional(),
    output: z
      .boolean()
      .meta({
        description:
          'whether the pin is configured as an output. DO and A1-A4 can be repurposed by changing',
      })
      .exactOptional(),
    pullup: z
      .enum(['internal', 'external', 'none'])
      .meta({
        description: 'the type of pull-up the pin uses (internal, external, none), default none',
      })
      .exactOptional(),
    value: z.int().meta({ description: 'output pin signal level, default 0' }).exactOptional(),
  })
  .meta({ description: 'IoT output AP settings' })

export type ApIotOutputSchema = z.infer<typeof ApIotOutputSchema>

export const ApIotInputSchema = z
  .object({
    enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to enable a pin' })
      .exactOptional(),
    name: z.string().meta({ description: 'optional; descriptive pin name' }).exactOptional(),
    pullup: z
      .enum(['internal', 'external', 'none'])
      .meta({
        description: 'the type of pull-up the pin uses (internal, external, none), default none',
      })
      .exactOptional(),
  })
  .meta({ description: 'IoT Input AP settings' })

export type ApIotInputSchema = z.infer<typeof ApIotInputSchema>

export const ApIotSchema = z
  .object({
    A1: ApIotOutputSchema.exactOptional(),
    A2: ApIotOutputSchema.exactOptional(),
    A3: ApIotOutputSchema.exactOptional(),
    A4: ApIotOutputSchema.exactOptional(),
    DI1: ApIotInputSchema.exactOptional(),
    DI2: ApIotInputSchema.exactOptional(),
    DO: ApIotOutputSchema.exactOptional(),
  })
  .meta({ description: 'IoT AP settings' })

export type ApIotSchema = z.infer<typeof ApIotSchema>

export const ApIpSchema = z
  .object({
    dns: z.array(z.string()).meta({ description: 'if `type`==`static`' }).exactOptional(),
    dns_suffix: z
      .array(z.string())
      .meta({ description: 'required if `type`==`static`' })
      .exactOptional(),
    gateway: z.ipv4().meta({ description: 'required if `type`==`static`' }).exactOptional(),
    gateway6: z.ipv6().exactOptional(),
    ip: z.ipv4().meta({ description: 'required if `type`==`static`' }).exactOptional(),
    ip6: z.ipv6().exactOptional(),
    mtu: z.int().exactOptional(),
    netmask: z.ipv4().meta({ description: 'required if `type`==`static`' }).exactOptional(),
    netmask6: z.ipv6().exactOptional(),
    type: z
      .enum(['static', 'dhcp'])
      .meta({ description: 'static / dhcp (default)' })
      .exactOptional(),
    type6: z.enum(['static', 'dhcp']).exactOptional(),
    vlan_id: z
      .int()
      .default(1)
      .meta({ description: 'management vlan id, default is 1 (untagged)' })
      .exactOptional(),
  })
  .meta({ description: 'IP AP settings' })

export type ApIpSchema = z.infer<typeof ApIpSchema>

export const ApLedSchema = z
  .object({ brightness: z.int().exactOptional(), enabled: z.boolean().exactOptional() })
  .meta({ description: 'LED AP settings' })

export type ApLedSchema = z.infer<typeof ApLedSchema>

export const ApMeshSchema = z
  .object({
    enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'whether mesh is enabled on this AP' })
      .exactOptional(),
    group: z
      .int()
      .nullable()
      .meta({
        description:
          'mesh group, base AP(s) will only allow remote AP(s) in the same mesh group to join, 1-9, optional',
      })
      .exactOptional(),
    role: z.enum(['base', 'remote']).meta({ description: 'base / remote' }).exactOptional(),
  })
  .meta({ description: 'Mesh AP settings' })

export type ApMeshSchema = z.infer<typeof ApMeshSchema>

export const AuthServerSchema = z
  .object({
    host: z.string().meta({ description: 'ip / hostname of RADIUS server' }),
    keywrap_enabled: z.boolean().exactOptional(),
    keywrap_format: z.string().exactOptional(),
    keywrap_kek: z.string().exactOptional(),
    keywrap_mack: z.string().exactOptional(),
    port: z.int().default(1812).meta({ description: 'Auth port of RADIUS server' }),
    secret: z.string().meta({ description: 'secret of RADIUS server' }),
  })
  .meta({ description: 'Authentication Server' })

export type AuthServerSchema = z.infer<typeof AuthServerSchema>

export const JunosRadiusConfigSchema = z
  .object({
    acct_interim_interval: z
      .int()
      .min(0)
      .max(65535)
      .default(0)
      .meta({
        description:
          'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
      })
      .exactOptional(),
    acct_servers: z
      .array(AcctServerSchema)
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    auth_servers: z
      .array(AuthServerSchema)
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    auth_servers_retries: z
      .int()
      .default(3)
      .meta({ description: 'radius auth session retries' })
      .exactOptional(),
    auth_servers_timeout: z
      .int()
      .default(5)
      .meta({ description: 'radius auth session timeout' })
      .exactOptional(),
    coa_enabled: z.boolean().default(false).exactOptional(),
    coa_port: z.int().default(3799).exactOptional(),
    network: z
      .string()
      .meta({
        description:
          "use `network`or `source_ip`\nwhich network the RADIUS server resides, if there's static IP for this network, we'd use it as source-ip",
      })
      .exactOptional(),
    source_ip: z.string().meta({ description: 'use `network`or `source_ip`' }).exactOptional(),
  })
  .meta({ description: 'Junos Radius config' })

export type JunosRadiusConfigSchema = z.infer<typeof JunosRadiusConfigSchema>

export const RadsecSchema = z
  .object({
    enabled: z.boolean().exactOptional(),
    idle_timeout: z.int().exactOptional(),
    mxcluster_ids: z
      .array(z.uuid())
      .meta({
        description:
          'To use Org mxedges when this WLAN does not use mxtunnel, specify their mxcluster_ids.\nOrg mxedge(s) identified by mxcluster_ids',
      })
      .exactOptional(),
    server_name: z
      .string()
      .meta({
        description:
          'name of the server to verify (against the cacerts in Org Setting). Only if not Mist Edge.',
      })
      .exactOptional(),
    servers: z
      .array(z.object({ host: z.string().exactOptional(), port: z.int().exactOptional() }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of Radsec Servers. Only if not Mist Edge.' })
      .exactOptional(),
    use_mxedge: z.boolean().meta({ description: 'use mxedge(s) as radsecproxy' }).exactOptional(),
    use_site_mxedge: z
      .boolean()
      .default(false)
      .meta({ description: 'To use Site mxedges when this WLAN does not use mxtunnel' })
      .exactOptional(),
  })
  .meta({ description: 'Radsec settings' })

export type RadsecSchema = z.infer<typeof RadsecSchema>

export const ApPortConfigSchema = z
  .object({
    additional_vlan_ids: z
      .array(z.int())
      .meta({ description: 'additional VLAN IDs, only valid in mesh base mode' })
      .exactOptional(),
    disabled: z.boolean().exactOptional(),
    dynamic_vlan: z
      .object({
        default_vlan_id: z.int().exactOptional(),
        enabled: z.boolean().exactOptional(),
        type: z.string().exactOptional(),
        vlans: z.record(z.string(), z.string()).exactOptional(),
      })
      .meta({ description: 'optional dynamic vlan' })
      .exactOptional(),
    enable_mac_auth: z.boolean().meta({ description: '' }).exactOptional(),
    forwarding: z
      .enum(['all', 'limited', 'wxtunnel', 'mxtunnel', 'site_mxedge'])
      .default('all')
      .exactOptional(),
    mx_tunnel_id: z
      .uuid()
      .meta({ description: 'if `forwarding`==`mxtunnel`, vlan_ids comes from mxtunnel' })
      .exactOptional(),
    mxtunnel_name: z
      .string()
      .meta({
        description:
          'if `forwarding`==`site_mxedge`, vlan_ids comes from site_mxedge (`mxtunnels` under site setting)',
      })
      .exactOptional(),
    port_auth: z
      .enum(['none', 'dot1x'])
      .default('none')
      .meta({ description: 'When doing port auth' })
      .exactOptional(),
    port_vlan_id: z.int().meta({ description: 'if `forwrding`==`limited`' }).exactOptional(),
    radius_config: JunosRadiusConfigSchema.exactOptional(),
    radsec: RadsecSchema.exactOptional(),
    vlan_id: z
      .int()
      .meta({
        description:
          'optional to specify the vlan id for a tunnel if forwarding is for `wxtunnel`, `mxtunnel` or `site_mxedge`.\n* if vlan_id is not specified then it will use first one in vlan_ids[] of the mxtunnel.\n* if forwarding == site_mxedge, vlan_ids comes from site_mxedge (`mxtunnels` under site setting)',
      })
      .exactOptional(),
    vland_ids: z.array(z.int()).meta({ description: 'if `forwrding`==`limited`' }).exactOptional(),
    wxtunnel_id: z
      .string()
      .meta({
        description: 'if `forwarding`==`wxtunnel`, the port is bridged to the vlan of the session',
      })
      .exactOptional(),
    wxtunnel_remote_id: z
      .string()
      .meta({
        description: 'if `forwarding`==`wxtunnel`, the port is bridged to the vlan of the session',
      })
      .exactOptional(),
  })
  .meta({ description: '' })

export type ApPortConfigSchema = z.infer<typeof ApPortConfigSchema>

export const ApRadioBandSchema = z
  .object({
    allow_rrm_disable: z.boolean().exactOptional(),
    ant_gain: z.int().nullable().exactOptional(),
    antenna_mode: z
      .enum(['default', '1x1', '2x2', '3x3', '4x4'])
      .default('default')
      .exactOptional(),
    bandwidth: z
      .union([z.literal(20), z.literal(40), z.literal(80)])
      .meta({
        description:
          'channel width for the band, 20 / 40 / 80 / 160, 80 is only applicable for band_5 and 160 is only for band_6, ignored if channel is 0',
      })
      .exactOptional(),
    channel: z
      .int()
      .nullable()
      .meta({
        description: 'For Device. (primary) channel for the band, 0 means using the Site Setting',
      })
      .exactOptional(),
    channels: z
      .array(z.int())
      .nullable()
      .meta({ description: 'For RFTemplates. List of channels, null or empty array means auto' })
      .exactOptional(),
    disabled: z.boolean().meta({ description: 'whether to disable the radio' }).exactOptional(),
    power: z
      .int()
      .nullable()
      .meta({ description: 'TX power of the radio. For Devices, 0 mean using the Site Setting' })
      .exactOptional(),
    power_max: z
      .int()
      .nullable()
      .meta({
        description:
          'when power=0, max tx power to use, HW-specific values will be used if not set',
      })
      .exactOptional(),
    power_min: z
      .int()
      .nullable()
      .meta({
        description:
          'when power=0, min tx power to use, HW-specific values will be used if not set',
      })
      .exactOptional(),
    preamble: z.enum(['short', 'long', 'auto']).default('short').exactOptional(),
    usage: z
      .enum(['24', '5', 'rrm'])
      .default('24')
      .meta({ description: 'for band_24 radio' })
      .exactOptional(),
  })
  .meta({ description: 'Radio Band AP settings' })

export type ApRadioBandSchema = z.infer<typeof ApRadioBandSchema>

export const ApRadioSchema = z
  .object({
    allow_rrm_disable: z.boolean().default(false).exactOptional(),
    ant_gain_24: z
      .int()
      .meta({ description: 'antenna gain for 2.4G - for models with external antenna only' })
      .exactOptional(),
    ant_gain_5: z
      .int()
      .meta({ description: 'antenna gain for 5G - for models with external antenna only' })
      .exactOptional(),
    ant_gain_6: z
      .int()
      .meta({ description: 'antenna gain for 6G - for models with external antenna only' })
      .exactOptional(),
    antenna_mode: z
      .enum(['default', '1x1', '2x2', '3x3', '4x4'])
      .default('default')
      .exactOptional(),
    band_24: ApRadioBandSchema.exactOptional(),
    band_24_usage: z
      .enum(['24', '5', 'auto'])
      .default('24')
      .meta({
        description:
          'if `band_24_usage`==`5`, by default, band_5 properties is used, if specific channel/bandwidth/power/... is desired, use the "band_5_on_24_radio"',
      })
      .exactOptional(),
    band_5: ApRadioBandSchema.exactOptional(),
    band_5_on_24_radio: ApRadioBandSchema.exactOptional(),
    band_6: ApRadioBandSchema.exactOptional(),
    scanning_enabled: z
      .boolean()
      .meta({ description: 'whether scanning radio is enabled' })
      .exactOptional(),
  })
  .meta({ description: 'Radio AP settings' })

export type ApRadioSchema = z.infer<typeof ApRadioSchema>

export const ApSwitchSettingSchema = z.object({
  additional_vlan_ids: z
    .array(z.int())
    .meta({ description: 'additional VLAN IDs, only valid in mesh base mode' })
    .exactOptional(),
  enable_vlan: z.boolean().exactOptional(),
  port_vlan_id: z
    .xor([z.int(), z.string()])
    .meta({ description: 'native VLAN id, optional' })
    .exactOptional(),
  vlan_ids: z.array(z.int()).meta({ description: 'list of VLAN ids this' }).exactOptional(),
})

export type ApSwitchSettingSchema = z.infer<typeof ApSwitchSettingSchema>

export const ApSwitchSchema = z
  .object({
    enabled: z.boolean().default(false).exactOptional(),
    eth0: ApSwitchSettingSchema.exactOptional(),
    eth1: ApSwitchSettingSchema.exactOptional(),
    eth2: ApSwitchSettingSchema.exactOptional(),
    eth3: ApSwitchSettingSchema.exactOptional(),
    module: ApSwitchSettingSchema.exactOptional(),
    wds: ApSwitchSettingSchema.exactOptional(),
  })
  .meta({
    description: 'for people who want to fully control the vlans (advanced)',
    deprecated: true,
  })

export type ApSwitchSchema = z.infer<typeof ApSwitchSchema>

export const ApUsbSchema = z
  .object({
    cacert: z
      .string()
      .nullable()
      .meta({ description: 'only if `type`==`imagotag`' })
      .exactOptional(),
    channel: z
      .int()
      .meta({
        description:
          'only if `type`==`imagotag`\nchannel selection, not needed by default, required for manual channel override only',
      })
      .exactOptional(),
    enabled: z.boolean().meta({ description: 'whether to enable any usb config' }).exactOptional(),
    host: z.string().meta({ description: 'only if `type`==`imagotag`' }).exactOptional(),
    port: z.int().default(0).meta({ description: 'only if `type`==`imagotag`' }).exactOptional(),
    type: z
      .enum(['imagotag', 'solum', 'hanshow'])
      .meta({ description: 'usb config type' })
      .exactOptional(),
    verify_cert: z
      .boolean()
      .meta({ description: 'only if `type`==`imagotag`, whether to turn on SSL verification' })
      .exactOptional(),
    vlan_id: z
      .int()
      .default(1)
      .meta({ description: 'only if `type`==`solum` or `type`==`hanshow`' })
      .exactOptional(),
  })
  .meta({ description: 'USB AP settings' })

export type ApUsbSchema = z.infer<typeof ApUsbSchema>

export const ApitokenSchema = z
  .object({
    created_by: z
      .string()
      .nullable()
      .meta({
        description: 'for Org token only. email of the token creator / null if creator is deleted',
      })
      .exactOptional(),
    created_time: z.int().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    key: z.string().meta({ readOnly: true }).exactOptional(),
    last_used: z.int().nullable().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'name of the token' }).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    privileges: z
      .array(PrivilegesSchema)
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'list of privileges the token has on the orgs/sites' })
      .exactOptional(),
  })
  .meta({ description: 'API Token' })

export type ApitokenSchema = z.infer<typeof ApitokenSchema>

export const AptemplateSchema = z
  .object({
    ap_matching: z.object({
      enabled: z.boolean().exactOptional(),
      rules: z
        .array(
          z.object({
            match_model: z.string().min(1).exactOptional(),
            name: z.string().min(1).exactOptional(),
            port_config: z
              .record(z.string(), ApPortConfigSchema)
              .meta({ description: 'The property key is the interface(s) name (e.g. "eth1,eth2")' })
              .exactOptional(),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
    }),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    wifi: z
      .object({
        cisco_enabled: z.boolean().exactOptional(),
        disable_11k: z.boolean().default(false).exactOptional(),
        disable_radios_when_power_constrained: z.boolean().exactOptional(),
        enable_arp_spoof: z.boolean().exactOptional(),
        enable_shared_radio_scanning: z.boolean().default(false).exactOptional(),
        enabled: z.boolean().default(true).exactOptional(),
        locate_connected: z.boolean().default(false).exactOptional(),
        locate_unconnected: z.boolean().default(false).exactOptional(),
        mesh_allow_dfs: z.boolean().default(false).exactOptional(),
        mesh_enable_crm: z.boolean().exactOptional(),
        mesh_enabled: z.boolean().exactOptional(),
        proxy_arp: z.boolean().default(false).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: '' })

export type AptemplateSchema = z.infer<typeof AptemplateSchema>

export const AssetSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    mac: z.string().meta({ description: 'bluetooth MAC' }),
    map_id: z.uuid().exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'name / label of the device' }),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    tag_id: z.uuid().exactOptional(),
  })
  .meta({ description: 'Asset' })

export type AssetSchema = z.infer<typeof AssetSchema>

export const AssetFilterSchema = z
  .object({
    ap_mac: z.string().exactOptional(),
    beam: z.int().exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    disasbled: z
      .boolean()
      .meta({ description: 'whether the asset filter is disabled' })
      .exactOptional(),
    eddystone_uid_namespace: z
      .string()
      .meta({
        description: 'eddystone uid namespace used to filter assets',
        examples: ['2818e3868dec25629ede'],
      })
      .exactOptional(),
    eddystone_url: z
      .string()
      .meta({
        description: 'eddystone url used to filter assets',
        examples: ['https://www.abc.com'],
      })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    ibeacon_major: z
      .int()
      .meta({ description: 'ibeacon major value used to filter assets', examples: [13] })
      .exactOptional(),
    ibeacon_uuid: z
      .uuid()
      .meta({
        description: 'ibeacon uuid used to filter assets',
        examples: ['f3f17139-704a-f03a-2786-0400279e37c3'],
      })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    mfg_company_id: z
      .int()
      .meta({
        description: 'ble manufacturing-specific company-id used to filter assets',
        examples: [935],
      })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ examples: ['Visitor Tags'] }),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    rssi: z.int().exactOptional(),
    service_uuid: z
      .uuid()
      .meta({
        description: 'ble service data uuid used to filter assets',
        examples: ['0000fe6a-0000-1000-8000-0030459b3cfb'],
      })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Asset Filter' })

export type AssetFilterSchema = z.infer<typeof AssetFilterSchema>

export const AutoPreemptionSchema = z
  .object({
    day_of_week: z.enum(['any', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']).exactOptional(),
    enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'whether auto preemption should happen' })
      .exactOptional(),
    time_of_day: z
      .string()
      .default('any')
      .meta({ description: 'any / HH:MM (24-hour format)' })
      .exactOptional(),
  })
  .meta({ description: 'schedule to preempt ap’s which are not connected to preferred peer' })

export type AutoPreemptionSchema = z.infer<typeof AutoPreemptionSchema>

export const BeaconSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    eddystone_instance: z
      .string()
      .meta({ description: 'Eddystone-UID instance (6 bytes) in hexstring format' })
      .exactOptional(),
    eddystone_namespace: z
      .string()
      .meta({ description: 'Eddystone-UID namespace (10 bytes) in hexstring format' })
      .exactOptional(),
    eddystone_url: z.string().meta({ description: 'Eddystone-URL url' }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    ibeacon_major: z.int().meta({ description: 'bluetooth tag major' }).exactOptional(),
    ibeacon_minor: z.int().meta({ description: 'bluetooth tag minor' }).exactOptional(),
    ibeacon_uuid: z.uuid().meta({ description: 'bluetooth tag UUID' }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    mac: z
      .string()
      .meta({
        description: 'optiona, MAC of the beacon, currently used only to identify battery voltage',
      })
      .exactOptional(),
    map_id: z.uuid().meta({ description: 'map where the device belongs to' }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'name / label of the device' }).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    power: z.int().min(-12).max(100).default(-12).meta({ description: 'in dBm' }).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    type: z
      .enum(['ibeacon', 'eddystone-uid', 'eddystone-url'])
      .default('eddystone-uid')
      .exactOptional(),
    x: z.number().meta({ description: 'x in pixel' }).exactOptional(),
    y: z.number().meta({ description: 'y in pixel' }).exactOptional(),
  })
  .meta({ description: 'Beacon' })

export type BeaconSchema = z.infer<typeof BeaconSchema>

export const CaptureSchema = z
  .union([
    z
      .object({
        ap_mac: z.string().nullable().exactOptional(),
        client_mac: z
          .string()
          .nullable()
          .meta({ description: 'client mac, required if `type`==`client`; optional otherwise' })
          .exactOptional(),
        duration: z
          .int()
          .max(86400)
          .default(600)
          .meta({ description: 'duration of the capture, in seconds' })
          .exactOptional(),
        includes_mcast: z.boolean().exactOptional(),
        max_pkt_len: z.int().max(2048).default(128).exactOptional(),
        num_packets: z
          .int()
          .default(1024)
          .meta({
            description:
              'number of packets to capture, 0 for unlimited, default is 1024 for client-capture',
          })
          .exactOptional(),
        ssid: z
          .string()
          .nullable()
          .meta({ description: 'optional filter by ssid' })
          .exactOptional(),
        type: z.literal('client').default('client').meta({ description: 'client' }),
      })
      .meta({ description: 'Initiate a Client Packet Capture' }),
    z
      .object({
        ap_mac: z.string().nullable().exactOptional(),
        client_mac: z
          .string()
          .nullable()
          .meta({ description: 'client mac, required if `type`==`client`; optional otherwise' })
          .exactOptional(),
        duration: z
          .int()
          .max(86400)
          .default(600)
          .meta({ description: 'duration of the capture, in seconds' })
          .exactOptional(),
        includes_mcast: z.boolean().exactOptional(),
        max_pkt_len: z.int().max(2048).default(128).exactOptional(),
        num_packets: z
          .int()
          .default(100)
          .meta({ description: 'number of packets to capture, 0 for unlimited' })
          .exactOptional(),
        ssid: z
          .string()
          .nullable()
          .meta({ description: 'optional filter by ssid' })
          .exactOptional(),
        type: z.literal('new_assoc').default('new_assoc').meta({ description: 'new-assoc' }),
      })
      .meta({ description: 'Initiate a packet Capture for New Wireless Client Associations' }),
    z
      .object({
        ap_mac: z.string().nullable().exactOptional(),
        duration: z
          .int()
          .max(86400)
          .default(600)
          .meta({ description: 'duration of the capture, in seconds' })
          .exactOptional(),
        format: z
          .enum(['pcap', 'string'])
          .default('pcap')
          .meta({ description: 'pcap format' })
          .exactOptional(),
        max_pkt_len: z
          .int()
          .max(2048)
          .default(128)
          .meta({ description: 'max_len of each packet to capture' })
          .exactOptional(),
        num_packets: z
          .int()
          .default(1024)
          .meta({ description: 'number of packets to capture, 0 for unlimited' })
          .exactOptional(),
        tcpdump_expression: z.string().meta({ description: 'tcpdump expression' }).exactOptional(),
        type: z.literal('wired').default('wired').meta({ description: 'wired' }),
      })
      .meta({ description: 'Initiate a Wired Packet Capture' }),
    z
      .object({
        ap_mac: z.string().nullable().exactOptional(),
        band: z.enum(['24', '5', '6', '24,5,6']).default('24').exactOptional(),
        duration: z
          .int()
          .max(86400)
          .default(600)
          .meta({ description: 'duration of the cpture, in seconds' })
          .exactOptional(),
        format: z
          .enum(['pcap', 'string'])
          .default('pcap')
          .meta({ description: 'pcap format' })
          .exactOptional(),
        max_pkt_len: z
          .int()
          .max(2048)
          .default(128)
          .meta({ description: 'max_len of each packet to capture' })
          .exactOptional(),
        num_packets: z
          .int()
          .default(1024)
          .meta({ description: 'number of packets to capture, 0 for unlimited' })
          .exactOptional(),
        ssid: z.string().exactOptional(),
        type: z.literal('wlan').default('wlan').meta({ description: 'wlan' }),
        wlan_id: z.uuid().meta({ description: 'WLAN ID' }).exactOptional(),
      })
      .meta({ description: 'Initiate a WLAN Packet Capture' }),
    z
      .object({
        ap_mac: z.string().nullable().exactOptional(),
        band: z
          .enum(['24', '5', '6', '24,5,6'])
          .default('24')
          .meta({ description: 'only used for radiotap' })
          .exactOptional(),
        client_mac: z.string().nullable().exactOptional(),
        duration: z
          .int()
          .max(86400)
          .default(600)
          .meta({ description: 'duration of the cpture, in seconds' })
          .exactOptional(),
        format: z.enum(['pcap', 'stream']).default('pcap').exactOptional(),
        max_pkt_len: z
          .int()
          .max(2048)
          .default(128)
          .meta({ description: 'max_len of each packet to capture' })
          .exactOptional(),
        num_packets: z
          .int()
          .min(0)
          .default(1024)
          .meta({ description: 'number of packets to capture, 0 for unlimited' })
          .exactOptional(),
        radiotap_tcpdump_expression: z
          .string()
          .meta({
            description: 'tcpdump expression for radiotap interface (802.11 + radio headers)',
          })
          .exactOptional(),
        ssid: z.string().nullable().exactOptional(),
        tcpdump_expression: z
          .string()
          .meta({ description: 'tcpdump expression common for wired,radiotap' })
          .exactOptional(),
        type: z
          .literal('radiotap,wired')
          .default('radiotap,wired')
          .meta({ description: 'radiotap,wired', examples: ['radiotap,wired'] }),
        wired_tcpdump_expression: z
          .string()
          .meta({ description: 'tcpdump expression for wired' })
          .exactOptional(),
        wireless_tcpdump_expression: z
          .string()
          .meta({ description: 'tcpdump expression for radiotap interface (802.11)' })
          .exactOptional(),
        wlan_id: z
          .string()
          .meta({ description: 'wlan id associated with the respective ssid.' })
          .exactOptional(),
      })
      .meta({ description: 'Initiate a Radiotap Packet Capture and Wired Packet Capture' }),
    z
      .object({
        ap_mac: z.string().nullable().exactOptional(),
        band: z.enum(['24', '5', '6', '24,5,6']).default('24').exactOptional(),
        client_mac: z.string().nullable().exactOptional(),
        duration: z
          .int()
          .max(86400)
          .default(600)
          .meta({ description: 'duration of the cpture, in seconds' })
          .exactOptional(),
        format: z.enum(['pcap', 'stream']).default('pcap').exactOptional(),
        max_pkt_len: z
          .int()
          .max(2048)
          .default(128)
          .meta({ description: 'max_len of each packet to capture' })
          .exactOptional(),
        num_packets: z
          .int()
          .min(0)
          .default(1024)
          .meta({ description: 'number of packets to capture, 0 for unlimited' })
          .exactOptional(),
        ssid: z.string().exactOptional(),
        tcpdump_expression: z
          .string()
          .meta({ description: 'tcpdump expression specific to radiotap' })
          .exactOptional(),
        type: z
          .literal('radiotap')
          .default('radiotap')
          .meta({ description: 'radiotap', examples: ['radiotap'] }),
        wlan_id: z
          .string()
          .meta({ description: 'wlan id associated with the respective ssid.' })
          .exactOptional(),
      })
      .meta({ description: 'Initiate a Radiotap Packet Capture' }),
    z.object({
      duration: z
        .int()
        .min(0)
        .max(86400)
        .default(600)
        .meta({ description: 'duration of the cpture, in seconds', examples: [600] })
        .exactOptional(),
      format: z
        .enum(['stream', 'pcap'])
        .default('pcap')
        .meta({ examples: ['stream'] })
        .exactOptional(),
      gateways: z
        .record(
          z.string(),
          z.object({
            ports: z
              .record(
                z.string(),
                z.object({
                  tcpdump_expression: z
                    .string()
                    .meta({ description: 'tcpdump expression per port' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Property key is the port ID' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of SSRs. Property key is the SSR MAC' })
        .exactOptional(),
      max_pkt_len: z
        .int()
        .min(0)
        .max(2048)
        .default(128)
        .meta({ description: 'max_len of each packet to capture', examples: [1500] })
        .exactOptional(),
      num_packets: z
        .int()
        .min(0)
        .default(1024)
        .meta({ description: 'number of packets to capture, 0 for unlimited' })
        .exactOptional(),
      type: z
        .literal('gateway')
        .default('gateway')
        .meta({ examples: ['gateway'] }),
    }),
    z.object({
      ap_mac: z.string().nullable().meta({ description: 'filter by ap_mac' }).exactOptional(),
      band: z
        .enum(['24', '5', '6'])
        .default('24')
        .meta({ description: 'Only Single value allowed' })
        .exactOptional(),
      channel: z
        .string()
        .meta({ description: 'specify the channel value where scan PCAP has to be started' })
        .exactOptional(),
      client_mac: z.string().meta({ description: 'filter by client mac' }).exactOptional(),
      duration: z
        .int()
        .min(0)
        .max(86400)
        .default(600)
        .meta({ description: 'duration of the capture, in seconds' })
        .exactOptional(),
      format: z.enum(['pcap', 'stream']).default('pcap').exactOptional(),
      max_pkt_len: z
        .int()
        .min(128)
        .max(2048)
        .default(512)
        .meta({ description: 'max_len of each packet to capture' })
        .exactOptional(),
      num_packets: z
        .int()
        .default(1024)
        .meta({ description: 'number of packets to capture, 0 for unlimited' })
        .exactOptional(),
      tcpdump_expression: z
        .string()
        .meta({
          description:
            'tcpdump expression, port specific if specified under ports dict, otherwise applicable across ports if specified at top level of payload. Port specific value overrides top level value when both exist.',
        })
        .exactOptional(),
      type: z.string().default('scan'),
      width: z
        .string()
        .meta({ description: 'specify the bandwidth value with respect to the channel.' })
        .exactOptional(),
    }),
    z.object({
      duration: z
        .int()
        .min(0)
        .max(86400)
        .default(600)
        .meta({ description: 'duration of the capture, in seconds' })
        .exactOptional(),
      format: z.enum(['pcap', 'stream']).default('pcap').exactOptional(),
      max_pkt_len: z
        .int()
        .min(128)
        .max(2048)
        .default(512)
        .meta({ description: 'max_len of each packet to capture' })
        .exactOptional(),
      num_packets: z
        .int()
        .default(1024)
        .meta({ description: 'number of packets to capture, 0 for unlimited' })
        .exactOptional(),
      switches: z
        .record(
          z.string(),
          z.object({
            ports: z
              .record(z.string(), z.object({}).nullable())
              .meta({ description: 'Property key is the interface name' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Property key is the switch mac' })
        .exactOptional(),
      tcpdump_expression: z
        .string()
        .meta({
          description:
            'tcpdump expression, port specific if specified under ports dict, otherwise applicable across ports if specified at top level of payload. Port specific value overrides top level value when both exist.',
        })
        .exactOptional(),
      type: z.literal('switch').exactOptional(),
    }),
  ])
  .meta({ description: '' })

export type CaptureSchema = z.infer<typeof CaptureSchema>

export const CoaServerSchema = z
  .object({
    disable_event_timestamp_check: z.boolean(),
    enabled: z.boolean(),
    ip: z.ipv4(),
    port: z.string(),
    secret: z.string(),
  })
  .meta({ description: 'CoA Server' })

export type CoaServerSchema = z.infer<typeof CoaServerSchema>

export const ConstDeviceApSchema = z
  .object({
    ap_type: z.string().exactOptional(),
    band24: z
      .object({
        max_clients: z.int().exactOptional(),
        max_power: z.int().exactOptional(),
        min_power: z.int().exactOptional(),
      })
      .exactOptional(),
    band5: z
      .object({
        max_clients: z.int().exactOptional(),
        max_power: z.int().exactOptional(),
        min_power: z.int().exactOptional(),
      })
      .exactOptional(),
    band6: z
      .object({
        max_clients: z.int().exactOptional(),
        max_power: z.int().exactOptional(),
        min_power: z.int().exactOptional(),
      })
      .exactOptional(),
    ce_dfs_ok: z.boolean().exactOptional(),
    cisco_pace: z.boolean().exactOptional(),
    description: z.string().exactOptional(),
    disallowed_channels: z
      .record(
        z.string(),
        z
          .record(z.string(), z.array(z.int()))
          .meta({ description: 'Property key is the RF band (e.g. "band5")' }),
      )
      .meta({ description: 'Property key is a list of country codes (e.g. "GB, DE")' })
      .exactOptional(),
    display: z.string().exactOptional(),
    extio: z
      .record(
        z.string(),
        z.object({
          default_dir: z.enum(['IN', 'OUT']).exactOptional(),
          input: z.boolean().exactOptional(),
          output: z.boolean().exactOptional(),
        }),
      )
      .meta({ description: 'Property key is the GPIO port name (e.g. "D0", "A1")' })
      .exactOptional(),
    fcc_dfs_ok: z.boolean().exactOptional(),
    has_11ax: z.boolean().exactOptional(),
    has_compass: z.boolean().exactOptional(),
    has_ext_ant: z.boolean().exactOptional(),
    has_extio: z.boolean().exactOptional(),
    has_height: z.boolean().exactOptional(),
    has_module_port: z.boolean().exactOptional(),
    has_poe_out: z.boolean().exactOptional(),
    has_scanning_radio: z.boolean().exactOptional(),
    has_selectable_radio: z.boolean().exactOptional(),
    has_usb: z.boolean().exactOptional(),
    has_vble: z.boolean().exactOptional(),
    has_wifi_band24: z.boolean().exactOptional(),
    has_wifi_band5: z.boolean().exactOptional(),
    has_wifi_band6: z.boolean().exactOptional(),
    max_poe_out: z.int().exactOptional(),
    max_wlans: z.int().exactOptional(),
    model: z.string().exactOptional(),
    other_dfs_ok: z.boolean().exactOptional(),
    outdoor: z.boolean().exactOptional(),
    radios: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Property key is the radio number (e.g. r0, r1, ...). Property value is the RF band (e.g. "24", "5", ...)',
      })
      .exactOptional(),
    shared_scanning_radio: z.boolean().exactOptional(),
    type: z.literal('ap').exactOptional(),
    unmanaged: z.boolean().exactOptional(),
    vble: z
      .object({
        beacon_rate: z.int().exactOptional(),
        beams: z.int().exactOptional(),
        power: z.int().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: '' })

export type ConstDeviceApSchema = z.infer<typeof ConstDeviceApSchema>

export const ConstDeviceGatewaySchema = z.object({
  defaults: z
    .record(
      z.string(),
      z.string().meta({ description: 'list of interfaces names (e.g. "ge-0/0/3,ge-1/0/3")' }),
    )
    .meta({
      description: 'Object Key is the interface type name (e.g. "lan_ports", "wan_ports", ...)',
    })
    .exactOptional(),
  description: z.string().exactOptional(),
  experimental: z.boolean().default(false).exactOptional(),
  fans_pluggable: z.boolean().default(true).exactOptional(),
  ha_node0_fpc: z.int().exactOptional(),
  ha_node1_fpc: z.int().exactOptional(),
  has_bgp: z.boolean().default(false).exactOptional(),
  has_fxp0: z.boolean().default(true).exactOptional(),
  has_ha_control: z.boolean().default(false).exactOptional(),
  has_ha_data: z.boolean().default(false).exactOptional(),
  has_irb: z.boolean().default(false).exactOptional(),
  has_poe_out: z.boolean().default(true).exactOptional(),
  has_snapshot: z.boolean().default(true).exactOptional(),
  irb_disabled_by_default: z.boolean().default(false).exactOptional(),
  model: z.string().exactOptional(),
  number_fans: z.int().exactOptional(),
  oc_device: z.boolean().default(false).exactOptional(),
  pic: z
    .record(
      z.string(),
      z.string().meta({ description: 'list of type and number of ports (e.g. "mge*8, ge*16")' }),
    )
    .meta({ description: 'Object Key is the PIC number' })
    .exactOptional(),
  ports: z
    .object({
      display: z.string().exactOptional(),
      pci_address: z.string().exactOptional(),
      speed: z.int().exactOptional(),
    })
    .meta({ description: 'Object Key is the interface name (e.g. "ge-0/0/1", ...)' })
    .exactOptional(),
  sub_required: z.string().exactOptional(),
  t128_device: z.boolean().default(false).exactOptional(),
  type: z.literal('gateway').exactOptional(),
})

export type ConstDeviceGatewaySchema = z.infer<typeof ConstDeviceGatewaySchema>

export const ConstDeviceSwitchSchema = z.object({
  alias: z.string().exactOptional(),
  defaults: z.object({ _ports: z.string().exactOptional() }).exactOptional(),
  description: z.string().exactOptional(),
  display: z.string().exactOptional(),
  evolved_os: z.boolean().default(false).exactOptional(),
  evpn_ri_type: z.string().exactOptional(),
  experimental: z.boolean().default(false).exactOptional(),
  fans_pluggable: z.boolean().default(false).exactOptional(),
  has_bgp: z.boolean().default(false).exactOptional(),
  has_ets: z.boolean().default(false).exactOptional(),
  has_evpn: z.boolean().default(false).exactOptional(),
  has_irb: z.boolean().default(false).exactOptional(),
  has_poe_out: z.boolean().default(false).exactOptional(),
  has_snapshot: z.boolean().default(true).exactOptional(),
  has_vc: z.boolean().default(true).exactOptional(),
  model: z.string().exactOptional(),
  modular: z.boolean().default(false).exactOptional(),
  no_shaping_rate: z.boolean().default(false).exactOptional(),
  number_fans: z.int().exactOptional(),
  oc_device: z.boolean().default(false).exactOptional(),
  oob_interface: z.string().exactOptional(),
  packet_action_drop_only: z.boolean().default(false).exactOptional(),
  pic: z
    .record(
      z.string(),
      z.string().meta({ description: 'list of type and number of ports (e.g. "mge*8, ge*16")' }),
    )
    .meta({ description: 'Object Key is the PIC number' })
    .exactOptional(),
  sub_required: z.string().exactOptional(),
  type: z.literal('switch').exactOptional(),
})

export type ConstDeviceSwitchSchema = z.infer<typeof ConstDeviceSwitchSchema>

export const ConstDeviceUnknownSchema = z.object({
  ap_type: z.string().exactOptional(),
  description: z.string().exactOptional(),
  display: z.string().exactOptional(),
  has_extio: z.boolean().exactOptional(),
  has_vble: z.boolean().exactOptional(),
  has_wifi_band24: z.boolean().exactOptional(),
  has_wifi_band5: z.boolean().exactOptional(),
  model: z.string().exactOptional(),
  unmanaged: z.boolean().exactOptional(),
})

export type ConstDeviceUnknownSchema = z.infer<typeof ConstDeviceUnknownSchema>

export const CurdUiSettingsSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }),
    defaultScopeId: z.string().exactOptional(),
    defaultScopeType: z.string().exactOptional(),
    defaultTimeRange: z
      .object({
        end: z.int().exactOptional(),
        endDate: z.string().exactOptional(),
        interval: z.string().exactOptional(),
        name: z.string().exactOptional(),
        shortName: z.string().exactOptional(),
        start: z.int().exactOptional(),
        usePreset: z.boolean().exactOptional(),
      })
      .exactOptional(),
    description: z.string(),
    for_site: z.boolean().meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    isCustomDataboard: z.boolean().exactOptional(),
    isScopeLinked: z.boolean().exactOptional(),
    isTimeRangeLinked: z.boolean().exactOptional(),
    modified_time: z.number().meta({ readOnly: true }),
    name: z.string().exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }),
    purpose: z.string(),
    site_id: z.uuid().meta({ readOnly: true }),
    tiles: z
      .array(
        z.object({
          chartBand: z.string().exactOptional(),
          chartColor: z.string().exactOptional(),
          chartDirection: z.string().exactOptional(),
          chartRankBy: z.string().exactOptional(),
          chartType: z.string().exactOptional(),
          colspan: z.int().exactOptional(),
          column: z.int().exactOptional(),
          hideEmptyRows: z.boolean().exactOptional(),
          id: z.string().exactOptional(),
          metric: z.object({ apiName: z.string().exactOptional() }).exactOptional(),
          name: z.string().exactOptional(),
          row: z.int().exactOptional(),
          rowspan: z.int().exactOptional(),
          scopeId: z.string().exactOptional(),
          scopeType: z.string().exactOptional(),
          sortedColumns: z.any().exactOptional(),
          timeRange: z
            .object({
              end: z.number().exactOptional(),
              endDate: z.string().exactOptional(),
              interval: z.string().exactOptional(),
              name: z.string().exactOptional(),
              shortName: z.string().exactOptional(),
              start: z.int().exactOptional(),
              usePreset: z.boolean().exactOptional(),
            })
            .exactOptional(),
          trendType: z.string().exactOptional(),
          vizType: z.string().exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'CURD UI Settings' })

export type CurdUiSettingsSchema = z.infer<typeof CurdUiSettingsSchema>

export const DeviceApSchema = z
  .object({
    aeroscout: ApAeroscoutSchema.exactOptional(),
    ble_config: ApBleSchema.exactOptional(),
    centrak: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
    client_bridge: ApClientBridgeSchema.exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    deviceprofile_id: z.uuid().nullable().exactOptional(),
    disable_eth1: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable eth1 port' })
      .exactOptional(),
    disable_eth2: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable eth2 port' })
      .exactOptional(),
    disable_eth3: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable eth3 port' })
      .exactOptional(),
    disable_module: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable module port' })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    height: z.number().meta({ description: 'height, in meters, optional' }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    image1_url: z.string().nullable().exactOptional(),
    image2_url: z.string().nullable().exactOptional(),
    image3_url: z.string().nullable().exactOptional(),
    iot_config: ApIotSchema.exactOptional(),
    ip_config: ApIpSchema.exactOptional(),
    led: ApLedSchema.exactOptional(),
    locked: z
      .boolean()
      .meta({ description: 'whether this map is considered locked down' })
      .exactOptional(),
    map_id: z.uuid().meta({ description: 'map where the device belongs to' }).exactOptional(),
    mesh: ApMeshSchema.exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().exactOptional(),
    notes: z.string().meta({ description: 'any notes about this AP' }).exactOptional(),
    ntp_servers: z.array(z.string()).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    orientation: z
      .number()
      .min(0)
      .max(359)
      .meta({ description: 'orientation, 0-359, in degrees, up is 0, right is 90.' })
      .exactOptional(),
    poe_passthrough: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
      })
      .exactOptional(),
    port_config: z
      .record(z.string(), ApPortConfigSchema)
      .meta({
        description:
          'eth0 is allowed in mesh relay mode, otherwise eth0 is not allowed here. \nThe property key is the interface(s) name (e.g. "eth1" or"eth1,eth2")',
      })
      .exactOptional(),
    pwr_config: z
      .object({
        base: z
          .number()
          .default(0)
          .meta({
            description: 'additional power to request during negotiating with PSE over PoE, in mW',
          })
          .exactOptional(),
        prefer_usb_over_wifi: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to enable power out to peripheral, meanwhile will reduce power to wifi (only for AP45 at power mode)',
          })
          .exactOptional(),
      })
      .meta({ description: 'power related configs' })
      .exactOptional(),
    radio_config: ApRadioSchema.exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    uplink_port_config: z
      .object({
        dot1x: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Whether to do 802.1x against uplink switch. When enaled, AP cert will be used to do EAP-TLS and the Org's CA Cert has to be provisioned at the switch",
          })
          .exactOptional(),
      })
      .exactOptional(),
    usb_config: ApUsbSchema.exactOptional(),
    vars: z
      .object({})
      .meta({
        description:
          'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
      })
      .exactOptional(),
    x: z.number().meta({ description: 'x in pixel' }).exactOptional(),
    y: z.number().meta({ description: 'y in pixel' }).exactOptional(),
  })
  .meta({ description: 'AP' })

export type DeviceApSchema = z.infer<typeof DeviceApSchema>

export const JunosDhcpdSchema = z
  .looseObject({ enabled: z.boolean().exactOptional() })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['enabled'].includes(key) ||
        z
          .object({
            dns_servers: z
              .array(z.string())
              .meta({
                description:
                  'if `type`==`local` - optional, if not defined, system one will be used',
              })
              .exactOptional(),
            dns_suffix: z
              .array(z.string())
              .meta({
                description:
                  'if `type`==`local` - optional, if not defined, system one will be used',
              })
              .exactOptional(),
            fixed_bindings: z
              .record(
                z.string(),
                z.object({ ip: z.string().exactOptional(), name: z.string().exactOptional() }),
              )
              .meta({ description: 'The property key is the MAC Address' })
              .exactOptional(),
            gateway: z
              .string()
              .meta({
                description: 'if `type`==`local` - optional, `ip` will be used if not provided',
              })
              .exactOptional(),
            ip_end: z.string().meta({ description: 'if `type`==`local`' }).exactOptional(),
            ip_start: z.string().meta({ description: 'if `type`==`local`' }).exactOptional(),
            options: z
              .record(
                z.string(),
                z.object({
                  type: z
                    .enum(['string', 'boolean', 'ip', 'hex', 'int16', 'int32', 'uint16', 'uint32'])
                    .exactOptional(),
                  value: z.string().exactOptional(),
                }),
              )
              .meta({ description: 'Property key is the DHCP option number' })
              .exactOptional(),
            servers: z
              .array(z.string())
              .meta({ description: 'if `type`==`relay`' })
              .exactOptional(),
            type: z
              .enum(['local', 'relay'])
              .default('local')
              .meta({ description: 'DHCP Server (local) or DHCP Relay (relay)' })
              .exactOptional(),
            vendor_encapulated: z
              .record(
                z.string(),
                z.object({
                  type: z
                    .enum(['string', 'boolean', 'ip', 'hex', 'int16', 'int32', 'uint16', 'uint32'])
                    .exactOptional(),
                  value: z.string().exactOptional(),
                }),
              )
              .meta({
                description:
                  'Property key is <enterprise number>:<sub option code>, with\n* enterprise number: 1-65535  (https://www.iana.org/assignments/enterprise-numbers/enterprise-numbers)\n* sub option code: 1-255, sub-option code',
              })
              .exactOptional(),
          })
          .safeParse(value).success,
    ),
  )
  .meta({ description: 'if DHCP Server/Relay is intended. The property key is the network name' })

export type JunosDhcpdSchema = z.infer<typeof JunosDhcpdSchema>

export const JunosIpConfigSchema = z
  .object({
    dns: z.array(z.string()).exactOptional(),
    dns_suffix: z.array(z.string()).exactOptional(),
    gateway: z.string().exactOptional(),
    ip: z.string().exactOptional(),
    netmask: z
      .string()
      .meta({ description: 'used only if `subnet` is not specified in `networks`' })
      .exactOptional(),
    network: z
      .string()
      .meta({
        description:
          'the network where this mgmt IP reside, this will be used as default network for outbound-ssh, dns, ntp, dns, tacplus, radius, syslog, snmp',
      })
      .exactOptional(),
    type: z.enum(['static', 'dynamic']).default('dynamic').exactOptional(),
    use_mgmt_vrf: z
      .boolean()
      .default(false)
      .meta({ description: 'for host-out traffic (NTP/TACPLUS/RADIUS/SYSLOG/SNMP)' })
      .exactOptional(),
  })
  .meta({ description: 'Junos IP Config' })

export type JunosIpConfigSchema = z.infer<typeof JunosIpConfigSchema>

export const JunosOobIpConfigSchema = z
  .looseObject({
    dns: z.array(z.string()).exactOptional(),
    dns_suffix: z.array(z.string()).exactOptional(),
    gateway: z.string().exactOptional(),
    ip: z.string().exactOptional(),
    netmask: z
      .string()
      .meta({ description: 'used only if `subnet` is not specified in `networks`' })
      .exactOptional(),
    network: z
      .string()
      .meta({ description: 'optional, the network to be used for mgmt' })
      .exactOptional(),
    type: z.enum(['static', 'dynamic']).default('dynamic').exactOptional(),
    use_mgmt_vrf: z
      .boolean()
      .default(false)
      .meta({
        description:
          'if supported on the platform. If enabled, DNS will be using this routing-instance, too',
      })
      .exactOptional(),
    use_mgmt_vrf_for_host_out: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to use `mgmt_junos` for host-out traffic (NTP/TACPLUS/RADIUS/SYSLOG/SNMP), if alternative service is desired',
      })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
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
        z
          .object({
            ip: z.string().exactOptional(),
            netmask: z
              .string()
              .meta({ description: 'used only if `subnet` is not specified in `networks`' })
              .exactOptional(),
            network: z
              .string()
              .meta({ description: 'optional, the network to be used for mgmt' })
              .exactOptional(),
            type: z.enum(['static', 'dynamic']).default('dynamic').exactOptional(),
          })
          .meta({
            description:
              '- If HA configuration: key parameter will be nodeX (eg: node1)\n- If there are 2 routing engines, re1 mgmt IP has to be set separately (if desired): key parameter = `re1`',
          })
          .safeParse(value).success,
    ),
  )
  .meta({ description: 'Junos out-of-band (vme/em0/fxp0) IP config' })

export type JunosOobIpConfigSchema = z.infer<typeof JunosOobIpConfigSchema>

export const JunosIpConfigGatewaySchema = z
  .object({
    dns: z
      .array(z.string())
      .meta({ description: 'except for out-of-band interface (vme/em0/fxp0)' })
      .exactOptional(),
    dns_suffix: z
      .array(z.string())
      .meta({ description: 'except for out-of-band interface (vme/em0/fxp0)' })
      .exactOptional(),
    gateway: z
      .string()
      .meta({ description: 'except for out-of-band interface (vme/em0/fxp0)' })
      .exactOptional(),
    ip: z.string().exactOptional(),
    netmask: z
      .string()
      .meta({ description: 'used only if `subnet` is not specified in `networks`' })
      .exactOptional(),
    network: z
      .string()
      .meta({ description: 'optional, the network to be used for mgmt' })
      .exactOptional(),
    poser_password: z.string().meta({ description: 'if `type`==`pppoe`' }).exactOptional(),
    ppoe_username: z.string().meta({ description: 'if `type`==`pppoe`' }).exactOptional(),
    pppoe_auth: z
      .enum(['none', 'chap', 'pap'])
      .default('none')
      .meta({ description: 'if `type`==`pppoe`' })
      .exactOptional(),
    type: z.enum(['dhcp', 'static', 'ppoe']).default('dhcp').exactOptional(),
  })
  .meta({ description: 'Junos IP Config' })

export type JunosIpConfigGatewaySchema = z.infer<typeof JunosIpConfigGatewaySchema>

export const JunosPortConfigGatewaySchema = z
  .object({
    description: z.string().exactOptional(),
    disable_autoneg: z.boolean().default(false).exactOptional(),
    dsl_config: z
      .object({
        ppoe_auth: z.enum(['none', 'chap', 'pap']).default('none').exactOptional(),
        ppoe_password: z.string().exactOptional(),
        ppoe_username: z.string().exactOptional(),
      })
      .meta({ description: 'if `wan_type`==`dsl`' })
      .exactOptional(),
    duplex: z
      .enum(['half', 'full', 'auto'])
      .default('auto')
      .meta({ examples: ['full'] })
      .exactOptional(),
    ip_config: JunosIpConfigGatewaySchema.exactOptional(),
    lte_apn: z.string().meta({ description: 'if `wan_type`==`lte`' }).exactOptional(),
    lte_auth: z
      .enum(['none', 'chap', 'pap'])
      .default('none')
      .meta({ description: 'if `wan_type`==`lte`' })
      .exactOptional(),
    lte_backup: z.boolean().exactOptional(),
    lte_password: z.string().meta({ description: 'if `wan_type`==`lte`' }).exactOptional(),
    lte_username: z.string().meta({ description: 'if `wan_type`==`lte`' }).exactOptional(),
    mtu: z.int().exactOptional(),
    name: z.string().meta({ description: "name that we'll use to derive config" }).exactOptional(),
    networks: z.array(z.string()).meta({ description: 'if `usage`==`lan`' }).exactOptional(),
    outer_vlan_id: z.int().meta({ description: 'for Q-in-Q' }).exactOptional(),
    pci_address: z
      .string()
      .meta({ description: 'For 128T only', examples: ['0000:02:00.0'] })
      .exactOptional(),
    poe_disabled: z.boolean().default(false).exactOptional(),
    port_network: z.string().meta({ description: 'if `usage`==`lan`' }).exactOptional(),
    preserve_dscp: z
      .boolean()
      .default(true)
      .meta({ description: 'whether to preserve dscp when sending traffic over VPN (SSR-only)' })
      .exactOptional(),
    redundant: z.boolean().meta({ description: 'if HA mode' }).exactOptional(),
    reth_idx: z.int().meta({ description: 'if HA mode' }).exactOptional(),
    reth_node: z.string().meta({ description: 'if HA mode' }).exactOptional(),
    speed: z
      .string()
      .default('auto')
      .meta({ examples: ['1g'] })
      .exactOptional(),
    svr_port_range: z
      .string()
      .meta({ description: 'For 128T only', examples: ['60000-60005'] })
      .exactOptional(),
    traffic_shaping: z
      .object({
        class_percentages: z
          .array(z.int())
          .meta({
            description:
              'percentages for differet class of traffic: high / medium / low / best-effort\nsum must be equal to 100',
          })
          .exactOptional(),
        enabled: z.boolean().default(false).exactOptional(),
      })
      .exactOptional(),
    usage: z.enum(['lan', 'wan', 'ha_data', 'ha_control']).meta({ description: 'port usage name' }),
    vlan_id: z.int().meta({ description: 'if WAN interface is on a VLAN' }).exactOptional(),
    vpn_paths: z
      .record(
        z.string(),
        z.object({
          bfd_profile: z.enum(['lte', 'broadband']).default('broadband').exactOptional(),
          bfd_udp_transform: z.boolean().default(false).exactOptional(),
          role: z.enum(['spoke', 'hub']).default('spoke').exactOptional(),
          traffic_shaping: z
            .object({
              class_percentage: z
                .array(z.int())
                .meta({
                  description:
                    'percentages for differet class of traffic: high / medium / low / best-effort\nsum must be equal to 100',
                })
                .exactOptional(),
              enabled: z.boolean().exactOptional(),
              max_tx_kbps: z.int().exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    wan_ext_ip: z
      .string()
      .meta({ description: 'optional, if spoke should reach this port by a different IP' })
      .exactOptional(),
    wan_source_nat: z
      .object({
        disabled: z
          .boolean()
          .default(false)
          .meta({ description: 'or to disable the source-nat' })
          .exactOptional(),
        nat_pool: z
          .string()
          .meta({ description: 'if alternative nat_pool is desired', examples: ['64.2.4.0/30'] })
          .exactOptional(),
      })
      .meta({
        description:
          'optional, by default, source-NAT is performed on all WAN Ports using the interface-ip',
      })
      .exactOptional(),
    wan_type: z
      .enum(['broadband', 'dsl', 'lte'])
      .default('broadband')
      .meta({ description: 'if `usage`==`wan`' })
      .exactOptional(),
  })
  .meta({ description: 'Gateway port config' })

export type JunosPortConfigGatewaySchema = z.infer<typeof JunosPortConfigGatewaySchema>

export const DeviceGatewaySchema = z
  .object({
    additional_config_cmds: z.array(z.string()).exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    deviceprofile_id: z.uuid().exactOptional(),
    dhcpd_config: JunosDhcpdSchema.exactOptional(),
    extra_routes: z
      .record(z.string(), z.object({ via: z.string().exactOptional() }))
      .meta({ description: 'The property key is the destination' })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    image1_url: z.string().exactOptional(),
    image2_url: z.string().exactOptional(),
    image3_url: z.string().exactOptional(),
    ip_config: JunosIpConfigSchema.exactOptional(),
    managed: z.boolean().exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string().exactOptional(),
    networks: z
      .record(z.string(), z.object({ vlan_id: z.int().exactOptional() }))
      .meta({ description: 'The property key is the network name or a CIDR' })
      .exactOptional(),
    ntp_servers: z.array(z.string()).exactOptional(),
    oob_ip_config: JunosOobIpConfigSchema.exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    port_config: z
      .record(z.string(), JunosPortConfigGatewaySchema)
      .meta({ description: 'The property key is the port name or range (e.g. "ge-0/0/0-10")' })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    vars: z.object({}).exactOptional(),
  })
  .meta({ description: 'device gateway' })

export type DeviceGatewaySchema = z.infer<typeof DeviceGatewaySchema>

export const DeviceOtherSchema = z.object({
  created_time: z.int().exactOptional(),
  device_mac: z.string().exactOptional(),
  id: z.string().exactOptional(),
  mac: z.string().exactOptional(),
  model: z.string().exactOptional(),
  modified_time: z.int().exactOptional(),
  name: z.string().exactOptional(),
  org_id: z.string().exactOptional(),
  serial: z.string().exactOptional(),
  site_id: z.string().exactOptional(),
  vendor: z.string().exactOptional(),
})

export type DeviceOtherSchema = z.infer<typeof DeviceOtherSchema>

export const DeviceSearchApSchema = z
  .object({
    band_24_bandwith: z.string().meta({ description: 'Bandwith of band_24' }).exactOptional(),
    band_24_channel: z.int().meta({ description: 'Channel of band_24' }).exactOptional(),
    band_24_power: z.int().exactOptional(),
    band_5_bandwith: z.string().meta({ description: 'Bandwith of band_5' }).exactOptional(),
    band_5_channel: z.int().meta({ description: 'Channel of band_5' }).exactOptional(),
    band_5_power: z.int().exactOptional(),
    band_6_bandwith: z.string().exactOptional(),
    band_6_channel: z.int().meta({ description: 'Channel of band_6' }).exactOptional(),
    band_6_power: z.int().exactOptional(),
    eth0_port_speed: z.int().meta({ description: 'Port speed of eth0' }).exactOptional(),
    ext_ip: z.string().exactOptional(),
    hostname: z.array(z.string()).meta({ description: 'partial / full hostname' }).exactOptional(),
    ip: z.string().meta({ description: 'ip address' }).exactOptional(),
    lldp_mgmt_addr: z.string().meta({ description: 'LLDP management ip address' }).exactOptional(),
    lldp_port_desc: z.string().exactOptional(),
    lldp_port_id: z.string().meta({ description: 'LLDP port id' }).exactOptional(),
    lldp_power_allocated: z.int().exactOptional(),
    lldp_power_draw: z.int().exactOptional(),
    lldp_system_desc: z.string().meta({ description: 'LLDP system description' }).exactOptional(),
    lldp_system_name: z.string().meta({ description: 'LLDP system name' }).exactOptional(),
    mac: z.string().meta({ description: 'device model' }).exactOptional(),
    model: z.string().exactOptional(),
    mxedge_id: z
      .string()
      .meta({ description: 'Mist Edge id, if AP is connecting to a Mist Edge' })
      .exactOptional(),
    mxtunnel_status: z.string().meta({ description: 'MxTunnel status' }).exactOptional(),
    org_id: z.string().exactOptional(),
    power_constrained: z.boolean().exactOptional(),
    site_id: z.string().meta({ description: 'site id' }).exactOptional(),
    sku: z.string().exactOptional(),
    timestamp: z.number().exactOptional(),
    uptime: z.int().exactOptional(),
    version: z.string().meta({ description: 'version' }).exactOptional(),
  })
  .meta({ description: '' })

export type DeviceSearchApSchema = z.infer<typeof DeviceSearchApSchema>

export const DeviceSearchSwitchGatewaySchema = z.object({
  ext_ip: z.string().exactOptional(),
  hostname: z.array(z.string()).exactOptional(),
  ip: z.string().exactOptional(),
  last_hostname: z.string().exactOptional(),
  mac: z.string().exactOptional(),
  model: z.string().exactOptional(),
  num_members: z.int().exactOptional(),
  org_id: z.string().exactOptional(),
  site_id: z.string().exactOptional(),
  timestamp: z.number().exactOptional(),
  type: z.string().exactOptional(),
  uptime: z.int().exactOptional(),
  version: z.string().exactOptional(),
})

export type DeviceSearchSwitchGatewaySchema = z.infer<typeof DeviceSearchSwitchGatewaySchema>

export const JunosAclPoliciesSchema = z
  .object({
    allow_dst_tags: z
      .array(z.string())
      .meta({
        description:
          '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
      })
      .exactOptional(),
    deny_dst_tags: z
      .array(z.string())
      .meta({
        description:
          '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
      })
      .exactOptional(),
    name: z.string().exactOptional(),
    src_tags: z.array(z.string()).exactOptional(),
  })
  .meta({
    description:
      '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
  })

export type JunosAclPoliciesSchema = z.infer<typeof JunosAclPoliciesSchema>

export const JunosAclTagsSchema = z.object({
  gbp_tag: z
    .number()
    .meta({
      description:
        'required if\n- `type`==`dynamic_gbp` (gbp_tag received from RADIUS)\n- `type`==`static_gbp` (applying gbp tag against matching conditions)',
    })
    .exactOptional(),
  macs: z
    .array(z.string())
    .meta({
      description: 'required if \n- `type`==`mac`\n- `type`==`static_gbp` if from matching mac',
    })
    .exactOptional(),
  network: z
    .string()
    .meta({
      description:
        'if:\n- `type`==`mac` (optional. default is `any`)\n- `type`==`subnet` (optional. default is `any`)\n- `type`==`network`\n- `type`==`resource` (optional. default is `any`)\n- `type`==`static_gbp` if from matching network (vlan)',
    })
    .exactOptional(),
  radius_group: z
    .string()
    .meta({
      description:
        'required if \n- `type`==`radius_group` \n- `type`==`static_gbp` if from matching radius_group',
    })
    .exactOptional(),
  specs: z
    .array(
      z.object({
        port_range: z
          .int()
          .default(0)
          .meta({ description: 'matched dst port, "0" means any' })
          .exactOptional(),
        protocol: z
          .string()
          .default('any')
          .meta({
            description:
              '`tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`. `protocol_number` is between 1-254',
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'if `type`==`resource`\nempty means unrestricted, i.e. any' })
    .exactOptional(),
  subnets: z
    .array(z.string())
    .meta({
      description:
        'if \n- `type`==`subnet` \n- `type`==`resource` (optional. default is `any`)\n- `type`==`static_gbp` if from matching subnet',
    })
    .exactOptional(),
  type: z.enum([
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

export type JunosAclTagsSchema = z.infer<typeof JunosAclTagsSchema>

export const JunosDhcpSnoopingSchema = z
  .object({
    all_networks: z.boolean().exactOptional(),
    enable_arp_spoof_check: z
      .boolean()
      .meta({ description: 'Enable for dynamic ARP inspection check ' })
      .exactOptional(),
    enable_ip_source_guard: z
      .boolean()
      .meta({ description: 'Enable for check for forging source IP address' })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    networks: z
      .array(z.string())
      .meta({
        description: 'if `all_networks`==`false`, list of network with DHCP snooping enabled',
      })
      .exactOptional(),
  })
  .meta({ description: '' })

export type JunosDhcpSnoopingSchema = z.infer<typeof JunosDhcpSnoopingSchema>

export const JunosEvpnConfigSchema = z
  .object({
    enabled: z.boolean().exactOptional(),
    role: z.enum(['core', 'distribution', 'access']).exactOptional(),
  })
  .meta({ description: 'EVPN Junos settings' })

export type JunosEvpnConfigSchema = z.infer<typeof JunosEvpnConfigSchema>

export const JunosNetworksSchema = z
  .object({
    dns: z.array(z.string()).exactOptional(),
    dns_suffix: z.array(z.string()).exactOptional(),
    gateway: z.string().exactOptional(),
    ospf_interface_type: z.string().exactOptional(),
    subnet: z
      .string()
      .meta({
        description: 'optional for pure switching, required when L3 / routing features are used',
      })
      .exactOptional(),
    vlan_id: z.int(),
    zone: z.string().meta({ description: 'used for gateway' }).exactOptional(),
  })
  .meta({
    description:
      'A network represents a network segment. It can either represent a VLAN (then usually ties to a L3 subnet), optionally associate it with a subnet which can later be used to create addition routes. Used for ports doing `family ethernet-switching`. It can also be a pure L3-subnet that can then be used against a port that with `family inet`.',
  })

export type JunosNetworksSchema = z.infer<typeof JunosNetworksSchema>

export const JunosOspfConfigSchema = z
  .object({
    areas: z
      .record(
        z.string(),
        z.object({
          no_summary: z
            .boolean()
            .meta({
              description:
                'for a stub/nssa area, where to avoid forwarding type-3 LSA to this area',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'OSPF areas to run on this device and the corresponding per-area-specific configs. The property key is the area',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'whether to rung OSPF on this device' })
      .exactOptional(),
  })
  .meta({ description: 'Junos OSPF config' })

export type JunosOspfConfigSchema = z.infer<typeof JunosOspfConfigSchema>

export const JunosOtherIpConfigsSchema = z
  .object({
    evpn_anycast: z
      .boolean()
      .default(false)
      .meta({ description: 'for EVPN, if anycast is desired' })
      .exactOptional(),
    ip: z.string().meta({ description: 'required if `type`==`static`' }).exactOptional(),
    netmask: z
      .string()
      .meta({
        description: 'optional, `subnet` from `network` definition will be used if defined  ',
      })
      .exactOptional(),
    type: z.enum(['static', 'dhcp']).default('dhcp').exactOptional(),
  })
  .meta({
    description: "optional, if it's required to have switch's L3 presense on a network/vlan",
  })

export type JunosOtherIpConfigsSchema = z.infer<typeof JunosOtherIpConfigsSchema>

export const JunosPortConfigSchema = z
  .object({
    ae_disable_lacp: z
      .boolean()
      .meta({ description: 'To disable LACP support for the AE interface' })
      .exactOptional(),
    ae_idx: z
      .int()
      .meta({ description: 'Users could force to use the designated AE name' })
      .exactOptional(),
    aggregated: z.boolean().default(false).exactOptional(),
    critical: z
      .boolean()
      .meta({ description: 'if want to generate port up/down alarm' })
      .exactOptional(),
    description: z.string().exactOptional(),
    disable_autoneg: z
      .boolean()
      .default(false)
      .meta({
        description: 'if `speed` and `duplex` are specified, whether to disable autonegotiation',
      })
      .exactOptional(),
    duplex: z.enum(['auto', 'full', 'half']).default('auto').exactOptional(),
    dynamic_usage: z
      .string()
      .nullable()
      .meta({ description: 'Enable dynamic usage for this port. Set to `dynamic` to enable.' })
      .exactOptional(),
    esilag: z.boolean().exactOptional(),
    mtu: z
      .int()
      .default(1514)
      .meta({
        description:
          'media maximum transmission unit (MTU) is the largest data unit that can be forwarded without fragmentation',
      })
      .exactOptional(),
    no_local_overwrite: z
      .boolean()
      .meta({ description: 'prevent helpdesk to override the port config' })
      .exactOptional(),
    poe_disabled: z.boolean().default(false).exactOptional(),
    speed: z.enum(['auto', '10m', '100m', '1g', '2.5g', '5g']).default('auto').exactOptional(),
    usage: z
      .string()
      .meta({
        description: 'port usage name. \n\nIf EVPN is used, use `evpn_uplink`or `evpn_downlink`',
      }),
  })
  .meta({ description: 'Switch port config' })

export type JunosPortConfigSchema = z.infer<typeof JunosPortConfigSchema>

export const JunosPortMirrorSchema = z.object({
  egress_port_ids: z
    .array(z.string().meta({ examples: ['ge-0/0/3'] }))
    .meta({
      description:
        'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
    })
    .exactOptional(),
  filter: z.object({}).exactOptional(),
  ingress_networks: z
    .array(z.string().meta({ examples: ['corp'] }))
    .meta({
      description:
        'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
    })
    .exactOptional(),
  ingress_port_ids: z
    .array(z.string().meta({ examples: ['ge-0/0/3'] }))
    .meta({
      description:
        'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
    })
    .exactOptional(),
  output_network: z
    .string()
    .meta({ examples: ['analyze'] })
    .exactOptional(),
  output_port_id: z
    .string()
    .meta({
      description: 'only one of of `output_port_id` or `output_network` should be specified',
      examples: ['ge-0/0/5'],
    })
    .exactOptional(),
})

export type JunosPortMirrorSchema = z.infer<typeof JunosPortMirrorSchema>

export const JunosStormControlSchema = z
  .object({
    no_broadcast: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable storm control on broadcast traffic' })
      .exactOptional(),
    no_multicast: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable storm control on multicast traffic' })
      .exactOptional(),
    no_registered_multicast: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable storm control on registered multicast traffic' })
      .exactOptional(),
    no_unknown_unicast: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable storm control on unknown unicast traffic' })
      .exactOptional(),
    percentage: z
      .int()
      .min(0)
      .max(100)
      .default(80)
      .meta({
        description:
          'bandwidth-percentage, configures the storm control level as a percentage of the available bandwidth',
      })
      .exactOptional(),
  })
  .meta({ description: 'Switch storm control' })

export type JunosStormControlSchema = z.infer<typeof JunosStormControlSchema>

export const JunosPortUsagesSchema = z
  .object({
    all_networks: z
      .boolean()
      .default(false)
      .meta({ description: 'if `mode`==`trunk`, whether to trunk all network/vlans' })
      .exactOptional(),
    allow_dhcpd: z
      .boolean()
      .meta({
        description:
          'if DHCP snooping is enabled, whether DHCP server is allowed on the interfaces with. All the interfaces from port configs using this port usage are effected. Please notice that allow_dhcpd is a tri-state.\n\nWhen it is not defined, it means using the system’s default setting which depends on whether the port is a access or trunk port.',
      })
      .exactOptional(),
    bypass_auth_when_server_down: z
      .boolean()
      .meta({
        description:
          'if `port_auth`==`dot1x`, whether to allow the device to connect if RADIUS server is down',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'description' }).exactOptional(),
    disable_autoneg: z
      .boolean()
      .default(false)
      .meta({
        description: 'if speed and duplex are specified, whether to disable autonegotiation',
      })
      .exactOptional(),
    disabled: z
      .boolean()
      .default(false)
      .meta({ description: 'whether the port is disabled' })
      .exactOptional(),
    duplex: z
      .enum(['half', 'full', 'auto'])
      .default('auto')
      .meta({ description: 'link connection mode, choices are auto (default), full, and half' })
      .exactOptional(),
    enable_mac_auth: z
      .boolean()
      .meta({ description: 'if `port_auth`==`dot1x`, whether to enable MAC Auth' })
      .exactOptional(),
    enable_qos: z.boolean().exactOptional(),
    guest_network: z
      .string()
      .meta({
        description:
          'if `port_auth`==`dot1x`, which network to put the device into if the device cannot do dot1x. default is null (i.e. not allowed)',
      })
      .exactOptional(),
    mac_auth_only: z
      .boolean()
      .meta({ description: 'only effect once `enable_mac_auth`==`true`' })
      .exactOptional(),
    mac_limit: z
      .int()
      .min(0)
      .default(0)
      .meta({
        description:
          'max number of mac addresses, default is 0 for unlimited, otherwise range is 1 or higher, with upper bound constrained by platform',
      })
      .exactOptional(),
    mode: z
      .enum(['access', 'trunk', 'inet', 'wan'])
      .meta({ description: 'access (default) / trunk' })
      .exactOptional(),
    mtu: z
      .int()
      .meta({
        description:
          'media maximum transmission unit (MTU) is the largest data unit that can be forwarded without fragmentation. The default value is 1514.',
      })
      .exactOptional(),
    networks: z
      .array(z.string())
      .meta({ description: 'if `mode`==`trunk`, the list of network/vlans' })
      .exactOptional(),
    persist_mac: z
      .boolean()
      .default(false)
      .meta({
        description:
          'if `mode`==`access` and `port_auth`!=`dot1x`, whether the port should retain dynamically learned MAC addresses',
      })
      .exactOptional(),
    poe_disabled: z
      .boolean()
      .default(false)
      .meta({ description: 'whether PoE capabilities are disabled for a port' })
      .exactOptional(),
    port_auth: z
      .string()
      .meta({ description: 'if dot1x is desired, set to dot1x' })
      .exactOptional(),
    port_network: z
      .string()
      .meta({ description: 'native network/vlan for untagged traffic' })
      .exactOptional(),
    rejected_network: z
      .boolean()
      .meta({ description: 'if `port_auth`==`dot1x`, when radius server reject / fails' })
      .exactOptional(),
    speed: z
      .string()
      .meta({ description: 'speed, default is auto to automatically negotiate speed' })
      .exactOptional(),
    storm_control: JunosStormControlSchema.exactOptional(),
    stp_edge: z
      .boolean()
      .meta({ description: 'when enabled, the port is not expected to receive BPDU frames' })
      .exactOptional(),
    voip_network: z
      .string()
      .meta({
        description:
          'network/vlan for voip traffic, must also set port_network. to authenticate device, set port_auth',
      })
      .exactOptional(),
  })
  .meta({ description: 'Junos port usages' })

export type JunosPortUsagesSchema = z.infer<typeof JunosPortUsagesSchema>

export const JunosPortUsagesDynamicSchema = z
  .object({
    mode: z.literal('dynamic').default('dynamic'),
    reset_default_when: z
      .enum(['none', 'link_down'])
      .default('link_down')
      .meta({
        description:
          'Control when the DPC port should be changed to the default port usage\nConfiguring to none will let the DPC port keep at the current port usage.',
      })
      .exactOptional(),
    rules: z
      .array(
        z.object({
          equals: z.string().exactOptional(),
          equals_any: z
            .array(z.string())
            .meta({ description: 'use `equals_any` to match any item in a list' })
            .exactOptional(),
          expression: z
            .string()
            .meta({
              description:
                '"[0:3]":"abcdef" -> "abc"\n"split(.)[1]": "a.b.c" -> "b"\n"split(-)[1][0:3]: "a1234-b5678-c90" -> "b56"',
            })
            .exactOptional(),
          src: z.enum([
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
          usage: z.string().meta({ description: '`port_usage` name' }).exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This is a special mode where the actually usage is determined by a set of rules the port will start with `access` mode and isolated depending on the rules, if resolved, the port will have the resolved usage applied.',
  })

export type JunosPortUsagesDynamicSchema = z.infer<typeof JunosPortUsagesDynamicSchema>

export const JunosVrfConfigSchema = z.object({
  enabled: z
    .boolean()
    .meta({ description: 'whether to enable VRF (when supported on the device)' })
    .exactOptional(),
})

export type JunosVrfConfigSchema = z.infer<typeof JunosVrfConfigSchema>

export const JunosVrrpConfigSchema = z
  .object({
    enabled: z.boolean().exactOptional(),
    groups: z
      .object({ '{vrrp_group}': z.object({ priority: z.int().exactOptional() }).exactOptional() })
      .exactOptional(),
  })
  .meta({ description: 'Junos VRRP config' })

export type JunosVrrpConfigSchema = z.infer<typeof JunosVrrpConfigSchema>

export const DeviceSwitchSchema = z
  .object({
    acl_policies: z.array(JunosAclPoliciesSchema).exactOptional(),
    acl_tags: z
      .looseObject({
        any: z
          .object({ type: z.string().default('a').exactOptional() })
          .meta({ description: 'implicit, cannot override' })
          .exactOptional(),
      })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) => ['any'].includes(key) || JunosAclTagsSchema.safeParse(value).success,
        ),
      )
      .meta({
        description: 'ACL Tags to identify traffic source or destination. Key name is the tag name',
      })
      .exactOptional(),
    additional_config_cmds: z.array(z.string()).exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    deviceprofile_id: z.uuid().exactOptional(),
    dhcp_config: JunosDhcpdSchema.exactOptional(),
    dhcp_snooping: JunosDhcpSnoopingSchema.exactOptional(),
    disable_auto_config: z
      .boolean()
      .default(false)
      .meta({
        description:
          'for a claimed switch, we control the configs by default. This option (disables the behavior)',
      })
      .exactOptional(),
    dns_servers: z
      .array(z.string())
      .meta({
        description:
          'Global dns settings. To keep compatibility, dns settings in `ip_config` and `oob_ip_config` will overwrite this setting',
      })
      .exactOptional(),
    dns_suffix: z
      .array(z.string())
      .meta({
        description:
          'Global dns settings. To keep compatibility, dns settings in `ip_config` and `oob_ip_config` will overwrite this setting',
      })
      .exactOptional(),
    evpn_config: JunosEvpnConfigSchema.exactOptional(),
    extra_routes: z
      .record(
        z.string(),
        z.object({ via: z.string().meta({ description: 'next-hop IP Address' }).exactOptional() }),
      )
      .meta({ description: 'The property key is the network name or a CIDR' })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    image1_url: z.string().nullable().exactOptional(),
    image2_url: z.string().nullable().exactOptional(),
    image3_url: z.string().nullable().exactOptional(),
    ip_config: JunosIpConfigSchema.exactOptional(),
    managed: z
      .boolean()
      .default(false)
      .meta({
        description:
          'for an adopted switch, we don’t overwrite their existing configs automatically',
      })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().exactOptional(),
    networks: JunosNetworksSchema.exactOptional(),
    notes: z.string().exactOptional(),
    ntp_servers: z
      .array(z.string())
      .meta({
        description:
          'list of NTP servers specific to this device. By default, those in Site Settings will be used',
      })
      .exactOptional(),
    oob_ip_config: JunosOobIpConfigSchema.exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    ospf_config: JunosOspfConfigSchema.exactOptional(),
    other_ip_configs: z
      .record(z.string(), JunosOtherIpConfigsSchema)
      .meta({ description: 'The property key is the network name' })
      .exactOptional(),
    port_config: z
      .record(z.string(), JunosPortConfigSchema)
      .meta({ description: 'The property key is the port name or range (e.g. "ge-0/0/0-10")' })
      .exactOptional(),
    port_mirroring: z
      .object({ port_mirror: JunosPortMirrorSchema.exactOptional() })
      .exactOptional(),
    port_usages: z
      .looseObject({ dynamic: JunosPortUsagesDynamicSchema.exactOptional() })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['dynamic'].includes(key) || JunosPortUsagesSchema.safeParse(value).success,
        ),
      )
      .meta({ description: 'The property key is the port profile name' })
      .exactOptional(),
    radius_config: JunosRadiusConfigSchema.exactOptional(),
    role: z.enum(['access', 'aggregation']).default('access').exactOptional(),
    router_id: z.string().meta({ description: 'used for OSPF / BGP / EVPN' }).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    vars: z
      .object({})
      .meta({
        description:
          'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
      })
      .exactOptional(),
    virtual_chassis: z
      .object({
        members: z
          .array(
            z.object({
              mac: z
                .string()
                .meta({
                  description: 'fpc0, same as the mac of device_id',
                  examples: ['aff827549235'],
                })
                .exactOptional(),
              vc_role: z
                .enum(['master', 'linecard', 'backup'])
                .meta({
                  description:
                    'Both vc_role master and backup will be matched to routing-engine role in Junos preprovisioned VC config',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'list of Virtual Chassis mem' })
          .exactOptional(),
        preprovisioned: z
          .boolean()
          .default(false)
          .meta({ description: 'to configure whether the VC is preprovisioned or nonprovisioned' })
          .exactOptional(),
      })
      .meta({ description: 'required for preprovisioned Virtual Chassis' })
      .exactOptional(),
    vrf_config: JunosVrfConfigSchema.exactOptional(),
    vrrp_config: JunosVrrpConfigSchema.exactOptional(),
  })
  .meta({
    description:
      'Switch Configuration\nYou can configure `port_usages` and `networks` settings at the device level, but most of the time it\'s better use the Site Setting to achieve better consistency and be able to re-use the same settings across switches entries defined here will "replace" those defined in Site Setting/Network Template',
  })

export type DeviceSwitchSchema = z.infer<typeof DeviceSwitchSchema>

export const DeviceSwitchVcSchema = z
  .object({
    member: z.int().meta({ description: 'Only if `op`==`renumber`' }).exactOptional(),
    members: z
      .array(
        z.object({
          mac: z
            .string()
            .meta({ description: 'same as the mac of device_id. Required if `op`==`add`' })
            .exactOptional(),
          member: z
            .int()
            .meta({ description: 'Required if `op`==`remove`. Optional if `op`==`add`' })
            .exactOptional(),
          vc_ports: z
            .array(z.string())
            .meta({ description: 'Optional. Only if `op`==`add`' })
            .exactOptional(),
          vc_role: z
            .enum(['master', 'backup', 'linecard'])
            .meta({ description: 'Optional. Only if `op`==`add`' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    'new-member': z.int().meta({ description: 'Only if `op`==`renumber`' }).exactOptional(),
    op: z.enum(['add', 'remove', 'renumber']).exactOptional(),
  })
  .meta({ description: 'Virtual Chassis' })

export type DeviceSwitchVcSchema = z.infer<typeof DeviceSwitchVcSchema>

export const DeviceUpgradeSchema = z
  .object({
    canary_phases: z
      .array(z.int())
      .default([1, 10, 50, 100])
      .meta({
        description:
          'phases for canary deployment. Each phase represents percentage of AP’s that need to be upgraded. default is [1, 10, 50, 100]',
      })
      .exactOptional(),
    device_ids: z.array(z.string()).exactOptional(),
    enable_p2p: z
      .boolean()
      .meta({ description: 'whether to allow local AP-to-AP FW upgrade' })
      .exactOptional(),
    force: z
      .boolean()
      .default(false)
      .meta({
        description: 'true will force upgrade when requested version is same as running version',
      })
      .exactOptional(),
    max_failure_percentage: z
      .number()
      .min(0)
      .max(100)
      .default(5)
      .meta({
        description:
          'percentage of failures allowed across the entire upgrade(not applicable for `big_bang`)',
      })
      .exactOptional(),
    max_failures: z
      .array(z.int())
      .meta({
        description:
          'number of failures allowed within each phase(applicable for `canary` or `rrm`). Will be used if provided, else max_failure_percentage will be used',
      })
      .exactOptional(),
    models: z.array(z.string()).exactOptional(),
    p2p_cluster_size: z
      .int()
      .min(0)
      .default(10)
      .meta({ examples: [0] })
      .exactOptional(),
    p2p_parallelism: z
      .int()
      .meta({ description: 'number of parallel p2p download batches to creat' })
      .exactOptional(),
    reboot: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Reboot device immediately after upgrade is completed (Available on Junos OS devices)',
      })
      .exactOptional(),
    reboot_at: z
      .number()
      .meta({
        description: 'reboot start time in epoch seconds, default is `start_time`',
        examples: [1624399840],
      })
      .exactOptional(),
    rrm_first_batch_percentage: z
      .int()
      .meta({
        description: 'percentage of AP’s that need to be present in the first rrm batch',
        examples: [2],
      })
      .exactOptional(),
    rrm_max_batch_percentage: z
      .int()
      .meta({
        description: 'max percentage of AP’s that need to be present in each rrm batch',
        examples: [10],
      })
      .exactOptional(),
    rrm_mesh_upgrade: z
      .string()
      .meta({
        description:
          'sequential or parallel (default parallel). Whether to upgrade mesh AP’s parallelly or sequentially at the end of the upgrade',
      })
      .exactOptional(),
    rrm_node_order: z
      .enum(['fringe_to_center', 'center_to_fringe'])
      .default('fringe_to_center')
      .meta({
        description: 'Used in rrm to determine whether to start upgrade from fringe or center AP’s',
      })
      .exactOptional(),
    rrm_slow_ramp: z
      .boolean()
      .meta({ description: 'true will make rrm batch sizes slowly ramp up' })
      .exactOptional(),
    snapshot: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Perform recovery snapshot after device is rebooted (Available on Junos OS devices)',
      })
      .exactOptional(),
    start_time: z
      .number()
      .meta({
        description: 'upgrade start time in epoch seconds, default is now',
        examples: [1624399840],
      })
      .exactOptional(),
    strategy: z
      .enum(['big_bang', 'canary', 'serial', 'rrm'])
      .default('big_bang')
      .meta({
        description:
          '`big_bang` (upgrade all at once), `serial` (one at a time), `canary` or `rrm`',
      })
      .exactOptional(),
    version: z
      .string()
      .min(1)
      .default('stable')
      .meta({ examples: ['3.1.5'] })
      .exactOptional(),
  })
  .meta({ description: '' })

export type DeviceUpgradeSchema = z.infer<typeof DeviceUpgradeSchema>

export const DeviceUpgradeResponseSchema = z
  .object({
    counts: z
      .object({
        download_requested: z
          .int()
          .meta({ description: 'count of devices which cloud has requested to download firmware' })
          .exactOptional(),
        downloaded: z
          .int()
          .meta({ description: 'count of ap’s which have the firmware downloaded' })
          .exactOptional(),
        failed: z
          .int()
          .meta({ description: 'count of devices which have failed to upgrade' })
          .exactOptional(),
        reboot_in_progress: z
          .int()
          .meta({ description: 'count of devices which are rebooting' })
          .exactOptional(),
        rebooted: z
          .int()
          .meta({ description: 'count of devices which have rebooted successfully' })
          .exactOptional(),
        scheduled: z
          .int()
          .meta({ description: 'count of devices which cloud has scheduled an upgrade for' })
          .exactOptional(),
        skipped: z
          .int()
          .meta({
            description:
              'count of devices which skipped upgrade since requested version was same as running version. Use force to always upgrade',
          })
          .exactOptional(),
        total: z
          .int()
          .meta({ description: 'count of devices part of this upgrade' })
          .exactOptional(),
        upgraded: z
          .int()
          .meta({ description: 'count of devices which have upgraded successfully' })
          .exactOptional(),
      })
      .meta({ readOnly: true })
      .exactOptional(),
    current_phase: z
      .int()
      .meta({ description: 'current canary or rrm phase in progress' })
      .exactOptional(),
    enable_p2p: z
      .boolean()
      .meta({ description: 'whether to allow local AP-to-AP FW upgrade' })
      .exactOptional(),
    force: z
      .boolean()
      .meta({
        description: 'whether to force upgrade when requested version is same as running version',
      })
      .exactOptional(),
    id: z.uuid().min(1).meta({ description: 'unique id for the upgrade', readOnly: true }),
    max_failure_percentage: z
      .int()
      .meta({ description: 'percentage of failures allowed' })
      .exactOptional(),
    max_failures: z
      .array(z.int())
      .meta({ description: 'number of failures allowed within a canary phase or serial rollout' })
      .exactOptional(),
    reboot_at: z.int().meta({ description: 'reboot start time in epoch' }).exactOptional(),
    start_time: z
      .number()
      .meta({ description: 'firmware download start time in epoch' })
      .exactOptional(),
    status: z
      .enum(['created', 'completed', 'canceled', 'downloading'])
      .meta({ description: 'status upgrade is in' })
      .exactOptional(),
    strategy: z
      .literal('big_bang')
      .default('big_bang')
      .meta({ description: 'upgrade strategy' })
      .exactOptional(),
    target_version: z
      .string()
      .min(1)
      .meta({ description: 'version to upgrade to' })
      .exactOptional(),
    upgrade_plan: z
      .object({})
      .meta({ description: 'a dictionary of rrm phase number to devices part of that phase' })
      .exactOptional(),
  })
  .meta({ description: '' })

export type DeviceUpgradeResponseSchema = z.infer<typeof DeviceUpgradeResponseSchema>

export const DeviceprofileSchema = z
  .object({
    aeroscout: ApAeroscoutSchema.exactOptional(),
    ble_config: ApBleSchema.exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    disable_eth1: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable eth1 port' })
      .exactOptional(),
    disable_eth2: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable eth2 port' })
      .exactOptional(),
    disable_eth3: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable eth3 port' })
      .exactOptional(),
    disable_module: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable module port' })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    height: z
      .number()
      .nullable()
      .meta({ description: 'Device Only. Height, in meters, optional' })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    iot_config: ApIotSchema.exactOptional(),
    ip_config: ApIpSchema.exactOptional(),
    led: ApLedSchema.exactOptional(),
    map_id: z
      .uuid()
      .nullable()
      .meta({ description: 'Device Only.. Map where the device belongs to' })
      .exactOptional(),
    mesh: ApMeshSchema.exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().nullable().exactOptional(),
    notes: z
      .string()
      .nullable()
      .meta({ description: 'Device Only. Any notes about this AP' })
      .exactOptional(),
    ntp_servers: z.array(z.string()).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    orientation: z
      .number()
      .min(0)
      .max(359)
      .meta({ description: 'Device Only. Orientation, 0-359, in degrees, up is 0, right is 90.' })
      .exactOptional(),
    orientation_overwrite: z
      .boolean()
      .meta({ description: 'whether the user overwrite the orientation' })
      .exactOptional(),
    poe_passthrough: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
      })
      .exactOptional(),
    port_config: z
      .record(z.string(), ApPortConfigSchema)
      .meta({ description: 'The property key is the interface(s) name (e.g. "eth1,eth2")' })
      .exactOptional(),
    pwr_config: z
      .object({
        base: z
          .number()
          .default(0)
          .meta({
            description: 'additional power to request during negotiating with PSE over PoE, in mW',
          })
          .exactOptional(),
      })
      .meta({ description: 'power related configs' })
      .exactOptional(),
    radio_config: ApRadioSchema.exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    switch_config: ApSwitchSchema.exactOptional(),
    type: z.enum(['ap', 'switch', 'gateway']).default('ap').exactOptional(),
    usb_config: ApUsbSchema.exactOptional(),
    vars: z
      .object({})
      .meta({
        description:
          'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
      })
      .exactOptional(),
    x: z.number().nullable().meta({ description: 'Device Only. x in pixel' }).exactOptional(),
    y: z.number().nullable().meta({ description: 'Device Only. y in pixel' }).exactOptional(),
  })
  .meta({ description: 'Device Profile' })

export type DeviceprofileSchema = z.infer<typeof DeviceprofileSchema>

export const EventCallSchema = z.object({
  app: z.string().exactOptional(),
  audio_quality: z.string().exactOptional(),
  meeting_id: z.string().exactOptional(),
  org_id: z.string().exactOptional(),
  reason: z.string().exactOptional(),
  screen_share_quality: z.string().exactOptional(),
  site_id: z.string().exactOptional(),
  timestamp: z.int().exactOptional(),
  type: z.string().exactOptional(),
  video_quality: z.string().exactOptional(),
  wcid: z.string().exactOptional(),
})

export type EventCallSchema = z.infer<typeof EventCallSchema>

export const EventsClientSchema = z
  .object({
    ap: z.string().exactOptional(),
    band: z.enum(['24', '5']),
    bssid: z.string().exactOptional(),
    channel: z.int().exactOptional(),
    proto: z.enum(['a', 'b', 'g', 'n', 'ac', 'ax']).meta({ description: 'b / g / n / a / ac' }),
    ssid: z.string().exactOptional(),
    text: z.string().exactOptional(),
    timestamp: z.number(),
    type: z
      .string()
      .meta({ description: 'event type, e.g. MARVIS_EVENT_CLIENT_FBT_FAILURE' })
      .exactOptional(),
    type_code: z.int().meta({ description: 'for assoc/disassoc events' }).exactOptional(),
    wlan_id: z.uuid().exactOptional(),
  })
  .meta({ description: 'client events' })

export type EventsClientSchema = z.infer<typeof EventsClientSchema>

export const EventsDeviceApSchema = z
  .object({
    last_reboot_time: z.number().exactOptional(),
    text: z.string().exactOptional(),
    timestamp: z.number(),
    type: z.string().exactOptional(),
    type_code: z.int().exactOptional(),
  })
  .meta({ description: 'ap events' })

export type EventsDeviceApSchema = z.infer<typeof EventsDeviceApSchema>

export const EventsRogueSchema = z
  .object({
    ap: z.string(),
    bssid: z.string(),
    channel: z.int(),
    rssi: z.int(),
    ssid: z.string(),
    timestamp: z.number(),
  })
  .meta({ description: 'rogue events' })

export type EventsRogueSchema = z.infer<typeof EventsRogueSchema>

export const EventsSkyatpSchema = z
  .object({
    device_mac: z.string().meta({ readOnly: true }),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    ip: z.string().meta({ readOnly: true }),
    mac: z.string().meta({ readOnly: true }),
    org_id: z.uuid().meta({ readOnly: true }),
    site_id: z.uuid().meta({ readOnly: true }),
    threat_level: z.int().meta({ readOnly: true }),
    timestamp: z.number().meta({ readOnly: true }),
    type: z.string().meta({ readOnly: true }),
  })
  .meta({ description: 'SkyATP events' })

export type EventsSkyatpSchema = z.infer<typeof EventsSkyatpSchema>

export const JunosBgpConfigSchema = z.object({
  auth_key: z.string().exactOptional(),
  bfd_minimum_interval: z
    .int()
    .min(0)
    .max(255000)
    .default(0)
    .meta({ description: 'default:\n* 1000 if `type`==`external``\n* 350  `type`==`internal`' })
    .exactOptional(),
  communities: z
    .array(
      z.object({
        id: z.string().exactOptional(),
        local_preference: z.int().exactOptional(),
        vpn_name: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
  disable_bfd: z
    .boolean()
    .default(false)
    .meta({ description: 'BFD provides faster path failure detection and is enabled by default' })
    .exactOptional(),
  export: z.string().exactOptional(),
  export_policy: z
    .string()
    .meta({ description: 'default export policies if no per-neighbor policies defined' })
    .exactOptional(),
  graceful_restart_time: z
    .int()
    .min(0)
    .max(4095)
    .default(0)
    .meta({ description: '`0` means disable' })
    .exactOptional(),
  hold_time: z.int().min(0).max(65535).default(90).exactOptional(),
  import: z.string().exactOptional(),
  import_policy: z
    .string()
    .meta({ description: 'default import policies if no per-neighbor policies defined' })
    .exactOptional(),
  local_as: z.int().exactOptional(),
  neighbor_as: z.int().exactOptional(),
  neighbors: z
    .record(
      z.string(),
      z.object({
        export_policy: z.string().exactOptional(),
        hold_time: z.int().min(0).max(65535).default(90).exactOptional(),
        import_policy: z.string().exactOptional(),
        multihop_ttl: z
          .int()
          .min(0)
          .max(255)
          .meta({ description: 'assuming BGP neighbor is directly connected' })
          .exactOptional(),
        neighbor_as: z.int().exactOptional(),
      }),
    )
    .meta({ description: 'if per-neighbor as is desired. Property key is the neighbor address' })
    .exactOptional(),
  networks: z
    .array(z.string())
    .meta({
      description:
        'if `type`!=`external`or `via`==`wan`networks where we expect BGP neighbor to connect to/from',
    })
    .exactOptional(),
  type: z.enum(['internal', 'external']).exactOptional(),
  via: z.enum(['lan', 'wan']).default('lan').meta({ description: 'network name' }).exactOptional(),
  vpn_name: z.string().exactOptional(),
  wan_name: z.string().meta({ description: 'if `via`==`wan`' }).exactOptional(),
})

export type JunosBgpConfigSchema = z.infer<typeof JunosBgpConfigSchema>

export const TemplateGatewayMatchingSchema = z
  .object({
    enable: z.boolean().exactOptional(),
    rules: z
      .array(
        z
          .looseObject({
            additional_config_cmds: z.array(z.string()).exactOptional(),
            name: z.string().exactOptional(),
            port_config: z.record(z.string(), JunosPortConfigSchema).exactOptional(),
          })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                ['additional_config_cmds', 'name', 'port_config'].includes(key) ||
                z
                  .string()
                  .meta({
                    description:
                      'property key define the type of matchine. e.g: `match_name[0:3]`, `match_model[0-6]` or   `match_role`',
                  })
                  .safeParse(value).success,
            ),
          ),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'Gateway matching' })

export type TemplateGatewayMatchingSchema = z.infer<typeof TemplateGatewayMatchingSchema>

export const NetworkSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    disallow_mist_services: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disallow Mist Devices in the network' })
      .exactOptional(),
    gateway: z
      .ipv4()
      .meta({ examples: ['192.168.70.1'] })
      .exactOptional(),
    hosts: z
      .record(
        z.string(),
        z.object({
          external_ips: z
            .string()
            .meta({ examples: ['172.16.10.32-172.16.10.35'] })
            .exactOptional(),
          ips: z
            .string()
            .meta({ examples: ['192.168.70.32-192.168.70.35'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    internal_access: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
    internet_access: z
      .object({
        create_simple_service_policy: z.boolean().default(false).exactOptional(),
        destination_nat: z
          .record(
            z.string(),
            z.object({
              internal_ip: z.string().exactOptional(),
              name: z.string().exactOptional(),
              port: z.string().exactOptional(),
            }),
          )
          .meta({
            description:
              'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
          })
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        restricted: z
          .boolean()
          .default(false)
          .meta({
            description:
              'by default, all access is allowed, to only allow certain traffic, make `restricted`=`true` and define service_policies',
          })
          .exactOptional(),
        static_nat: z
          .record(
            z.string(),
            z.object({ internal_ip: z.string().exactOptional(), name: z.string().exactOptional() }),
          )
          .meta({
            description:
              'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
          })
          .exactOptional(),
      })
      .meta({ description: 'whether this network has direct internet access' })
      .exactOptional(),
    isolation: z
      .boolean()
      .meta({ description: 'whether to allow clients in the network to talk to each other' })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    subnet: z
      .string()
      .meta({ examples: ['192.168.70.0/24'] })
      .exactOptional(),
    tenants: z
      .record(z.string(), z.object({ addresses: z.string().exactOptional() }))
      .exactOptional(),
    vlan_id: z.int().exactOptional(),
    vpn_access: z
      .record(
        z.string(),
        z.object({
          allow_ping: z
            .boolean()
            .meta({ description: 'whether to allow ping from vpn into this routed network' })
            .exactOptional(),
          destination_nat: z
            .record(
              z.string(),
              z.object({
                name: z.string().exactOptional(),
                port: z.string().exactOptional(),
                to: z.string().exactOptional(),
              }),
            )
            .meta({
              description:
                'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
            })
            .exactOptional(),
          nat_pool: z
            .string()
            .meta({
              description:
                'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
            })
            .exactOptional(),
          routed: z
            .boolean()
            .meta({ description: 'whether this network is routable' })
            .exactOptional(),
          source_nat: z
            .object({
              exteral_ip: z
                .string()
                .meta({
                  description:
                    "when `nat_pool` is used with {{VARS}} in bigger deployments with lots of spokes for source_nat and static_nat to work, we need the summarized subnet to set up Hub's policy correctly",
                })
                .exactOptional(),
            })
            .meta({
              description:
                'if `routed`==`false` (usually at Spoke), but some hosts needs to be reachable from Hub',
            })
            .exactOptional(),
          static_nat: z
            .record(
              z.string(),
              z.object({ name: z.string().exactOptional(), to: z.string().exactOptional() }),
            )
            .meta({
              description:
                'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
            })
            .exactOptional(),
          summarized_nat_pool: z.string().exactOptional(),
        }),
      )
      .meta({ description: 'whether this network can be accessed from vpn' })
      .exactOptional(),
  })
  .meta({
    description:
      'Networks are usually subnets that have cross-site significance. `networks`in Org Settings will got merged into `networks`in Site Setting. For gateways, they can be used to define Service Routes.',
  })

export type NetworkSchema = z.infer<typeof NetworkSchema>

export const JunosRoutingPolicySchema = z.object({
  terms: z
    .array(
      z.object({
        action: z
          .object({
            accept: z.boolean().exactOptional(),
            community: z
              .array(z.string().meta({ examples: ['65003:10'] }))
              .meta({ description: 'when used as export policy, optional' })
              .exactOptional(),
            exclude_as_path: z
              .array(z.string().meta({ examples: ['65002'] }))
              .meta({ description: 'when used as export policy, optional. To exclude certain AS ' })
              .exactOptional(),
            export_communitites: z
              .array(z.string())
              .meta({ description: 'when used as export policy, optional' })
              .exactOptional(),
            local_preference: z
              .string()
              .meta({
                description: 'optional, for an import policy, local_preference can be changed',
              })
              .exactOptional(),
            prepend_as_path: z
              .array(z.string().meta({ examples: ['65003'] }))
              .meta({
                description:
                  'when used as export policy, optional. By default, the local AS will be prepended, to change it',
              })
              .exactOptional(),
            summarize: z
              .string()
              .meta({
                description: 'for an export policy, summarization/aggregation can be added',
                examples: ['192.168.0.0/16'],
              })
              .exactOptional(),
          })
          .meta({ description: 'when used as import policy' })
          .exactOptional(),
        matching: z
          .object({
            as_path: z
              .array(z.string().meta({ examples: ['65001'] }))
              .meta({ description: 'takes regular expression' })
              .exactOptional(),
            community: z.array(z.string().meta({ examples: ['65001:2'] })).exactOptional(),
            network: z.array(z.string()).exactOptional(),
            prefix: z
              .array(z.string().meta({ examples: ['192.168.0.0/16-30'] }))
              .meta({
                description:
                  'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
              })
              .exactOptional(),
            protocol: z
              .array(z.string().meta({ examples: ['direct'] }))
              .meta({ description: '`direct`, `bgp`, `osp`, ...' })
              .exactOptional(),
            route_exists: z
              .object({
                route: z
                  .string()
                  .meta({ examples: ['192.168.0.0/24'] })
                  .exactOptional(),
                vrf_name: z
                  .string()
                  .default('default')
                  .meta({
                    description:
                      'name of the vrf instance\nit can also be the name of the VPN or wan if they',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            vpn_name: z
              .array(z.string())
              .meta({ description: "for a lan/wan bgp_config's export policy to vpn/overlay" })
              .exactOptional(),
            vpn_path: z
              .array(z.string())
              .meta({ description: "for a vpn bgp_config's import policy (usually on spoke)" })
              .exactOptional(),
          })
          .meta({
            description:
              'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
          })
          .exactOptional(),
      }),
    )
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
    })
    .exactOptional(),
})

export type JunosRoutingPolicySchema = z.infer<typeof JunosRoutingPolicySchema>

export const JunosIdpConfigSchema = z
  .object({
    alert_only: z.string().exactOptional(),
    enabled: z.boolean().default(false).exactOptional(),
    profile: z.enum(['strict', 'standard']).default('strict').exactOptional(),
  })
  .meta({ description: '' })

export type JunosIdpConfigSchema = z.infer<typeof JunosIdpConfigSchema>

export const GatewaytemplateTunnelConfigsSchema = z.object({
  ike_lifetime: z
    .int()
    .meta({ description: 'Only if:\n* `provider`== `custom-ipsec`' })
    .exactOptional(),
  ike_mode: z
    .enum(['main', 'aggressive'])
    .default('main')
    .meta({ description: 'Only if:\n* `provider`== `custom-ipsec`' })
    .exactOptional(),
  ike_proposals: z
    .array(
      z.object({
        auth_algo: z.enum(['sha1', 'sha2', 'md5']).exactOptional(),
        dh_group: z
          .enum(['1', '2', '5', '14', '15', '16', '19', '20', '21', '24'])
          .default('14')
          .meta({
            description:
              '* 1 \n* 2 (1024-bit) \n* 5\n* 14 (default, 2048-bit)\n* 15 (3072-bit) \n* 16 (4096-bit)\n* 19 (256-bit ECP)\n* 20 (384-bit ECP)\n* 21 (521-bit ECP) \n* 24 (2048-bit ECP)',
          })
          .exactOptional(),
        enc_algo: z
          .enum(['aes256', '3des', 'aes128', 'aes_gcm256', 'aes_gcm128'])
          .nullable()
          .default('aes256')
          .exactOptional(),
      }),
    )
    .meta({ description: 'if `provider`== `custom-ipsec`' })
    .exactOptional(),
  ipsec_lifetime: z.int().meta({ description: 'if `provider`== `custom-ipsec`' }).exactOptional(),
  ipsec_proposals: z
    .array(
      z.object({
        auth_algo: z.enum(['sha1', 'sha2', 'md5']).exactOptional(),
        dh_group: z
          .enum(['1', '2', '5', '14', '15', '16', '19', '20', '21', '24'])
          .default('14')
          .meta({
            description:
              'Only if:\n* `provider`== `custom-ipsec`\nValues:\n* 1 \n* 2 (1024-bit) \n* 5\n* 14 (default, 2048-bit) \n* 15 (3072-bit) \n* 16 (4096-bit)\n* 19 (256-bit ECP)\n* 20 (384-bit ECP)\n* 21 (521-bit ECP) \n* 24 (2048-bit ECP)',
          })
          .exactOptional(),
        enc_algo: z
          .enum(['aes256', '3des', 'aes128', 'aes_gcm128', 'aes_gcm256'])
          .nullable()
          .default('aes256')
          .exactOptional(),
      }),
    )
    .meta({ description: 'Only if:\n* `provider`== `custom-ipsec`' })
    .exactOptional(),
  local_id: z
    .string()
    .meta({
      description:
        'Only if:\n* `provider`== `zscaler-ipsec`\n* `provider`==`jse-ipsec`\n* `provider`== `custom-ipsec`',
    })
    .exactOptional(),
  mode: z.enum(['active-standby', 'active-active']).default('active-standby').exactOptional(),
  primary: z
    .object({
      hosts: z
        .array(z.string().meta({ description: 'IP Address of the remote host' }))
        .exactOptional(),
      internal_ips: z
        .array(z.string())
        .meta({
          description: 'Only if:\n* `provider`== `zscaler-gre` \n* `provider`== `custom-gre`',
        })
        .exactOptional(),
      probe_ips: z.array(z.string()).exactOptional(),
      remote_ids: z
        .array(z.string())
        .meta({ description: 'Only if:\n* `provider`== `custom-ipsec`' })
        .exactOptional(),
      wan_names: z.array(z.string()).exactOptional(),
    })
    .exactOptional(),
  probe: z
    .object({
      interval: z.int().meta({ description: 'how often to trigger the probe' }).exactOptional(),
      threshold: z
        .int()
        .meta({ description: 'number of consecutive misses before declaring the tunnel down' })
        .exactOptional(),
      timeout: z
        .int()
        .meta({ description: 'time within which to complete the connectivity check' })
        .exactOptional(),
      type: z.enum(['icmp', 'http']).default('icmp').exactOptional(),
    })
    .meta({ description: 'Only if:\n* `provider`== `custom-ipsec`' })
    .exactOptional(),
  protocol: z
    .enum(['ipsec', 'gre'])
    .meta({ description: 'Only if:\n* `provider`== `custom-ipsec`' })
    .exactOptional(),
  provider: z
    .enum(['zscaler-ipsec', 'zscaler-gre', 'customer-gre', 'jse-ipsec', 'custom-ipsec'])
    .exactOptional(),
  psk: z
    .string()
    .meta({
      description:
        'Only if:\n* `provider`== `zscaler-ipsec`\n* `provider`==`jse-ipsec`\n* `provider`== `custom-ipsec`',
    })
    .exactOptional(),
  secondary: z
    .object({
      hosts: z
        .array(z.string().meta({ description: 'IP Address of the remote host' }))
        .exactOptional(),
      internal_ips: z
        .array(z.string())
        .meta({ description: 'Only if:\n* `provider`== `custom-ipsec`' })
        .exactOptional(),
      probe_ips: z.array(z.string()).exactOptional(),
      remote_ids: z
        .array(z.string())
        .meta({ description: 'Only if: \n* `provider`== `custom-ipsec`' })
        .exactOptional(),
      wan_names: z.array(z.string()).exactOptional(),
    })
    .exactOptional(),
  version: z
    .enum(['1', '2'])
    .default('2')
    .meta({ description: 'Only if:\n* `provider`== `custom-gre` \n* `provider`== `custom-ipsec`' })
    .exactOptional(),
})

export type GatewaytemplateTunnelConfigsSchema = z.infer<typeof GatewaytemplateTunnelConfigsSchema>

export const GatewaytemplateSchema = z
  .object({
    additional_config_cmds: z.array(z.string()).exactOptional(),
    bgp_config: z.record(z.string(), JunosBgpConfigSchema).exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    dhcpd_config: z
      .record(
        z.string(),
        z.object({
          dns_servers: z.array(z.ipv4()).exactOptional(),
          dns_suffix: z.array(z.string()).exactOptional(),
          fixed_bindings: z
            .record(z.string(), z.object({ ip: z.ipv4(), name: z.string().exactOptional() }))
            .meta({ description: 'The property key is the device MAC address' })
            .exactOptional(),
          gateway: z.ipv4().exactOptional(),
          ip_end: z.ipv4().exactOptional(),
          ip_start: z.ipv4().exactOptional(),
          servers: z.array(z.ipv4()).exactOptional(),
          type: z.enum(['local', 'relay']).default('local').exactOptional(),
        }),
      )
      .meta({ description: 'The property key is the network name' })
      .exactOptional(),
    extra_routes: z
      .record(
        z.string(),
        z
          .object({ via: z.ipv4().exactOptional() })
          .meta({ description: 'The property key is a CIDR or name from `networks`' }),
      )
      .exactOptional(),
    gateway_matching: TemplateGatewayMatchingSchema.exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    ip_configs: z
      .record(
        z.string(),
        z.object({
          ip: z.ipv4().exactOptional(),
          netmask: z
            .string()
            .meta({ examples: ['/24'] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The property key is the network name' })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    networks: z
      .record(z.string(), NetworkSchema)
      .meta({ description: 'The property key is the network name' })
      .exactOptional(),
    oob_ip_config: JunosOobIpConfigSchema.exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    path_preferences: z
      .record(
        z.string(),
        z
          .object({
            paths: z
              .object({
                cost: z.int().exactOptional(),
                gateway_ip: z
                  .string()
                  .meta({ description: 'if `type`==`local`, if a different gateway is desired' })
                  .exactOptional(),
                internet_access: z
                  .boolean()
                  .default(false)
                  .meta({
                    description: 'when `type`==`vpn`, if this vpn path can be used for internet',
                  })
                  .exactOptional(),
                name: z.string().exactOptional(),
                networks: z
                  .array(z.string())
                  .meta({ description: 'if `type`==`local`' })
                  .exactOptional(),
                target_ips: z
                  .array(z.string())
                  .meta({ description: 'if `type`==`local`, if destination IP is to be replaced' })
                  .exactOptional(),
                type: z.enum(['local', 'wan', 'vpn', 'tunnel']).exactOptional(),
              })
              .exactOptional(),
            strategy: z.enum(['ordered', 'weighted', 'ecmp']).default('ordered').exactOptional(),
          })
          .meta({ description: 'The property key is the path name' }),
      )
      .meta({ description: 'experimental' })
      .exactOptional(),
    port_config: z
      .record(z.string(), JunosPortConfigGatewaySchema)
      .meta({ description: 'The property key is the port(s) name or range (e.g. "ge-0/0/0-10")' })
      .exactOptional(),
    routing_policies: z
      .record(z.string(), JunosRoutingPolicySchema)
      .meta({ description: 'The property key is the routing policy name' })
      .exactOptional(),
    service_policies: z
      .array(
        z.object({
          action: z.enum(['allow', 'deny']).default('allow').exactOptional(),
          ewf: z
            .array(
              z.object({
                alert_only: z.boolean().exactOptional(),
                block_message: z
                  .string()
                  .meta({ examples: ['Access to this URL Category has been blocked'] })
                  .exactOptional(),
                enabled: z.boolean().default(false).exactOptional(),
                profille: z.enum(['strict', 'standard']).default('strict').exactOptional(),
              }),
            )
            .exactOptional(),
          idp: JunosIdpConfigSchema.exactOptional(),
          local_routing: z
            .boolean()
            .default(false)
            .meta({ description: 'access within the same VRF' })
            .exactOptional(),
          name: z.string().exactOptional(),
          path_preferences: z
            .string()
            .meta({
              description:
                'by default, we derive all paths available and use them\noptionally, you can customize by using `path_preference`',
            })
            .exactOptional(),
          servicepolicy_id: z
            .uuid()
            .meta({
              description:
                'used to link servicepolicy defined at org level and overwrite some attributes',
            })
            .exactOptional(),
          services: z.array(z.string()).exactOptional(),
          tenants: z.array(z.string()).exactOptional(),
        }),
      )
      .exactOptional(),
    tunnel_configs: z
      .record(z.string(), GatewaytemplateTunnelConfigsSchema)
      .meta({ description: 'Property key is the tunnel name' })
      .exactOptional(),
    type: z.enum(['standalone', 'spoke', 'hub']).default('standalone').exactOptional(),
  })
  .meta({ description: 'Gateway Template is applied to a site for gateway(s) in a site.' })

export type GatewaytemplateSchema = z.infer<typeof GatewaytemplateSchema>

export const GuestSchema = z
  .object({
    authorized: z
      .boolean()
      .meta({ description: 'whether the guest is current authorized' })
      .exactOptional(),
    authorized_expiring_time: z
      .int()
      .meta({ description: 'when the authorization would expire', examples: [1480704955] })
      .exactOptional(),
    authorized_time: z
      .int()
      .meta({ description: 'when the guest was authorized', examples: [1480704355] })
      .exactOptional(),
    company: z
      .string()
      .meta({ description: 'optional, the info provided by user', examples: ['abc'] })
      .exactOptional(),
    email: z
      .email()
      .meta({ description: 'optional, the info provided by user', examples: ['john@abc.com'] })
      .exactOptional(),
    field1: z.string().meta({ description: 'optional, the info provided by user' }).exactOptional(),
    field2: z.string().exactOptional(),
    field3: z.string().exactOptional(),
    field4: z.string().exactOptional(),
    mac: z.string().meta({ description: 'mac' }).exactOptional(),
    minutes: z
      .int()
      .meta({ description: 'minutes, the maximum is 259200 (180 days)' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'optional, the info provided by user', examples: ['John Smith'] })
      .exactOptional(),
    ssid: z
      .string()
      .meta({ examples: ['Guest-SSID'], readOnly: true })
      .exactOptional(),
    wlan_id: z
      .uuid()
      .meta({ examples: ['6748cfa6-4e12-11e6-9188-0242ac110007'], readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Guest' })

export type GuestSchema = z.infer<typeof GuestSchema>

export const ImageUploadSchema = z
  .looseObject({
    file: z.file().meta({ description: 'binary file' }).exactOptional(),
    json: z.string().meta({ description: 'JSON string describing your upload' }).exactOptional(),
  })
  .refine((val) => ['file {}'].every((key) => key in val))

export type ImageUploadSchema = z.infer<typeof ImageUploadSchema>

export const InventorySchema = z.object({
  adopted: z
    .boolean()
    .meta({
      description:
        'only if `type`==`switch` or `type`==`gateway`\nwhether the switch/gateway is adopted',
    })
    .exactOptional(),
  connected: z.boolean().meta({ description: 'whether the device is connected' }).exactOptional(),
  created_time: z.int().meta({ description: 'inventory created time, in epoch' }).exactOptional(),
  deviceprofile_id: z
    .string()
    .nullable()
    .meta({ description: 'deviceprofile id if assigned, null if not assigned' })
    .exactOptional(),
  hw_rev: z.string().meta({ description: 'device hardware revision number' }).exactOptional(),
  id: z.string().meta({ description: 'device id' }).exactOptional(),
  jsi: z.boolean().exactOptional(),
  mac: z.string().meta({ description: 'device MAC address' }).exactOptional(),
  magic: z.string().meta({ description: 'device claim code' }).exactOptional(),
  model: z.string().meta({ description: 'device model' }).exactOptional(),
  modified_time: z
    .int()
    .meta({ description: 'inventory last modified time, in epoch' })
    .exactOptional(),
  name: z.string().meta({ description: 'device name if assigned' }).exactOptional(),
  org_id: z.string().meta({ description: 'org id' }).exactOptional(),
  serial: z.string().meta({ description: 'device serial' }).exactOptional(),
  site_id: z
    .string()
    .nullable()
    .meta({ description: 'site id if assigned, null if not assigned' })
    .exactOptional(),
  sku: z.string().meta({ description: 'device stock keeping unit' }).exactOptional(),
  type: z.enum(['ap', 'switch', 'gateway']).meta({ description: 'device type' }).exactOptional(),
})

export type InventorySchema = z.infer<typeof InventorySchema>

export const JunosEvpnOptionsSchema = z
  .object({
    core_as_border: z
      .boolean()
      .default(false)
      .meta({
        description:
          'optional, for ERB or CLOS, you can either use esilag to upstream routers or to also be the virtual-gateway\nwhen `routed_at` != `core`, whether to do virtual-gateway at core as well',
      })
      .exactOptional(),
    overlay: z
      .object({
        as: z
          .int()
          .meta({ description: 'optional, these are defaults', examples: [65000] })
          .exactOptional(),
      })
      .exactOptional(),
    per_vlan_vga_v4_mac: z
      .boolean()
      .default(false)
      .meta({
        description:
          "by default, JUNOS uses 00-00-5e-00-01-01 as the virtual-gateway-address's v4-mac\nif enabled, 00-00-5e-00-XX-YY will be used (where XX=vlan_id/256, YY=vlan_id%256)",
      })
      .exactOptional(),
    routed_at: z
      .enum(['edge', 'core', 'distribution'])
      .default('edge')
      .meta({ description: 'optional, where virtual-gateway should reside' })
      .exactOptional(),
    underlay: z
      .object({
        as_base: z
          .int()
          .meta({ examples: [65001] })
          .exactOptional(),
        routed_id_prefix: z
          .string()
          .meta({ examples: ['/24'] })
          .exactOptional(),
        subnet: z
          .string()
          .meta({ examples: ['10.255.240.0/20'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'EVPN Options' })

export type JunosEvpnOptionsSchema = z.infer<typeof JunosEvpnOptionsSchema>

export const JunosEvpnTopologySchema = z.object({
  id: z.string().meta({ readOnly: true }).exactOptional(),
  name: z.string().exactOptional(),
  pod_names: z
    .record(z.string(), z.string())
    .meta({ description: 'Property key is the pod number' })
    .exactOptional(),
  switches: z
    .array(
      z.object({
        deviceprofile_id: z
          .string()
          .meta({ examples: ['6a1deab1-96df-4fa2-8455-d5253f943d06'] })
          .exactOptional(),
        downlink_ips: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
        downlinks: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
        esilaglinks: z.array(z.string()).exactOptional(),
        evpn_id: z.int().exactOptional(),
        mac: z.string().min(1).exactOptional(),
        pod: z
          .int()
          .min(1)
          .max(255)
          .default(1)
          .meta({
            description:
              'optionally, for distribution / access / esilag-access, they can be placed into different pods.\ne.g. \n* for CLOS, to group dist / access switches into pods\n* for ERB/CRB, to group dist / esilag-access into pods',
          })
          .exactOptional(),
        role: z
          .enum(['core', 'distribution', 'access', 'collapsed-core', 'none', 'esilag-access'])
          .meta({ description: 'use `role`==`none` to remove a switch from the topology' })
          .exactOptional(),
        site_id: z
          .string()
          .meta({ examples: ['1916d52a-4a90-11e5-8b45-1258369c38a9'] })
          .exactOptional(),
        uplinks: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
      }),
    )
    .refine((val) => new Set(val).size === val.length),
})

export type JunosEvpnTopologySchema = z.infer<typeof JunosEvpnTopologySchema>

export const JunosOspfAreasSchema = z
  .object({
    networks: z
      .record(
        z.string(),
        z.object({
          auth_keys: z
            .record(z.string(), z.string())
            .meta({ description: 'if `auth_type`==`md5`. The property key is the key number' })
            .exactOptional(),
          auth_password: z
            .string()
            .meta({ description: 'if `auth_type`==`password`, the password, max length is 8' })
            .exactOptional(),
          auth_type: z
            .enum(['none', 'md5', 'password'])
            .default('none')
            .meta({ description: 'auth type' })
            .exactOptional(),
          dead_interval: z.int().min(1).max(65535).exactOptional(),
          hello_interval: z.int().min(1).max(255).exactOptional(),
          interface_type: z
            .enum(['nbma', 'p2p', 'p2mp'])
            .default('nbma')
            .meta({ description: 'interface type (nbma = non-broadcast multi-access)' })
            .exactOptional(),
          passive: z
            .boolean()
            .default(false)
            .meta({ description: 'whether to send OSPF-Hello' })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'networks to participate in an OSPF area. The property key is the network name',
      })
      .exactOptional(),
    type: z
      .enum(['default', 'stub', 'nssa'])
      .default('default')
      .meta({ description: 'OSPF type, default (default) / stub / nssa' })
      .exactOptional(),
  })
  .meta({ description: 'Junos OSPF areas' })

export type JunosOspfAreasSchema = z.infer<typeof JunosOspfAreasSchema>

export const JunosSnmpConfigSchema = z.object({
  client_list: z
    .array(
      z.object({
        client_list_name: z
          .string()
          .meta({ examples: ['clist-1'] })
          .exactOptional(),
        clients: z.array(z.string().meta({ examples: ['151.140.101.218/32'] })).exactOptional(),
      }),
    )
    .exactOptional(),
  contact: z
    .string()
    .meta({ examples: ['cns@juniper.net'] })
    .exactOptional(),
  description: z
    .string()
    .meta({ examples: ['Juniper QFX Series Switch - 1K_5LA'] })
    .exactOptional(),
  enabled: z.boolean().default(true).exactOptional(),
  engine_id: z
    .enum(['local', 'engine-id-suffix', 'use-default-ip-address', 'use-mac-address'])
    .exactOptional(),
  location: z
    .string()
    .meta({ examples: ['Las Vegas, NV'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['TGH-1K-QFX10K'] })
    .exactOptional(),
  trap_groups: z
    .array(
      z.object({
        categories: z.array(z.string().meta({ examples: ['authentication'] })).exactOptional(),
        group_name: z
          .string()
          .meta({
            description:
              'Categories list can refer to https://www.juniper.net/documentation/software/topics/task/configuration/snmp-trap-groups-configuring-junos-nm.html',
            examples: ['profiler'],
          })
          .exactOptional(),
        targets: z.array(z.string().meta({ examples: ['172.29.158.19'] })).exactOptional(),
        version: z.enum(['v1', 'v2', 'all']).default('v2').exactOptional(),
      }),
    )
    .exactOptional(),
  v2c_config: z
    .array(
      z.object({
        authorization: z
          .string()
          .meta({ examples: ['read-only'] })
          .exactOptional(),
        client_list_name: z
          .string()
          .meta({
            description: 'client_list_name here should refer to client_list above',
            examples: ['clist-1'],
          })
          .exactOptional(),
        community_name: z
          .string()
          .meta({ examples: ['abc123'] })
          .exactOptional(),
        view: z
          .string()
          .meta({
            description: 'view name here should be defined in views above',
            examples: ['all'],
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  v3_config: z
    .object({
      notify: z
        .array(
          z.object({
            name: z.string().exactOptional(),
            tag: z.string().exactOptional(),
            type: z.enum(['trap', 'inform']).exactOptional(),
          }),
        )
        .exactOptional(),
      notify_filter: z
        .array(
          z.object({
            contents: z
              .array(
                z.object({
                  include: z.boolean().exactOptional(),
                  oid: z
                    .string()
                    .meta({ examples: ['1.3.6.1.4.1'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            profile_name: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      target_address: z
        .array(
          z.object({
            address: z.string().exactOptional(),
            address_mask: z.string().exactOptional(),
            port: z.int().default(161).exactOptional(),
            tag_list: z
              .string()
              .meta({ description: '<refer to notify tag, can be multiple with blank' })
              .exactOptional(),
            target_address_name: z.string().exactOptional(),
            target_parameters: z
              .string()
              .meta({ description: 'refer to notify target parameters name' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      target_parameters: z
        .array(
          z.object({
            message_processing_model: z.enum(['v1', 'v2c', 'v3']).exactOptional(),
            name: z.string().exactOptional(),
            notify_filter: z
              .string()
              .meta({ description: 'refer to profile-name in notify-filter' })
              .exactOptional(),
            security_level: z.enum(['authentication', 'none', 'privacy']).exactOptional(),
            security_model: z.enum(['usm', 'v1', 'v2c']).exactOptional(),
            security_name: z
              .string()
              .meta({ description: 'refer to security_name in usm', examples: ['m01620'] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      usm: z
        .object({
          'engine-id': z
            .string()
            .meta({
              description: 'required only if `engine_type`==`remote_engine`',
              examples: ['00:00:00:0b:00:00:70:10:6f:08:b6:3f'],
            })
            .exactOptional(),
          engine_type: z.enum(['remote_engine', 'local_engine']).exactOptional(),
          users: z
            .array(
              z.object({
                authentication_password: z
                  .string()
                  .min(7)
                  .meta({
                    description:
                      'Not required if `authentication_type`==`authentication-none`\ninclude alphabetic, numeric, and special characters, but it cannot include control characters. ',
                  })
                  .exactOptional(),
                authentication_type: z
                  .enum([
                    'authentication-md5',
                    'authentication-sha',
                    'authentication-sha224',
                    'authentication-sha256',
                    'authentication-sha384',
                    'authentication-sha512',
                    'authentication-none',
                  ])
                  .meta({
                    description:
                      'sha224, sha256, sha384, sha512 are supported in 21.1 and newer release',
                  })
                  .exactOptional(),
                encryption_password: z
                  .string()
                  .min(8)
                  .meta({
                    description:
                      'Not required if `encryption_type`==`privacy-none`\ninclude alphabetic, numeric, and special characters, but it cannot include control characters',
                  })
                  .exactOptional(),
                encryption_type: z
                  .enum(['privacy-aes128', 'privacy-des', 'privacy-3des', 'privacy-none'])
                  .exactOptional(),
                name: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
      vacm: z
        .object({
          access: z
            .array(
              z.object({
                group_name: z.string().exactOptional(),
                prefix_list: z
                  .array(
                    z.object({
                      context_prefix: z
                        .string()
                        .meta({
                          description: 'only required if `type`==`context_prefix`',
                          examples: ['iil'],
                        })
                        .exactOptional(),
                      notify_view: z
                        .string()
                        .meta({ description: 'refer to view name', examples: ['all'] })
                        .exactOptional(),
                      read_view: z
                        .string()
                        .meta({ description: 'refer to view name', examples: ['all'] })
                        .exactOptional(),
                      security_level: z.enum(['privacy', 'authentication', 'none']).exactOptional(),
                      security_model: z.enum(['any', 'usm', 'v1', 'v2c']).exactOptional(),
                      type: z.literal('default_context_prefix').exactOptional(),
                      write_view: z
                        .string()
                        .meta({ description: 'refer to view name', examples: ['all'] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          security_to_group: z
            .object({
              content: z
                .array(
                  z.object({
                    group: z
                      .string()
                      .meta({ description: 'refer to group_name under access' })
                      .exactOptional(),
                    security_name: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
              security_model: z.enum(['usm', 'v1', 'v2c']).exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  views: z
    .object({
      include: z
        .boolean()
        .meta({ description: 'if the root oid configured is included' })
        .exactOptional(),
      oid: z
        .string()
        .meta({ examples: ['1.3.6.1'] })
        .exactOptional(),
      view_name: z
        .string()
        .meta({ examples: ['all'] })
        .exactOptional(),
    })
    .exactOptional(),
})

export type JunosSnmpConfigSchema = z.infer<typeof JunosSnmpConfigSchema>

export const JunosVrfInstanceSchema = z
  .object({
    extra_routes: z.record(
      z.string(),
      z
        .object({ via: z.ipv4().exactOptional() })
        .meta({ description: 'The property key is a CIDR' }),
    ),
    networks: z.array(z.string()),
  })
  .meta({ description: '' })

export type JunosVrfInstanceSchema = z.infer<typeof JunosVrfInstanceSchema>

export const JunosVrrpGroupSchema = z
  .object({
    auth_key: z.string().meta({ description: 'if `auth_type`==`md5`' }).exactOptional(),
    auth_password: z.string().meta({ description: 'if `auth_type`==`simple`' }).exactOptional(),
    auth_type: z.enum(['md5', 'simple']).default('md5').exactOptional(),
    networks: z
      .record(z.string(), z.object({ ip: z.string().exactOptional() }))
      .meta({ description: 'The property key is the network name' })
      .exactOptional(),
  })
  .meta({ description: 'Junos VRRP group' })

export type JunosVrrpGroupSchema = z.infer<typeof JunosVrrpGroupSchema>

export const LicenseSchema = z
  .object({
    amendments: z
      .array(
        z
          .object({
            created_time: z.number().exactOptional(),
            end_time: z.int().meta({ readOnly: true }).exactOptional(),
            id: z.string().meta({ readOnly: true }).exactOptional(),
            modified_time: z.number().exactOptional(),
            quantity: z.int().meta({ readOnly: true }).exactOptional(),
            start_time: z.int().meta({ readOnly: true }).exactOptional(),
            subscription_id: z.string().meta({ readOnly: true }).exactOptional(),
            type: z
              .enum([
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
              ])
              .meta({ readOnly: true })
              .exactOptional(),
          })
          .meta({ readOnly: true }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ readOnly: true })
      .exactOptional(),
    entitled: z
      .record(z.string(), z.int())
      .meta({
        description:
          'Property key is license type (e.g. SUB-MAN)  and Property value is the number of licenses entitled.',
        readOnly: true,
      })
      .exactOptional(),
    licenses: z
      .array(
        z
          .object({
            created_time: z.number().exactOptional(),
            end_time: z
              .int()
              .meta({ description: 'end date of the license term', readOnly: true })
              .exactOptional(),
            id: z.uuid().exactOptional(),
            modified_time: z.number().exactOptional(),
            order_id: z.string().meta({ readOnly: true }).exactOptional(),
            org_id: z.uuid().exactOptional(),
            quantity: z
              .int()
              .meta({ description: 'number of devices entitled for this license', readOnly: true })
              .exactOptional(),
            remaining_quantity: z
              .int()
              .meta({ description: 'Number of licences left in this subscription' })
              .exactOptional(),
            start_time: z
              .int()
              .meta({ description: 'start date of the license term', readOnly: true })
              .exactOptional(),
            subscription_id: z.string().meta({ readOnly: true }).exactOptional(),
            type: z
              .enum([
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
              ])
              .meta({ readOnly: true })
              .exactOptional(),
          })
          .meta({ readOnly: true }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'list of registered licenses', readOnly: true })
      .exactOptional(),
    summary: z
      .record(z.string(), z.int())
      .meta({
        description:
          'Property key is license type (e.g. SUB-MAN) and Property value is the number of licenses consumed.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'License' })

export type LicenseSchema = z.infer<typeof LicenseSchema>

export const MapNodeSchema = z
  .object({
    edges: z.record(z.string(), z.string()).exactOptional(),
    name: z.string(),
    position: z.object({ x: z.number(), y: z.number() }).exactOptional(),
  })
  .meta({ description: 'Nodes on maps' })

export type MapNodeSchema = z.infer<typeof MapNodeSchema>

export const MapSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    flags: z
      .object({})
      .meta({ description: 'name/val pair objects for location engine to use' })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    height: z
      .number()
      .meta({ description: 'when type=image, height of the image map' })
      .exactOptional(),
    height_m: z.number().exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    latlng_br: z
      .object({ lat: z.string().exactOptional(), lng: z.string().exactOptional() })
      .meta({ description: 'when type=google, latitude / longitude of the bottom-right corner' })
      .exactOptional(),
    latlng_tl: z
      .object({ lat: z.string().exactOptional(), lng: z.string().exactOptional() })
      .meta({ description: 'when type=google, latitude / longitude of the top-left corner' })
      .exactOptional(),
    locked: z
      .boolean()
      .default(false)
      .meta({ description: 'whether this map is considered locked down' })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'The name of the map' }).exactOptional(),
    occupancy_limit: z.int().exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    orientation: z
      .number()
      .default(0)
      .meta({ description: 'orientation of the map, 0 means up is north, 90 means up is west' })
      .exactOptional(),
    origin_x: z
      .number()
      .meta({ description: 'the user-annotated x origin, pixels' })
      .exactOptional(),
    origin_y: z
      .number()
      .meta({ description: 'the user-annotated y origin, pixels' })
      .exactOptional(),
    ppm: z.number().meta({ description: 'when type=image, pixels per meter' }).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    sitesurvey_path: z
      .array(
        z.object({
          coordinate: z.string().exactOptional(),
          id: z.uuid().exactOptional(),
          name: z.string().exactOptional(),
          nodes: z.array(MapNodeSchema).min(0).exactOptional(),
        }),
      )
      .min(0)
      .meta({ description: 'sitesurvey_path' })
      .exactOptional(),
    thumbnail_url: z
      .string()
      .meta({
        description: 'when type=image, the url for the thumbnail image / preview',
        readOnly: true,
      })
      .exactOptional(),
    type: z.enum(['image', 'google']).default('image').exactOptional(),
    url: z
      .string()
      .meta({ description: 'when type=image, the url', readOnly: true })
      .exactOptional(),
    use_auto_orientation: z
      .boolean()
      .default(false)
      .meta({ description: 'whether this map uses autooreintation values or ignores them' })
      .exactOptional(),
    use_auto_placement: z
      .boolean()
      .default(false)
      .meta({ description: 'whether this map uses autoplacement values or ignores them' })
      .exactOptional(),
    view: z
      .enum(['roadmap', 'satellite', 'hybrid', 'terrain'])
      .nullable()
      .meta({ description: 'when type=google' })
      .exactOptional(),
    wall_path: z
      .object({
        coordinate: z.string().exactOptional(),
        name: z.string().exactOptional(),
        nodes: z.array(MapNodeSchema).min(0).exactOptional(),
      })
      .meta({ description: 'a JSON blob for wall definition (same format as wayfinding_path)' })
      .exactOptional(),
    wayfinding: z
      .object({
        micello: z
          .object({
            account_key: z.string().exactOptional(),
            default_level_id: z.int().exactOptional(),
            map_id: z.uuid().exactOptional(),
          })
          .exactOptional(),
        snap_to_path: z.boolean().exactOptional(),
      })
      .meta({ description: 'properties related to wayfinding' })
      .exactOptional(),
    wayfinding_path: z
      .object({
        coordinate: z.string().exactOptional(),
        nodes: z.array(MapNodeSchema).min(0).exactOptional(),
      })
      .meta({ description: 'a JSON blob for wayfinding (using Dijkstra’s algorithm)' })
      .exactOptional(),
    width: z
      .number()
      .meta({ description: 'when type=image, width of the image map' })
      .exactOptional(),
    width_m: z.number().exactOptional(),
  })
  .meta({ description: 'Map' })

export type MapSchema = z.infer<typeof MapSchema>

export const MxedgeDasSchema = z
  .object({
    coa_servers: z
      .array(
        z.object({
          disable_event_timestamp_check: z
            .boolean()
            .default(false)
            .meta({ description: 'whether to disable Event-Timestamp Check' })
            .exactOptional(),
          enabled: z.boolean().exactOptional(),
          host: z
            .string()
            .meta({ description: 'this server configured to send CoA|DM to mist edges' })
            .exactOptional(),
          port: z
            .int()
            .default(3799)
            .meta({ description: 'mist edges will allow this host on this port' })
            .exactOptional(),
          secret: z.string().exactOptional(),
        }),
      )
      .meta({
        description:
          'dynamic authorization clients configured to send CoA|DM to mist edges on port 3799',
      })
      .exactOptional(),
    enabled: z.boolean().default(false).exactOptional(),
  })
  .meta({
    description:
      'configure cloud-assisted dynamic authorization service on this cluster of mist edges',
  })

export type MxedgeDasSchema = z.infer<typeof MxedgeDasSchema>

export const MxclusterNacSchema = z
  .object({
    acct_server_port: z.int().default(1813).exactOptional(),
    auth_server_port: z.int().default(1812).exactOptional(),
    client_ips: z
      .record(
        z.string(),
        z
          .object({
            secret: z.string().meta({ description: 'if different from above' }).exactOptional(),
            site_id: z
              .uuid()
              .meta({
                description: 'present only for 3rd party clients',
                examples: ['00000000-0000-0000-1234-000000000000'],
              })
              .exactOptional(),
            vendor: z
              .string()
              .meta({ description: "if not specified, we'll try to determine it dynamically" })
              .exactOptional(),
          })
          .meta({ description: 'Property key is the RADIUS Client IP/Subnet.' }),
      )
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    secret: z
      .string()
      .meta({ examples: ['testing123'] })
      .exactOptional(),
  })
  .meta({ description: '' })

export type MxclusterNacSchema = z.infer<typeof MxclusterNacSchema>

export const MxclusterRadsecSchema = z
  .object({
    acct_servers: z
      .array(
        z.object({
          host: z.string().meta({ description: 'ip / hostname of RADIUS server' }).exactOptional(),
          port: z
            .int()
            .default(1813)
            .meta({ description: 'Acct port of RADIUS server' })
            .exactOptional(),
          secret: z.string().meta({ description: 'secret of RADIUS server' }).exactOptional(),
          ssids: z
            .array(z.string())
            .meta({
              description:
                'list of ssids that will use this server if match_ssid is true and match is found',
            })
            .exactOptional(),
        }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
      })
      .exactOptional(),
    auth_servers: z
      .array(
        z.object({
          host: z.string().meta({ description: 'ip / hostname of RADIUS server' }).exactOptional(),
          keywrap_enabled: z
            .boolean()
            .meta({
              description: 'if used for Mist APs, enable keywrap algorithm. Default is false',
            })
            .exactOptional(),
          keywrap_format: z
            .enum(['hex', 'ascii'])
            .meta({ description: 'if used for Mist APs' })
            .exactOptional(),
          keywrap_kek: z
            .string()
            .meta({ description: 'if used for Mist APs, encryption key' })
            .exactOptional(),
          keywrap_mack: z
            .string()
            .meta({ description: 'if used for Mist APs, Message Authentication Code Key' })
            .exactOptional(),
          port: z
            .int()
            .default(1812)
            .meta({ description: 'Auth port of RADIUS server' })
            .exactOptional(),
          secret: z.string().meta({ description: 'secret of RADIUS server' }).exactOptional(),
          ssids: z
            .array(z.string())
            .meta({
              description:
                'list of ssids that will use this server if match_ssid is true and match is found',
            })
            .exactOptional(),
        }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'list of RADIUS authentication servers, order matters where the first one is treated as primary',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'whether to enable service on Mist Edge i.e. RADIUS proxy over TLS' })
      .exactOptional(),
    match_ssid: z
      .boolean()
      .meta({
        description:
          'whether to match ssid in request message to select from a subset of RADIUS servers',
      })
      .exactOptional(),
    proxy_hosts: z
      .array(z.string())
      .meta({
        description:
          'hostnames or IPs for Mist AP to use as the TLS Server (i.e. they are reachable from AP) in addition to `tunterm_hosts`',
      })
      .exactOptional(),
    server_selection: z
      .enum(['ordered', 'unordered'])
      .default('ordered')
      .meta({
        description:
          'ordered (default) / unordered. When ordered, Mist Edge will prefer and go back to the first radius server if possible',
      })
      .exactOptional(),
    source: z
      .enum(['tunnel', 'oob', 'any'])
      .default('any')
      .meta({ description: 'Specify source address to use when connecting to RADIUS servers' })
      .exactOptional(),
  })
  .meta({ description: 'MxEdge Radsec Configuration' })

export type MxclusterRadsecSchema = z.infer<typeof MxclusterRadsecSchema>

export const SiteTuntermMonitoringSchema = z.object({
  host: z
    .string()
    .min(1)
    .meta({ description: 'can be ip, ipv6, hostname', examples: ['10.2.8.15'] })
    .exactOptional(),
  port: z
    .int()
    .meta({ description: 'when `protocol`==`tcp`', examples: [80] })
    .exactOptional(),
  protocol: z
    .enum(['arp', 'ping', 'tcp'])
    .meta({ examples: ['tcp'] })
    .exactOptional(),
  timeout: z
    .int()
    .default(300)
    .meta({ examples: [300] })
    .exactOptional(),
})

export type SiteTuntermMonitoringSchema = z.infer<typeof SiteTuntermMonitoringSchema>

export const MxclusterSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    mist_das: MxedgeDasSchema.exactOptional(),
    mist_nac: MxclusterNacSchema.exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    proxy: z
      .object({
        url: z
          .string()
          .meta({ examples: ['http://proxy.corp.com:8080/'] })
          .exactOptional(),
      })
      .meta({ description: 'Proxy Configuration to talk to Mist' })
      .exactOptional(),
    radsec: MxclusterRadsecSchema.exactOptional(),
    radsec_tls: z.object({ keypair: z.string().exactOptional() }).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    tunterm_ap_subnets: z
      .array(z.string())
      .meta({ description: 'list of subnets where we allow AP to establish Mist Tunnels from' })
      .exactOptional(),
    tunterm_dhcpd_config: z
      .looseObject({
        enabled: z.boolean().default(false).exactOptional(),
        servers: z.array(z.string()).exactOptional(),
        type: z.literal('relay').default('relay').exactOptional(),
      })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['enabled', 'servers', 'type'].includes(key) ||
            z
              .object({
                enabled: z.boolean().default(false).exactOptional(),
                servers: z.array(z.string()).exactOptional(),
                type: z.literal('relay').default('relay').exactOptional(),
              })
              .safeParse(value).success,
        ),
      )
      .meta({
        description:
          'DHCP server/relay configuration of Mist Tunneled VLANs. The property key is the VLAN ID',
      })
      .exactOptional(),
    tunterm_extra_routes: z
      .record(z.string(), z.object({ via: z.string().exactOptional() }))
      .meta({ description: 'extra routes for Mist Tunneled VLANs. The property key is a CIDR' })
      .exactOptional(),
    tunterm_hosts: z
      .array(z.string())
      .meta({
        description:
          'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
      })
      .exactOptional(),
    tunterm_hosts_order: z
      .array(z.int())
      .meta({ description: 'list of index of tunterm_hosts' })
      .exactOptional(),
    tunterm_hosts_selection: z
      .enum(['shuffle', 'shuffle-by-site', 'ordered'])
      .default('shuffle')
      .meta({
        description:
          'Ordering of tunterm_hosts for mxedge within the same mxcluster. \n* When `shuffle`, the ordering of tunterm_hosts is randomized by the device’s MAC. \n* When `shuffle-by-site`, we shuffle by site_id+tunnel_id (so when client connects to a specific Tunnel, it will go to the same (order of) mxedge, and we load-balancing between tunnels). \n* When `ordered`, the order is decided by tunterm_hosts_order',
      })
      .exactOptional(),
    tunterm_monitoring: z.array(SiteTuntermMonitoringSchema).exactOptional(),
    tunterm_monitoring_disabled: z.boolean().exactOptional(),
  })
  .meta({ description: 'mxCluster' })

export type MxclusterSchema = z.infer<typeof MxclusterSchema>

export const MxedgeSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['95ddd29a-6a3c-929e-a431-51a5b09f36a6'], readOnly: true })
      .exactOptional(),
    magic: z
      .string()
      .meta({ examples: ['L-NpT5gi-ADR8WTFd4EiQPY3cP5WdSoD'], readOnly: true })
      .exactOptional(),
    model: z.string().meta({ examples: ['ME-100'] }),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    mxagent_registered: z.boolean().meta({ readOnly: true }).exactOptional(),
    mxcluster_id: z
      .uuid()
      .meta({
        description: 'MxCluster this MxEdge belongs to',
        examples: ['572586b7-f97b-a22b-526c-8b97a3f609c4'],
      })
      .exactOptional(),
    mxedge_mgmt: z
      .object({
        mist_password: z
          .string()
          .meta({ examples: ['MIST_PASSWORD'] })
          .exactOptional(),
        root_password: z
          .string()
          .meta({ examples: ['ROOT_PASSWORD'] })
          .exactOptional(),
      })
      .exactOptional(),
    name: z.string().meta({ examples: ['Guest'] }),
    ntp_servers: z.array(z.string()).exactOptional(),
    oob_ip_config: z
      .object({
        dns: z
          .array(z.string().meta({ examples: ['"8.8.8.8"'] }))
          .default(['8.8.8.8', '8.8.4.4'])
          .meta({ description: 'if `type`=`static`' })
          .exactOptional(),
        gateway: z
          .string()
          .meta({ description: 'if `type`=`static`', examples: ['10.2.1.254'] })
          .exactOptional(),
        ip: z
          .string()
          .meta({ description: 'if `type`=`static`', examples: ['10.2.1.2'] })
          .exactOptional(),
        netmask: z
          .string()
          .meta({ description: 'if `type`=`static`', examples: ['255.255.255.0'] })
          .exactOptional(),
        type: z
          .enum(['static', 'dhcp'])
          .default('dhcp')
          .meta({ examples: ['static'] })
          .exactOptional(),
      })
      .meta({ description: 'ip configuration of the Mist Edge out-of-band management interface' })
      .exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    proxy: z
      .object({
        url: z
          .string()
          .meta({
            description: 'Proxy Configuration to talk to Mist',
            examples: ['http://proxy.internal:8080/'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    services: z
      .array(z.string().default('tunterm'))
      .meta({ description: 'list of services to run, tunterm only for now' })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    tunterm_dhcpd_config: z
      .looseObject({
        enabled: z.boolean().default(false).exactOptional(),
        servers: z
          .array(z.string())
          .meta({ description: 'list of DHCP servers; required if `type`==`relay`' })
          .exactOptional(),
        type: z.literal('relay').default('relay').exactOptional(),
      })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['enabled', 'servers', 'type'].includes(key) ||
            z
              .object({
                enabled: z.boolean().default(false).exactOptional(),
                servers: z
                  .array(z.string())
                  .meta({ description: 'list of DHCP servers; required if `type`==`relay`' })
                  .exactOptional(),
                type: z.literal('relay').default('relay').exactOptional(),
              })
              .safeParse(value).success,
        ),
      )
      .meta({ description: 'global and per-VLAN. The property key is the VLAN ID' })
      .exactOptional(),
    tunterm_extra_routes: z
      .record(z.string(), z.object({ via: z.string().exactOptional() }))
      .meta({ description: 'The property key is a CIDR' })
      .exactOptional(),
    tunterm_igmp_snooping_config: z
      .object({
        enabled: z.boolean().default(false).exactOptional(),
        querier: z
          .object({
            max_response_time: z
              .int()
              .meta({
                description: 'querier’s query response interval, in tenths-of-seconds',
                examples: [10],
              })
              .exactOptional(),
            mtu: z
              .int()
              .meta({
                description: 'the MTU we use (needed when forming large IGMPv3 Reports)',
                examples: [1500],
              })
              .exactOptional(),
            query_interval: z
              .int()
              .meta({ description: 'querier’s query interval, in seconds', examples: [125] })
              .exactOptional(),
            robustness: z
              .int()
              .min(1)
              .max(7)
              .meta({ description: 'querier’s robustness ' })
              .exactOptional(),
            version: z
              .int()
              .meta({ description: 'querier’s maximum protocol version', examples: [3] })
              .exactOptional(),
          })
          .exactOptional(),
        vlan_ids: z
          .array(z.int().meta({ examples: [2] }))
          .meta({ description: 'the list of vlans on which tunterm performs IGMP snooping' })
          .exactOptional(),
      })
      .exactOptional(),
    tunterm_ip_config: z
      .object({
        gateway: z.string().meta({ examples: ['10.2.1.254'] }),
        ip: z.string().meta({ description: 'untagged VLAN', examples: ['10.2.1.1'] }),
        netmask: z.string().meta({ examples: ['255.255.255.0'] }),
      })
      .meta({ description: 'ip configuration of the Mist Tunnel interface' })
      .exactOptional(),
    tunterm_monitoring: z.array(SiteTuntermMonitoringSchema).exactOptional(),
    tunterm_other_ip_configs: z
      .record(z.string(), z.object({ ip: z.string(), netmask: z.string() }))
      .meta({ description: 'ip configs by VLAN ID. The property key is the VLAN ID' })
      .exactOptional(),
    tunterm_port_config: z
      .object({
        downstream_ports: z
          .array(z.string())
          .meta({ description: 'list of ports to be used for downstream (to AP) purpose' })
          .exactOptional(),
        separate_upstream_downstream: z
          .boolean()
          .default(false)
          .meta({
            description:
              'weather to separate upstream / downstream ports. default is false where all ports will be used.',
          })
          .exactOptional(),
        upstream_port_vlan_id: z
          .int()
          .default(1)
          .meta({ description: 'native VLAN id for upstream ports', examples: [30] })
          .exactOptional(),
        upstream_ports: z
          .array(z.string())
          .meta({ description: 'list of ports to be used for upstrea purpose (to LAN)' })
          .exactOptional(),
      })
      .meta({ description: 'ethernet port configurations' })
      .exactOptional(),
    tunterm_registered: z.boolean().meta({ readOnly: true }).exactOptional(),
    tunterm_switch_config: z
      .looseObject({ enabled: z.boolean().exactOptional() })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['enabled'].includes(key) ||
            z
              .object({
                port_vlan_id: z.int().exactOptional(),
                vlan_ids: z.array(z.union([z.int(), z.string()])).exactOptional(),
              })
              .safeParse(value).success,
        ),
      )
      .meta({ description: 'if custom vlan settings are desired' })
      .exactOptional(),
    versions: z
      .object({ mxagent: z.string().exactOptional(), tuntnerm: z.string().exactOptional() })
      .exactOptional(),
  })
  .meta({ description: 'MxEdge' })

export type MxedgeSchema = z.infer<typeof MxedgeSchema>

export const MxedgeMgmtSchema = z.object({
  mist_password: z.string().exactOptional(),
  root_password: z.string().exactOptional(),
})

export type MxedgeMgmtSchema = z.infer<typeof MxedgeMgmtSchema>

export const MxedgeUpgradeResponseSchema = z
  .object({
    channel: z.string().min(1),
    counts: z.object({ failed: z.int(), queued: z.int(), success: z.int(), upgrading: z.int() }),
    id: z.string().min(1),
    status: z.string().min(1),
    strategy: z.string().min(1),
    versions: z.object({}),
  })
  .meta({ description: '' })

export type MxedgeUpgradeResponseSchema = z.infer<typeof MxedgeUpgradeResponseSchema>

export const MxtunnelSchema = z
  .object({
    anchor_mxtunnel_ids: z
      .array(z.uuid().meta({ examples: ['1e970fec-0a7a-4d73-a472-3ef3b6a456aa'] }))
      .meta({ description: 'list of anchor mxtunnels used for forming edge to edge tunnels' })
      .exactOptional(),
    auto_preemption: z
      .object({
        day_of_week: z
          .enum(['any', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'])
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'whether auto preemption should happen' })
          .exactOptional(),
        time_of_day: z
          .string()
          .meta({
            description:
              'any / HH:MM (24-hour format). Preemption will happen within 15 mins of this time',
          })
          .exactOptional(),
      })
      .exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    hello_interval: z
      .int()
      .min(1)
      .max(300)
      .nullable()
      .default(60)
      .meta({
        description:
          'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by `hello_retries`.',
      })
      .exactOptional(),
    hello_retries: z.int().min(2).max(30).nullable().default(7).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    ipsec: z
      .object({
        dns_servers: z.array(z.string()).nullable().exactOptional(),
        dns_suffix: z.array(z.string()).exactOptional(),
        enabled: z.boolean().exactOptional(),
        extra_routes: z
          .array(z.object({ dest: z.string().exactOptional(), next_hop: z.ipv4().exactOptional() }))
          .exactOptional(),
        split_tunnel: z.boolean().exactOptional(),
        use_mxedge: z.boolean().exactOptional(),
      })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    mtu: z
      .int()
      .min(0)
      .max(1500)
      .default(0)
      .meta({ description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU' })
      .exactOptional(),
    mxcluster_ids: z
      .array(z.uuid())
      .meta({ description: 'list of mxclusters to deploy this tunnel to' })
      .exactOptional(),
    name: z.string().nullable().exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    protocol: z.enum(['udp', 'ip']).default('udp').exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    vlan_ids: z
      .array(z.int())
      .meta({ description: 'list of vlan_ids that will be used' })
      .exactOptional(),
  })
  .meta({ description: 'MxTunnel' })

export type MxtunnelSchema = z.infer<typeof MxtunnelSchema>

export const NacRuleMatchingSchema = z.object({
  auth_type: z.enum(['cert', 'idp', 'mab', 'psk']).default('cert').exactOptional(),
  nactags: z.array(z.string()).exactOptional(),
  port_types: z.array(z.enum(['wireless', 'wired'])).exactOptional(),
  site_ids: z.array(z.uuid()).meta({ description: 'list of site ids to match' }).exactOptional(),
  sitegroup_ids: z
    .array(z.uuid())
    .meta({ description: 'list of sitegroup ids to match' })
    .exactOptional(),
})

export type NacRuleMatchingSchema = z.infer<typeof NacRuleMatchingSchema>

export const NacRuleSchema = z.object({
  action: z.enum(['allow', 'block']),
  apply_tags: z
    .array(z.string())
    .meta({ description: 'all optional, this goes into Access-Accept' })
    .exactOptional(),
  created_time: z.int().meta({ readOnly: true }).exactOptional(),
  enabled: z.boolean().default(true).meta({ description: 'enabled or not' }).exactOptional(),
  id: z.uuid().min(1).meta({ readOnly: true }).exactOptional(),
  matching: NacRuleMatchingSchema.exactOptional(),
  modified_time: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string(),
  not_matching: NacRuleMatchingSchema.exactOptional(),
  order: z
    .number()
    .meta({ description: 'the order of the rule, lower value implies higher priority' })
    .exactOptional(),
  org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
})

export type NacRuleSchema = z.infer<typeof NacRuleSchema>

export const NacTagSchema = z.object({
  created_time: z.number().meta({ readOnly: true }).exactOptional(),
  gbp_tag: z.int().meta({ description: 'if `type`==`gbp_tag`' }).exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  match: z
    .enum([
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
    ])
    .meta({ description: 'if `type`==`match`' })
    .exactOptional(),
  modified_time: z.number().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1),
  org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  radius_group: z.string().meta({ description: 'if `type`==`radius_group`' }).exactOptional(),
  type: z.enum(['match', 'radius_group', 'vlan', 'gbp_tag']),
  values: z.array(z.string()).meta({ description: 'if `type`==`match`' }).exactOptional(),
  vlan: z.string().meta({ description: 'if `type`==`vlan`' }).exactOptional(),
})

export type NacTagSchema = z.infer<typeof NacTagSchema>

export const RemoteSyslogSchema = z.object({
  archive: z
    .object({
      files: z
        .int()
        .meta({ examples: [111] })
        .exactOptional(),
      size: z
        .string()
        .meta({ examples: ['5m'] })
        .exactOptional(),
    })
    .exactOptional(),
  console: z
    .object({
      contents: z
        .array(
          z.object({
            facility: z
              .enum([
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
              ])
              .exactOptional(),
            severity: z
              .enum(['any', 'alert', 'emergency', 'critical', 'warning', 'info', 'notice', 'error'])
              .exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .exactOptional(),
  enabled: z.boolean().default(false).exactOptional(),
  files: z
    .array(
      z.object({
        archive: z
          .object({
            files: z
              .int()
              .meta({ examples: [10] })
              .exactOptional(),
            size: z
              .string()
              .meta({ examples: ['5m'] })
              .exactOptional(),
          })
          .exactOptional(),
        contents: z
          .array(
            z.object({
              facility: z
                .enum([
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
                ])
                .exactOptional(),
              severity: z
                .enum([
                  'any',
                  'alert',
                  'emergency',
                  'critical',
                  'warning',
                  'info',
                  'notice',
                  'error',
                ])
                .exactOptional(),
            }),
          )
          .exactOptional(),
        explicit_priority: z.boolean().exactOptional(),
        file: z
          .string()
          .meta({ examples: ['file-name'] })
          .exactOptional(),
        match: z
          .string()
          .meta({ examples: ['!alarm|ntp|errors.crc_error[chan]'] })
          .exactOptional(),
        structured_data: z.boolean().exactOptional(),
      }),
    )
    .exactOptional(),
  network: z
    .string()
    .meta({
      description:
        'if source_address is configured, will use the vlan firstly otherwise use source_ip',
    })
    .exactOptional(),
  send_to_all_servers: z.boolean().default(true).exactOptional(),
  servers: z
    .array(
      z.object({
        contents: z
          .array(
            z.object({
              facility: z
                .enum([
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
                ])
                .exactOptional(),
              severity: z
                .enum([
                  'any',
                  'alert',
                  'emergency',
                  'critical',
                  'warning',
                  'info',
                  'notice',
                  'error',
                ])
                .exactOptional(),
            }),
          )
          .exactOptional(),
        explicit_priority: z.boolean().exactOptional(),
        facility: z
          .enum([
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
          ])
          .exactOptional(),
        host: z
          .string()
          .meta({ examples: ['syslogd.internal'] })
          .exactOptional(),
        match: z
          .string()
          .meta({ examples: ['!alarm|ntp|errors.crc_error[chan]'] })
          .exactOptional(),
        port: z.int().default(514).exactOptional(),
        protocol: z.enum(['udp', 'tcp']).default('udp').exactOptional(),
        routing_instance: z
          .string()
          .meta({ examples: ['routing-instance-name'] })
          .exactOptional(),
        severity: z
          .enum(['any', 'alert', 'emergency', 'critical', 'warning', 'info', 'notice', 'error'])
          .exactOptional(),
        source_address: z
          .string()
          .meta({
            description:
              'if source_address is configured, will use the vlan firstly otherwise use source_ip',
          })
          .exactOptional(),
        structured_data: z.boolean().exactOptional(),
        tag: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
  time_format: z.enum(['millisecond', 'year', 'year millisecond']).exactOptional(),
  users: z
    .array(
      z.object({
        contents: z
          .array(
            z.object({
              facility: z
                .enum([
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
                ])
                .exactOptional(),
              severity: z
                .enum([
                  'any',
                  'alert',
                  'emergency',
                  'critical',
                  'warning',
                  'info',
                  'notice',
                  'error',
                ])
                .exactOptional(),
            }),
          )
          .exactOptional(),
        match: z
          .string()
          .meta({ examples: ['"!alarm|ntp|errors.crc_error[chan]"'] })
          .exactOptional(),
        user: z
          .string()
          .meta({ examples: ['*'] })
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type RemoteSyslogSchema = z.infer<typeof RemoteSyslogSchema>

export const TemplateSwitchMatchingSchema = z
  .object({
    enable: z.boolean().exactOptional(),
    rules: z
      .array(
        z
          .looseObject({
            additional_config_cmds: z.array(z.string()).exactOptional(),
            match_role: z.string().meta({ description: 'role to match' }).exactOptional(),
            name: z.string().exactOptional(),
            port_config: z.record(z.string(), JunosPortConfigSchema).exactOptional(),
            switch_mgmt: z
              .object({
                ap_affinity_threshold: z
                  .string()
                  .meta({ examples: ['10'] })
                  .exactOptional(),
                config_revert_timer: z.int().default(10).exactOptional(),
                dhcp_option_fqdn: z
                  .boolean()
                  .default(false)
                  .meta({ description: 'Enable to provide the FQDN with DHCP option 81' })
                  .exactOptional(),
                mxedge_proxy_host: z.string().exactOptional(),
                mxedge_proxy_port: z.int().default(2222).exactOptional(),
                use_mxedge_proxy: z.boolean().default(false).exactOptional(),
              })
              .exactOptional(),
          })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                [
                  'additional_config_cmds',
                  'match_role',
                  'name',
                  'port_config',
                  'switch_mgmt',
                ].includes(key) ||
                z
                  .string()
                  .meta({
                    description:
                      'property key define the type of matching, value is the string to match. e.g: `match_name[0:3]`, `match_name[2:6]`, `match_model`,  `match_model[0-6]`',
                  })
                  .safeParse(value).success,
            ),
          ),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'Switch template' })

export type TemplateSwitchMatchingSchema = z.infer<typeof TemplateSwitchMatchingSchema>

export const NetworktemplateSchema = z
  .object({
    additional_config_cmds: z.array(z.string()).exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    dhcp_snooping: JunosDhcpSnoopingSchema.exactOptional(),
    dns_servers: z.array(z.string()).exactOptional(),
    dns_suffix: z.array(z.string()).exactOptional(),
    extra_routes: z
      .record(
        z.string(),
        z
          .object({ via: z.string().meta({ description: 'Next-hop address' }).exactOptional() })
          .meta({ description: 'Property key is the destination CIDR or network name' }),
      )
      .exactOptional(),
    group_tags: z.object({}).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    mist_nac: z
      .object({ enabled: z.boolean().exactOptional(), network: z.string().exactOptional() })
      .meta({ description: 'enable mist_nac to use radsec' })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().exactOptional(),
    networks: z
      .record(
        z.string(),
        z.object({
          subnet: z
            .string()
            .meta({ examples: ['192.168.1.0/24'] })
            .exactOptional(),
          vlan_id: z
            .int()
            .meta({ examples: [10] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The property key is network name' })
      .exactOptional(),
    ntp_servers: z.array(z.string()).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    port_usages: z
      .looseObject({ dynamic: JunosPortUsagesDynamicSchema.exactOptional() })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['dynamic'].includes(key) || JunosPortUsagesSchema.safeParse(value).success,
        ),
      )
      .meta({ description: 'The property key is the port profile name' })
      .exactOptional(),
    radius_config: JunosRadiusConfigSchema.exactOptional(),
    remote_syslog: RemoteSyslogSchema.exactOptional(),
    snmp_config: JunosSnmpConfigSchema.exactOptional(),
    switch_matching: TemplateSwitchMatchingSchema.exactOptional(),
    switch_mgmt: z
      .object({
        config_revert: z.int().default(10).exactOptional(),
        protect_re: z
          .object({ enabled: z.boolean().default(false).exactOptional() })
          .exactOptional(),
        root_password: z.string().exactOptional(),
        tacacs: z
          .object({
            acct_servers: z
              .array(
                z.object({
                  host: z.string().exactOptional(),
                  port: z.string().exactOptional(),
                  secret: z.string().exactOptional(),
                  timeout: z.int().default(10).exactOptional(),
                }),
              )
              .exactOptional(),
            enabled: z.boolean().exactOptional(),
            network: z.string().exactOptional(),
            tacplus_servers: z
              .array(
                z.object({
                  host: z.string().exactOptional(),
                  port: z.string().exactOptional(),
                  secret: z.string().exactOptional(),
                  timeout: z.int().default(10).exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    vrf_config: z.object({ enabled: z.boolean().default(false).exactOptional() }).exactOptional(),
    vrf_instances: z
      .record(
        z.string(),
        z.object({
          extra_routes: z
            .record(
              z.string(),
              z.object({
                via: z.string().meta({ description: 'Next-hop address' }).exactOptional(),
              }),
            )
            .meta({ description: 'Property key is the destination CIDR (e.g. "10.0.0.0/8")' })
            .exactOptional(),
          networks: z.array(z.string()).exactOptional(),
        }),
      )
      .meta({ description: 'Property key is the VRF name' })
      .exactOptional(),
  })
  .meta({ description: 'Network Template' })

export type NetworktemplateSchema = z.infer<typeof NetworktemplateSchema>

export const NoteSchema = z.object({
  note: z.string().meta({ description: 'Some text note describing the intent' }).exactOptional(),
})

export type NoteSchema = z.infer<typeof NoteSchema>

export const OauthAppStatusSchema = z.object({
  accounts: z
    .array(
      z.object({
        account_id: z
          .string()
          .meta({ description: 'Linked apps(zoom/teams) account id' })
          .exactOptional(),
        error: z
          .string()
          .meta({
            description:
              'This error is provided only when the apps(zoom) account refresh token fails in the backend',
          })
          .exactOptional(),
        last_status: z
          .xor([z.int(), z.string()])
          .meta({
            description: 'Is the last data pull for apps(zoom/teams) account is successful or not',
          })
          .exactOptional(),
        last_sync: z.xor([z.int(), z.string()]).exactOptional(),
        linked_by: z
          .string()
          .meta({ description: 'First name of the user who linked the apps(zoom/teams) account' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Name of the company whose (zoom/teams) account mist has subscribed to',
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'List of linked apps(zoom/teams) account details' })
    .exactOptional(),
  authorization_url: z
    .string()
    .meta({ description: 'Only if `forward_url` is set in the request' })
    .exactOptional(),
  linked: z
    .boolean()
    .meta({
      description:
        'OAuth application linked status, is mist portal authorized with the OAuth appliation',
    })
    .exactOptional(),
})

export type OauthAppStatusSchema = z.infer<typeof OauthAppStatusSchema>

export const OrgSchema = z
  .object({
    alarmtemplate_id: z.uuid().nullable().exactOptional(),
    allow_mist: z.boolean().default(true).exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    msp_id: z.uuid().nullable().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    orggroup_ids: z.array(z.uuid()).default([]).exactOptional(),
    session_expiry: z.number().default(1440).exactOptional(),
  })
  .meta({
    description:
      'An organization usualy represents a customer - which has inventories, licenses. An Organization can contain multiple sites. A site usually represents a deployment at the same location (a campus, an office).',
  })

export type OrgSchema = z.infer<typeof OrgSchema>

export const OrgAutoRulesSchema = z
  .object({
    expression: z
      .string()
      .nullable()
      .meta({
        description:
          '"[0:3]"            // "abcdef" -> "abc"\n"split(.)[1]"      // "a.b.c" -> "b"\n"split(-)[1][0:3]" // "a1234-b5678-c90" -> "b56"  ',
        examples: ['split(.)[1]'],
      })
      .exactOptional(),
    model: z.string().exactOptional(),
    prefix: z
      .string()
      .nullable()
      .meta({ examples: ['XX-'] })
      .exactOptional(),
    src: z.enum(['name', 'subnet', 'lldp_system_name', 'dns_suffix', 'model', 'lldp_port_desc']),
    subnet: z.string().exactOptional(),
    suffix: z
      .string()
      .nullable()
      .meta({ examples: ['-YY'] })
      .exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ description: 'auto_rules in org settings' })

export type OrgAutoRulesSchema = z.infer<typeof OrgAutoRulesSchema>

export const OrgDeviceUpgradeResponseSchema = z.object({
  enable_p2p: z
    .boolean()
    .meta({ description: 'whether to allow local AP-to-AP FW upgrade' })
    .exactOptional(),
  force: z
    .boolean()
    .meta({
      description: 'whether to force upgrade when requested version is same as running version',
    })
    .exactOptional(),
  id: z.uuid().min(1).meta({ description: 'unique id for the upgrade', readOnly: true }),
  start_time: z.number().meta({ description: 'upgrade start time in epoch' }).exactOptional(),
  status: z
    .enum(['created', 'in_progress', 'completed', 'canceled'])
    .meta({ description: 'status upgrade is in' })
    .exactOptional(),
  strategy: z
    .literal('big_bang')
    .default('big_bang')
    .meta({ description: 'upgrade strategy' })
    .exactOptional(),
  target_version: z.string().min(1).meta({ description: 'version to upgrade to' }).exactOptional(),
  upgrades: z
    .array(
      z.object({
        site_id: z.uuid().exactOptional(),
        upgrade: z
          .object({
            id: z.uuid().exactOptional(),
            start_time: z
              .int()
              .meta({ description: 'upgrade start time in epoch' })
              .exactOptional(),
            status: z
              .enum(['created', 'in_progress', 'completed', 'cancelled'])
              .meta({ description: 'status upgrade is in' })
              .exactOptional(),
            targets: z
              .object({
                downloaded: z
                  .array(z.uuid())
                  .meta({ description: 'devices which have the firmware downloaded' })
                  .exactOptional(),
                failed: z
                  .array(z.uuid())
                  .meta({ description: 'devices which have the failed to upgrade' })
                  .exactOptional(),
                reboot_in_progress: z
                  .array(z.uuid())
                  .meta({ description: 'devices which are rebooting' })
                  .exactOptional(),
                rebooted: z
                  .array(z.uuid())
                  .meta({ description: 'devices which have rebooted successfully' })
                  .exactOptional(),
                scheduled: z
                  .array(z.uuid())
                  .meta({ description: 'devices which cloud has scheduled an upgrade' })
                  .exactOptional(),
                skipped: z
                  .array(z.uuid())
                  .meta({
                    description:
                      'devices which have skipped upgrade since requested version was same as running version. Use `force` to always upgrade',
                  })
                  .exactOptional(),
                upgraded: z
                  .array(z.uuid())
                  .meta({ description: 'devices which have upgraded successfully' })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type OrgDeviceUpgradeResponseSchema = z.infer<typeof OrgDeviceUpgradeResponseSchema>

export const OrgInfoSchema = z
  .object({
    alarmtemplate_id: z.uuid().nullable().exactOptional(),
    allow_mist: z.boolean().default(true).exactOptional(),
    created_time: z
      .number()
      .meta({ examples: [1652905706], readOnly: true })
      .exactOptional(),
    id: z.uuid().meta({ examples: ['2818e386-8dec-2562-9ede-5b8a0fbbdc71'], readOnly: true }),
    modified_time: z
      .number()
      .meta({ examples: [1652905706], readOnly: true })
      .exactOptional(),
    msp_id: z
      .uuid()
      .meta({ examples: ['b9d42c2e-88ee-41f8-b798-f009ce7fe909'] })
      .exactOptional(),
    msp_logo_url: z
      .url()
      .meta({
        description: 'logo uploaded by the MSP with advanced tier, only present if provided',
        examples: ['https://.../logo/b9d42c2e-88ee-41f8-b798-f009ce7fe909.jpeg'],
        readOnly: true,
      })
      .exactOptional(),
    msp_name: z
      .string()
      .meta({
        description: 'name of the msp the org belongs to',
        examples: ['MSP'],
        readOnly: true,
      })
      .exactOptional(),
    name: z.string().meta({ examples: ['Org'] }),
    orggroup_ids: z.array(z.uuid()).exactOptional(),
    session_expiry: z
      .number()
      .default(1440)
      .meta({ examples: [1440] })
      .exactOptional(),
  })
  .meta({ description: '' })

export type OrgInfoSchema = z.infer<typeof OrgInfoSchema>

export const TacacsSchema = z.object({
  acct_servers: z
    .array(
      z.object({
        host: z.string().exactOptional(),
        port: z.int().exactOptional(),
        secret: z.string().exactOptional(),
        timeout: z.int().min(1).max(90).default(10).exactOptional(),
      }),
    )
    .exactOptional(),
  enabled: z.boolean().exactOptional(),
  network: z
    .string()
    .meta({ description: 'which network the TACACS server resides' })
    .exactOptional(),
  tacplus_servers: z
    .array(
      z.object({
        host: z.string().exactOptional(),
        port: z.int().exactOptional(),
        secret: z.string().exactOptional(),
        timeout: z.int().min(1).max(90).default(10).exactOptional(),
      }),
    )
    .exactOptional(),
})

export type TacacsSchema = z.infer<typeof TacacsSchema>

export const SimpleAlertSchema = z
  .object({
    arp_failure: z
      .object({
        client_count: z.int().default(10).exactOptional(),
        duration: z
          .int()
          .min(5)
          .max(60)
          .default(20)
          .meta({ description: 'failing within minutes' })
          .exactOptional(),
        incident_count: z.int().default(10).exactOptional(),
      })
      .exactOptional(),
    dhcp_failure: z
      .object({
        client_count: z.int().default(10).exactOptional(),
        duration: z
          .int()
          .min(5)
          .max(60)
          .default(10)
          .meta({ description: 'failing within minutes' })
          .exactOptional(),
        incident_count: z.int().default(20).exactOptional(),
      })
      .exactOptional(),
    dns_failure: z
      .object({
        client_count: z.int().default(20).exactOptional(),
        duration: z
          .int()
          .min(5)
          .max(60)
          .default(10)
          .meta({ description: 'failing within minutes' })
          .exactOptional(),
        incident_count: z.int().default(30).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Set of heuristic rules will be enabled when marvis subscription is not available.\nIt triggers when, in a Z minute window, there are more than Y distinct client encountring over X failures',
  })

export type SimpleAlertSchema = z.infer<typeof SimpleAlertSchema>

export const OrgSettingSchema = z
  .object({
    auto_device_naming: z
      .object({
        enable: z.boolean().exactOptional(),
        rules: z.array(OrgAutoRulesSchema).nullable().exactOptional(),
      })
      .exactOptional(),
    auto_deviceprofile_assignment: z
      .object({
        enable: z.boolean().exactOptional(),
        rules: z.array(OrgAutoRulesSchema).nullable().exactOptional(),
      })
      .exactOptional(),
    auto_site_assignment: z
      .object({
        enable: z.boolean().exactOptional(),
        rules: z.array(OrgAutoRulesSchema).nullable().exactOptional(),
      })
      .exactOptional(),
    blacklist_url: z
      .string()
      .meta({ examples: ['https://papi.s3.amazonaws.com/blacklist/xxx...'], readOnly: true })
      .exactOptional(),
    cacerts: z
      .array(
        z
          .string()
          .meta({
            examples: [
              '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
            ],
          }),
      )
      .meta({ description: 'list of PEM-encoded ca certs' })
      .exactOptional(),
    celona: z
      .object({
        api_key: z
          .string()
          .meta({ examples: ['$2a$04$OkaLCoJn6rDjR8ha.oduQVDST3.kJNIrte'] })
          .exactOptional(),
        api_prefix: z
          .string()
          .meta({ examples: ['cc3273fcb016470e'] })
          .exactOptional(),
      })
      .exactOptional(),
    cloudshark: z
      .object({
        apitoken: z
          .string()
          .meta({ examples: ['accbd6f10c6d05c3'] })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'if using CS Enteprise',
            examples: ['https://cloudshark.hosted.domain'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    cradlepoint: z
      .object({
        cp_api_id: z
          .string()
          .meta({ examples: ['84446d61-2206-4ea5-855a-0043f980be54'] })
          .exactOptional(),
        cp_api_key: z
          .string()
          .meta({ examples: ['79c329da9893e34099c7d8ad5cb9c941'] })
          .exactOptional(),
        ecm_api_id: z
          .string()
          .meta({ examples: ['73446d61-2206-4ea5-855a-0043f980be62'] })
          .exactOptional(),
        ecm_api_key: z
          .string()
          .meta({ examples: ['68b329da9893e34099c7d8ad5cb9c940'] })
          .exactOptional(),
      })
      .exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    device_cert: z
      .object({
        cert: z
          .string()
          .meta({
            examples: [
              '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
            ],
          })
          .exactOptional(),
        key: z
          .string()
          .meta({ examples: ['-----BEGIN PRI...'] })
          .exactOptional(),
      })
      .meta({ description: 'common device cert, optional' })
      .exactOptional(),
    device_updown_threshold: z
      .int()
      .min(0)
      .max(30)
      .default(0)
      .meta({
        description:
          'enable threshold-based device down delivery via \n1) device-updowns webhooks topic, \n2) Mist Alert Framework; e.g. send AP/SW/GW down event only if AP/SW/GW Up is not seen within the threshold in minutes; 0 - 240, default is 0 (trigger immediate)',
      })
      .exactOptional(),
    disable_pcap: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to disallow Mist to analyze pcap files (this is required for marvis pcap)',
      })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    gateway_mgmt: z
      .object({
        app_probing: z
          .object({
            apps: z
              .array(z.string())
              .meta({ description: 'app-keys from /api/v1/const/applications' })
              .exactOptional(),
          })
          .exactOptional(),
        app_usage: z.boolean().exactOptional(),
        tacacs: TacacsSchema.exactOptional(),
      })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    installer: z
      .object({
        allow_all_devices: z.boolean().exactOptional(),
        allow_all_sites: z.boolean().exactOptional(),
        extra_site_ids: z
          .array(z.uuid().meta({ examples: ['4ac1dcf4-9d8b-7211-65c4-057819f0862b'] }))
          .exactOptional(),
        grace_period: z.number().exactOptional(),
      })
      .exactOptional(),
    juniper: z
      .object({
        accounts: z
          .array(
            z.object({ linked_by: z.string().exactOptional(), name: z.string().exactOptional() }),
          )
          .exactOptional(),
        customer_name: z.string().exactOptional(),
        linked: z.boolean().exactOptional(),
      })
      .exactOptional(),
    mgmt: z
      .object({
        mxtunnel_ids: z
          .array(z.uuid().meta({ examples: ['08cd7499-5841-51c8-e663-fb16b6f3b45e'] }))
          .meta({ description: 'list of Mist Tunnels' })
          .exactOptional(),
        use_mxtunnel: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to use Mist Tunnel for mgmt connectivity,  this takes precedence over use_wxtunnel',
          })
          .exactOptional(),
        use_wxtunnel: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to use wxtunnel for mgmt connectivity' })
          .exactOptional(),
      })
      .meta({ description: 'management-related properties' })
      .exactOptional(),
    mist_nac: z
      .object({
        cacerts: z
          .string()
          .meta({
            description: 'the CA certs we use to verify client certs',
            examples: [
              '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
            ],
          })
          .exactOptional(),
        default_idp_id: z
          .string()
          .meta({
            description:
              'use this IDP when no explicit realm present in the incoming username/CN OR when no IDP is explicitly mapped to the incoming realm.',
          })
          .exactOptional(),
        idps: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['4c441a74-d0de-32c4-78a7-a05e00d080ae'], readOnly: true })
                .exactOptional(),
              realm: z
                .array(z.string().meta({ examples: ['abc'] }))
                .meta({
                  description:
                    'which realm should trigger this IDP.\nwe extract user realm from\n1. Username-AVP (`mist.com` from john@mist.com)\n2. Cert CN ',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        server_cert: z
          .object({
            cert: z
              .string()
              .meta({
                examples: [
                  '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
                ],
              })
              .exactOptional(),
            key: z
              .string()
              .meta({ examples: ['-----BEGIN PRI...'] })
              .exactOptional(),
          })
          .meta({ description: 'radius server cert to be presented in EAP TLS' })
          .exactOptional(),
      })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    mxedge_mgmt: MxedgeMgmtSchema.exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    password_policy: z
      .object({
        enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'whether the policy is enabled' })
          .exactOptional(),
        freshness: z
          .int()
          .meta({ description: 'days, required if password policy is enabled', examples: [60] })
          .exactOptional(),
        min_length: z
          .int()
          .default(8)
          .meta({ description: 'required password length' })
          .exactOptional(),
        requires_special_char: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to require special character' })
          .exactOptional(),
        requires_two_factor_auth: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to require two-factor auth' })
          .exactOptional(),
      })
      .meta({ description: 'password policy' })
      .exactOptional(),
    pcap: z
      .object({
        bucket: z
          .string()
          .meta({ examples: ['myorg-pcap'] })
          .exactOptional(),
        max_pkt_len: z
          .int()
          .max(128)
          .default(128)
          .meta({ description: 'max_len of non-management packets to capture', examples: [128] })
          .exactOptional(),
      })
      .exactOptional(),
    pcap_bucket_verified: z.boolean().exactOptional(),
    remote_syslog: RemoteSyslogSchema.exactOptional(),
    security: z
      .object({
        disable_local_ssh: z
          .boolean()
          .meta({
            description:
              'whether to disable local SSH (by default, local SSH is enabled with allow_mist in Org is enabled',
          })
          .exactOptional(),
        fips_zeroize_password: z
          .string()
          .meta({
            description: 'password required to zeroize devices (FIPS) on site level',
            examples: ['NUKETHESITE'],
          })
          .exactOptional(),
        limit_ssh_access: z
          .boolean()
          .default(false)
          .meta({
            description: 'whether to allow certain SSH keys to SSH into the AP (see Site:Setting)',
          })
          .exactOptional(),
      })
      .exactOptional(),
    simple_alert: SimpleAlertSchema.exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    switch_mgmt: z
      .object({
        ap_affinity_threshold: z
          .int()
          .default(12)
          .meta({
            description:
              'If the field is set in both site/setting and org/setting, the value from site/setting will be used.',
            examples: [10],
          })
          .exactOptional(),
      })
      .exactOptional(),
    tags: z.array(z.string()).meta({ description: 'list of tags' }).exactOptional(),
    ui_idle_timeout: z
      .int()
      .min(0)
      .max(480)
      .default(0)
      .meta({
        description:
          'automatically logout the user when UI session is inactive. `0` means disabled',
        examples: [10],
      })
      .exactOptional(),
    vpn_options: z
      .object({ as_base: z.int().min(1).max(4294967295).exactOptional() })
      .exactOptional(),
  })
  .meta({ description: 'Org Settings' })

export type OrgSettingSchema = z.infer<typeof OrgSettingSchema>

export const OrggroupSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    org_ids: z.array(z.uuid()).exactOptional(),
  })
  .meta({ description: 'Organizations Group' })

export type OrggroupSchema = z.infer<typeof OrggroupSchema>

export const PortalTemplateSchema = z
  .object({
    accessCodeAlternateEmail: z
      .string()
      .meta({ description: '“Please provide valid alternate email”' })
      .exactOptional(),
    alignment: z
      .string()
      .meta({ description: 'defines alignment on portal. “left” is default.' })
      .exactOptional(),
    authButtonAmazon: z
      .string()
      .meta({ description: 'label for Amazon auth button' })
      .exactOptional(),
    authButtonAzure: z
      .string()
      .meta({ description: 'label for Azure auth button' })
      .exactOptional(),
    authButtonEmail: z
      .string()
      .meta({ description: 'label for Email auth button' })
      .exactOptional(),
    authButtonFacebook: z
      .string()
      .meta({ description: 'label for Facebook auth button' })
      .exactOptional(),
    authButtonGoogle: z
      .string()
      .meta({ description: 'label for Google auth button' })
      .exactOptional(),
    authButtonMicrosoft: z
      .string()
      .meta({ description: 'label for Microsoft auth button' })
      .exactOptional(),
    authButtonPassphrase: z
      .string()
      .meta({ description: 'label for passphrase auth button' })
      .exactOptional(),
    authButtonSms: z.string().meta({ description: 'label for SMS auth button' }).exactOptional(),
    authButtonSponsor: z
      .string()
      .meta({ description: 'label for Sponsor auth button' })
      .exactOptional(),
    authLabel: z.string().meta({ description: '“Connect to WiFi with”' }).exactOptional(),
    backLink: z
      .string()
      .meta({ description: 'label of the link to go back to /logon' })
      .exactOptional(),
    color: z.string().meta({ description: '“#1074bc”' }).exactOptional(),
    colorDark: z.string().meta({ description: '“#0b5183”' }).exactOptional(),
    colorLight: z.string().meta({ description: '“#3589c6”' }).exactOptional(),
    company: z
      .boolean()
      .default(false)
      .meta({ description: 'whether company field is required' })
      .exactOptional(),
    companyError: z
      .string()
      .meta({ description: 'error message when company not provided' })
      .exactOptional(),
    companyLabel: z.string().meta({ description: 'label of company field' }).exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    email: z
      .boolean()
      .default(false)
      .meta({ description: 'whether email field is required' })
      .exactOptional(),
    emailAccessDomainError: z
      .string()
      .meta({
        description:
          'error message when a user has valid social login but doesn’t match specified email domains.',
      })
      .exactOptional(),
    emailCancel: z.string().meta({ description: '“Cancel”' }).exactOptional(),
    emailCodeError: z
      .string()
      .meta({ description: '“Please provide valid alternate email”' })
      .exactOptional(),
    emailError: z
      .string()
      .meta({ description: 'error message when email not provided' })
      .exactOptional(),
    emailFieldLabel: z.string().meta({ description: '“Enter your email address”' }).exactOptional(),
    emailLabel: z.string().meta({ description: 'label of email field' }).exactOptional(),
    emailMessage: z
      .string()
      .meta({
        description:
          '“We will email you an authentication code which you can use to connect to the WiFi network.”',
      })
      .exactOptional(),
    emailSubmit: z.string().meta({ description: '“Send Access Code”' }).exactOptional(),
    emailTitle: z.string().meta({ description: '“Sign in with Email”' }).exactOptional(),
    field1: z.boolean().meta({ description: 'whether to ask field1' }).exactOptional(),
    field1Error: z
      .string()
      .meta({ description: 'error message when field1 not provided' })
      .exactOptional(),
    field1Label: z.string().meta({ description: 'label of field1' }).exactOptional(),
    field1Required: z
      .boolean()
      .meta({ description: 'whether field1 is required field' })
      .exactOptional(),
    field2: z.boolean().meta({ description: 'whether to ask field2' }).exactOptional(),
    field2Error: z
      .string()
      .meta({ description: 'error message when field2 not provided' })
      .exactOptional(),
    field2Label: z.string().meta({ description: 'label of field2' }).exactOptional(),
    field2Required: z
      .boolean()
      .meta({ description: 'whether field2 is required field' })
      .exactOptional(),
    field3: z.boolean().meta({ description: 'whether to ask field3' }).exactOptional(),
    field3Error: z
      .string()
      .meta({ description: 'error message when field3 not provided' })
      .exactOptional(),
    field3Label: z.string().meta({ description: 'label of field3' }).exactOptional(),
    field3Required: z
      .boolean()
      .meta({ description: 'whether field3 is required field' })
      .exactOptional(),
    field4: z.boolean().meta({ description: 'whether to ask field4' }).exactOptional(),
    field4Error: z
      .string()
      .meta({ description: 'error message when field4 not provided' })
      .exactOptional(),
    field4Label: z.string().meta({ description: 'label of field4' }).exactOptional(),
    field4Required: z
      .boolean()
      .meta({ description: 'whether field4 is required field' })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    message: z
      .string()
      .meta({ description: '“Please enjoy the complimentary Wifi”' })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z
      .boolean()
      .default(false)
      .meta({ description: 'whether name field is required' })
      .exactOptional(),
    nameError: z
      .string()
      .meta({ description: 'error message when name not provided' })
      .exactOptional(),
    nameLabel: z.string().meta({ description: 'label of name field' }).exactOptional(),
    optout: z
      .boolean()
      .meta({ description: 'whether to display “Do Not Store My Personal Information”' })
      .exactOptional(),
    optoutLabel: z
      .string()
      .meta({ description: 'label for “Do Not Store My Personal Information”' })
      .exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    pageTitle: z.string().meta({ description: '“Welcome”' }),
    passphraseCancel: z.string().meta({ description: '“Cancel”' }).exactOptional(),
    passphraseError: z
      .string()
      .meta({ description: 'error message when invalid passphrase is provided' })
      .exactOptional(),
    passphraseLabel: z.string().meta({ description: 'Passphrase' }).exactOptional(),
    passphraseMessage: z.string().meta({ description: '“Login using passphrase”' }).exactOptional(),
    passphraseSubmit: z.string().meta({ description: '“Sign in”' }).exactOptional(),
    passphraseTitle: z
      .string()
      .meta({ description: 'Title for passphrase details page' })
      .exactOptional(),
    poweredBy: z
      .boolean()
      .default(true)
      .meta({ description: 'whether to show “Powered by Mist”' })
      .exactOptional(),
    requiredFieldLabel: z
      .string()
      .meta({ description: 'label to denote required field' })
      .exactOptional(),
    signInLabel: z.string().meta({ description: 'label of the button to /signin' }).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    smsCarrierDefault: z.string().meta({ description: '“Please Select”' }).exactOptional(),
    smsCarrierError: z
      .string()
      .meta({ description: '“Please select a mobile carrier”' })
      .exactOptional(),
    smsCarrierFieldLabel: z
      .string()
      .meta({ description: 'label for mobile carrier drop-down list' })
      .exactOptional(),
    smsCodeCancel: z
      .string()
      .meta({ description: 'Label for cancel confirmation code submission' })
      .exactOptional(),
    smsCodeError: z
      .string()
      .meta({ description: 'error message when confirmation code is invalid' })
      .exactOptional(),
    smsCodeFieldLabel: z.string().meta({ description: '“Confirmation Code”' }).exactOptional(),
    smsCodeMessage: z
      .string()
      .meta({ description: '“Enter the confirmation code”' })
      .exactOptional(),
    smsCodeSubmit: z
      .string()
      .meta({ description: 'Label for confirmation code submit button' })
      .exactOptional(),
    smsCodeTitle: z.string().meta({ description: '“Access Code”' }).exactOptional(),
    smsCountryFieldLabel: z.string().meta({ description: '“Country Code”' }).exactOptional(),
    smsCountryFormat: z.string().meta({ description: '“+1”' }).exactOptional(),
    smsHaveAccessCode: z
      .string()
      .meta({ description: 'Label for checkbox to specify that the user has access code' })
      .exactOptional(),
    smsMessageFormat: z
      .string()
      .meta({
        description:
          'format of access code sms message. {{code}} and {{duration}} are place holders and should be retained as is.',
      })
      .exactOptional(),
    smsNumberCancel: z
      .string()
      .meta({ description: 'label for canceling mobile details for SMS auth' })
      .exactOptional(),
    smsNumberError: z.string().meta({ description: '“Invalid Mobile Number”' }).exactOptional(),
    smsNumberFieldLabel: z
      .string()
      .meta({ description: 'label for field to provide mobile number' })
      .exactOptional(),
    smsNumberFormat: z.string().meta({ description: '“2125551212 (digits only)”' }).exactOptional(),
    smsNumberMessage: z
      .string()
      .meta({
        description:
          '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
      })
      .exactOptional(),
    smsNumberSubmit: z
      .string()
      .meta({ description: 'label for submit button for code generation' })
      .exactOptional(),
    smsNumberTitle: z
      .string()
      .meta({ description: 'Title for phone number details' })
      .exactOptional(),
    smsUsernameFormat: z.string().meta({ description: '“username”' }).exactOptional(),
    smsValidityDuration: z
      .number()
      .meta({ description: 'how long confirmation code should be considered valid (in minutes)' })
      .exactOptional(),
    sponsorBackLink: z
      .string()
      .meta({ description: '“Go back and edit request form”' })
      .exactOptional(),
    sponsorCancel: z.string().meta({ description: '“Cancel”' }).exactOptional(),
    sponsorEmail: z.string().meta({ description: 'label for Sponsor Email' }).exactOptional(),
    sponsorEmailError: z
      .string()
      .meta({ description: '“Please provide valid sponsor email”' })
      .exactOptional(),
    sponsorEmailTemplate: z
      .string()
      .meta({ description: '“html template to replace/override default sponsor email template”' })
      .exactOptional(),
    sponsorInfoApproved: z
      .string()
      .meta({ description: '“Your request was approved by”' })
      .exactOptional(),
    sponsorInfoDenied: z
      .string()
      .meta({ description: '“Your request was denied by”' })
      .exactOptional(),
    sponsorInfoPending: z
      .string()
      .meta({ description: '“Your notification has been sent to”' })
      .exactOptional(),
    sponsorName: z.string().meta({ description: 'label for Sponsor Name' }).exactOptional(),
    sponsorNameError: z
      .string()
      .meta({ description: '“Please provide sponsor’s name”' })
      .exactOptional(),
    sponsorNotePending: z
      .string()
      .meta({ description: '“Please wait for them to acknowledge.”' })
      .exactOptional(),
    sponsorStatusApproved: z
      .string()
      .meta({ description: 'text to display if sponsor approves request' })
      .exactOptional(),
    sponsorStatusDenied: z
      .string()
      .meta({ description: 'text to display when sponsor denies request' })
      .exactOptional(),
    sponsorStatusPending: z
      .string()
      .meta({ description: 'text to display if request is still pending' })
      .exactOptional(),
    sponsorSubmit: z
      .string()
      .meta({ description: 'submit button label to notify sponsor about guest request' })
      .exactOptional(),
    tos: z.boolean().default(true).exactOptional(),
    tosAcceptLabel: z
      .string()
      .meta({ description: 'prefix of the label of the link to go to /tos' })
      .exactOptional(),
    tosError: z
      .string()
      .meta({ description: 'error message when tos not accepted' })
      .exactOptional(),
    tosLink: z.string().meta({ description: 'label of the link to go to /tos' }).exactOptional(),
    tosText: z.string().meta({ description: 'text of the Terms of Service' }).exactOptional(),
  })
  .meta({ description: 'Portal Template' })

export type PortalTemplateSchema = z.infer<typeof PortalTemplateSchema>

export const PskSchema = z
  .object({
    admin_sso_id: z
      .string()
      .meta({ description: 'sso id for psk created from psk portal', readOnly: true })
      .exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    email: z
      .string()
      .meta({ description: 'email to send psk expiring notifications to' })
      .exactOptional(),
    expire_time: z
      .int()
      .nullable()
      .default(null)
      .meta({
        description:
          'Expire time for this PSK key (epoch time in seconds). Default `null` (as no expiration)',
        examples: [1614990263],
      })
      .exactOptional(),
    expiry_notification_time: z
      .int()
      .meta({
        description:
          'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
      })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    mac: z
      .string()
      .meta({
        description: 'if `usage`==`single`, the mac that this PSK ties to, empty if `auto-binding`',
      })
      .exactOptional(),
    max_usage: z
      .int()
      .default(0)
      .meta({
        description:
          'For Org PSK Only. Max concurrent users for this PSK key. Default is 0 (unlimited)',
      })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    note: z.string().exactOptional(),
    notify_expiry: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If set to true, reminder notification will be sent when psk is about to expire',
      })
      .exactOptional(),
    notify_on_create_or_edit: z
      .boolean()
      .meta({
        description: 'If set to true, notification will be sent when psk is created or edited',
      })
      .exactOptional(),
    old_passphrase: z
      .string()
      .meta({ description: 'previous passphrase of the PSK if it has been rotated' })
      .exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    passphrase: z
      .string()
      .min(8)
      .max(64)
      .meta({ description: 'passphrase of the PSK (8-63 character or 64 in hex)' }),
    role: z.string().min(0).max(32).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    ssid: z.string().meta({ description: 'SSID this PSK should be applicable to' }),
    usage: z.enum(['multi', 'single']).default('multi').exactOptional(),
    vlan_id: z.int().meta({ description: 'VLAN for this PSK key' }).exactOptional(),
  })
  .meta({ description: 'PSK' })

export type PskSchema = z.infer<typeof PskSchema>

export const PskPortalSchema = z.object({
  auth: z
    .enum(['sso', 'sponsor'])
    .default('sso')
    .meta({ description: 'Note: `sponsor` not yet available' })
    .exactOptional(),
  bg_image_url: z.string().exactOptional(),
  cleanup_psk: z
    .boolean()
    .default(false)
    .meta({ description: 'used to cleanup exited psk when portal delete or ssid changed' })
    .exactOptional(),
  created_time: z.int().meta({ readOnly: true }).exactOptional(),
  expire_time: z.int().meta({ description: 'unit min' }).exactOptional(),
  expiry_notification_time: z
    .int()
    .meta({
      description:
        'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
    })
    .exactOptional(),
  hide_psks_created_by_other_admins: z
    .boolean()
    .default(false)
    .meta({ description: 'only if `type`==`admin`' })
    .exactOptional(),
  id: z.string().meta({ readOnly: true }).exactOptional(),
  max_usage: z
    .int()
    .default(0)
    .meta({ description: '`max_usage`==`0` means unlimited' })
    .exactOptional(),
  modified_time: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string(),
  notify_expiry: z
    .boolean()
    .meta({
      description: 'If set to true, reminder notification will be sent when psk is about to expire',
    })
    .exactOptional(),
  notify_on_create_or_edit: z.boolean().default(false).exactOptional(),
  org_id: z.string().meta({ readOnly: true }).exactOptional(),
  passphrase_rules: z
    .object({
      alphaberts_enabled: z.boolean().default(true).exactOptional(),
      length: z.int().min(8).max(63).exactOptional(),
      max_length: z
        .int()
        .min(8)
        .max(63)
        .meta({
          description:
            'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
        })
        .exactOptional(),
      min_length: z
        .int()
        .min(8)
        .max(63)
        .meta({
          description:
            'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
        })
        .exactOptional(),
      numerics_enabled: z.boolean().default(true).exactOptional(),
      symbols: z
        .string()
        .meta({ examples: ['()[]{}_%@#&$'] })
        .exactOptional(),
      symbols_enabled: z.boolean().default(true).exactOptional(),
    })
    .exactOptional(),
  required_fields: z
    .array(z.string())
    .meta({ description: 'what information to ask for (email is required by default)' })
    .exactOptional(),
  role: z.string().exactOptional(),
  ssid: z.string().meta({ description: 'intended SSID' }),
  sso: z
    .object({
      allowed_roles: z
        .array(z.string())
        .meta({
          description: '// allowed roles for accessing psk portal, if none, any role is permitted',
        })
        .exactOptional(),
      idp_cert: z.string().exactOptional(),
      idp_sign_algo: z.string().exactOptional(),
      idp_sso_url: z.string().exactOptional(),
      issuer: z.string().exactOptional(),
      nameid_format: z.string().exactOptional(),
      role_mapping: z
        .record(z.string(), z.string())
        .meta({ description: 'Property key is the role name, property value is the SSO Attribute' })
        .exactOptional(),
      use_sso_role_for_psk_role: z
        .boolean()
        .meta({ description: 'if enabled, the `role` above will be ignored' })
        .exactOptional(),
    })
    .meta({ description: 'if `auth`==`sso`' })
    .exactOptional(),
  template_url: z.string().meta({ description: 'UI customization' }).exactOptional(),
  thumbnail_url: z.string().exactOptional(),
  type: z.enum(['byod', 'admin']).meta({ description: 'for personal psk portal' }).exactOptional(),
  vlan_id: z.int().exactOptional(),
})

export type PskPortalSchema = z.infer<typeof PskPortalSchema>

export const ResponseInventorySchema = z
  .object({
    added: z.array(z.string()).exactOptional(),
    duplicated: z.array(z.string()).exactOptional(),
    error: z.array(z.string()).exactOptional(),
    inventory_added: z
      .array(
        z.object({
          mac: z.string(),
          magic: z.string(),
          model: z.string(),
          serial: z.string(),
          type: z.string(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    inventory_duplicated: z
      .array(
        z.object({
          mac: z.string(),
          magic: z.string(),
          model: z.string(),
          serial: z.string(),
          type: z.string(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ readOnly: true })

export type ResponseInventorySchema = z.infer<typeof ResponseInventorySchema>

export const RfdiagSchema = z
  .object({
    duration: z
      .int()
      .max(180)
      .default(180)
      .meta({ description: 'recording length in seconds, max is 180. Default value is also 180.' })
      .exactOptional(),
    mac: z
      .string()
      .meta({ description: 'if `type`==`client` or `asset`, mac of the device' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'name of the recording, the name of the sdk client would be a good default choice',
      }),
    sdkclient_id: z
      .uuid()
      .meta({ description: 'if `type`==`sdkclient`, sdkclient_id of this recording' })
      .exactOptional(),
    type: z
      .enum(['sdkclient', 'client', 'asset'])
      .meta({ description: 'sdkclient / client/ asset' }),
  })
  .meta({ description: 'RF Diag' })

export type RfdiagSchema = z.infer<typeof RfdiagSchema>

export const RfdiagResponseSchema = z
  .array(
    z.object({
      asset_id: z
        .uuid()
        .meta({ description: 'if `type`==`asset`, id of the asset' })
        .exactOptional(),
      asset_name: z
        .string()
        .meta({ description: 'if `type`==`asset`, name of the asset' })
        .exactOptional(),
      client_name: z
        .string()
        .meta({ description: 'if `type`==`client`, hostname of the client' })
        .exactOptional(),
      duration: z.int().meta({ description: 'recording length in seconds, max is 120' }),
      end_time: z.int().meta({ description: 'timestamp of end of recording' }),
      frame_count: z.int().meta({ description: 'Number of frames in the output' }),
      id: z.string().meta({ readOnly: true }).exactOptional(),
      mac: z
        .string()
        .meta({ description: 'if `type`==`client` or `asset`, mac of the device' })
        .exactOptional(),
      map_id: z.uuid(),
      name: z.string(),
      next: z
        .string()
        .meta({
          description: 'Optional. id of the next recoding if present. Only valid for site survey.',
        })
        .exactOptional(),
      raw_events: z
        .string()
        .meta({
          description: 'URL to a JSON file that contains array of raw location diag events',
        }),
      ready: z.boolean().meta({ description: 'whether it’s ready for playback' }),
      sdkclient_id: z
        .uuid()
        .meta({ description: 'if `type`==`sdkclient`, sdkclient_id of this recording' })
        .exactOptional(),
      sdkclient_name: z
        .string()
        .meta({ description: 'if `type`==`sdkclient`, name of the sdkclient' })
        .exactOptional(),
      sdkclient_uuid: z
        .uuid()
        .meta({ description: 'if `type`==`sdkclient`, device_id of sdkclient' })
        .exactOptional(),
      start_time: z.int().meta({ description: 'timestamp of the recording (the start)' }),
      type: z
        .enum(['sdkclient', 'client', 'asset'])
        .meta({ description: 'sdkclient / client / asset' }),
      url: z
        .string()
        .meta({
          description:
            'URL to a JSON file that contains an array of frames, each frame is the same format',
        }),
    }),
  )
  .min(1)
  .refine((val) => new Set(val).size === val.length)
  .meta({ description: 'RF Diag response' })

export type RfdiagResponseSchema = z.infer<typeof RfdiagResponseSchema>

export const RftemplateSchema = z
  .object({
    ant_gain_24: z.int().exactOptional(),
    ant_gain_5: z.int().exactOptional(),
    band_24: ApRadioBandSchema.exactOptional(),
    band_24_usage: z
      .enum(['24', '5', 'auto'])
      .default('24')
      .meta({
        description:
          'If `band_24_usage`==`5`, by default, `band_5` properties is used, if specific channel/bandwidth/power/... If desired, use `band_5_on_24_radio`',
      })
      .exactOptional(),
    band_5: ApRadioBandSchema.exactOptional(),
    band_5_on_24_radio: ApRadioBandSchema.exactOptional(),
    country_code: z
      .string()
      .meta({
        description:
          'optional, country code to use. If specified, this gets applied to all sites using the RF Template',
      })
      .exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    model_specific: z
      .record(
        z.string(),
        z.object({
          band_24: ApRadioBandSchema.exactOptional(),
          band_5: ApRadioBandSchema.exactOptional(),
        }),
      )
      .meta({
        description:
          'overwrites for a specific model. If a band is specified, it will shadow the default. The property key is the model name (e.g. "AP63")',
      })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'The name of the RF template' }),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    scanning_enabled: z
      .boolean()
      .meta({ description: 'whether scanning radio is enabled' })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'RF Template' })

export type RftemplateSchema = z.infer<typeof RftemplateSchema>

export const RrmBandSchema = z
  .object({
    bandwidth: z
      .union([z.literal(20), z.literal(40), z.literal(80), z.literal(160)])
      .meta({ description: 'proposed bandwidth' })
      .exactOptional(),
    channel: z.int().meta({ description: 'proposed channel' }).exactOptional(),
    curr_bandwidht: z
      .union([z.literal(20), z.literal(40), z.literal(80), z.literal(160)])
      .meta({ description: 'current bandwidth' })
      .exactOptional(),
    curr_channel: z.int().meta({ description: 'current channel' }).exactOptional(),
    curr_power: z.int().meta({ description: 'current tx power' }).exactOptional(),
    curr_usage: z.string().min(1).meta({ description: 'current radio band' }).exactOptional(),
    power: z.int().meta({ description: 'proposed tx power' }).exactOptional(),
    usage: z.string().min(1).meta({ description: 'proposed radio band' }).exactOptional(),
  })
  .meta({ description: '' })

export type RrmBandSchema = z.infer<typeof RrmBandSchema>

export const RrmBandMetricSchema = z
  .object({
    cochannel_neighbors: z.number().meta({ description: 'average number of co-channel neighbors' }),
    density: z
      .number()
      .min(0)
      .max(1)
      .meta({
        description:
          'defined by how APs can hear from one and another, 0 - 1 (everyone can hear everyone)',
      }),
    neighbors: z.number().meta({ description: 'average number of neighbors' }),
    noise: z.number().meta({ description: 'average noise in dBm' }),
  })
  .meta({ description: '' })

export type RrmBandMetricSchema = z.infer<typeof RrmBandMetricSchema>

export const RrmSchema = z
  .object({
    band_24: z
      .record(z.string(), RrmBandSchema)
      .meta({ description: 'proposal on band 2.4G, key is ap_id, value is the proposal' }),
    band_24_metric: RrmBandMetricSchema,
    band_5: z
      .record(z.string(), RrmBandSchema)
      .meta({ description: 'proposal on band 5G, key is ap_id, value is the proposal' }),
    band_5_metric: RrmBandMetricSchema,
    band_6: z
      .record(z.string(), RrmBandSchema)
      .meta({ description: 'proposal on band 6G, key is ap_id, value is the proposal' })
      .exactOptional(),
    band_6_metric: RrmBandMetricSchema.exactOptional(),
    rftemplate: RftemplateSchema,
    rftemplate_id: z.uuid(),
    rftemplate_name: z.string(),
    status: z.enum(['unknown', 'updating', 'ready']),
    timestamp: z.number().meta({ description: 'time where the status was updated' }),
  })
  .meta({ description: 'RRM' })

export type RrmSchema = z.infer<typeof RrmSchema>

export const RssizoneSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    devices: z
      .array(
        z.object({ device_id: z.uuid(), rssi: z.int().meta({ description: 'RSSI threshold' }) }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'List of devices and the respective RSSI values to be considered in the zone',
      }),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'The name of the zone' }).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'RSSI Zone' })

export type RssizoneSchema = z.infer<typeof RssizoneSchema>

export const SdkinviteSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    enabled: z.boolean().default(true).exactOptional(),
    expire_time: z.int().exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'name, will show up in mobile' }),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    quota: z.int().meta({ description: 'number of time this invite can be used' }).exactOptional(),
    quota_limited: z
      .boolean()
      .default(false)
      .meta({ description: 'whether quota limiting is enabled' })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'SDK invite' })

export type SdkinviteSchema = z.infer<typeof SdkinviteSchema>

export const SdktemplateSchema = z
  .object({
    bg_image: z.string().exactOptional(),
    btn_flr_bgcolor: z.string().exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    default: z
      .boolean()
      .meta({
        description: 'whether this is the default template when there are multiple templates',
      })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    header_txt: z.string().exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'name for identification purpose' }),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    search_txtcolor: z.string().exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    welcome_msg: z.string().exactOptional(),
  })
  .meta({ description: 'SDK Template' })

export type SdktemplateSchema = z.infer<typeof SdktemplateSchema>

export const WlanAirwatchSchema = z
  .object({
    api_key: z.string().meta({ description: 'API Key' }).exactOptional(),
    console_url: z.string().meta({ description: 'console URL' }).exactOptional(),
    enabled: z.boolean().exactOptional(),
    password: z.string().meta({ description: 'password' }).exactOptional(),
    username: z.string().meta({ description: 'username' }).exactOptional(),
  })
  .meta({ description: 'airwatch wlan settings' })

export type WlanAirwatchSchema = z.infer<typeof WlanAirwatchSchema>

export const WlanAppQosSchema = z
  .object({
    apps: z
      .object({
        'skype-business-video': z
          .object({
            dscp: z.int().exactOptional(),
            dst_subnet: z.string().exactOptional(),
            src_subnet: z.string().exactOptional(),
          })
          .exactOptional(),
        'skype-business-voice': z.object({ dscp: z.int().exactOptional() }).exactOptional(),
      })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    others: z
      .array(
        z.object({
          dscp: z.int().exactOptional(),
          dst_subnet: z.string().exactOptional(),
          port_ranges: z.string().exactOptional(),
          protocol: z.string().exactOptional(),
          src_subnet: z.string().exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'app qos wlan settings' })

export type WlanAppQosSchema = z.infer<typeof WlanAppQosSchema>

export const WlanAuthSchema = z
  .object({
    anticlog_threshold: z
      .int()
      .min(16)
      .max(32)
      .default(16)
      .meta({ description: 'SAE anti-clogging token threshold' })
      .exactOptional(),
    eap_reauth: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to trigger EAP reauth when the session ends' })
      .exactOptional(),
    enable_mac_auth: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to enable MAC Auth, uses the same auth_servers' })
      .exactOptional(),
    key_idx: z
      .int()
      .min(1)
      .max(4)
      .default(1)
      .meta({ description: 'when type=wep' })
      .exactOptional(),
    keys: z
      .array(z.string().nullable())
      .meta({
        description:
          'when type=wep, four 10-character or 26-character hex string, null can be used. All keys, if provided, have to be in the same length',
      })
      .exactOptional(),
    multi_psk_only: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to only use multi_psk' })
      .exactOptional(),
    owe: z.string().exactOptional(),
    pairwise: z
      .array(z.string().nullable())
      .default(['wpa2-ccmp'])
      .meta({
        description:
          'when type=psk / eap, one or more of wpa2-ccmp / wpa1-tkip / wpa1-ccmp / wpa2-tkip',
      })
      .exactOptional(),
    private_wlan: z
      .boolean()
      .meta({ description: 'whether private wlan is enabled. only applicable to multi_psk mode' })
      .exactOptional(),
    psk: z
      .string()
      .min(8)
      .max(64)
      .nullable()
      .meta({ description: 'when type=psk, 8-64 characters, or 64 hex characters' })
      .exactOptional(),
    type: z.enum(['open', 'psk', 'wep', 'eap', 'psk-tkip', 'psk-wpa2-tkip']).default('open'),
    wep_as_secondary_auth: z
      .boolean()
      .meta({ description: 'enable WEP as secondary auth' })
      .exactOptional(),
  })
  .meta({ description: 'authentication wlan settings' })

export type WlanAuthSchema = z.infer<typeof WlanAuthSchema>

export const WlanBonjourSchema = z
  .object({
    additional_vlan_ids: z
      .array(z.int())
      .meta({
        description:
          'additional VLAN IDs (on the LAN side or from other WLANs) should we be forwarding bonjour queries/responses',
      }),
    enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to enable bonjour for this WLAN. Once enabled, limit_bcast is assumed true, allow_mdns is assumed false',
      })
      .exactOptional(),
    services: z
      .record(
        z.string(),
        z.object({
          disable_local: z
            .boolean()
            .default(false)
            .meta({
              description:
                'whether to prevent wireless clients to discover bonjour devices on the same WLAN',
            })
            .exactOptional(),
          radius_groups: z
            .array(z.string())
            .meta({
              description:
                'optional, if the service is further restricted for certain RADIUS groups',
            })
            .exactOptional(),
          scope: z
            .string()
            .meta({
              description:
                'how bonjour services should be discovered for the same WLAN, same_site (default) / same_map / same_ap',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'what services are allowed' }),
  })
  .meta({ description: 'bonjour gateway wlan settings' })

export type WlanBonjourSchema = z.infer<typeof WlanBonjourSchema>

export const WlanCiscoCwaSchema = z
  .object({
    allowed_hostnames: z
      .array(z.string())
      .meta({ description: 'list of hostnames without http(s):// (matched by substring)' })
      .exactOptional(),
    allowed_subnets: z.array(z.string()).meta({ description: 'list of CIDRs' }).exactOptional(),
    blocked_subnets: z
      .array(z.string().meta({ examples: ['192.168.0.0/16'] }))
      .meta({ description: 'list of blocked CIDRs' })
      .exactOptional(),
    enabled: z.boolean().default(false).exactOptional(),
  })
  .meta({
    description:
      'Cisco CWA (central web authentication) required RADIUS with COA in order to work. See CWA: https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine/115732-central-web-auth-00.html\n',
  })

export type WlanCiscoCwaSchema = z.infer<typeof WlanCiscoCwaSchema>

export const WlanHotspot20Schema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'whether to enable hotspot 2.0 config' })
      .exactOptional(),
    operators: z
      .array(z.string())
      .meta({
        description:
          'list of operators to support, options: att, google, tmobile, charter, boingo, hughes_systique, single_digits, global_reach',
      })
      .exactOptional(),
    venue_name: z
      .string()
      .meta({ description: 'venue name, default is site name' })
      .exactOptional(),
  })
  .meta({ description: 'hostspot 2.0 wlan settings' })

export type WlanHotspot20Schema = z.infer<typeof WlanHotspot20Schema>

export const WlanPortalSchema = z
  .object({
    amazon_client_id: z
      .string()
      .nullable()
      .meta({
        description:
          'amazon OAuth2 client id. This is optional. If not provided, it will use a default one.',
      })
      .exactOptional(),
    amazon_client_secret: z
      .string()
      .nullable()
      .meta({
        description:
          'amazon OAuth2 client secret. If amazon_client_id was provided, provide a correspoinding value. Else leave blank.',
      })
      .exactOptional(),
    amazon_email_domains: z
      .array(z.string())
      .meta({
        description:
          'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
      })
      .exactOptional(),
    amazon_enabled: z
      .boolean()
      .meta({ description: 'whether amazon is enabled as a login method' })
      .exactOptional(),
    auth: z
      .enum(['none', 'email', 'external', 'sso'])
      .nullable()
      .default('none')
      .meta({ description: 'authentication scheme' })
      .exactOptional(),
    azure_client_id: z
      .string()
      .nullable()
      .meta({ description: 'azure active directory app client id' })
      .exactOptional(),
    azure_client_secret: z
      .string()
      .nullable()
      .meta({ description: 'azure active directory app client secret' })
      .exactOptional(),
    azure_enabled: z
      .boolean()
      .meta({ description: 'whether Azure Active Directory is enabled as a login method' })
      .exactOptional(),
    azure_tenant_id: z
      .string()
      .nullable()
      .meta({ description: 'azure active directory tenant id.' })
      .exactOptional(),
    broadnet_password: z
      .string()
      .meta({ description: 'when `sms_provider`==`broadnet`' })
      .exactOptional(),
    broadnet_sid: z
      .string()
      .meta({ description: 'when `sms_provider`==`broadnet`' })
      .exactOptional(),
    broadnet_user_id: z
      .string()
      .meta({ description: 'when `sms_provider`==`broadnet`' })
      .exactOptional(),
    bypass_when_cloud_down: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to bypass the guest portal when cloud not reachable (and apply the default policies)',
      })
      .exactOptional(),
    clickatell_api_key: z
      .string()
      .meta({ description: 'when `sms_provider`==`clickatell`' })
      .exactOptional(),
    cross_site: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to allow guest to roam between sites of same org without reauthentication',
      })
      .exactOptional(),
    email_enabled: z
      .boolean()
      .meta({
        description: 'whether email (access code verification) is enabled as a login method',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'whether guest portal is enabled' })
      .exactOptional(),
    expire: z
      .number()
      .default(1440)
      .meta({ description: 'how long to remain authorized, in minutes' })
      .exactOptional(),
    external_portal_url: z
      .string()
      .meta({
        description:
          'external portal URL (e.g. https://host/url) where we can append our query parameters to',
      })
      .exactOptional(),
    facebook_client_id: z
      .string()
      .nullable()
      .meta({
        description:
          'facebook OAuth2 app id. This is optional. If not provided, it will use a default one.',
      })
      .exactOptional(),
    facebook_client_secret: z
      .string()
      .nullable()
      .meta({
        description:
          'facebook OAuth2 app secret. If facebook_client_id was provided, provide a correspoinding value. Else leave blank.',
      })
      .exactOptional(),
    facebook_email_domains: z
      .array(z.string())
      .meta({
        description:
          'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
      })
      .exactOptional(),
    facebook_enabled: z
      .boolean()
      .meta({ description: 'whether facebook is enabled as a login method' })
      .exactOptional(),
    forward: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to forward the user to another URL after authorized' })
      .exactOptional(),
    forward_url: z
      .string()
      .nullable()
      .meta({ description: 'the URL to forward the user to' })
      .exactOptional(),
    google_client_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Google OAuth2 app id. This is optional. If not provided, it will use a default one.',
      })
      .exactOptional(),
    google_client_secret: z
      .string()
      .nullable()
      .meta({
        description:
          'Google OAuth2 app secret. If google_client_id was provided, provide a correspoinding value. Else leave blank.',
      })
      .exactOptional(),
    google_email_domains: z
      .array(z.string())
      .meta({
        description:
          'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
      })
      .exactOptional(),
    google_enabled: z
      .boolean()
      .meta({ description: 'whether google is enabled as login method' })
      .exactOptional(),
    gupshup_password: z
      .string()
      .meta({ description: 'when `sms_provider`==`gupshup`' })
      .exactOptional(),
    gupshup_userid: z
      .string()
      .meta({ description: 'when `sms_provider`==`gupshup`' })
      .exactOptional(),
    microsoft_client_id: z
      .string()
      .nullable()
      .meta({
        description:
          'microsoft 365 OAuth2 client id. This is optional. If not provided, it will use a default one.',
      })
      .exactOptional(),
    microsoft_client_secret: z
      .string()
      .nullable()
      .meta({
        description:
          'microsoft 365 OAuth2 client secret. If microsoft_client_id was provided, provide a correspoinding value. Else leave blank.',
      })
      .exactOptional(),
    microsoft_email_domains: z
      .array(z.string())
      .meta({
        description:
          'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
      })
      .exactOptional(),
    microsoft_enabled: z
      .boolean()
      .meta({ description: 'whether microsoft 365 is enabled as a login method' })
      .exactOptional(),
    passphrase_enabled: z
      .boolean()
      .meta({ description: 'whether password is enabled' })
      .exactOptional(),
    password: z.string().nullable().meta({ description: 'passphrase' }).exactOptional(),
    portal_allowed_hostnames: z
      .string()
      .meta({ description: 'list of hostnames without http(s):// (matched by substring)' })
      .exactOptional(),
    portal_allowed_subnets: z.string().meta({ description: 'list of CIDRs' }).exactOptional(),
    portal_api_secret: z
      .string()
      .meta({
        description:
          'api secret (auto-generated) that can be used to sign guest authorization requests',
      })
      .exactOptional(),
    portal_denied_hostnames: z
      .string()
      .meta({
        description:
          'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
      })
      .exactOptional(),
    portal_image: z
      .string()
      .meta({ description: 'Url of portal background image' })
      .exactOptional(),
    portal_sso_url: z
      .string()
      .meta({ description: 'for SAML, this is used as the ACS URL' })
      .exactOptional(),
    predefined_sponsors_enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'whether to show list of sponsor emails mentioned in `sponsors` object as a dropdown. If both `sponsor_notify_all` and `predefined_sponsors_enabled` are false, behaviour is acc to `sponsor_email_domains\\',
      })
      .exactOptional(),
    privacy: z.boolean().exactOptional(),
    puzzel_password: z
      .string()
      .meta({ description: 'when `sms_provider`==`puzzel`' })
      .exactOptional(),
    puzzel_service_id: z
      .string()
      .meta({ description: 'when `sms_provider`==`puzzel`' })
      .exactOptional(),
    puzzel_username: z
      .string()
      .meta({ description: 'when `sms_provider`==`puzzel`' })
      .exactOptional(),
    smsMessageFormat: z.string().exactOptional(),
    sms_enabled: z
      .boolean()
      .meta({ description: 'whether sms is enabled as a login method' })
      .exactOptional(),
    sms_provider: z
      .enum(['manual', 'twilio', 'broadnet', 'clickatell', 'puzzel', 'gupshup', 'telstra'])
      .default('manual')
      .exactOptional(),
    sponsor_auto_approve: z
      .boolean()
      .default(false)
      .meta({ description: 'if `sponsor_auto_approve`==`false' })
      .exactOptional(),
    sponsor_email_domains: z
      .array(z.string())
      .meta({
        description:
          'list of domain allowed for sponsor email. Required if `sponsor_enabled` is `true` and `sponsors` is empty.',
      })
      .exactOptional(),
    sponsor_enabled: z
      .boolean()
      .meta({ description: 'whether sponsor is enabled' })
      .exactOptional(),
    sponsor_link_validity_duration: z
      .string()
      .meta({
        description:
          'how long to remain valid sponsored guest request approve/deny link received in email, in minutes.',
      })
      .exactOptional(),
    sponsor_notify_all: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to notify all sponsors that are mentioned in `sponsors` object. Both `sponsor_notify_all` and `predefined_sponsors_enabled` should be true in order to notify sponsors. If true, email sent to 10 sponsors in no particular order.',
      })
      .exactOptional(),
    sponsors: z
      .record(z.string(), z.string())
      .meta({
        description:
          'object of allowed sponsors email with name. Required if `sponsor_enabled` is `true` and `sponsor_email_domains` is empty.',
      })
      .exactOptional(),
    sso_default_role: z
      .string()
      .meta({
        description:
          'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
      })
      .exactOptional(),
    sso_forced_role: z.string().exactOptional(),
    sso_idp_cert: z
      .string()
      .meta({ description: 'IDP Cert (used to verify the signed response)' })
      .exactOptional(),
    sso_idp_sign_algo: z
      .string()
      .meta({ description: 'signing algorithm for SAML Assertion' })
      .exactOptional(),
    sso_idp_sso_url: z.string().meta({ description: 'IDP Single-Sign-On URL' }).exactOptional(),
    sso_issuer: z.string().meta({ description: 'IDP issuer URL' }).exactOptional(),
    sso_nameid_format: z.enum(['email', 'unspecified']).default('email').exactOptional(),
    telstra_client_id: z
      .string()
      .meta({ description: 'when `sms_provider`==`telstra`, Client ID provided by Telstra' })
      .exactOptional(),
    telstra_client_secret: z
      .string()
      .meta({ description: 'when `sms_provider`==`telstra`, Client secret provided by Telstra' })
      .exactOptional(),
    thumbnail: z
      .string()
      .meta({ description: 'Url of portal background image thumbnail' })
      .exactOptional(),
    twilio_auth_token: z
      .string()
      .nullable()
      .meta({
        description: 'when `sms_provider`==`twilio`, Auth token account with twilio account',
      })
      .exactOptional(),
    twilio_phone_number: z
      .string()
      .nullable()
      .meta({
        description:
          'when `sms_provider`==`twilio`, Twilio phone number associated with the account. See example for accepted format.',
      })
      .exactOptional(),
    twilio_sid: z
      .string()
      .nullable()
      .meta({ description: 'when `sms_provider`==`twilio`, Account SID provided by Twilio' })
      .exactOptional(),
  })
  .meta({ description: 'portal wlan settings' })

export type WlanPortalSchema = z.infer<typeof WlanPortalSchema>

export const WlanDataratesSchema = z
  .object({
    ht: z
      .string()
      .nullable()
      .meta({
        description:
          'MCS bitmasks for 4 streams (16-bit for each stream, MCS0 is least significant bit), e.g. 00ff 00f0 001f limits HT rates to MCS 0-7 for 1 stream, MCS 4-7 for 2 stream (i.e. MCS 12-15), MCS 1-5 for 3 stream (i.e. MCS 16-20)',
      })
      .exactOptional(),
    legacy: z
      .array(z.string())
      .meta({
        description:
          'list of supported rates (IE=1) and extended supported rates (IE=50) for custom template, append ‘b’ at the end to indicate a rate being basic/mandatory. If `template`==`custom` is configured and legacy does not define at least one basic rate, it will use `no-legacy` default values',
      })
      .exactOptional(),
    min_rssi: z
      .int()
      .meta({ description: 'Minimum RSSI for client to connect, 0 means not enforcing' })
      .exactOptional(),
    template: z
      .string()
      .nullable()
      .meta({
        description:
          '* `no-legacy`: no 11b\n* `compatible`: all, like before, default setting that Broadcom/Atheros used\n* `legacy-only`: disable 802.11n and 802.11ac \n* `high-density`: no 11b, no low rates\n* `custom`: user defined',
      })
      .exactOptional(),
    vht: z
      .string()
      .meta({
        description:
          'MCS bitmasks for 4 streams (16-bit for each stream, MCS0 is least significant bit), e.g. 03ff 01ff 00ff limits VHT rates to MCS 0-9 for 1 stream, MCS 0-8 for 2 streams, and MCS 0-7 for 3 streams.',
      })
      .exactOptional(),
  })
  .meta({ description: 'data rates wlan settings' })

export type WlanDataratesSchema = z.infer<typeof WlanDataratesSchema>

export const WlanSchema = z
  .object({
    acct_interim_interval: z
      .int()
      .min(0)
      .max(65535)
      .default(0)
      .meta({
        description:
          'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
      })
      .exactOptional(),
    acct_servers: z
      .array(AcctServerSchema)
      .meta({
        description:
          'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
      })
      .exactOptional(),
    airwatch: WlanAirwatchSchema.exactOptional(),
    allow_ipv6_ndp: z
      .boolean()
      .default(true)
      .meta({
        description:
          'only applicable when limit_bcast==true, which allows or disallows ipv6 Neighbor Discovery packets to go through',
      })
      .exactOptional(),
    allow_mdns: z
      .boolean()
      .default(false)
      .meta({
        description:
          'only applicable when limit_bcast==true, which allows mDNS / Bonjour packets to go through',
      })
      .exactOptional(),
    allow_ssdp: z
      .boolean()
      .default(false)
      .meta({ description: 'only applicable when `limit_bcast`==`tru`e, which allows SSDP' })
      .exactOptional(),
    ap_ids: z
      .array(z.uuid())
      .nullable()
      .meta({ description: 'list of device ids' })
      .exactOptional(),
    app_limit: z
      .object({
        apps: z
          .object({})
          .meta({
            description:
              'map from app key to bandwidth in kbps. app key defined in Get Application List',
          })
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        wxtag_ids: z
          .object({})
          .meta({ description: 'map from wxtag_id of Hostname Wxlan Tags to bandwidth in kbps' })
          .exactOptional(),
      })
      .meta({ description: 'bandwidth limiting for apps (applies to up/down)' })
      .exactOptional(),
    app_qos: WlanAppQosSchema.exactOptional(),
    apply_to: z.enum(['site', 'wxtags', 'aps']).nullable().exactOptional(),
    arp_filter: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to enable smart arp filter' })
      .exactOptional(),
    auth: WlanAuthSchema.exactOptional(),
    auth_server_selection: z
      .enum(['ordered', 'unordered'])
      .nullable()
      .default('ordered')
      .meta({
        description: 'When ordered, AP will prefer and go back to the first server if possible',
      })
      .exactOptional(),
    auth_servers: z
      .array(AuthServerSchema)
      .meta({
        description:
          'list of RADIUS authentication servers, at least one is needed if `auth type`==`eap`, order matters where the first one is treated as primary',
      })
      .exactOptional(),
    auth_servers_nas_id: z
      .string()
      .nullable()
      .meta({
        description:
          'optional, up to 48 bytes, will be dynamically generated if not provided. used only for authentication servers',
      })
      .exactOptional(),
    auth_servers_nas_ip: z
      .string()
      .nullable()
      .meta({ description: 'optional, NAS-IP-ADDRESS to use' })
      .exactOptional(),
    auth_servers_retries: z
      .int()
      .default(2)
      .meta({ description: 'radius auth session retries' })
      .exactOptional(),
    auth_servers_timeout: z
      .int()
      .default(5)
      .meta({ description: 'radius auth session timeout' })
      .exactOptional(),
    band: z
      .string()
      .meta({
        description: '`band` is deprecated and kept for backward compability. Use bands instead',
        deprecated: true,
      })
      .exactOptional(),
    band_steer: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to enable band_steering, this works only when band==both' })
      .exactOptional(),
    band_steer_force_band5: z
      .boolean()
      .default(false)
      .meta({ description: 'force dual-band capable client to connect to 5G' })
      .exactOptional(),
    bands: z
      .array(z.enum(['24', '5', '6']))
      .default(['24', '5'])
      .meta({ description: 'list of radios that the wlan should apply to' })
      .exactOptional(),
    block_blacklist_clients: z
      .boolean()
      .meta({ description: 'whether to block the clients in the blacklist (up to first 256 macs)' })
      .exactOptional(),
    bonjour: WlanBonjourSchema.exactOptional(),
    cisco_cwa: WlanCiscoCwaSchema.exactOptional(),
    client_limit_down: z.int().meta({ description: 'kbps' }).exactOptional(),
    client_limit_down_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'if downlink limiting per-client is enabled' })
      .exactOptional(),
    client_limit_up: z.int().meta({ description: 'kbps' }).exactOptional(),
    client_limit_up_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'if uplink limiting per-client is enabled' })
      .exactOptional(),
    coa_servers: z
      .array(CoaServerSchema)
      .nullable()
      .meta({ description: 'list of COA (change of authorization) servers, optional' })
      .exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    disable_11ax: z
      .boolean()
      .default(false)
      .meta({ description: 'some old WLAN drivers may not be compatible' })
      .exactOptional(),
    disable_ht_vht_rates: z
      .boolean()
      .default(false)
      .meta({ description: 'to disable ht or vht rates' })
      .exactOptional(),
    disable_uapsd: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable U-APSD' })
      .exactOptional(),
    disable_v1_roam_notify: z
      .boolean()
      .default(true)
      .meta({ description: 'disable sending v2 roam notification messages' })
      .exactOptional(),
    disable_v2_roam_notify: z
      .boolean()
      .default(false)
      .meta({ description: 'disable sending v2 roam notification messages' })
      .exactOptional(),
    disable_wmm: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable WMM' })
      .exactOptional(),
    dns_server_rewrite: z
      .object({
        enabled: z.boolean().exactOptional(),
        radius_groups: z
          .object({})
          .meta({ description: 'map between radius_group and the desired DNS server (IPv4 only)' })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'for radius_group-based DNS server (rewrite DNS request depending on the Group RADIUS server returns)',
      })
      .exactOptional(),
    dtim: z.int().default(2).exactOptional(),
    dynamic_psk: z
      .object({
        default_psk: z
          .string()
          .min(8)
          .max(63)
          .meta({
            description: 'default PSK to use if cloud WLC is not available, 8-63 characters',
          })
          .exactOptional(),
        default_vlan_id: z.int().nullable().exactOptional(),
        enabled: z.boolean().exactOptional(),
        source: z.enum(['radius', 'cloud_psks']).default('radius').exactOptional(),
        vlan_ids: z.array(z.int().min(1).max(4094).nullable()).exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'for dynamic PSK where we get per-user PSK from Radius\ndynamic_psk allows PSK to be selected at runtime depending on context (wlan/site/user/...) thus following configurations are assumed (currently)\n- PSK will come from RADIUS server\n- AP sends client MAC as username ans password (i.e. `enable_mac_auth` is assumed)\n- AP sends BSSID:SSID as Caller-Station-ID\n- `auth_servers` is required\n- PSK will come from cloud WLC if source is cloud_psks\n- default_psk will be used if cloud WLC is not available\n- `multi_psk_only` and `psk` is ignored\n- `pairwise` can only be wpa2-ccmp (for now, wpa3 support on the roadmap)',
      })
      .exactOptional(),
    dynamic_vlan: z
      .object({
        default_vlan_id: z
          .int()
          .min(1)
          .max(4094)
          .nullable()
          .default(999)
          .meta({ description: 'vlan_id to use when there’s no match from RADIUS' })
          .exactOptional(),
        enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to enable dynamic vlan' })
          .exactOptional(),
        local_vlan_ids: z
          .array(z.int().min(1).max(4094).nullable())
          .meta({ description: 'vlan_ids to be locally bridged' })
          .exactOptional(),
        type: z
          .enum(['standard', 'airespace-interface-name'])
          .nullable()
          .meta({
            description:
              'standard (using Tunnel-Private-Group-ID, widely supported), airespace-interface-name (Airespace/Cisco)',
          })
          .exactOptional(),
        vlans: z
          .record(z.string(), z.string())
          .meta({
            description:
              'map between vlan_id (as string) to airespace interface names (comma-separated) or null for stndard mapping',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'for 802.1x' })
      .exactOptional(),
    enable_local_keycaching: z
      .boolean()
      .default(false)
      .meta({ description: 'enable AP-AP keycaching via multicast' })
      .exactOptional(),
    enable_wireless_bridging: z
      .boolean()
      .meta({
        description:
          'whether to enable wireless bridging, which allows more broadcast packets to go through\n(allows forwarding of DHCP response to client not associated with the AP)',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'if this wlan is enabled' })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    hide_ssid: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to hide SSID in beacon' })
      .exactOptional(),
    hostname_ie: z
      .boolean()
      .default(false)
      .meta({ description: 'include hostname inside IE in AP beacons / probe responses' })
      .exactOptional(),
    hotspot20: WlanHotspot20Schema.exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    interface: z
      .enum(['all', 'eth0', 'eth1', 'eth2', 'eth3', 'wxtunnel', 'mxtunnel', 'site_mxedge'])
      .default('all')
      .meta({ description: 'where this WLAN will be connected to' })
      .exactOptional(),
    isolation: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to allow clients to talk to each other' })
      .exactOptional(),
    l2_isolation: z
      .boolean()
      .default(false)
      .meta({
        description: 'if isolation is enabled, whether to deny clients to talk to L2 on the LAN',
      })
      .exactOptional(),
    legacy_overds: z
      .boolean()
      .meta({
        description:
          'legacy devices requires the Over-DS (for Fast BSS Transition) bit set (while our chip doesn’t support it). Warning! Enabling this will cause problem for iOS devices.',
      })
      .exactOptional(),
    limit_bcast: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to limit broadcast packets going to wireless (i.e. only allow certain bcast packets to go through)',
      })
      .exactOptional(),
    limit_probe_response: z
      .boolean()
      .meta({ description: 'limit probe response base on some heuristic rules' })
      .exactOptional(),
    max_idletime: z
      .int()
      .min(60)
      .max(86400)
      .default(1800)
      .meta({ description: 'max idle time in seconds' })
      .exactOptional(),
    mist_nac: z
      .object({
        enabled: z
          .boolean()
          .meta({
            description:
              'when enabled:\n* `auth_servers` is ignored\n* `acct_servers` is ignored\n* `auth_servers_*` are ignored\n* `coa_servers` is ignored\n* `radsec` is ignored',
          })
          .exactOptional(),
      })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    mxtunnel: z
      .object({})
      .meta({
        description:
          'when `interface`=`site_medge`, the definition of the Mist Tunnels (key is the name)',
      })
      .exactOptional(),
    mxtunnel_id: z
      .uuid()
      .nullable()
      .meta({ description: 'when `interface`=`mxtunnel`, id of the Mist Tunnel' })
      .exactOptional(),
    mxtunnel_name: z
      .string()
      .nullable()
      .default('default')
      .meta({
        description:
          'when `interface`=`site_medge`, name of the mxtunnel that in mxtunnels under Site Setting',
      })
      .exactOptional(),
    no_static_dns: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to only allow client to use DNS that we’ve learned from DHCP response',
      })
      .exactOptional(),
    no_static_ip: z
      .boolean()
      .default(false)
      .meta({
        description: 'whether to only allow client that we’ve learned from DHCP exchange to talk',
      })
      .exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    portal: WlanPortalSchema.exactOptional(),
    portal_allowed_hostnames: z
      .array(z.string())
      .meta({ description: 'list of hostnames without http(s):// (matched by substring)' })
      .exactOptional(),
    portal_allowed_subnets: z
      .array(z.string())
      .meta({ description: 'list of CIDRs' })
      .exactOptional(),
    portal_api_secret: z
      .string()
      .nullable()
      .meta({
        description:
          'api secret (auto-generated) that can be used to sign guest authorization requests',
      })
      .exactOptional(),
    portal_denied_hostnames: z
      .array(z.string())
      .meta({
        description:
          'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
      })
      .exactOptional(),
    portal_image: z
      .url()
      .nullable()
      .meta({ description: 'Url of portal background image' })
      .exactOptional(),
    portal_sso_url: z.string().nullable().exactOptional(),
    portal_template_url: z
      .string()
      .nullable()
      .meta({
        description:
          'N.B portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
      })
      .exactOptional(),
    qos: z
      .object({
        class: z
          .enum(['background', 'best_effort', 'video', 'voice'])
          .default('best_effort')
          .exactOptional(),
        overwrite: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to overwrite QoS' })
          .exactOptional(),
      })
      .exactOptional(),
    radsec: RadsecSchema.exactOptional(),
    rateset: z
      .object({
        '5': WlanDataratesSchema.exactOptional(),
        '24': WlanDataratesSchema.exactOptional(),
      })
      .exactOptional(),
    roam_mode: z.enum(['none', 'NONE', 'OKC', '11r']).nullable().default('none').exactOptional(),
    schedule: z
      .object({
        enabled: z.boolean().default(false).exactOptional(),
        hours: z
          .object({})
          .meta({
            description:
              'time ranges, the key is mon / tue / wed / thu / fri / sat / sun, the value is time range in “HH:MM-HH:MM” (24-hour format), the minimum resolution is 30 minute',
          })
          .exactOptional(),
      })
      .meta({ description: 'WLAN operating schedule, default is disabled' })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    sle_excluded: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to exclude this WLAN from SLE metrics' })
      .exactOptional(),
    ssid: z.string().meta({ description: 'the name of the SSID' }),
    template_id: z.uuid().nullable().exactOptional(),
    thumbnail: z
      .url()
      .nullable()
      .meta({ description: 'Url of portal background image thumbnail' })
      .exactOptional(),
    use_eapol_v1: z
      .boolean()
      .default(false)
      .meta({
        description:
          'if `auth.type`==’eap’ or ‘psk’, should only be set for legacy client, such as pre-2004, 802.11b devices',
      })
      .exactOptional(),
    vlan_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'if vlan tagging is enabled' })
      .exactOptional(),
    vlan_id: z.int().min(1).max(4094).nullable().exactOptional(),
    vlan_ids: z
      .array(z.int().min(1).max(4094).nullable())
      .meta({ description: 'list of VLAN ids' })
      .exactOptional(),
    vlan_pooling: z
      .boolean()
      .default(false)
      .meta({
        description:
          'vlan pooling allows AP to place client on different VLAN using a deterministic algorithm',
      })
      .exactOptional(),
    wlan_limit_down: z.int().meta({ description: 'kbps' }).exactOptional(),
    wlan_limit_down_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'if downlink limiting for whole wlan is enabled' })
      .exactOptional(),
    wlan_limit_up: z.int().meta({ description: 'kbps' }).exactOptional(),
    wlan_limit_up_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'if uplink limiting for whole wlan is enabled' })
      .exactOptional(),
    wxtag_ids: z
      .array(z.uuid())
      .nullable()
      .meta({ description: 'list of wxtag_ids' })
      .exactOptional(),
    wxtunnel_id: z
      .string()
      .nullable()
      .meta({ description: 'when `interface`=`wxtunnel`, id of the WXLAN Tunnel' })
      .exactOptional(),
    wxtunnel_remote_id: z
      .string()
      .nullable()
      .meta({ description: 'when `interface`=`wxtunnel`, remote tunnel identifier' })
      .exactOptional(),
  })
  .meta({
    description:
      'WLAN\n\n**Note**: portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
  })

export type WlanSchema = z.infer<typeof WlanSchema>

export const SecpolicySchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    wlans: z
      .array(WlanSchema)
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({
    description:
      'Security Policy is designed to audit / catch discripancies between “what’s intended to be running” versus “what’s actually running” in a network. Many big organizations have separated Security and IT team (for good reasons). Each site can be assigned a security policy. Whenever an AP is provisioned, the configuration will be checked against the security policy. Any violations will be flagged in Device Config History where you can search for the when and where the violation occurs.',
  })

export type SecpolicySchema = z.infer<typeof SecpolicySchema>

export const ServiceSchema = z
  .object({
    addresses: z
      .array(z.string())
      .meta({
        description:
          'if `type`==`custom`, the subnets where the service resides (if more specific is required)',
      })
      .exactOptional(),
    app_caetgories: z
      .array(z.string())
      .meta({
        description:
          'list of application categories are available through /api/v1/const/app_categories',
      })
      .exactOptional(),
    apps: z
      .array(z.string())
      .meta({
        description:
          'when `type`==`app`, comes from `/api/v1/const/apps`\nwhen `type`==`app_categories`, comes from `/api/v1/const/app_categories`',
      })
      .exactOptional(),
    created_time: z.int().meta({ readOnly: true }).exactOptional(),
    description: z.string().exactOptional(),
    dscp: z.int().meta({ description: 'when `traffic_type`==`custom`' }).exactOptional(),
    failover_policy: z.enum(['revertable', 'non-revertable']).default('revertable').exactOptional(),
    hostnames: z.array(z.string()).meta({ description: 'if `type`==`custom`' }).exactOptional(),
    id: z.uuid().exactOptional(),
    max_jitter: z
      .int()
      .meta({ description: 'when `traffic_type`==`custom`, for uplink selection' })
      .exactOptional(),
    max_latency: z
      .string()
      .meta({ description: 'when `traffic_type`==`custom`, for uplink selection' })
      .exactOptional(),
    max_loss: z
      .int()
      .meta({ description: 'when `traffic_type`==`custom`, for uplink selection' })
      .exactOptional(),
    modified_time: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    sle_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to enable measure SLE' })
      .exactOptional(),
    specs: z
      .array(
        z.object({
          port_range: z.int().exactOptional(),
          protocol: z
            .string()
            .default('any')
            .meta({
              description:
                '`https`/ `tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`.\n`protocol_number` is between 1-254',
            })
            .exactOptional(),
        }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'when `type`==`addresses` or `type`==`hostnames`' })
      .exactOptional(),
    traffic_class: z
      .enum(['best_effort', 'high', 'medium', 'low'])
      .default('best_effort')
      .meta({ description: 'when `traffic_type`==`custom`' })
      .exactOptional(),
    traffic_type: z
      .string()
      .default('data_best_effort')
      .meta({
        description:
          "values from `/api/v1/consts/traffic_types`\n* when `type`==`apps`, we'll choose traffic_type automatically\n* when `type`==`addresses` or `type`==`hostnames`, you can provide your own settings (optional)",
      })
      .exactOptional(),
    type: z.enum(['app', 'app_categories', 'custom']).default('custom').exactOptional(),
    vpn_name: z.enum(['addresses', 'apps', 'local', 'hostname']).exactOptional(),
  })
  .meta({ description: 'WIP' })

export type ServiceSchema = z.infer<typeof ServiceSchema>

export const ServicePolicySchema = z
  .object({
    action: z.enum(['allow', 'deny']).default('allow'),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    org_id: z.string().meta({ readOnly: true }).exactOptional(),
    services: z.array(z.string()),
    tenants: z.array(z.string()),
  })
  .meta({ description: '' })

export type ServicePolicySchema = z.infer<typeof ServicePolicySchema>

export const SiteSchema = z
  .object({
    '': z.uuid().meta({ description: 'Site Template ID' }).exactOptional(),
    address: z
      .string()
      .meta({
        description: 'full address of the site',
        examples: ['1601 S. Deanza Blvd., Cupertino, CA, 95014'],
      })
      .exactOptional(),
    alarmtemplate_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'Alarm Template ID, this takes precedence over the Org-level alarmtemplate_id',
        examples: ['684dfc5c-fe77-2290-eb1d-ef3d677fe168'],
      })
      .exactOptional(),
    aptemplate_id: z
      .string()
      .meta({
        description: 'AP Template ID, used by APs',
        examples: ['16bdf952-ade2-4491-80b0-85ce506c760b'],
      })
      .exactOptional(),
    country_code: z
      .string()
      .meta({
        description: 'country code for the site (for AP config generation), in two-character',
        examples: ['US'],
      })
      .exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    gatewaytemplate_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'Gateway Template ID, used by gateways',
        examples: ['6f9b2e75-9b2f-b5ae-81e3-e14c76f1a90f'],
      })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    latlng: z
      .object({
        lat: z
          .number()
          .meta({ description: 'latitude', examples: [37.295833] })
          .exactOptional(),
        lng: z
          .number()
          .meta({ description: 'longitude', examples: [-122.032946] })
          .exactOptional(),
      })
      .meta({ description: 'site location' })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ examples: ['Mist Office'] }),
    networktemplate_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'Network Template ID, this takes precedence over Site Settings',
        examples: ['12ae9bd2-e0ab-107b-72e8-a7a005565ec2'],
      })
      .exactOptional(),
    notes: z.string().meta({ description: 'optional, any notes about the site' }).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    rftemplate_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'RF Template ID, this takes precedence over Site Settings',
        examples: ['bb8a9017-1e36-5d6c-6f2b-551abe8a76a2'],
      })
      .exactOptional(),
    secpolicy_id: z
      .uuid()
      .nullable()
      .meta({ description: 'SecPolicy ID', examples: ['3bcd0beb-5d0a-4cbd-92c1-14aea91e98ef'] })
      .exactOptional(),
    sitegroup_ids: z
      .array(z.uuid())
      .meta({ description: 'sitegroups this site belongs to' })
      .exactOptional(),
    timezone: z
      .string()
      .meta({ description: 'Timezone the site is at', examples: ['America/Los_Angeles'] })
      .exactOptional(),
  })
  .meta({ description: 'Site' })

export type SiteSchema = z.infer<typeof SiteSchema>

export const SiteAutoUpgradeSchema = z
  .object({
    custom_versions: z
      .record(z.string(), z.string())
      .meta({
        description:
          'custom versions for different models. The property key is the model name (e.g. "AP41")',
      })
      .exactOptional(),
    day_of_week: z
      .enum(['any', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun', ''])
      .nullable()
      .exactOptional(),
    enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether auto upgrade should happen (Note that Mist may auto-upgrade if the version is not supported)',
      })
      .exactOptional(),
    time_of_day: z
      .string()
      .meta({
        description:
          'any / HH:MM (24-hour format), upgrade will happen within up to 1-hour from this time',
      })
      .exactOptional(),
    version: z
      .enum(['beta', 'stable', 'custom'])
      .default('stable')
      .meta({ description: 'desired version' })
      .exactOptional(),
  })
  .meta({ description: 'Auto Upgrade Settings' })

export type SiteAutoUpgradeSchema = z.infer<typeof SiteAutoUpgradeSchema>

export const SiteEngagementSchema = z
  .object({
    dwell_tag_names: z.object({
      bounce: z.string(),
      engaged: z.string(),
      passerby: z.string(),
      stationed: z.string(),
    }),
    dwell_tags: z
      .object({
        bounce: z.string().nullable().exactOptional(),
        engaged: z.string().nullable().exactOptional(),
        passerby: z.string().nullable().exactOptional(),
        stationed: z.string().nullable().exactOptional(),
      })
      .meta({
        description:
          'add tags to visits within the duration (in seconds), available tags (passerby, bounce, engaged, stationed)',
      })
      .exactOptional(),
    hours: z
      .object({
        fri: z.string().exactOptional(),
        mon: z.string().exactOptional(),
        sta: z.string().exactOptional(),
        sun: z.string().exactOptional(),
        thu: z.string().exactOptional(),
        tue: z.string().exactOptional(),
        wed: z.string().exactOptional(),
      })
      .meta({
        description:
          'hours of operation filter, the available days (mon, tue, wed, thu, fri, sat, sun). \n\n**Note**: If the dow is not defined then it’s treated as 00:00-23:59.',
      })
      .exactOptional(),
    max_dwell: z
      .int()
      .max(68400)
      .default(43200)
      .meta({ description: 'max time, default is 43200(12h), max is 68400 (18h)' })
      .exactOptional(),
    min_dwell: z.int().min(0).meta({ description: 'min time' }).exactOptional(),
  })
  .meta({
    description:
      '**Note**: if hours does not exist, it’s treated as everyday of the week, 00:00-23:59. Currently we don’t allow multiple ranges for the same day\n\n**Note**: default values for `dwell_tags`: passerby (1,300) bounce (301, 14400) engaged (14401, 28800) stationed (28801, 42000)\n\n**Note**: default values for `dwell_tag_names`: passerby = “Passerby”, bounce = “Visitor”, engaged = “Associates”, stationed = “Assets”',
  })

export type SiteEngagementSchema = z.infer<typeof SiteEngagementSchema>

export const SiteGatewaySchema = z
  .object({
    admin_sshkeys: z
      .array(z.string())
      .meta({ description: 'for SSR only, as direct root access is not allowed' })
      .exactOptional(),
    app_probing: z
      .object({
        apps: z.array(z.string()).exactOptional(),
        custom_apps: z
          .array(
            z.object({
              app_type: z.string().exactOptional(),
              hostname: z.array(z.string()).exactOptional(),
              name: z.string().exactOptional(),
              protocol: z.enum(['http', 'tcp', 'udp']).default('http').exactOptional(),
            }),
          )
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
      })
      .exactOptional(),
    app_usage: z
      .boolean()
      .meta({ description: 'consumes uplink bandwidth, requires WA license' })
      .exactOptional(),
    config_revert_timer: z
      .number()
      .min(1)
      .max(30)
      .default(10)
      .meta({ description: 'he rollback timer for commit confirmed' })
      .exactOptional(),
    probe_hosts: z.array(z.string()).exactOptional(),
    root_password: z.string().meta({ description: 'for SRX only' }).exactOptional(),
    security_log_source_address: z.string().exactOptional(),
    security_log_source_interface: z.string().exactOptional(),
  })
  .meta({ description: 'Gateway Site settings' })

export type SiteGatewaySchema = z.infer<typeof SiteGatewaySchema>

export const SiteMxtunnelSchema = z
  .object({
    ap_subnets: z
      .array(z.string())
      .meta({ description: 'list of subnets where we allow AP to establish Mist Tunnels from' })
      .exactOptional(),
    clusters: z
      .array(
        z.object({
          name: z.string().exactOptional(),
          tunterm_hosts: z.array(z.string()).exactOptional(),
        }),
      )
      .meta({ description: 'for AP, how to connect to tunterm or radsecproxy' })
      .exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    hello_interval: z
      .int()
      .min(1)
      .max(300)
      .default(60)
      .meta({
        description:
          'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries',
      })
      .exactOptional(),
    hello_retries: z.int().min(2).max(30).default(7).exactOptional(),
    hosts: z
      .array(z.string())
      .meta({
        description:
          'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
      })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    mtu: z
      .int()
      .min(0)
      .max(1500)
      .default(0)
      .meta({ description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU' })
      .exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    protocol: z.enum(['udp', 'ip']).exactOptional(),
    radsec: z
      .object({
        acct_servers: z.array(AcctServerSchema).exactOptional(),
        auth_servers: z.array(AuthServerSchema).exactOptional(),
        enabled: z.boolean().exactOptional(),
        use_mxedge: z.boolean().exactOptional(),
      })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    vlan_ids: z
      .array(z.union([z.int(), z.string()]))
      .meta({ description: 'list of vlan_ids that will be use' })
      .exactOptional(),
  })
  .meta({ description: 'Site MxTunnel' })

export type SiteMxtunnelSchema = z.infer<typeof SiteMxtunnelSchema>

export const SiteOccupancyAnalyticsSchema = z
  .object({
    assets_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'indicate whether named BLE assets should be included in the zone occupancy calculation',
      })
      .exactOptional(),
    clients_enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'indicate whether connected WiFi clients should be included in the zone occupancy calculation',
      })
      .exactOptional(),
    min_duration: z.int().default(3000).meta({ description: 'minimum duration' }).exactOptional(),
    sdkclients_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'indicate whether SDK clients should be included in the zone occupancy calculation',
      })
      .exactOptional(),
    unconnected_clients_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'indicate whether unconnected WiFi clients should be included in the zone occupancy calculation',
      })
      .exactOptional(),
  })
  .meta({ description: 'Occupancy Analytics settings' })

export type SiteOccupancyAnalyticsSchema = z.infer<typeof SiteOccupancyAnalyticsSchema>

export const SiteRogueSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'whether or not rogue detection is enabled' })
      .exactOptional(),
    honeypot_enabled: z
      .boolean()
      .meta({ description: 'whether or not honeypot detection is enabled' })
      .exactOptional(),
    min_duration: z
      .int()
      .max(59)
      .default(10)
      .meta({ description: 'minimum duration for a bssid to be considered rogue' })
      .exactOptional(),
    min_rssi: z
      .int()
      .min(-85)
      .default(-80)
      .meta({
        description: 'minimum RSSI for an AP to be considered rogue (ignoring APs that’s far away)',
      })
      .exactOptional(),
    whitelisted_bssids: z
      .array(z.string())
      .meta({
        description:
          'list of BSSIDs to whitelist. Ex: "cc-:8e-:6f-:d4-:bf-:16", "cc-8e-6f-d4-bf-16", "cc-73-*", "cc:82:*"',
      })
      .exactOptional(),
    whitelisted_ssids: z
      .array(z.string())
      .meta({ description: 'list of SSIDs to whitelist' })
      .exactOptional(),
  })
  .meta({ description: 'Rogue site settings' })

export type SiteRogueSchema = z.infer<typeof SiteRogueSchema>

export const SiteSsrSchema = z
  .object({
    conductor_hosts: z
      .array(z.string().meta({ examples: ['"1.1.1.1", "2.2.2.2"'] }))
      .exactOptional(),
    disable_stats: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type SiteSsrSchema = z.infer<typeof SiteSsrSchema>

export const SiteSwitchSchema = z
  .object({
    ap_affinity_threshold: z
      .int()
      .default(10)
      .meta({
        description:
          'ap_affinity_threshold ap_affinity_threshold can be added as a field under site/setting. By default this value is set to 12. If the field is set in both site/setting and org/setting, the value from site/setting will be used.',
      })
      .exactOptional(),
    config_revert_timer: z
      .number()
      .min(1)
      .max(30)
      .default(10)
      .meta({ description: 'the rollback timer for commit confirmed' })
      .exactOptional(),
    dhcp_option_fqdn: z
      .boolean()
      .default(false)
      .meta({ description: 'Enable to provide the FQDN with DHCP option 81' })
      .exactOptional(),
    mxedge_proxy_host: z.string().exactOptional(),
    mxedge_proxy_port: z.int().default(2222).exactOptional(),
    protect_re: z
      .object({
        allowed_services: z
          .array(z.string().meta({ examples: ['["snmp", "icmp"]'] }))
          .meta({ description: "optionally, services we'll allow" })
          .exactOptional(),
        custom: z
          .array(
            z.object({
              port_range: z
                .string()
                .min(0)
                .max(6553)
                .meta({ description: 'matched dst port, `0` means any' })
                .exactOptional(),
              protocol: z.enum(['tcp', 'udp', 'icmp', 'any']).default('any').exactOptional(),
              subnets: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              'when enabled, all traffic that is not essential to our operation will be dropped\ne.g. ntp / dns / traffic to mist will be allowed by default',
          })
          .exactOptional(),
        trusted_hosts: z
          .array(z.string().meta({ examples: ['["10.242.3.0/24"]'] }))
          .meta({
            description:
              "when `enabled`==`true`, all traffic that is not essential to our operation will be dropped (e.g. if dhcpd is enabled, we'll make sure it works)",
          })
          .exactOptional(),
      })
      .meta({ description: 'restrict inbound-traffic to host  (draft)' })
      .exactOptional(),
    root_password: z.string().exactOptional(),
    use_mxedge_proxy: z.boolean().meta({ description: 'to use mxedge as proxy' }).exactOptional(),
  })
  .meta({ description: 'Switch site settings' })

export type SiteSwitchSchema = z.infer<typeof SiteSwitchSchema>

export const SiteWidsSchema = z
  .object({
    repeated_auth_failures: z
      .object({
        duration: z
          .number()
          .meta({
            description:
              'window where a trigger will be detected and action to be taken (in seconds)',
          })
          .exactOptional(),
        threshold: z.int().meta({ description: 'count of events to trigger' }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'WIDS site settings' })

export type SiteWidsSchema = z.infer<typeof SiteWidsSchema>

export const SiteWifiSchema = z
  .object({
    cisco_enabled: z.boolean().exactOptional(),
    disable_11k: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to disable 11k' })
      .exactOptional(),
    disable_radios_when_power_constrained: z.boolean().exactOptional(),
    enable_arp_spoof_check: z
      .boolean()
      .default(false)
      .meta({ description: 'when proxy_arp is enabled, check for arp spoofing.' })
      .exactOptional(),
    enable_channel_144: z
      .boolean()
      .default(false)
      .meta({
        description: 'whether to enable channel 144 (some older clients may not support it)',
      })
      .exactOptional(),
    enable_shared_radio_scanning: z.boolean().exactOptional(),
    enable_vna: z
      .boolean()
      .default(false)
      .meta({ description: 'enable Virtual Network Assistant (using SUB-VNA license)' })
      .exactOptional(),
    enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'enable WIFI feature (using SUB-MAN license)' })
      .exactOptional(),
    locate_connected: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to locate connected clients' })
      .exactOptional(),
    locate_unconnected: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to locate unconnected clients' })
      .exactOptional(),
    mesh_allow_dfs: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether to allow Mesh to use DFS channels. For DFS channels, Remote Mesh AP would have to do CAC when scanning for new Base AP, which is slow and will distrupt the connection. If roaming is desired, keep it disabled.',
      })
      .exactOptional(),
    mesh_enable_crm: z
      .boolean()
      .meta({ description: 'used to enable/disable CRM' })
      .exactOptional(),
    mesh_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to enable Mesh feature for the site' })
      .exactOptional(),
    mesh_psk: z
      .string()
      .meta({
        description: 'optional passphrase of mesh networking, default is generated randomly',
      })
      .exactOptional(),
    mesh_ssid: z
      .string()
      .meta({ description: 'optional ssid of mesh networking, default is based on site_id' })
      .exactOptional(),
    proxy_arp: z
      .enum(['default', 'enabled', 'disabled'])
      .meta({ description: 'default / enabled / disabled' })
      .exactOptional(),
  })
  .meta({ description: 'Wi-Fi site settings' })

export type SiteWifiSchema = z.infer<typeof SiteWifiSchema>

export const SiteZoneOccupancyAlertSchema = z
  .object({
    email_notifiers: z
      .array(z.string())
      .meta({
        description:
          'list of email addresses to send email notifications when the alert threshold is reached',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'indicate whether zone occupancy alert is enabled for the site' })
      .exactOptional(),
    threshold: z
      .int()
      .min(0)
      .max(30)
      .default(5)
      .meta({
        description:
          'sending zone-occupancy-alert webhook message only if a zone stays non-compliant (i.e. actual occupancy > occupancy_limit) for a minimum duration specified in the threshold, in minutes',
      })
      .exactOptional(),
  })
  .meta({ description: 'Zone Occupancy alert site settings' })

export type SiteZoneOccupancyAlertSchema = z.infer<typeof SiteZoneOccupancyAlertSchema>

export const SiteSettingSchema = z
  .object({
    additional_config_cmds: z
      .array(z.string())
      .meta({ description: 'additional CLI commands to append to the generated switches config ' })
      .exactOptional(),
    analytic: z
      .object({
        enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'enable Advanced Analytic feature (using SUB-ANA license)' })
          .exactOptional(),
      })
      .exactOptional(),
    ap_matching: z
      .object({
        enabled: z.boolean().exactOptional(),
        rules: z
          .array(
            z.object({
              match_model: z.string().exactOptional(),
              name: z.string().exactOptional(),
              port_config: z
                .record(z.string(), ApPortConfigSchema)
                .meta({ description: 'The property key is the interface(s) (e.g. "eth1,eth2")' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    ap_port_config: z
      .object({
        model_specific: z
          .record(
            z.string(),
            z
              .record(z.string(), ApPortConfigSchema)
              .meta({ description: 'the property key is the interface(s) (e.g. "eth1,eth2")' }),
          )
          .meta({ description: 'the property key is the AP model (e.g "AP32")' })
          .exactOptional(),
      })
      .exactOptional(),
    auto_placement: z
      .object({
        orientation: z.number().exactOptional(),
        x: z.number().exactOptional(),
        y: z.number().exactOptional(),
      })
      .meta({
        description: "if we're able to determine its x/y/orientation, this will be populated",
      })
      .exactOptional(),
    auto_preemption: AutoPreemptionSchema.exactOptional(),
    auto_upgrade: SiteAutoUpgradeSchema.exactOptional(),
    blacklist_url: z.string().meta({ readOnly: true }).exactOptional(),
    ble_config: ApBleSchema.exactOptional(),
    config_auto_revert: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to enable ap auto config revert' })
      .exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    device_updown_threshold: z
      .int()
      .min(0)
      .max(30)
      .default(0)
      .meta({
        description:
          'sending AP_DISCONNECTED event in device-updowns only if AP_CONNECTED is not seen within the threshold, in minutes',
      })
      .exactOptional(),
    dns_servers: z.array(z.string()).meta({ description: 'list of NTP servers' }).exactOptional(),
    dns_suffix: z.array(z.string()).meta({ description: 'list of NTP servers' }).exactOptional(),
    enable_channel_144: z
      .boolean()
      .default(false)
      .meta({
        description: 'whether to enable channel 144 (some older clients may not support it)',
      })
      .exactOptional(),
    engagement: SiteEngagementSchema.exactOptional(),
    evpn_options: JunosEvpnOptionsSchema.exactOptional(),
    flags: z
      .record(z.string(), z.string())
      .meta({ description: 'name/val pair objects for location engine to use' })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    gateway_additional_config_cmds: z
      .array(z.string())
      .meta({
        description:
          'additional CLI commands to append to the generated config for gateways\n\n**Note**: no check is done',
      })
      .exactOptional(),
    gateway_mgmt: SiteGatewaySchema.exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    led: ApLedSchema.exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    mxedge: z
      .object({
        mist_das: MxedgeDasSchema.exactOptional(),
        radsec: MxclusterRadsecSchema.exactOptional(),
      })
      .meta({ description: 'site mist edges form a cluster of radsecproxy servers' })
      .exactOptional(),
    mxedge_mgmt: MxedgeMgmtSchema.exactOptional(),
    mxtunnels: SiteMxtunnelSchema.exactOptional(),
    networks: z
      .record(z.string(), JunosNetworksSchema)
      .meta({ description: 'the property key is the network name' })
      .exactOptional(),
    ntp_servers: z.array(z.string()).meta({ description: 'list of NTP servers' }).exactOptional(),
    occupancy: SiteOccupancyAnalyticsSchema.exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    ospf_areas: z
      .record(z.string(), JunosOspfAreasSchema)
      .meta({ description: 'the property key is the OSPF area' })
      .exactOptional(),
    persist_config_on_device: z
      .boolean()
      .default(false)
      .meta({ description: 'whether to store the config on AP' })
      .exactOptional(),
    port_usages: z
      .looseObject({ dynamic: JunosPortUsagesDynamicSchema.exactOptional() })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['dynamic'].includes(key) || JunosPortUsagesSchema.safeParse(value).success,
        ),
      )
      .meta({ description: 'the property key is the port usage name' })
      .exactOptional(),
    proxy: z
      .object({ url: z.string().exactOptional() })
      .meta({ description: 'Proxy Configuration for APs and Site Edges to talk to Mist' })
      .exactOptional(),
    radio_config: ApRadioSchema.exactOptional(),
    radius_config: JunosRadiusConfigSchema.exactOptional(),
    remote_syslog: RemoteSyslogSchema.exactOptional(),
    report_gatt: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether AP should periodically connect to BLE devices and report GATT device info (device name, manufacturer name, serial number, battery %, temperature, humidity)',
      })
      .exactOptional(),
    rogue: SiteRogueSchema.exactOptional(),
    rtsa: z
      .object({
        app_waking: z.boolean().default(false).exactOptional(),
        disable_dead_reckoning: z.boolean().exactOptional(),
        disable_pressure_sensor: z.boolean().exactOptional(),
        enabled: z.boolean().exactOptional(),
        track_asset: z.boolean().meta({ description: 'asset tracking related' }).exactOptional(),
      })
      .meta({ description: 'managed mobility' })
      .exactOptional(),
    simple_alert: SimpleAlertSchema.exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    skyatp: z
      .object({
        enabled: z.boolean().exactOptional(),
        send_ip_mac_mapping: z.boolean().exactOptional(),
      })
      .exactOptional(),
    srx_app: z.object({ enabled: z.boolean().default(false).exactOptional() }).exactOptional(),
    ssh_keys: z
      .array(z.string())
      .meta({
        description:
          'when limit_ssh_access = true in Org Setting, list of SSH public keys provided by Mist Support to install onto APs (see Org:Setting)',
      })
      .exactOptional(),
    ssr: SiteSsrSchema.exactOptional(),
    status_portal: z
      .object({
        enabled: z.boolean().exactOptional(),
        hostnames: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
    switch_matching: z
      .object({
        additional_config_cmds: z
          .array(z.string())
          .meta({
            description:
              'additional CLI commands to append if this rule matches\nNOTE: no check is done',
          })
          .exactOptional(),
        enabled: z.boolean().default(false).exactOptional(),
        rules: z
          .array(
            z.object({
              additionalProperty: z
                .string()
                .meta({
                  description:
                    'Property key is `match_name[x:y]`, where x and y are the first and the last characters of the string to match. Value is the string to match.',
                })
                .exactOptional(),
              match_model: z.string().exactOptional(),
              name: z.string().exactOptional(),
              port_config: z
                .record(z.string(), z.object({ usage: z.string().exactOptional() }))
                .meta({
                  description:
                    'Object key is a comma separated list of interface names or interface ranges (e.g. ge-0/0/0, ge-0/0/0-5)',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    switch_mgmt: SiteSwitchSchema.exactOptional(),
    track_anonymous_devices: z
      .boolean()
      .default(false)
      .meta({
        description: 'whether to track anonymous BLE assets (requires ‘track_asset’ enabled)',
      })
      .exactOptional(),
    tunterm_monitoring: z.array(SiteTuntermMonitoringSchema).exactOptional(),
    tunterm_monitoring_disabled: z.boolean().exactOptional(),
    vars: z
      .record(z.string(), z.string().meta({ description: 'the property key is the var name' }))
      .exactOptional(),
    vna: z
      .object({
        enabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'enable Virtual Network Assistant (using SUB-VNA license). This applied to AP / Switch / Gateway',
          })
          .exactOptional(),
      })
      .exactOptional(),
    vrf_instances: z
      .record(z.string(), JunosVrfInstanceSchema)
      .meta({ description: 'the property key is the network name' })
      .exactOptional(),
    vrrp_groups: z
      .record(z.string(), JunosVrrpGroupSchema)
      .meta({ description: 'the property key is the vrrp group' })
      .exactOptional(),
    wan_vna: z.object({ enabled: z.boolean().default(false).exactOptional() }).exactOptional(),
    watched_station_url: z.string().meta({ readOnly: true }).exactOptional(),
    whitelist_url: z.string().meta({ readOnly: true }).exactOptional(),
    wids: SiteWidsSchema.exactOptional(),
    wifi: SiteWifiSchema.exactOptional(),
    wired_vna: z.object({ enabled: z.boolean().default(false).exactOptional() }).exactOptional(),
    zone_occupancy_alert: SiteZoneOccupancyAlertSchema.exactOptional(),
  })
  .meta({ description: 'Site Settings' })

export type SiteSettingSchema = z.infer<typeof SiteSettingSchema>

export const SitegroupSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    site_ids: z.array(z.uuid()).exactOptional(),
  })
  .meta({ description: 'Sites Group' })

export type SitegroupSchema = z.infer<typeof SitegroupSchema>

export const SitetemplateSchema = z.object({
  auto_upgrade: z
    .object({
      day_of_week: z.string().exactOptional(),
      enabled: z.boolean().exactOptional(),
      time_of_day: z.string().exactOptional(),
      version: z.string().exactOptional(),
    })
    .exactOptional(),
  name: z.string().exactOptional(),
  vars: z
    .object({ SSID_STR: z.string().exactOptional(), VLAN_ID: z.string().exactOptional() })
    .exactOptional(),
})

export type SitetemplateSchema = z.infer<typeof SitetemplateSchema>

export const SleClassifierSummarySchema = z
  .object({
    classifier: z.object({
      impact: z.object({ num_aps: z.number(), num_users: z.number() }),
      interval: z.number(),
      name: z.string().min(1),
      samples: z.object({
        degraded: z.array(z.number()),
        duration: z.array(z.number()),
        total: z.array(z.number()),
      }),
      x_label: z.string().min(1),
      y_label: z.string().min(1),
    }),
    end: z.number(),
    failures: z.array(z.object({})),
    impact: z.object({
      num_aps: z.number(),
      num_users: z.number(),
      total_aps: z.number(),
      total_users: z.number(),
    }),
    metric: z.string().min(1),
    start: z.number(),
  })
  .meta({ description: '' })

export type SleClassifierSummarySchema = z.infer<typeof SleClassifierSummarySchema>

export const SleHistogramSchema = z
  .object({
    data: z
      .array(z.object({ range: z.array(z.number().nullable()).exactOptional(), value: z.number() }))
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    end: z.number(),
    metric: z.string().min(1),
    start: z.number(),
    x_label: z.string().min(1),
    y_label: z.string().min(1),
  })
  .meta({ description: '' })

export type SleHistogramSchema = z.infer<typeof SleHistogramSchema>

export const SleImpactSummarySchema = z
  .object({
    ap: z
      .array(
        z.object({
          ap_mac: z.string().min(1),
          degraded: z.number(),
          duration: z.number(),
          name: z.string().min(1),
          total: z.number(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    band: z
      .array(
        z.object({
          band: z.string().min(1),
          degraded: z.number(),
          duration: z.number(),
          name: z.string().min(1),
          total: z.number(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    classifier: z.string(),
    device_os: z
      .array(
        z.object({
          degraded: z.number(),
          device_os: z.string(),
          duration: z.number(),
          name: z.string().min(1),
          total: z.number(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    device_type: z
      .array(
        z.object({
          degraded: z.number(),
          device_type: z.string(),
          duration: z.number(),
          name: z.string().min(1),
          total: z.number(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    end: z.number(),
    failure: z.string(),
    metric: z.string().min(1),
    start: z.number(),
    wlan: z
      .array(
        z.object({
          degraded: z.number(),
          duration: z.number(),
          name: z.string().min(1),
          total: z.number(),
          wlan_id: z.string().min(1),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({ description: '' })

export type SleImpactSummarySchema = z.infer<typeof SleImpactSummarySchema>

export const SleImpactedApplicationsSchema = z.object({
  apps: z
    .array(
      z.object({
        app: z.string().exactOptional(),
        degraded: z.int().exactOptional(),
        duration: z.int().exactOptional(),
        name: z.string().exactOptional(),
        threshold: z.int().exactOptional(),
        total: z.int().exactOptional(),
      }),
    )
    .exactOptional(),
  classifier: z.string().exactOptional(),
  end: z.int().exactOptional(),
  failure: z.string().exactOptional(),
  limit: z.string().exactOptional(),
  metric: z.string().exactOptional(),
  page: z.int().exactOptional(),
  start: z.int().exactOptional(),
  total_count: z.int().exactOptional(),
})

export type SleImpactedApplicationsSchema = z.infer<typeof SleImpactedApplicationsSchema>

export const SleImpactedApsSchema = z
  .object({
    aps: z
      .array(
        z.object({
          ap_mac: z.string().min(1),
          degraded: z.number(),
          duration: z.number(),
          name: z.string().min(1),
          total: z.number(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    classifier: z.string(),
    end: z.number(),
    failure: z.string(),
    limit: z.number(),
    metric: z.string().min(1),
    page: z.number(),
    start: z.number(),
    total_count: z.number(),
  })
  .meta({ description: '' })

export type SleImpactedApsSchema = z.infer<typeof SleImpactedApsSchema>

export const SleImpactedChassisSchema = z.object({
  chassis: z
    .array(
      z.object({
        chassis: z.string().exactOptional(),
        degraded: z.number().exactOptional(),
        duration: z.number().exactOptional(),
        role: z.string().exactOptional(),
        switch_mac: z.string().exactOptional(),
        switch_name: z.string().exactOptional(),
        total: z.number().exactOptional(),
      }),
    )
    .exactOptional(),
  classifier: z.string().exactOptional(),
  end: z.int().exactOptional(),
  failure: z.string().exactOptional(),
  limit: z.int().exactOptional(),
  metric: z.string().exactOptional(),
  page: z.int().exactOptional(),
  start: z.int().exactOptional(),
  total_count: z.int().exactOptional(),
})

export type SleImpactedChassisSchema = z.infer<typeof SleImpactedChassisSchema>

export const SleImpactedClientsSchema = z.object({
  classifier: z.string().exactOptional(),
  clients: z
    .array(
      z.object({
        degraded: z.int().exactOptional(),
        duration: z.int().exactOptional(),
        mac: z.string().exactOptional(),
        name: z.string().exactOptional(),
        switches: z
          .array(
            z.object({
              interfaces: z.array(z.string()).exactOptional(),
              switch_mac: z.string().exactOptional(),
              switch_name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        total: z.int().exactOptional(),
      }),
    )
    .exactOptional(),
  end: z.int().exactOptional(),
  failure: z.string().exactOptional(),
  limit: z.int().exactOptional(),
  metric: z.string().exactOptional(),
  page: z.int().exactOptional(),
  start: z.int().exactOptional(),
  total_count: z.int().exactOptional(),
})

export type SleImpactedClientsSchema = z.infer<typeof SleImpactedClientsSchema>

export const SleImpactedGatewaysSchema = z.object({
  classifier: z.string().exactOptional(),
  end: z.int().exactOptional(),
  failure: z.string().exactOptional(),
  gateways: z
    .array(
      z.object({
        degraded: z.number().exactOptional(),
        duration: z.int().exactOptional(),
        gateway_mac: z.string().exactOptional(),
        gateway_model: z.string().exactOptional(),
        gateway_version: z.string().exactOptional(),
        name: z.string().exactOptional(),
        total: z.int().exactOptional(),
      }),
    )
    .exactOptional(),
  limit: z.int().exactOptional(),
  metric: z.string().exactOptional(),
  page: z.int().exactOptional(),
  start: z.int().exactOptional(),
  total_count: z.int().exactOptional(),
})

export type SleImpactedGatewaysSchema = z.infer<typeof SleImpactedGatewaysSchema>

export const SleImpactedInterfacesSchema = z.object({
  classifier: z.string().exactOptional(),
  end: z.int().exactOptional(),
  failure: z.string().exactOptional(),
  interfaces: z
    .array(
      z.object({
        degraded: z.number().exactOptional(),
        duration: z.number().exactOptional(),
        interface_name: z.string().exactOptional(),
        switch_mac: z.string().exactOptional(),
        switch_name: z.string().exactOptional(),
        total: z.number().exactOptional(),
      }),
    )
    .exactOptional(),
  limit: z.int().exactOptional(),
  metric: z.string().exactOptional(),
  page: z.int().exactOptional(),
  start: z.int().exactOptional(),
  total_count: z.int().exactOptional(),
})

export type SleImpactedInterfacesSchema = z.infer<typeof SleImpactedInterfacesSchema>

export const SleImpactedSwitchesSchema = z.object({
  classifier: z.string().exactOptional(),
  end: z.int().exactOptional(),
  failure: z.string().exactOptional(),
  limit: z.int().exactOptional(),
  metric: z.string().exactOptional(),
  page: z.int().exactOptional(),
  start: z.int().exactOptional(),
  switches: z
    .array(
      z.object({
        degraded: z.number().exactOptional(),
        duration: z.number().exactOptional(),
        interface: z.array(z.string()).exactOptional(),
        name: z.string().exactOptional(),
        switch_mac: z.string().exactOptional(),
        switch_model: z.string().exactOptional(),
        switch_version: z.string().exactOptional(),
        total: z.number().exactOptional(),
      }),
    )
    .exactOptional(),
  total_count: z.int().exactOptional(),
})

export type SleImpactedSwitchesSchema = z.infer<typeof SleImpactedSwitchesSchema>

export const SleImpactedUsersSchema = z
  .object({
    classifier: z.string(),
    end: z.number(),
    failure: z.string(),
    limit: z.number(),
    metric: z.string().min(1),
    page: z.number(),
    start: z.number(),
    total_count: z.number(),
    users: z
      .array(
        z.object({
          ap_mac: z.string().min(1),
          ap_name: z.string().min(1),
          degraded: z.number(),
          device_os: z.string().min(1),
          device_type: z.string().min(1),
          duration: z.number(),
          mac: z.string().min(1),
          name: z.string().min(1),
          ssid: z.string().min(1),
          total: z.number(),
          wlan_id: z.string().min(1),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({ description: '' })

export type SleImpactedUsersSchema = z.infer<typeof SleImpactedUsersSchema>

export const SleSummarySchema = z
  .object({
    classifiers: z
      .array(
        z.object({
          impact: z
            .object({
              num_aps: z.number(),
              num_users: z.number(),
              total_aps: z.number(),
              total_users: z.number(),
            })
            .exactOptional(),
          interval: z.number(),
          name: z.string().min(1),
          samples: z
            .object({
              degraded: z.array(z.number()),
              duration: z.array(z.number()),
              total: z.array(z.number()),
            })
            .exactOptional(),
          x_label: z.string().min(1),
          y_label: z.string().min(1),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    end: z.number(),
    events: z.array(z.object({})),
    impact: z.object({
      num_aps: z.number(),
      num_users: z.number(),
      total_aps: z.number(),
      total_users: z.number(),
    }),
    sle: z.object({
      interval: z.number(),
      name: z.string().min(1),
      samples: z.object({
        degraded: z.array(z.number()),
        total: z.array(z.number()),
        value: z.array(z.number()),
      }),
      x_label: z.string().min(1),
      y_label: z.string().min(1),
    }),
    start: z.number(),
  })
  .meta({ description: '' })

export type SleSummarySchema = z.infer<typeof SleSummarySchema>

export const SleThresholdSchema = z
  .object({
    default: z.number().meta({ readOnly: true }).exactOptional(),
    direction: z.string().min(1).meta({ readOnly: true }).exactOptional(),
    maximum: z.number().exactOptional(),
    metric: z.string().min(1).meta({ readOnly: true }).exactOptional(),
    minimum: z.number().exactOptional(),
    threshold: z.string().min(1).meta({ readOnly: true }).exactOptional(),
    units: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: '' })

export type SleThresholdSchema = z.infer<typeof SleThresholdSchema>

export const SsoSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    custom_logout_url: z
      .string()
      .meta({
        description:
          'optional, a URL we will redirect the user after user logout from Mist (for some IdP which supports a custom logout URL that is different from SP-initiated SLO process)',
      })
      .exactOptional(),
    default_role: z
      .string()
      .meta({
        description:
          'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
      })
      .exactOptional(),
    domain: z.string().exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    idp_cert: z
      .string()
      .meta({ description: 'if `idp_type`==`saml`. IDP Cert (used to verify the signed response)' })
      .exactOptional(),
    idp_sign_algo: z
      .string()
      .meta({ description: 'if `idp_type`==`saml`. Signing algorithm for SAML Assertion' })
      .exactOptional(),
    idp_sso_url: z.string().meta({ description: 'IDP Single-Sign-On URL' }).exactOptional(),
    idp_type: z.enum(['saml', 'ldap', 'oauth']).default('saml').exactOptional(),
    ignore_unmatched_roles: z
      .boolean()
      .meta({
        description:
          'ignore any unmatched roles provided in assertion. By default, an assertion is treated as invalid for any unmatched role',
      })
      .exactOptional(),
    issuer: z
      .string()
      .meta({ description: 'if `idp_type`==`saml`. IDP issuer URL' })
      .exactOptional(),
    ldap_base_dn: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
    ldap_bind_dn: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
    ldap_bind_password: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
    ldap_certs: z.array(z.string()).meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
    ldap_client_cert: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
    ldap_client_key: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
    ldap_group_attr: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
    ldap_group_dn: z.string().meta({ description: 'if `ldap_type`==`custom`' }).exactOptional(),
    ldap_group_filter: z.string().meta({ description: 'if `ldap_type`==`custom`' }).exactOptional(),
    ldap_server_hosts: z
      .array(z.string())
      .meta({ description: 'if `idp_type`==`ldap`' })
      .exactOptional(),
    ldap_type: z
      .enum(['ad', 'okta', 'custom'])
      .default('ad')
      .meta({ description: 'if `idp_type`==`ldap`' })
      .exactOptional(),
    ldap_user_filter: z
      .string()
      .meta({
        description:
          '* if `ldap_type`==`ad`: "(CN=%s)"\n* if `ldap_type`==`okta`: "(uid=%s)"\n* if `ldap_type`==`custom`',
      })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'name' }),
    nameid_format: z
      .enum(['email', 'unspecified'])
      .default('email')
      .meta({ description: 'if `idp_type`==`saml`' })
      .exactOptional(),
    oauth_cc_client_id: z
      .string()
      .meta({
        description: 'if `oauth_type`==`okta`, Client Credentials',
        examples: ['e60da615-7def-4c5a-8196-43675f45e174'],
      })
      .exactOptional(),
    oauth_cc_client_secret: z
      .string()
      .meta({
        description:
          'if `oauth_type`==`okta`, oauth_cc_client_secret is RSA private key, of the form "-----BEGIN RSA PRIVATE KEY--...."',
        examples: ['akL8Q~5kWFMVFYl4TFZ3fi~7cMdyDONi6cj01cpH'],
      })
      .exactOptional(),
    oauth_discovery_url: z.string().meta({ description: 'if `idp_type`==`oauth`' }).exactOptional(),
    oauth_ropc_client_id: z
      .string()
      .meta({
        description: 'ropc = Resource Owner Password Credentials',
        examples: ['9ce04c97-b5b1-4ec8-af17-f5ed42d2daf7'],
      })
      .exactOptional(),
    oauth_ropc_secret: z
      .string()
      .meta({
        description: 'oauth_ropc_client_secret can be empty if oauth_type is azure',
        examples: ['blM9R~6kWFMVFYl4TFZ3fi~8cMdyDONi6cj01dqI'],
      })
      .exactOptional(),
    oauth_tenant_id: z
      .string()
      .meta({ description: 'if `oauth_type`==`okta`, oauth_tenant_id', examples: ['dev-88336535'] })
      .exactOptional(),
    oauth_type: z.enum(['azure', 'okta']).default('azure').exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    role_attr_extraction: z
      .string()
      .meta({
        description:
          'optional, custom role attribute parsing scheme\n\nSupported Role Parsing Schemes\n<table><tr><th>Name</th><th>Scheme</th></tr><tr><td>cn</td><td><ul><li>The expected role attribute format in SAML Assertion is “CN=cn,OU=ou1,OU=ou2,…”</li><li>CN (the key) is case insensitive and exactly 1 CN is expected (or the entire entry will be ignored)</li><li>E.g. if role attribute is “CN=cn,OU=ou1,OU=ou2” then parsed role value is “cn”</li></ul></td></tr></table>',
      })
      .exactOptional(),
    role_attr_from: z
      .string()
      .default('role')
      .meta({ description: ' name of the attribute in SAML Assertion to extract role from' })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ description: 'SSO' })

export type SsoSchema = z.infer<typeof SsoSchema>

export const SsoroleSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    privileges: z
      .array(PrivilegesSchema)
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'SSO Role response' })

export type SsoroleSchema = z.infer<typeof SsoroleSchema>

export const SsrUpgradeResponseSchema = z
  .object({
    channel: z.string().min(1),
    counts: z.object({ failed: z.int(), queued: z.int(), success: z.int(), upgrading: z.int() }),
    device_type: z.string(),
    id: z.string().min(1),
    status: z.string().min(1),
    strategy: z.string().min(1),
    versions: z.object({}),
  })
  .meta({ description: '' })

export type SsrUpgradeResponseSchema = z.infer<typeof SsrUpgradeResponseSchema>

export const StatsAssetSchema = z
  .object({
    battery_voltage: z.number().meta({ description: 'battery voltage, in mV' }).exactOptional(),
    eddystone_uid_instance: z.string().exactOptional(),
    eddystone_uid_namespace: z.string().exactOptional(),
    eddystone_url_url: z.string().exactOptional(),
    ibeacon_major: z.int().exactOptional(),
    ibeacon_minor: z.int().exactOptional(),
    ibeacon_uuid: z.uuid().exactOptional(),
    last_seen: z.number().meta({ description: 'last seen timestamp' }).exactOptional(),
    mac: z.string().meta({ description: 'bluetooth MAC' }),
    map_id: z.uuid().meta({ description: 'map where the device belongs to' }).exactOptional(),
    name: z.string().meta({ description: 'name / label of the device' }).exactOptional(),
    rssizones: z
      .array(z.object({ id: z.uuid().exactOptional(), since: z.number().exactOptional() }))
      .meta({ description: 'only send this for individual asset stat' })
      .exactOptional(),
    x: z.number().meta({ description: 'x in pixel' }).exactOptional(),
    y: z.number().meta({ description: 'y in pixel' }).exactOptional(),
    zones: z
      .array(z.object({ id: z.uuid().exactOptional(), since: z.number().exactOptional() }))
      .meta({ description: 'only send this for individual asset stat' })
      .exactOptional(),
  })
  .meta({ description: 'Asset statistics' })

export type StatsAssetSchema = z.infer<typeof StatsAssetSchema>

export const StatsBeaconSchema = z
  .array(
    z.object({
      battery_voltage: z.number().meta({ description: 'battery voltage, in mV' }).exactOptional(),
      eddystone_instance: z.string().exactOptional(),
      eddystone_namespace: z.string().exactOptional(),
      last_seen: z.number(),
      mac: z.string(),
      map_id: z.uuid(),
      name: z.string(),
      power: z.int(),
      type: z.string(),
      x: z.number(),
      y: z.number(),
    }),
  )
  .min(1)
  .refine((val) => new Set(val).size === val.length)
  .meta({ description: 'Beacon statistics' })

export type StatsBeaconSchema = z.infer<typeof StatsBeaconSchema>

export const StatsBgpSchema = z.object({
  for_overlay: z.boolean().meta({ description: 'if this is created for overlay' }).exactOptional(),
  local_as: z.int().meta({ description: 'AS' }).exactOptional(),
  mac: z.string().meta({ description: 'router mac address' }).exactOptional(),
  neighbor: z.string().exactOptional(),
  neighbor_as: z.int().exactOptional(),
  neighbor_mac: z
    .string()
    .meta({ description: "if it's another device in the same org" })
    .exactOptional(),
  org_id: z.string().meta({ description: 'router org ID' }).exactOptional(),
  rx_pkts: z.int().exactOptional(),
  rx_routes: z.int().meta({ description: 'number of received routes' }).exactOptional(),
  site_id: z.string().meta({ description: 'router site ID' }).exactOptional(),
  state: z
    .enum(['idle', 'connect', 'active', 'open_sent', 'open_config', 'established'])
    .exactOptional(),
  timestamp: z.number().exactOptional(),
  tx_pkts: z.int().exactOptional(),
  tx_routes: z.int().exactOptional(),
  up: z.boolean().exactOptional(),
  uptime: z.int().exactOptional(),
  vrf_name: z.string().exactOptional(),
})

export type StatsBgpSchema = z.infer<typeof StatsBgpSchema>

export const StatsCallSchema = z.object({
  app: z.string().exactOptional(),
  audio_quality: z.int().exactOptional(),
  end_time: z.int().exactOptional(),
  mac: z.string().exactOptional(),
  meeting_id: z.string().exactOptional(),
  org_id: z.string().exactOptional(),
  rating: z.int().exactOptional(),
  screen_share_quality: z.int().exactOptional(),
  site_id: z.string().exactOptional(),
  start_time: z.int().exactOptional(),
  video_quality: z.int().exactOptional(),
})

export type StatsCallSchema = z.infer<typeof StatsCallSchema>

export const StatsClientSchema = z
  .object({
    _ttl: z.number().meta({ description: 'TTL of the validity of the stat' }),
    accuracy: z
      .int()
      .meta({ description: 'estimated clinet location accuracy, in meter' })
      .exactOptional(),
    airespace_ifname: z.string().exactOptional(),
    airwatch: z
      .object({ authorized: z.boolean() })
      .meta({ description: 'information if airwatch enabled' })
      .exactOptional(),
    ap_id: z.uuid().meta({ description: 'AP ID the client is connected to' }),
    ap_mac: z.string().meta({ description: 'AP the client is connected to' }),
    band: z.enum(['24', '5']),
    channel: z.int().meta({ description: 'current channel' }),
    dual_band: z
      .boolean()
      .meta({
        description:
          'whether the client is dual-band capable (determined by whether we’ve seen probe requests from both bands)',
      }),
    family: z
      .string()
      .meta({
        description:
          'device family, through fingerprinting. iPod / Nexus Galaxy / Windows Mobile or CE …',
      }),
    guest: z
      .object({
        authorized: z
          .boolean()
          .default(false)
          .meta({ description: 'whether this guest is authorized' }),
        authorized_expiring_time: z
          .number()
          .meta({ description: 'when the guest authorization will expire' }),
        authorized_time: z.number().meta({ description: 'when the guest is authorized' }),
        company: z.string(),
        email: z.string(),
        field1: z.string(),
        name: z.string(),
      })
      .meta({ description: 'information about this portal' })
      .exactOptional(),
    hostname: z.string().meta({ description: 'hostname that we learned from sniffing DHCP' }),
    idle_time: z
      .number()
      .meta({
        description: 'how long, in seconds, has the client been idle (since the last RX packet)',
      }),
    ip: z.ipv4(),
    ip6: z.ipv6().exactOptional(),
    is_guest: z.boolean().default(false).meta({ description: 'whether this is a guest' }),
    key_mgmt: z.string().meta({ description: 'e.g. WPA2-PSK/CCMP' }),
    last_seen: z.number().meta({ description: 'last seen timestamp' }),
    mac: z.string().meta({ description: 'client mac' }),
    manufacture: z
      .string()
      .meta({ description: 'device manufacture, through fingerprinting or OUI' }),
    map_id: z.uuid().meta({ description: 'estimated client location - map_id' }).exactOptional(),
    model: z
      .string()
      .meta({ description: 'device model, may be available if we can identify them' }),
    num_locating_aps: z
      .int()
      .meta({ description: 'number of APs used to locate this client' })
      .exactOptional(),
    os: z.string().meta({ description: 'device os, through fingerprinting' }),
    power_saving: z.boolean().meta({ description: 'if it’s currently in power-save mode' }),
    proto: z.enum(['a', 'b', 'g', 'n', 'ac', 'ax']),
    psk_id: z.uuid().meta({ description: 'PSK id (if multi-psk is used)' }).exactOptional(),
    rssi: z.number().meta({ description: 'signal strength' }),
    rx_bps: z
      .number()
      .meta({
        description: 'rate of receiving traffic from the clients, bits/seconds, last known',
      }),
    rx_bytes: z
      .number()
      .meta({ description: 'amount of traffic received from client since client connects' }),
    rx_packets: z
      .number()
      .meta({ description: 'amount of traffic received from client since client connects' }),
    rx_rate: z.number().meta({ description: 'RX Rate, Mbps' }),
    rx_retries: z.number().meta({ description: 'amount of rx retries' }),
    snr: z.number().meta({ description: 'signal over noise' }),
    ssid: z.string().meta({ description: 'SSID the client is connected to' }),
    tx_bps: z
      .number()
      .meta({
        description: 'rate of transmitting traffic to the clients, bits/seconds, last known',
      }),
    tx_bytes: z
      .number()
      .meta({ description: 'amount of traffic sent to client since client connects' }),
    tx_packets: z
      .number()
      .meta({ description: 'amount of traffic sent to client since client connects' }),
    tx_rate: z.number().meta({ description: 'TX Rate, Mbps' }),
    tx_retries: z.number().meta({ description: 'amount of tx retries' }),
    type: z
      .string()
      .meta({
        description:
          'client’s type, regular / vip / resource / blocked (if client object is created)',
      })
      .exactOptional(),
    uptime: z.number().meta({ description: 'how long, in seconds, has the client been connected' }),
    username: z
      .string()
      .meta({
        description: 'username that we learned from 802.1X exchange or Per-user PSK or User Portal',
      }),
    vlan_id: z
      .int()
      .meta({ description: 'vlan id, could be empty (from older AP)' })
      .exactOptional(),
    wlan_id: z.uuid().meta({ description: 'WLAN ID the client is connected to' }),
    x: z.number().meta({ description: 'estimated client location in pixels' }).exactOptional(),
    x_m: z.number().meta({ description: 'estimated client location in meter' }).exactOptional(),
    y: z.number().meta({ description: 'estimated client location in pixels' }).exactOptional(),
    y_m: z.number().meta({ description: 'estimated client location in meter' }).exactOptional(),
  })
  .meta({ description: 'Client statistics' })

export type StatsClientSchema = z.infer<typeof StatsClientSchema>

export const StatsClientDetailSchema = z
  .array(
    z.object({
      _ttl: z.number().meta({ description: 'TTL of the validity of the stat' }),
      accuracy: z
        .int()
        .meta({ description: 'estimated client location accuracy, in meter' })
        .exactOptional(),
      airespace_ifname: z.string().exactOptional(),
      airwatch: z
        .object({ authorized: z.boolean() })
        .meta({ description: 'information if airwatch enabled' })
        .exactOptional(),
      ap_id: z.uuid().meta({ description: 'AP ID the client is connected to' }),
      ap_mac: z.string().meta({ description: 'AP the client is connected to' }),
      band: z.enum(['24', '5']),
      channel: z.int().meta({ description: 'current channel' }),
      dual_band: z
        .boolean()
        .meta({
          description:
            'whether the client is dual-band capable (determined by whether we’ve seen probe requests from both bands)',
        }),
      family: z
        .string()
        .meta({
          description:
            'device family, through fingerprinting. iPod / Nexus Galaxy / Windows Mobile or CE …',
        }),
      guest: z
        .object({
          authorized: z
            .boolean()
            .default(false)
            .meta({ description: 'whether this guest is authorized' }),
          authorized_expiring_time: z
            .number()
            .meta({ description: 'when the guest authorization will expire' }),
          authorized_time: z.number().meta({ description: 'when the guest is authorized' }),
          company: z.string(),
          email: z.string(),
          field1: z.string(),
          name: z.string(),
        })
        .meta({ description: 'information about this portal' })
        .exactOptional(),
      hostname: z.string().meta({ description: 'hostname that we learned from sniffing DHCP' }),
      idle_time: z
        .number()
        .meta({
          description: 'how long, in seconds, has the client been idle (since the last RX packet)',
        }),
      ip: z.string(),
      is_guest: z.boolean().default(false).meta({ description: 'whether this is a guest' }),
      key_mgmt: z.string().meta({ description: 'e.g. WPA2-PSK/CCMP' }),
      last_seen: z.number().meta({ description: 'last seen timestamp' }),
      mac: z.string().meta({ description: 'client mac' }),
      manufacture: z
        .string()
        .meta({ description: 'device manufacture, through fingerprinting or OUI' }),
      map_id: z.uuid().meta({ description: 'estimated client location - map_id' }).exactOptional(),
      model: z
        .string()
        .meta({ description: 'device model, may be available if we can identify them' }),
      num_locating_aps: z
        .int()
        .meta({ description: 'number of APs used to locate this client' })
        .exactOptional(),
      os: z.string().meta({ description: 'device os, through fingerprinting' }),
      power_saving: z.boolean().meta({ description: 'if it’s currently in power-save mode' }),
      proto: z.enum(['a', 'b', 'g', 'n', 'ac', 'ax']),
      psk_id: z.uuid().meta({ description: 'PSK id (if multi-psk is used)' }).exactOptional(),
      rssi: z.number().meta({ description: 'signal strength' }),
      rssizones: z
        .array(z.object({ id: z.uuid().exactOptional(), since: z.int().exactOptional() }))
        .meta({ description: 'list of rssizone_id’s where client is in and since when (if known)' })
        .exactOptional(),
      rx_bps: z
        .number()
        .meta({
          description: 'rate of receiving traffic from the clients, bits/seconds, last known',
        }),
      rx_bytes: z
        .number()
        .meta({ description: 'amount of traffic received from client since client connects' }),
      rx_packets: z
        .number()
        .meta({ description: 'amount of traffic received from client since client connects' }),
      rx_rate: z.number().meta({ description: 'RX Rate, Mbps' }),
      rx_retries: z.number().meta({ description: 'amount of rx retries' }),
      snr: z.number().meta({ description: 'signal over noise' }),
      ssid: z.string().meta({ description: 'SSID the client is connected to' }),
      tx_bps: z
        .number()
        .meta({
          description: 'rate of transmitting traffic to the clients, bits/seconds, last known',
        }),
      tx_bytes: z
        .number()
        .meta({ description: 'amount of traffic sent to client since client connects' }),
      tx_packets: z
        .number()
        .meta({ description: 'amount of traffic sent to client since client connects' }),
      tx_rate: z.number().meta({ description: 'TX Rate, Mbps' }),
      tx_retries: z.number().meta({ description: 'amount of tx retries' }),
      type: z
        .string()
        .meta({
          description:
            'client’s type, regular / vip / resource / blocked (if client object is created)',
        })
        .exactOptional(),
      uptime: z
        .number()
        .meta({ description: 'how long, in seconds, has the client been connected' }),
      username: z
        .string()
        .meta({
          description:
            'username that we learned from 802.1X exchange or Per-user PSK or User Portal',
        }),
      vbeacons: z
        .array(z.object({ id: z.uuid().exactOptional(), since: z.int().exactOptional() }))
        .meta({
          description: 'list of beacon_id’s where the client is in and since when (if known)',
        })
        .exactOptional(),
      vlan_id: z
        .int()
        .meta({ description: 'vlan id, could be empty (from older AP)' })
        .exactOptional(),
      wlan_id: z.uuid().meta({ description: 'WLAN ID the client is connected to' }),
      wxrule_id: z
        .uuid()
        .meta({
          description:
            'current WxlanRule using for a Client or an authorized Guest (portal user). null if default rule is matched.',
        })
        .exactOptional(),
      wxrule_usage: z
        .array(z.object({ tag_id: z.uuid().exactOptional(), usage: z.int().exactOptional() }))
        .meta({ description: 'current WxlanRule usage per tag_id' })
        .exactOptional(),
      x: z.number().meta({ description: 'estimated clinet location in pixels' }).exactOptional(),
      x_m: z.number().meta({ description: 'estimated client location in meter' }).exactOptional(),
      y: z.number().meta({ description: 'estimated clinet location in pixels' }).exactOptional(),
      y_m: z.number().meta({ description: 'estimated client location in meter' }).exactOptional(),
      zones: z
        .array(z.object({ id: z.uuid().exactOptional(), since: z.int().exactOptional() }))
        .meta({ description: 'list of zone_id’s where client is in and since when (if known)' })
        .exactOptional(),
    }),
  )
  .min(1)
  .refine((val) => new Set(val).size === val.length)
  .meta({ description: 'Client statistics' })

export type StatsClientDetailSchema = z.infer<typeof StatsClientDetailSchema>

export const StatsClientWiredSchema = z
  .object({
    _id: z.string().min(1).exactOptional(),
    _ttl: z.number().meta({ description: 'TTL of the validity of the stat' }).exactOptional(),
    auth_state: z
      .string()
      .min(1)
      .meta({ description: 'client authorization status' })
      .exactOptional(),
    device_id: z
      .string()
      .min(1)
      .meta({ description: 'Device ID the client is connected to' })
      .exactOptional(),
    eth_port: z
      .string()
      .min(1)
      .meta({ description: 'port on AP where the wired client is connected' })
      .exactOptional(),
    last_seen: z.number().meta({ description: 'time when last Tx/Rx observed' }).exactOptional(),
    mac: z.string().min(1).meta({ description: 'client mac' }),
    rx_bytes: z
      .number()
      .meta({ description: 'amount of traffic sent to client since client connects' })
      .exactOptional(),
    rx_pkts: z
      .number()
      .meta({ description: 'amount of traffic sent to client since client connects' })
      .exactOptional(),
    site_id: z.string().min(1).exactOptional(),
    tx_bytes: z
      .number()
      .meta({ description: '\tamount of traffic received from client since client connects' })
      .exactOptional(),
    tx_pkts: z
      .number()
      .meta({ description: 'amount of traffic received from client since client connects' })
      .exactOptional(),
    uptime: z
      .number()
      .meta({ description: 'how long, in seconds, has the client been connected' })
      .exactOptional(),
    vlan_id: z.number().meta({ description: 'vlan id, could be empty' }).exactOptional(),
  })
  .meta({ description: '' })

export type StatsClientWiredSchema = z.infer<typeof StatsClientWiredSchema>

export const StatsDeviceApSchema = z
  .object({
    ble_config: z
      .object({
        beacon_rate: z.int().exactOptional(),
        beacon_rate_model: z.string().exactOptional(),
        beam_disabled: z.array(z.int()).exactOptional(),
        power: z.int().exactOptional(),
        power_mode: z.string().exactOptional(),
      })
      .exactOptional(),
    ble_stat: z
      .object({
        beacon_rate: z.int().exactOptional(),
        eddystone_uid_enabled: z.boolean().exactOptional(),
        eddystone_uid_freq_msec: z.int().exactOptional(),
        eddystone_uid_instance: z.string().exactOptional(),
        eddystone_uid_namespace: z.string().exactOptional(),
        eddystone_url_enabled: z.boolean().exactOptional(),
        eddystone_url_freq_msec: z
          .int()
          .meta({ description: 'Frequency (msec) of data emmit by Eddystone-UID beacon' })
          .exactOptional(),
        eddystone_url_url: z.string().exactOptional(),
        ibeacon_enabled: z.boolean().exactOptional(),
        ibeacon_major: z.int().exactOptional(),
        ibeacon_minor: z.int().exactOptional(),
        ibeacon_uuid: z.uuid().exactOptional(),
        major: z.int().exactOptional(),
        minors: z.array(z.int()).exactOptional(),
        power: z.int().exactOptional(),
        rx_bytes: z.int().exactOptional(),
        rx_pkts: z.int().exactOptional(),
        tx_bytes: z.int().exactOptional(),
        tx_pkts: z.int().exactOptional(),
        tx_resets: z.int().meta({ description: 'resets due to tx hung' }).exactOptional(),
        uuid: z.uuid().exactOptional(),
      })
      .exactOptional(),
    cert_expiry: z.number().exactOptional(),
    env_stat: z
      .object({
        accel_x: z.number().exactOptional(),
        accel_y: z.number().exactOptional(),
        accel_z: z.number().exactOptional(),
        ambient_temp: z.int().exactOptional(),
        attitude: z.int().exactOptional(),
        cpu_temp: z.int().exactOptional(),
        humidity: z.int().exactOptional(),
        magne_x: z.number().exactOptional(),
        magne_y: z.number().exactOptional(),
        magne_z: z.number().exactOptional(),
        pressure: z.int().exactOptional(),
        vcore_voltage: z.number().exactOptional(),
      })
      .meta({
        description:
          'device environment, including CPU temperature, Ambient temperature, Humidity, Attitude, Pressure, Accelerometers, Magnetometers and vCore Voltage',
      })
      .exactOptional(),
    ext_ip: z.string().exactOptional(),
    fwupdate: z
      .object({
        progress: z.int().exactOptional(),
        status: z.string().exactOptional(),
        status_id: z.int().exactOptional(),
        timestamp: z.int().exactOptional(),
      })
      .exactOptional(),
    iot_stat: z
      .object({ DI2: z.object({ value: z.int().exactOptional() }).exactOptional() })
      .exactOptional(),
    ip: z.string().exactOptional(),
    ip_config: z
      .object({
        dns: z.array(z.string()).exactOptional(),
        dns_suffix: z.array(z.string()).exactOptional(),
        gateway: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        netmask: z.string().exactOptional(),
        type: z.string().exactOptional(),
      })
      .exactOptional(),
    ip_stat: z
      .object({
        dns: z.array(z.string()).exactOptional(),
        dns_suffix: z.array(z.string()).exactOptional(),
        gateway: z.string().exactOptional(),
        gateway6: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        ip6: z.string().exactOptional(),
        ips: z
          .record(z.string(), z.string().meta({ description: 'the property key is the VLAN name' }))
          .exactOptional(),
        netmask: z.string().exactOptional(),
        netmask6: z.string().exactOptional(),
      })
      .exactOptional(),
    l2tp_stat: z
      .record(
        z.string(),
        z
          .object({
            sessions: z
              .array(
                z.object({
                  local_sid: z
                    .int()
                    .meta({
                      description:
                        'remote sessions id (dynamically unless Tunnel is said to be static)',
                    })
                    .exactOptional(),
                  remote_id: z
                    .string()
                    .meta({ description: 'WxlanTunnel Remote ID (user-configured)' })
                    .exactOptional(),
                  remote_sid: z
                    .int()
                    .meta({
                      description:
                        'remote sessions id (dynamically unless Tunnel is said to be static)',
                    })
                    .exactOptional(),
                  state: z.string().exactOptional(),
                }),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length)
              .meta({ description: 'list of sessions' })
              .exactOptional(),
            state: z
              .string()
              .meta({
                description:
                  'idle / wait-ctrl-reply / wait-ctrl-conn / established / established_with_sessions',
              })
              .exactOptional(),
            uptime: z.int().meta({ description: 'uptime' }).exactOptional(),
            wxtunnel_id: z.uuid().meta({ description: 'WxlanTunnel ID' }).exactOptional(),
          })
          .meta({ description: 'the property key is the L2TP tunnel id' }),
      )
      .meta({ description: 'l2tp tunnel status (key is the wxtunnel_id)' })
      .exactOptional(),
    last_seen: z.number().meta({ description: 'last seen timestamp' }).exactOptional(),
    last_trouble: z.object({ code: z.string(), timestamp: z.int() }).exactOptional(),
    led: z
      .object({ brightness: z.int().exactOptional(), enabled: z.boolean().exactOptional() })
      .exactOptional(),
    lldp_stat: z
      .object({
        chassis_id: z.string().exactOptional(),
        lldp_med_supported: z
          .boolean()
          .meta({ description: 'whether it support LLDP-MED' })
          .exactOptional(),
        mgmt_addr: z
          .string()
          .meta({
            description: 'switch’s management address (if advertised), can be IPv4, IPv6, or MAC',
          })
          .exactOptional(),
        port_desc: z
          .string()
          .meta({ description: 'port description, e.g. “2/20”, “Port 2 on Switch0”' })
          .exactOptional(),
        power_allocated: z
          .number()
          .meta({ description: 'in mW, provided/allocated by PSE' })
          .exactOptional(),
        power_draw: z
          .number()
          .meta({ description: 'in mW, total power needed by PD' })
          .exactOptional(),
        power_request_count: z
          .int()
          .meta({
            description:
              'number of negotiations, if it keeps increasing, we don’t have a stable power',
          })
          .exactOptional(),
        power_requested: z
          .number()
          .meta({ description: 'in mW, the current power requested by PD' })
          .exactOptional(),
        system_desc: z
          .string()
          .meta({
            description: 'description provided by switch, e.g. “HP J9729A 2920-48G-POE+ Switch”',
          })
          .exactOptional(),
        system_name: z
          .string()
          .meta({ description: 'name of the switch, e.g. “TC2-OWL-Stack-01”' })
          .exactOptional(),
      })
      .meta({ description: 'LLDP Stat (neighbor information, power negotiations)' })
      .exactOptional(),
    locating: z.boolean().exactOptional(),
    locked: z
      .boolean()
      .meta({
        description:
          'whether this AP is considered locked (placement / orientation has been vetted)',
      })
      .exactOptional(),
    mac: z.string().meta({ description: 'device mac' }),
    map_id: z.uuid().exactOptional(),
    mesh_downlinks: z
      .record(
        z.string(),
        z
          .object({
            band: z.string().exactOptional(),
            channel: z.int().exactOptional(),
            idle_time: z.int().exactOptional(),
            last_seen: z.int().exactOptional(),
            proto: z.string().exactOptional(),
            rssi: z.int().exactOptional(),
            rx_bps: z.int().exactOptional(),
            rx_bytes: z.int().exactOptional(),
            rx_packets: z.int().exactOptional(),
            rx_rate: z.int().exactOptional(),
            rx_retries: z.int().exactOptional(),
            site_id: z.uuid().exactOptional(),
            snr: z.int().exactOptional(),
            tx_bps: z.int().exactOptional(),
            tx_bytes: z.int().exactOptional(),
            tx_packets: z.int().exactOptional(),
            tx_rate: z.int().exactOptional(),
            tx_retries: z.int().exactOptional(),
          })
          .meta({ description: 'the property key is the mesh downlink id' }),
      )
      .exactOptional(),
    mesh_uplink: z
      .object({
        band: z.string().exactOptional(),
        channel: z.int().exactOptional(),
        idle_time: z.int().exactOptional(),
        last_seen: z.int().exactOptional(),
        proto: z.string().exactOptional(),
        rssi: z.int().exactOptional(),
        rx_bps: z.int().exactOptional(),
        rx_bytes: z.int().exactOptional(),
        rx_packets: z.int().exactOptional(),
        rx_rate: z.int().exactOptional(),
        rx_retries: z.int().exactOptional(),
        snr: z.int().exactOptional(),
        tx_bps: z.int().exactOptional(),
        tx_bytes: z.int().exactOptional(),
        tx_packets: z.int().exactOptional(),
        tx_rate: z.int().exactOptional(),
        tx_retries: z.int().exactOptional(),
        uplink_ap_id: z.uuid().exactOptional(),
        uplink_site_id: z.uuid().exactOptional(),
      })
      .exactOptional(),
    model: z.string().meta({ description: 'device model' }),
    mount: z
      .string()
      .meta({ examples: ['faceup'] })
      .exactOptional(),
    name: z.string().exactOptional(),
    num_clients: z
      .int()
      .meta({ description: 'how many wireless clients are currently connected' })
      .exactOptional(),
    port_stat: z
      .record(
        z.string(),
        z.object({
          full_duplex: z.boolean().exactOptional(),
          rx_bytes: z.number().exactOptional(),
          rx_errors: z.number().exactOptional(),
          rx_pkts: z.number().exactOptional(),
          speed: z.int().exactOptional(),
          tx_bytes: z.number().exactOptional(),
          tx_pkts: z.number().exactOptional(),
          up: z.boolean().exactOptional(),
        }),
      )
      .exactOptional(),
    power_budget: z
      .number()
      .meta({ description: 'in mW, surplus if positie or deficit if negative' })
      .exactOptional(),
    power_src: z
      .string()
      .meta({ description: 'DC Input / PoE 802.3at / PoE 802.3af / LLDP / ? (unknown)' })
      .exactOptional(),
    radio_config: z
      .object({
        band_24: z
          .object({
            bandwidth: z.number().exactOptional(),
            channel: z.int().exactOptional(),
            dynamic_chaining_enabled: z.boolean().exactOptional(),
            power: z.number().exactOptional(),
            rx_chain: z.int().exactOptional(),
            tx_chain: z.int().exactOptional(),
          })
          .exactOptional(),
        band_5: z
          .object({
            bandwidth: z.number().exactOptional(),
            channel: z.int().exactOptional(),
            dynamic_chaining_enabled: z.boolean().exactOptional(),
            power: z.number().exactOptional(),
            rx_chain: z.int().exactOptional(),
            tx_chain: z.int().exactOptional(),
          })
          .exactOptional(),
        band_6: z
          .object({
            bandwidth: z.number().exactOptional(),
            channel: z.int().exactOptional(),
            dynamic_chaining_enabled: z.boolean().exactOptional(),
            power: z.number().exactOptional(),
            rx_chain: z.int().exactOptional(),
            tx_chain: z.int().exactOptional(),
          })
          .exactOptional(),
        scanning_enabled: z.boolean().exactOptional(),
      })
      .exactOptional(),
    radio_stat: z
      .object({
        band_24: z
          .object({
            bandwidth: z
              .union([z.literal(20), z.literal(40)])
              .meta({ description: 'current channel bandwidth' })
              .exactOptional(),
            channel: z
              .int()
              .meta({ description: 'current channel the radio is running on' })
              .exactOptional(),
            dynamic_chaining_enalbed: z
              .boolean()
              .meta({ description: 'Use dynamic chaining for downlink' })
              .exactOptional(),
            mac: z
              .string()
              .meta({
                description:
                  'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
              })
              .exactOptional(),
            num_clients: z.int().meta({ description: 'number of clients' }).exactOptional(),
            power: z.int().meta({ description: 'transmit power (in dBm)' }).exactOptional(),
            rx_bytes: z.number().exactOptional(),
            rx_pkts: z.number().exactOptional(),
            tx_bytes: z.number().exactOptional(),
            tx_pkts: z.number().exactOptional(),
            util_all: z
              .int()
              .meta({ description: 'all utilization in percentage' })
              .exactOptional(),
            util_non_wifi: z
              .int()
              .meta({
                description:
                  'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
              })
              .exactOptional(),
            util_rx_in_bss: z
              .int()
              .meta({
                description:
                  'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
              })
              .exactOptional(),
            util_rx_other_bss: z
              .int()
              .meta({
                description:
                  'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
              })
              .exactOptional(),
            util_tx: z
              .int()
              .meta({ description: 'transmission utilization in percentage' })
              .exactOptional(),
            util_unknown_wifi: z
              .int()
              .meta({
                description:
                  'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
              })
              .exactOptional(),
          })
          .meta({ description: 'radio stat of 2.4G radio' })
          .exactOptional(),
        band_5: z
          .object({
            bandwidth: z
              .union([z.literal(20), z.literal(40), z.literal(80)])
              .meta({ description: 'current channel bandwidth' })
              .exactOptional(),
            channel: z
              .int()
              .meta({ description: 'current channel the radio is running on' })
              .exactOptional(),
            dynamic_chaining_enalbed: z
              .boolean()
              .meta({ description: 'Use dynamic chaining for downlink' })
              .exactOptional(),
            mac: z
              .string()
              .meta({
                description:
                  'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
              })
              .exactOptional(),
            num_clients: z.number().exactOptional(),
            power: z.int().meta({ description: 'transmit power (in dBm)' }).exactOptional(),
            rx_bytes: z.number().exactOptional(),
            rx_pkts: z.number().exactOptional(),
            tx_bytes: z.number().exactOptional(),
            tx_pkts: z.number().exactOptional(),
            util_all: z
              .int()
              .meta({ description: 'all utilization in percentage' })
              .exactOptional(),
            util_non_wifi: z
              .int()
              .meta({
                description:
                  'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
              })
              .exactOptional(),
            util_rx_in_bss: z
              .int()
              .meta({
                description:
                  'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
              })
              .exactOptional(),
            util_rx_other_bss: z
              .int()
              .meta({
                description:
                  'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
              })
              .exactOptional(),
            util_tx: z
              .int()
              .meta({ description: 'transmission utilization in percentage' })
              .exactOptional(),
            util_unknown_wifi: z
              .int()
              .meta({
                description:
                  'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
              })
              .exactOptional(),
          })
          .meta({ description: 'radio stat of 5G radio' })
          .exactOptional(),
        band_6: z
          .object({
            bandwidth: z
              .union([z.literal(20), z.literal(40), z.literal(80), z.literal(160)])
              .meta({ description: 'current channel bandwidth' })
              .exactOptional(),
            channel: z
              .int()
              .meta({ description: 'current channel the radio is running on' })
              .exactOptional(),
            dynamic_chaining_enalbed: z
              .boolean()
              .meta({ description: 'Use dynamic chaining for downlink' })
              .exactOptional(),
            mac: z
              .string()
              .meta({
                description:
                  'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
              })
              .exactOptional(),
            num_clients: z.number().exactOptional(),
            power: z.int().meta({ description: 'transmit power (in dBm)' }).exactOptional(),
            rx_bytes: z.number().exactOptional(),
            rx_pkts: z.number().exactOptional(),
            tx_bytes: z.number().exactOptional(),
            tx_pkts: z.number().exactOptional(),
            util_all: z
              .int()
              .meta({ description: 'all utilization in percentage' })
              .exactOptional(),
            util_non_wifi: z
              .int()
              .meta({
                description:
                  'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
              })
              .exactOptional(),
            util_rx_in_bss: z
              .int()
              .meta({
                description:
                  'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
              })
              .exactOptional(),
            util_rx_other_bss: z
              .int()
              .meta({
                description:
                  'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
              })
              .exactOptional(),
            util_tx: z
              .int()
              .meta({ description: 'transmission utilization in percentage' })
              .exactOptional(),
            util_unknown_wifi: z
              .int()
              .meta({
                description:
                  'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
              })
              .exactOptional(),
          })
          .meta({ description: 'radio stat of 6G radio' })
          .exactOptional(),
      })
      .meta({ description: 'a map of radio stats, key can be band_24 / band_5' })
      .exactOptional(),
    rx_bps: z.number().exactOptional(),
    rx_bytes: z.int().exactOptional(),
    rx_pkts: z.int().exactOptional(),
    serial: z.string().meta({ description: 'serial' }).exactOptional(),
    status: z.enum(['connected', 'disconnected', 'restarting', 'upgrading']).exactOptional(),
    tx_bps: z.number().exactOptional(),
    tx_bytes: z.number().exactOptional(),
    tx_pkts: z.number().exactOptional(),
    type: z.string().meta({ description: 'device type, ap / ble' }).exactOptional(),
    uptime: z
      .number()
      .meta({ description: 'how long, in seconds, has the device been up (or rebooted)' })
      .exactOptional(),
    usb_stat: z
      .object({
        channel: z.int().exactOptional(),
        connected: z.boolean().exactOptional(),
        last_activity: z.int().exactOptional(),
        type: z.string().exactOptional(),
        up: z.boolean().exactOptional(),
      })
      .exactOptional(),
    version: z.string().exactOptional(),
    x: z.number().exactOptional(),
    y: z.number().exactOptional(),
  })
  .meta({ description: 'AP statistics' })

export type StatsDeviceApSchema = z.infer<typeof StatsDeviceApSchema>

export const StatsDeviceGatewaySchema = z
  .object({
    cluster_stat: z
      .record(z.string(), z.object({ status: z.string().exactOptional() }))
      .exactOptional(),
    cpu2_stat: z.string().exactOptional(),
    cpu_stat: z
      .object({
        idle: z.number().exactOptional(),
        interrupt: z.number().exactOptional(),
        load_avg: z.array(z.object({})).exactOptional(),
        system: z.number().exactOptional(),
        user: z.number().exactOptional(),
      })
      .exactOptional(),
    hostname: z.string().exactOptional(),
    ip: z.string().meta({ description: 'IP address' }).exactOptional(),
    ip_stat: z
      .object({
        dns: z.array(z.object({})).exactOptional(),
        dns_suffix: z.array(z.object({})).exactOptional(),
        gateway: z.string().exactOptional(),
        gateway6: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        ip6: z.string().exactOptional(),
        ips: z.object({ '{vlan}': z.string().exactOptional() }).exactOptional(),
        netmask: z.string().exactOptional(),
        netmask6: z.string().exactOptional(),
      })
      .exactOptional(),
    last_seen: z.number().meta({ description: 'last seen timestamp' }).exactOptional(),
    mac: z.string().meta({ description: 'device mac' }),
    memory_stat: z.object({ usage: z.number() }).exactOptional(),
    model: z.string().meta({ description: 'device model' }).exactOptional(),
    module2_stat: z.string().exactOptional(),
    module_stat: z
      .array(
        z.object({
          fans: z
            .array(
              z.object({
                airflow: z.string().exactOptional(),
                name: z.string().exactOptional(),
                status: z.string().exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          model: z.string().exactOptional(),
          poe: z
            .object({
              max_power: z.number().exactOptional(),
              power_draw: z.number().exactOptional(),
            })
            .exactOptional(),
          psus: z
            .array(
              z.object({ name: z.string().exactOptional(), status: z.string().exactOptional() }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          serial: z.string().exactOptional(),
          temperatures: z
            .array(
              z.object({
                celsius: z.number().exactOptional(),
                name: z.string().exactOptional(),
                status: z.string().exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          vc_links: z
            .array(
              z.object({
                neighbor_module_idx: z.int().exactOptional(),
                neighbor_port_id: z.string().exactOptional(),
                port_id: z.string().exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          vc_role: z.string().exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    name: z.string().exactOptional(),
    serial: z.string().meta({ description: 'serial' }).exactOptional(),
    spu2_stat: z.string().exactOptional(),
    spu_stat: z
      .object({
        cpu: z.number().exactOptional(),
        memory: z.number().exactOptional(),
        sessions: z
          .object({
            current: z.number().exactOptional(),
            max: z.number().exactOptional(),
            pending: z.number().exactOptional(),
            valid: z.number().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    status: z.string().exactOptional(),
    type: z.string().exactOptional(),
    uptime: z.number().exactOptional(),
    version: z.string().exactOptional(),
  })
  .meta({ description: 'Gateway statistics' })

export type StatsDeviceGatewaySchema = z.infer<typeof StatsDeviceGatewaySchema>

export const StatsDeviceOtherSchema = z.object({
  last_config: z.int().exactOptional(),
  last_seen: z.int().exactOptional(),
  mac: z.string().exactOptional(),
  uptime: z.int().exactOptional(),
  vendor: z.string().exactOptional(),
  vendor_specific: z.object({}).exactOptional(),
  version: z.string().exactOptional(),
})

export type StatsDeviceOtherSchema = z.infer<typeof StatsDeviceOtherSchema>

export const StatsDeviceSwitchSchema = z
  .object({
    cpu_stat: z
      .object({
        idle: z.int().meta({ description: 'Percentage of CPU time that is idle' }).exactOptional(),
        interrupt: z
          .int()
          .meta({ description: 'Percentage of CPU time being used by interrupts' })
          .exactOptional(),
        load_avg: z
          .array(z.object({}))
          .meta({ description: 'Load averages for the last 1, 5, and 15 minutes' })
          .exactOptional(),
        system: z
          .int()
          .meta({ description: 'Percentage of CPU time being used by system processes' })
          .exactOptional(),
        user: z
          .int()
          .meta({ description: 'Percentage of CPU time being used by user processe' })
          .exactOptional(),
      })
      .exactOptional(),
    hostname: z.string().exactOptional(),
    if_stat: z
      .record(
        z.string(),
        z.object({
          ips: z.array(z.string()).exactOptional(),
          port_id: z.string().exactOptional(),
          rx_bytes: z.int().exactOptional(),
          rx_pkts: z.int().exactOptional(),
          tx_bytes: z.int().exactOptional(),
          tx_pkts: z.int().exactOptional(),
          up: z.boolean().exactOptional(),
        }),
      )
      .meta({ description: 'Property key is the interface name' })
      .exactOptional(),
    ip: z.string().exactOptional(),
    ip_stat: z
      .object({
        dns: z.array(z.object({})).exactOptional(),
        dns_suffix: z.array(z.object({})).exactOptional(),
        gateway: z.string().exactOptional(),
        gateway6: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        ip6: z.string().exactOptional(),
        ips: z
          .object({
            vlan1: z.string().exactOptional(),
            vlan193: z.string().exactOptional(),
            vlan3157: z.string().exactOptional(),
          })
          .exactOptional(),
        netmask: z.string().exactOptional(),
        netmask6: z.string().exactOptional(),
      })
      .exactOptional(),
    last_seen: z.number().exactOptional(),
    last_trouble: z
      .object({
        code: z
          .string()
          .meta({
            description:
              'Codes:\n- 102   No DHCP lease received on any interface\n- 103   No default gateway\n- 104   Gateway unreachable\n- 105   No DNS server\n- 106   DNS lookup failed\n- 108   Agent cannot connect to controller\n- 109   Authentication failed\n- 110   Underlying service (i.e. Netconf/SSH/HTTPS) is down\n- 113   DNS failure with Mist cloud\n- 114   Empty DNS response with Mist cloud',
          })
          .exactOptional(),
        timestamp: z.int().exactOptional(),
      })
      .meta({ description: 'last trouble code of switch' })
      .exactOptional(),
    mac: z.string().exactOptional(),
    memory_stat: z
      .object({ usage: z.number().exactOptional() })
      .meta({ description: 'memory usage stat (for virtual chassis, memory usage of master RE)' })
      .exactOptional(),
    model: z.string().exactOptional(),
    module_stat: z
      .array(
        z.object({
          fans: z
            .array(
              z.object({
                airflow: z.string().exactOptional(),
                name: z.string().exactOptional(),
                status: z.string().exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          model: z.string().exactOptional(),
          pics: z
            .object({
              idx: z.int().exactOptional(),
              port_groups: z
                .array(
                  z.object({ count: z.int().exactOptional(), type: z.string().exactOptional() }),
                )
                .exactOptional(),
            })
            .exactOptional(),
          poe: z
            .object({
              max_power: z.number().exactOptional(),
              power_draw: z.number().exactOptional(),
            })
            .exactOptional(),
          psus: z
            .array(
              z.object({ name: z.string().exactOptional(), status: z.string().exactOptional() }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          serial: z.string().exactOptional(),
          temperatures: z
            .array(
              z.object({
                celsius: z.number().exactOptional(),
                name: z.string().exactOptional(),
                status: z.string().exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          vc_links: z
            .array(
              z.object({
                neighbor_module_idx: z.int().exactOptional(),
                neighbor_port_id: z.string().exactOptional(),
                port_id: z.string().exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          vc_role: z.string().exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    name: z.string().exactOptional(),
    serial: z.string().exactOptional(),
    status: z.string().exactOptional(),
    type: z.string().exactOptional(),
    uptime: z.number().exactOptional(),
    version: z.string().exactOptional(),
  })
  .meta({ description: 'Switch statistics' })

export type StatsDeviceSwitchSchema = z.infer<typeof StatsDeviceSwitchSchema>

export const StatsMxedgeSchema = z
  .object({
    cpu_stat: z
      .object({
        cpus: z
          .record(
            z.string(),
            z.object({
              idle: z.int().exactOptional(),
              interrupt: z.int().exactOptional(),
              system: z.int().exactOptional(),
              usage: z.int().exactOptional(),
              user: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        idle: z
          .int()
          .meta({ description: 'percentage of Idle, Idle/(Idle + Busy) since last sampling' })
          .exactOptional(),
        interrupt: z
          .int()
          .meta({
            description:
              'percentage of Interrupt, (Irq + SoftIrq)/(Idle + Busy) since last sampling',
          })
          .exactOptional(),
        system: z
          .int()
          .meta({ description: 'percentage of System, System/(Idle + Busy) since last sampling' })
          .exactOptional(),
        usage: z
          .int()
          .meta({ description: 'percentage of load, Busy/(Idle + Busy) since last sampling' })
          .exactOptional(),
        user: z
          .int()
          .meta({ description: 'percentage of User, User/(Idle + Busy) since last sampling' })
          .exactOptional(),
      })
      .meta({ description: 'CPU/core stats list' })
      .exactOptional(),
    created_time: z.int().exactOptional(),
    for_site: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    ip_stat: z
      .object({
        ip: z.string().exactOptional(),
        ips: z
          .record(z.string(), z.string())
          .meta({ description: 'Property key is the interface name. IPs for each net interface' })
          .exactOptional(),
        macs: z
          .record(
            z.string(),
            z.string().meta({ description: 'MAC addresses for each net interface' }),
          )
          .meta({ description: 'Property key is the interface name. MAC for each net interface' })
          .exactOptional(),
      })
      .meta({ description: 'OOBM IP stats' })
      .exactOptional(),
    lag_stat: z
      .record(
        z.string(),
        z.object({
          active_ports: z
            .array(z.string())
            .meta({ description: 'list of ports active on the LAG defined by the LACP' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Stat for LAG (Link Aggregation Group). Property key is the LAG name' })
      .exactOptional(),
    last_seen: z.int().exactOptional(),
    mac: z.string().exactOptional(),
    memory_stat: z
      .object({
        active: z
          .int()
          .meta({
            description:
              'The amount of memory, in kibibytes, that has been used more recently and is usually not reclaimed unless absolutely necessary.',
          })
          .exactOptional(),
        available: z
          .int()
          .meta({
            description:
              'An estimate of how much memory is available for starting new applications, without swapping.',
          })
          .exactOptional(),
        buffers: z
          .int()
          .meta({
            description: 'The amount, in kibibytes, of temporary storage for raw disk blocks.',
          })
          .exactOptional(),
        cached: z
          .int()
          .meta({ description: 'The amount of physical RAM, in kibibytes, used as cache memory.' })
          .exactOptional(),
        free: z
          .int()
          .meta({
            description: 'The amount of physical RAM, in kibibytes, left unused by the system',
          })
          .exactOptional(),
        inactive: z
          .int()
          .meta({
            description:
              'The amount of memory, in kibibytes, that has been used less recently and is more eligible to be reclaimed for other purposes.',
          })
          .exactOptional(),
        swap_cached: z
          .int()
          .meta({
            description:
              'The amount of memory, in kibibytes, that has once been moved into swap, then back into the main memory, but still also remains in the swapfile.',
          })
          .exactOptional(),
        swap_free: z
          .int()
          .meta({ description: 'The total amount of swap free, in kibibytes.' })
          .exactOptional(),
        swap_total: z
          .int()
          .meta({ description: 'The total amount of swap available, in kibibytes.' })
          .exactOptional(),
        total: z
          .int()
          .meta({
            description:
              'Total amount of usable RAM, in kibibytes, which is physical RAM minus a number of reserved bits and the kernel binary code',
          })
          .exactOptional(),
        usage: z.int().exactOptional(),
      })
      .meta({ description: 'Memory usage' })
      .exactOptional(),
    model: z.string().exactOptional(),
    modified_time: z.int().exactOptional(),
    mxagent_registered: z.boolean().exactOptional(),
    mxcluster_id: z.uuid().exactOptional(),
    name: z.string().meta({ description: 'The name of the tunnel' }).exactOptional(),
    num_tunnels: z.int().exactOptional(),
    org_id: z.uuid().exactOptional(),
    port_stat: z
      .record(
        z.string(),
        z.object({
          full_duplex: z.boolean().exactOptional(),
          mac: z.string().exactOptional(),
          rx_bytes: z.number().exactOptional(),
          rx_errors: z.int().exactOptional(),
          rx_pkts: z.int().exactOptional(),
          speed: z.int().exactOptional(),
          state: z.string().exactOptional(),
          tx_bytes: z.int().exactOptional(),
          tx_errors: z.int().exactOptional(),
          tx_pkts: z.int().exactOptional(),
          up: z.boolean().exactOptional(),
        }),
      )
      .exactOptional(),
    sensor_stat: z.object({}).exactOptional(),
    service_stat: z
      .object({
        mxagent: z
          .object({
            ext_ip: z
              .string()
              .meta({
                description:
                  'external IP from ep-terminator’s point of view. valid only for service having its own cloud connection',
              })
              .exactOptional(),
            last_seen: z
              .int()
              .meta({
                description:
                  'timestamp when the last stats is seen (cloud unix time, in second). valid only for service having its own stats or whole system (last among last_seen of all services)',
              })
              .exactOptional(),
            package_state: z
              .string()
              .meta({ description: 'package/service installation state.' })
              .exactOptional(),
            package_version: z
              .string()
              .meta({ description: 'package/service installation state.' })
              .exactOptional(),
            running_state: z
              .string()
              .meta({ description: 'service running state.' })
              .exactOptional(),
            uptime: z.int().meta({ description: 'service uptime.' }).exactOptional(),
          })
          .exactOptional(),
        tunterm: z
          .object({
            ext_ip: z
              .string()
              .meta({
                description:
                  'external IP from ep-terminator’s point of view. valid only for service having its own cloud connection',
              })
              .exactOptional(),
            last_seen: z
              .int()
              .meta({
                description:
                  'timestamp when the last stats is seen (cloud unix time, in second). valid only for service having its own stats or whole system (last among last_seen of all services)',
              })
              .exactOptional(),
            package_state: z
              .string()
              .meta({ description: 'package/service installation state.' })
              .exactOptional(),
            package_version: z
              .string()
              .meta({ description: 'package/service installation state.' })
              .exactOptional(),
            running_state: z
              .string()
              .meta({ description: 'service running state.' })
              .exactOptional(),
            uptime: z.int().meta({ description: 'service uptime.' }).exactOptional(),
          })
          .exactOptional(),
      })
      .meta({ description: 'stat for each services' })
      .exactOptional(),
    services: z.array(z.object({})).exactOptional(),
    site_id: z.uuid().exactOptional(),
    status: z.string().exactOptional(),
    tunterm_id: z.uuid().exactOptional(),
    tunterm_ip_config: z
      .object({
        gateway: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        netmask: z.string().exactOptional(),
      })
      .exactOptional(),
    tunterm_port_config: z
      .object({
        downstream_ports: z.array(z.object({})).exactOptional(),
        separate_upstream_downstream: z.boolean().exactOptional(),
        upstream_ports: z.array(z.object({})).exactOptional(),
      })
      .exactOptional(),
    tunterm_registered: z.boolean().exactOptional(),
    tunterm_stat: z.object({ monitoring_failed: z.boolean().exactOptional() }).exactOptional(),
    uptime: z.int().exactOptional(),
    virtualization_type: z
      .string()
      .meta({ description: 'Virtualization environment' })
      .exactOptional(),
  })
  .meta({ description: '' })

export type StatsMxedgeSchema = z.infer<typeof StatsMxedgeSchema>

export const StatsMxtunnelSchema = z
  .object({
    ap: z.string().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    last_seen: z.int().meta({ readOnly: true }).exactOptional(),
    mxcluster_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    mxedge_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    mxtunnel_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    peer_mxedge_id: z
      .uuid()
      .meta({ description: 'MxEdge ID of the peer(mist edge to mist edge tunnel)', readOnly: true })
      .exactOptional(),
    remote_ip: z.string().meta({ readOnly: true }).exactOptional(),
    remote_port: z.int().meta({ readOnly: true }).exactOptional(),
    rx_control_pkts: z.int().meta({ readOnly: true }).exactOptional(),
    sessions: z
      .array(
        z.object({
          local_sid: z
            .int()
            .meta({
              description: 'remote sessions id (dynamically unless Tunnel is said to be static)',
            }),
          remote_id: z.string().meta({ description: 'WxlanTunnel Remote ID' }),
          remote_sid: z
            .int()
            .meta({
              description: 'remote sessions id (dynamically unless Tunnel is said to be static)',
            }),
          state: z.string(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'list of sessions\n', readOnly: true })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    state: z
      .enum([
        'idle',
        'wait-ctrl-reply',
        'wait-ctrl-conn',
        'established',
        'established_with_session',
      ])
      .meta({
        description:
          'idle / wait-ctrl-reply / wait-ctrl-conn / established / established_with_sessions',
        readOnly: true,
      })
      .exactOptional(),
    tx_control_pkts: z.int().meta({ readOnly: true }).exactOptional(),
    uptime: z.int().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'MxTunnels statistics ' })

export type StatsMxtunnelSchema = z.infer<typeof StatsMxtunnelSchema>

export const StatsOrgSchema = z
  .object({
    alarmtemplate_id: z.uuid(),
    allow_mist: z.boolean(),
    created_time: z.number(),
    id: z.uuid(),
    modified_time: z.number(),
    msp_id: z.uuid(),
    name: z.string(),
    num_devices: z.int(),
    num_devices_connected: z.int(),
    num_devices_disconnected: z.int(),
    num_inventory: z.int(),
    num_sites: z.int(),
    orggroup_ids: z.array(z.uuid()),
    session_expiry: z.int(),
    sle: z
      .array(
        z.object({
          path: z.string(),
          user_minutes: z.object({ ok: z.number(), total: z.number() }).exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({ description: 'Org statistics' })

export type StatsOrgSchema = z.infer<typeof StatsOrgSchema>

export const StatsSdkclientSchema = z
  .object({
    id: z.uuid(),
    last_seen: z.number().meta({ description: 'last seen timestamp' }),
    map_id: z
      .uuid()
      .nullable()
      .meta({ description: 'map_id of the sdk client (if known), or null' })
      .exactOptional(),
    name: z.string().meta({ description: 'name of the sdk client (if provided)' }).exactOptional(),
    network_connection: z
      .object({ mac: z.string(), rssi: z.number(), signal_level: z.number(), type: z.string() })
      .meta({
        description:
          'various network connection info for the SDK client (if known, else omitted), with RSSI in dBm, and signal level as',
      }),
    uuid: z.uuid().meta({ description: 'uuid of the sdk client' }),
    x: z
      .number()
      .meta({ description: 'x (in pixels) of user location on the map (if known)' })
      .exactOptional(),
    y: z
      .number()
      .meta({ description: 'y (in pixels) of user location on the map (if known)' })
      .exactOptional(),
  })
  .meta({ description: 'SDK Client statistics' })

export type StatsSdkclientSchema = z.infer<typeof StatsSdkclientSchema>

export const StatsSdkclientDetailsSchema = z
  .object({
    id: z.uuid(),
    last_seen: z.number().meta({ description: 'last seen timestamp' }),
    map_id: z
      .uuid()
      .nullable()
      .meta({ description: 'map_id of the sdk client (if known), or null' })
      .exactOptional(),
    name: z.string().meta({ description: 'name of the sdk client (if provided)' }).exactOptional(),
    network_connection: z
      .object({ mac: z.string(), rssi: z.number(), signal_level: z.number(), type: z.string() })
      .meta({
        description:
          'various network connection info for the SDK client (if known, else omitted), with RSSI in dBm, and signal level as',
      })
      .exactOptional(),
    uuid: z.uuid().meta({ description: 'uuid of the sdk client' }),
    vbeacons: z
      .array(z.object({ id: z.uuid(), since: z.number() }))
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'list of beacon_id’s of the sdk client is in and since when (if known)',
      })
      .exactOptional(),
    x: z
      .number()
      .meta({ description: 'x (in pixels) of user location on the map (if known)' })
      .exactOptional(),
    y: z
      .number()
      .meta({ description: 'y (in pixels) of user location on the map (if known)' })
      .exactOptional(),
    zones: z
      .array(z.object({ id: z.uuid(), since: z.number() }))
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'list of zone_id’s of the sdk client is in and since when (if known)' })
      .exactOptional(),
  })
  .meta({ description: 'SDK Client Details statistics' })

export type StatsSdkclientDetailsSchema = z.infer<typeof StatsSdkclientDetailsSchema>

export const StatsSiteSchema = z
  .object({
    address: z.string(),
    alarmtemplate_id: z.uuid(),
    country_code: z.string(),
    created_time: z.number(),
    id: z.uuid(),
    lat: z.number(),
    latlng: z.object({ lat: z.number(), lng: z.number() }),
    lng: z.number(),
    modified_time: z.number(),
    msp_id: z.string(),
    name: z.string(),
    networktemplate_id: z.uuid(),
    num_ap: z.int(),
    num_ap_connected: z.int(),
    num_clients: z.int(),
    num_devices: z.int(),
    num_devices_connected: z.int(),
    num_gateway: z.int(),
    num_gateway_connected: z.int(),
    num_switch: z.int(),
    num_switch_connected: z.int(),
    org_id: z.uuid(),
    rftemplate_id: z.uuid(),
    secpolicy_id: z.any().exactOptional(),
    sitegroup_ids: z.array(z.uuid()),
    timezone: z.string(),
    tzoffset: z.int(),
  })
  .meta({ description: 'Site statistics' })

export type StatsSiteSchema = z.infer<typeof StatsSiteSchema>

export const StatsSwitchPortSchema = z
  .object({
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    mac: z.string().meta({ readOnly: true }),
    neighbor_mac: z
      .string()
      .meta({ description: 'chassis identifier of the chassis type listed', readOnly: true }),
    neighbor_port_desc: z
      .string()
      .meta({
        description:
          'description supplied by the system on the interface E.g. “GigabitEthernet2/0/39”',
        readOnly: true,
      })
      .exactOptional(),
    neighbor_system_name: z
      .string()
      .meta({
        description:
          'name supplied by the system on the interface E.g. neighbor system name E.g. “Kumar-Acc-SW.mist.local”',
        readOnly: true,
      })
      .exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }),
    poe_disabled: z
      .boolean()
      .meta({ description: 'is the POE configured not be disabled.', readOnly: true })
      .exactOptional(),
    port_id: z.string().meta({ readOnly: true }),
    port_mac: z.string().meta({ description: 'interface mac address', readOnly: true }),
    rx_bytes: z.int().meta({ description: 'rx bytes', readOnly: true }),
    rx_pkts: z.int().meta({ description: 'rx packets', readOnly: true }),
    site_id: z.uuid().meta({ readOnly: true }),
    speed: z.int().meta({ description: 'port speed', readOnly: true }).exactOptional(),
    tx_bytes: z.int().meta({ description: 'tx bytes', readOnly: true }),
    tx_pkts: z.int().meta({ description: 'tx packets', readOnly: true }),
    up: z
      .boolean()
      .meta({ description: 'indicates if interface is up', readOnly: true })
      .exactOptional(),
    xcvr_part_number: z.string().exactOptional(),
  })
  .meta({ description: 'Switch port statistics' })

export type StatsSwitchPortSchema = z.infer<typeof StatsSwitchPortSchema>

export const StatsUnconnectedClientsSchema = z
  .object({
    ap_mac: z.string().meta({ description: 'mac address of the AP that heard the client' }),
    last_seen: z.number().meta({ description: 'last seen timestamp' }),
    mac: z.string().meta({ description: 'mac address of the (unconnected) client' }),
    manufacture: z
      .string()
      .meta({ description: 'device manufacture, through fingerprinting or OUI' }),
    map_id: z
      .uuid()
      .nullable()
      .meta({ description: 'map_id of the client (if known), or null' })
      .exactOptional(),
    rssi: z
      .int()
      .meta({ description: 'client RSSI observered by the AP that heard the client (in dBm)' }),
    x: z
      .int()
      .meta({ description: 'x (in pixels) of user location on the map (if known)' })
      .exactOptional(),
    y: z.int().meta({ description: 'y (in pixels) of user location on the map (if known)' }),
  })
  .meta({ description: 'Unconnected clients statistics' })

export type StatsUnconnectedClientsSchema = z.infer<typeof StatsUnconnectedClientsSchema>

export const StatsWantunnelSchema = z.object({
  auth_algo: z.string().meta({ description: 'authentication algorithm' }).exactOptional(),
  encrypt_algo: z.string().meta({ description: 'encryption algorithm' }).exactOptional(),
  ike_version: z.string().meta({ description: 'ike version' }).exactOptional(),
  ip: z.string().meta({ description: 'ip address' }).exactOptional(),
  last_event: z.string().meta({ description: 'reason of why the tunnel is down' }).exactOptional(),
  mac: z.string().meta({ description: 'router mac address' }).exactOptional(),
  node: z.string().meta({ description: 'node0/node1' }).exactOptional(),
  org_id: z.string().exactOptional(),
  peer_host: z.string().meta({ description: 'peer host' }).exactOptional(),
  peer_ip: z.string().meta({ description: 'peer ip address' }).exactOptional(),
  protocol: z.enum(['ipsec', 'gre']).exactOptional(),
  rx_bytes: z.int().exactOptional(),
  rx_pkts: z.int().exactOptional(),
  site_id: z.string().exactOptional(),
  tunnel_name: z.string().meta({ description: 'Mist Tunnel Name' }).exactOptional(),
  tx_bytes: z.int().exactOptional(),
  tx_pkts: z.int().exactOptional(),
  up: z.boolean().exactOptional(),
  uptime: z
    .int()
    .meta({ description: 'duration from first (or last) SA was established' })
    .exactOptional(),
})

export type StatsWantunnelSchema = z.infer<typeof StatsWantunnelSchema>

export const StatsWxruleSchema = z
  .object({
    action: z.string(),
    client_mac: z.array(z.string()),
    dst_allow_wxtags: z.array(z.string()),
    dst_deny_wxtags: z.array(z.string()),
    dst_wxtags: z.array(z.string()),
    name: z.string(),
    order: z.int(),
    src_wxtags: z.array(z.string()),
    usage: z.object({}),
  })
  .meta({ description: 'Wxrule statistics' })

export type StatsWxruleSchema = z.infer<typeof StatsWxruleSchema>

export const StatsZoneSchema = z
  .object({
    assets_waits: z
      .object({
        avg: z.number().meta({ description: 'average wait time in seconds' }),
        max: z.number().meta({ description: 'longest wait time in seconds' }),
        min: z.number().meta({ description: 'shortest wait time in seconds' }),
        p95: z.number().meta({ description: '95th percentile of all the wait time(s)' }),
      })
      .meta({ description: 'ble asset wait time right now' })
      .exactOptional(),
    clients_waits: z
      .object({
        avg: z.number().meta({ description: 'average wait time in seconds' }),
        max: z.number().meta({ description: 'longest wait time in seconds' }),
        min: z.number().meta({ description: 'shortest wait time in seconds' }),
        p95: z.number().meta({ description: '95th percentile of all the wait time(s)' }),
      })
      .meta({ description: 'client wait time right now' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'id of the zone' }),
    map_id: z.uuid().meta({ description: 'map_id of the zone' }),
    name: z.string().meta({ description: 'name of the zone' }),
    num_assets: z.int().meta({ description: 'number of assets' }).exactOptional(),
    num_clients: z
      .int()
      .meta({ description: 'number of wifi clients (unconnected + connected)' })
      .exactOptional(),
    num_sdkclients: z.int().meta({ description: 'number of sdk clients' }),
    sdkclients_waits: z
      .object({
        avg: z.number().meta({ description: 'average wait time in seconds' }),
        max: z.number().meta({ description: 'longest wait time in seconds' }),
        min: z.number().meta({ description: 'shortest wait time in seconds' }),
        p95: z.number().meta({ description: '95th percentile of all the wait time(s)' }),
      })
      .meta({ description: 'sdkclient wait time right now' })
      .exactOptional(),
  })
  .meta({ description: 'Zone statistics' })

export type StatsZoneSchema = z.infer<typeof StatsZoneSchema>

export const StatsZoneDetailsSchema = z
  .object({
    assets: z
      .array(z.string())
      .meta({ description: 'list of ble assets currently in the zone and when they entered' })
      .exactOptional(),
    client_waits: z
      .object({
        avg: z.int().meta({ description: 'average wait time in seconds' }),
        max: z.int().meta({ description: 'longest wait time in seconds' }),
        min: z.int().meta({ description: 'shortest wait time in seconds' }),
        p95: z.int().meta({ description: '95th percentile of all the wait time(s)' }),
      })
      .meta({ description: 'client wait time right now' }),
    clients: z
      .array(z.string())
      .meta({ description: 'list of clients currently in the zone and when they entered' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'id of the zone' }),
    map_id: z.uuid().meta({ description: 'map_id of the zone' }),
    name: z.string().meta({ description: 'name of the zone' }),
    num_clients: z.int(),
    num_sdkclients: z.int().meta({ description: 'sdkclient wait time right now' }),
    sdkclients: z
      .array(z.string())
      .meta({ description: 'list of sdkclients currently in the zone and when they entered' })
      .exactOptional(),
  })
  .meta({ description: 'Zone details statistics' })

export type StatsZoneDetailsSchema = z.infer<typeof StatsZoneDetailsSchema>

export const TemplateSchema = z
  .object({
    applies: z
      .object({
        org_id: z
          .uuid()
          .meta({
            description:
              'org id, should be the same as the org, this shadows sitegroup_ids and site_ids',
          })
          .exactOptional(),
        site_ids: z.array(z.uuid()).meta({ description: 'list of site ids' }).exactOptional(),
        sitegroup_ids: z
          .array(z.uuid())
          .meta({ description: 'list of sitegroup ids' })
          .exactOptional(),
      })
      .meta({
        description:
          'where this template should be applied to, can be org_id, site_ids, sitegroup_ids',
      })
      .exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    deviceprofile_ids: z
      .array(z.uuid())
      .meta({ description: 'list of Device Profile ids' })
      .exactOptional(),
    exceptions: z
      .object({
        site_ids: z.array(z.uuid()).meta({ description: 'list of site ids' }).exactOptional(),
        sitegroup_ids: z
          .array(z.uuid())
          .meta({ description: 'list of sitegroup ids' })
          .exactOptional(),
      })
      .meta({ description: 'where this template should not be applied to (takes precedence)' })
      .exactOptional(),
    filter_by_deviceprofile: z
      .boolean()
      .meta({ description: 'whether to further filter by Device Profile' })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Template' })

export type TemplateSchema = z.infer<typeof TemplateSchema>

export const TicketSchema = z
  .object({
    case_number: z.string().meta({ readOnly: true }).exactOptional(),
    comments: z
      .array(
        z.object({
          attachments: z
            .array(
              z.object({
                content_type: z.string().exactOptional(),
                content_url: z.string().exactOptional(),
                size: z.int().exactOptional(),
              }),
            )
            .exactOptional(),
          author: z.string(),
          comment: z.string(),
          created_at: z.int(),
        }),
      )
      .exactOptional(),
    created_at: z.int().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    requester: z.string().meta({ readOnly: true }).exactOptional(),
    requester_email: z.email().meta({ description: 'email of the requester' }).exactOptional(),
    status: z
      .enum(['open', 'pending', 'solved', 'closed'])
      .meta({
        description:
          'Status open: ticket is open, Mist is working on it \n* pending: ticket is open and Requester attention is needed (e.g. Mist is asking for some more information) \n* solved: ticket is marked as solved / considered by Mist (requester can update it, causing it to re-open; or rate it) \n* closed: ticket is archived and cannot be changed',
      })
      .exactOptional(),
    subject: z.string(),
    type: z.string().meta({ description: 'question (default) / bug / critical' }),
    updated_at: z.int().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Support Ticket' })

export type TicketSchema = z.infer<typeof TicketSchema>

export const VbeaconSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    major: z.int().meta({ description: 'bluetooth tag major' }).exactOptional(),
    map_id: z.uuid().meta({ description: 'map where the device belongs to' }).exactOptional(),
    message: z
      .string()
      .meta({
        description: 'a message that can be displayed when the sdkclient gets near the vbeacon',
      })
      .exactOptional(),
    minor: z.int().meta({ description: 'bluetooth tag minor' }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'name / label of the device' }).exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    power: z
      .int()
      .min(-30)
      .max(100)
      .default(4)
      .meta({
        description:
          'required if `power_mode`==`custom`, -30 - 100, in dBm. For default power_mode, power = 4 dBm.',
      })
      .exactOptional(),
    power_mode: z
      .enum(['default', 'custom'])
      .default('default')
      .meta({ description: 'default / custom' })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    url: z.string().meta({ description: 'URL to show, optional' }).exactOptional(),
    uuid: z.uuid().meta({ description: 'bluetooth tag UUID' }).exactOptional(),
    wayfinding_nodename: z
      .string()
      .meta({ description: 'the name to be used in wayfinding_path or wayfinding_grid blob' })
      .exactOptional(),
    x: z.number().meta({ description: 'x in pixel' }).exactOptional(),
    y: z.number().meta({ description: 'y in pixel' }).exactOptional(),
  })
  .meta({ description: 'vBeacon' })

export type VbeaconSchema = z.infer<typeof VbeaconSchema>

export const VpnSchema = z
  .object({
    created_time: z.int().exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    paths: z.record(
      z.string(),
      z.object({
        bfd_profile: z.enum(['broadband', 'lte']).default('broadband').exactOptional(),
        ip: z
          .string()
          .min(1)
          .meta({ description: 'if different from the wan port' })
          .exactOptional(),
      }),
    ),
  })
  .meta({ description: '' })

export type VpnSchema = z.infer<typeof VpnSchema>

export const WebhookSchema = z.object({
  created_time: z.number().meta({ readOnly: true }).exactOptional(),
  enabled: z
    .boolean()
    .default(true)
    .meta({ description: 'whether webhook is enabled' })
    .exactOptional(),
  for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
  headers: z
    .object({})
    .nullable()
    .meta({
      description:
        'custom headers : the headers name and value must be string, total bytes of headers name and value must be less than 1000',
    })
    .exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  modified_time: z.number().meta({ readOnly: true }).exactOptional(),
  name: z.string().nullable().meta({ description: 'name of the webhook' }).exactOptional(),
  org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  secret: z
    .string()
    .nullable()
    .meta({
      description:
        'only if `type`=`http-post`\nwhen `secret` is provided, two HTTP headers will be added:\n  * X-Mist-Signature-v2: HMAC_SHA256(secret, body)\n  * X-Mist-Signature: HMAC_SHA1(secret, body)',
    })
    .exactOptional(),
  site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  splunk_token: z
    .string()
    .nullable()
    .meta({
      description:
        'splunk token (If splunk_token is not defined for a type Splunk webhook, it will not send, regardless if the webhook receiver is configured to accept it.)',
    })
    .exactOptional(),
  topics: z
    .array(
      z.enum([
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
    .default([])
    .meta({
      description:
        'N.B. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/nac-sessions topics are supported.',
    })
    .exactOptional(),
  type: z
    .enum(['http-post', 'splunk'])
    .nullable()
    .meta({ description: 'http-post (default) / splunk / google-pubsub / aws-sns' })
    .exactOptional(),
  url: z.string().nullable().exactOptional(),
  verify_cert: z
    .boolean()
    .default(false)
    .meta({ description: 'when url uses HTTPS, whether to verify the certificate' })
    .exactOptional(),
})

export type WebhookSchema = z.infer<typeof WebhookSchema>

export const WebhookAlarmsSchema = z
  .object({
    events: z
      .array(
        z.object({
          aps: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
          bssids: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
          count: z
            .int()
            .meta({
              description:
                'If present, represents number of events of given type occurred in current interval, default=1',
              readOnly: true,
            })
            .exactOptional(),
          event_id: z.uuid().meta({ description: 'event id', readOnly: true }).exactOptional(),
          for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
          id: z.uuid().meta({ readOnly: true }),
          last_seen: z.number().meta({ readOnly: true }),
          org_id: z.uuid().meta({ description: 'org id', readOnly: true }),
          site_id: z.uuid().meta({ description: 'site id', readOnly: true }),
          ssids: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
          timestamp: z.int().meta({ readOnly: true }),
          type: z.string().meta({ description: 'event type', readOnly: true }),
          update: z
            .boolean()
            .meta({
              description:
                'If presents, represents that this is an update to event with given id sent earlier. default=false',
              readOnly: true,
            })
            .exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'list of events' }),
    topic: z.string().default('alarms').meta({ description: 'topic subscribed to' }),
  })
  .meta({
    description:
      '**N.B.**: Fields like `aps`, `bssids`, `ssids` are event specific. They are relevant to this event type ( rogue-ap-detected). For a different event type, different fields may be sent. These don’t contain all affected entities and are representative samples of entities (capped at 10). For marvis action related events, we expose `details` to include more event specific details.\n\nEvents specific fields for other alarm event type can be found with API https://api.mist.com/api/v1/const/alarm_defs, under “fields” array of /alarm_defs response object.',
  })

export type WebhookAlarmsSchema = z.infer<typeof WebhookAlarmsSchema>

export const WebhookAssetRawSchema = z
  .object({
    events: z
      .array(
        z.object({
          asset_id: z.uuid().meta({ description: 'asset id' }),
          beam: z
            .int()
            .meta({ description: 'antenna index, from 1-8, clock-wise starting from the LED' }),
          device_id: z.uuid().meta({ description: 'device where the asset reading is from' }),
          ibeacon_major: z.int().meta({ description: 'iBeacon major' }).exactOptional(),
          ibeacon_minor: z.int().meta({ description: 'iBeacon minor' }).exactOptional(),
          ibeacon_uuid: z.uuid().meta({ description: 'iBeacon UUID' }).exactOptional(),
          mac: z.string().meta({ description: 'MAC of the beacon' }),
          map_id: z.uuid().meta({ description: 'map id' }),
          mfg_company_id: z
            .number()
            .meta({ description: 'optional, BLE manufacturing company ID' }),
          mfg_data: z
            .string()
            .meta({
              description:
                'optional, BLE manufacturing data in hex byte-string format (ie: “112233AABBCC”)',
            }),
          rssi: z.number().meta({ description: 'signal strength' }),
          service_data_data: z
            .string()
            .meta({ description: 'optional, data from service data' })
            .exactOptional(),
          service_data_last_rx_time: z
            .int()
            .meta({ description: 'optional, last data transmit time from service data' })
            .exactOptional(),
          service_data_rx_cnt: z
            .int()
            .meta({ description: 'optional, data transmit count from service data' })
            .exactOptional(),
          service_data_uuid: z
            .uuid()
            .meta({ description: 'optional, UUID from service data' })
            .exactOptional(),
          service_packets: z
            .array(
              z.object({
                service_data: z
                  .string()
                  .meta({ description: 'ata from service data' })
                  .exactOptional(),
                service_uuid: z
                  .string()
                  .meta({ description: 'UUID from service data' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'list of service data packets heard from the asset/ beacon' })
            .exactOptional(),
          site_id: z.uuid().meta({ description: 'site id' }),
          timestamp: z.number(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'list of events' }),
    topic: z.string().default('asset-raw').meta({ description: 'topic subscribed to' }),
  })
  .meta({ description: 'asset raw webhook' })

export type WebhookAssetRawSchema = z.infer<typeof WebhookAssetRawSchema>

export const WebhookAuditsSchema = z
  .object({
    events: z
      .array(
        z.object({
          admin_name: z.string(),
          device_id: z.uuid(),
          id: z.uuid(),
          message: z.string(),
          org_id: z.uuid(),
          site_id: z.uuid(),
          src_ip: z.string(),
          timestamp: z.number(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    topic: z.string().default('audits'),
  })
  .meta({ description: 'audit webhook' })

export type WebhookAuditsSchema = z.infer<typeof WebhookAuditsSchema>

export const WebhookClientJoinSchema = z
  .object({
    events: z
      .array(
        z.object({
          ap: z.string().meta({ description: 'mac address of the AP the client connected to' }),
          ap_name: z
            .string()
            .meta({ description: 'user-friendly name of the AP the client connected to.' }),
          band: z.string().meta({ description: '5GHz or 2.4GHz band' }),
          bssid: z.string(),
          connect: z.int().meta({ description: 'time when the user connects' }),
          connect_float: z
            .number()
            .meta({ description: 'floating point connect timestamp with millisecond precision' }),
          mac: z.string().meta({ description: 'the client’s mac' }),
          org_id: z.uuid(),
          rssi: z.number().meta({ description: 'RSSI when the client associated' }),
          site_id: z.uuid(),
          site_name: z.string(),
          ssid: z.string().meta({ description: 'ESSID' }),
          timestamp: z.number(),
          version: z.number().meta({ description: 'schema version of this message' }),
          wlan_id: z.uuid(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    topic: z.string().default('client-join'),
  })
  .meta({ description: 'client join webhook' })

export type WebhookClientJoinSchema = z.infer<typeof WebhookClientJoinSchema>

export const WebhookClientSessionsSchema = z
  .object({
    events: z
      .array(
        z.object({
          ap: z
            .string()
            .meta({ description: 'mac address of the AP the client roamed or disconnected from' }),
          ap_name: z
            .string()
            .meta({
              description: 'user-friendly name of the AP the client roamed or disconnected from.',
            }),
          band: z.string().meta({ description: '5GHz or 2.4GHz band' }),
          bssid: z.string(),
          client_family: z
            .string()
            .meta({ description: 'device family E.g. “Mac”, “iPhone”, “Apple watch”' }),
          client_manufacture: z.string().meta({ description: 'device manufacturer E.g. “Apple”' }),
          client_model: z.string().meta({ description: 'device model E.g. “8+”, “XS”' }),
          client_os: z
            .string()
            .meta({ description: 'device operating system E.g. “Mojave”, “Windows 10”, “Linux”' }),
          connect: z.int().meta({ description: 'time when the user connects' }),
          connect_float: z
            .number()
            .meta({ description: 'floating point connect timestamp with millisecond precision' }),
          disconnect: z.int().meta({ description: 'time when the user disconnects' }),
          disconnect_float: z
            .number()
            .meta({
              description: 'floating point disconnect timestamp with millisecond precision',
            }),
          duration: z
            .int()
            .meta({
              description:
                'the duration of the roamed or complete session indicated by termination_reason field.',
            }),
          mac: z.string().meta({ description: 'the client’s mac' }),
          next_ap: z.string().meta({ description: 'the AP the client has roamed to.' }),
          org_id: z.uuid(),
          rssi: z.number().meta({ description: 'latest average RSSI before the user disconnects' }),
          site_id: z.uuid(),
          site_name: z.string(),
          ssid: z.string(),
          termination_reason: z
            .int()
            .meta({
              description:
                '1 disassociate - when the client disassociates. 2 inactive - when the client is timeout. 3 roamed - when the client is roamed between APs',
            }),
          timestamp: z.number(),
          version: z.number().meta({ description: 'schema version of this message' }),
          wlan_id: z.uuid(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    topic: z.string().default('client-sessions'),
  })
  .meta({ description: 'client session webhook' })

export type WebhookClientSessionsSchema = z.infer<typeof WebhookClientSessionsSchema>

export const WebhookDeviceEventsSchema = z
  .object({
    events: z
      .array(
        z.object({
          ap: z
            .string()
            .meta({ description: '(will be deprecated soon; please use mac instead) ap mac' })
            .exactOptional(),
          ap_name: z
            .string()
            .meta({
              description: '(will be deprecated soon; please use device_name instead) ap name',
            })
            .exactOptional(),
          audit_id: z.uuid().meta({ description: '(optional) audit id' }).exactOptional(),
          device_name: z.string().meta({ description: 'device name' }),
          device_type: z
            .enum(['ap', 'switch', 'gateway'])
            .meta({ description: 'device type (ap/switch/gateway)' }),
          ev_type: z
            .enum(['notice', 'warn'])
            .meta({ description: '(optional) event advisory (notice/warn)' }),
          mac: z.string().meta({ description: 'device mac' }),
          org_id: z.uuid().meta({ description: 'org id' }),
          reason: z.string().meta({ description: '(optional) event reason' }).exactOptional(),
          site_id: z.uuid().meta({ description: 'site id' }).exactOptional(),
          site_name: z.string().meta({ description: 'site name' }).exactOptional(),
          text: z.string().meta({ description: '(optional) event description' }).exactOptional(),
          timestamp: z.int().meta({ description: 'time the event occurred e.g. 1565987313' }),
          type: z.string().meta({ description: 'event type' }),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'list of events' }),
    topic: z.string().default('device-events').meta({ description: 'topic subscribed to' }),
  })
  .meta({ description: 'device event  webhook' })

export type WebhookDeviceEventsSchema = z.infer<typeof WebhookDeviceEventsSchema>

export const WebhookDeviceUpdownsSchema = z
  .object({
    events: z
      .array(
        z.object({
          ap: z.string().meta({ readOnly: true }),
          ap_name: z.string().meta({ readOnly: true }),
          for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
          org_id: z.uuid().meta({ readOnly: true }),
          site_id: z.uuid().meta({ readOnly: true }),
          site_name: z.string().meta({ readOnly: true }),
          timestamp: z.number(),
          type: z.string().meta({ readOnly: true }),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    topic: z.string().default('device-updowns'),
  })
  .meta({ description: 'device up/down webhook' })

export type WebhookDeviceUpdownsSchema = z.infer<typeof WebhookDeviceUpdownsSchema>

export const WebhookDiscoveredRawRssiSchema = z.object({
  events: z
    .array(
      z.object({
        ap_loc: z
          .array(z.number())
          .meta({
            description: 'coordinates (if any) of reporting AP (updated once in 60s per client)',
          })
          .exactOptional(),
        beam: z
          .int()
          .meta({ description: 'antenna index, from 1-8, clock-wise starting from the LED' }),
        device_id: z.uuid().meta({ description: 'device id of the reporting AP' }),
        ibeacon_major: z.int().exactOptional(),
        ibeacon_minor: z.int().exactOptional(),
        ibeacon_uuid: z.uuid().exactOptional(),
        is_asset: z.boolean().exactOptional(),
        mac: z.string().meta({ description: 'MAC of the asset/ beacon' }),
        map_id: z.uuid(),
        mfg_company_id: z
          .string()
          .meta({ description: 'BLE manufacturing company ID' })
          .exactOptional(),
        mfg_data: z
          .string()
          .meta({
            description: 'BLE manufacturing data in hex byte-string format (ie: “112233AABBCC”)',
          })
          .exactOptional(),
        org_id: z.uuid(),
        rssi: z.number().meta({ description: 'signal strength' }),
        service_packets: z
          .array(
            z.object({
              service_data: z.string().exactOptional(),
              service_uuid: z.uuid().exactOptional(),
            }),
          )
          .exactOptional(),
        site_id: z.uuid(),
        timestamp: z.int().exactOptional(),
      }),
    )
    .exactOptional(),
  topic: z.string(),
})

export type WebhookDiscoveredRawRssiSchema = z.infer<typeof WebhookDiscoveredRawRssiSchema>

export const WebhookLocationSchema = z
  .object({
    events: z
      .array(
        z.object({
          battery_voltage: z.int().exactOptional(),
          eddystone_uid_instance: z.string().exactOptional(),
          eddystone_uid_namespace: z.string().exactOptional(),
          eddystone_url_url: z.string().exactOptional(),
          ibeacon_major: z.int().exactOptional(),
          ibeacon_minor: z.int().exactOptional(),
          ibeacon_uuid: z.uuid().exactOptional(),
          id: z
            .uuid()
            .meta({
              description:
                'unique id of the client (a client would have different id for different org)',
            }),
          mac: z.string().exactOptional(),
          map_id: z.uuid().meta({ description: 'map id' }),
          mfg_company_id: z
            .int()
            .meta({ description: 'optional, BLE manufacturing company ID' })
            .exactOptional(),
          mfg_data: z
            .string()
            .meta({
              description:
                'optional, BLE manufacturing data in hex byte-string format (ie "112233AABBCC")',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'name of the client, may be empty' })
            .exactOptional(),
          site_id: z.uuid(),
          timestamp: z.int().meta({ description: 'timestamp of the event, epoch' }),
          type: z.string(),
          wifi_beacon_extended_info: z
            .array(
              z.object({
                frame_ctrl: z
                  .int()
                  .meta({ description: 'frame control field of 802.11 header' })
                  .exactOptional(),
                payload: z
                  .string()
                  .meta({ description: 'Extended Info Payload associated with frame' })
                  .exactOptional(),
                seq_ctrl: z
                  .int()
                  .meta({ description: 'sequence control field of 802.11 header' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'optional, list of extended beacon info packets heard from the client, frame and sequence control included with the payload',
            })
            .exactOptional(),
          x: z.int().meta({ description: 'x, in meter' }),
          y: z.int().meta({ description: 'y, in meter' }),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'list of events' }),
    topic: z.string().default('location').meta({ description: 'topic subscribed to' }),
  })
  .meta({ description: 'location  webhook' })

export type WebhookLocationSchema = z.infer<typeof WebhookLocationSchema>

export const WebhookOccupancyAlertsSchema = z
  .object({
    events: z
      .array(
        z.object({
          alert_events: z
            .array(
              z.object({
                current_occupancy: z.int(),
                map_id: z.uuid(),
                occupancy_limit: z.int(),
                org_id: z.uuid(),
                timestamp: z.number(),
                type: z
                  .enum(['COMPLIANCE-VIOLATION', 'COMPLIANCE-OK'])
                  .meta({ description: 'event type (COMPLIANCE-VIOLATION / COMPLIANCE-OK)' }),
                zone_id: z.uuid(),
                zone_name: z.string(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .meta({
              description:
                'list of occupancy alerts for non-compliance zones within the site detected around the same time',
              readOnly: true,
            })
            .exactOptional(),
          for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
          site_id: z.uuid().meta({ readOnly: true }),
          site_name: z.string().meta({ readOnly: true }),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    topic: z.string().default('occupancy-alerts'),
  })
  .meta({ description: 'occupancy alert  webhook' })

export type WebhookOccupancyAlertsSchema = z.infer<typeof WebhookOccupancyAlertsSchema>

export const WebhookPingSchema = z
  .object({
    events: z
      .array(z.object({ id: z.uuid(), name: z.string(), site_id: z.uuid(), timestamp: z.number() }))
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    topic: z.string().default('ping'),
  })
  .meta({ description: 'ping webhook' })

export type WebhookPingSchema = z.infer<typeof WebhookPingSchema>

export const WebhookSdkclientScanDataSchema = z
  .object({
    events: z
      .array(
        z.object({
          connection_ap: z
            .string()
            .min(1)
            .meta({ description: 'mac address of the AP the client is connected to' }),
          connection_band: z
            .string()
            .min(1)
            .meta({ description: '5GHz or 2.4GHz band, of the BSSID the client is connected to' }),
          connection_bssid: z
            .string()
            .min(1)
            .meta({ description: 'BSSID of the AP the client is connected to' }),
          connection_channel: z
            .int()
            .meta({ description: 'channel of the band the client is connected to' }),
          connection_rssi: z
            .number()
            .meta({ description: 'RSSI of the client’s connection to the AP/BSSID' }),
          last_seen: z.number().meta({ description: 'time client last seen with scan data' }),
          mac: z.string().min(1).meta({ description: 'the client’s mac' }),
          scan_data: z
            .array(
              z.object({
                ap: z
                  .string()
                  .min(1)
                  .meta({ description: 'mac address of the AP associated with the BSSID scanned' }),
                band: z
                  .enum(['2.4', '5'])
                  .meta({ description: '5GHz or 2.4GHz band, associated with the BSSID scanned' }),
                bssid: z
                  .string()
                  .min(1)
                  .meta({ description: 'BSSID found during client’s background scan for wifi' }),
                channel: z.int().meta({ description: 'channel of the band found in the scan' }),
                rssi: z
                  .number()
                  .meta({ description: 'client’s RSSI relative to the BSSID scanned' }),
                ssid: z.string().min(1).meta({ description: 'ESSID containing the BSSID scanned' }),
                timestamp: z
                  .number()
                  .meta({ description: 'time the scan of the particular BSSID occurred' }),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          site_id: z.string().min(1).meta({ description: 'Site ID' }),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ readOnly: true }),
    topic: z.literal('sdkclient-scan-data').default('sdkclient-scan-data'),
  })
  .meta({ description: '' })

export type WebhookSdkclientScanDataSchema = z.infer<typeof WebhookSdkclientScanDataSchema>

export const WebhookZoneSchema = z
  .object({
    events: z
      .array(
        z.object({
          asset_id: z.uuid().meta({ description: 'uuid of named asset' }).exactOptional(),
          id: z.uuid().meta({ description: 'uuid of SDK-client' }),
          mac: z
            .string()
            .meta({ description: 'mac address of wifi client or asset' })
            .exactOptional(),
          map_id: z.uuid().meta({ description: 'map id' }),
          name: z
            .string()
            .meta({ description: 'name of the client, may be empty' })
            .exactOptional(),
          site_id: z.uuid().meta({ description: 'site id' }),
          timestamp: z.int().meta({ description: 'timestamp of the event, epoch' }),
          trigger: z.enum(['enter', 'exit']).meta({ description: 'enter / exit' }),
          type: z.string(),
          zone_id: z.uuid().meta({ description: 'zone id' }),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'list of events' }),
    topic: z.string().default('zone').meta({ description: 'topic subscribed to' }),
  })
  .meta({ description: 'zone webhook' })

export type WebhookZoneSchema = z.infer<typeof WebhookZoneSchema>

export const WiredClientResponseSchema = z
  .object({
    device_mac: z
      .array(z.string().meta({ readOnly: true }))
      .meta({ readOnly: true })
      .exactOptional(),
    device_mac_port: z
      .array(
        z
          .object({
            device_mac: z.string().min(1).exactOptional(),
            ip: z.string().meta({ readOnly: true }).exactOptional(),
            port_id: z.string().meta({ readOnly: true }).exactOptional(),
            port_parent: z.string().exactOptional(),
            start: z.string().meta({ readOnly: true }).exactOptional(),
            vlan: z.int().meta({ readOnly: true }).exactOptional(),
            when: z.string().meta({ readOnly: true }).exactOptional(),
          })
          .meta({ readOnly: true }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ readOnly: true })
      .exactOptional(),
    ip: z
      .array(z.string().meta({ readOnly: true }))
      .meta({ readOnly: true })
      .exactOptional(),
    mac: z.string().meta({ readOnly: true }).exactOptional(),
    org_id: z.string().min(1).meta({ readOnly: true }).exactOptional(),
    port_id: z
      .array(z.string().meta({ readOnly: true }))
      .meta({ readOnly: true })
      .exactOptional(),
    site_id: z.string().min(1).meta({ readOnly: true }).exactOptional(),
    timestamp: z.number().meta({ readOnly: true }).exactOptional(),
    vlan: z
      .array(z.int().meta({ readOnly: true }))
      .meta({ readOnly: true })
      .exactOptional(),
  })
  .meta({ description: '' })

export type WiredClientResponseSchema = z.infer<typeof WiredClientResponseSchema>

export const WlanPortalTemplateSchema = z
  .object({
    accessCodeAlternateEmail: z
      .string()
      .meta({ description: '“Please provide valid alternate email”' })
      .exactOptional(),
    alignment: z
      .string()
      .meta({ description: 'defines alignment on portal. “left” is default.' })
      .exactOptional(),
    authButtonAmazon: z
      .string()
      .meta({ description: 'label for Amazon auth button' })
      .exactOptional(),
    authButtonAzure: z
      .string()
      .meta({ description: 'label for Azure auth button' })
      .exactOptional(),
    authButtonEmail: z
      .string()
      .meta({ description: 'label for Email auth button' })
      .exactOptional(),
    authButtonFacebook: z
      .string()
      .meta({ description: 'label for Facebook auth button' })
      .exactOptional(),
    authButtonGoogle: z
      .string()
      .meta({ description: 'label for Google auth button' })
      .exactOptional(),
    authButtonMicrosoft: z
      .string()
      .meta({ description: 'label for Microsoft auth button' })
      .exactOptional(),
    authButtonPassphrase: z
      .string()
      .meta({ description: 'label for passphrase auth button' })
      .exactOptional(),
    authButtonSms: z.string().meta({ description: 'label for SMS auth button' }).exactOptional(),
    authButtonSponsor: z
      .string()
      .meta({ description: 'label for Sponsor auth button' })
      .exactOptional(),
    authLabel: z.string().meta({ description: '“Connect to WiFi with”' }).exactOptional(),
    backLink: z
      .string()
      .meta({ description: 'label of the link to go back to /logon' })
      .exactOptional(),
    color: z.string().meta({ description: '“#1074bc”' }).exactOptional(),
    colorDark: z.string().meta({ description: '“#0b5183”' }).exactOptional(),
    colorLight: z.string().meta({ description: '“#3589c6”' }).exactOptional(),
    company: z
      .boolean()
      .default(false)
      .meta({ description: 'whether company field is required' })
      .exactOptional(),
    companyError: z
      .string()
      .meta({ description: 'error message when company not provided' })
      .exactOptional(),
    companyLabel: z.string().meta({ description: 'label of company field' }).exactOptional(),
    email: z
      .boolean()
      .default(false)
      .meta({ description: 'whether email field is required' })
      .exactOptional(),
    emailAccessDomainError: z
      .string()
      .meta({
        description:
          'error message when a user has valid social login but doesn’t match specified email domains.',
      })
      .exactOptional(),
    emailCancel: z
      .string()
      .meta({ description: 'Label for cancel confirmation code submission using email auth' })
      .exactOptional(),
    emailCodeCancel: z.string().exactOptional(),
    emailCodeError: z
      .string()
      .meta({ description: '“Please provide valid alternate email”' })
      .exactOptional(),
    emailCodeFieldLabel: z.string().meta({ description: '“Confirmation Code”' }).exactOptional(),
    emailCodeMessage: z
      .string()
      .meta({ description: '“Enter the access number that was sent to your email address.”' })
      .exactOptional(),
    emailCodeSubmit: z.string().meta({ description: '“Sign In' }).exactOptional(),
    emailCodeTitle: z.string().meta({ description: '“Access Code”' }).exactOptional(),
    emailError: z
      .string()
      .meta({ description: 'error message when email not provided' })
      .exactOptional(),
    emailFieldLabel: z.string().meta({ description: '“Enter your email address”' }).exactOptional(),
    emailLabel: z.string().meta({ description: 'label of email field' }).exactOptional(),
    emailMessage: z
      .string()
      .meta({
        description:
          '“We will email you an authentication code which you can use to connect to the WiFi network.”',
      })
      .exactOptional(),
    emailSubmit: z
      .string()
      .meta({ description: 'Label for confirmation code submit button using email auth' })
      .exactOptional(),
    emailTitle: z.string().meta({ description: '“Sign in with Email”' }).exactOptional(),
    field1: z.boolean().meta({ description: 'whether to ask field1' }).exactOptional(),
    field1Error: z
      .string()
      .meta({ description: 'error message when field1 not provided' })
      .exactOptional(),
    field1Label: z.string().meta({ description: 'label of field1' }).exactOptional(),
    field1Required: z
      .boolean()
      .meta({ description: 'whether field1 is required field' })
      .exactOptional(),
    field2: z.boolean().meta({ description: 'whether to ask field2' }).exactOptional(),
    field2Error: z
      .string()
      .meta({ description: 'error message when field2 not provided' })
      .exactOptional(),
    field2Label: z.string().meta({ description: 'label of field2' }).exactOptional(),
    field2Required: z
      .boolean()
      .meta({ description: 'whether field2 is required field' })
      .exactOptional(),
    field3: z.boolean().meta({ description: 'whether to ask field3' }).exactOptional(),
    field3Error: z
      .string()
      .meta({ description: 'error message when field3 not provided' })
      .exactOptional(),
    field3Label: z.string().meta({ description: 'label of field3' }).exactOptional(),
    field3Required: z
      .boolean()
      .meta({ description: 'whether field3 is required field' })
      .exactOptional(),
    field4: z.boolean().meta({ description: 'whether to ask field4' }).exactOptional(),
    field4Error: z
      .string()
      .meta({ description: 'error message when field4 not provided' })
      .exactOptional(),
    field4Label: z.string().meta({ description: 'label of field4' }).exactOptional(),
    field4Required: z
      .boolean()
      .meta({ description: 'whether field4 is required field' })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: '“Please enjoy the complimentary Wifi”' })
      .exactOptional(),
    name: z
      .boolean()
      .default(false)
      .meta({ description: 'whether name field is required' })
      .exactOptional(),
    nameError: z
      .string()
      .meta({ description: 'error message when name not provided' })
      .exactOptional(),
    nameLabel: z.string().meta({ description: 'label of name field' }).exactOptional(),
    optout: z
      .boolean()
      .meta({ description: 'whether to display “Do Not Store My Personal Information”' })
      .exactOptional(),
    optoutLabel: z
      .string()
      .meta({ description: 'label for “Do Not Store My Personal Information”' })
      .exactOptional(),
    pageTitle: z.string().meta({ description: '“Welcome”' }),
    passphraseCancel: z.string().meta({ description: '“Cancel”' }).exactOptional(),
    passphraseError: z
      .string()
      .meta({ description: 'error message when invalid passphrase is provided' })
      .exactOptional(),
    passphraseLabel: z.string().meta({ description: 'Passphrase' }).exactOptional(),
    passphraseMessage: z.string().meta({ description: '“Login using passphrase”' }).exactOptional(),
    passphraseSubmit: z.string().meta({ description: '“Sign in”' }).exactOptional(),
    passphraseTitle: z
      .string()
      .meta({ description: 'Title for passphrase details page' })
      .exactOptional(),
    poweredBy: z
      .boolean()
      .default(true)
      .meta({ description: 'whether to show “Powered by Mist”' })
      .exactOptional(),
    requiredFieldLabel: z
      .string()
      .meta({ description: 'label to denote required field' })
      .exactOptional(),
    signInLabel: z.string().meta({ description: 'label of the button to /signin' }).exactOptional(),
    smsCarrierDefault: z.string().meta({ description: '“Please Select”' }).exactOptional(),
    smsCarrierError: z
      .string()
      .meta({ description: '“Please select a mobile carrier”' })
      .exactOptional(),
    smsCarrierFieldLabel: z
      .string()
      .meta({ description: 'label for mobile carrier drop-down list' })
      .exactOptional(),
    smsCodeCancel: z
      .string()
      .meta({ description: 'Label for cancel confirmation code submission' })
      .exactOptional(),
    smsCodeError: z
      .string()
      .meta({ description: 'error message when confirmation code is invalid' })
      .exactOptional(),
    smsCodeFieldLabel: z.string().meta({ description: '“Confirmation Code”' }).exactOptional(),
    smsCodeMessage: z
      .string()
      .meta({ description: '“Enter the confirmation code”' })
      .exactOptional(),
    smsCodeSubmit: z
      .string()
      .meta({ description: 'Label for confirmation code submit button' })
      .exactOptional(),
    smsCodeTitle: z.string().meta({ description: '“Access Code”' }).exactOptional(),
    smsCountryFieldLabel: z.string().meta({ description: '“Country Code”' }).exactOptional(),
    smsCountryFormat: z.string().meta({ description: '“+1”' }).exactOptional(),
    smsHaveAccessCode: z
      .string()
      .meta({ description: 'Label for checkbox to specify that the user has access code' })
      .exactOptional(),
    smsMessageFormat: z
      .string()
      .meta({
        description:
          'format of access code sms message. {{code}} and {{duration}} are place holders and should be retained as is.',
      })
      .exactOptional(),
    smsNumberCancel: z
      .string()
      .meta({ description: 'label for canceling mobile details for SMS auth' })
      .exactOptional(),
    smsNumberError: z.string().meta({ description: '“Invalid Mobile Number”' }).exactOptional(),
    smsNumberFieldLabel: z
      .string()
      .meta({ description: 'label for field to provide mobile number' })
      .exactOptional(),
    smsNumberFormat: z.string().meta({ description: '“2125551212 (digits only)”' }).exactOptional(),
    smsNumberMessage: z
      .string()
      .meta({
        description:
          '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
      })
      .exactOptional(),
    smsNumberSubmit: z
      .string()
      .meta({ description: 'label for submit button for code generation' })
      .exactOptional(),
    smsNumberTitle: z
      .string()
      .meta({ description: 'Title for phone number details' })
      .exactOptional(),
    smsUsernameFormat: z.string().meta({ description: '“username”' }).exactOptional(),
    smsValidityDuration: z
      .int()
      .meta({ description: 'how long confirmation code should be considered valid (in minutes)' })
      .exactOptional(),
    sponsorBackLink: z
      .string()
      .meta({ description: '“Go back and edit request form”' })
      .exactOptional(),
    sponsorCancel: z.string().meta({ description: '“Cancel”' }).exactOptional(),
    sponsorEmail: z.string().meta({ description: 'label for Sponsor Email' }).exactOptional(),
    sponsorEmailError: z
      .string()
      .meta({ description: '“Please provide valid sponsor email”' })
      .exactOptional(),
    sponsorEmailTemplate: z
      .string()
      .meta({
        description:
          'html template to replace/override default sponsor email template\n\nSponsor Email Template supports following template variables: \n * `approve_url`: Renders URL to approve the request; optionally &minutes=N query param can be appended to change the Authorization period of the guest, where N is a valid integer denoting number of minutes a guest remains authorized\n * `deny_url`: Renders URL to reject the request\n * `guest_email`: Renders Email ID of the guest\n * `guest_name`: Renders Name of the guest\n * `field1`: Renders value of the Custom Field 1\n * `field2`: Renders value of the Custom Field 2\n * `sponsor_link_validity_duration`: Renders validity time of the request (i.e. Approve/Deny URL)\n * `auth_expire_minutes`: Renders Wlan-level configured Guest Authorization Expiration time period (in minutes), If not configured then default (1 day in minutes)\n',
      })
      .exactOptional(),
    sponsorInfoApproved: z
      .string()
      .meta({ description: '“Your request was approved by”' })
      .exactOptional(),
    sponsorInfoDenied: z
      .string()
      .meta({ description: '“Your request was denied by”' })
      .exactOptional(),
    sponsorInfoPending: z
      .string()
      .meta({ description: '“Your notification has been sent to”' })
      .exactOptional(),
    sponsorName: z.string().meta({ description: 'label for Sponsor Name' }).exactOptional(),
    sponsorNameError: z
      .string()
      .meta({ description: '“Please provide sponsor’s name”' })
      .exactOptional(),
    sponsorNotePending: z
      .string()
      .meta({ description: '“Please wait for them to acknowledge.”' })
      .exactOptional(),
    sponsorRequestAccess: z
      .string()
      .meta({
        description:
          '‘submit button label request Wifi Access and notify sponsor about guest request',
      })
      .exactOptional(),
    sponsorSelectEmail: z.string().meta({ description: '“Select Sponsor”' }).exactOptional(),
    sponsorStatusApproved: z
      .string()
      .meta({ description: 'text to display if sponsor approves request' })
      .exactOptional(),
    sponsorStatusDenied: z
      .string()
      .meta({ description: 'text to display when sponsor denies request' })
      .exactOptional(),
    sponsorStatusPending: z
      .string()
      .meta({ description: 'text to display if request is still pending' })
      .exactOptional(),
    sponsorSubmit: z
      .string()
      .meta({ description: 'submit button label to notify sponsor about guest request' })
      .exactOptional(),
    sponsorsError: z.string().meta({ description: '“Please select a sponsor”' }).exactOptional(),
    sponsorsInfoApproved: z
      .string()
      .meta({ description: '“Your request was approved”' })
      .exactOptional(),
    sponsorsInfoDenied: z
      .string()
      .meta({ description: '“Your request was denied”' })
      .exactOptional(),
    sponsorsInfoPending: z
      .string()
      .meta({ description: '“Your notification has been sent to the sponsors”' })
      .exactOptional(),
    tos: z.boolean().default(true).exactOptional(),
    tosAcceptLabel: z
      .string()
      .meta({ description: 'prefix of the label of the link to go to /tos' })
      .exactOptional(),
    tosError: z
      .string()
      .meta({ description: 'error message when tos not accepted' })
      .exactOptional(),
    tosLink: z.string().meta({ description: 'label of the link to go to /tos' }).exactOptional(),
    tosText: z.string().meta({ description: 'text of the Terms of Service' }).exactOptional(),
  })
  .meta({ description: 'portal template wlan settings' })

export type WlanPortalTemplateSchema = z.infer<typeof WlanPortalTemplateSchema>

export const WxlanRuleSchema = z
  .object({
    action: z
      .enum(['allow', 'block'])
      .meta({ description: 'type of action, allow / block' })
      .exactOptional(),
    blocked_apps: z
      .array(z.string())
      .meta({
        description:
          'blocked apps (always blocking, ignoring action), the key of Get Application List',
      })
      .exactOptional(),
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    dst_allow_wxtags: z
      .array(z.string())
      .meta({ description: 'tag list to indicate these tags are allowed access' })
      .exactOptional(),
    dst_deny_wxtags: z
      .array(z.string())
      .meta({ description: 'tag list to indicate these tags are blocked access' })
      .exactOptional(),
    enabled: z.boolean().default(true).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    order: z
      .number()
      .meta({
        description:
          'the order how rules would be looked up, > 0 and bigger order got matched first, -1 means LAST, uniqueness not checked',
      }),
    org_id: z.uuid().exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    src_wxtags: z
      .array(z.string())
      .meta({ description: 'tag list to determine if this rule would match' }),
  })
  .meta({ description: 'WXlan' })

export type WxlanRuleSchema = z.infer<typeof WxlanRuleSchema>

export const WxlanTagSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    last_ips: z.array(z.string()).exactOptional(),
    mac: z.string().nullable().exactOptional(),
    match: z
      .enum([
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
      ])
      .nullable()
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'The name' }),
    op: z.enum(['in', 'not_in']).default('in').exactOptional(),
    org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    resource_mac: z.string().nullable().exactOptional(),
    services: z.array(z.string()).exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    specs: z
      .array(
        z.object({
          port_range: z
            .string()
            .default('0')
            .meta({ description: 'matched dst port, "0" means any' })
            .exactOptional(),
          protocol: z
            .string()
            .default('any')
            .meta({
              description:
                'tcp / udp / icmp / gre / any / ":protocol_number", `protocol_number` is between 1-254',
            })
            .exactOptional(),
          subnets: z
            .array(z.string())
            .default(['0.0.0.0/0'])
            .meta({ description: 'matched dst subnet' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    subnet: z.string().exactOptional(),
    type: z.enum(['match', 'client', 'resource', 'subnet', 'spec']),
    values: z.array(z.string()).meta({ description: 'list of values to match' }).exactOptional(),
  })
  .meta({
    description:
      'WxLAN Tag\n* type:\n** client: created manually (e.g. on wireless client table, when they spot a device of interest, they can create an wxlan tag for it\n** resource: created automatically when we discover a network resource\n** subnet: create automatically when a subnet is discovered\n\n* match:\n** wlan_id, ap_id: values are a list of Wlan / Device ids\n** client_mac: values are a list of MAC addresses\n\n* radius_group: this is a smart tag that matches RADIUS-Filter-ID, Airespace-ACL-Name (VendorID=14179, VendorType=6) / Aruba-User-Role (VendorID=14823, VendorType=1)\n* radius_username: this matches the ATTR-User-Name(1)\n* radius_class: thie matches the ATTR-Class(25)\n* radius_attr: the values are [ “6=1”, “26=10.2.3.4” ], this support other RADIUS attributes where we know the type\n* radius_vendor: the values are [ “14179.10=1”, “14178.16=1.2.3.4” ], this matches vendor attributes and will be dynamically evaluated',
  })

export type WxlanTagSchema = z.infer<typeof WxlanTagSchema>

export const WxlanTunnelSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    dmvpn: z
      .object({
        enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'whether DMVPN is enabled' })
          .exactOptional(),
        holding_time: z
          .int()
          .meta({
            description:
              'optional; the holding time for NHRP ‘registration requests’ and ‘resolution replies’ sent from the Mist AP (in seconds); default 600',
          })
          .exactOptional(),
        host_routes: z
          .array(z.string())
          .meta({
            description:
              'optional; list of IPv4 DMVPN peer host ip-addresses to which traffic is forwarded',
          })
          .exactOptional(),
      })
      .meta({ description: 'Dynamic Multipoint VPN configurations' })
      .exactOptional(),
    for_mgmt: z
      .boolean()
      .default(false)
      .meta({
        description:
          'determined during creation time and cannot be toggled. A management tunnel cannot be used by wxlan rule or by wlan',
      })
      .exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    hello_interval: z
      .int()
      .min(1)
      .max(300)
      .default(60)
      .meta({
        description:
          'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries.',
      })
      .exactOptional(),
    hello_retries: z.int().min(2).max(30).default(7).exactOptional(),
    hostname: z
      .string()
      .meta({
        description:
          'optional, overwrite the hostname in SCCRQ control message, default is “” or null, %H and %M can be used, which will be replace with corresponding values:\n* %H: name of the ap if provided (and will be stripped so it can be used for hostname) and fallbacks to MAC\n* %M: MAC (e.g. 5c5b350e0060)',
      })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    ipsec: z
      .object({
        enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'whether ipsec is enabled, requires DMVPN be enabled' })
          .exactOptional(),
        psk: z.string().meta({ description: 'ipsec pre-shared key' }),
      })
      .meta({ description: 'IPSec-related configurations; requires DMVPN be enabled' })
      .exactOptional(),
    is_static: z
      .boolean()
      .default(false)
      .meta({
        description:
          'whether it’s static/unmanaged (i.e. no control session). As the session configurations are not compatible, cannot be toggled.',
      })
      .exactOptional(),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    mtu: z
      .int()
      .min(0)
      .max(1500)
      .default(0)
      .meta({ description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the tunnel' }),
    org_id: z.uuid().exactOptional(),
    peers: z
      .array(z.string())
      .meta({ description: 'list of remote peers’ IP or hostname' })
      .exactOptional(),
    router_id: z
      .string()
      .meta({
        description:
          'optional, overwrite the router-id in SCCRQ control message, default is “0” or null, can also be an IPv4 address',
      })
      .exactOptional(),
    secret: z.string().meta({ description: 'secret, ‘’ if no auth is used' }).exactOptional(),
    sessions: z
      .array(
        z.object({
          ap_as_session_id: z
            .string()
            .meta({
              description:
                'if `use_ap_as_session_ids`==`true`, only apmac is supported right now. This is the name WLAN should use for wxtunnel_remote_id',
            })
            .exactOptional(),
          comment: z
            .string()
            .meta({ description: 'optional, user-specified string for display purpose' })
            .exactOptional(),
          enable_cookie: z.boolean().exactOptional(),
          ethertype: z.enum(['ethernet', 'vlan']).exactOptional(),
          local_session_id: z
            .int()
            .min(1)
            .max(4294967295)
            .meta({ description: '1-4294967295' })
            .exactOptional(),
          'pseudo_802.1ad_enabled': z
            .boolean()
            .default(false)
            .meta({
              description:
                'optional. Enables the pseudo 802.1ad QinQ mode where the AP device drops the outer vlan tag (QinQ). This mode is useful when tunneling Mist AP’s to some aggregation routers.',
            })
            .exactOptional(),
          remote_id: z
            .string()
            .meta({ description: 'remote-id of the session, has to be unique in the same tunnel' })
            .exactOptional(),
          remote_session_id: z
            .int()
            .min(1)
            .max(4294967295)
            .meta({ description: '1-4294967295' })
            .exactOptional(),
          use_ap_as_session_ids: z
            .boolean()
            .default(false)
            .meta({
              description: 'whether to use AP (last 4 bytes of MAC currently) as session ids',
            })
            .exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'sessions to be established with the tunnel. Has to be >= 1 in order for this tunnel to be useful. For management tunnel, it can only have 1',
      })
      .exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    udp_port: z.int().meta({ description: 'udp port if `use_udp`==`true`' }).exactOptional(),
    use_udp: z
      .boolean()
      .default(false)
      .meta({
        description: 'whether to use UDP instead of IP (proto=115, which is default of L2TPv3)',
      })
      .exactOptional(),
  })
  .meta({ description: 'WxLAn Tunnel' })

export type WxlanTunnelSchema = z.infer<typeof WxlanTunnelSchema>

export const ZoneSchema = z
  .object({
    created_time: z.number().meta({ readOnly: true }).exactOptional(),
    for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    map_id: z.uuid().meta({ description: 'map where this zone is defined' }),
    modified_time: z.number().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'The name of the zone' }),
    org_id: z.uuid().exactOptional(),
    site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    vertices: z
      .array(
        z.object({
          x: z.number().meta({ description: 'x in pixel' }),
          y: z.number().meta({ description: 'y in pixel' }),
        }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'vertices used to define an area. It’s assumed that the last point connects to the first point and forms an closed area',
      }),
  })
  .meta({ description: 'Zone' })

export type ZoneSchema = z.infer<typeof ZoneSchema>
