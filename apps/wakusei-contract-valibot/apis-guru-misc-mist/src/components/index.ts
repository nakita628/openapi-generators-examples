import * as v from 'valibot'

export const AssetOfInterestSchema = v.pipe(
  v.partial(
    v.object({
      _checkpoint_prep: v.number(),
      _checkpoint_preparer: v.number(),
      _checkpoint_scan: v.number(),
      _id: v.pipe(v.string(), v.minCodePoints(1)),
      _timestamp: v.number(),
      _ttl: v.number(),
      ap_mac: v.pipe(v.string(), v.minCodePoints(1)),
      beam: v.number(),
      by: v.pipe(v.string(), v.minCodePoints(1)),
      curr_site: v.pipe(v.string(), v.minCodePoints(1)),
      device_name: v.string(),
      id: v.pipe(v.string(), v.minCodePoints(1)),
      last_seen: v.number(),
      mac: v.pipe(v.string(), v.minCodePoints(1)),
      manufacture: v.pipe(v.string(), v.minCodePoints(1)),
      map_id: v.pipe(v.string(), v.minCodePoints(1)),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      rssi: v.number(),
    }),
  ),
  v.description(''),
)

export type AssetOfInterestSchema = v.InferOutput<typeof AssetOfInterestSchema>

export const InstallerDevicesSchema = v.object({
  deviceprofile_name: v.optional(v.string()),
  for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  height: v.optional(v.number()),
  map_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.string(),
  orientation: v.optional(v.number()),
  replacing_mac: v.optional(
    v.pipe(v.string(), v.description('Onlif this is to replace an existing device')),
  ),
  role: v.optional(v.pipe(v.string(), v.description('optional role for switch / gateway'))),
  site_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  site_name: v.optional(v.string()),
  x: v.optional(v.number()),
  y: v.optional(v.number()),
})

export type InstallerDevicesSchema = v.InferOutput<typeof InstallerDevicesSchema>

export const ModelArrayStringSchema = v.pipe(v.array(v.string()), v.description('Claim Code'))

export type ModelArrayStringSchema = v.InferOutput<typeof ModelArrayStringSchema>

export const ModelMlSchema = v.record(
  v.string(),
  v.partial(
    v.object({ int: v.pipe(v.number(), v.integer()), ple: v.pipe(v.number(), v.integer()) }),
  ),
)

export type ModelMlSchema = v.InferOutput<typeof ModelMlSchema>

export const ModelObjectDeviceIdSchema = v.object({
  device_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type ModelObjectDeviceIdSchema = v.InferOutput<typeof ModelObjectDeviceIdSchema>

export const ModelObjectEmailSchema = v.object({ email: v.pipe(v.string(), v.email()) })

export type ModelObjectEmailSchema = v.InferOutput<typeof ModelObjectEmailSchema>

export const ModelObjectMacsArrayStringSchema = v.object({ macs: v.array(v.string()) })

export type ModelObjectMacsArrayStringSchema = v.InferOutput<
  typeof ModelObjectMacsArrayStringSchema
>

export const MspSchema = v.object({
  allow_mist: v.optional(v.boolean()),
  created_time: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  logo_url: v.optional(v.pipe(v.string(), v.description('For advanced tier (uMSPs) only'))),
  name: v.optional(v.string()),
  tier: v.optional(v.picklist(['base', 'advanced']), 'base'),
  url: v.optional(v.pipe(v.string(), v.description('For advanced tier (uMSPs) only'))),
})

export type MspSchema = v.InferOutput<typeof MspSchema>

export const OrgSiteSleWanResponseSchema = v.pipe(
  v.object({
    end: v.number(),
    interval: v.pipe(v.number(), v.integer()),
    limit: v.pipe(v.number(), v.integer()),
    page: v.pipe(v.number(), v.integer()),
    results: v.pipe(
      v.array(
        v.object({
          'application-health': v.optional(v.number()),
          'gateway-health': v.optional(v.number()),
          num_clients: v.optional(v.number()),
          num_gateways: v.optional(v.number()),
          site_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.minCodePoints(1),
          ),
          'wan-link-health': v.optional(v.number()),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    start: v.number(),
    total: v.pipe(v.number(), v.integer()),
  }),
  v.description(''),
)

export type OrgSiteSleWanResponseSchema = v.InferOutput<typeof OrgSiteSleWanResponseSchema>

export const OrgSiteSleWifiResponseSchema = v.pipe(
  v.object({
    end: v.number(),
    interval: v.pipe(v.number(), v.integer()),
    limit: v.pipe(v.number(), v.integer()),
    page: v.pipe(v.number(), v.integer()),
    results: v.pipe(
      v.array(
        v.object({
          'ap-availability': v.optional(v.number()),
          'ap-health': v.optional(v.number()),
          capacity: v.optional(v.number()),
          coverage: v.optional(v.number()),
          num_aps: v.optional(v.number()),
          num_clients: v.optional(v.number()),
          roaming: v.optional(v.number()),
          site_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.minCodePoints(1),
          ),
          'successful-connect': v.optional(v.number()),
          throughput: v.optional(v.number()),
          'time-to-connect': v.optional(v.number()),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    start: v.number(),
    total: v.pipe(v.number(), v.integer()),
  }),
  v.description(''),
)

export type OrgSiteSleWifiResponseSchema = v.InferOutput<typeof OrgSiteSleWifiResponseSchema>

export const OrgSiteSleWiredResponseSchema = v.pipe(
  v.object({
    end: v.number(),
    interval: v.pipe(v.number(), v.integer()),
    limit: v.pipe(v.number(), v.integer()),
    page: v.pipe(v.number(), v.integer()),
    results: v.pipe(
      v.array(
        v.object({
          num_clients: v.optional(v.number()),
          num_switches: v.optional(v.number()),
          site_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.minCodePoints(1),
          ),
          'switch-health': v.optional(v.number()),
          'switch-stc': v.optional(v.number()),
          'switch-throughput': v.optional(v.number()),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    start: v.number(),
    total: v.pipe(v.number(), v.integer()),
  }),
  v.description(''),
)

export type OrgSiteSleWiredResponseSchema = v.InferOutput<typeof OrgSiteSleWiredResponseSchema>

export const AcctServerSchema = v.pipe(
  v.object({
    host: v.pipe(v.string(), v.description('ip / hostname of RADIUS server')),
    keywrap_enabled: v.optional(v.boolean()),
    keywrap_format: v.optional(v.string()),
    keywrap_kek: v.optional(v.string()),
    keywrap_mack: v.optional(v.string()),
    port: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 1813),
      v.description('Acct port of RADIUS server'),
    ),
    secret: v.pipe(v.string(), v.description('secret of RADIUS server')),
  }),
  v.description(''),
)

export type AcctServerSchema = v.InferOutput<typeof AcctServerSchema>

export const PrivilegesSchema = v.pipe(
  v.object({
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    msp_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('id of the MSP (if the org belongs to an MSP)'),
      ),
    ),
    msp_logo_url: v.optional(
      v.pipe(v.string(), v.description('logo of the MSP (if the MSP belongs to an Advanced tier)')),
    ),
    msp_name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('name of the MSP (if the org belongs to an MSP)'),
      ),
    ),
    msp_url: v.optional(
      v.pipe(
        v.string(),
        v.description('custom url of the MSP (if the MSP belongs to an Advanced tier)'),
      ),
    ),
    name: v.optional(
      v.pipe(v.string(), v.description('name of the org/site/MSP depending on object scope')),
    ),
    org_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('id of the org'),
      ),
    ),
    org_name: v.optional(
      v.pipe(v.string(), v.description('name of the org (for a site belonging to org)')),
    ),
    orggroup_ids: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('list of orggroup ids (if the org belongs to an MSP)'),
      ),
    ),
    role: v.pipe(
      v.picklist(['admin', 'write', 'read', 'helpdesk', 'installer']),
      v.description('access permissions'),
    ),
    scope: v.pipe(
      v.picklist(['org', 'site', 'msp', 'orggroup']),
      v.description('list of privileges the admin has on the MSP / OrgGroups / Orgs / Sites'),
    ),
    site_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('id of the site'),
      ),
    ),
    sitegroup_ids: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('list of sitegroup ids'),
      ),
    ),
    views: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Custom roles restrict Org users to specific UI views. This is useful for limiting UI access of Org users.\n\nYou can invite a new user or update existing users in your Org to this custom role. For this, specify view along with role when assigning privileges.\n\nBelow are the list of supported UI views. Note that this is UI only feature\nCustom roles restrict Org users to specific UI views. This is useful for limiting UI access of Org users.\n\nYou can invite a new user or update existing users in your Org to this custom role. For this, specify `view` along with `role` when assigning privileges.\n\nBelow are the list of supported UI views. Note that this is UI only feature\n\n| UI View | Description |\n| --- | --- |\n| `reporting` | full access to all analytics tools |\n| `marketing` | can view analytics and location maps |\n| `location` | can view and manage location maps |\n| `security` | can view and manage WLAN, rogues and authentication |\n| `switch_admin` | can view and manage Switch ports |\n| `mxedge_admin` | can view and manage Mist edges and Mist tunnels |\n| `lobby_admin` | full access to Org and Site Pre-shared keys |',
        ),
      ),
    ),
  }),
  v.description('Privilieges settings'),
)

export type PrivilegesSchema = v.InferOutput<typeof PrivilegesSchema>

export const AdminSchema = v.pipe(
  v.object({
    admin_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    email: v.pipe(v.string(), v.email()),
    enable_two_factor: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    first_name: v.pipe(
      v.string(),
      v.description('for an invite, this is the original first name used'),
    ),
    hours: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(168)), 24),
      v.description('how long the invite should be valid'),
    ),
    last_name: v.pipe(
      v.string(),
      v.description('for an invite, this is the original last name used'),
    ),
    oauth_google: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    phone: v.optional(
      v.pipe(v.string(), v.description('phone number (numbers only, including country code)')),
    ),
    phone2: v.optional(
      v.pipe(
        v.string(),
        v.description('secondary phone number (numbers only, including country code)'),
      ),
    ),
    privileges: v.optional(
      v.pipe(
        v.pipe(
          v.array(PrivilegesSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('list of privileges the admin has on the MSP / Orgs / OrgGroups'),
        v.metadata({ readOnly: true }),
      ),
    ),
    session_expiry: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    tags: v.optional(v.pipe(v.array(v.string()), v.metadata({ readOnly: true }))),
    two_factor_verified: v.optional(
      v.pipe(v.boolean(), v.description('two factor status'), v.metadata({ readOnly: true })),
    ),
    via_sso: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('Admin'),
)

export type AdminSchema = v.InferOutput<typeof AdminSchema>

export const AlarmSchema = v.pipe(
  v.object({
    ack_admin_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('UUID of the admin who acked the alarm'),
      ),
    ),
    ack_admin_name: v.optional(
      v.pipe(v.string(), v.description('Name & Email ID of the admin who acked the alarm')),
    ),
    acked: v.optional(v.pipe(v.boolean(), v.description('Whether the alarm is acked or not'))),
    acked_time: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Epoch (seconds) when the alarm was acked'),
        v.metadata({ readOnly: true }),
      ),
    ),
    aps: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'additional information: List of MACs of the APs e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
        ),
      ),
    ),
    bssids: v.optional(v.pipe(v.array(v.string()), v.description('List of BSSIDs'))),
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of incident within an alarm window'),
      v.metadata({ readOnly: true }),
    ),
    gateways: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'additional information: List of MACs of the gateways e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
        ),
      ),
    ),
    group: v.pipe(v.string(), v.description('Group of the alarm')),
    hostnames: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'additional information: List of Hostnames of the devices (AP/Switch/Gateway)',
        ),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('UUID of the alarm'),
      v.metadata({ readOnly: true }),
    ),
    last_seen: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Epoch (seconds) of the last incident/alarm within an alarm window'),
    ),
    note: v.optional(v.pipe(v.string(), v.description('Text describing the alarm'))),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('UUID of the org'),
      ),
    ),
    severity: v.pipe(v.string(), v.description('Severity of the alarm')),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('UUID of the site'),
        v.metadata({ readOnly: true }),
      ),
    ),
    ssids: v.optional(v.pipe(v.array(v.string()), v.description('List of SSIDs'))),
    switches: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'additional information: List of MACs of the switches e.g. [“ffeeddccbbaa”, “ffeeddccbbab”]',
        ),
      ),
    ),
    timestamp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Epoch (seconds) of the first incident/alarm'),
      v.metadata({ readOnly: true }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Key-name of the alarm type'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('additional information per alarm type    '),
)

export type AlarmSchema = v.InferOutput<typeof AlarmSchema>

export const DeliverySchema = v.pipe(
  v.object({
    additional_emails: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('List of additional email string to deliver the alarms via emails'),
      ),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether to enable the alarm delivery via emails or not'),
    ),
    to_org_admins: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether to deliver the alarms via emails to Org admins or not'),
      ),
    ),
    to_site_admins: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether to deliver the alarms via emails to Site admins or not'),
      ),
    ),
  }),
  v.description('Delivery object to configure the alarm delivery'),
)

export type DeliverySchema = v.InferOutput<typeof DeliverySchema>

export const AlarmtemplateSchema = v.pipe(
  v.object({
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    delivery: DeliverySchema,
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.optional(v.pipe(v.string(), v.description('Some string to name the alarm template'))),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    rules: v.pipe(
      v.record(v.string(), v.partial(v.object({ delivery: DeliverySchema, enabled: v.boolean() }))),
      v.description(
        'Alarm Rules object to configure the individual alarm keys/types. Property key is the alarm name.',
      ),
    ),
  }),
  v.description('Alarm Template'),
)

export type AlarmtemplateSchema = v.InferOutput<typeof AlarmtemplateSchema>

export const AnomalySchema = v.pipe(
  v.object({
    events: v.pipe(
      v.array(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
      v.metadata({ readOnly: true }),
    ),
    since: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    sle_baseline: v.pipe(v.number(), v.metadata({ readOnly: true })),
    sle_deviation: v.pipe(v.number(), v.metadata({ readOnly: true })),
    timestamp: v.pipe(v.number(), v.metadata({ readOnly: true })),
  }),
  v.description('Anomaly'),
)

export type AnomalySchema = v.InferOutput<typeof AnomalySchema>

export const ApAeroscoutSchema = v.pipe(
  v.object({
    enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to enable aeroscout config'),
    ),
    host: v.optional(
      v.pipe(v.nullable(v.string()), v.description('required if enabled, aeroscout server host')),
    ),
    locate_connected: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'whether to enable the feature to allow wireless clients data received and sent to AES server for location calculation',
        ),
      ),
    ),
  }),
  v.description('Aeroscout AP settings'),
)

export type ApAeroscoutSchema = v.InferOutput<typeof ApAeroscoutSchema>

export const ApBleSchema = v.pipe(
  v.object({
    beacon_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description('whether Mist beacons is enabled'),
    ),
    beacon_rate: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'required if `beacon_rate_mode`==`custom`, 1-10, in number-beacons-per-second',
        ),
      ),
    ),
    beacon_rate_mode: v.optional(v.picklist(['default', 'custom']), 'default'),
    beam_disabled: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description(
          'list of AP BLE location beam numbers (1-8) which should be disabled at the AP and not transmit location information (where beam 1 is oriented at the top the AP, growing counter-clock-wise, with 9 being the omni BLE beam)',
        ),
      ),
    ),
    eddystone_uid_adv_power: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-100), v.maxValue(20)),
        v.description('advertised TX Power, -100 to 20 (dBm), omit this attribute to use default'),
      ),
    ),
    eddystone_uid_beams: v.optional(v.string()),
    eddystone_uid_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('only if `beacon_enabled`==`false`, Whether Eddystone-UID beacon is enabled'),
      ),
    ),
    eddystone_uid_freq_msec: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Frequency (msec) of data emmit by Eddystone-UID beacon'),
      ),
    ),
    eddystone_uid_instance: v.optional(
      v.pipe(v.string(), v.description('Eddystone-UID instance for the device')),
    ),
    eddystone_uid_namespace: v.optional(
      v.pipe(v.string(), v.description('Eddystone-UID namespace')),
    ),
    eddystone_url_adv_power: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('advertised TX Power, -100 to 20 (dBm), omit this attribute to use default'),
      ),
    ),
    eddystone_url_beams: v.optional(v.string()),
    eddystone_url_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('only if `beacon_enabled`==`false`, Whether Eddystone-URL beacon is enabled'),
      ),
    ),
    eddystone_url_freq_msec: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Frequency (msec) of data emmit by Eddystone-UID beacon'),
      ),
    ),
    eddystone_url_url: v.optional(
      v.pipe(v.string(), v.description('URL pointed by Eddystone-URL beacon')),
    ),
    ibeacon_adv_power: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-100), v.maxValue(20)),
        v.description('advertised TX Power, -100 to 20 (dBm), omit this attribute to use default'),
      ),
    ),
    ibeacon_beams: v.optional(v.string()),
    ibeacon_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('can be enabled if `beacon_enabled`==`true`, whether to send iBeacon'),
    ),
    ibeacon_freq_msec: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Frequency (msec) of data emmit for iBeacon'),
      ),
    ),
    ibeacon_major: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Major number for iBeacon')),
    ),
    ibeacon_minor: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Minor number for iBeacon')),
    ),
    ibeacon_uuid: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('optional, if not specified, the same UUID as the beacon will be used'),
      ),
    ),
    power: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)), 9),
      v.description('required if `power_mode`==`custom`'),
    ),
    power_mode: v.optional(v.pipe(v.string(), v.description('default / custom'))),
  }),
  v.description('BLE AP settings'),
)

export type ApBleSchema = v.InferOutput<typeof ApBleSchema>

export const ApClientBridgeSchema = v.pipe(
  v.partial(
    v.object({
      auth: v.object({
        psk: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        type: v.pipe(
          v.optional(v.picklist(['open', 'psk']), 'psk'),
          v.description('wpa2-AES/CCMPp is assumed when `type`==`psk`'),
        ),
      }),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'when acted as client bridge:\n* only 5G radio can be used\n* will not serve as AP on any radios',
        ),
      ),
      ssid: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  ),
  v.description(''),
)

export type ApClientBridgeSchema = v.InferOutput<typeof ApClientBridgeSchema>

export const ApIotOutputSchema = v.pipe(
  v.object({
    enabled: v.pipe(v.optional(v.boolean(), false), v.description('whether to enable a pin')),
    name: v.optional(v.pipe(v.string(), v.description('optional; descriptive pin name'))),
    output: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'whether the pin is configured as an output. DO and A1-A4 can be repurposed by changing',
        ),
      ),
    ),
    pullup: v.optional(
      v.pipe(
        v.picklist(['internal', 'external', 'none']),
        v.description('the type of pull-up the pin uses (internal, external, none), default none'),
      ),
    ),
    value: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('output pin signal level, default 0')),
    ),
  }),
  v.description('IoT output AP settings'),
)

export type ApIotOutputSchema = v.InferOutput<typeof ApIotOutputSchema>

export const ApIotInputSchema = v.pipe(
  v.object({
    enabled: v.pipe(v.optional(v.boolean(), false), v.description('whether to enable a pin')),
    name: v.optional(v.pipe(v.string(), v.description('optional; descriptive pin name'))),
    pullup: v.optional(
      v.pipe(
        v.picklist(['internal', 'external', 'none']),
        v.description('the type of pull-up the pin uses (internal, external, none), default none'),
      ),
    ),
  }),
  v.description('IoT Input AP settings'),
)

export type ApIotInputSchema = v.InferOutput<typeof ApIotInputSchema>

export const ApIotSchema = v.pipe(
  v.partial(
    v.object({
      A1: ApIotOutputSchema,
      A2: ApIotOutputSchema,
      A3: ApIotOutputSchema,
      A4: ApIotOutputSchema,
      DI1: ApIotInputSchema,
      DI2: ApIotInputSchema,
      DO: ApIotOutputSchema,
    }),
  ),
  v.description('IoT AP settings'),
)

export type ApIotSchema = v.InferOutput<typeof ApIotSchema>

export const ApIpSchema = v.pipe(
  v.object({
    dns: v.optional(v.pipe(v.array(v.string()), v.description('if `type`==`static`'))),
    dns_suffix: v.optional(
      v.pipe(v.array(v.string()), v.description('required if `type`==`static`')),
    ),
    gateway: v.optional(
      v.pipe(v.pipe(v.string(), v.ipv4()), v.description('required if `type`==`static`')),
    ),
    gateway6: v.optional(v.pipe(v.string(), v.ipv6())),
    ip: v.optional(
      v.pipe(v.pipe(v.string(), v.ipv4()), v.description('required if `type`==`static`')),
    ),
    ip6: v.optional(v.pipe(v.string(), v.ipv6())),
    mtu: v.optional(v.pipe(v.number(), v.integer())),
    netmask: v.optional(
      v.pipe(v.pipe(v.string(), v.ipv4()), v.description('required if `type`==`static`')),
    ),
    netmask6: v.optional(v.pipe(v.string(), v.ipv6())),
    type: v.optional(
      v.pipe(v.picklist(['static', 'dhcp']), v.description('static / dhcp (default)')),
    ),
    type6: v.optional(v.picklist(['static', 'dhcp'])),
    vlan_id: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 1),
      v.description('management vlan id, default is 1 (untagged)'),
    ),
  }),
  v.description('IP AP settings'),
)

export type ApIpSchema = v.InferOutput<typeof ApIpSchema>

export const ApLedSchema = v.pipe(
  v.partial(v.object({ brightness: v.pipe(v.number(), v.integer()), enabled: v.boolean() })),
  v.description('LED AP settings'),
)

export type ApLedSchema = v.InferOutput<typeof ApLedSchema>

export const ApMeshSchema = v.pipe(
  v.object({
    enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether mesh is enabled on this AP'),
    ),
    group: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'mesh group, base AP(s) will only allow remote AP(s) in the same mesh group to join, 1-9, optional',
        ),
      ),
    ),
    role: v.optional(v.pipe(v.picklist(['base', 'remote']), v.description('base / remote'))),
  }),
  v.description('Mesh AP settings'),
)

export type ApMeshSchema = v.InferOutput<typeof ApMeshSchema>

export const AuthServerSchema = v.pipe(
  v.object({
    host: v.pipe(v.string(), v.description('ip / hostname of RADIUS server')),
    keywrap_enabled: v.optional(v.boolean()),
    keywrap_format: v.optional(v.string()),
    keywrap_kek: v.optional(v.string()),
    keywrap_mack: v.optional(v.string()),
    port: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 1812),
      v.description('Auth port of RADIUS server'),
    ),
    secret: v.pipe(v.string(), v.description('secret of RADIUS server')),
  }),
  v.description('Authentication Server'),
)

export type AuthServerSchema = v.InferOutput<typeof AuthServerSchema>

export const JunosRadiusConfigSchema = v.pipe(
  v.object({
    acct_interim_interval: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)), 0),
      v.description(
        'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
      ),
    ),
    acct_servers: v.optional(
      v.pipe(
        v.array(AcctServerSchema),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    auth_servers: v.optional(
      v.pipe(
        v.array(AuthServerSchema),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    auth_servers_retries: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 3),
      v.description('radius auth session retries'),
    ),
    auth_servers_timeout: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 5),
      v.description('radius auth session timeout'),
    ),
    coa_enabled: v.optional(v.boolean(), false),
    coa_port: v.optional(v.pipe(v.number(), v.integer()), 3799),
    network: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "use `network`or `source_ip`\nwhich network the RADIUS server resides, if there's static IP for this network, we'd use it as source-ip",
        ),
      ),
    ),
    source_ip: v.optional(v.pipe(v.string(), v.description('use `network`or `source_ip`'))),
  }),
  v.description('Junos Radius config'),
)

export type JunosRadiusConfigSchema = v.InferOutput<typeof JunosRadiusConfigSchema>

export const RadsecSchema = v.pipe(
  v.object({
    enabled: v.optional(v.boolean()),
    idle_timeout: v.optional(v.pipe(v.number(), v.integer())),
    mxcluster_ids: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'To use Org mxedges when this WLAN does not use mxtunnel, specify their mxcluster_ids.\nOrg mxedge(s) identified by mxcluster_ids',
        ),
      ),
    ),
    server_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'name of the server to verify (against the cacerts in Org Setting). Only if not Mist Edge.',
        ),
      ),
    ),
    servers: v.optional(
      v.pipe(
        v.pipe(
          v.array(v.partial(v.object({ host: v.string(), port: v.pipe(v.number(), v.integer()) }))),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('List of Radsec Servers. Only if not Mist Edge.'),
      ),
    ),
    use_mxedge: v.optional(v.pipe(v.boolean(), v.description('use mxedge(s) as radsecproxy'))),
    use_site_mxedge: v.pipe(
      v.optional(v.boolean(), false),
      v.description('To use Site mxedges when this WLAN does not use mxtunnel'),
    ),
  }),
  v.description('Radsec settings'),
)

export type RadsecSchema = v.InferOutput<typeof RadsecSchema>

export const ApPortConfigSchema = v.pipe(
  v.object({
    additional_vlan_ids: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('additional VLAN IDs, only valid in mesh base mode'),
      ),
    ),
    disabled: v.optional(v.boolean()),
    dynamic_vlan: v.optional(
      v.pipe(
        v.partial(
          v.object({
            default_vlan_id: v.pipe(v.number(), v.integer()),
            enabled: v.boolean(),
            type: v.string(),
            vlans: v.record(v.string(), v.string()),
          }),
        ),
        v.description('optional dynamic vlan'),
      ),
    ),
    enable_mac_auth: v.optional(v.pipe(v.boolean(), v.description(''))),
    forwarding: v.optional(
      v.picklist(['all', 'limited', 'wxtunnel', 'mxtunnel', 'site_mxedge']),
      'all',
    ),
    mx_tunnel_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('if `forwarding`==`mxtunnel`, vlan_ids comes from mxtunnel'),
      ),
    ),
    mxtunnel_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'if `forwarding`==`site_mxedge`, vlan_ids comes from site_mxedge (`mxtunnels` under site setting)',
        ),
      ),
    ),
    port_auth: v.pipe(
      v.optional(v.picklist(['none', 'dot1x']), 'none'),
      v.description('When doing port auth'),
    ),
    port_vlan_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('if `forwrding`==`limited`')),
    ),
    radius_config: v.optional(JunosRadiusConfigSchema),
    radsec: v.optional(RadsecSchema),
    vlan_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'optional to specify the vlan id for a tunnel if forwarding is for `wxtunnel`, `mxtunnel` or `site_mxedge`.\n* if vlan_id is not specified then it will use first one in vlan_ids[] of the mxtunnel.\n* if forwarding == site_mxedge, vlan_ids comes from site_mxedge (`mxtunnels` under site setting)',
        ),
      ),
    ),
    vland_ids: v.optional(
      v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('if `forwrding`==`limited`')),
    ),
    wxtunnel_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'if `forwarding`==`wxtunnel`, the port is bridged to the vlan of the session',
        ),
      ),
    ),
    wxtunnel_remote_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'if `forwarding`==`wxtunnel`, the port is bridged to the vlan of the session',
        ),
      ),
    ),
  }),
  v.description(''),
)

export type ApPortConfigSchema = v.InferOutput<typeof ApPortConfigSchema>

export const ApRadioBandSchema = v.pipe(
  v.object({
    allow_rrm_disable: v.optional(v.boolean()),
    ant_gain: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    antenna_mode: v.optional(v.picklist(['default', '1x1', '2x2', '3x3', '4x4']), 'default'),
    bandwidth: v.optional(
      v.pipe(
        v.union([v.literal(20), v.literal(40), v.literal(80)]),
        v.description(
          'channel width for the band, 20 / 40 / 80 / 160, 80 is only applicable for band_5 and 160 is only for band_6, ignored if channel is 0',
        ),
      ),
    ),
    channel: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('For Device. (primary) channel for the band, 0 means using the Site Setting'),
      ),
    ),
    channels: v.optional(
      v.pipe(
        v.nullable(v.array(v.pipe(v.number(), v.integer()))),
        v.description('For RFTemplates. List of channels, null or empty array means auto'),
      ),
    ),
    disabled: v.optional(v.pipe(v.boolean(), v.description('whether to disable the radio'))),
    power: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('TX power of the radio. For Devices, 0 mean using the Site Setting'),
      ),
    ),
    power_max: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'when power=0, max tx power to use, HW-specific values will be used if not set',
        ),
      ),
    ),
    power_min: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'when power=0, min tx power to use, HW-specific values will be used if not set',
        ),
      ),
    ),
    preamble: v.optional(v.picklist(['short', 'long', 'auto']), 'short'),
    usage: v.pipe(
      v.optional(v.picklist(['24', '5', 'rrm']), '24'),
      v.description('for band_24 radio'),
    ),
  }),
  v.description('Radio Band AP settings'),
)

export type ApRadioBandSchema = v.InferOutput<typeof ApRadioBandSchema>

export const ApRadioSchema = v.pipe(
  v.object({
    allow_rrm_disable: v.optional(v.boolean(), false),
    ant_gain_24: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('antenna gain for 2.4G - for models with external antenna only'),
      ),
    ),
    ant_gain_5: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('antenna gain for 5G - for models with external antenna only'),
      ),
    ),
    ant_gain_6: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('antenna gain for 6G - for models with external antenna only'),
      ),
    ),
    antenna_mode: v.optional(v.picklist(['default', '1x1', '2x2', '3x3', '4x4']), 'default'),
    band_24: v.optional(ApRadioBandSchema),
    band_24_usage: v.pipe(
      v.optional(v.picklist(['24', '5', 'auto']), '24'),
      v.description(
        'if `band_24_usage`==`5`, by default, band_5 properties is used, if specific channel/bandwidth/power/... is desired, use the "band_5_on_24_radio"',
      ),
    ),
    band_5: v.optional(ApRadioBandSchema),
    band_5_on_24_radio: v.optional(ApRadioBandSchema),
    band_6: v.optional(ApRadioBandSchema),
    scanning_enabled: v.optional(
      v.pipe(v.boolean(), v.description('whether scanning radio is enabled')),
    ),
  }),
  v.description('Radio AP settings'),
)

export type ApRadioSchema = v.InferOutput<typeof ApRadioSchema>

export const ApSwitchSettingSchema = v.partial(
  v.object({
    additional_vlan_ids: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('additional VLAN IDs, only valid in mesh base mode'),
    ),
    enable_vlan: v.boolean(),
    port_vlan_id: v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.string()]),
      v.description('native VLAN id, optional'),
    ),
    vlan_ids: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('list of VLAN ids this'),
    ),
  }),
)

export type ApSwitchSettingSchema = v.InferOutput<typeof ApSwitchSettingSchema>

export const ApSwitchSchema = v.pipe(
  v.object({
    enabled: v.optional(v.boolean(), false),
    eth0: v.optional(ApSwitchSettingSchema),
    eth1: v.optional(ApSwitchSettingSchema),
    eth2: v.optional(ApSwitchSettingSchema),
    eth3: v.optional(ApSwitchSettingSchema),
    module: v.optional(ApSwitchSettingSchema),
    wds: v.optional(ApSwitchSettingSchema),
  }),
  v.description('for people who want to fully control the vlans (advanced)'),
  v.metadata({ deprecated: true }),
)

export type ApSwitchSchema = v.InferOutput<typeof ApSwitchSchema>

export const ApUsbSchema = v.pipe(
  v.object({
    cacert: v.optional(v.pipe(v.nullable(v.string()), v.description('only if `type`==`imagotag`'))),
    channel: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'only if `type`==`imagotag`\nchannel selection, not needed by default, required for manual channel override only',
        ),
      ),
    ),
    enabled: v.optional(v.pipe(v.boolean(), v.description('whether to enable any usb config'))),
    host: v.optional(v.pipe(v.string(), v.description('only if `type`==`imagotag`'))),
    port: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.description('only if `type`==`imagotag`'),
    ),
    type: v.optional(
      v.pipe(v.picklist(['imagotag', 'solum', 'hanshow']), v.description('usb config type')),
    ),
    verify_cert: v.optional(
      v.pipe(
        v.boolean(),
        v.description('only if `type`==`imagotag`, whether to turn on SSL verification'),
      ),
    ),
    vlan_id: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 1),
      v.description('only if `type`==`solum` or `type`==`hanshow`'),
    ),
  }),
  v.description('USB AP settings'),
)

export type ApUsbSchema = v.InferOutput<typeof ApUsbSchema>

export const ApitokenSchema = v.pipe(
  v.partial(
    v.object({
      created_by: v.pipe(
        v.nullable(v.string()),
        v.description(
          'for Org token only. email of the token creator / null if creator is deleted',
        ),
      ),
      created_time: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      key: v.pipe(v.string(), v.metadata({ readOnly: true })),
      last_used: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('name of the token')),
      org_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      privileges: v.pipe(
        v.pipe(
          v.array(PrivilegesSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('list of privileges the token has on the orgs/sites'),
      ),
    }),
  ),
  v.description('API Token'),
)

export type ApitokenSchema = v.InferOutput<typeof ApitokenSchema>

export const AptemplateSchema = v.pipe(
  v.object({
    ap_matching: v.partial(
      v.object({
        enabled: v.boolean(),
        rules: v.pipe(
          v.array(
            v.partial(
              v.object({
                match_model: v.pipe(v.string(), v.minCodePoints(1)),
                name: v.pipe(v.string(), v.minCodePoints(1)),
                port_config: v.pipe(
                  v.record(v.string(), ApPortConfigSchema),
                  v.description('The property key is the interface(s) name (e.g. "eth1,eth2")'),
                ),
              }),
            ),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    wifi: v.optional(
      v.object({
        cisco_enabled: v.optional(v.boolean()),
        disable_11k: v.optional(v.boolean(), false),
        disable_radios_when_power_constrained: v.optional(v.boolean()),
        enable_arp_spoof: v.optional(v.boolean()),
        enable_shared_radio_scanning: v.optional(v.boolean(), false),
        enabled: v.optional(v.boolean(), true),
        locate_connected: v.optional(v.boolean(), false),
        locate_unconnected: v.optional(v.boolean(), false),
        mesh_allow_dfs: v.optional(v.boolean(), false),
        mesh_enable_crm: v.optional(v.boolean()),
        mesh_enabled: v.optional(v.boolean()),
        proxy_arp: v.optional(v.boolean(), false),
      }),
    ),
  }),
  v.description(''),
)

export type AptemplateSchema = v.InferOutput<typeof AptemplateSchema>

export const AssetSchema = v.pipe(
  v.object({
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    mac: v.pipe(v.string(), v.description('bluetooth MAC')),
    map_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.description('name / label of the device')),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    tag_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  }),
  v.description('Asset'),
)

export type AssetSchema = v.InferOutput<typeof AssetSchema>

export const AssetFilterSchema = v.pipe(
  v.object({
    ap_mac: v.optional(v.string()),
    beam: v.optional(v.pipe(v.number(), v.integer())),
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    disasbled: v.optional(
      v.pipe(v.boolean(), v.description('whether the asset filter is disabled')),
    ),
    eddystone_uid_namespace: v.optional(
      v.pipe(
        v.string(),
        v.description('eddystone uid namespace used to filter assets'),
        v.metadata({ examples: ['2818e3868dec25629ede'] }),
      ),
    ),
    eddystone_url: v.optional(
      v.pipe(
        v.string(),
        v.description('eddystone url used to filter assets'),
        v.metadata({ examples: ['https://www.abc.com'] }),
      ),
    ),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    ibeacon_major: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ibeacon major value used to filter assets'),
        v.metadata({ examples: [13] }),
      ),
    ),
    ibeacon_uuid: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('ibeacon uuid used to filter assets'),
        v.metadata({ examples: ['f3f17139-704a-f03a-2786-0400279e37c3'] }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    mfg_company_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ble manufacturing-specific company-id used to filter assets'),
        v.metadata({ examples: [935] }),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.metadata({ examples: ['Visitor Tags'] })),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    rssi: v.optional(v.pipe(v.number(), v.integer())),
    service_uuid: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('ble service data uuid used to filter assets'),
        v.metadata({ examples: ['0000fe6a-0000-1000-8000-0030459b3cfb'] }),
      ),
    ),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('Asset Filter'),
)

export type AssetFilterSchema = v.InferOutput<typeof AssetFilterSchema>

export const AutoPreemptionSchema = v.pipe(
  v.object({
    day_of_week: v.optional(v.picklist(['any', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'])),
    enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether auto preemption should happen'),
    ),
    time_of_day: v.pipe(
      v.optional(v.string(), 'any'),
      v.description('any / HH:MM (24-hour format)'),
    ),
  }),
  v.description('schedule to preempt ap’s which are not connected to preferred peer'),
)

export type AutoPreemptionSchema = v.InferOutput<typeof AutoPreemptionSchema>

export const BeaconSchema = v.pipe(
  v.object({
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    eddystone_instance: v.optional(
      v.pipe(v.string(), v.description('Eddystone-UID instance (6 bytes) in hexstring format')),
    ),
    eddystone_namespace: v.optional(
      v.pipe(v.string(), v.description('Eddystone-UID namespace (10 bytes) in hexstring format')),
    ),
    eddystone_url: v.optional(v.pipe(v.string(), v.description('Eddystone-URL url'))),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    ibeacon_major: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('bluetooth tag major')),
    ),
    ibeacon_minor: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('bluetooth tag minor')),
    ),
    ibeacon_uuid: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('bluetooth tag UUID'),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    mac: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'optiona, MAC of the beacon, currently used only to identify battery voltage',
        ),
      ),
    ),
    map_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('map where the device belongs to'),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.optional(v.pipe(v.string(), v.description('name / label of the device'))),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    power: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(-12), v.maxValue(100)), -12),
      v.description('in dBm'),
    ),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    type: v.optional(v.picklist(['ibeacon', 'eddystone-uid', 'eddystone-url']), 'eddystone-uid'),
    x: v.optional(v.pipe(v.number(), v.description('x in pixel'))),
    y: v.optional(v.pipe(v.number(), v.description('y in pixel'))),
  }),
  v.description('Beacon'),
)

export type BeaconSchema = v.InferOutput<typeof BeaconSchema>

export const CaptureSchema = v.pipe(
  v.union([
    v.pipe(
      v.object({
        ap_mac: v.optional(v.nullable(v.string())),
        client_mac: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('client mac, required if `type`==`client`; optional otherwise'),
          ),
        ),
        duration: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(86400)), 600),
          v.description('duration of the capture, in seconds'),
        ),
        includes_mcast: v.optional(v.boolean()),
        max_pkt_len: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(2048)), 128),
        num_packets: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1024),
          v.description(
            'number of packets to capture, 0 for unlimited, default is 1024 for client-capture',
          ),
        ),
        ssid: v.optional(v.pipe(v.nullable(v.string()), v.description('optional filter by ssid'))),
        type: v.pipe(v.optional(v.literal('client'), 'client'), v.description('client')),
      }),
      v.description('Initiate a Client Packet Capture'),
    ),
    v.pipe(
      v.object({
        ap_mac: v.optional(v.nullable(v.string())),
        client_mac: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('client mac, required if `type`==`client`; optional otherwise'),
          ),
        ),
        duration: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(86400)), 600),
          v.description('duration of the capture, in seconds'),
        ),
        includes_mcast: v.optional(v.boolean()),
        max_pkt_len: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(2048)), 128),
        num_packets: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 100),
          v.description('number of packets to capture, 0 for unlimited'),
        ),
        ssid: v.optional(v.pipe(v.nullable(v.string()), v.description('optional filter by ssid'))),
        type: v.pipe(v.optional(v.literal('new_assoc'), 'new_assoc'), v.description('new-assoc')),
      }),
      v.description('Initiate a packet Capture for New Wireless Client Associations'),
    ),
    v.pipe(
      v.object({
        ap_mac: v.optional(v.nullable(v.string())),
        duration: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(86400)), 600),
          v.description('duration of the capture, in seconds'),
        ),
        format: v.pipe(
          v.optional(v.picklist(['pcap', 'string']), 'pcap'),
          v.description('pcap format'),
        ),
        max_pkt_len: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(2048)), 128),
          v.description('max_len of each packet to capture'),
        ),
        num_packets: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1024),
          v.description('number of packets to capture, 0 for unlimited'),
        ),
        tcpdump_expression: v.optional(v.pipe(v.string(), v.description('tcpdump expression'))),
        type: v.pipe(v.optional(v.literal('wired'), 'wired'), v.description('wired')),
      }),
      v.description('Initiate a Wired Packet Capture'),
    ),
    v.pipe(
      v.object({
        ap_mac: v.optional(v.nullable(v.string())),
        band: v.optional(v.picklist(['24', '5', '6', '24,5,6']), '24'),
        duration: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(86400)), 600),
          v.description('duration of the cpture, in seconds'),
        ),
        format: v.pipe(
          v.optional(v.picklist(['pcap', 'string']), 'pcap'),
          v.description('pcap format'),
        ),
        max_pkt_len: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(2048)), 128),
          v.description('max_len of each packet to capture'),
        ),
        num_packets: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1024),
          v.description('number of packets to capture, 0 for unlimited'),
        ),
        ssid: v.optional(v.string()),
        type: v.pipe(v.optional(v.literal('wlan'), 'wlan'), v.description('wlan')),
        wlan_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('WLAN ID'),
          ),
        ),
      }),
      v.description('Initiate a WLAN Packet Capture'),
    ),
    v.pipe(
      v.object({
        ap_mac: v.optional(v.nullable(v.string())),
        band: v.pipe(
          v.optional(v.picklist(['24', '5', '6', '24,5,6']), '24'),
          v.description('only used for radiotap'),
        ),
        client_mac: v.optional(v.nullable(v.string())),
        duration: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(86400)), 600),
          v.description('duration of the cpture, in seconds'),
        ),
        format: v.optional(v.picklist(['pcap', 'stream']), 'pcap'),
        max_pkt_len: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(2048)), 128),
          v.description('max_len of each packet to capture'),
        ),
        num_packets: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 1024),
          v.description('number of packets to capture, 0 for unlimited'),
        ),
        radiotap_tcpdump_expression: v.optional(
          v.pipe(
            v.string(),
            v.description('tcpdump expression for radiotap interface (802.11 + radio headers)'),
          ),
        ),
        ssid: v.optional(v.nullable(v.string())),
        tcpdump_expression: v.optional(
          v.pipe(v.string(), v.description('tcpdump expression common for wired,radiotap')),
        ),
        type: v.pipe(
          v.optional(v.literal('radiotap,wired'), 'radiotap,wired'),
          v.description('radiotap,wired'),
          v.metadata({ examples: ['radiotap,wired'] }),
        ),
        wired_tcpdump_expression: v.optional(
          v.pipe(v.string(), v.description('tcpdump expression for wired')),
        ),
        wireless_tcpdump_expression: v.optional(
          v.pipe(v.string(), v.description('tcpdump expression for radiotap interface (802.11)')),
        ),
        wlan_id: v.optional(
          v.pipe(v.string(), v.description('wlan id associated with the respective ssid.')),
        ),
      }),
      v.description('Initiate a Radiotap Packet Capture and Wired Packet Capture'),
    ),
    v.pipe(
      v.object({
        ap_mac: v.optional(v.nullable(v.string())),
        band: v.optional(v.picklist(['24', '5', '6', '24,5,6']), '24'),
        client_mac: v.optional(v.nullable(v.string())),
        duration: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(86400)), 600),
          v.description('duration of the cpture, in seconds'),
        ),
        format: v.optional(v.picklist(['pcap', 'stream']), 'pcap'),
        max_pkt_len: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(2048)), 128),
          v.description('max_len of each packet to capture'),
        ),
        num_packets: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 1024),
          v.description('number of packets to capture, 0 for unlimited'),
        ),
        ssid: v.optional(v.string()),
        tcpdump_expression: v.optional(
          v.pipe(v.string(), v.description('tcpdump expression specific to radiotap')),
        ),
        type: v.pipe(
          v.optional(v.literal('radiotap'), 'radiotap'),
          v.description('radiotap'),
          v.metadata({ examples: ['radiotap'] }),
        ),
        wlan_id: v.optional(
          v.pipe(v.string(), v.description('wlan id associated with the respective ssid.')),
        ),
      }),
      v.description('Initiate a Radiotap Packet Capture'),
    ),
    v.object({
      duration: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(86400)), 600),
        v.description('duration of the cpture, in seconds'),
        v.metadata({ examples: [600] }),
      ),
      format: v.pipe(
        v.optional(v.picklist(['stream', 'pcap']), 'pcap'),
        v.metadata({ examples: ['stream'] }),
      ),
      gateways: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.partial(
              v.object({
                ports: v.pipe(
                  v.record(
                    v.string(),
                    v.partial(
                      v.object({
                        tcpdump_expression: v.pipe(
                          v.string(),
                          v.description('tcpdump expression per port'),
                        ),
                      }),
                    ),
                  ),
                  v.description('Property key is the port ID'),
                ),
              }),
            ),
          ),
          v.description('List of SSRs. Property key is the SSR MAC'),
        ),
      ),
      max_pkt_len: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2048)), 128),
        v.description('max_len of each packet to capture'),
        v.metadata({ examples: [1500] }),
      ),
      num_packets: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 1024),
        v.description('number of packets to capture, 0 for unlimited'),
      ),
      type: v.pipe(
        v.optional(v.literal('gateway'), 'gateway'),
        v.metadata({ examples: ['gateway'] }),
      ),
    }),
    v.object({
      ap_mac: v.optional(v.pipe(v.nullable(v.string()), v.description('filter by ap_mac'))),
      band: v.pipe(
        v.optional(v.picklist(['24', '5', '6']), '24'),
        v.description('Only Single value allowed'),
      ),
      channel: v.optional(
        v.pipe(
          v.string(),
          v.description('specify the channel value where scan PCAP has to be started'),
        ),
      ),
      client_mac: v.optional(v.pipe(v.string(), v.description('filter by client mac'))),
      duration: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(86400)), 600),
        v.description('duration of the capture, in seconds'),
      ),
      format: v.optional(v.picklist(['pcap', 'stream']), 'pcap'),
      max_pkt_len: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(128), v.maxValue(2048)), 512),
        v.description('max_len of each packet to capture'),
      ),
      num_packets: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 1024),
        v.description('number of packets to capture, 0 for unlimited'),
      ),
      tcpdump_expression: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'tcpdump expression, port specific if specified under ports dict, otherwise applicable across ports if specified at top level of payload. Port specific value overrides top level value when both exist.',
          ),
        ),
      ),
      type: v.optional(v.string(), 'scan'),
      width: v.optional(
        v.pipe(
          v.string(),
          v.description('specify the bandwidth value with respect to the channel.'),
        ),
      ),
    }),
    v.object({
      duration: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(86400)), 600),
        v.description('duration of the capture, in seconds'),
      ),
      format: v.optional(v.picklist(['pcap', 'stream']), 'pcap'),
      max_pkt_len: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(128), v.maxValue(2048)), 512),
        v.description('max_len of each packet to capture'),
      ),
      num_packets: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 1024),
        v.description('number of packets to capture, 0 for unlimited'),
      ),
      switches: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.partial(
              v.object({
                ports: v.pipe(
                  v.record(v.string(), v.nullable(v.object({}))),
                  v.description('Property key is the interface name'),
                ),
              }),
            ),
          ),
          v.description('Property key is the switch mac'),
        ),
      ),
      tcpdump_expression: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'tcpdump expression, port specific if specified under ports dict, otherwise applicable across ports if specified at top level of payload. Port specific value overrides top level value when both exist.',
          ),
        ),
      ),
      type: v.optional(v.literal('switch')),
    }),
  ]),
  v.description(''),
)

export type CaptureSchema = v.InferOutput<typeof CaptureSchema>

export const CoaServerSchema = v.pipe(
  v.object({
    disable_event_timestamp_check: v.boolean(),
    enabled: v.boolean(),
    ip: v.pipe(v.string(), v.ipv4()),
    port: v.string(),
    secret: v.string(),
  }),
  v.description('CoA Server'),
)

export type CoaServerSchema = v.InferOutput<typeof CoaServerSchema>

export const ConstDeviceApSchema = v.pipe(
  v.partial(
    v.object({
      ap_type: v.string(),
      band24: v.partial(
        v.object({
          max_clients: v.pipe(v.number(), v.integer()),
          max_power: v.pipe(v.number(), v.integer()),
          min_power: v.pipe(v.number(), v.integer()),
        }),
      ),
      band5: v.partial(
        v.object({
          max_clients: v.pipe(v.number(), v.integer()),
          max_power: v.pipe(v.number(), v.integer()),
          min_power: v.pipe(v.number(), v.integer()),
        }),
      ),
      band6: v.partial(
        v.object({
          max_clients: v.pipe(v.number(), v.integer()),
          max_power: v.pipe(v.number(), v.integer()),
          min_power: v.pipe(v.number(), v.integer()),
        }),
      ),
      ce_dfs_ok: v.boolean(),
      cisco_pace: v.boolean(),
      description: v.string(),
      disallowed_channels: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.record(v.string(), v.array(v.pipe(v.number(), v.integer()))),
            v.description('Property key is the RF band (e.g. "band5")'),
          ),
        ),
        v.description('Property key is a list of country codes (e.g. "GB, DE")'),
      ),
      display: v.string(),
      extio: v.pipe(
        v.record(
          v.string(),
          v.partial(
            v.object({
              default_dir: v.picklist(['IN', 'OUT']),
              input: v.boolean(),
              output: v.boolean(),
            }),
          ),
        ),
        v.description('Property key is the GPIO port name (e.g. "D0", "A1")'),
      ),
      fcc_dfs_ok: v.boolean(),
      has_11ax: v.boolean(),
      has_compass: v.boolean(),
      has_ext_ant: v.boolean(),
      has_extio: v.boolean(),
      has_height: v.boolean(),
      has_module_port: v.boolean(),
      has_poe_out: v.boolean(),
      has_scanning_radio: v.boolean(),
      has_selectable_radio: v.boolean(),
      has_usb: v.boolean(),
      has_vble: v.boolean(),
      has_wifi_band24: v.boolean(),
      has_wifi_band5: v.boolean(),
      has_wifi_band6: v.boolean(),
      max_poe_out: v.pipe(v.number(), v.integer()),
      max_wlans: v.pipe(v.number(), v.integer()),
      model: v.string(),
      other_dfs_ok: v.boolean(),
      outdoor: v.boolean(),
      radios: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Property key is the radio number (e.g. r0, r1, ...). Property value is the RF band (e.g. "24", "5", ...)',
        ),
      ),
      shared_scanning_radio: v.boolean(),
      type: v.literal('ap'),
      unmanaged: v.boolean(),
      vble: v.partial(
        v.object({
          beacon_rate: v.pipe(v.number(), v.integer()),
          beams: v.pipe(v.number(), v.integer()),
          power: v.pipe(v.number(), v.integer()),
        }),
      ),
    }),
  ),
  v.description(''),
)

export type ConstDeviceApSchema = v.InferOutput<typeof ConstDeviceApSchema>

export const ConstDeviceGatewaySchema = v.object({
  defaults: v.optional(
    v.pipe(
      v.record(
        v.string(),
        v.pipe(v.string(), v.description('list of interfaces names (e.g. "ge-0/0/3,ge-1/0/3")')),
      ),
      v.description('Object Key is the interface type name (e.g. "lan_ports", "wan_ports", ...)'),
    ),
  ),
  description: v.optional(v.string()),
  experimental: v.optional(v.boolean(), false),
  fans_pluggable: v.optional(v.boolean(), true),
  ha_node0_fpc: v.optional(v.pipe(v.number(), v.integer())),
  ha_node1_fpc: v.optional(v.pipe(v.number(), v.integer())),
  has_bgp: v.optional(v.boolean(), false),
  has_fxp0: v.optional(v.boolean(), true),
  has_ha_control: v.optional(v.boolean(), false),
  has_ha_data: v.optional(v.boolean(), false),
  has_irb: v.optional(v.boolean(), false),
  has_poe_out: v.optional(v.boolean(), true),
  has_snapshot: v.optional(v.boolean(), true),
  irb_disabled_by_default: v.optional(v.boolean(), false),
  model: v.optional(v.string()),
  number_fans: v.optional(v.pipe(v.number(), v.integer())),
  oc_device: v.optional(v.boolean(), false),
  pic: v.optional(
    v.pipe(
      v.record(
        v.string(),
        v.pipe(v.string(), v.description('list of type and number of ports (e.g. "mge*8, ge*16")')),
      ),
      v.description('Object Key is the PIC number'),
    ),
  ),
  ports: v.optional(
    v.pipe(
      v.partial(
        v.object({
          display: v.string(),
          pci_address: v.string(),
          speed: v.pipe(v.number(), v.integer()),
        }),
      ),
      v.description('Object Key is the interface name (e.g. "ge-0/0/1", ...)'),
    ),
  ),
  sub_required: v.optional(v.string()),
  t128_device: v.optional(v.boolean(), false),
  type: v.optional(v.literal('gateway')),
})

export type ConstDeviceGatewaySchema = v.InferOutput<typeof ConstDeviceGatewaySchema>

export const ConstDeviceSwitchSchema = v.object({
  alias: v.optional(v.string()),
  defaults: v.optional(v.partial(v.object({ _ports: v.string() }))),
  description: v.optional(v.string()),
  display: v.optional(v.string()),
  evolved_os: v.optional(v.boolean(), false),
  evpn_ri_type: v.optional(v.string()),
  experimental: v.optional(v.boolean(), false),
  fans_pluggable: v.optional(v.boolean(), false),
  has_bgp: v.optional(v.boolean(), false),
  has_ets: v.optional(v.boolean(), false),
  has_evpn: v.optional(v.boolean(), false),
  has_irb: v.optional(v.boolean(), false),
  has_poe_out: v.optional(v.boolean(), false),
  has_snapshot: v.optional(v.boolean(), true),
  has_vc: v.optional(v.boolean(), true),
  model: v.optional(v.string()),
  modular: v.optional(v.boolean(), false),
  no_shaping_rate: v.optional(v.boolean(), false),
  number_fans: v.optional(v.pipe(v.number(), v.integer())),
  oc_device: v.optional(v.boolean(), false),
  oob_interface: v.optional(v.string()),
  packet_action_drop_only: v.optional(v.boolean(), false),
  pic: v.optional(
    v.pipe(
      v.record(
        v.string(),
        v.pipe(v.string(), v.description('list of type and number of ports (e.g. "mge*8, ge*16")')),
      ),
      v.description('Object Key is the PIC number'),
    ),
  ),
  sub_required: v.optional(v.string()),
  type: v.optional(v.literal('switch')),
})

export type ConstDeviceSwitchSchema = v.InferOutput<typeof ConstDeviceSwitchSchema>

export const ConstDeviceUnknownSchema = v.partial(
  v.object({
    ap_type: v.string(),
    description: v.string(),
    display: v.string(),
    has_extio: v.boolean(),
    has_vble: v.boolean(),
    has_wifi_band24: v.boolean(),
    has_wifi_band5: v.boolean(),
    model: v.string(),
    unmanaged: v.boolean(),
  }),
)

export type ConstDeviceUnknownSchema = v.InferOutput<typeof ConstDeviceUnknownSchema>

export const CurdUiSettingsSchema = v.pipe(
  v.object({
    created_time: v.pipe(v.number(), v.metadata({ readOnly: true })),
    defaultScopeId: v.optional(v.string()),
    defaultScopeType: v.optional(v.string()),
    defaultTimeRange: v.optional(
      v.partial(
        v.object({
          end: v.pipe(v.number(), v.integer()),
          endDate: v.string(),
          interval: v.string(),
          name: v.string(),
          shortName: v.string(),
          start: v.pipe(v.number(), v.integer()),
          usePreset: v.boolean(),
        }),
      ),
    ),
    description: v.string(),
    for_site: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    isCustomDataboard: v.optional(v.boolean()),
    isScopeLinked: v.optional(v.boolean()),
    isTimeRangeLinked: v.optional(v.boolean()),
    modified_time: v.pipe(v.number(), v.metadata({ readOnly: true })),
    name: v.optional(v.string()),
    org_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    purpose: v.string(),
    site_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    tiles: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              chartBand: v.string(),
              chartColor: v.string(),
              chartDirection: v.string(),
              chartRankBy: v.string(),
              chartType: v.string(),
              colspan: v.pipe(v.number(), v.integer()),
              column: v.pipe(v.number(), v.integer()),
              hideEmptyRows: v.boolean(),
              id: v.string(),
              metric: v.partial(v.object({ apiName: v.string() })),
              name: v.string(),
              row: v.pipe(v.number(), v.integer()),
              rowspan: v.pipe(v.number(), v.integer()),
              scopeId: v.string(),
              scopeType: v.string(),
              sortedColumns: v.any(),
              timeRange: v.partial(
                v.object({
                  end: v.number(),
                  endDate: v.string(),
                  interval: v.string(),
                  name: v.string(),
                  shortName: v.string(),
                  start: v.pipe(v.number(), v.integer()),
                  usePreset: v.boolean(),
                }),
              ),
              trendType: v.string(),
              vizType: v.string(),
            }),
          ),
        ),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  }),
  v.description('CURD UI Settings'),
)

export type CurdUiSettingsSchema = v.InferOutput<typeof CurdUiSettingsSchema>

export const DeviceApSchema = v.pipe(
  v.object({
    aeroscout: v.optional(ApAeroscoutSchema),
    ble_config: v.optional(ApBleSchema),
    centrak: v.optional(v.partial(v.object({ enabled: v.boolean() }))),
    client_bridge: v.optional(ApClientBridgeSchema),
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    deviceprofile_id: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    disable_eth1: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to disable eth1 port'),
    ),
    disable_eth2: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to disable eth2 port'),
    ),
    disable_eth3: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to disable eth3 port'),
    ),
    disable_module: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to disable module port'),
    ),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    height: v.optional(v.pipe(v.number(), v.description('height, in meters, optional'))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    image1_url: v.optional(v.nullable(v.string())),
    image2_url: v.optional(v.nullable(v.string())),
    image3_url: v.optional(v.nullable(v.string())),
    iot_config: v.optional(ApIotSchema),
    ip_config: v.optional(ApIpSchema),
    led: v.optional(ApLedSchema),
    locked: v.optional(
      v.pipe(v.boolean(), v.description('whether this map is considered locked down')),
    ),
    map_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('map where the device belongs to'),
      ),
    ),
    mesh: v.optional(ApMeshSchema),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.optional(v.string()),
    notes: v.optional(v.pipe(v.string(), v.description('any notes about this AP'))),
    ntp_servers: v.optional(v.array(v.string())),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    orientation: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(359)),
        v.description('orientation, 0-359, in degrees, up is 0, right is 90.'),
      ),
    ),
    poe_passthrough: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
      ),
    ),
    port_config: v.optional(
      v.pipe(
        v.record(v.string(), ApPortConfigSchema),
        v.description(
          'eth0 is allowed in mesh relay mode, otherwise eth0 is not allowed here. \nThe property key is the interface(s) name (e.g. "eth1" or"eth1,eth2")',
        ),
      ),
    ),
    pwr_config: v.optional(
      v.pipe(
        v.object({
          base: v.pipe(
            v.optional(v.number(), 0),
            v.description(
              'additional power to request during negotiating with PSE over PoE, in mW',
            ),
          ),
          prefer_usb_over_wifi: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'whether to enable power out to peripheral, meanwhile will reduce power to wifi (only for AP45 at power mode)',
            ),
          ),
        }),
        v.description('power related configs'),
      ),
    ),
    radio_config: v.optional(ApRadioSchema),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    uplink_port_config: v.optional(
      v.object({
        dot1x: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Whether to do 802.1x against uplink switch. When enaled, AP cert will be used to do EAP-TLS and the Org's CA Cert has to be provisioned at the switch",
          ),
        ),
      }),
    ),
    usb_config: v.optional(ApUsbSchema),
    vars: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
        ),
      ),
    ),
    x: v.optional(v.pipe(v.number(), v.description('x in pixel'))),
    y: v.optional(v.pipe(v.number(), v.description('y in pixel'))),
  }),
  v.description('AP'),
)

export type DeviceApSchema = v.InferOutput<typeof DeviceApSchema>

export const JunosDhcpdSchema = v.pipe(
  v.pipe(
    v.partial(v.looseObject({ enabled: v.boolean() })),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['enabled'].includes(key) ||
          v.safeParse(
            v.object({
              dns_servers: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description(
                    'if `type`==`local` - optional, if not defined, system one will be used',
                  ),
                ),
              ),
              dns_suffix: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description(
                    'if `type`==`local` - optional, if not defined, system one will be used',
                  ),
                ),
              ),
              fixed_bindings: v.optional(
                v.pipe(
                  v.record(v.string(), v.partial(v.object({ ip: v.string(), name: v.string() }))),
                  v.description('The property key is the MAC Address'),
                ),
              ),
              gateway: v.optional(
                v.pipe(
                  v.string(),
                  v.description('if `type`==`local` - optional, `ip` will be used if not provided'),
                ),
              ),
              ip_end: v.optional(v.pipe(v.string(), v.description('if `type`==`local`'))),
              ip_start: v.optional(v.pipe(v.string(), v.description('if `type`==`local`'))),
              options: v.optional(
                v.pipe(
                  v.record(
                    v.string(),
                    v.partial(
                      v.object({
                        type: v.picklist([
                          'string',
                          'boolean',
                          'ip',
                          'hex',
                          'int16',
                          'int32',
                          'uint16',
                          'uint32',
                        ]),
                        value: v.string(),
                      }),
                    ),
                  ),
                  v.description('Property key is the DHCP option number'),
                ),
              ),
              servers: v.optional(v.pipe(v.array(v.string()), v.description('if `type`==`relay`'))),
              type: v.pipe(
                v.optional(v.picklist(['local', 'relay']), 'local'),
                v.description('DHCP Server (local) or DHCP Relay (relay)'),
              ),
              vendor_encapulated: v.optional(
                v.pipe(
                  v.record(
                    v.string(),
                    v.partial(
                      v.object({
                        type: v.picklist([
                          'string',
                          'boolean',
                          'ip',
                          'hex',
                          'int16',
                          'int32',
                          'uint16',
                          'uint32',
                        ]),
                        value: v.string(),
                      }),
                    ),
                  ),
                  v.description(
                    'Property key is <enterprise number>:<sub option code>, with\n* enterprise number: 1-65535  (https://www.iana.org/assignments/enterprise-numbers/enterprise-numbers)\n* sub option code: 1-255, sub-option code',
                  ),
                ),
              ),
            }),
            value,
          ).success,
      ),
    ),
  ),
  v.description('if DHCP Server/Relay is intended. The property key is the network name'),
)

export type JunosDhcpdSchema = v.InferOutput<typeof JunosDhcpdSchema>

export const JunosIpConfigSchema = v.pipe(
  v.object({
    dns: v.optional(v.array(v.string())),
    dns_suffix: v.optional(v.array(v.string())),
    gateway: v.optional(v.string()),
    ip: v.optional(v.string()),
    netmask: v.optional(
      v.pipe(v.string(), v.description('used only if `subnet` is not specified in `networks`')),
    ),
    network: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'the network where this mgmt IP reside, this will be used as default network for outbound-ssh, dns, ntp, dns, tacplus, radius, syslog, snmp',
        ),
      ),
    ),
    type: v.optional(v.picklist(['static', 'dynamic']), 'dynamic'),
    use_mgmt_vrf: v.pipe(
      v.optional(v.boolean(), false),
      v.description('for host-out traffic (NTP/TACPLUS/RADIUS/SYSLOG/SNMP)'),
    ),
  }),
  v.description('Junos IP Config'),
)

export type JunosIpConfigSchema = v.InferOutput<typeof JunosIpConfigSchema>

export const JunosOobIpConfigSchema = v.pipe(
  v.pipe(
    v.looseObject({
      dns: v.optional(v.array(v.string())),
      dns_suffix: v.optional(v.array(v.string())),
      gateway: v.optional(v.string()),
      ip: v.optional(v.string()),
      netmask: v.optional(
        v.pipe(v.string(), v.description('used only if `subnet` is not specified in `networks`')),
      ),
      network: v.optional(
        v.pipe(v.string(), v.description('optional, the network to be used for mgmt')),
      ),
      type: v.optional(v.picklist(['static', 'dynamic']), 'dynamic'),
      use_mgmt_vrf: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'if supported on the platform. If enabled, DNS will be using this routing-instance, too',
        ),
      ),
      use_mgmt_vrf_for_host_out: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'whether to use `mgmt_junos` for host-out traffic (NTP/TACPLUS/RADIUS/SYSLOG/SNMP), if alternative service is desired',
        ),
      ),
    }),
    v.check((input) =>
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
          v.safeParse(
            v.pipe(
              v.object({
                ip: v.optional(v.string()),
                netmask: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('used only if `subnet` is not specified in `networks`'),
                  ),
                ),
                network: v.optional(
                  v.pipe(v.string(), v.description('optional, the network to be used for mgmt')),
                ),
                type: v.optional(v.picklist(['static', 'dynamic']), 'dynamic'),
              }),
              v.description(
                '- If HA configuration: key parameter will be nodeX (eg: node1)\n- If there are 2 routing engines, re1 mgmt IP has to be set separately (if desired): key parameter = `re1`',
              ),
            ),
            value,
          ).success,
      ),
    ),
  ),
  v.description('Junos out-of-band (vme/em0/fxp0) IP config'),
)

export type JunosOobIpConfigSchema = v.InferOutput<typeof JunosOobIpConfigSchema>

export const JunosIpConfigGatewaySchema = v.pipe(
  v.object({
    dns: v.optional(
      v.pipe(v.array(v.string()), v.description('except for out-of-band interface (vme/em0/fxp0)')),
    ),
    dns_suffix: v.optional(
      v.pipe(v.array(v.string()), v.description('except for out-of-band interface (vme/em0/fxp0)')),
    ),
    gateway: v.optional(
      v.pipe(v.string(), v.description('except for out-of-band interface (vme/em0/fxp0)')),
    ),
    ip: v.optional(v.string()),
    netmask: v.optional(
      v.pipe(v.string(), v.description('used only if `subnet` is not specified in `networks`')),
    ),
    network: v.optional(
      v.pipe(v.string(), v.description('optional, the network to be used for mgmt')),
    ),
    poser_password: v.optional(v.pipe(v.string(), v.description('if `type`==`pppoe`'))),
    ppoe_username: v.optional(v.pipe(v.string(), v.description('if `type`==`pppoe`'))),
    pppoe_auth: v.pipe(
      v.optional(v.picklist(['none', 'chap', 'pap']), 'none'),
      v.description('if `type`==`pppoe`'),
    ),
    type: v.optional(v.picklist(['dhcp', 'static', 'ppoe']), 'dhcp'),
  }),
  v.description('Junos IP Config'),
)

export type JunosIpConfigGatewaySchema = v.InferOutput<typeof JunosIpConfigGatewaySchema>

export const JunosPortConfigGatewaySchema = v.pipe(
  v.object({
    description: v.optional(v.string()),
    disable_autoneg: v.optional(v.boolean(), false),
    dsl_config: v.optional(
      v.pipe(
        v.object({
          ppoe_auth: v.optional(v.picklist(['none', 'chap', 'pap']), 'none'),
          ppoe_password: v.optional(v.string()),
          ppoe_username: v.optional(v.string()),
        }),
        v.description('if `wan_type`==`dsl`'),
      ),
    ),
    duplex: v.pipe(
      v.optional(v.picklist(['half', 'full', 'auto']), 'auto'),
      v.metadata({ examples: ['full'] }),
    ),
    ip_config: v.optional(JunosIpConfigGatewaySchema),
    lte_apn: v.optional(v.pipe(v.string(), v.description('if `wan_type`==`lte`'))),
    lte_auth: v.pipe(
      v.optional(v.picklist(['none', 'chap', 'pap']), 'none'),
      v.description('if `wan_type`==`lte`'),
    ),
    lte_backup: v.optional(v.boolean()),
    lte_password: v.optional(v.pipe(v.string(), v.description('if `wan_type`==`lte`'))),
    lte_username: v.optional(v.pipe(v.string(), v.description('if `wan_type`==`lte`'))),
    mtu: v.optional(v.pipe(v.number(), v.integer())),
    name: v.optional(v.pipe(v.string(), v.description("name that we'll use to derive config"))),
    networks: v.optional(v.pipe(v.array(v.string()), v.description('if `usage`==`lan`'))),
    outer_vlan_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('for Q-in-Q'))),
    pci_address: v.optional(
      v.pipe(
        v.string(),
        v.description('For 128T only'),
        v.metadata({ examples: ['0000:02:00.0'] }),
      ),
    ),
    poe_disabled: v.optional(v.boolean(), false),
    port_network: v.optional(v.pipe(v.string(), v.description('if `usage`==`lan`'))),
    preserve_dscp: v.pipe(
      v.optional(v.boolean(), true),
      v.description('whether to preserve dscp when sending traffic over VPN (SSR-only)'),
    ),
    redundant: v.optional(v.pipe(v.boolean(), v.description('if HA mode'))),
    reth_idx: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('if HA mode'))),
    reth_node: v.optional(v.pipe(v.string(), v.description('if HA mode'))),
    speed: v.pipe(v.optional(v.string(), 'auto'), v.metadata({ examples: ['1g'] })),
    svr_port_range: v.optional(
      v.pipe(v.string(), v.description('For 128T only'), v.metadata({ examples: ['60000-60005'] })),
    ),
    traffic_shaping: v.optional(
      v.object({
        class_percentages: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description(
              'percentages for differet class of traffic: high / medium / low / best-effort\nsum must be equal to 100',
            ),
          ),
        ),
        enabled: v.optional(v.boolean(), false),
      }),
    ),
    usage: v.pipe(
      v.picklist(['lan', 'wan', 'ha_data', 'ha_control']),
      v.description('port usage name'),
    ),
    vlan_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('if WAN interface is on a VLAN')),
    ),
    vpn_paths: v.optional(
      v.record(
        v.string(),
        v.object({
          bfd_profile: v.optional(v.picklist(['lte', 'broadband']), 'broadband'),
          bfd_udp_transform: v.optional(v.boolean(), false),
          role: v.optional(v.picklist(['spoke', 'hub']), 'spoke'),
          traffic_shaping: v.optional(
            v.partial(
              v.object({
                class_percentage: v.pipe(
                  v.array(v.pipe(v.number(), v.integer())),
                  v.description(
                    'percentages for differet class of traffic: high / medium / low / best-effort\nsum must be equal to 100',
                  ),
                ),
                enabled: v.boolean(),
                max_tx_kbps: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        }),
      ),
    ),
    wan_ext_ip: v.optional(
      v.pipe(
        v.string(),
        v.description('optional, if spoke should reach this port by a different IP'),
      ),
    ),
    wan_source_nat: v.optional(
      v.pipe(
        v.object({
          disabled: v.pipe(
            v.optional(v.boolean(), false),
            v.description('or to disable the source-nat'),
          ),
          nat_pool: v.optional(
            v.pipe(
              v.string(),
              v.description('if alternative nat_pool is desired'),
              v.metadata({ examples: ['64.2.4.0/30'] }),
            ),
          ),
        }),
        v.description(
          'optional, by default, source-NAT is performed on all WAN Ports using the interface-ip',
        ),
      ),
    ),
    wan_type: v.pipe(
      v.optional(v.picklist(['broadband', 'dsl', 'lte']), 'broadband'),
      v.description('if `usage`==`wan`'),
    ),
  }),
  v.description('Gateway port config'),
)

export type JunosPortConfigGatewaySchema = v.InferOutput<typeof JunosPortConfigGatewaySchema>

export const DeviceGatewaySchema = v.pipe(
  v.partial(
    v.object({
      additional_config_cmds: v.array(v.string()),
      created_time: v.pipe(v.number(), v.metadata({ readOnly: true })),
      deviceprofile_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      dhcpd_config: JunosDhcpdSchema,
      extra_routes: v.pipe(
        v.record(v.string(), v.partial(v.object({ via: v.string() }))),
        v.description('The property key is the destination'),
      ),
      for_site: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      image1_url: v.string(),
      image2_url: v.string(),
      image3_url: v.string(),
      ip_config: JunosIpConfigSchema,
      managed: v.boolean(),
      modified_time: v.pipe(v.number(), v.metadata({ readOnly: true })),
      msp_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.string(),
      networks: v.pipe(
        v.record(v.string(), v.partial(v.object({ vlan_id: v.pipe(v.number(), v.integer()) }))),
        v.description('The property key is the network name or a CIDR'),
      ),
      ntp_servers: v.array(v.string()),
      oob_ip_config: JunosOobIpConfigSchema,
      org_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      port_config: v.pipe(
        v.record(v.string(), JunosPortConfigGatewaySchema),
        v.description('The property key is the port name or range (e.g. "ge-0/0/0-10")'),
      ),
      site_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      vars: v.object({}),
    }),
  ),
  v.description('device gateway'),
)

export type DeviceGatewaySchema = v.InferOutput<typeof DeviceGatewaySchema>

export const DeviceOtherSchema = v.partial(
  v.object({
    created_time: v.pipe(v.number(), v.integer()),
    device_mac: v.string(),
    id: v.string(),
    mac: v.string(),
    model: v.string(),
    modified_time: v.pipe(v.number(), v.integer()),
    name: v.string(),
    org_id: v.string(),
    serial: v.string(),
    site_id: v.string(),
    vendor: v.string(),
  }),
)

export type DeviceOtherSchema = v.InferOutput<typeof DeviceOtherSchema>

export const DeviceSearchApSchema = v.pipe(
  v.partial(
    v.object({
      band_24_bandwith: v.pipe(v.string(), v.description('Bandwith of band_24')),
      band_24_channel: v.pipe(v.pipe(v.number(), v.integer()), v.description('Channel of band_24')),
      band_24_power: v.pipe(v.number(), v.integer()),
      band_5_bandwith: v.pipe(v.string(), v.description('Bandwith of band_5')),
      band_5_channel: v.pipe(v.pipe(v.number(), v.integer()), v.description('Channel of band_5')),
      band_5_power: v.pipe(v.number(), v.integer()),
      band_6_bandwith: v.string(),
      band_6_channel: v.pipe(v.pipe(v.number(), v.integer()), v.description('Channel of band_6')),
      band_6_power: v.pipe(v.number(), v.integer()),
      eth0_port_speed: v.pipe(v.pipe(v.number(), v.integer()), v.description('Port speed of eth0')),
      ext_ip: v.string(),
      hostname: v.pipe(v.array(v.string()), v.description('partial / full hostname')),
      ip: v.pipe(v.string(), v.description('ip address')),
      lldp_mgmt_addr: v.pipe(v.string(), v.description('LLDP management ip address')),
      lldp_port_desc: v.string(),
      lldp_port_id: v.pipe(v.string(), v.description('LLDP port id')),
      lldp_power_allocated: v.pipe(v.number(), v.integer()),
      lldp_power_draw: v.pipe(v.number(), v.integer()),
      lldp_system_desc: v.pipe(v.string(), v.description('LLDP system description')),
      lldp_system_name: v.pipe(v.string(), v.description('LLDP system name')),
      mac: v.pipe(v.string(), v.description('device model')),
      model: v.string(),
      mxedge_id: v.pipe(
        v.string(),
        v.description('Mist Edge id, if AP is connecting to a Mist Edge'),
      ),
      mxtunnel_status: v.pipe(v.string(), v.description('MxTunnel status')),
      org_id: v.string(),
      power_constrained: v.boolean(),
      site_id: v.pipe(v.string(), v.description('site id')),
      sku: v.string(),
      timestamp: v.number(),
      uptime: v.pipe(v.number(), v.integer()),
      version: v.pipe(v.string(), v.description('version')),
    }),
  ),
  v.description(''),
)

export type DeviceSearchApSchema = v.InferOutput<typeof DeviceSearchApSchema>

export const DeviceSearchSwitchGatewaySchema = v.partial(
  v.object({
    ext_ip: v.string(),
    hostname: v.array(v.string()),
    ip: v.string(),
    last_hostname: v.string(),
    mac: v.string(),
    model: v.string(),
    num_members: v.pipe(v.number(), v.integer()),
    org_id: v.string(),
    site_id: v.string(),
    timestamp: v.number(),
    type: v.string(),
    uptime: v.pipe(v.number(), v.integer()),
    version: v.string(),
  }),
)

export type DeviceSearchSwitchGatewaySchema = v.InferOutput<typeof DeviceSearchSwitchGatewaySchema>

export const JunosAclPoliciesSchema = v.pipe(
  v.partial(
    v.object({
      allow_dst_tags: v.pipe(
        v.array(v.string()),
        v.description(
          '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
        ),
      ),
      deny_dst_tags: v.pipe(
        v.array(v.string()),
        v.description(
          '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
        ),
      ),
      name: v.string(),
      src_tags: v.array(v.string()),
    }),
  ),
  v.description(
    '- for GBP-based policy, all src_tags and dst_tags have to be gbp-based\n- for ACL-based policy, `network` is required in either the source or destination so that we know where to attach the policy to',
  ),
)

export type JunosAclPoliciesSchema = v.InferOutput<typeof JunosAclPoliciesSchema>

export const JunosAclTagsSchema = v.object({
  gbp_tag: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'required if\n- `type`==`dynamic_gbp` (gbp_tag received from RADIUS)\n- `type`==`static_gbp` (applying gbp tag against matching conditions)',
      ),
    ),
  ),
  macs: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('required if \n- `type`==`mac`\n- `type`==`static_gbp` if from matching mac'),
    ),
  ),
  network: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'if:\n- `type`==`mac` (optional. default is `any`)\n- `type`==`subnet` (optional. default is `any`)\n- `type`==`network`\n- `type`==`resource` (optional. default is `any`)\n- `type`==`static_gbp` if from matching network (vlan)',
      ),
    ),
  ),
  radius_group: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'required if \n- `type`==`radius_group` \n- `type`==`static_gbp` if from matching radius_group',
      ),
    ),
  ),
  specs: v.optional(
    v.pipe(
      v.array(
        v.object({
          port_range: v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 0),
            v.description('matched dst port, "0" means any'),
          ),
          protocol: v.pipe(
            v.optional(v.string(), 'any'),
            v.description(
              '`tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`. `protocol_number` is between 1-254',
            ),
          ),
        }),
      ),
      v.description('if `type`==`resource`\nempty means unrestricted, i.e. any'),
    ),
  ),
  subnets: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'if \n- `type`==`subnet` \n- `type`==`resource` (optional. default is `any`)\n- `type`==`static_gbp` if from matching subnet',
      ),
    ),
  ),
  type: v.picklist([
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

export type JunosAclTagsSchema = v.InferOutput<typeof JunosAclTagsSchema>

export const JunosDhcpSnoopingSchema = v.pipe(
  v.partial(
    v.object({
      all_networks: v.boolean(),
      enable_arp_spoof_check: v.pipe(
        v.boolean(),
        v.description('Enable for dynamic ARP inspection check '),
      ),
      enable_ip_source_guard: v.pipe(
        v.boolean(),
        v.description('Enable for check for forging source IP address'),
      ),
      enabled: v.boolean(),
      networks: v.pipe(
        v.array(v.string()),
        v.description('if `all_networks`==`false`, list of network with DHCP snooping enabled'),
      ),
    }),
  ),
  v.description(''),
)

export type JunosDhcpSnoopingSchema = v.InferOutput<typeof JunosDhcpSnoopingSchema>

export const JunosEvpnConfigSchema = v.pipe(
  v.partial(
    v.object({ enabled: v.boolean(), role: v.picklist(['core', 'distribution', 'access']) }),
  ),
  v.description('EVPN Junos settings'),
)

export type JunosEvpnConfigSchema = v.InferOutput<typeof JunosEvpnConfigSchema>

export const JunosNetworksSchema = v.pipe(
  v.object({
    dns: v.optional(v.array(v.string())),
    dns_suffix: v.optional(v.array(v.string())),
    gateway: v.optional(v.string()),
    ospf_interface_type: v.optional(v.string()),
    subnet: v.optional(
      v.pipe(
        v.string(),
        v.description('optional for pure switching, required when L3 / routing features are used'),
      ),
    ),
    vlan_id: v.pipe(v.number(), v.integer()),
    zone: v.optional(v.pipe(v.string(), v.description('used for gateway'))),
  }),
  v.description(
    'A network represents a network segment. It can either represent a VLAN (then usually ties to a L3 subnet), optionally associate it with a subnet which can later be used to create addition routes. Used for ports doing `family ethernet-switching`. It can also be a pure L3-subnet that can then be used against a port that with `family inet`.',
  ),
)

export type JunosNetworksSchema = v.InferOutput<typeof JunosNetworksSchema>

export const JunosOspfConfigSchema = v.pipe(
  v.partial(
    v.object({
      areas: v.pipe(
        v.record(
          v.string(),
          v.partial(
            v.object({
              no_summary: v.pipe(
                v.boolean(),
                v.description(
                  'for a stub/nssa area, where to avoid forwarding type-3 LSA to this area',
                ),
              ),
            }),
          ),
        ),
        v.description(
          'OSPF areas to run on this device and the corresponding per-area-specific configs. The property key is the area',
        ),
      ),
      enabled: v.pipe(v.boolean(), v.description('whether to rung OSPF on this device')),
    }),
  ),
  v.description('Junos OSPF config'),
)

export type JunosOspfConfigSchema = v.InferOutput<typeof JunosOspfConfigSchema>

export const JunosOtherIpConfigsSchema = v.pipe(
  v.object({
    evpn_anycast: v.pipe(
      v.optional(v.boolean(), false),
      v.description('for EVPN, if anycast is desired'),
    ),
    ip: v.optional(v.pipe(v.string(), v.description('required if `type`==`static`'))),
    netmask: v.optional(
      v.pipe(
        v.string(),
        v.description('optional, `subnet` from `network` definition will be used if defined  '),
      ),
    ),
    type: v.optional(v.picklist(['static', 'dhcp']), 'dhcp'),
  }),
  v.description("optional, if it's required to have switch's L3 presense on a network/vlan"),
)

export type JunosOtherIpConfigsSchema = v.InferOutput<typeof JunosOtherIpConfigsSchema>

export const JunosPortConfigSchema = v.pipe(
  v.object({
    ae_disable_lacp: v.optional(
      v.pipe(v.boolean(), v.description('To disable LACP support for the AE interface')),
    ),
    ae_idx: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Users could force to use the designated AE name'),
      ),
    ),
    aggregated: v.optional(v.boolean(), false),
    critical: v.optional(
      v.pipe(v.boolean(), v.description('if want to generate port up/down alarm')),
    ),
    description: v.optional(v.string()),
    disable_autoneg: v.pipe(
      v.optional(v.boolean(), false),
      v.description('if `speed` and `duplex` are specified, whether to disable autonegotiation'),
    ),
    duplex: v.optional(v.picklist(['auto', 'full', 'half']), 'auto'),
    dynamic_usage: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Enable dynamic usage for this port. Set to `dynamic` to enable.'),
      ),
    ),
    esilag: v.optional(v.boolean()),
    mtu: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 1514),
      v.description(
        'media maximum transmission unit (MTU) is the largest data unit that can be forwarded without fragmentation',
      ),
    ),
    no_local_overwrite: v.optional(
      v.pipe(v.boolean(), v.description('prevent helpdesk to override the port config')),
    ),
    poe_disabled: v.optional(v.boolean(), false),
    speed: v.optional(v.picklist(['auto', '10m', '100m', '1g', '2.5g', '5g']), 'auto'),
    usage: v.pipe(
      v.string(),
      v.description('port usage name. \n\nIf EVPN is used, use `evpn_uplink`or `evpn_downlink`'),
    ),
  }),
  v.description('Switch port config'),
)

export type JunosPortConfigSchema = v.InferOutput<typeof JunosPortConfigSchema>

export const JunosPortMirrorSchema = v.partial(
  v.object({
    egress_port_ids: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['ge-0/0/3'] }))),
      v.description(
        'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
      ),
    ),
    filter: v.object({}),
    ingress_networks: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['corp'] }))),
      v.description(
        'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
      ),
    ),
    ingress_port_ids: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['ge-0/0/3'] }))),
      v.description(
        'at least one of `ingress_port_ids`,`egress_port_ids` or `ingress_networks` should be specified',
      ),
    ),
    output_network: v.pipe(v.string(), v.metadata({ examples: ['analyze'] })),
    output_port_id: v.pipe(
      v.string(),
      v.description('only one of of `output_port_id` or `output_network` should be specified'),
      v.metadata({ examples: ['ge-0/0/5'] }),
    ),
  }),
)

export type JunosPortMirrorSchema = v.InferOutput<typeof JunosPortMirrorSchema>

export const JunosStormControlSchema = v.pipe(
  v.object({
    no_broadcast: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to disable storm control on broadcast traffic'),
    ),
    no_multicast: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to disable storm control on multicast traffic'),
    ),
    no_registered_multicast: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to disable storm control on registered multicast traffic'),
    ),
    no_unknown_unicast: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to disable storm control on unknown unicast traffic'),
    ),
    percentage: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 80),
      v.description(
        'bandwidth-percentage, configures the storm control level as a percentage of the available bandwidth',
      ),
    ),
  }),
  v.description('Switch storm control'),
)

export type JunosStormControlSchema = v.InferOutput<typeof JunosStormControlSchema>

export const JunosPortUsagesSchema = v.pipe(
  v.object({
    all_networks: v.pipe(
      v.optional(v.boolean(), false),
      v.description('if `mode`==`trunk`, whether to trunk all network/vlans'),
    ),
    allow_dhcpd: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'if DHCP snooping is enabled, whether DHCP server is allowed on the interfaces with. All the interfaces from port configs using this port usage are effected. Please notice that allow_dhcpd is a tri-state.\n\nWhen it is not defined, it means using the system’s default setting which depends on whether the port is a access or trunk port.',
        ),
      ),
    ),
    bypass_auth_when_server_down: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'if `port_auth`==`dot1x`, whether to allow the device to connect if RADIUS server is down',
        ),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description('description'))),
    disable_autoneg: v.pipe(
      v.optional(v.boolean(), false),
      v.description('if speed and duplex are specified, whether to disable autonegotiation'),
    ),
    disabled: v.pipe(v.optional(v.boolean(), false), v.description('whether the port is disabled')),
    duplex: v.pipe(
      v.optional(v.picklist(['half', 'full', 'auto']), 'auto'),
      v.description('link connection mode, choices are auto (default), full, and half'),
    ),
    enable_mac_auth: v.optional(
      v.pipe(v.boolean(), v.description('if `port_auth`==`dot1x`, whether to enable MAC Auth')),
    ),
    enable_qos: v.optional(v.boolean()),
    guest_network: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'if `port_auth`==`dot1x`, which network to put the device into if the device cannot do dot1x. default is null (i.e. not allowed)',
        ),
      ),
    ),
    mac_auth_only: v.optional(
      v.pipe(v.boolean(), v.description('only effect once `enable_mac_auth`==`true`')),
    ),
    mac_limit: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      v.description(
        'max number of mac addresses, default is 0 for unlimited, otherwise range is 1 or higher, with upper bound constrained by platform',
      ),
    ),
    mode: v.optional(
      v.pipe(
        v.picklist(['access', 'trunk', 'inet', 'wan']),
        v.description('access (default) / trunk'),
      ),
    ),
    mtu: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'media maximum transmission unit (MTU) is the largest data unit that can be forwarded without fragmentation. The default value is 1514.',
        ),
      ),
    ),
    networks: v.optional(
      v.pipe(v.array(v.string()), v.description('if `mode`==`trunk`, the list of network/vlans')),
    ),
    persist_mac: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'if `mode`==`access` and `port_auth`!=`dot1x`, whether the port should retain dynamically learned MAC addresses',
      ),
    ),
    poe_disabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether PoE capabilities are disabled for a port'),
    ),
    port_auth: v.optional(v.pipe(v.string(), v.description('if dot1x is desired, set to dot1x'))),
    port_network: v.optional(
      v.pipe(v.string(), v.description('native network/vlan for untagged traffic')),
    ),
    rejected_network: v.optional(
      v.pipe(
        v.boolean(),
        v.description('if `port_auth`==`dot1x`, when radius server reject / fails'),
      ),
    ),
    speed: v.optional(
      v.pipe(v.string(), v.description('speed, default is auto to automatically negotiate speed')),
    ),
    storm_control: v.optional(JunosStormControlSchema),
    stp_edge: v.optional(
      v.pipe(
        v.boolean(),
        v.description('when enabled, the port is not expected to receive BPDU frames'),
      ),
    ),
    voip_network: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'network/vlan for voip traffic, must also set port_network. to authenticate device, set port_auth',
        ),
      ),
    ),
  }),
  v.description('Junos port usages'),
)

export type JunosPortUsagesSchema = v.InferOutput<typeof JunosPortUsagesSchema>

export const JunosPortUsagesDynamicSchema = v.pipe(
  v.object({
    mode: v.optional(v.literal('dynamic'), 'dynamic'),
    reset_default_when: v.pipe(
      v.optional(v.picklist(['none', 'link_down']), 'link_down'),
      v.description(
        'Control when the DPC port should be changed to the default port usage\nConfiguring to none will let the DPC port keep at the current port usage.',
      ),
    ),
    rules: v.optional(
      v.array(
        v.object({
          equals: v.optional(v.string()),
          equals_any: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('use `equals_any` to match any item in a list'),
            ),
          ),
          expression: v.optional(
            v.pipe(
              v.string(),
              v.description(
                '"[0:3]":"abcdef" -> "abc"\n"split(.)[1]": "a.b.c" -> "b"\n"split(-)[1][0:3]: "a1234-b5678-c90" -> "b56"',
              ),
            ),
          ),
          src: v.picklist([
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
          usage: v.optional(v.pipe(v.string(), v.description('`port_usage` name'))),
        }),
      ),
    ),
  }),
  v.description(
    'This is a special mode where the actually usage is determined by a set of rules the port will start with `access` mode and isolated depending on the rules, if resolved, the port will have the resolved usage applied.',
  ),
)

export type JunosPortUsagesDynamicSchema = v.InferOutput<typeof JunosPortUsagesDynamicSchema>

export const JunosVrfConfigSchema = v.partial(
  v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description('whether to enable VRF (when supported on the device)'),
    ),
  }),
)

export type JunosVrfConfigSchema = v.InferOutput<typeof JunosVrfConfigSchema>

export const JunosVrrpConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.boolean(),
      groups: v.partial(
        v.object({
          '{vrrp_group}': v.partial(v.object({ priority: v.pipe(v.number(), v.integer()) })),
        }),
      ),
    }),
  ),
  v.description('Junos VRRP config'),
)

export type JunosVrrpConfigSchema = v.InferOutput<typeof JunosVrrpConfigSchema>

export const DeviceSwitchSchema = v.pipe(
  v.object({
    acl_policies: v.optional(v.array(JunosAclPoliciesSchema)),
    acl_tags: v.optional(
      v.pipe(
        v.pipe(
          v.partial(
            v.looseObject({
              any: v.pipe(
                v.object({ type: v.optional(v.string(), 'a') }),
                v.description('implicit, cannot override'),
              ),
            }),
          ),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['any'].includes(key) || v.safeParse(JunosAclTagsSchema, value).success,
            ),
          ),
        ),
        v.description(
          'ACL Tags to identify traffic source or destination. Key name is the tag name',
        ),
      ),
    ),
    additional_config_cmds: v.optional(v.array(v.string())),
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    deviceprofile_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    dhcp_config: v.optional(JunosDhcpdSchema),
    dhcp_snooping: v.optional(JunosDhcpSnoopingSchema),
    disable_auto_config: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'for a claimed switch, we control the configs by default. This option (disables the behavior)',
      ),
    ),
    dns_servers: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Global dns settings. To keep compatibility, dns settings in `ip_config` and `oob_ip_config` will overwrite this setting',
        ),
      ),
    ),
    dns_suffix: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Global dns settings. To keep compatibility, dns settings in `ip_config` and `oob_ip_config` will overwrite this setting',
        ),
      ),
    ),
    evpn_config: v.optional(JunosEvpnConfigSchema),
    extra_routes: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.partial(v.object({ via: v.pipe(v.string(), v.description('next-hop IP Address')) })),
        ),
        v.description('The property key is the network name or a CIDR'),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    image1_url: v.optional(v.nullable(v.string())),
    image2_url: v.optional(v.nullable(v.string())),
    image3_url: v.optional(v.nullable(v.string())),
    ip_config: v.optional(JunosIpConfigSchema),
    managed: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'for an adopted switch, we don’t overwrite their existing configs automatically',
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.optional(v.string()),
    networks: v.optional(JunosNetworksSchema),
    notes: v.optional(v.string()),
    ntp_servers: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'list of NTP servers specific to this device. By default, those in Site Settings will be used',
        ),
      ),
    ),
    oob_ip_config: v.optional(JunosOobIpConfigSchema),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    ospf_config: v.optional(JunosOspfConfigSchema),
    other_ip_configs: v.optional(
      v.pipe(
        v.record(v.string(), JunosOtherIpConfigsSchema),
        v.description('The property key is the network name'),
      ),
    ),
    port_config: v.optional(
      v.pipe(
        v.record(v.string(), JunosPortConfigSchema),
        v.description('The property key is the port name or range (e.g. "ge-0/0/0-10")'),
      ),
    ),
    port_mirroring: v.optional(v.partial(v.object({ port_mirror: JunosPortMirrorSchema }))),
    port_usages: v.optional(
      v.pipe(
        v.pipe(
          v.partial(v.looseObject({ dynamic: JunosPortUsagesDynamicSchema })),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['dynamic'].includes(key) || v.safeParse(JunosPortUsagesSchema, value).success,
            ),
          ),
        ),
        v.description('The property key is the port profile name'),
      ),
    ),
    radius_config: v.optional(JunosRadiusConfigSchema),
    role: v.optional(v.picklist(['access', 'aggregation']), 'access'),
    router_id: v.optional(v.pipe(v.string(), v.description('used for OSPF / BGP / EVPN'))),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    vars: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
        ),
      ),
    ),
    virtual_chassis: v.optional(
      v.pipe(
        v.object({
          members: v.optional(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    mac: v.pipe(
                      v.string(),
                      v.description('fpc0, same as the mac of device_id'),
                      v.metadata({ examples: ['aff827549235'] }),
                    ),
                    vc_role: v.pipe(
                      v.picklist(['master', 'linecard', 'backup']),
                      v.description(
                        'Both vc_role master and backup will be matched to routing-engine role in Junos preprovisioned VC config',
                      ),
                    ),
                  }),
                ),
              ),
              v.description('list of Virtual Chassis mem'),
            ),
          ),
          preprovisioned: v.pipe(
            v.optional(v.boolean(), false),
            v.description('to configure whether the VC is preprovisioned or nonprovisioned'),
          ),
        }),
        v.description('required for preprovisioned Virtual Chassis'),
      ),
    ),
    vrf_config: v.optional(JunosVrfConfigSchema),
    vrrp_config: v.optional(JunosVrrpConfigSchema),
  }),
  v.description(
    'Switch Configuration\nYou can configure `port_usages` and `networks` settings at the device level, but most of the time it\'s better use the Site Setting to achieve better consistency and be able to re-use the same settings across switches entries defined here will "replace" those defined in Site Setting/Network Template',
  ),
)

export type DeviceSwitchSchema = v.InferOutput<typeof DeviceSwitchSchema>

export const DeviceSwitchVcSchema = v.pipe(
  v.partial(
    v.object({
      member: v.pipe(v.pipe(v.number(), v.integer()), v.description('Only if `op`==`renumber`')),
      members: v.array(
        v.partial(
          v.object({
            mac: v.pipe(
              v.string(),
              v.description('same as the mac of device_id. Required if `op`==`add`'),
            ),
            member: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Required if `op`==`remove`. Optional if `op`==`add`'),
            ),
            vc_ports: v.pipe(v.array(v.string()), v.description('Optional. Only if `op`==`add`')),
            vc_role: v.pipe(
              v.picklist(['master', 'backup', 'linecard']),
              v.description('Optional. Only if `op`==`add`'),
            ),
          }),
        ),
      ),
      'new-member': v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Only if `op`==`renumber`'),
      ),
      op: v.picklist(['add', 'remove', 'renumber']),
    }),
  ),
  v.description('Virtual Chassis'),
)

export type DeviceSwitchVcSchema = v.InferOutput<typeof DeviceSwitchVcSchema>

export const DeviceUpgradeSchema = v.pipe(
  v.object({
    canary_phases: v.pipe(
      v.optional(v.array(v.pipe(v.number(), v.integer())), [1, 10, 50, 100]),
      v.description(
        'phases for canary deployment. Each phase represents percentage of AP’s that need to be upgraded. default is [1, 10, 50, 100]',
      ),
    ),
    device_ids: v.optional(v.array(v.string())),
    enable_p2p: v.optional(
      v.pipe(v.boolean(), v.description('whether to allow local AP-to-AP FW upgrade')),
    ),
    force: v.pipe(
      v.optional(v.boolean(), false),
      v.description('true will force upgrade when requested version is same as running version'),
    ),
    max_failure_percentage: v.pipe(
      v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(100)), 5),
      v.description(
        'percentage of failures allowed across the entire upgrade(not applicable for `big_bang`)',
      ),
    ),
    max_failures: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description(
          'number of failures allowed within each phase(applicable for `canary` or `rrm`). Will be used if provided, else max_failure_percentage will be used',
        ),
      ),
    ),
    models: v.optional(v.array(v.string())),
    p2p_cluster_size: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 10),
      v.metadata({ examples: [0] }),
    ),
    p2p_parallelism: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of parallel p2p download batches to creat'),
      ),
    ),
    reboot: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Reboot device immediately after upgrade is completed (Available on Junos OS devices)',
      ),
    ),
    reboot_at: v.optional(
      v.pipe(
        v.number(),
        v.description('reboot start time in epoch seconds, default is `start_time`'),
        v.metadata({ examples: [1624399840] }),
      ),
    ),
    rrm_first_batch_percentage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('percentage of AP’s that need to be present in the first rrm batch'),
        v.metadata({ examples: [2] }),
      ),
    ),
    rrm_max_batch_percentage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('max percentage of AP’s that need to be present in each rrm batch'),
        v.metadata({ examples: [10] }),
      ),
    ),
    rrm_mesh_upgrade: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'sequential or parallel (default parallel). Whether to upgrade mesh AP’s parallelly or sequentially at the end of the upgrade',
        ),
      ),
    ),
    rrm_node_order: v.pipe(
      v.optional(v.picklist(['fringe_to_center', 'center_to_fringe']), 'fringe_to_center'),
      v.description('Used in rrm to determine whether to start upgrade from fringe or center AP’s'),
    ),
    rrm_slow_ramp: v.optional(
      v.pipe(v.boolean(), v.description('true will make rrm batch sizes slowly ramp up')),
    ),
    snapshot: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Perform recovery snapshot after device is rebooted (Available on Junos OS devices)',
      ),
    ),
    start_time: v.optional(
      v.pipe(
        v.number(),
        v.description('upgrade start time in epoch seconds, default is now'),
        v.metadata({ examples: [1624399840] }),
      ),
    ),
    strategy: v.pipe(
      v.optional(v.picklist(['big_bang', 'canary', 'serial', 'rrm']), 'big_bang'),
      v.description(
        '`big_bang` (upgrade all at once), `serial` (one at a time), `canary` or `rrm`',
      ),
    ),
    version: v.pipe(
      v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'stable'),
      v.metadata({ examples: ['3.1.5'] }),
    ),
  }),
  v.description(''),
)

export type DeviceUpgradeSchema = v.InferOutput<typeof DeviceUpgradeSchema>

export const DeviceUpgradeResponseSchema = v.pipe(
  v.object({
    counts: v.optional(
      v.pipe(
        v.partial(
          v.object({
            download_requested: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('count of devices which cloud has requested to download firmware'),
            ),
            downloaded: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('count of ap’s which have the firmware downloaded'),
            ),
            failed: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('count of devices which have failed to upgrade'),
            ),
            reboot_in_progress: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('count of devices which are rebooting'),
            ),
            rebooted: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('count of devices which have rebooted successfully'),
            ),
            scheduled: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('count of devices which cloud has scheduled an upgrade for'),
            ),
            skipped: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'count of devices which skipped upgrade since requested version was same as running version. Use force to always upgrade',
              ),
            ),
            total: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('count of devices part of this upgrade'),
            ),
            upgraded: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('count of devices which have upgraded successfully'),
            ),
          }),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    current_phase: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('current canary or rrm phase in progress'),
      ),
    ),
    enable_p2p: v.optional(
      v.pipe(v.boolean(), v.description('whether to allow local AP-to-AP FW upgrade')),
    ),
    force: v.optional(
      v.pipe(
        v.boolean(),
        v.description('whether to force upgrade when requested version is same as running version'),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('unique id for the upgrade'),
      v.metadata({ readOnly: true }),
    ),
    max_failure_percentage: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('percentage of failures allowed')),
    ),
    max_failures: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('number of failures allowed within a canary phase or serial rollout'),
      ),
    ),
    reboot_at: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('reboot start time in epoch')),
    ),
    start_time: v.optional(
      v.pipe(v.number(), v.description('firmware download start time in epoch')),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['created', 'completed', 'canceled', 'downloading']),
        v.description('status upgrade is in'),
      ),
    ),
    strategy: v.pipe(
      v.optional(v.literal('big_bang'), 'big_bang'),
      v.description('upgrade strategy'),
    ),
    target_version: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('version to upgrade to')),
    ),
    upgrade_plan: v.optional(
      v.pipe(
        v.object({}),
        v.description('a dictionary of rrm phase number to devices part of that phase'),
      ),
    ),
  }),
  v.description(''),
)

export type DeviceUpgradeResponseSchema = v.InferOutput<typeof DeviceUpgradeResponseSchema>

export const DeviceprofileSchema = v.pipe(
  v.object({
    aeroscout: v.optional(ApAeroscoutSchema),
    ble_config: v.optional(ApBleSchema),
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    disable_eth1: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to disable eth1 port'),
    ),
    disable_eth2: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to disable eth2 port'),
    ),
    disable_eth3: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to disable eth3 port'),
    ),
    disable_module: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to disable module port'),
    ),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    height: v.optional(
      v.pipe(v.nullable(v.number()), v.description('Device Only. Height, in meters, optional')),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    iot_config: v.optional(ApIotSchema),
    ip_config: v.optional(ApIpSchema),
    led: v.optional(ApLedSchema),
    map_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Device Only.. Map where the device belongs to'),
      ),
    ),
    mesh: v.optional(ApMeshSchema),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.optional(v.nullable(v.string())),
    notes: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Device Only. Any notes about this AP')),
    ),
    ntp_servers: v.optional(v.array(v.string())),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    orientation: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(359)),
        v.description('Device Only. Orientation, 0-359, in degrees, up is 0, right is 90.'),
      ),
    ),
    orientation_overwrite: v.optional(
      v.pipe(v.boolean(), v.description('whether the user overwrite the orientation')),
    ),
    poe_passthrough: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
      ),
    ),
    port_config: v.optional(
      v.pipe(
        v.record(v.string(), ApPortConfigSchema),
        v.description('The property key is the interface(s) name (e.g. "eth1,eth2")'),
      ),
    ),
    pwr_config: v.optional(
      v.pipe(
        v.object({
          base: v.pipe(
            v.optional(v.number(), 0),
            v.description(
              'additional power to request during negotiating with PSE over PoE, in mW',
            ),
          ),
        }),
        v.description('power related configs'),
      ),
    ),
    radio_config: v.optional(ApRadioSchema),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    switch_config: v.optional(ApSwitchSchema),
    type: v.optional(v.picklist(['ap', 'switch', 'gateway']), 'ap'),
    usb_config: v.optional(ApUsbSchema),
    vars: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
        ),
      ),
    ),
    x: v.optional(v.pipe(v.nullable(v.number()), v.description('Device Only. x in pixel'))),
    y: v.optional(v.pipe(v.nullable(v.number()), v.description('Device Only. y in pixel'))),
  }),
  v.description('Device Profile'),
)

export type DeviceprofileSchema = v.InferOutput<typeof DeviceprofileSchema>

export const EventCallSchema = v.partial(
  v.object({
    app: v.string(),
    audio_quality: v.string(),
    meeting_id: v.string(),
    org_id: v.string(),
    reason: v.string(),
    screen_share_quality: v.string(),
    site_id: v.string(),
    timestamp: v.pipe(v.number(), v.integer()),
    type: v.string(),
    video_quality: v.string(),
    wcid: v.string(),
  }),
)

export type EventCallSchema = v.InferOutput<typeof EventCallSchema>

export const EventsClientSchema = v.pipe(
  v.object({
    ap: v.optional(v.string()),
    band: v.picklist(['24', '5']),
    bssid: v.optional(v.string()),
    channel: v.optional(v.pipe(v.number(), v.integer())),
    proto: v.pipe(
      v.picklist(['a', 'b', 'g', 'n', 'ac', 'ax']),
      v.description('b / g / n / a / ac'),
    ),
    ssid: v.optional(v.string()),
    text: v.optional(v.string()),
    timestamp: v.number(),
    type: v.optional(
      v.pipe(v.string(), v.description('event type, e.g. MARVIS_EVENT_CLIENT_FBT_FAILURE')),
    ),
    type_code: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('for assoc/disassoc events')),
    ),
    wlan_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  }),
  v.description('client events'),
)

export type EventsClientSchema = v.InferOutput<typeof EventsClientSchema>

export const EventsDeviceApSchema = v.pipe(
  v.object({
    last_reboot_time: v.optional(v.number()),
    text: v.optional(v.string()),
    timestamp: v.number(),
    type: v.optional(v.string()),
    type_code: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.description('ap events'),
)

export type EventsDeviceApSchema = v.InferOutput<typeof EventsDeviceApSchema>

export const EventsRogueSchema = v.pipe(
  v.object({
    ap: v.string(),
    bssid: v.string(),
    channel: v.pipe(v.number(), v.integer()),
    rssi: v.pipe(v.number(), v.integer()),
    ssid: v.string(),
    timestamp: v.number(),
  }),
  v.description('rogue events'),
)

export type EventsRogueSchema = v.InferOutput<typeof EventsRogueSchema>

export const EventsSkyatpSchema = v.pipe(
  v.object({
    device_mac: v.pipe(v.string(), v.metadata({ readOnly: true })),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    ip: v.pipe(v.string(), v.metadata({ readOnly: true })),
    mac: v.pipe(v.string(), v.metadata({ readOnly: true })),
    org_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    site_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    threat_level: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    timestamp: v.pipe(v.number(), v.metadata({ readOnly: true })),
    type: v.pipe(v.string(), v.metadata({ readOnly: true })),
  }),
  v.description('SkyATP events'),
)

export type EventsSkyatpSchema = v.InferOutput<typeof EventsSkyatpSchema>

export const JunosBgpConfigSchema = v.object({
  auth_key: v.optional(v.string()),
  bfd_minimum_interval: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255000)), 0),
    v.description('default:\n* 1000 if `type`==`external``\n* 350  `type`==`internal`'),
  ),
  communities: v.optional(
    v.array(
      v.partial(
        v.object({
          id: v.string(),
          local_preference: v.pipe(v.number(), v.integer()),
          vpn_name: v.string(),
        }),
      ),
    ),
  ),
  disable_bfd: v.pipe(
    v.optional(v.boolean(), false),
    v.description('BFD provides faster path failure detection and is enabled by default'),
  ),
  export: v.optional(v.string()),
  export_policy: v.optional(
    v.pipe(
      v.string(),
      v.description('default export policies if no per-neighbor policies defined'),
    ),
  ),
  graceful_restart_time: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4095)), 0),
    v.description('`0` means disable'),
  ),
  hold_time: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)), 90),
  import: v.optional(v.string()),
  import_policy: v.optional(
    v.pipe(
      v.string(),
      v.description('default import policies if no per-neighbor policies defined'),
    ),
  ),
  local_as: v.optional(v.pipe(v.number(), v.integer())),
  neighbor_as: v.optional(v.pipe(v.number(), v.integer())),
  neighbors: v.optional(
    v.pipe(
      v.record(
        v.string(),
        v.object({
          export_policy: v.optional(v.string()),
          hold_time: v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
            90,
          ),
          import_policy: v.optional(v.string()),
          multihop_ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
              v.description('assuming BGP neighbor is directly connected'),
            ),
          ),
          neighbor_as: v.optional(v.pipe(v.number(), v.integer())),
        }),
      ),
      v.description('if per-neighbor as is desired. Property key is the neighbor address'),
    ),
  ),
  networks: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'if `type`!=`external`or `via`==`wan`networks where we expect BGP neighbor to connect to/from',
      ),
    ),
  ),
  type: v.optional(v.picklist(['internal', 'external'])),
  via: v.pipe(v.optional(v.picklist(['lan', 'wan']), 'lan'), v.description('network name')),
  vpn_name: v.optional(v.string()),
  wan_name: v.optional(v.pipe(v.string(), v.description('if `via`==`wan`'))),
})

export type JunosBgpConfigSchema = v.InferOutput<typeof JunosBgpConfigSchema>

export const TemplateGatewayMatchingSchema = v.pipe(
  v.partial(
    v.object({
      enable: v.boolean(),
      rules: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.looseObject({
                additional_config_cmds: v.array(v.string()),
                name: v.string(),
                port_config: v.record(v.string(), JunosPortConfigSchema),
              }),
            ),
            v.check((input) =>
              Object.entries(input).every(
                ([key, value]) =>
                  ['additional_config_cmds', 'name', 'port_config'].includes(key) ||
                  v.safeParse(
                    v.pipe(
                      v.string(),
                      v.description(
                        'property key define the type of matchine. e.g: `match_name[0:3]`, `match_model[0-6]` or   `match_role`',
                      ),
                    ),
                    value,
                  ).success,
              ),
            ),
          ),
        ),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  v.description('Gateway matching'),
)

export type TemplateGatewayMatchingSchema = v.InferOutput<typeof TemplateGatewayMatchingSchema>

export const NetworkSchema = v.pipe(
  v.object({
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    disallow_mist_services: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to disallow Mist Devices in the network'),
    ),
    gateway: v.optional(
      v.pipe(v.pipe(v.string(), v.ipv4()), v.metadata({ examples: ['192.168.70.1'] })),
    ),
    hosts: v.optional(
      v.record(
        v.string(),
        v.partial(
          v.object({
            external_ips: v.pipe(
              v.string(),
              v.metadata({ examples: ['172.16.10.32-172.16.10.35'] }),
            ),
            ips: v.pipe(v.string(), v.metadata({ examples: ['192.168.70.32-192.168.70.35'] })),
          }),
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    internal_access: v.optional(v.partial(v.object({ enabled: v.boolean() }))),
    internet_access: v.optional(
      v.pipe(
        v.object({
          create_simple_service_policy: v.optional(v.boolean(), false),
          destination_nat: v.optional(
            v.pipe(
              v.record(
                v.string(),
                v.partial(
                  v.object({ internal_ip: v.string(), name: v.string(), port: v.string() }),
                ),
              ),
              v.description(
                'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
              ),
            ),
          ),
          enabled: v.optional(v.boolean()),
          restricted: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'by default, all access is allowed, to only allow certain traffic, make `restricted`=`true` and define service_policies',
            ),
          ),
          static_nat: v.optional(
            v.pipe(
              v.record(
                v.string(),
                v.partial(v.object({ internal_ip: v.string(), name: v.string() })),
              ),
              v.description(
                'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
              ),
            ),
          ),
        }),
        v.description('whether this network has direct internet access'),
      ),
    ),
    isolation: v.optional(
      v.pipe(
        v.boolean(),
        v.description('whether to allow clients in the network to talk to each other'),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.optional(v.string()),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    subnet: v.optional(v.pipe(v.string(), v.metadata({ examples: ['192.168.70.0/24'] }))),
    tenants: v.optional(v.record(v.string(), v.partial(v.object({ addresses: v.string() })))),
    vlan_id: v.optional(v.pipe(v.number(), v.integer())),
    vpn_access: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.partial(
            v.object({
              allow_ping: v.pipe(
                v.boolean(),
                v.description('whether to allow ping from vpn into this routed network'),
              ),
              destination_nat: v.pipe(
                v.record(
                  v.string(),
                  v.partial(v.object({ name: v.string(), port: v.string(), to: v.string() })),
                ),
                v.description(
                  'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
                ),
              ),
              nat_pool: v.pipe(
                v.string(),
                v.description(
                  'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
                ),
              ),
              routed: v.pipe(v.boolean(), v.description('whether this network is routable')),
              source_nat: v.pipe(
                v.partial(
                  v.object({
                    exteral_ip: v.pipe(
                      v.string(),
                      v.description(
                        "when `nat_pool` is used with {{VARS}} in bigger deployments with lots of spokes for source_nat and static_nat to work, we need the summarized subnet to set up Hub's policy correctly",
                      ),
                    ),
                  }),
                ),
                v.description(
                  'if `routed`==`false` (usually at Spoke), but some hosts needs to be reachable from Hub',
                ),
              ),
              static_nat: v.pipe(
                v.record(v.string(), v.partial(v.object({ name: v.string(), to: v.string() }))),
                v.description(
                  'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
                ),
              ),
              summarized_nat_pool: v.string(),
            }),
          ),
        ),
        v.description('whether this network can be accessed from vpn'),
      ),
    ),
  }),
  v.description(
    'Networks are usually subnets that have cross-site significance. `networks`in Org Settings will got merged into `networks`in Site Setting. For gateways, they can be used to define Service Routes.',
  ),
)

export type NetworkSchema = v.InferOutput<typeof NetworkSchema>

export const JunosRoutingPolicySchema = v.partial(
  v.object({
    terms: v.pipe(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              action: v.pipe(
                v.partial(
                  v.object({
                    accept: v.boolean(),
                    community: v.pipe(
                      v.array(v.pipe(v.string(), v.metadata({ examples: ['65003:10'] }))),
                      v.description('when used as export policy, optional'),
                    ),
                    exclude_as_path: v.pipe(
                      v.array(v.pipe(v.string(), v.metadata({ examples: ['65002'] }))),
                      v.description('when used as export policy, optional. To exclude certain AS '),
                    ),
                    export_communitites: v.pipe(
                      v.array(v.string()),
                      v.description('when used as export policy, optional'),
                    ),
                    local_preference: v.pipe(
                      v.string(),
                      v.description(
                        'optional, for an import policy, local_preference can be changed',
                      ),
                    ),
                    prepend_as_path: v.pipe(
                      v.array(v.pipe(v.string(), v.metadata({ examples: ['65003'] }))),
                      v.description(
                        'when used as export policy, optional. By default, the local AS will be prepended, to change it',
                      ),
                    ),
                    summarize: v.pipe(
                      v.string(),
                      v.description('for an export policy, summarization/aggregation can be added'),
                      v.metadata({ examples: ['192.168.0.0/16'] }),
                    ),
                  }),
                ),
                v.description('when used as import policy'),
              ),
              matching: v.pipe(
                v.partial(
                  v.object({
                    as_path: v.pipe(
                      v.array(v.pipe(v.string(), v.metadata({ examples: ['65001'] }))),
                      v.description('takes regular expression'),
                    ),
                    community: v.array(v.pipe(v.string(), v.metadata({ examples: ['65001:2'] }))),
                    network: v.array(v.string()),
                    prefix: v.pipe(
                      v.array(v.pipe(v.string(), v.metadata({ examples: ['192.168.0.0/16-30'] }))),
                      v.description(
                        'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
                      ),
                    ),
                    protocol: v.pipe(
                      v.array(v.pipe(v.string(), v.metadata({ examples: ['direct'] }))),
                      v.description('`direct`, `bgp`, `osp`, ...'),
                    ),
                    route_exists: v.object({
                      route: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['192.168.0.0/24'] })),
                      ),
                      vrf_name: v.pipe(
                        v.optional(v.string(), 'default'),
                        v.description(
                          'name of the vrf instance\nit can also be the name of the VPN or wan if they',
                        ),
                      ),
                    }),
                    vpn_name: v.pipe(
                      v.array(v.string()),
                      v.description("for a lan/wan bgp_config's export policy to vpn/overlay"),
                    ),
                    vpn_path: v.pipe(
                      v.array(v.string()),
                      v.description("for a vpn bgp_config's import policy (usually on spoke)"),
                    ),
                  }),
                ),
                v.description(
                  'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
                ),
              ),
            }),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'zero or more criteria/filter can be specified to match the term, all criteria have to be met',
      ),
    ),
  }),
)

export type JunosRoutingPolicySchema = v.InferOutput<typeof JunosRoutingPolicySchema>

export const JunosIdpConfigSchema = v.pipe(
  v.object({
    alert_only: v.optional(v.string()),
    enabled: v.optional(v.boolean(), false),
    profile: v.optional(v.picklist(['strict', 'standard']), 'strict'),
  }),
  v.description(''),
)

export type JunosIdpConfigSchema = v.InferOutput<typeof JunosIdpConfigSchema>

export const GatewaytemplateTunnelConfigsSchema = v.object({
  ike_lifetime: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Only if:\n* `provider`== `custom-ipsec`'),
    ),
  ),
  ike_mode: v.pipe(
    v.optional(v.picklist(['main', 'aggressive']), 'main'),
    v.description('Only if:\n* `provider`== `custom-ipsec`'),
  ),
  ike_proposals: v.optional(
    v.pipe(
      v.array(
        v.object({
          auth_algo: v.optional(v.picklist(['sha1', 'sha2', 'md5'])),
          dh_group: v.pipe(
            v.optional(v.picklist(['1', '2', '5', '14', '15', '16', '19', '20', '21', '24']), '14'),
            v.description(
              '* 1 \n* 2 (1024-bit) \n* 5\n* 14 (default, 2048-bit)\n* 15 (3072-bit) \n* 16 (4096-bit)\n* 19 (256-bit ECP)\n* 20 (384-bit ECP)\n* 21 (521-bit ECP) \n* 24 (2048-bit ECP)',
            ),
          ),
          enc_algo: v.optional(
            v.nullable(v.picklist(['aes256', '3des', 'aes128', 'aes_gcm256', 'aes_gcm128'])),
            'aes256',
          ),
        }),
      ),
      v.description('if `provider`== `custom-ipsec`'),
    ),
  ),
  ipsec_lifetime: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('if `provider`== `custom-ipsec`')),
  ),
  ipsec_proposals: v.optional(
    v.pipe(
      v.array(
        v.object({
          auth_algo: v.optional(v.picklist(['sha1', 'sha2', 'md5'])),
          dh_group: v.pipe(
            v.optional(v.picklist(['1', '2', '5', '14', '15', '16', '19', '20', '21', '24']), '14'),
            v.description(
              'Only if:\n* `provider`== `custom-ipsec`\nValues:\n* 1 \n* 2 (1024-bit) \n* 5\n* 14 (default, 2048-bit) \n* 15 (3072-bit) \n* 16 (4096-bit)\n* 19 (256-bit ECP)\n* 20 (384-bit ECP)\n* 21 (521-bit ECP) \n* 24 (2048-bit ECP)',
            ),
          ),
          enc_algo: v.optional(
            v.nullable(v.picklist(['aes256', '3des', 'aes128', 'aes_gcm128', 'aes_gcm256'])),
            'aes256',
          ),
        }),
      ),
      v.description('Only if:\n* `provider`== `custom-ipsec`'),
    ),
  ),
  local_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Only if:\n* `provider`== `zscaler-ipsec`\n* `provider`==`jse-ipsec`\n* `provider`== `custom-ipsec`',
      ),
    ),
  ),
  mode: v.optional(v.picklist(['active-standby', 'active-active']), 'active-standby'),
  primary: v.optional(
    v.partial(
      v.object({
        hosts: v.array(v.pipe(v.string(), v.description('IP Address of the remote host'))),
        internal_ips: v.pipe(
          v.array(v.string()),
          v.description('Only if:\n* `provider`== `zscaler-gre` \n* `provider`== `custom-gre`'),
        ),
        probe_ips: v.array(v.string()),
        remote_ids: v.pipe(
          v.array(v.string()),
          v.description('Only if:\n* `provider`== `custom-ipsec`'),
        ),
        wan_names: v.array(v.string()),
      }),
    ),
  ),
  probe: v.optional(
    v.pipe(
      v.object({
        interval: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('how often to trigger the probe')),
        ),
        threshold: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('number of consecutive misses before declaring the tunnel down'),
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('time within which to complete the connectivity check'),
          ),
        ),
        type: v.optional(v.picklist(['icmp', 'http']), 'icmp'),
      }),
      v.description('Only if:\n* `provider`== `custom-ipsec`'),
    ),
  ),
  protocol: v.optional(
    v.pipe(v.picklist(['ipsec', 'gre']), v.description('Only if:\n* `provider`== `custom-ipsec`')),
  ),
  provider: v.optional(
    v.picklist(['zscaler-ipsec', 'zscaler-gre', 'customer-gre', 'jse-ipsec', 'custom-ipsec']),
  ),
  psk: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Only if:\n* `provider`== `zscaler-ipsec`\n* `provider`==`jse-ipsec`\n* `provider`== `custom-ipsec`',
      ),
    ),
  ),
  secondary: v.optional(
    v.partial(
      v.object({
        hosts: v.array(v.pipe(v.string(), v.description('IP Address of the remote host'))),
        internal_ips: v.pipe(
          v.array(v.string()),
          v.description('Only if:\n* `provider`== `custom-ipsec`'),
        ),
        probe_ips: v.array(v.string()),
        remote_ids: v.pipe(
          v.array(v.string()),
          v.description('Only if: \n* `provider`== `custom-ipsec`'),
        ),
        wan_names: v.array(v.string()),
      }),
    ),
  ),
  version: v.pipe(
    v.optional(v.picklist(['1', '2']), '2'),
    v.description('Only if:\n* `provider`== `custom-gre` \n* `provider`== `custom-ipsec`'),
  ),
})

export type GatewaytemplateTunnelConfigsSchema = v.InferOutput<
  typeof GatewaytemplateTunnelConfigsSchema
>

export const GatewaytemplateSchema = v.pipe(
  v.object({
    additional_config_cmds: v.optional(v.array(v.string())),
    bgp_config: v.optional(v.record(v.string(), JunosBgpConfigSchema)),
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    dhcpd_config: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.object({
            dns_servers: v.optional(v.array(v.pipe(v.string(), v.ipv4()))),
            dns_suffix: v.optional(v.array(v.string())),
            fixed_bindings: v.optional(
              v.pipe(
                v.record(
                  v.string(),
                  v.object({ ip: v.pipe(v.string(), v.ipv4()), name: v.optional(v.string()) }),
                ),
                v.description('The property key is the device MAC address'),
              ),
            ),
            gateway: v.optional(v.pipe(v.string(), v.ipv4())),
            ip_end: v.optional(v.pipe(v.string(), v.ipv4())),
            ip_start: v.optional(v.pipe(v.string(), v.ipv4())),
            servers: v.optional(v.array(v.pipe(v.string(), v.ipv4()))),
            type: v.optional(v.picklist(['local', 'relay']), 'local'),
          }),
        ),
        v.description('The property key is the network name'),
      ),
    ),
    extra_routes: v.optional(
      v.record(
        v.string(),
        v.pipe(
          v.partial(v.object({ via: v.pipe(v.string(), v.ipv4()) })),
          v.description('The property key is a CIDR or name from `networks`'),
        ),
      ),
    ),
    gateway_matching: v.optional(TemplateGatewayMatchingSchema),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    ip_configs: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.partial(
            v.object({
              ip: v.pipe(v.string(), v.ipv4()),
              netmask: v.pipe(v.string(), v.metadata({ examples: ['/24'] })),
            }),
          ),
        ),
        v.description('The property key is the network name'),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.string(),
    networks: v.optional(
      v.pipe(
        v.record(v.string(), NetworkSchema),
        v.description('The property key is the network name'),
      ),
    ),
    oob_ip_config: v.optional(JunosOobIpConfigSchema),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    path_preferences: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.object({
              paths: v.optional(
                v.object({
                  cost: v.optional(v.pipe(v.number(), v.integer())),
                  gateway_ip: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('if `type`==`local`, if a different gateway is desired'),
                    ),
                  ),
                  internet_access: v.pipe(
                    v.optional(v.boolean(), false),
                    v.description('when `type`==`vpn`, if this vpn path can be used for internet'),
                  ),
                  name: v.optional(v.string()),
                  networks: v.optional(
                    v.pipe(v.array(v.string()), v.description('if `type`==`local`')),
                  ),
                  target_ips: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description('if `type`==`local`, if destination IP is to be replaced'),
                    ),
                  ),
                  type: v.optional(v.picklist(['local', 'wan', 'vpn', 'tunnel'])),
                }),
              ),
              strategy: v.optional(v.picklist(['ordered', 'weighted', 'ecmp']), 'ordered'),
            }),
            v.description('The property key is the path name'),
          ),
        ),
        v.description('experimental'),
      ),
    ),
    port_config: v.optional(
      v.pipe(
        v.record(v.string(), JunosPortConfigGatewaySchema),
        v.description('The property key is the port(s) name or range (e.g. "ge-0/0/0-10")'),
      ),
    ),
    routing_policies: v.optional(
      v.pipe(
        v.record(v.string(), JunosRoutingPolicySchema),
        v.description('The property key is the routing policy name'),
      ),
    ),
    service_policies: v.optional(
      v.array(
        v.object({
          action: v.optional(v.picklist(['allow', 'deny']), 'allow'),
          ewf: v.optional(
            v.array(
              v.object({
                alert_only: v.optional(v.boolean()),
                block_message: v.optional(
                  v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Access to this URL Category has been blocked'] }),
                  ),
                ),
                enabled: v.optional(v.boolean(), false),
                profille: v.optional(v.picklist(['strict', 'standard']), 'strict'),
              }),
            ),
          ),
          idp: v.optional(JunosIdpConfigSchema),
          local_routing: v.pipe(
            v.optional(v.boolean(), false),
            v.description('access within the same VRF'),
          ),
          name: v.optional(v.string()),
          path_preferences: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'by default, we derive all paths available and use them\noptionally, you can customize by using `path_preference`',
              ),
            ),
          ),
          servicepolicy_id: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'used to link servicepolicy defined at org level and overwrite some attributes',
              ),
            ),
          ),
          services: v.optional(v.array(v.string())),
          tenants: v.optional(v.array(v.string())),
        }),
      ),
    ),
    tunnel_configs: v.optional(
      v.pipe(
        v.record(v.string(), GatewaytemplateTunnelConfigsSchema),
        v.description('Property key is the tunnel name'),
      ),
    ),
    type: v.optional(v.picklist(['standalone', 'spoke', 'hub']), 'standalone'),
  }),
  v.description('Gateway Template is applied to a site for gateway(s) in a site.'),
)

export type GatewaytemplateSchema = v.InferOutput<typeof GatewaytemplateSchema>

export const GuestSchema = v.pipe(
  v.partial(
    v.object({
      authorized: v.pipe(v.boolean(), v.description('whether the guest is current authorized')),
      authorized_expiring_time: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('when the authorization would expire'),
        v.metadata({ examples: [1480704955] }),
      ),
      authorized_time: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('when the guest was authorized'),
        v.metadata({ examples: [1480704355] }),
      ),
      company: v.pipe(
        v.string(),
        v.description('optional, the info provided by user'),
        v.metadata({ examples: ['abc'] }),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('optional, the info provided by user'),
        v.metadata({ examples: ['john@abc.com'] }),
      ),
      field1: v.pipe(v.string(), v.description('optional, the info provided by user')),
      field2: v.string(),
      field3: v.string(),
      field4: v.string(),
      mac: v.pipe(v.string(), v.description('mac')),
      minutes: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('minutes, the maximum is 259200 (180 days)'),
      ),
      name: v.pipe(
        v.string(),
        v.description('optional, the info provided by user'),
        v.metadata({ examples: ['John Smith'] }),
      ),
      ssid: v.pipe(v.string(), v.metadata({ examples: ['Guest-SSID'], readOnly: true })),
      wlan_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['6748cfa6-4e12-11e6-9188-0242ac110007'], readOnly: true }),
      ),
    }),
  ),
  v.description('Guest'),
)

export type GuestSchema = v.InferOutput<typeof GuestSchema>

export const ImageUploadSchema = v.pipe(
  v.looseObject({
    file: v.optional(v.pipe(v.file(), v.description('binary file'))),
    json: v.optional(v.pipe(v.string(), v.description('JSON string describing your upload'))),
  }),
  v.check((input) => ['file {}'].every((key) => key in input)),
)

export type ImageUploadSchema = v.InferOutput<typeof ImageUploadSchema>

export const InventorySchema = v.partial(
  v.object({
    adopted: v.pipe(
      v.boolean(),
      v.description(
        'only if `type`==`switch` or `type`==`gateway`\nwhether the switch/gateway is adopted',
      ),
    ),
    connected: v.pipe(v.boolean(), v.description('whether the device is connected')),
    created_time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('inventory created time, in epoch'),
    ),
    deviceprofile_id: v.pipe(
      v.nullable(v.string()),
      v.description('deviceprofile id if assigned, null if not assigned'),
    ),
    hw_rev: v.pipe(v.string(), v.description('device hardware revision number')),
    id: v.pipe(v.string(), v.description('device id')),
    jsi: v.boolean(),
    mac: v.pipe(v.string(), v.description('device MAC address')),
    magic: v.pipe(v.string(), v.description('device claim code')),
    model: v.pipe(v.string(), v.description('device model')),
    modified_time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('inventory last modified time, in epoch'),
    ),
    name: v.pipe(v.string(), v.description('device name if assigned')),
    org_id: v.pipe(v.string(), v.description('org id')),
    serial: v.pipe(v.string(), v.description('device serial')),
    site_id: v.pipe(
      v.nullable(v.string()),
      v.description('site id if assigned, null if not assigned'),
    ),
    sku: v.pipe(v.string(), v.description('device stock keeping unit')),
    type: v.pipe(v.picklist(['ap', 'switch', 'gateway']), v.description('device type')),
  }),
)

export type InventorySchema = v.InferOutput<typeof InventorySchema>

export const JunosEvpnOptionsSchema = v.pipe(
  v.object({
    core_as_border: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'optional, for ERB or CLOS, you can either use esilag to upstream routers or to also be the virtual-gateway\nwhen `routed_at` != `core`, whether to do virtual-gateway at core as well',
      ),
    ),
    overlay: v.optional(
      v.partial(
        v.object({
          as: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('optional, these are defaults'),
            v.metadata({ examples: [65000] }),
          ),
        }),
      ),
    ),
    per_vlan_vga_v4_mac: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "by default, JUNOS uses 00-00-5e-00-01-01 as the virtual-gateway-address's v4-mac\nif enabled, 00-00-5e-00-XX-YY will be used (where XX=vlan_id/256, YY=vlan_id%256)",
      ),
    ),
    routed_at: v.pipe(
      v.optional(v.picklist(['edge', 'core', 'distribution']), 'edge'),
      v.description('optional, where virtual-gateway should reside'),
    ),
    underlay: v.optional(
      v.partial(
        v.object({
          as_base: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [65001] })),
          routed_id_prefix: v.pipe(v.string(), v.metadata({ examples: ['/24'] })),
          subnet: v.pipe(v.string(), v.metadata({ examples: ['10.255.240.0/20'] })),
        }),
      ),
    ),
  }),
  v.description('EVPN Options'),
)

export type JunosEvpnOptionsSchema = v.InferOutput<typeof JunosEvpnOptionsSchema>

export const JunosEvpnTopologySchema = v.object({
  id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  name: v.optional(v.string()),
  pod_names: v.optional(
    v.pipe(v.record(v.string(), v.string()), v.description('Property key is the pod number')),
  ),
  switches: v.pipe(
    v.array(
      v.object({
        deviceprofile_id: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['6a1deab1-96df-4fa2-8455-d5253f943d06'] })),
        ),
        downlink_ips: v.optional(v.pipe(v.array(v.string()), v.metadata({ readOnly: true }))),
        downlinks: v.optional(v.pipe(v.array(v.string()), v.metadata({ readOnly: true }))),
        esilaglinks: v.optional(v.array(v.string())),
        evpn_id: v.optional(v.pipe(v.number(), v.integer())),
        mac: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        pod: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)), 1),
          v.description(
            'optionally, for distribution / access / esilag-access, they can be placed into different pods.\ne.g. \n* for CLOS, to group dist / access switches into pods\n* for ERB/CRB, to group dist / esilag-access into pods',
          ),
        ),
        role: v.optional(
          v.pipe(
            v.picklist([
              'core',
              'distribution',
              'access',
              'collapsed-core',
              'none',
              'esilag-access',
            ]),
            v.description('use `role`==`none` to remove a switch from the topology'),
          ),
        ),
        site_id: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1916d52a-4a90-11e5-8b45-1258369c38a9'] })),
        ),
        uplinks: v.optional(v.pipe(v.array(v.string()), v.metadata({ readOnly: true }))),
      }),
    ),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export type JunosEvpnTopologySchema = v.InferOutput<typeof JunosEvpnTopologySchema>

export const JunosOspfAreasSchema = v.pipe(
  v.object({
    networks: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.object({
            auth_keys: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.description('if `auth_type`==`md5`. The property key is the key number'),
              ),
            ),
            auth_password: v.optional(
              v.pipe(
                v.string(),
                v.description('if `auth_type`==`password`, the password, max length is 8'),
              ),
            ),
            auth_type: v.pipe(
              v.optional(v.picklist(['none', 'md5', 'password']), 'none'),
              v.description('auth type'),
            ),
            dead_interval: v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
            ),
            hello_interval: v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)),
            ),
            interface_type: v.pipe(
              v.optional(v.picklist(['nbma', 'p2p', 'p2mp']), 'nbma'),
              v.description('interface type (nbma = non-broadcast multi-access)'),
            ),
            passive: v.pipe(
              v.optional(v.boolean(), false),
              v.description('whether to send OSPF-Hello'),
            ),
          }),
        ),
        v.description(
          'networks to participate in an OSPF area. The property key is the network name',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.picklist(['default', 'stub', 'nssa']), 'default'),
      v.description('OSPF type, default (default) / stub / nssa'),
    ),
  }),
  v.description('Junos OSPF areas'),
)

export type JunosOspfAreasSchema = v.InferOutput<typeof JunosOspfAreasSchema>

export const JunosSnmpConfigSchema = v.object({
  client_list: v.optional(
    v.array(
      v.partial(
        v.object({
          client_list_name: v.pipe(v.string(), v.metadata({ examples: ['clist-1'] })),
          clients: v.array(v.pipe(v.string(), v.metadata({ examples: ['151.140.101.218/32'] }))),
        }),
      ),
    ),
  ),
  contact: v.optional(v.pipe(v.string(), v.metadata({ examples: ['cns@juniper.net'] }))),
  description: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['Juniper QFX Series Switch - 1K_5LA'] })),
  ),
  enabled: v.optional(v.boolean(), true),
  engine_id: v.optional(
    v.picklist(['local', 'engine-id-suffix', 'use-default-ip-address', 'use-mac-address']),
  ),
  location: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Las Vegas, NV'] }))),
  name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['TGH-1K-QFX10K'] }))),
  trap_groups: v.optional(
    v.array(
      v.object({
        categories: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['authentication'] }))),
        ),
        group_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Categories list can refer to https://www.juniper.net/documentation/software/topics/task/configuration/snmp-trap-groups-configuring-junos-nm.html',
            ),
            v.metadata({ examples: ['profiler'] }),
          ),
        ),
        targets: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['172.29.158.19'] }))),
        ),
        version: v.optional(v.picklist(['v1', 'v2', 'all']), 'v2'),
      }),
    ),
  ),
  v2c_config: v.optional(
    v.array(
      v.partial(
        v.object({
          authorization: v.pipe(v.string(), v.metadata({ examples: ['read-only'] })),
          client_list_name: v.pipe(
            v.string(),
            v.description('client_list_name here should refer to client_list above'),
            v.metadata({ examples: ['clist-1'] }),
          ),
          community_name: v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
          view: v.pipe(
            v.string(),
            v.description('view name here should be defined in views above'),
            v.metadata({ examples: ['all'] }),
          ),
        }),
      ),
    ),
  ),
  v3_config: v.optional(
    v.partial(
      v.object({
        notify: v.array(
          v.partial(
            v.object({ name: v.string(), tag: v.string(), type: v.picklist(['trap', 'inform']) }),
          ),
        ),
        notify_filter: v.array(
          v.partial(
            v.object({
              contents: v.array(
                v.partial(
                  v.object({
                    include: v.boolean(),
                    oid: v.pipe(v.string(), v.metadata({ examples: ['1.3.6.1.4.1'] })),
                  }),
                ),
              ),
              profile_name: v.string(),
            }),
          ),
        ),
        target_address: v.array(
          v.object({
            address: v.optional(v.string()),
            address_mask: v.optional(v.string()),
            port: v.optional(v.pipe(v.number(), v.integer()), 161),
            tag_list: v.optional(
              v.pipe(v.string(), v.description('<refer to notify tag, can be multiple with blank')),
            ),
            target_address_name: v.optional(v.string()),
            target_parameters: v.optional(
              v.pipe(v.string(), v.description('refer to notify target parameters name')),
            ),
          }),
        ),
        target_parameters: v.array(
          v.partial(
            v.object({
              message_processing_model: v.picklist(['v1', 'v2c', 'v3']),
              name: v.string(),
              notify_filter: v.pipe(
                v.string(),
                v.description('refer to profile-name in notify-filter'),
              ),
              security_level: v.picklist(['authentication', 'none', 'privacy']),
              security_model: v.picklist(['usm', 'v1', 'v2c']),
              security_name: v.pipe(
                v.string(),
                v.description('refer to security_name in usm'),
                v.metadata({ examples: ['m01620'] }),
              ),
            }),
          ),
        ),
        usm: v.partial(
          v.object({
            'engine-id': v.pipe(
              v.string(),
              v.description('required only if `engine_type`==`remote_engine`'),
              v.metadata({ examples: ['00:00:00:0b:00:00:70:10:6f:08:b6:3f'] }),
            ),
            engine_type: v.picklist(['remote_engine', 'local_engine']),
            users: v.array(
              v.partial(
                v.object({
                  authentication_password: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(7)),
                    v.description(
                      'Not required if `authentication_type`==`authentication-none`\ninclude alphabetic, numeric, and special characters, but it cannot include control characters. ',
                    ),
                  ),
                  authentication_type: v.pipe(
                    v.picklist([
                      'authentication-md5',
                      'authentication-sha',
                      'authentication-sha224',
                      'authentication-sha256',
                      'authentication-sha384',
                      'authentication-sha512',
                      'authentication-none',
                    ]),
                    v.description(
                      'sha224, sha256, sha384, sha512 are supported in 21.1 and newer release',
                    ),
                  ),
                  encryption_password: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(8)),
                    v.description(
                      'Not required if `encryption_type`==`privacy-none`\ninclude alphabetic, numeric, and special characters, but it cannot include control characters',
                    ),
                  ),
                  encryption_type: v.picklist([
                    'privacy-aes128',
                    'privacy-des',
                    'privacy-3des',
                    'privacy-none',
                  ]),
                  name: v.string(),
                }),
              ),
            ),
          }),
        ),
        vacm: v.partial(
          v.object({
            access: v.array(
              v.partial(
                v.object({
                  group_name: v.string(),
                  prefix_list: v.array(
                    v.partial(
                      v.object({
                        context_prefix: v.pipe(
                          v.string(),
                          v.description('only required if `type`==`context_prefix`'),
                          v.metadata({ examples: ['iil'] }),
                        ),
                        notify_view: v.pipe(
                          v.string(),
                          v.description('refer to view name'),
                          v.metadata({ examples: ['all'] }),
                        ),
                        read_view: v.pipe(
                          v.string(),
                          v.description('refer to view name'),
                          v.metadata({ examples: ['all'] }),
                        ),
                        security_level: v.picklist(['privacy', 'authentication', 'none']),
                        security_model: v.picklist(['any', 'usm', 'v1', 'v2c']),
                        type: v.literal('default_context_prefix'),
                        write_view: v.pipe(
                          v.string(),
                          v.description('refer to view name'),
                          v.metadata({ examples: ['all'] }),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
            ),
            security_to_group: v.partial(
              v.object({
                content: v.array(
                  v.partial(
                    v.object({
                      group: v.pipe(v.string(), v.description('refer to group_name under access')),
                      security_name: v.string(),
                    }),
                  ),
                ),
                security_model: v.picklist(['usm', 'v1', 'v2c']),
              }),
            ),
          }),
        ),
      }),
    ),
  ),
  views: v.optional(
    v.partial(
      v.object({
        include: v.pipe(v.boolean(), v.description('if the root oid configured is included')),
        oid: v.pipe(v.string(), v.metadata({ examples: ['1.3.6.1'] })),
        view_name: v.pipe(v.string(), v.metadata({ examples: ['all'] })),
      }),
    ),
  ),
})

export type JunosSnmpConfigSchema = v.InferOutput<typeof JunosSnmpConfigSchema>

export const JunosVrfInstanceSchema = v.pipe(
  v.object({
    extra_routes: v.record(
      v.string(),
      v.pipe(
        v.partial(v.object({ via: v.pipe(v.string(), v.ipv4()) })),
        v.description('The property key is a CIDR'),
      ),
    ),
    networks: v.array(v.string()),
  }),
  v.description(''),
)

export type JunosVrfInstanceSchema = v.InferOutput<typeof JunosVrfInstanceSchema>

export const JunosVrrpGroupSchema = v.pipe(
  v.object({
    auth_key: v.optional(v.pipe(v.string(), v.description('if `auth_type`==`md5`'))),
    auth_password: v.optional(v.pipe(v.string(), v.description('if `auth_type`==`simple`'))),
    auth_type: v.optional(v.picklist(['md5', 'simple']), 'md5'),
    networks: v.optional(
      v.pipe(
        v.record(v.string(), v.partial(v.object({ ip: v.string() }))),
        v.description('The property key is the network name'),
      ),
    ),
  }),
  v.description('Junos VRRP group'),
)

export type JunosVrrpGroupSchema = v.InferOutput<typeof JunosVrrpGroupSchema>

export const LicenseSchema = v.pipe(
  v.partial(
    v.object({
      amendments: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  created_time: v.number(),
                  end_time: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
                  id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                  modified_time: v.number(),
                  quantity: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
                  start_time: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.metadata({ readOnly: true }),
                  ),
                  subscription_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                  type: v.pipe(
                    v.picklist([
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
                    ]),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.metadata({ readOnly: true }),
      ),
      entitled: v.pipe(
        v.record(v.string(), v.pipe(v.number(), v.integer())),
        v.description(
          'Property key is license type (e.g. SUB-MAN)  and Property value is the number of licenses entitled.',
        ),
        v.metadata({ readOnly: true }),
      ),
      licenses: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  created_time: v.number(),
                  end_time: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('end date of the license term'),
                    v.metadata({ readOnly: true }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  modified_time: v.number(),
                  order_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                  org_id: v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  quantity: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('number of devices entitled for this license'),
                    v.metadata({ readOnly: true }),
                  ),
                  remaining_quantity: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of licences left in this subscription'),
                  ),
                  start_time: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('start date of the license term'),
                    v.metadata({ readOnly: true }),
                  ),
                  subscription_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                  type: v.pipe(
                    v.picklist([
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
                    ]),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('list of registered licenses'),
        v.metadata({ readOnly: true }),
      ),
      summary: v.pipe(
        v.record(v.string(), v.pipe(v.number(), v.integer())),
        v.description(
          'Property key is license type (e.g. SUB-MAN) and Property value is the number of licenses consumed.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('License'),
)

export type LicenseSchema = v.InferOutput<typeof LicenseSchema>

export const MapNodeSchema = v.pipe(
  v.object({
    edges: v.optional(v.record(v.string(), v.string())),
    name: v.string(),
    position: v.optional(v.object({ x: v.number(), y: v.number() })),
  }),
  v.description('Nodes on maps'),
)

export type MapNodeSchema = v.InferOutput<typeof MapNodeSchema>

export const MapSchema = v.pipe(
  v.object({
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    flags: v.optional(
      v.pipe(v.object({}), v.description('name/val pair objects for location engine to use')),
    ),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    height: v.optional(
      v.pipe(v.number(), v.description('when type=image, height of the image map')),
    ),
    height_m: v.optional(v.number()),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    latlng_br: v.optional(
      v.pipe(
        v.partial(v.object({ lat: v.string(), lng: v.string() })),
        v.description('when type=google, latitude / longitude of the bottom-right corner'),
      ),
    ),
    latlng_tl: v.optional(
      v.pipe(
        v.partial(v.object({ lat: v.string(), lng: v.string() })),
        v.description('when type=google, latitude / longitude of the top-left corner'),
      ),
    ),
    locked: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether this map is considered locked down'),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.optional(v.pipe(v.string(), v.description('The name of the map'))),
    occupancy_limit: v.optional(v.pipe(v.number(), v.integer())),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    orientation: v.pipe(
      v.optional(v.number(), 0),
      v.description('orientation of the map, 0 means up is north, 90 means up is west'),
    ),
    origin_x: v.optional(v.pipe(v.number(), v.description('the user-annotated x origin, pixels'))),
    origin_y: v.optional(v.pipe(v.number(), v.description('the user-annotated y origin, pixels'))),
    ppm: v.optional(v.pipe(v.number(), v.description('when type=image, pixels per meter'))),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    sitesurvey_path: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                coordinate: v.string(),
                id: v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                name: v.string(),
                nodes: v.pipe(v.array(MapNodeSchema), v.minLength(0)),
              }),
            ),
          ),
          v.minLength(0),
        ),
        v.description('sitesurvey_path'),
      ),
    ),
    thumbnail_url: v.optional(
      v.pipe(
        v.string(),
        v.description('when type=image, the url for the thumbnail image / preview'),
        v.metadata({ readOnly: true }),
      ),
    ),
    type: v.optional(v.picklist(['image', 'google']), 'image'),
    url: v.optional(
      v.pipe(v.string(), v.description('when type=image, the url'), v.metadata({ readOnly: true })),
    ),
    use_auto_orientation: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether this map uses autooreintation values or ignores them'),
    ),
    use_auto_placement: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether this map uses autoplacement values or ignores them'),
    ),
    view: v.optional(
      v.pipe(
        v.nullable(v.picklist(['roadmap', 'satellite', 'hybrid', 'terrain'])),
        v.description('when type=google'),
      ),
    ),
    wall_path: v.optional(
      v.pipe(
        v.partial(
          v.object({
            coordinate: v.string(),
            name: v.string(),
            nodes: v.pipe(v.array(MapNodeSchema), v.minLength(0)),
          }),
        ),
        v.description('a JSON blob for wall definition (same format as wayfinding_path)'),
      ),
    ),
    wayfinding: v.optional(
      v.pipe(
        v.partial(
          v.object({
            micello: v.partial(
              v.object({
                account_key: v.string(),
                default_level_id: v.pipe(v.number(), v.integer()),
                map_id: v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              }),
            ),
            snap_to_path: v.boolean(),
          }),
        ),
        v.description('properties related to wayfinding'),
      ),
    ),
    wayfinding_path: v.optional(
      v.pipe(
        v.partial(
          v.object({
            coordinate: v.string(),
            nodes: v.pipe(v.array(MapNodeSchema), v.minLength(0)),
          }),
        ),
        v.description('a JSON blob for wayfinding (using Dijkstra’s algorithm)'),
      ),
    ),
    width: v.optional(v.pipe(v.number(), v.description('when type=image, width of the image map'))),
    width_m: v.optional(v.number()),
  }),
  v.description('Map'),
)

export type MapSchema = v.InferOutput<typeof MapSchema>

export const MxedgeDasSchema = v.pipe(
  v.object({
    coa_servers: v.optional(
      v.pipe(
        v.array(
          v.object({
            disable_event_timestamp_check: v.pipe(
              v.optional(v.boolean(), false),
              v.description('whether to disable Event-Timestamp Check'),
            ),
            enabled: v.optional(v.boolean()),
            host: v.optional(
              v.pipe(
                v.string(),
                v.description('this server configured to send CoA|DM to mist edges'),
              ),
            ),
            port: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 3799),
              v.description('mist edges will allow this host on this port'),
            ),
            secret: v.optional(v.string()),
          }),
        ),
        v.description(
          'dynamic authorization clients configured to send CoA|DM to mist edges on port 3799',
        ),
      ),
    ),
    enabled: v.optional(v.boolean(), false),
  }),
  v.description(
    'configure cloud-assisted dynamic authorization service on this cluster of mist edges',
  ),
)

export type MxedgeDasSchema = v.InferOutput<typeof MxedgeDasSchema>

export const MxclusterNacSchema = v.pipe(
  v.object({
    acct_server_port: v.optional(v.pipe(v.number(), v.integer()), 1813),
    auth_server_port: v.optional(v.pipe(v.number(), v.integer()), 1812),
    client_ips: v.optional(
      v.record(
        v.string(),
        v.pipe(
          v.partial(
            v.object({
              secret: v.pipe(v.string(), v.description('if different from above')),
              site_id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('present only for 3rd party clients'),
                v.metadata({ examples: ['00000000-0000-0000-1234-000000000000'] }),
              ),
              vendor: v.pipe(
                v.string(),
                v.description("if not specified, we'll try to determine it dynamically"),
              ),
            }),
          ),
          v.description('Property key is the RADIUS Client IP/Subnet.'),
        ),
      ),
    ),
    enabled: v.optional(v.boolean()),
    secret: v.optional(v.pipe(v.string(), v.metadata({ examples: ['testing123'] }))),
  }),
  v.description(''),
)

export type MxclusterNacSchema = v.InferOutput<typeof MxclusterNacSchema>

export const MxclusterRadsecSchema = v.pipe(
  v.object({
    acct_servers: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              host: v.optional(v.pipe(v.string(), v.description('ip / hostname of RADIUS server'))),
              port: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 1813),
                v.description('Acct port of RADIUS server'),
              ),
              secret: v.optional(v.pipe(v.string(), v.description('secret of RADIUS server'))),
              ssids: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description(
                    'list of ssids that will use this server if match_ssid is true and match is found',
                  ),
                ),
              ),
            }),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
        ),
      ),
    ),
    auth_servers: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              host: v.optional(v.pipe(v.string(), v.description('ip / hostname of RADIUS server'))),
              keywrap_enabled: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('if used for Mist APs, enable keywrap algorithm. Default is false'),
                ),
              ),
              keywrap_format: v.optional(
                v.pipe(v.picklist(['hex', 'ascii']), v.description('if used for Mist APs')),
              ),
              keywrap_kek: v.optional(
                v.pipe(v.string(), v.description('if used for Mist APs, encryption key')),
              ),
              keywrap_mack: v.optional(
                v.pipe(
                  v.string(),
                  v.description('if used for Mist APs, Message Authentication Code Key'),
                ),
              ),
              port: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 1812),
                v.description('Auth port of RADIUS server'),
              ),
              secret: v.optional(v.pipe(v.string(), v.description('secret of RADIUS server'))),
              ssids: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description(
                    'list of ssids that will use this server if match_ssid is true and match is found',
                  ),
                ),
              ),
            }),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'list of RADIUS authentication servers, order matters where the first one is treated as primary',
        ),
      ),
    ),
    enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('whether to enable service on Mist Edge i.e. RADIUS proxy over TLS'),
      ),
    ),
    match_ssid: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'whether to match ssid in request message to select from a subset of RADIUS servers',
        ),
      ),
    ),
    proxy_hosts: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'hostnames or IPs for Mist AP to use as the TLS Server (i.e. they are reachable from AP) in addition to `tunterm_hosts`',
        ),
      ),
    ),
    server_selection: v.pipe(
      v.optional(v.picklist(['ordered', 'unordered']), 'ordered'),
      v.description(
        'ordered (default) / unordered. When ordered, Mist Edge will prefer and go back to the first radius server if possible',
      ),
    ),
    source: v.pipe(
      v.optional(v.picklist(['tunnel', 'oob', 'any']), 'any'),
      v.description('Specify source address to use when connecting to RADIUS servers'),
    ),
  }),
  v.description('MxEdge Radsec Configuration'),
)

export type MxclusterRadsecSchema = v.InferOutput<typeof MxclusterRadsecSchema>

export const SiteTuntermMonitoringSchema = v.object({
  host: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('can be ip, ipv6, hostname'),
      v.metadata({ examples: ['10.2.8.15'] }),
    ),
  ),
  port: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('when `protocol`==`tcp`'),
      v.metadata({ examples: [80] }),
    ),
  ),
  protocol: v.optional(
    v.pipe(v.picklist(['arp', 'ping', 'tcp']), v.metadata({ examples: ['tcp'] })),
  ),
  timeout: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 300),
    v.metadata({ examples: [300] }),
  ),
})

export type SiteTuntermMonitoringSchema = v.InferOutput<typeof SiteTuntermMonitoringSchema>

export const MxclusterSchema = v.pipe(
  v.object({
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    mist_das: v.optional(MxedgeDasSchema),
    mist_nac: v.optional(MxclusterNacSchema),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.optional(v.string()),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    proxy: v.optional(
      v.pipe(
        v.partial(
          v.object({
            url: v.pipe(v.string(), v.metadata({ examples: ['http://proxy.corp.com:8080/'] })),
          }),
        ),
        v.description('Proxy Configuration to talk to Mist'),
      ),
    ),
    radsec: v.optional(MxclusterRadsecSchema),
    radsec_tls: v.optional(v.partial(v.object({ keypair: v.string() }))),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    tunterm_ap_subnets: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('list of subnets where we allow AP to establish Mist Tunnels from'),
      ),
    ),
    tunterm_dhcpd_config: v.optional(
      v.pipe(
        v.pipe(
          v.looseObject({
            enabled: v.optional(v.boolean(), false),
            servers: v.optional(v.array(v.string())),
            type: v.optional(v.literal('relay'), 'relay'),
          }),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['enabled', 'servers', 'type'].includes(key) ||
                v.safeParse(
                  v.object({
                    enabled: v.optional(v.boolean(), false),
                    servers: v.optional(v.array(v.string())),
                    type: v.optional(v.literal('relay'), 'relay'),
                  }),
                  value,
                ).success,
            ),
          ),
        ),
        v.description(
          'DHCP server/relay configuration of Mist Tunneled VLANs. The property key is the VLAN ID',
        ),
      ),
    ),
    tunterm_extra_routes: v.optional(
      v.pipe(
        v.record(v.string(), v.partial(v.object({ via: v.string() }))),
        v.description('extra routes for Mist Tunneled VLANs. The property key is a CIDR'),
      ),
    ),
    tunterm_hosts: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
        ),
      ),
    ),
    tunterm_hosts_order: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('list of index of tunterm_hosts'),
      ),
    ),
    tunterm_hosts_selection: v.pipe(
      v.optional(v.picklist(['shuffle', 'shuffle-by-site', 'ordered']), 'shuffle'),
      v.description(
        'Ordering of tunterm_hosts for mxedge within the same mxcluster. \n* When `shuffle`, the ordering of tunterm_hosts is randomized by the device’s MAC. \n* When `shuffle-by-site`, we shuffle by site_id+tunnel_id (so when client connects to a specific Tunnel, it will go to the same (order of) mxedge, and we load-balancing between tunnels). \n* When `ordered`, the order is decided by tunterm_hosts_order',
      ),
    ),
    tunterm_monitoring: v.optional(v.array(SiteTuntermMonitoringSchema)),
    tunterm_monitoring_disabled: v.optional(v.boolean()),
  }),
  v.description('mxCluster'),
)

export type MxclusterSchema = v.InferOutput<typeof MxclusterSchema>

export const MxedgeSchema = v.pipe(
  v.object({
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['95ddd29a-6a3c-929e-a431-51a5b09f36a6'], readOnly: true }),
      ),
    ),
    magic: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ examples: ['L-NpT5gi-ADR8WTFd4EiQPY3cP5WdSoD'], readOnly: true }),
      ),
    ),
    model: v.pipe(v.string(), v.metadata({ examples: ['ME-100'] })),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    mxagent_registered: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    mxcluster_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('MxCluster this MxEdge belongs to'),
        v.metadata({ examples: ['572586b7-f97b-a22b-526c-8b97a3f609c4'] }),
      ),
    ),
    mxedge_mgmt: v.optional(
      v.partial(
        v.object({
          mist_password: v.pipe(v.string(), v.metadata({ examples: ['MIST_PASSWORD'] })),
          root_password: v.pipe(v.string(), v.metadata({ examples: ['ROOT_PASSWORD'] })),
        }),
      ),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['Guest'] })),
    ntp_servers: v.optional(v.array(v.string())),
    oob_ip_config: v.optional(
      v.pipe(
        v.object({
          dns: v.pipe(
            v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['"8.8.8.8"'] }))), [
              '8.8.8.8',
              '8.8.4.4',
            ]),
            v.description('if `type`=`static`'),
          ),
          gateway: v.optional(
            v.pipe(
              v.string(),
              v.description('if `type`=`static`'),
              v.metadata({ examples: ['10.2.1.254'] }),
            ),
          ),
          ip: v.optional(
            v.pipe(
              v.string(),
              v.description('if `type`=`static`'),
              v.metadata({ examples: ['10.2.1.2'] }),
            ),
          ),
          netmask: v.optional(
            v.pipe(
              v.string(),
              v.description('if `type`=`static`'),
              v.metadata({ examples: ['255.255.255.0'] }),
            ),
          ),
          type: v.pipe(
            v.optional(v.picklist(['static', 'dhcp']), 'dhcp'),
            v.metadata({ examples: ['static'] }),
          ),
        }),
        v.description('ip configuration of the Mist Edge out-of-band management interface'),
      ),
    ),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    proxy: v.optional(
      v.partial(
        v.object({
          url: v.pipe(
            v.string(),
            v.description('Proxy Configuration to talk to Mist'),
            v.metadata({ examples: ['http://proxy.internal:8080/'] }),
          ),
        }),
      ),
    ),
    services: v.optional(
      v.pipe(
        v.array(v.optional(v.string(), 'tunterm')),
        v.description('list of services to run, tunterm only for now'),
      ),
    ),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    tunterm_dhcpd_config: v.optional(
      v.pipe(
        v.pipe(
          v.looseObject({
            enabled: v.optional(v.boolean(), false),
            servers: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description('list of DHCP servers; required if `type`==`relay`'),
              ),
            ),
            type: v.optional(v.literal('relay'), 'relay'),
          }),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['enabled', 'servers', 'type'].includes(key) ||
                v.safeParse(
                  v.object({
                    enabled: v.optional(v.boolean(), false),
                    servers: v.optional(
                      v.pipe(
                        v.array(v.string()),
                        v.description('list of DHCP servers; required if `type`==`relay`'),
                      ),
                    ),
                    type: v.optional(v.literal('relay'), 'relay'),
                  }),
                  value,
                ).success,
            ),
          ),
        ),
        v.description('global and per-VLAN. The property key is the VLAN ID'),
      ),
    ),
    tunterm_extra_routes: v.optional(
      v.pipe(
        v.record(v.string(), v.partial(v.object({ via: v.string() }))),
        v.description('The property key is a CIDR'),
      ),
    ),
    tunterm_igmp_snooping_config: v.optional(
      v.object({
        enabled: v.optional(v.boolean(), false),
        querier: v.optional(
          v.partial(
            v.object({
              max_response_time: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('querier’s query response interval, in tenths-of-seconds'),
                v.metadata({ examples: [10] }),
              ),
              mtu: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('the MTU we use (needed when forming large IGMPv3 Reports)'),
                v.metadata({ examples: [1500] }),
              ),
              query_interval: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('querier’s query interval, in seconds'),
                v.metadata({ examples: [125] }),
              ),
              robustness: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(7)),
                v.description('querier’s robustness '),
              ),
              version: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('querier’s maximum protocol version'),
                v.metadata({ examples: [3] }),
              ),
            }),
          ),
        ),
        vlan_ids: v.optional(
          v.pipe(
            v.array(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] }))),
            v.description('the list of vlans on which tunterm performs IGMP snooping'),
          ),
        ),
      }),
    ),
    tunterm_ip_config: v.optional(
      v.pipe(
        v.object({
          gateway: v.pipe(v.string(), v.metadata({ examples: ['10.2.1.254'] })),
          ip: v.pipe(
            v.string(),
            v.description('untagged VLAN'),
            v.metadata({ examples: ['10.2.1.1'] }),
          ),
          netmask: v.pipe(v.string(), v.metadata({ examples: ['255.255.255.0'] })),
        }),
        v.description('ip configuration of the Mist Tunnel interface'),
      ),
    ),
    tunterm_monitoring: v.optional(v.array(SiteTuntermMonitoringSchema)),
    tunterm_other_ip_configs: v.optional(
      v.pipe(
        v.record(v.string(), v.object({ ip: v.string(), netmask: v.string() })),
        v.description('ip configs by VLAN ID. The property key is the VLAN ID'),
      ),
    ),
    tunterm_port_config: v.optional(
      v.pipe(
        v.object({
          downstream_ports: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('list of ports to be used for downstream (to AP) purpose'),
            ),
          ),
          separate_upstream_downstream: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'weather to separate upstream / downstream ports. default is false where all ports will be used.',
            ),
          ),
          upstream_port_vlan_id: v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 1),
            v.description('native VLAN id for upstream ports'),
            v.metadata({ examples: [30] }),
          ),
          upstream_ports: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('list of ports to be used for upstrea purpose (to LAN)'),
            ),
          ),
        }),
        v.description('ethernet port configurations'),
      ),
    ),
    tunterm_registered: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    tunterm_switch_config: v.optional(
      v.pipe(
        v.pipe(
          v.partial(v.looseObject({ enabled: v.boolean() })),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['enabled'].includes(key) ||
                v.safeParse(
                  v.partial(
                    v.object({
                      port_vlan_id: v.pipe(v.number(), v.integer()),
                      vlan_ids: v.array(v.union([v.pipe(v.number(), v.integer()), v.string()])),
                    }),
                  ),
                  value,
                ).success,
            ),
          ),
        ),
        v.description('if custom vlan settings are desired'),
      ),
    ),
    versions: v.optional(v.partial(v.object({ mxagent: v.string(), tuntnerm: v.string() }))),
  }),
  v.description('MxEdge'),
)

export type MxedgeSchema = v.InferOutput<typeof MxedgeSchema>

export const MxedgeMgmtSchema = v.partial(
  v.object({ mist_password: v.string(), root_password: v.string() }),
)

export type MxedgeMgmtSchema = v.InferOutput<typeof MxedgeMgmtSchema>

export const MxedgeUpgradeResponseSchema = v.pipe(
  v.object({
    channel: v.pipe(v.string(), v.minCodePoints(1)),
    counts: v.object({
      failed: v.pipe(v.number(), v.integer()),
      queued: v.pipe(v.number(), v.integer()),
      success: v.pipe(v.number(), v.integer()),
      upgrading: v.pipe(v.number(), v.integer()),
    }),
    id: v.pipe(v.string(), v.minCodePoints(1)),
    status: v.pipe(v.string(), v.minCodePoints(1)),
    strategy: v.pipe(v.string(), v.minCodePoints(1)),
    versions: v.object({}),
  }),
  v.description(''),
)

export type MxedgeUpgradeResponseSchema = v.InferOutput<typeof MxedgeUpgradeResponseSchema>

export const MxtunnelSchema = v.pipe(
  v.object({
    anchor_mxtunnel_ids: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1e970fec-0a7a-4d73-a472-3ef3b6a456aa'] }),
          ),
        ),
        v.description('list of anchor mxtunnels used for forming edge to edge tunnels'),
      ),
    ),
    auto_preemption: v.optional(
      v.partial(
        v.object({
          day_of_week: v.picklist(['any', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']),
          enabled: v.pipe(v.boolean(), v.description('whether auto preemption should happen')),
          time_of_day: v.pipe(
            v.string(),
            v.description(
              'any / HH:MM (24-hour format). Preemption will happen within 15 mins of this time',
            ),
          ),
        }),
      ),
    ),
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    hello_interval: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(300))), 60),
      v.description(
        'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by `hello_retries`.',
      ),
    ),
    hello_retries: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(30))),
      7,
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    ipsec: v.optional(
      v.partial(
        v.object({
          dns_servers: v.nullable(v.array(v.string())),
          dns_suffix: v.array(v.string()),
          enabled: v.boolean(),
          extra_routes: v.array(
            v.partial(v.object({ dest: v.string(), next_hop: v.pipe(v.string(), v.ipv4()) })),
          ),
          split_tunnel: v.boolean(),
          use_mxedge: v.boolean(),
        }),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    mtu: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1500)), 0),
      v.description('0 to enable PMTU, 552-1500 to start PMTU with a lower MTU'),
    ),
    mxcluster_ids: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('list of mxclusters to deploy this tunnel to'),
      ),
    ),
    name: v.optional(v.nullable(v.string())),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    protocol: v.optional(v.picklist(['udp', 'ip']), 'udp'),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    vlan_ids: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('list of vlan_ids that will be used'),
      ),
    ),
  }),
  v.description('MxTunnel'),
)

export type MxtunnelSchema = v.InferOutput<typeof MxtunnelSchema>

export const NacRuleMatchingSchema = v.object({
  auth_type: v.optional(v.picklist(['cert', 'idp', 'mab', 'psk']), 'cert'),
  nactags: v.optional(v.array(v.string())),
  port_types: v.optional(v.array(v.picklist(['wireless', 'wired']))),
  site_ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('list of site ids to match'),
    ),
  ),
  sitegroup_ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('list of sitegroup ids to match'),
    ),
  ),
})

export type NacRuleMatchingSchema = v.InferOutput<typeof NacRuleMatchingSchema>

export const NacRuleSchema = v.object({
  action: v.picklist(['allow', 'block']),
  apply_tags: v.optional(
    v.pipe(v.array(v.string()), v.description('all optional, this goes into Access-Accept')),
  ),
  created_time: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  enabled: v.pipe(v.optional(v.boolean(), true), v.description('enabled or not')),
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.minCodePoints(1),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  matching: v.optional(NacRuleMatchingSchema),
  modified_time: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  name: v.string(),
  not_matching: v.optional(NacRuleMatchingSchema),
  order: v.optional(
    v.pipe(v.number(), v.description('the order of the rule, lower value implies higher priority')),
  ),
  org_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type NacRuleSchema = v.InferOutput<typeof NacRuleSchema>

export const NacTagSchema = v.object({
  created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  gbp_tag: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('if `type`==`gbp_tag`')),
  ),
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  match: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description('if `type`==`match`'),
    ),
  ),
  modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  org_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  radius_group: v.optional(v.pipe(v.string(), v.description('if `type`==`radius_group`'))),
  type: v.picklist(['match', 'radius_group', 'vlan', 'gbp_tag']),
  values: v.optional(v.pipe(v.array(v.string()), v.description('if `type`==`match`'))),
  vlan: v.optional(v.pipe(v.string(), v.description('if `type`==`vlan`'))),
})

export type NacTagSchema = v.InferOutput<typeof NacTagSchema>

export const RemoteSyslogSchema = v.object({
  archive: v.optional(
    v.partial(
      v.object({
        files: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [111] })),
        size: v.pipe(v.string(), v.metadata({ examples: ['5m'] })),
      }),
    ),
  ),
  console: v.optional(
    v.partial(
      v.object({
        contents: v.array(
          v.partial(
            v.object({
              facility: v.picklist([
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
              severity: v.picklist([
                'any',
                'alert',
                'emergency',
                'critical',
                'warning',
                'info',
                'notice',
                'error',
              ]),
            }),
          ),
        ),
      }),
    ),
  ),
  enabled: v.optional(v.boolean(), false),
  files: v.optional(
    v.array(
      v.partial(
        v.object({
          archive: v.partial(
            v.object({
              files: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
              size: v.pipe(v.string(), v.metadata({ examples: ['5m'] })),
            }),
          ),
          contents: v.array(
            v.partial(
              v.object({
                facility: v.picklist([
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
                severity: v.picklist([
                  'any',
                  'alert',
                  'emergency',
                  'critical',
                  'warning',
                  'info',
                  'notice',
                  'error',
                ]),
              }),
            ),
          ),
          explicit_priority: v.boolean(),
          file: v.pipe(v.string(), v.metadata({ examples: ['file-name'] })),
          match: v.pipe(
            v.string(),
            v.metadata({ examples: ['!alarm|ntp|errors.crc_error[chan]'] }),
          ),
          structured_data: v.boolean(),
        }),
      ),
    ),
  ),
  network: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'if source_address is configured, will use the vlan firstly otherwise use source_ip',
      ),
    ),
  ),
  send_to_all_servers: v.optional(v.boolean(), true),
  servers: v.optional(
    v.array(
      v.object({
        contents: v.optional(
          v.array(
            v.partial(
              v.object({
                facility: v.picklist([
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
                severity: v.picklist([
                  'any',
                  'alert',
                  'emergency',
                  'critical',
                  'warning',
                  'info',
                  'notice',
                  'error',
                ]),
              }),
            ),
          ),
        ),
        explicit_priority: v.optional(v.boolean()),
        facility: v.optional(
          v.picklist([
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
        host: v.optional(v.pipe(v.string(), v.metadata({ examples: ['syslogd.internal'] }))),
        match: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['!alarm|ntp|errors.crc_error[chan]'] })),
        ),
        port: v.optional(v.pipe(v.number(), v.integer()), 514),
        protocol: v.optional(v.picklist(['udp', 'tcp']), 'udp'),
        routing_instance: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['routing-instance-name'] })),
        ),
        severity: v.optional(
          v.picklist([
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
        source_address: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'if source_address is configured, will use the vlan firstly otherwise use source_ip',
            ),
          ),
        ),
        structured_data: v.optional(v.boolean()),
        tag: v.optional(v.string()),
      }),
    ),
  ),
  time_format: v.optional(v.picklist(['millisecond', 'year', 'year millisecond'])),
  users: v.optional(
    v.array(
      v.partial(
        v.object({
          contents: v.array(
            v.partial(
              v.object({
                facility: v.picklist([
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
                severity: v.picklist([
                  'any',
                  'alert',
                  'emergency',
                  'critical',
                  'warning',
                  'info',
                  'notice',
                  'error',
                ]),
              }),
            ),
          ),
          match: v.pipe(
            v.string(),
            v.metadata({ examples: ['"!alarm|ntp|errors.crc_error[chan]"'] }),
          ),
          user: v.pipe(v.string(), v.metadata({ examples: ['*'] })),
        }),
      ),
    ),
  ),
})

export type RemoteSyslogSchema = v.InferOutput<typeof RemoteSyslogSchema>

export const TemplateSwitchMatchingSchema = v.pipe(
  v.partial(
    v.object({
      enable: v.boolean(),
      rules: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.looseObject({
                additional_config_cmds: v.array(v.string()),
                match_role: v.pipe(v.string(), v.description('role to match')),
                name: v.string(),
                port_config: v.record(v.string(), JunosPortConfigSchema),
                switch_mgmt: v.object({
                  ap_affinity_threshold: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['10'] })),
                  ),
                  config_revert_timer: v.optional(v.pipe(v.number(), v.integer()), 10),
                  dhcp_option_fqdn: v.pipe(
                    v.optional(v.boolean(), false),
                    v.description('Enable to provide the FQDN with DHCP option 81'),
                  ),
                  mxedge_proxy_host: v.optional(v.string()),
                  mxedge_proxy_port: v.optional(v.pipe(v.number(), v.integer()), 2222),
                  use_mxedge_proxy: v.optional(v.boolean(), false),
                }),
              }),
            ),
            v.check((input) =>
              Object.entries(input).every(
                ([key, value]) =>
                  [
                    'additional_config_cmds',
                    'match_role',
                    'name',
                    'port_config',
                    'switch_mgmt',
                  ].includes(key) ||
                  v.safeParse(
                    v.pipe(
                      v.string(),
                      v.description(
                        'property key define the type of matching, value is the string to match. e.g: `match_name[0:3]`, `match_name[2:6]`, `match_model`,  `match_model[0-6]`',
                      ),
                    ),
                    value,
                  ).success,
              ),
            ),
          ),
        ),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  v.description('Switch template'),
)

export type TemplateSwitchMatchingSchema = v.InferOutput<typeof TemplateSwitchMatchingSchema>

export const NetworktemplateSchema = v.pipe(
  v.partial(
    v.object({
      additional_config_cmds: v.array(v.string()),
      created_time: v.pipe(v.number(), v.metadata({ readOnly: true })),
      dhcp_snooping: JunosDhcpSnoopingSchema,
      dns_servers: v.array(v.string()),
      dns_suffix: v.array(v.string()),
      extra_routes: v.record(
        v.string(),
        v.pipe(
          v.partial(v.object({ via: v.pipe(v.string(), v.description('Next-hop address')) })),
          v.description('Property key is the destination CIDR or network name'),
        ),
      ),
      group_tags: v.object({}),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      mist_nac: v.pipe(
        v.partial(v.object({ enabled: v.boolean(), network: v.string() })),
        v.description('enable mist_nac to use radsec'),
      ),
      modified_time: v.pipe(v.number(), v.metadata({ readOnly: true })),
      name: v.string(),
      networks: v.pipe(
        v.record(
          v.string(),
          v.partial(
            v.object({
              subnet: v.pipe(v.string(), v.metadata({ examples: ['192.168.1.0/24'] })),
              vlan_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
            }),
          ),
        ),
        v.description('The property key is network name'),
      ),
      ntp_servers: v.array(v.string()),
      org_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      port_usages: v.pipe(
        v.pipe(
          v.partial(v.looseObject({ dynamic: JunosPortUsagesDynamicSchema })),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['dynamic'].includes(key) || v.safeParse(JunosPortUsagesSchema, value).success,
            ),
          ),
        ),
        v.description('The property key is the port profile name'),
      ),
      radius_config: JunosRadiusConfigSchema,
      remote_syslog: RemoteSyslogSchema,
      snmp_config: JunosSnmpConfigSchema,
      switch_matching: TemplateSwitchMatchingSchema,
      switch_mgmt: v.object({
        config_revert: v.optional(v.pipe(v.number(), v.integer()), 10),
        protect_re: v.optional(v.object({ enabled: v.optional(v.boolean(), false) })),
        root_password: v.optional(v.string()),
        tacacs: v.optional(
          v.partial(
            v.object({
              acct_servers: v.array(
                v.object({
                  host: v.optional(v.string()),
                  port: v.optional(v.string()),
                  secret: v.optional(v.string()),
                  timeout: v.optional(v.pipe(v.number(), v.integer()), 10),
                }),
              ),
              enabled: v.boolean(),
              network: v.string(),
              tacplus_servers: v.array(
                v.object({
                  host: v.optional(v.string()),
                  port: v.optional(v.string()),
                  secret: v.optional(v.string()),
                  timeout: v.optional(v.pipe(v.number(), v.integer()), 10),
                }),
              ),
            }),
          ),
        ),
      }),
      vrf_config: v.object({ enabled: v.optional(v.boolean(), false) }),
      vrf_instances: v.pipe(
        v.record(
          v.string(),
          v.partial(
            v.object({
              extra_routes: v.pipe(
                v.record(
                  v.string(),
                  v.partial(
                    v.object({ via: v.pipe(v.string(), v.description('Next-hop address')) }),
                  ),
                ),
                v.description('Property key is the destination CIDR (e.g. "10.0.0.0/8")'),
              ),
              networks: v.array(v.string()),
            }),
          ),
        ),
        v.description('Property key is the VRF name'),
      ),
    }),
  ),
  v.description('Network Template'),
)

export type NetworktemplateSchema = v.InferOutput<typeof NetworktemplateSchema>

export const NoteSchema = v.partial(
  v.object({ note: v.pipe(v.string(), v.description('Some text note describing the intent')) }),
)

export type NoteSchema = v.InferOutput<typeof NoteSchema>

export const OauthAppStatusSchema = v.partial(
  v.object({
    accounts: v.pipe(
      v.array(
        v.partial(
          v.object({
            account_id: v.pipe(v.string(), v.description('Linked apps(zoom/teams) account id')),
            error: v.pipe(
              v.string(),
              v.description(
                'This error is provided only when the apps(zoom) account refresh token fails in the backend',
              ),
            ),
            last_status: v.pipe(
              v.union([v.pipe(v.number(), v.integer()), v.string()]),
              v.description(
                'Is the last data pull for apps(zoom/teams) account is successful or not',
              ),
            ),
            last_sync: v.union([v.pipe(v.number(), v.integer()), v.string()]),
            linked_by: v.pipe(
              v.string(),
              v.description('First name of the user who linked the apps(zoom/teams) account'),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                'Name of the company whose (zoom/teams) account mist has subscribed to',
              ),
            ),
          }),
        ),
      ),
      v.description('List of linked apps(zoom/teams) account details'),
    ),
    authorization_url: v.pipe(
      v.string(),
      v.description('Only if `forward_url` is set in the request'),
    ),
    linked: v.pipe(
      v.boolean(),
      v.description(
        'OAuth application linked status, is mist portal authorized with the OAuth appliation',
      ),
    ),
  }),
)

export type OauthAppStatusSchema = v.InferOutput<typeof OauthAppStatusSchema>

export const OrgSchema = v.pipe(
  v.object({
    alarmtemplate_id: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    allow_mist: v.optional(v.boolean(), true),
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    msp_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    name: v.string(),
    orggroup_ids: v.optional(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      [],
    ),
    session_expiry: v.optional(v.number(), 1440),
  }),
  v.description(
    'An organization usualy represents a customer - which has inventories, licenses. An Organization can contain multiple sites. A site usually represents a deployment at the same location (a campus, an office).',
  ),
)

export type OrgSchema = v.InferOutput<typeof OrgSchema>

export const OrgAutoRulesSchema = v.pipe(
  v.object({
    expression: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          '"[0:3]"            // "abcdef" -> "abc"\n"split(.)[1]"      // "a.b.c" -> "b"\n"split(-)[1][0:3]" // "a1234-b5678-c90" -> "b56"  ',
        ),
        v.metadata({ examples: ['split(.)[1]'] }),
      ),
    ),
    model: v.optional(v.string()),
    prefix: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['XX-'] }))),
    src: v.picklist([
      'name',
      'subnet',
      'lldp_system_name',
      'dns_suffix',
      'model',
      'lldp_port_desc',
    ]),
    subnet: v.optional(v.string()),
    suffix: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-YY'] }))),
    value: v.optional(v.string()),
  }),
  v.description('auto_rules in org settings'),
)

export type OrgAutoRulesSchema = v.InferOutput<typeof OrgAutoRulesSchema>

export const OrgDeviceUpgradeResponseSchema = v.object({
  enable_p2p: v.optional(
    v.pipe(v.boolean(), v.description('whether to allow local AP-to-AP FW upgrade')),
  ),
  force: v.optional(
    v.pipe(
      v.boolean(),
      v.description('whether to force upgrade when requested version is same as running version'),
    ),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.minCodePoints(1),
    ),
    v.description('unique id for the upgrade'),
    v.metadata({ readOnly: true }),
  ),
  start_time: v.optional(v.pipe(v.number(), v.description('upgrade start time in epoch'))),
  status: v.optional(
    v.pipe(
      v.picklist(['created', 'in_progress', 'completed', 'canceled']),
      v.description('status upgrade is in'),
    ),
  ),
  strategy: v.pipe(
    v.optional(v.literal('big_bang'), 'big_bang'),
    v.description('upgrade strategy'),
  ),
  target_version: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('version to upgrade to')),
  ),
  upgrades: v.optional(
    v.array(
      v.partial(
        v.object({
          site_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          upgrade: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              start_time: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('upgrade start time in epoch'),
              ),
              status: v.pipe(
                v.picklist(['created', 'in_progress', 'completed', 'cancelled']),
                v.description('status upgrade is in'),
              ),
              targets: v.partial(
                v.object({
                  downloaded: v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                    ),
                    v.description('devices which have the firmware downloaded'),
                  ),
                  failed: v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                    ),
                    v.description('devices which have the failed to upgrade'),
                  ),
                  reboot_in_progress: v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                    ),
                    v.description('devices which are rebooting'),
                  ),
                  rebooted: v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                    ),
                    v.description('devices which have rebooted successfully'),
                  ),
                  scheduled: v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                    ),
                    v.description('devices which cloud has scheduled an upgrade'),
                  ),
                  skipped: v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                    ),
                    v.description(
                      'devices which have skipped upgrade since requested version was same as running version. Use `force` to always upgrade',
                    ),
                  ),
                  upgraded: v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                    ),
                    v.description('devices which have upgraded successfully'),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
  ),
})

export type OrgDeviceUpgradeResponseSchema = v.InferOutput<typeof OrgDeviceUpgradeResponseSchema>

export const OrgInfoSchema = v.pipe(
  v.object({
    alarmtemplate_id: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    allow_mist: v.optional(v.boolean(), true),
    created_time: v.optional(
      v.pipe(v.number(), v.metadata({ examples: [1652905706], readOnly: true })),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['2818e386-8dec-2562-9ede-5b8a0fbbdc71'], readOnly: true }),
    ),
    modified_time: v.optional(
      v.pipe(v.number(), v.metadata({ examples: [1652905706], readOnly: true })),
    ),
    msp_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['b9d42c2e-88ee-41f8-b798-f009ce7fe909'] }),
      ),
    ),
    msp_logo_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('logo uploaded by the MSP with advanced tier, only present if provided'),
        v.metadata({
          examples: ['https://.../logo/b9d42c2e-88ee-41f8-b798-f009ce7fe909.jpeg'],
          readOnly: true,
        }),
      ),
    ),
    msp_name: v.optional(
      v.pipe(
        v.string(),
        v.description('name of the msp the org belongs to'),
        v.metadata({ examples: ['MSP'], readOnly: true }),
      ),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['Org'] })),
    orggroup_ids: v.optional(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    session_expiry: v.pipe(v.optional(v.number(), 1440), v.metadata({ examples: [1440] })),
  }),
  v.description(''),
)

export type OrgInfoSchema = v.InferOutput<typeof OrgInfoSchema>

export const TacacsSchema = v.partial(
  v.object({
    acct_servers: v.array(
      v.object({
        host: v.optional(v.string()),
        port: v.optional(v.pipe(v.number(), v.integer())),
        secret: v.optional(v.string()),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(90)), 10),
      }),
    ),
    enabled: v.boolean(),
    network: v.pipe(v.string(), v.description('which network the TACACS server resides')),
    tacplus_servers: v.array(
      v.object({
        host: v.optional(v.string()),
        port: v.optional(v.pipe(v.number(), v.integer())),
        secret: v.optional(v.string()),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(90)), 10),
      }),
    ),
  }),
)

export type TacacsSchema = v.InferOutput<typeof TacacsSchema>

export const SimpleAlertSchema = v.pipe(
  v.partial(
    v.object({
      arp_failure: v.object({
        client_count: v.optional(v.pipe(v.number(), v.integer()), 10),
        duration: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(60)), 20),
          v.description('failing within minutes'),
        ),
        incident_count: v.optional(v.pipe(v.number(), v.integer()), 10),
      }),
      dhcp_failure: v.object({
        client_count: v.optional(v.pipe(v.number(), v.integer()), 10),
        duration: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(60)), 10),
          v.description('failing within minutes'),
        ),
        incident_count: v.optional(v.pipe(v.number(), v.integer()), 20),
      }),
      dns_failure: v.object({
        client_count: v.optional(v.pipe(v.number(), v.integer()), 20),
        duration: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(60)), 10),
          v.description('failing within minutes'),
        ),
        incident_count: v.optional(v.pipe(v.number(), v.integer()), 30),
      }),
    }),
  ),
  v.description(
    'Set of heuristic rules will be enabled when marvis subscription is not available.\nIt triggers when, in a Z minute window, there are more than Y distinct client encountring over X failures',
  ),
)

export type SimpleAlertSchema = v.InferOutput<typeof SimpleAlertSchema>

export const OrgSettingSchema = v.pipe(
  v.object({
    auto_device_naming: v.optional(
      v.partial(v.object({ enable: v.boolean(), rules: v.nullable(v.array(OrgAutoRulesSchema)) })),
    ),
    auto_deviceprofile_assignment: v.optional(
      v.partial(v.object({ enable: v.boolean(), rules: v.nullable(v.array(OrgAutoRulesSchema)) })),
    ),
    auto_site_assignment: v.optional(
      v.partial(v.object({ enable: v.boolean(), rules: v.nullable(v.array(OrgAutoRulesSchema)) })),
    ),
    blacklist_url: v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: ['https://papi.s3.amazonaws.com/blacklist/xxx...'],
          readOnly: true,
        }),
      ),
    ),
    cacerts: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
              ],
            }),
          ),
        ),
        v.description('list of PEM-encoded ca certs'),
      ),
    ),
    celona: v.optional(
      v.partial(
        v.object({
          api_key: v.pipe(
            v.string(),
            v.metadata({ examples: ['$2a$04$OkaLCoJn6rDjR8ha.oduQVDST3.kJNIrte'] }),
          ),
          api_prefix: v.pipe(v.string(), v.metadata({ examples: ['cc3273fcb016470e'] })),
        }),
      ),
    ),
    cloudshark: v.optional(
      v.partial(
        v.object({
          apitoken: v.pipe(v.string(), v.metadata({ examples: ['accbd6f10c6d05c3'] })),
          url: v.pipe(
            v.string(),
            v.description('if using CS Enteprise'),
            v.metadata({ examples: ['https://cloudshark.hosted.domain'] }),
          ),
        }),
      ),
    ),
    cradlepoint: v.optional(
      v.partial(
        v.object({
          cp_api_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['84446d61-2206-4ea5-855a-0043f980be54'] }),
          ),
          cp_api_key: v.pipe(
            v.string(),
            v.metadata({ examples: ['79c329da9893e34099c7d8ad5cb9c941'] }),
          ),
          ecm_api_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['73446d61-2206-4ea5-855a-0043f980be62'] }),
          ),
          ecm_api_key: v.pipe(
            v.string(),
            v.metadata({ examples: ['68b329da9893e34099c7d8ad5cb9c940'] }),
          ),
        }),
      ),
    ),
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    device_cert: v.optional(
      v.pipe(
        v.partial(
          v.object({
            cert: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
                ],
              }),
            ),
            key: v.pipe(v.string(), v.metadata({ examples: ['-----BEGIN PRI...'] })),
          }),
        ),
        v.description('common device cert, optional'),
      ),
    ),
    device_updown_threshold: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30)), 0),
      v.description(
        'enable threshold-based device down delivery via \n1) device-updowns webhooks topic, \n2) Mist Alert Framework; e.g. send AP/SW/GW down event only if AP/SW/GW Up is not seen within the threshold in minutes; 0 - 240, default is 0 (trigger immediate)',
      ),
    ),
    disable_pcap: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'whether to disallow Mist to analyze pcap files (this is required for marvis pcap)',
      ),
    ),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    gateway_mgmt: v.optional(
      v.partial(
        v.object({
          app_probing: v.partial(
            v.object({
              apps: v.pipe(
                v.array(v.string()),
                v.description('app-keys from /api/v1/const/applications'),
              ),
            }),
          ),
          app_usage: v.boolean(),
          tacacs: TacacsSchema,
        }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    installer: v.optional(
      v.partial(
        v.object({
          allow_all_devices: v.boolean(),
          allow_all_sites: v.boolean(),
          extra_site_ids: v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ examples: ['4ac1dcf4-9d8b-7211-65c4-057819f0862b'] }),
            ),
          ),
          grace_period: v.number(),
        }),
      ),
    ),
    juniper: v.optional(
      v.partial(
        v.object({
          accounts: v.array(v.partial(v.object({ linked_by: v.string(), name: v.string() }))),
          customer_name: v.string(),
          linked: v.boolean(),
        }),
      ),
    ),
    mgmt: v.optional(
      v.pipe(
        v.object({
          mxtunnel_ids: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.metadata({ examples: ['08cd7499-5841-51c8-e663-fb16b6f3b45e'] }),
                ),
              ),
              v.description('list of Mist Tunnels'),
            ),
          ),
          use_mxtunnel: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'whether to use Mist Tunnel for mgmt connectivity,  this takes precedence over use_wxtunnel',
            ),
          ),
          use_wxtunnel: v.pipe(
            v.optional(v.boolean(), false),
            v.description('whether to use wxtunnel for mgmt connectivity'),
          ),
        }),
        v.description('management-related properties'),
      ),
    ),
    mist_nac: v.optional(
      v.partial(
        v.object({
          cacerts: v.pipe(
            v.string(),
            v.description('the CA certs we use to verify client certs'),
            v.metadata({
              examples: [
                '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
              ],
            }),
          ),
          default_idp_id: v.pipe(
            v.string(),
            v.description(
              'use this IDP when no explicit realm present in the incoming username/CN OR when no IDP is explicitly mapped to the incoming realm.',
            ),
          ),
          idps: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: ['4c441a74-d0de-32c4-78a7-a05e00d080ae'],
                    readOnly: true,
                  }),
                ),
                realm: v.pipe(
                  v.array(v.pipe(v.string(), v.metadata({ examples: ['abc'] }))),
                  v.description(
                    'which realm should trigger this IDP.\nwe extract user realm from\n1. Username-AVP (`mist.com` from john@mist.com)\n2. Cert CN ',
                  ),
                ),
              }),
            ),
          ),
          server_cert: v.pipe(
            v.partial(
              v.object({
                cert: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
                    ],
                  }),
                ),
                key: v.pipe(v.string(), v.metadata({ examples: ['-----BEGIN PRI...'] })),
              }),
            ),
            v.description('radius server cert to be presented in EAP TLS'),
          ),
        }),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    msp_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    mxedge_mgmt: v.optional(MxedgeMgmtSchema),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    password_policy: v.optional(
      v.pipe(
        v.object({
          enabled: v.pipe(
            v.optional(v.boolean(), false),
            v.description('whether the policy is enabled'),
          ),
          freshness: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('days, required if password policy is enabled'),
              v.metadata({ examples: [60] }),
            ),
          ),
          min_length: v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 8),
            v.description('required password length'),
          ),
          requires_special_char: v.pipe(
            v.optional(v.boolean(), false),
            v.description('whether to require special character'),
          ),
          requires_two_factor_auth: v.pipe(
            v.optional(v.boolean(), false),
            v.description('whether to require two-factor auth'),
          ),
        }),
        v.description('password policy'),
      ),
    ),
    pcap: v.optional(
      v.object({
        bucket: v.optional(v.pipe(v.string(), v.metadata({ examples: ['myorg-pcap'] }))),
        max_pkt_len: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(128)), 128),
          v.description('max_len of non-management packets to capture'),
          v.metadata({ examples: [128] }),
        ),
      }),
    ),
    pcap_bucket_verified: v.optional(v.boolean()),
    remote_syslog: v.optional(RemoteSyslogSchema),
    security: v.optional(
      v.object({
        disable_local_ssh: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'whether to disable local SSH (by default, local SSH is enabled with allow_mist in Org is enabled',
            ),
          ),
        ),
        fips_zeroize_password: v.optional(
          v.pipe(
            v.string(),
            v.description('password required to zeroize devices (FIPS) on site level'),
            v.metadata({ examples: ['NUKETHESITE'] }),
          ),
        ),
        limit_ssh_access: v.pipe(
          v.optional(v.boolean(), false),
          v.description('whether to allow certain SSH keys to SSH into the AP (see Site:Setting)'),
        ),
      }),
    ),
    simple_alert: v.optional(SimpleAlertSchema),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    switch_mgmt: v.optional(
      v.object({
        ap_affinity_threshold: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 12),
          v.description(
            'If the field is set in both site/setting and org/setting, the value from site/setting will be used.',
          ),
          v.metadata({ examples: [10] }),
        ),
      }),
    ),
    tags: v.optional(v.pipe(v.array(v.string()), v.description('list of tags'))),
    ui_idle_timeout: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(480)), 0),
      v.description(
        'automatically logout the user when UI session is inactive. `0` means disabled',
      ),
      v.metadata({ examples: [10] }),
    ),
    vpn_options: v.optional(
      v.partial(
        v.object({
          as_base: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295)),
        }),
      ),
    ),
  }),
  v.description('Org Settings'),
)

export type OrgSettingSchema = v.InferOutput<typeof OrgSettingSchema>

export const OrggroupSchema = v.pipe(
  v.object({
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    msp_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    name: v.string(),
    org_ids: v.optional(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
  }),
  v.description('Organizations Group'),
)

export type OrggroupSchema = v.InferOutput<typeof OrggroupSchema>

export const PortalTemplateSchema = v.pipe(
  v.object({
    accessCodeAlternateEmail: v.optional(
      v.pipe(v.string(), v.description('“Please provide valid alternate email”')),
    ),
    alignment: v.optional(
      v.pipe(v.string(), v.description('defines alignment on portal. “left” is default.')),
    ),
    authButtonAmazon: v.optional(v.pipe(v.string(), v.description('label for Amazon auth button'))),
    authButtonAzure: v.optional(v.pipe(v.string(), v.description('label for Azure auth button'))),
    authButtonEmail: v.optional(v.pipe(v.string(), v.description('label for Email auth button'))),
    authButtonFacebook: v.optional(
      v.pipe(v.string(), v.description('label for Facebook auth button')),
    ),
    authButtonGoogle: v.optional(v.pipe(v.string(), v.description('label for Google auth button'))),
    authButtonMicrosoft: v.optional(
      v.pipe(v.string(), v.description('label for Microsoft auth button')),
    ),
    authButtonPassphrase: v.optional(
      v.pipe(v.string(), v.description('label for passphrase auth button')),
    ),
    authButtonSms: v.optional(v.pipe(v.string(), v.description('label for SMS auth button'))),
    authButtonSponsor: v.optional(
      v.pipe(v.string(), v.description('label for Sponsor auth button')),
    ),
    authLabel: v.optional(v.pipe(v.string(), v.description('“Connect to WiFi with”'))),
    backLink: v.optional(
      v.pipe(v.string(), v.description('label of the link to go back to /logon')),
    ),
    color: v.optional(v.pipe(v.string(), v.description('“#1074bc”'))),
    colorDark: v.optional(v.pipe(v.string(), v.description('“#0b5183”'))),
    colorLight: v.optional(v.pipe(v.string(), v.description('“#3589c6”'))),
    company: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether company field is required'),
    ),
    companyError: v.optional(
      v.pipe(v.string(), v.description('error message when company not provided')),
    ),
    companyLabel: v.optional(v.pipe(v.string(), v.description('label of company field'))),
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    email: v.pipe(v.optional(v.boolean(), false), v.description('whether email field is required')),
    emailAccessDomainError: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'error message when a user has valid social login but doesn’t match specified email domains.',
        ),
      ),
    ),
    emailCancel: v.optional(v.pipe(v.string(), v.description('“Cancel”'))),
    emailCodeError: v.optional(
      v.pipe(v.string(), v.description('“Please provide valid alternate email”')),
    ),
    emailError: v.optional(
      v.pipe(v.string(), v.description('error message when email not provided')),
    ),
    emailFieldLabel: v.optional(v.pipe(v.string(), v.description('“Enter your email address”'))),
    emailLabel: v.optional(v.pipe(v.string(), v.description('label of email field'))),
    emailMessage: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '“We will email you an authentication code which you can use to connect to the WiFi network.”',
        ),
      ),
    ),
    emailSubmit: v.optional(v.pipe(v.string(), v.description('“Send Access Code”'))),
    emailTitle: v.optional(v.pipe(v.string(), v.description('“Sign in with Email”'))),
    field1: v.optional(v.pipe(v.boolean(), v.description('whether to ask field1'))),
    field1Error: v.optional(
      v.pipe(v.string(), v.description('error message when field1 not provided')),
    ),
    field1Label: v.optional(v.pipe(v.string(), v.description('label of field1'))),
    field1Required: v.optional(
      v.pipe(v.boolean(), v.description('whether field1 is required field')),
    ),
    field2: v.optional(v.pipe(v.boolean(), v.description('whether to ask field2'))),
    field2Error: v.optional(
      v.pipe(v.string(), v.description('error message when field2 not provided')),
    ),
    field2Label: v.optional(v.pipe(v.string(), v.description('label of field2'))),
    field2Required: v.optional(
      v.pipe(v.boolean(), v.description('whether field2 is required field')),
    ),
    field3: v.optional(v.pipe(v.boolean(), v.description('whether to ask field3'))),
    field3Error: v.optional(
      v.pipe(v.string(), v.description('error message when field3 not provided')),
    ),
    field3Label: v.optional(v.pipe(v.string(), v.description('label of field3'))),
    field3Required: v.optional(
      v.pipe(v.boolean(), v.description('whether field3 is required field')),
    ),
    field4: v.optional(v.pipe(v.boolean(), v.description('whether to ask field4'))),
    field4Error: v.optional(
      v.pipe(v.string(), v.description('error message when field4 not provided')),
    ),
    field4Label: v.optional(v.pipe(v.string(), v.description('label of field4'))),
    field4Required: v.optional(
      v.pipe(v.boolean(), v.description('whether field4 is required field')),
    ),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    message: v.optional(v.pipe(v.string(), v.description('“Please enjoy the complimentary Wifi”'))),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.pipe(v.optional(v.boolean(), false), v.description('whether name field is required')),
    nameError: v.optional(
      v.pipe(v.string(), v.description('error message when name not provided')),
    ),
    nameLabel: v.optional(v.pipe(v.string(), v.description('label of name field'))),
    optout: v.optional(
      v.pipe(
        v.boolean(),
        v.description('whether to display “Do Not Store My Personal Information”'),
      ),
    ),
    optoutLabel: v.optional(
      v.pipe(v.string(), v.description('label for “Do Not Store My Personal Information”')),
    ),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    pageTitle: v.pipe(v.string(), v.description('“Welcome”')),
    passphraseCancel: v.optional(v.pipe(v.string(), v.description('“Cancel”'))),
    passphraseError: v.optional(
      v.pipe(v.string(), v.description('error message when invalid passphrase is provided')),
    ),
    passphraseLabel: v.optional(v.pipe(v.string(), v.description('Passphrase'))),
    passphraseMessage: v.optional(v.pipe(v.string(), v.description('“Login using passphrase”'))),
    passphraseSubmit: v.optional(v.pipe(v.string(), v.description('“Sign in”'))),
    passphraseTitle: v.optional(
      v.pipe(v.string(), v.description('Title for passphrase details page')),
    ),
    poweredBy: v.pipe(
      v.optional(v.boolean(), true),
      v.description('whether to show “Powered by Mist”'),
    ),
    requiredFieldLabel: v.optional(
      v.pipe(v.string(), v.description('label to denote required field')),
    ),
    signInLabel: v.optional(v.pipe(v.string(), v.description('label of the button to /signin'))),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    smsCarrierDefault: v.optional(v.pipe(v.string(), v.description('“Please Select”'))),
    smsCarrierError: v.optional(
      v.pipe(v.string(), v.description('“Please select a mobile carrier”')),
    ),
    smsCarrierFieldLabel: v.optional(
      v.pipe(v.string(), v.description('label for mobile carrier drop-down list')),
    ),
    smsCodeCancel: v.optional(
      v.pipe(v.string(), v.description('Label for cancel confirmation code submission')),
    ),
    smsCodeError: v.optional(
      v.pipe(v.string(), v.description('error message when confirmation code is invalid')),
    ),
    smsCodeFieldLabel: v.optional(v.pipe(v.string(), v.description('“Confirmation Code”'))),
    smsCodeMessage: v.optional(v.pipe(v.string(), v.description('“Enter the confirmation code”'))),
    smsCodeSubmit: v.optional(
      v.pipe(v.string(), v.description('Label for confirmation code submit button')),
    ),
    smsCodeTitle: v.optional(v.pipe(v.string(), v.description('“Access Code”'))),
    smsCountryFieldLabel: v.optional(v.pipe(v.string(), v.description('“Country Code”'))),
    smsCountryFormat: v.optional(v.pipe(v.string(), v.description('“+1”'))),
    smsHaveAccessCode: v.optional(
      v.pipe(
        v.string(),
        v.description('Label for checkbox to specify that the user has access code'),
      ),
    ),
    smsMessageFormat: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'format of access code sms message. {{code}} and {{duration}} are place holders and should be retained as is.',
        ),
      ),
    ),
    smsNumberCancel: v.optional(
      v.pipe(v.string(), v.description('label for canceling mobile details for SMS auth')),
    ),
    smsNumberError: v.optional(v.pipe(v.string(), v.description('“Invalid Mobile Number”'))),
    smsNumberFieldLabel: v.optional(
      v.pipe(v.string(), v.description('label for field to provide mobile number')),
    ),
    smsNumberFormat: v.optional(v.pipe(v.string(), v.description('“2125551212 (digits only)”'))),
    smsNumberMessage: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
        ),
      ),
    ),
    smsNumberSubmit: v.optional(
      v.pipe(v.string(), v.description('label for submit button for code generation')),
    ),
    smsNumberTitle: v.optional(v.pipe(v.string(), v.description('Title for phone number details'))),
    smsUsernameFormat: v.optional(v.pipe(v.string(), v.description('“username”'))),
    smsValidityDuration: v.optional(
      v.pipe(
        v.number(),
        v.description('how long confirmation code should be considered valid (in minutes)'),
      ),
    ),
    sponsorBackLink: v.optional(
      v.pipe(v.string(), v.description('“Go back and edit request form”')),
    ),
    sponsorCancel: v.optional(v.pipe(v.string(), v.description('“Cancel”'))),
    sponsorEmail: v.optional(v.pipe(v.string(), v.description('label for Sponsor Email'))),
    sponsorEmailError: v.optional(
      v.pipe(v.string(), v.description('“Please provide valid sponsor email”')),
    ),
    sponsorEmailTemplate: v.optional(
      v.pipe(
        v.string(),
        v.description('“html template to replace/override default sponsor email template”'),
      ),
    ),
    sponsorInfoApproved: v.optional(
      v.pipe(v.string(), v.description('“Your request was approved by”')),
    ),
    sponsorInfoDenied: v.optional(
      v.pipe(v.string(), v.description('“Your request was denied by”')),
    ),
    sponsorInfoPending: v.optional(
      v.pipe(v.string(), v.description('“Your notification has been sent to”')),
    ),
    sponsorName: v.optional(v.pipe(v.string(), v.description('label for Sponsor Name'))),
    sponsorNameError: v.optional(
      v.pipe(v.string(), v.description('“Please provide sponsor’s name”')),
    ),
    sponsorNotePending: v.optional(
      v.pipe(v.string(), v.description('“Please wait for them to acknowledge.”')),
    ),
    sponsorStatusApproved: v.optional(
      v.pipe(v.string(), v.description('text to display if sponsor approves request')),
    ),
    sponsorStatusDenied: v.optional(
      v.pipe(v.string(), v.description('text to display when sponsor denies request')),
    ),
    sponsorStatusPending: v.optional(
      v.pipe(v.string(), v.description('text to display if request is still pending')),
    ),
    sponsorSubmit: v.optional(
      v.pipe(
        v.string(),
        v.description('submit button label to notify sponsor about guest request'),
      ),
    ),
    tos: v.optional(v.boolean(), true),
    tosAcceptLabel: v.optional(
      v.pipe(v.string(), v.description('prefix of the label of the link to go to /tos')),
    ),
    tosError: v.optional(v.pipe(v.string(), v.description('error message when tos not accepted'))),
    tosLink: v.optional(v.pipe(v.string(), v.description('label of the link to go to /tos'))),
    tosText: v.optional(v.pipe(v.string(), v.description('text of the Terms of Service'))),
  }),
  v.description('Portal Template'),
)

export type PortalTemplateSchema = v.InferOutput<typeof PortalTemplateSchema>

export const PskSchema = v.pipe(
  v.object({
    admin_sso_id: v.optional(
      v.pipe(
        v.string(),
        v.description('sso id for psk created from psk portal'),
        v.metadata({ readOnly: true }),
      ),
    ),
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    email: v.optional(
      v.pipe(v.string(), v.description('email to send psk expiring notifications to')),
    ),
    expire_time: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer())), null),
      v.description(
        'Expire time for this PSK key (epoch time in seconds). Default `null` (as no expiration)',
      ),
      v.metadata({ examples: [1614990263] }),
    ),
    expiry_notification_time: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    mac: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'if `usage`==`single`, the mac that this PSK ties to, empty if `auto-binding`',
        ),
      ),
    ),
    max_usage: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.description(
        'For Org PSK Only. Max concurrent users for this PSK key. Default is 0 (unlimited)',
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.string(),
    note: v.optional(v.string()),
    notify_expiry: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If set to true, reminder notification will be sent when psk is about to expire',
      ),
    ),
    notify_on_create_or_edit: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If set to true, notification will be sent when psk is created or edited'),
      ),
    ),
    old_passphrase: v.optional(
      v.pipe(v.string(), v.description('previous passphrase of the PSK if it has been rotated')),
    ),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    passphrase: v.pipe(
      v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(64)),
      v.description('passphrase of the PSK (8-63 character or 64 in hex)'),
    ),
    role: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(32))),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    ssid: v.pipe(v.string(), v.description('SSID this PSK should be applicable to')),
    usage: v.optional(v.picklist(['multi', 'single']), 'multi'),
    vlan_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('VLAN for this PSK key')),
    ),
  }),
  v.description('PSK'),
)

export type PskSchema = v.InferOutput<typeof PskSchema>

export const PskPortalSchema = v.object({
  auth: v.pipe(
    v.optional(v.picklist(['sso', 'sponsor']), 'sso'),
    v.description('Note: `sponsor` not yet available'),
  ),
  bg_image_url: v.optional(v.string()),
  cleanup_psk: v.pipe(
    v.optional(v.boolean(), false),
    v.description('used to cleanup exited psk when portal delete or ssid changed'),
  ),
  created_time: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  expire_time: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('unit min'))),
  expiry_notification_time: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
      ),
    ),
  ),
  hide_psks_created_by_other_admins: v.pipe(
    v.optional(v.boolean(), false),
    v.description('only if `type`==`admin`'),
  ),
  id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  max_usage: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('`max_usage`==`0` means unlimited'),
  ),
  modified_time: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  name: v.string(),
  notify_expiry: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'If set to true, reminder notification will be sent when psk is about to expire',
      ),
    ),
  ),
  notify_on_create_or_edit: v.optional(v.boolean(), false),
  org_id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  passphrase_rules: v.optional(
    v.object({
      alphaberts_enabled: v.optional(v.boolean(), true),
      length: v.optional(v.pipe(v.number(), v.integer(), v.minValue(8), v.maxValue(63))),
      max_length: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(8), v.maxValue(63)),
          v.description(
            'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
          ),
        ),
      ),
      min_length: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(8), v.maxValue(63)),
          v.description(
            'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
          ),
        ),
      ),
      numerics_enabled: v.optional(v.boolean(), true),
      symbols: v.optional(v.pipe(v.string(), v.metadata({ examples: ['()[]{}_%@#&$'] }))),
      symbols_enabled: v.optional(v.boolean(), true),
    }),
  ),
  required_fields: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('what information to ask for (email is required by default)'),
    ),
  ),
  role: v.optional(v.string()),
  ssid: v.pipe(v.string(), v.description('intended SSID')),
  sso: v.optional(
    v.pipe(
      v.partial(
        v.object({
          allowed_roles: v.pipe(
            v.array(v.string()),
            v.description(
              '// allowed roles for accessing psk portal, if none, any role is permitted',
            ),
          ),
          idp_cert: v.string(),
          idp_sign_algo: v.string(),
          idp_sso_url: v.string(),
          issuer: v.string(),
          nameid_format: v.string(),
          role_mapping: v.pipe(
            v.record(v.string(), v.string()),
            v.description('Property key is the role name, property value is the SSO Attribute'),
          ),
          use_sso_role_for_psk_role: v.pipe(
            v.boolean(),
            v.description('if enabled, the `role` above will be ignored'),
          ),
        }),
      ),
      v.description('if `auth`==`sso`'),
    ),
  ),
  template_url: v.optional(v.pipe(v.string(), v.description('UI customization'))),
  thumbnail_url: v.optional(v.string()),
  type: v.optional(v.pipe(v.picklist(['byod', 'admin']), v.description('for personal psk portal'))),
  vlan_id: v.optional(v.pipe(v.number(), v.integer())),
})

export type PskPortalSchema = v.InferOutput<typeof PskPortalSchema>

export const ResponseInventorySchema = v.pipe(
  v.partial(
    v.object({
      added: v.array(v.string()),
      duplicated: v.array(v.string()),
      error: v.array(v.string()),
      inventory_added: v.pipe(
        v.array(
          v.object({
            mac: v.string(),
            magic: v.string(),
            model: v.string(),
            serial: v.string(),
            type: v.string(),
          }),
        ),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      inventory_duplicated: v.pipe(
        v.array(
          v.object({
            mac: v.string(),
            magic: v.string(),
            model: v.string(),
            serial: v.string(),
            type: v.string(),
          }),
        ),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type ResponseInventorySchema = v.InferOutput<typeof ResponseInventorySchema>

export const RfdiagSchema = v.pipe(
  v.object({
    duration: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.maxValue(180)), 180),
      v.description('recording length in seconds, max is 180. Default value is also 180.'),
    ),
    mac: v.optional(
      v.pipe(v.string(), v.description('if `type`==`client` or `asset`, mac of the device')),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'name of the recording, the name of the sdk client would be a good default choice',
      ),
    ),
    sdkclient_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('if `type`==`sdkclient`, sdkclient_id of this recording'),
      ),
    ),
    type: v.pipe(
      v.picklist(['sdkclient', 'client', 'asset']),
      v.description('sdkclient / client/ asset'),
    ),
  }),
  v.description('RF Diag'),
)

export type RfdiagSchema = v.InferOutput<typeof RfdiagSchema>

export const RfdiagResponseSchema = v.pipe(
  v.pipe(
    v.array(
      v.object({
        asset_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('if `type`==`asset`, id of the asset'),
          ),
        ),
        asset_name: v.optional(
          v.pipe(v.string(), v.description('if `type`==`asset`, name of the asset')),
        ),
        client_name: v.optional(
          v.pipe(v.string(), v.description('if `type`==`client`, hostname of the client')),
        ),
        duration: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('recording length in seconds, max is 120'),
        ),
        end_time: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('timestamp of end of recording'),
        ),
        frame_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of frames in the output'),
        ),
        id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        mac: v.optional(
          v.pipe(v.string(), v.description('if `type`==`client` or `asset`, mac of the device')),
        ),
        map_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.string(),
        next: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. id of the next recoding if present. Only valid for site survey.',
            ),
          ),
        ),
        raw_events: v.pipe(
          v.string(),
          v.description('URL to a JSON file that contains array of raw location diag events'),
        ),
        ready: v.pipe(v.boolean(), v.description('whether it’s ready for playback')),
        sdkclient_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('if `type`==`sdkclient`, sdkclient_id of this recording'),
          ),
        ),
        sdkclient_name: v.optional(
          v.pipe(v.string(), v.description('if `type`==`sdkclient`, name of the sdkclient')),
        ),
        sdkclient_uuid: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('if `type`==`sdkclient`, device_id of sdkclient'),
          ),
        ),
        start_time: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('timestamp of the recording (the start)'),
        ),
        type: v.pipe(
          v.picklist(['sdkclient', 'client', 'asset']),
          v.description('sdkclient / client / asset'),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'URL to a JSON file that contains an array of frames, each frame is the same format',
          ),
        ),
      }),
    ),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description('RF Diag response'),
)

export type RfdiagResponseSchema = v.InferOutput<typeof RfdiagResponseSchema>

export const RftemplateSchema = v.pipe(
  v.object({
    ant_gain_24: v.optional(v.pipe(v.number(), v.integer())),
    ant_gain_5: v.optional(v.pipe(v.number(), v.integer())),
    band_24: v.optional(ApRadioBandSchema),
    band_24_usage: v.pipe(
      v.optional(v.picklist(['24', '5', 'auto']), '24'),
      v.description(
        'If `band_24_usage`==`5`, by default, `band_5` properties is used, if specific channel/bandwidth/power/... If desired, use `band_5_on_24_radio`',
      ),
    ),
    band_5: v.optional(ApRadioBandSchema),
    band_5_on_24_radio: v.optional(ApRadioBandSchema),
    country_code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'optional, country code to use. If specified, this gets applied to all sites using the RF Template',
        ),
      ),
    ),
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    model_specific: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.partial(v.object({ band_24: ApRadioBandSchema, band_5: ApRadioBandSchema })),
        ),
        v.description(
          'overwrites for a specific model. If a band is specified, it will shadow the default. The property key is the model name (e.g. "AP63")',
        ),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.description('The name of the RF template')),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    scanning_enabled: v.optional(
      v.pipe(v.boolean(), v.description('whether scanning radio is enabled')),
    ),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('RF Template'),
)

export type RftemplateSchema = v.InferOutput<typeof RftemplateSchema>

export const RrmBandSchema = v.pipe(
  v.partial(
    v.object({
      bandwidth: v.pipe(
        v.union([v.literal(20), v.literal(40), v.literal(80), v.literal(160)]),
        v.description('proposed bandwidth'),
      ),
      channel: v.pipe(v.pipe(v.number(), v.integer()), v.description('proposed channel')),
      curr_bandwidht: v.pipe(
        v.union([v.literal(20), v.literal(40), v.literal(80), v.literal(160)]),
        v.description('current bandwidth'),
      ),
      curr_channel: v.pipe(v.pipe(v.number(), v.integer()), v.description('current channel')),
      curr_power: v.pipe(v.pipe(v.number(), v.integer()), v.description('current tx power')),
      curr_usage: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('current radio band'),
      ),
      power: v.pipe(v.pipe(v.number(), v.integer()), v.description('proposed tx power')),
      usage: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('proposed radio band')),
    }),
  ),
  v.description(''),
)

export type RrmBandSchema = v.InferOutput<typeof RrmBandSchema>

export const RrmBandMetricSchema = v.pipe(
  v.object({
    cochannel_neighbors: v.pipe(
      v.number(),
      v.description('average number of co-channel neighbors'),
    ),
    density: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      v.description(
        'defined by how APs can hear from one and another, 0 - 1 (everyone can hear everyone)',
      ),
    ),
    neighbors: v.pipe(v.number(), v.description('average number of neighbors')),
    noise: v.pipe(v.number(), v.description('average noise in dBm')),
  }),
  v.description(''),
)

export type RrmBandMetricSchema = v.InferOutput<typeof RrmBandMetricSchema>

export const RrmSchema = v.pipe(
  v.object({
    band_24: v.pipe(
      v.record(v.string(), RrmBandSchema),
      v.description('proposal on band 2.4G, key is ap_id, value is the proposal'),
    ),
    band_24_metric: RrmBandMetricSchema,
    band_5: v.pipe(
      v.record(v.string(), RrmBandSchema),
      v.description('proposal on band 5G, key is ap_id, value is the proposal'),
    ),
    band_5_metric: RrmBandMetricSchema,
    band_6: v.optional(
      v.pipe(
        v.record(v.string(), RrmBandSchema),
        v.description('proposal on band 6G, key is ap_id, value is the proposal'),
      ),
    ),
    band_6_metric: v.optional(RrmBandMetricSchema),
    rftemplate: RftemplateSchema,
    rftemplate_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    rftemplate_name: v.string(),
    status: v.picklist(['unknown', 'updating', 'ready']),
    timestamp: v.pipe(v.number(), v.description('time where the status was updated')),
  }),
  v.description('RRM'),
)

export type RrmSchema = v.InferOutput<typeof RrmSchema>

export const RssizoneSchema = v.pipe(
  v.object({
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    devices: v.pipe(
      v.pipe(
        v.array(
          v.object({
            device_id: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            rssi: v.pipe(v.pipe(v.number(), v.integer()), v.description('RSSI threshold')),
          }),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('List of devices and the respective RSSI values to be considered in the zone'),
    ),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.optional(v.pipe(v.string(), v.description('The name of the zone'))),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('RSSI Zone'),
)

export type RssizoneSchema = v.InferOutput<typeof RssizoneSchema>

export const SdkinviteSchema = v.pipe(
  v.object({
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    enabled: v.optional(v.boolean(), true),
    expire_time: v.optional(v.pipe(v.number(), v.integer())),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.description('name, will show up in mobile')),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    quota: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of time this invite can be used'),
      ),
    ),
    quota_limited: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether quota limiting is enabled'),
    ),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('SDK invite'),
)

export type SdkinviteSchema = v.InferOutput<typeof SdkinviteSchema>

export const SdktemplateSchema = v.pipe(
  v.object({
    bg_image: v.optional(v.string()),
    btn_flr_bgcolor: v.optional(v.string()),
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    default: v.optional(
      v.pipe(
        v.boolean(),
        v.description('whether this is the default template when there are multiple templates'),
      ),
    ),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    header_txt: v.optional(v.string()),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.description('name for identification purpose')),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    search_txtcolor: v.optional(v.string()),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    welcome_msg: v.optional(v.string()),
  }),
  v.description('SDK Template'),
)

export type SdktemplateSchema = v.InferOutput<typeof SdktemplateSchema>

export const WlanAirwatchSchema = v.pipe(
  v.partial(
    v.object({
      api_key: v.pipe(v.string(), v.description('API Key')),
      console_url: v.pipe(v.string(), v.description('console URL')),
      enabled: v.boolean(),
      password: v.pipe(v.string(), v.description('password')),
      username: v.pipe(v.string(), v.description('username')),
    }),
  ),
  v.description('airwatch wlan settings'),
)

export type WlanAirwatchSchema = v.InferOutput<typeof WlanAirwatchSchema>

export const WlanAppQosSchema = v.pipe(
  v.partial(
    v.object({
      apps: v.partial(
        v.object({
          'skype-business-video': v.partial(
            v.object({
              dscp: v.pipe(v.number(), v.integer()),
              dst_subnet: v.string(),
              src_subnet: v.string(),
            }),
          ),
          'skype-business-voice': v.partial(v.object({ dscp: v.pipe(v.number(), v.integer()) })),
        }),
      ),
      enabled: v.boolean(),
      others: v.pipe(
        v.array(
          v.partial(
            v.object({
              dscp: v.pipe(v.number(), v.integer()),
              dst_subnet: v.string(),
              port_ranges: v.string(),
              protocol: v.string(),
              src_subnet: v.string(),
            }),
          ),
        ),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  v.description('app qos wlan settings'),
)

export type WlanAppQosSchema = v.InferOutput<typeof WlanAppQosSchema>

export const WlanAuthSchema = v.pipe(
  v.object({
    anticlog_threshold: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(16), v.maxValue(32)), 16),
      v.description('SAE anti-clogging token threshold'),
    ),
    eap_reauth: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to trigger EAP reauth when the session ends'),
    ),
    enable_mac_auth: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to enable MAC Auth, uses the same auth_servers'),
    ),
    key_idx: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4)), 1),
      v.description('when type=wep'),
    ),
    keys: v.optional(
      v.pipe(
        v.array(v.nullable(v.string())),
        v.description(
          'when type=wep, four 10-character or 26-character hex string, null can be used. All keys, if provided, have to be in the same length',
        ),
      ),
    ),
    multi_psk_only: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to only use multi_psk'),
    ),
    owe: v.optional(v.string()),
    pairwise: v.pipe(
      v.optional(v.array(v.nullable(v.string())), ['wpa2-ccmp']),
      v.description(
        'when type=psk / eap, one or more of wpa2-ccmp / wpa1-tkip / wpa1-ccmp / wpa2-tkip',
      ),
    ),
    private_wlan: v.optional(
      v.pipe(
        v.boolean(),
        v.description('whether private wlan is enabled. only applicable to multi_psk mode'),
      ),
    ),
    psk: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(64))),
        v.description('when type=psk, 8-64 characters, or 64 hex characters'),
      ),
    ),
    type: v.optional(
      v.picklist(['open', 'psk', 'wep', 'eap', 'psk-tkip', 'psk-wpa2-tkip']),
      'open',
    ),
    wep_as_secondary_auth: v.optional(
      v.pipe(v.boolean(), v.description('enable WEP as secondary auth')),
    ),
  }),
  v.description('authentication wlan settings'),
)

export type WlanAuthSchema = v.InferOutput<typeof WlanAuthSchema>

export const WlanBonjourSchema = v.pipe(
  v.object({
    additional_vlan_ids: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description(
        'additional VLAN IDs (on the LAN side or from other WLANs) should we be forwarding bonjour queries/responses',
      ),
    ),
    enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'whether to enable bonjour for this WLAN. Once enabled, limit_bcast is assumed true, allow_mdns is assumed false',
      ),
    ),
    services: v.pipe(
      v.record(
        v.string(),
        v.object({
          disable_local: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'whether to prevent wireless clients to discover bonjour devices on the same WLAN',
            ),
          ),
          radius_groups: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'optional, if the service is further restricted for certain RADIUS groups',
              ),
            ),
          ),
          scope: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'how bonjour services should be discovered for the same WLAN, same_site (default) / same_map / same_ap',
              ),
            ),
          ),
        }),
      ),
      v.description('what services are allowed'),
    ),
  }),
  v.description('bonjour gateway wlan settings'),
)

export type WlanBonjourSchema = v.InferOutput<typeof WlanBonjourSchema>

export const WlanCiscoCwaSchema = v.pipe(
  v.object({
    allowed_hostnames: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('list of hostnames without http(s):// (matched by substring)'),
      ),
    ),
    allowed_subnets: v.optional(v.pipe(v.array(v.string()), v.description('list of CIDRs'))),
    blocked_subnets: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['192.168.0.0/16'] }))),
        v.description('list of blocked CIDRs'),
      ),
    ),
    enabled: v.optional(v.boolean(), false),
  }),
  v.description(
    'Cisco CWA (central web authentication) required RADIUS with COA in order to work. See CWA: https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine/115732-central-web-auth-00.html\n',
  ),
)

export type WlanCiscoCwaSchema = v.InferOutput<typeof WlanCiscoCwaSchema>

export const WlanHotspot20Schema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(v.boolean(), v.description('whether to enable hotspot 2.0 config')),
      operators: v.pipe(
        v.array(v.string()),
        v.description(
          'list of operators to support, options: att, google, tmobile, charter, boingo, hughes_systique, single_digits, global_reach',
        ),
      ),
      venue_name: v.pipe(v.string(), v.description('venue name, default is site name')),
    }),
  ),
  v.description('hostspot 2.0 wlan settings'),
)

export type WlanHotspot20Schema = v.InferOutput<typeof WlanHotspot20Schema>

export const WlanPortalSchema = v.pipe(
  v.object({
    amazon_client_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'amazon OAuth2 client id. This is optional. If not provided, it will use a default one.',
        ),
      ),
    ),
    amazon_client_secret: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'amazon OAuth2 client secret. If amazon_client_id was provided, provide a correspoinding value. Else leave blank.',
        ),
      ),
    ),
    amazon_email_domains: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
        ),
      ),
    ),
    amazon_enabled: v.optional(
      v.pipe(v.boolean(), v.description('whether amazon is enabled as a login method')),
    ),
    auth: v.pipe(
      v.optional(v.nullable(v.picklist(['none', 'email', 'external', 'sso'])), 'none'),
      v.description('authentication scheme'),
    ),
    azure_client_id: v.optional(
      v.pipe(v.nullable(v.string()), v.description('azure active directory app client id')),
    ),
    azure_client_secret: v.optional(
      v.pipe(v.nullable(v.string()), v.description('azure active directory app client secret')),
    ),
    azure_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('whether Azure Active Directory is enabled as a login method'),
      ),
    ),
    azure_tenant_id: v.optional(
      v.pipe(v.nullable(v.string()), v.description('azure active directory tenant id.')),
    ),
    broadnet_password: v.optional(
      v.pipe(v.string(), v.description('when `sms_provider`==`broadnet`')),
    ),
    broadnet_sid: v.optional(v.pipe(v.string(), v.description('when `sms_provider`==`broadnet`'))),
    broadnet_user_id: v.optional(
      v.pipe(v.string(), v.description('when `sms_provider`==`broadnet`')),
    ),
    bypass_when_cloud_down: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'whether to bypass the guest portal when cloud not reachable (and apply the default policies)',
      ),
    ),
    clickatell_api_key: v.optional(
      v.pipe(v.string(), v.description('when `sms_provider`==`clickatell`')),
    ),
    cross_site: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'whether to allow guest to roam between sites of same org without reauthentication',
      ),
    ),
    email_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('whether email (access code verification) is enabled as a login method'),
      ),
    ),
    enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether guest portal is enabled'),
    ),
    expire: v.pipe(
      v.optional(v.number(), 1440),
      v.description('how long to remain authorized, in minutes'),
    ),
    external_portal_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'external portal URL (e.g. https://host/url) where we can append our query parameters to',
        ),
      ),
    ),
    facebook_client_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'facebook OAuth2 app id. This is optional. If not provided, it will use a default one.',
        ),
      ),
    ),
    facebook_client_secret: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'facebook OAuth2 app secret. If facebook_client_id was provided, provide a correspoinding value. Else leave blank.',
        ),
      ),
    ),
    facebook_email_domains: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
        ),
      ),
    ),
    facebook_enabled: v.optional(
      v.pipe(v.boolean(), v.description('whether facebook is enabled as a login method')),
    ),
    forward: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to forward the user to another URL after authorized'),
    ),
    forward_url: v.optional(
      v.pipe(v.nullable(v.string()), v.description('the URL to forward the user to')),
    ),
    google_client_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Google OAuth2 app id. This is optional. If not provided, it will use a default one.',
        ),
      ),
    ),
    google_client_secret: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Google OAuth2 app secret. If google_client_id was provided, provide a correspoinding value. Else leave blank.',
        ),
      ),
    ),
    google_email_domains: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
        ),
      ),
    ),
    google_enabled: v.optional(
      v.pipe(v.boolean(), v.description('whether google is enabled as login method')),
    ),
    gupshup_password: v.optional(
      v.pipe(v.string(), v.description('when `sms_provider`==`gupshup`')),
    ),
    gupshup_userid: v.optional(v.pipe(v.string(), v.description('when `sms_provider`==`gupshup`'))),
    microsoft_client_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'microsoft 365 OAuth2 client id. This is optional. If not provided, it will use a default one.',
        ),
      ),
    ),
    microsoft_client_secret: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'microsoft 365 OAuth2 client secret. If microsoft_client_id was provided, provide a correspoinding value. Else leave blank.',
        ),
      ),
    ),
    microsoft_email_domains: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Matches authenticated user email against provided domains. If null or [], all authenticated emails will be allowed.',
        ),
      ),
    ),
    microsoft_enabled: v.optional(
      v.pipe(v.boolean(), v.description('whether microsoft 365 is enabled as a login method')),
    ),
    passphrase_enabled: v.optional(
      v.pipe(v.boolean(), v.description('whether password is enabled')),
    ),
    password: v.optional(v.pipe(v.nullable(v.string()), v.description('passphrase'))),
    portal_allowed_hostnames: v.optional(
      v.pipe(
        v.string(),
        v.description('list of hostnames without http(s):// (matched by substring)'),
      ),
    ),
    portal_allowed_subnets: v.optional(v.pipe(v.string(), v.description('list of CIDRs'))),
    portal_api_secret: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'api secret (auto-generated) that can be used to sign guest authorization requests',
        ),
      ),
    ),
    portal_denied_hostnames: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
        ),
      ),
    ),
    portal_image: v.optional(v.pipe(v.string(), v.description('Url of portal background image'))),
    portal_sso_url: v.optional(
      v.pipe(v.string(), v.description('for SAML, this is used as the ACS URL')),
    ),
    predefined_sponsors_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'whether to show list of sponsor emails mentioned in `sponsors` object as a dropdown. If both `sponsor_notify_all` and `predefined_sponsors_enabled` are false, behaviour is acc to `sponsor_email_domains\\',
      ),
    ),
    privacy: v.optional(v.boolean()),
    puzzel_password: v.optional(v.pipe(v.string(), v.description('when `sms_provider`==`puzzel`'))),
    puzzel_service_id: v.optional(
      v.pipe(v.string(), v.description('when `sms_provider`==`puzzel`')),
    ),
    puzzel_username: v.optional(v.pipe(v.string(), v.description('when `sms_provider`==`puzzel`'))),
    smsMessageFormat: v.optional(v.string()),
    sms_enabled: v.optional(
      v.pipe(v.boolean(), v.description('whether sms is enabled as a login method')),
    ),
    sms_provider: v.optional(
      v.picklist(['manual', 'twilio', 'broadnet', 'clickatell', 'puzzel', 'gupshup', 'telstra']),
      'manual',
    ),
    sponsor_auto_approve: v.pipe(
      v.optional(v.boolean(), false),
      v.description('if `sponsor_auto_approve`==`false'),
    ),
    sponsor_email_domains: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'list of domain allowed for sponsor email. Required if `sponsor_enabled` is `true` and `sponsors` is empty.',
        ),
      ),
    ),
    sponsor_enabled: v.optional(v.pipe(v.boolean(), v.description('whether sponsor is enabled'))),
    sponsor_link_validity_duration: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'how long to remain valid sponsored guest request approve/deny link received in email, in minutes.',
        ),
      ),
    ),
    sponsor_notify_all: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'whether to notify all sponsors that are mentioned in `sponsors` object. Both `sponsor_notify_all` and `predefined_sponsors_enabled` should be true in order to notify sponsors. If true, email sent to 10 sponsors in no particular order.',
      ),
    ),
    sponsors: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'object of allowed sponsors email with name. Required if `sponsor_enabled` is `true` and `sponsor_email_domains` is empty.',
        ),
      ),
    ),
    sso_default_role: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
        ),
      ),
    ),
    sso_forced_role: v.optional(v.string()),
    sso_idp_cert: v.optional(
      v.pipe(v.string(), v.description('IDP Cert (used to verify the signed response)')),
    ),
    sso_idp_sign_algo: v.optional(
      v.pipe(v.string(), v.description('signing algorithm for SAML Assertion')),
    ),
    sso_idp_sso_url: v.optional(v.pipe(v.string(), v.description('IDP Single-Sign-On URL'))),
    sso_issuer: v.optional(v.pipe(v.string(), v.description('IDP issuer URL'))),
    sso_nameid_format: v.optional(v.picklist(['email', 'unspecified']), 'email'),
    telstra_client_id: v.optional(
      v.pipe(
        v.string(),
        v.description('when `sms_provider`==`telstra`, Client ID provided by Telstra'),
      ),
    ),
    telstra_client_secret: v.optional(
      v.pipe(
        v.string(),
        v.description('when `sms_provider`==`telstra`, Client secret provided by Telstra'),
      ),
    ),
    thumbnail: v.optional(
      v.pipe(v.string(), v.description('Url of portal background image thumbnail')),
    ),
    twilio_auth_token: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('when `sms_provider`==`twilio`, Auth token account with twilio account'),
      ),
    ),
    twilio_phone_number: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'when `sms_provider`==`twilio`, Twilio phone number associated with the account. See example for accepted format.',
        ),
      ),
    ),
    twilio_sid: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('when `sms_provider`==`twilio`, Account SID provided by Twilio'),
      ),
    ),
  }),
  v.description('portal wlan settings'),
)

export type WlanPortalSchema = v.InferOutput<typeof WlanPortalSchema>

export const WlanDataratesSchema = v.pipe(
  v.partial(
    v.object({
      ht: v.pipe(
        v.nullable(v.string()),
        v.description(
          'MCS bitmasks for 4 streams (16-bit for each stream, MCS0 is least significant bit), e.g. 00ff 00f0 001f limits HT rates to MCS 0-7 for 1 stream, MCS 4-7 for 2 stream (i.e. MCS 12-15), MCS 1-5 for 3 stream (i.e. MCS 16-20)',
        ),
      ),
      legacy: v.pipe(
        v.array(v.string()),
        v.description(
          'list of supported rates (IE=1) and extended supported rates (IE=50) for custom template, append ‘b’ at the end to indicate a rate being basic/mandatory. If `template`==`custom` is configured and legacy does not define at least one basic rate, it will use `no-legacy` default values',
        ),
      ),
      min_rssi: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Minimum RSSI for client to connect, 0 means not enforcing'),
      ),
      template: v.pipe(
        v.nullable(v.string()),
        v.description(
          '* `no-legacy`: no 11b\n* `compatible`: all, like before, default setting that Broadcom/Atheros used\n* `legacy-only`: disable 802.11n and 802.11ac \n* `high-density`: no 11b, no low rates\n* `custom`: user defined',
        ),
      ),
      vht: v.pipe(
        v.string(),
        v.description(
          'MCS bitmasks for 4 streams (16-bit for each stream, MCS0 is least significant bit), e.g. 03ff 01ff 00ff limits VHT rates to MCS 0-9 for 1 stream, MCS 0-8 for 2 streams, and MCS 0-7 for 3 streams.',
        ),
      ),
    }),
  ),
  v.description('data rates wlan settings'),
)

export type WlanDataratesSchema = v.InferOutput<typeof WlanDataratesSchema>

export const WlanSchema = v.pipe(
  v.object({
    acct_interim_interval: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)), 0),
      v.description(
        'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
      ),
    ),
    acct_servers: v.optional(
      v.pipe(
        v.array(AcctServerSchema),
        v.description(
          'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
        ),
      ),
    ),
    airwatch: v.optional(WlanAirwatchSchema),
    allow_ipv6_ndp: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'only applicable when limit_bcast==true, which allows or disallows ipv6 Neighbor Discovery packets to go through',
      ),
    ),
    allow_mdns: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'only applicable when limit_bcast==true, which allows mDNS / Bonjour packets to go through',
      ),
    ),
    allow_ssdp: v.pipe(
      v.optional(v.boolean(), false),
      v.description('only applicable when `limit_bcast`==`tru`e, which allows SSDP'),
    ),
    ap_ids: v.optional(
      v.pipe(
        v.nullable(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        v.description('list of device ids'),
      ),
    ),
    app_limit: v.optional(
      v.pipe(
        v.partial(
          v.object({
            apps: v.pipe(
              v.object({}),
              v.description(
                'map from app key to bandwidth in kbps. app key defined in Get Application List',
              ),
            ),
            enabled: v.boolean(),
            wxtag_ids: v.pipe(
              v.object({}),
              v.description('map from wxtag_id of Hostname Wxlan Tags to bandwidth in kbps'),
            ),
          }),
        ),
        v.description('bandwidth limiting for apps (applies to up/down)'),
      ),
    ),
    app_qos: v.optional(WlanAppQosSchema),
    apply_to: v.optional(v.nullable(v.picklist(['site', 'wxtags', 'aps']))),
    arp_filter: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to enable smart arp filter'),
    ),
    auth: v.optional(WlanAuthSchema),
    auth_server_selection: v.pipe(
      v.optional(v.nullable(v.picklist(['ordered', 'unordered'])), 'ordered'),
      v.description('When ordered, AP will prefer and go back to the first server if possible'),
    ),
    auth_servers: v.optional(
      v.pipe(
        v.array(AuthServerSchema),
        v.description(
          'list of RADIUS authentication servers, at least one is needed if `auth type`==`eap`, order matters where the first one is treated as primary',
        ),
      ),
    ),
    auth_servers_nas_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'optional, up to 48 bytes, will be dynamically generated if not provided. used only for authentication servers',
        ),
      ),
    ),
    auth_servers_nas_ip: v.optional(
      v.pipe(v.nullable(v.string()), v.description('optional, NAS-IP-ADDRESS to use')),
    ),
    auth_servers_retries: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 2),
      v.description('radius auth session retries'),
    ),
    auth_servers_timeout: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 5),
      v.description('radius auth session timeout'),
    ),
    band: v.optional(
      v.pipe(
        v.string(),
        v.description('`band` is deprecated and kept for backward compability. Use bands instead'),
        v.metadata({ deprecated: true }),
      ),
    ),
    band_steer: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to enable band_steering, this works only when band==both'),
    ),
    band_steer_force_band5: v.pipe(
      v.optional(v.boolean(), false),
      v.description('force dual-band capable client to connect to 5G'),
    ),
    bands: v.pipe(
      v.optional(v.array(v.picklist(['24', '5', '6'])), ['24', '5']),
      v.description('list of radios that the wlan should apply to'),
    ),
    block_blacklist_clients: v.optional(
      v.pipe(
        v.boolean(),
        v.description('whether to block the clients in the blacklist (up to first 256 macs)'),
      ),
    ),
    bonjour: v.optional(WlanBonjourSchema),
    cisco_cwa: v.optional(WlanCiscoCwaSchema),
    client_limit_down: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('kbps'))),
    client_limit_down_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('if downlink limiting per-client is enabled'),
    ),
    client_limit_up: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('kbps'))),
    client_limit_up_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('if uplink limiting per-client is enabled'),
    ),
    coa_servers: v.optional(
      v.pipe(
        v.nullable(v.array(CoaServerSchema)),
        v.description('list of COA (change of authorization) servers, optional'),
      ),
    ),
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    disable_11ax: v.pipe(
      v.optional(v.boolean(), false),
      v.description('some old WLAN drivers may not be compatible'),
    ),
    disable_ht_vht_rates: v.pipe(
      v.optional(v.boolean(), false),
      v.description('to disable ht or vht rates'),
    ),
    disable_uapsd: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to disable U-APSD'),
    ),
    disable_v1_roam_notify: v.pipe(
      v.optional(v.boolean(), true),
      v.description('disable sending v2 roam notification messages'),
    ),
    disable_v2_roam_notify: v.pipe(
      v.optional(v.boolean(), false),
      v.description('disable sending v2 roam notification messages'),
    ),
    disable_wmm: v.pipe(v.optional(v.boolean(), false), v.description('whether to disable WMM')),
    dns_server_rewrite: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              enabled: v.boolean(),
              radius_groups: v.pipe(
                v.object({}),
                v.description('map between radius_group and the desired DNS server (IPv4 only)'),
              ),
            }),
          ),
        ),
        v.description(
          'for radius_group-based DNS server (rewrite DNS request depending on the Group RADIUS server returns)',
        ),
      ),
    ),
    dtim: v.optional(v.pipe(v.number(), v.integer()), 2),
    dynamic_psk: v.optional(
      v.pipe(
        v.nullable(
          v.object({
            default_psk: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(63)),
                v.description('default PSK to use if cloud WLC is not available, 8-63 characters'),
              ),
            ),
            default_vlan_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
            enabled: v.optional(v.boolean()),
            source: v.optional(v.picklist(['radius', 'cloud_psks']), 'radius'),
            vlan_ids: v.optional(
              v.array(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)))),
            ),
          }),
        ),
        v.description(
          'for dynamic PSK where we get per-user PSK from Radius\ndynamic_psk allows PSK to be selected at runtime depending on context (wlan/site/user/...) thus following configurations are assumed (currently)\n- PSK will come from RADIUS server\n- AP sends client MAC as username ans password (i.e. `enable_mac_auth` is assumed)\n- AP sends BSSID:SSID as Caller-Station-ID\n- `auth_servers` is required\n- PSK will come from cloud WLC if source is cloud_psks\n- default_psk will be used if cloud WLC is not available\n- `multi_psk_only` and `psk` is ignored\n- `pairwise` can only be wpa2-ccmp (for now, wpa3 support on the roadmap)',
        ),
      ),
    ),
    dynamic_vlan: v.optional(
      v.pipe(
        v.nullable(
          v.object({
            default_vlan_id: v.pipe(
              v.optional(
                v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094))),
                999,
              ),
              v.description('vlan_id to use when there’s no match from RADIUS'),
            ),
            enabled: v.pipe(
              v.optional(v.boolean(), false),
              v.description('whether to enable dynamic vlan'),
            ),
            local_vlan_ids: v.optional(
              v.pipe(
                v.array(
                  v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094))),
                ),
                v.description('vlan_ids to be locally bridged'),
              ),
            ),
            type: v.optional(
              v.pipe(
                v.nullable(v.picklist(['standard', 'airespace-interface-name'])),
                v.description(
                  'standard (using Tunnel-Private-Group-ID, widely supported), airespace-interface-name (Airespace/Cisco)',
                ),
              ),
            ),
            vlans: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.description(
                  'map between vlan_id (as string) to airespace interface names (comma-separated) or null for stndard mapping',
                ),
              ),
            ),
          }),
        ),
        v.description('for 802.1x'),
      ),
    ),
    enable_local_keycaching: v.pipe(
      v.optional(v.boolean(), false),
      v.description('enable AP-AP keycaching via multicast'),
    ),
    enable_wireless_bridging: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'whether to enable wireless bridging, which allows more broadcast packets to go through\n(allows forwarding of DHCP response to client not associated with the AP)',
        ),
      ),
    ),
    enabled: v.pipe(v.optional(v.boolean(), true), v.description('if this wlan is enabled')),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    hide_ssid: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to hide SSID in beacon'),
    ),
    hostname_ie: v.pipe(
      v.optional(v.boolean(), false),
      v.description('include hostname inside IE in AP beacons / probe responses'),
    ),
    hotspot20: v.optional(WlanHotspot20Schema),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    interface: v.pipe(
      v.optional(
        v.picklist(['all', 'eth0', 'eth1', 'eth2', 'eth3', 'wxtunnel', 'mxtunnel', 'site_mxedge']),
        'all',
      ),
      v.description('where this WLAN will be connected to'),
    ),
    isolation: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to allow clients to talk to each other'),
    ),
    l2_isolation: v.pipe(
      v.optional(v.boolean(), false),
      v.description('if isolation is enabled, whether to deny clients to talk to L2 on the LAN'),
    ),
    legacy_overds: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'legacy devices requires the Over-DS (for Fast BSS Transition) bit set (while our chip doesn’t support it). Warning! Enabling this will cause problem for iOS devices.',
        ),
      ),
    ),
    limit_bcast: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'whether to limit broadcast packets going to wireless (i.e. only allow certain bcast packets to go through)',
      ),
    ),
    limit_probe_response: v.optional(
      v.pipe(v.boolean(), v.description('limit probe response base on some heuristic rules')),
    ),
    max_idletime: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400)), 1800),
      v.description('max idle time in seconds'),
    ),
    mist_nac: v.optional(
      v.partial(
        v.object({
          enabled: v.pipe(
            v.boolean(),
            v.description(
              'when enabled:\n* `auth_servers` is ignored\n* `acct_servers` is ignored\n* `auth_servers_*` are ignored\n* `coa_servers` is ignored\n* `radsec` is ignored',
            ),
          ),
        }),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    msp_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    mxtunnel: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'when `interface`=`site_medge`, the definition of the Mist Tunnels (key is the name)',
        ),
      ),
    ),
    mxtunnel_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('when `interface`=`mxtunnel`, id of the Mist Tunnel'),
      ),
    ),
    mxtunnel_name: v.pipe(
      v.optional(v.nullable(v.string()), 'default'),
      v.description(
        'when `interface`=`site_medge`, name of the mxtunnel that in mxtunnels under Site Setting',
      ),
    ),
    no_static_dns: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'whether to only allow client to use DNS that we’ve learned from DHCP response',
      ),
    ),
    no_static_ip: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to only allow client that we’ve learned from DHCP exchange to talk'),
    ),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    portal: v.optional(WlanPortalSchema),
    portal_allowed_hostnames: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('list of hostnames without http(s):// (matched by substring)'),
      ),
    ),
    portal_allowed_subnets: v.optional(v.pipe(v.array(v.string()), v.description('list of CIDRs'))),
    portal_api_secret: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'api secret (auto-generated) that can be used to sign guest authorization requests',
        ),
      ),
    ),
    portal_denied_hostnames: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
        ),
      ),
    ),
    portal_image: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description('Url of portal background image'),
      ),
    ),
    portal_sso_url: v.optional(v.nullable(v.string())),
    portal_template_url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'N.B portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
        ),
      ),
    ),
    qos: v.optional(
      v.object({
        class: v.optional(
          v.picklist(['background', 'best_effort', 'video', 'voice']),
          'best_effort',
        ),
        overwrite: v.pipe(
          v.optional(v.boolean(), false),
          v.description('whether to overwrite QoS'),
        ),
      }),
    ),
    radsec: v.optional(RadsecSchema),
    rateset: v.optional(
      v.partial(v.object({ '5': WlanDataratesSchema, '24': WlanDataratesSchema })),
    ),
    roam_mode: v.optional(v.nullable(v.picklist(['none', 'NONE', 'OKC', '11r'])), 'none'),
    schedule: v.optional(
      v.pipe(
        v.object({
          enabled: v.optional(v.boolean(), false),
          hours: v.optional(
            v.pipe(
              v.object({}),
              v.description(
                'time ranges, the key is mon / tue / wed / thu / fri / sat / sun, the value is time range in “HH:MM-HH:MM” (24-hour format), the minimum resolution is 30 minute',
              ),
            ),
          ),
        }),
        v.description('WLAN operating schedule, default is disabled'),
      ),
    ),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    sle_excluded: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to exclude this WLAN from SLE metrics'),
    ),
    ssid: v.pipe(v.string(), v.description('the name of the SSID')),
    template_id: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    thumbnail: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description('Url of portal background image thumbnail'),
      ),
    ),
    use_eapol_v1: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'if `auth.type`==’eap’ or ‘psk’, should only be set for legacy client, such as pre-2004, 802.11b devices',
      ),
    ),
    vlan_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('if vlan tagging is enabled'),
    ),
    vlan_id: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094))),
    ),
    vlan_ids: v.optional(
      v.pipe(
        v.array(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)))),
        v.description('list of VLAN ids'),
      ),
    ),
    vlan_pooling: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'vlan pooling allows AP to place client on different VLAN using a deterministic algorithm',
      ),
    ),
    wlan_limit_down: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('kbps'))),
    wlan_limit_down_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('if downlink limiting for whole wlan is enabled'),
    ),
    wlan_limit_up: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('kbps'))),
    wlan_limit_up_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('if uplink limiting for whole wlan is enabled'),
    ),
    wxtag_ids: v.optional(
      v.pipe(
        v.nullable(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        v.description('list of wxtag_ids'),
      ),
    ),
    wxtunnel_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('when `interface`=`wxtunnel`, id of the WXLAN Tunnel'),
      ),
    ),
    wxtunnel_remote_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('when `interface`=`wxtunnel`, remote tunnel identifier'),
      ),
    ),
  }),
  v.description(
    'WLAN\n\n**Note**: portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
  ),
)

export type WlanSchema = v.InferOutput<typeof WlanSchema>

export const SecpolicySchema = v.pipe(
  v.partial(
    v.object({
      created_time: v.pipe(v.number(), v.metadata({ readOnly: true })),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      modified_time: v.pipe(v.number(), v.metadata({ readOnly: true })),
      name: v.string(),
      org_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      site_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      wlans: v.pipe(
        v.array(WlanSchema),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  v.description(
    'Security Policy is designed to audit / catch discripancies between “what’s intended to be running” versus “what’s actually running” in a network. Many big organizations have separated Security and IT team (for good reasons). Each site can be assigned a security policy. Whenever an AP is provisioned, the configuration will be checked against the security policy. Any violations will be flagged in Device Config History where you can search for the when and where the violation occurs.',
  ),
)

export type SecpolicySchema = v.InferOutput<typeof SecpolicySchema>

export const ServiceSchema = v.pipe(
  v.object({
    addresses: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'if `type`==`custom`, the subnets where the service resides (if more specific is required)',
        ),
      ),
    ),
    app_caetgories: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'list of application categories are available through /api/v1/const/app_categories',
        ),
      ),
    ),
    apps: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'when `type`==`app`, comes from `/api/v1/const/apps`\nwhen `type`==`app_categories`, comes from `/api/v1/const/app_categories`',
        ),
      ),
    ),
    created_time: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    description: v.optional(v.string()),
    dscp: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('when `traffic_type`==`custom`')),
    ),
    failover_policy: v.optional(v.picklist(['revertable', 'non-revertable']), 'revertable'),
    hostnames: v.optional(v.pipe(v.array(v.string()), v.description('if `type`==`custom`'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    max_jitter: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('when `traffic_type`==`custom`, for uplink selection'),
      ),
    ),
    max_latency: v.optional(
      v.pipe(v.string(), v.description('when `traffic_type`==`custom`, for uplink selection')),
    ),
    max_loss: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('when `traffic_type`==`custom`, for uplink selection'),
      ),
    ),
    modified_time: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    name: v.optional(v.string()),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    sle_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to enable measure SLE'),
    ),
    specs: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              port_range: v.optional(v.pipe(v.number(), v.integer())),
              protocol: v.pipe(
                v.optional(v.string(), 'any'),
                v.description(
                  '`https`/ `tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`.\n`protocol_number` is between 1-254',
                ),
              ),
            }),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('when `type`==`addresses` or `type`==`hostnames`'),
      ),
    ),
    traffic_class: v.pipe(
      v.optional(v.picklist(['best_effort', 'high', 'medium', 'low']), 'best_effort'),
      v.description('when `traffic_type`==`custom`'),
    ),
    traffic_type: v.pipe(
      v.optional(v.string(), 'data_best_effort'),
      v.description(
        "values from `/api/v1/consts/traffic_types`\n* when `type`==`apps`, we'll choose traffic_type automatically\n* when `type`==`addresses` or `type`==`hostnames`, you can provide your own settings (optional)",
      ),
    ),
    type: v.optional(v.picklist(['app', 'app_categories', 'custom']), 'custom'),
    vpn_name: v.optional(v.picklist(['addresses', 'apps', 'local', 'hostname'])),
  }),
  v.description('WIP'),
)

export type ServiceSchema = v.InferOutput<typeof ServiceSchema>

export const ServicePolicySchema = v.pipe(
  v.object({
    action: v.optional(v.picklist(['allow', 'deny']), 'allow'),
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.string(),
    org_id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    services: v.array(v.string()),
    tenants: v.array(v.string()),
  }),
  v.description(''),
)

export type ServicePolicySchema = v.InferOutput<typeof ServicePolicySchema>

export const SiteSchema = v.pipe(
  v.object({
    '': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Site Template ID'),
      ),
    ),
    address: v.optional(
      v.pipe(
        v.string(),
        v.description('full address of the site'),
        v.metadata({ examples: ['1601 S. Deanza Blvd., Cupertino, CA, 95014'] }),
      ),
    ),
    alarmtemplate_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'Alarm Template ID, this takes precedence over the Org-level alarmtemplate_id',
        ),
        v.metadata({ examples: ['684dfc5c-fe77-2290-eb1d-ef3d677fe168'] }),
      ),
    ),
    aptemplate_id: v.optional(
      v.pipe(
        v.string(),
        v.description('AP Template ID, used by APs'),
        v.metadata({ examples: ['16bdf952-ade2-4491-80b0-85ce506c760b'] }),
      ),
    ),
    country_code: v.optional(
      v.pipe(
        v.string(),
        v.description('country code for the site (for AP config generation), in two-character'),
        v.metadata({ examples: ['US'] }),
      ),
    ),
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    gatewaytemplate_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Gateway Template ID, used by gateways'),
        v.metadata({ examples: ['6f9b2e75-9b2f-b5ae-81e3-e14c76f1a90f'] }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    latlng: v.optional(
      v.pipe(
        v.partial(
          v.object({
            lat: v.pipe(
              v.number(),
              v.description('latitude'),
              v.metadata({ examples: [37.295833] }),
            ),
            lng: v.pipe(
              v.number(),
              v.description('longitude'),
              v.metadata({ examples: [-122.032946] }),
            ),
          }),
        ),
        v.description('site location'),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.metadata({ examples: ['Mist Office'] })),
    networktemplate_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Network Template ID, this takes precedence over Site Settings'),
        v.metadata({ examples: ['12ae9bd2-e0ab-107b-72e8-a7a005565ec2'] }),
      ),
    ),
    notes: v.optional(v.pipe(v.string(), v.description('optional, any notes about the site'))),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    rftemplate_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('RF Template ID, this takes precedence over Site Settings'),
        v.metadata({ examples: ['bb8a9017-1e36-5d6c-6f2b-551abe8a76a2'] }),
      ),
    ),
    secpolicy_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('SecPolicy ID'),
        v.metadata({ examples: ['3bcd0beb-5d0a-4cbd-92c1-14aea91e98ef'] }),
      ),
    ),
    sitegroup_ids: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('sitegroups this site belongs to'),
      ),
    ),
    timezone: v.optional(
      v.pipe(
        v.string(),
        v.description('Timezone the site is at'),
        v.metadata({ examples: ['America/Los_Angeles'] }),
      ),
    ),
  }),
  v.description('Site'),
)

export type SiteSchema = v.InferOutput<typeof SiteSchema>

export const SiteAutoUpgradeSchema = v.pipe(
  v.object({
    custom_versions: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'custom versions for different models. The property key is the model name (e.g. "AP41")',
        ),
      ),
    ),
    day_of_week: v.optional(
      v.nullable(v.picklist(['any', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun', ''])),
    ),
    enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'whether auto upgrade should happen (Note that Mist may auto-upgrade if the version is not supported)',
      ),
    ),
    time_of_day: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'any / HH:MM (24-hour format), upgrade will happen within up to 1-hour from this time',
        ),
      ),
    ),
    version: v.pipe(
      v.optional(v.picklist(['beta', 'stable', 'custom']), 'stable'),
      v.description('desired version'),
    ),
  }),
  v.description('Auto Upgrade Settings'),
)

export type SiteAutoUpgradeSchema = v.InferOutput<typeof SiteAutoUpgradeSchema>

export const SiteEngagementSchema = v.pipe(
  v.object({
    dwell_tag_names: v.object({
      bounce: v.string(),
      engaged: v.string(),
      passerby: v.string(),
      stationed: v.string(),
    }),
    dwell_tags: v.optional(
      v.pipe(
        v.partial(
          v.object({
            bounce: v.nullable(v.string()),
            engaged: v.nullable(v.string()),
            passerby: v.nullable(v.string()),
            stationed: v.nullable(v.string()),
          }),
        ),
        v.description(
          'add tags to visits within the duration (in seconds), available tags (passerby, bounce, engaged, stationed)',
        ),
      ),
    ),
    hours: v.optional(
      v.pipe(
        v.partial(
          v.object({
            fri: v.string(),
            mon: v.string(),
            sta: v.string(),
            sun: v.string(),
            thu: v.string(),
            tue: v.string(),
            wed: v.string(),
          }),
        ),
        v.description(
          'hours of operation filter, the available days (mon, tue, wed, thu, fri, sat, sun). \n\n**Note**: If the dow is not defined then it’s treated as 00:00-23:59.',
        ),
      ),
    ),
    max_dwell: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.maxValue(68400)), 43200),
      v.description('max time, default is 43200(12h), max is 68400 (18h)'),
    ),
    min_dwell: v.optional(
      v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0)), v.description('min time')),
    ),
  }),
  v.description(
    '**Note**: if hours does not exist, it’s treated as everyday of the week, 00:00-23:59. Currently we don’t allow multiple ranges for the same day\n\n**Note**: default values for `dwell_tags`: passerby (1,300) bounce (301, 14400) engaged (14401, 28800) stationed (28801, 42000)\n\n**Note**: default values for `dwell_tag_names`: passerby = “Passerby”, bounce = “Visitor”, engaged = “Associates”, stationed = “Assets”',
  ),
)

export type SiteEngagementSchema = v.InferOutput<typeof SiteEngagementSchema>

export const SiteGatewaySchema = v.pipe(
  v.object({
    admin_sshkeys: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('for SSR only, as direct root access is not allowed'),
      ),
    ),
    app_probing: v.optional(
      v.partial(
        v.object({
          apps: v.array(v.string()),
          custom_apps: v.array(
            v.object({
              app_type: v.optional(v.string()),
              hostname: v.optional(v.array(v.string())),
              name: v.optional(v.string()),
              protocol: v.optional(v.picklist(['http', 'tcp', 'udp']), 'http'),
            }),
          ),
          enabled: v.boolean(),
        }),
      ),
    ),
    app_usage: v.optional(
      v.pipe(v.boolean(), v.description('consumes uplink bandwidth, requires WA license')),
    ),
    config_revert_timer: v.pipe(
      v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(30)), 10),
      v.description('he rollback timer for commit confirmed'),
    ),
    probe_hosts: v.optional(v.array(v.string())),
    root_password: v.optional(v.pipe(v.string(), v.description('for SRX only'))),
    security_log_source_address: v.optional(v.string()),
    security_log_source_interface: v.optional(v.string()),
  }),
  v.description('Gateway Site settings'),
)

export type SiteGatewaySchema = v.InferOutput<typeof SiteGatewaySchema>

export const SiteMxtunnelSchema = v.pipe(
  v.object({
    ap_subnets: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('list of subnets where we allow AP to establish Mist Tunnels from'),
      ),
    ),
    clusters: v.optional(
      v.pipe(
        v.array(v.partial(v.object({ name: v.string(), tunterm_hosts: v.array(v.string()) }))),
        v.description('for AP, how to connect to tunterm or radsecproxy'),
      ),
    ),
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    hello_interval: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(300)), 60),
      v.description(
        'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries',
      ),
    ),
    hello_retries: v.optional(v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(30)), 7),
    hosts: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    mtu: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1500)), 0),
      v.description('0 to enable PMTU, 552-1500 to start PMTU with a lower MTU'),
    ),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    protocol: v.optional(v.picklist(['udp', 'ip'])),
    radsec: v.optional(
      v.partial(
        v.object({
          acct_servers: v.array(AcctServerSchema),
          auth_servers: v.array(AuthServerSchema),
          enabled: v.boolean(),
          use_mxedge: v.boolean(),
        }),
      ),
    ),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    vlan_ids: v.optional(
      v.pipe(
        v.array(v.union([v.pipe(v.number(), v.integer()), v.string()])),
        v.description('list of vlan_ids that will be use'),
      ),
    ),
  }),
  v.description('Site MxTunnel'),
)

export type SiteMxtunnelSchema = v.InferOutput<typeof SiteMxtunnelSchema>

export const SiteOccupancyAnalyticsSchema = v.pipe(
  v.object({
    assets_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'indicate whether named BLE assets should be included in the zone occupancy calculation',
      ),
    ),
    clients_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'indicate whether connected WiFi clients should be included in the zone occupancy calculation',
      ),
    ),
    min_duration: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 3000),
      v.description('minimum duration'),
    ),
    sdkclients_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'indicate whether SDK clients should be included in the zone occupancy calculation',
      ),
    ),
    unconnected_clients_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'indicate whether unconnected WiFi clients should be included in the zone occupancy calculation',
      ),
    ),
  }),
  v.description('Occupancy Analytics settings'),
)

export type SiteOccupancyAnalyticsSchema = v.InferOutput<typeof SiteOccupancyAnalyticsSchema>

export const SiteRogueSchema = v.pipe(
  v.object({
    enabled: v.optional(
      v.pipe(v.boolean(), v.description('whether or not rogue detection is enabled')),
    ),
    honeypot_enabled: v.optional(
      v.pipe(v.boolean(), v.description('whether or not honeypot detection is enabled')),
    ),
    min_duration: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.maxValue(59)), 10),
      v.description('minimum duration for a bssid to be considered rogue'),
    ),
    min_rssi: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(-85)), -80),
      v.description('minimum RSSI for an AP to be considered rogue (ignoring APs that’s far away)'),
    ),
    whitelisted_bssids: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'list of BSSIDs to whitelist. Ex: "cc-:8e-:6f-:d4-:bf-:16", "cc-8e-6f-d4-bf-16", "cc-73-*", "cc:82:*"',
        ),
      ),
    ),
    whitelisted_ssids: v.optional(
      v.pipe(v.array(v.string()), v.description('list of SSIDs to whitelist')),
    ),
  }),
  v.description('Rogue site settings'),
)

export type SiteRogueSchema = v.InferOutput<typeof SiteRogueSchema>

export const SiteSsrSchema = v.pipe(
  v.partial(
    v.object({
      conductor_hosts: v.array(
        v.pipe(v.string(), v.metadata({ examples: ['"1.1.1.1", "2.2.2.2"'] })),
      ),
      disable_stats: v.boolean(),
    }),
  ),
  v.description(''),
)

export type SiteSsrSchema = v.InferOutput<typeof SiteSsrSchema>

export const SiteSwitchSchema = v.pipe(
  v.object({
    ap_affinity_threshold: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 10),
      v.description(
        'ap_affinity_threshold ap_affinity_threshold can be added as a field under site/setting. By default this value is set to 12. If the field is set in both site/setting and org/setting, the value from site/setting will be used.',
      ),
    ),
    config_revert_timer: v.pipe(
      v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(30)), 10),
      v.description('the rollback timer for commit confirmed'),
    ),
    dhcp_option_fqdn: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Enable to provide the FQDN with DHCP option 81'),
    ),
    mxedge_proxy_host: v.optional(v.string()),
    mxedge_proxy_port: v.optional(v.pipe(v.number(), v.integer()), 2222),
    protect_re: v.optional(
      v.pipe(
        v.partial(
          v.object({
            allowed_services: v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: ['["snmp", "icmp"]'] }))),
              v.description("optionally, services we'll allow"),
            ),
            custom: v.array(
              v.object({
                port_range: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(6553)),
                    v.description('matched dst port, `0` means any'),
                  ),
                ),
                protocol: v.optional(v.picklist(['tcp', 'udp', 'icmp', 'any']), 'any'),
                subnets: v.optional(v.array(v.string())),
              }),
            ),
            enabled: v.pipe(
              v.boolean(),
              v.description(
                'when enabled, all traffic that is not essential to our operation will be dropped\ne.g. ntp / dns / traffic to mist will be allowed by default',
              ),
            ),
            trusted_hosts: v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: ['["10.242.3.0/24"]'] }))),
              v.description(
                "when `enabled`==`true`, all traffic that is not essential to our operation will be dropped (e.g. if dhcpd is enabled, we'll make sure it works)",
              ),
            ),
          }),
        ),
        v.description('restrict inbound-traffic to host  (draft)'),
      ),
    ),
    root_password: v.optional(v.string()),
    use_mxedge_proxy: v.optional(v.pipe(v.boolean(), v.description('to use mxedge as proxy'))),
  }),
  v.description('Switch site settings'),
)

export type SiteSwitchSchema = v.InferOutput<typeof SiteSwitchSchema>

export const SiteWidsSchema = v.pipe(
  v.partial(
    v.object({
      repeated_auth_failures: v.partial(
        v.object({
          duration: v.pipe(
            v.number(),
            v.description(
              'window where a trigger will be detected and action to be taken (in seconds)',
            ),
          ),
          threshold: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('count of events to trigger'),
          ),
        }),
      ),
    }),
  ),
  v.description('WIDS site settings'),
)

export type SiteWidsSchema = v.InferOutput<typeof SiteWidsSchema>

export const SiteWifiSchema = v.pipe(
  v.object({
    cisco_enabled: v.optional(v.boolean()),
    disable_11k: v.pipe(v.optional(v.boolean(), false), v.description('whether to disable 11k')),
    disable_radios_when_power_constrained: v.optional(v.boolean()),
    enable_arp_spoof_check: v.pipe(
      v.optional(v.boolean(), false),
      v.description('when proxy_arp is enabled, check for arp spoofing.'),
    ),
    enable_channel_144: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to enable channel 144 (some older clients may not support it)'),
    ),
    enable_shared_radio_scanning: v.optional(v.boolean()),
    enable_vna: v.pipe(
      v.optional(v.boolean(), false),
      v.description('enable Virtual Network Assistant (using SUB-VNA license)'),
    ),
    enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description('enable WIFI feature (using SUB-MAN license)'),
    ),
    locate_connected: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to locate connected clients'),
    ),
    locate_unconnected: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to locate unconnected clients'),
    ),
    mesh_allow_dfs: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'whether to allow Mesh to use DFS channels. For DFS channels, Remote Mesh AP would have to do CAC when scanning for new Base AP, which is slow and will distrupt the connection. If roaming is desired, keep it disabled.',
      ),
    ),
    mesh_enable_crm: v.optional(v.pipe(v.boolean(), v.description('used to enable/disable CRM'))),
    mesh_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to enable Mesh feature for the site'),
    ),
    mesh_psk: v.optional(
      v.pipe(
        v.string(),
        v.description('optional passphrase of mesh networking, default is generated randomly'),
      ),
    ),
    mesh_ssid: v.optional(
      v.pipe(
        v.string(),
        v.description('optional ssid of mesh networking, default is based on site_id'),
      ),
    ),
    proxy_arp: v.optional(
      v.pipe(
        v.picklist(['default', 'enabled', 'disabled']),
        v.description('default / enabled / disabled'),
      ),
    ),
  }),
  v.description('Wi-Fi site settings'),
)

export type SiteWifiSchema = v.InferOutput<typeof SiteWifiSchema>

export const SiteZoneOccupancyAlertSchema = v.pipe(
  v.object({
    email_notifiers: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'list of email addresses to send email notifications when the alert threshold is reached',
        ),
      ),
    ),
    enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('indicate whether zone occupancy alert is enabled for the site'),
    ),
    threshold: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30)), 5),
      v.description(
        'sending zone-occupancy-alert webhook message only if a zone stays non-compliant (i.e. actual occupancy > occupancy_limit) for a minimum duration specified in the threshold, in minutes',
      ),
    ),
  }),
  v.description('Zone Occupancy alert site settings'),
)

export type SiteZoneOccupancyAlertSchema = v.InferOutput<typeof SiteZoneOccupancyAlertSchema>

export const SiteSettingSchema = v.pipe(
  v.object({
    additional_config_cmds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('additional CLI commands to append to the generated switches config '),
      ),
    ),
    analytic: v.optional(
      v.object({
        enabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description('enable Advanced Analytic feature (using SUB-ANA license)'),
        ),
      }),
    ),
    ap_matching: v.optional(
      v.partial(
        v.object({
          enabled: v.boolean(),
          rules: v.array(
            v.partial(
              v.object({
                match_model: v.string(),
                name: v.string(),
                port_config: v.pipe(
                  v.record(v.string(), ApPortConfigSchema),
                  v.description('The property key is the interface(s) (e.g. "eth1,eth2")'),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
    ap_port_config: v.optional(
      v.partial(
        v.object({
          model_specific: v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.record(v.string(), ApPortConfigSchema),
                v.description('the property key is the interface(s) (e.g. "eth1,eth2")'),
              ),
            ),
            v.description('the property key is the AP model (e.g "AP32")'),
          ),
        }),
      ),
    ),
    auto_placement: v.optional(
      v.pipe(
        v.partial(v.object({ orientation: v.number(), x: v.number(), y: v.number() })),
        v.description("if we're able to determine its x/y/orientation, this will be populated"),
      ),
    ),
    auto_preemption: v.optional(AutoPreemptionSchema),
    auto_upgrade: v.optional(SiteAutoUpgradeSchema),
    blacklist_url: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    ble_config: v.optional(ApBleSchema),
    config_auto_revert: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to enable ap auto config revert'),
    ),
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    device_updown_threshold: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30)), 0),
      v.description(
        'sending AP_DISCONNECTED event in device-updowns only if AP_CONNECTED is not seen within the threshold, in minutes',
      ),
    ),
    dns_servers: v.optional(v.pipe(v.array(v.string()), v.description('list of NTP servers'))),
    dns_suffix: v.optional(v.pipe(v.array(v.string()), v.description('list of NTP servers'))),
    enable_channel_144: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to enable channel 144 (some older clients may not support it)'),
    ),
    engagement: v.optional(SiteEngagementSchema),
    evpn_options: v.optional(JunosEvpnOptionsSchema),
    flags: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('name/val pair objects for location engine to use'),
      ),
    ),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    gateway_additional_config_cmds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'additional CLI commands to append to the generated config for gateways\n\n**Note**: no check is done',
        ),
      ),
    ),
    gateway_mgmt: v.optional(SiteGatewaySchema),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    led: v.optional(ApLedSchema),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    mxedge: v.optional(
      v.pipe(
        v.partial(v.object({ mist_das: MxedgeDasSchema, radsec: MxclusterRadsecSchema })),
        v.description('site mist edges form a cluster of radsecproxy servers'),
      ),
    ),
    mxedge_mgmt: v.optional(MxedgeMgmtSchema),
    mxtunnels: v.optional(SiteMxtunnelSchema),
    networks: v.optional(
      v.pipe(
        v.record(v.string(), JunosNetworksSchema),
        v.description('the property key is the network name'),
      ),
    ),
    ntp_servers: v.optional(v.pipe(v.array(v.string()), v.description('list of NTP servers'))),
    occupancy: v.optional(SiteOccupancyAnalyticsSchema),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    ospf_areas: v.optional(
      v.pipe(
        v.record(v.string(), JunosOspfAreasSchema),
        v.description('the property key is the OSPF area'),
      ),
    ),
    persist_config_on_device: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to store the config on AP'),
    ),
    port_usages: v.optional(
      v.pipe(
        v.pipe(
          v.partial(v.looseObject({ dynamic: JunosPortUsagesDynamicSchema })),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['dynamic'].includes(key) || v.safeParse(JunosPortUsagesSchema, value).success,
            ),
          ),
        ),
        v.description('the property key is the port usage name'),
      ),
    ),
    proxy: v.optional(
      v.pipe(
        v.partial(v.object({ url: v.string() })),
        v.description('Proxy Configuration for APs and Site Edges to talk to Mist'),
      ),
    ),
    radio_config: v.optional(ApRadioSchema),
    radius_config: v.optional(JunosRadiusConfigSchema),
    remote_syslog: v.optional(RemoteSyslogSchema),
    report_gatt: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'whether AP should periodically connect to BLE devices and report GATT device info (device name, manufacturer name, serial number, battery %, temperature, humidity)',
      ),
    ),
    rogue: v.optional(SiteRogueSchema),
    rtsa: v.optional(
      v.pipe(
        v.object({
          app_waking: v.optional(v.boolean(), false),
          disable_dead_reckoning: v.optional(v.boolean()),
          disable_pressure_sensor: v.optional(v.boolean()),
          enabled: v.optional(v.boolean()),
          track_asset: v.optional(v.pipe(v.boolean(), v.description('asset tracking related'))),
        }),
        v.description('managed mobility'),
      ),
    ),
    simple_alert: v.optional(SimpleAlertSchema),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    skyatp: v.optional(
      v.partial(v.object({ enabled: v.boolean(), send_ip_mac_mapping: v.boolean() })),
    ),
    srx_app: v.optional(v.object({ enabled: v.optional(v.boolean(), false) })),
    ssh_keys: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'when limit_ssh_access = true in Org Setting, list of SSH public keys provided by Mist Support to install onto APs (see Org:Setting)',
        ),
      ),
    ),
    ssr: v.optional(SiteSsrSchema),
    status_portal: v.optional(
      v.partial(v.object({ enabled: v.boolean(), hostnames: v.array(v.string()) })),
    ),
    switch_matching: v.optional(
      v.object({
        additional_config_cmds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'additional CLI commands to append if this rule matches\nNOTE: no check is done',
            ),
          ),
        ),
        enabled: v.optional(v.boolean(), false),
        rules: v.optional(
          v.array(
            v.partial(
              v.object({
                additionalProperty: v.pipe(
                  v.string(),
                  v.description(
                    'Property key is `match_name[x:y]`, where x and y are the first and the last characters of the string to match. Value is the string to match.',
                  ),
                ),
                match_model: v.string(),
                name: v.string(),
                port_config: v.pipe(
                  v.record(v.string(), v.partial(v.object({ usage: v.string() }))),
                  v.description(
                    'Object key is a comma separated list of interface names or interface ranges (e.g. ge-0/0/0, ge-0/0/0-5)',
                  ),
                ),
              }),
            ),
          ),
        ),
      }),
    ),
    switch_mgmt: v.optional(SiteSwitchSchema),
    track_anonymous_devices: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to track anonymous BLE assets (requires ‘track_asset’ enabled)'),
    ),
    tunterm_monitoring: v.optional(v.array(SiteTuntermMonitoringSchema)),
    tunterm_monitoring_disabled: v.optional(v.boolean()),
    vars: v.optional(
      v.record(v.string(), v.pipe(v.string(), v.description('the property key is the var name'))),
    ),
    vna: v.optional(
      v.object({
        enabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'enable Virtual Network Assistant (using SUB-VNA license). This applied to AP / Switch / Gateway',
          ),
        ),
      }),
    ),
    vrf_instances: v.optional(
      v.pipe(
        v.record(v.string(), JunosVrfInstanceSchema),
        v.description('the property key is the network name'),
      ),
    ),
    vrrp_groups: v.optional(
      v.pipe(
        v.record(v.string(), JunosVrrpGroupSchema),
        v.description('the property key is the vrrp group'),
      ),
    ),
    wan_vna: v.optional(v.object({ enabled: v.optional(v.boolean(), false) })),
    watched_station_url: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    whitelist_url: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    wids: v.optional(SiteWidsSchema),
    wifi: v.optional(SiteWifiSchema),
    wired_vna: v.optional(v.object({ enabled: v.optional(v.boolean(), false) })),
    zone_occupancy_alert: v.optional(SiteZoneOccupancyAlertSchema),
  }),
  v.description('Site Settings'),
)

export type SiteSettingSchema = v.InferOutput<typeof SiteSettingSchema>

export const SitegroupSchema = v.pipe(
  v.object({
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.string(),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    site_ids: v.optional(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
  }),
  v.description('Sites Group'),
)

export type SitegroupSchema = v.InferOutput<typeof SitegroupSchema>

export const SitetemplateSchema = v.partial(
  v.object({
    auto_upgrade: v.partial(
      v.object({
        day_of_week: v.string(),
        enabled: v.boolean(),
        time_of_day: v.string(),
        version: v.string(),
      }),
    ),
    name: v.string(),
    vars: v.partial(v.object({ SSID_STR: v.string(), VLAN_ID: v.string() })),
  }),
)

export type SitetemplateSchema = v.InferOutput<typeof SitetemplateSchema>

export const SleClassifierSummarySchema = v.pipe(
  v.object({
    classifier: v.object({
      impact: v.object({ num_aps: v.number(), num_users: v.number() }),
      interval: v.number(),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      samples: v.object({
        degraded: v.array(v.number()),
        duration: v.array(v.number()),
        total: v.array(v.number()),
      }),
      x_label: v.pipe(v.string(), v.minCodePoints(1)),
      y_label: v.pipe(v.string(), v.minCodePoints(1)),
    }),
    end: v.number(),
    failures: v.array(v.object({})),
    impact: v.object({
      num_aps: v.number(),
      num_users: v.number(),
      total_aps: v.number(),
      total_users: v.number(),
    }),
    metric: v.pipe(v.string(), v.minCodePoints(1)),
    start: v.number(),
  }),
  v.description(''),
)

export type SleClassifierSummarySchema = v.InferOutput<typeof SleClassifierSummarySchema>

export const SleHistogramSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(v.object({ range: v.optional(v.array(v.nullable(v.number()))), value: v.number() })),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    end: v.number(),
    metric: v.pipe(v.string(), v.minCodePoints(1)),
    start: v.number(),
    x_label: v.pipe(v.string(), v.minCodePoints(1)),
    y_label: v.pipe(v.string(), v.minCodePoints(1)),
  }),
  v.description(''),
)

export type SleHistogramSchema = v.InferOutput<typeof SleHistogramSchema>

export const SleImpactSummarySchema = v.pipe(
  v.object({
    ap: v.pipe(
      v.array(
        v.object({
          ap_mac: v.pipe(v.string(), v.minCodePoints(1)),
          degraded: v.number(),
          duration: v.number(),
          name: v.pipe(v.string(), v.minCodePoints(1)),
          total: v.number(),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    band: v.pipe(
      v.array(
        v.object({
          band: v.pipe(v.string(), v.minCodePoints(1)),
          degraded: v.number(),
          duration: v.number(),
          name: v.pipe(v.string(), v.minCodePoints(1)),
          total: v.number(),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    classifier: v.string(),
    device_os: v.pipe(
      v.array(
        v.object({
          degraded: v.number(),
          device_os: v.string(),
          duration: v.number(),
          name: v.pipe(v.string(), v.minCodePoints(1)),
          total: v.number(),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    device_type: v.pipe(
      v.array(
        v.object({
          degraded: v.number(),
          device_type: v.string(),
          duration: v.number(),
          name: v.pipe(v.string(), v.minCodePoints(1)),
          total: v.number(),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    end: v.number(),
    failure: v.string(),
    metric: v.pipe(v.string(), v.minCodePoints(1)),
    start: v.number(),
    wlan: v.pipe(
      v.array(
        v.object({
          degraded: v.number(),
          duration: v.number(),
          name: v.pipe(v.string(), v.minCodePoints(1)),
          total: v.number(),
          wlan_id: v.pipe(v.string(), v.minCodePoints(1)),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
  v.description(''),
)

export type SleImpactSummarySchema = v.InferOutput<typeof SleImpactSummarySchema>

export const SleImpactedApplicationsSchema = v.partial(
  v.object({
    apps: v.array(
      v.partial(
        v.object({
          app: v.string(),
          degraded: v.pipe(v.number(), v.integer()),
          duration: v.pipe(v.number(), v.integer()),
          name: v.string(),
          threshold: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
    classifier: v.string(),
    end: v.pipe(v.number(), v.integer()),
    failure: v.string(),
    limit: v.string(),
    metric: v.string(),
    page: v.pipe(v.number(), v.integer()),
    start: v.pipe(v.number(), v.integer()),
    total_count: v.pipe(v.number(), v.integer()),
  }),
)

export type SleImpactedApplicationsSchema = v.InferOutput<typeof SleImpactedApplicationsSchema>

export const SleImpactedApsSchema = v.pipe(
  v.object({
    aps: v.pipe(
      v.array(
        v.object({
          ap_mac: v.pipe(v.string(), v.minCodePoints(1)),
          degraded: v.number(),
          duration: v.number(),
          name: v.pipe(v.string(), v.minCodePoints(1)),
          total: v.number(),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    classifier: v.string(),
    end: v.number(),
    failure: v.string(),
    limit: v.number(),
    metric: v.pipe(v.string(), v.minCodePoints(1)),
    page: v.number(),
    start: v.number(),
    total_count: v.number(),
  }),
  v.description(''),
)

export type SleImpactedApsSchema = v.InferOutput<typeof SleImpactedApsSchema>

export const SleImpactedChassisSchema = v.partial(
  v.object({
    chassis: v.array(
      v.partial(
        v.object({
          chassis: v.string(),
          degraded: v.number(),
          duration: v.number(),
          role: v.string(),
          switch_mac: v.string(),
          switch_name: v.string(),
          total: v.number(),
        }),
      ),
    ),
    classifier: v.string(),
    end: v.pipe(v.number(), v.integer()),
    failure: v.string(),
    limit: v.pipe(v.number(), v.integer()),
    metric: v.string(),
    page: v.pipe(v.number(), v.integer()),
    start: v.pipe(v.number(), v.integer()),
    total_count: v.pipe(v.number(), v.integer()),
  }),
)

export type SleImpactedChassisSchema = v.InferOutput<typeof SleImpactedChassisSchema>

export const SleImpactedClientsSchema = v.partial(
  v.object({
    classifier: v.string(),
    clients: v.array(
      v.partial(
        v.object({
          degraded: v.pipe(v.number(), v.integer()),
          duration: v.pipe(v.number(), v.integer()),
          mac: v.string(),
          name: v.string(),
          switches: v.array(
            v.partial(
              v.object({
                interfaces: v.array(v.string()),
                switch_mac: v.string(),
                switch_name: v.string(),
              }),
            ),
          ),
          total: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
    end: v.pipe(v.number(), v.integer()),
    failure: v.string(),
    limit: v.pipe(v.number(), v.integer()),
    metric: v.string(),
    page: v.pipe(v.number(), v.integer()),
    start: v.pipe(v.number(), v.integer()),
    total_count: v.pipe(v.number(), v.integer()),
  }),
)

export type SleImpactedClientsSchema = v.InferOutput<typeof SleImpactedClientsSchema>

export const SleImpactedGatewaysSchema = v.partial(
  v.object({
    classifier: v.string(),
    end: v.pipe(v.number(), v.integer()),
    failure: v.string(),
    gateways: v.array(
      v.partial(
        v.object({
          degraded: v.number(),
          duration: v.pipe(v.number(), v.integer()),
          gateway_mac: v.string(),
          gateway_model: v.string(),
          gateway_version: v.string(),
          name: v.string(),
          total: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
    limit: v.pipe(v.number(), v.integer()),
    metric: v.string(),
    page: v.pipe(v.number(), v.integer()),
    start: v.pipe(v.number(), v.integer()),
    total_count: v.pipe(v.number(), v.integer()),
  }),
)

export type SleImpactedGatewaysSchema = v.InferOutput<typeof SleImpactedGatewaysSchema>

export const SleImpactedInterfacesSchema = v.partial(
  v.object({
    classifier: v.string(),
    end: v.pipe(v.number(), v.integer()),
    failure: v.string(),
    interfaces: v.array(
      v.partial(
        v.object({
          degraded: v.number(),
          duration: v.number(),
          interface_name: v.string(),
          switch_mac: v.string(),
          switch_name: v.string(),
          total: v.number(),
        }),
      ),
    ),
    limit: v.pipe(v.number(), v.integer()),
    metric: v.string(),
    page: v.pipe(v.number(), v.integer()),
    start: v.pipe(v.number(), v.integer()),
    total_count: v.pipe(v.number(), v.integer()),
  }),
)

export type SleImpactedInterfacesSchema = v.InferOutput<typeof SleImpactedInterfacesSchema>

export const SleImpactedSwitchesSchema = v.partial(
  v.object({
    classifier: v.string(),
    end: v.pipe(v.number(), v.integer()),
    failure: v.string(),
    limit: v.pipe(v.number(), v.integer()),
    metric: v.string(),
    page: v.pipe(v.number(), v.integer()),
    start: v.pipe(v.number(), v.integer()),
    switches: v.array(
      v.partial(
        v.object({
          degraded: v.number(),
          duration: v.number(),
          interface: v.array(v.string()),
          name: v.string(),
          switch_mac: v.string(),
          switch_model: v.string(),
          switch_version: v.string(),
          total: v.number(),
        }),
      ),
    ),
    total_count: v.pipe(v.number(), v.integer()),
  }),
)

export type SleImpactedSwitchesSchema = v.InferOutput<typeof SleImpactedSwitchesSchema>

export const SleImpactedUsersSchema = v.pipe(
  v.object({
    classifier: v.string(),
    end: v.number(),
    failure: v.string(),
    limit: v.number(),
    metric: v.pipe(v.string(), v.minCodePoints(1)),
    page: v.number(),
    start: v.number(),
    total_count: v.number(),
    users: v.pipe(
      v.array(
        v.object({
          ap_mac: v.pipe(v.string(), v.minCodePoints(1)),
          ap_name: v.pipe(v.string(), v.minCodePoints(1)),
          degraded: v.number(),
          device_os: v.pipe(v.string(), v.minCodePoints(1)),
          device_type: v.pipe(v.string(), v.minCodePoints(1)),
          duration: v.number(),
          mac: v.pipe(v.string(), v.minCodePoints(1)),
          name: v.pipe(v.string(), v.minCodePoints(1)),
          ssid: v.pipe(v.string(), v.minCodePoints(1)),
          total: v.number(),
          wlan_id: v.pipe(v.string(), v.minCodePoints(1)),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
  v.description(''),
)

export type SleImpactedUsersSchema = v.InferOutput<typeof SleImpactedUsersSchema>

export const SleSummarySchema = v.pipe(
  v.object({
    classifiers: v.pipe(
      v.array(
        v.object({
          impact: v.optional(
            v.object({
              num_aps: v.number(),
              num_users: v.number(),
              total_aps: v.number(),
              total_users: v.number(),
            }),
          ),
          interval: v.number(),
          name: v.pipe(v.string(), v.minCodePoints(1)),
          samples: v.optional(
            v.object({
              degraded: v.array(v.number()),
              duration: v.array(v.number()),
              total: v.array(v.number()),
            }),
          ),
          x_label: v.pipe(v.string(), v.minCodePoints(1)),
          y_label: v.pipe(v.string(), v.minCodePoints(1)),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    end: v.number(),
    events: v.array(v.object({})),
    impact: v.object({
      num_aps: v.number(),
      num_users: v.number(),
      total_aps: v.number(),
      total_users: v.number(),
    }),
    sle: v.object({
      interval: v.number(),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      samples: v.object({
        degraded: v.array(v.number()),
        total: v.array(v.number()),
        value: v.array(v.number()),
      }),
      x_label: v.pipe(v.string(), v.minCodePoints(1)),
      y_label: v.pipe(v.string(), v.minCodePoints(1)),
    }),
    start: v.number(),
  }),
  v.description(''),
)

export type SleSummarySchema = v.InferOutput<typeof SleSummarySchema>

export const SleThresholdSchema = v.pipe(
  v.partial(
    v.object({
      default: v.pipe(v.number(), v.metadata({ readOnly: true })),
      direction: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      maximum: v.number(),
      metric: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      minimum: v.number(),
      threshold: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      units: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    }),
  ),
  v.description(''),
)

export type SleThresholdSchema = v.InferOutput<typeof SleThresholdSchema>

export const SsoSchema = v.pipe(
  v.object({
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    custom_logout_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'optional, a URL we will redirect the user after user logout from Mist (for some IdP which supports a custom logout URL that is different from SP-initiated SLO process)',
        ),
      ),
    ),
    default_role: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
        ),
      ),
    ),
    domain: v.optional(v.string()),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    idp_cert: v.optional(
      v.pipe(
        v.string(),
        v.description('if `idp_type`==`saml`. IDP Cert (used to verify the signed response)'),
      ),
    ),
    idp_sign_algo: v.optional(
      v.pipe(
        v.string(),
        v.description('if `idp_type`==`saml`. Signing algorithm for SAML Assertion'),
      ),
    ),
    idp_sso_url: v.optional(v.pipe(v.string(), v.description('IDP Single-Sign-On URL'))),
    idp_type: v.optional(v.picklist(['saml', 'ldap', 'oauth']), 'saml'),
    ignore_unmatched_roles: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'ignore any unmatched roles provided in assertion. By default, an assertion is treated as invalid for any unmatched role',
        ),
      ),
    ),
    issuer: v.optional(v.pipe(v.string(), v.description('if `idp_type`==`saml`. IDP issuer URL'))),
    ldap_base_dn: v.optional(v.pipe(v.string(), v.description('if `idp_type`==`ldap`'))),
    ldap_bind_dn: v.optional(v.pipe(v.string(), v.description('if `idp_type`==`ldap`'))),
    ldap_bind_password: v.optional(v.pipe(v.string(), v.description('if `idp_type`==`ldap`'))),
    ldap_certs: v.optional(v.pipe(v.array(v.string()), v.description('if `idp_type`==`ldap`'))),
    ldap_client_cert: v.optional(v.pipe(v.string(), v.description('if `idp_type`==`ldap`'))),
    ldap_client_key: v.optional(v.pipe(v.string(), v.description('if `idp_type`==`ldap`'))),
    ldap_group_attr: v.optional(v.pipe(v.string(), v.description('if `idp_type`==`ldap`'))),
    ldap_group_dn: v.optional(v.pipe(v.string(), v.description('if `ldap_type`==`custom`'))),
    ldap_group_filter: v.optional(v.pipe(v.string(), v.description('if `ldap_type`==`custom`'))),
    ldap_server_hosts: v.optional(
      v.pipe(v.array(v.string()), v.description('if `idp_type`==`ldap`')),
    ),
    ldap_type: v.pipe(
      v.optional(v.picklist(['ad', 'okta', 'custom']), 'ad'),
      v.description('if `idp_type`==`ldap`'),
    ),
    ldap_user_filter: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '* if `ldap_type`==`ad`: "(CN=%s)"\n* if `ldap_type`==`okta`: "(uid=%s)"\n* if `ldap_type`==`custom`',
        ),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    msp_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    name: v.pipe(v.string(), v.description('name')),
    nameid_format: v.pipe(
      v.optional(v.picklist(['email', 'unspecified']), 'email'),
      v.description('if `idp_type`==`saml`'),
    ),
    oauth_cc_client_id: v.optional(
      v.pipe(
        v.string(),
        v.description('if `oauth_type`==`okta`, Client Credentials'),
        v.metadata({ examples: ['e60da615-7def-4c5a-8196-43675f45e174'] }),
      ),
    ),
    oauth_cc_client_secret: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'if `oauth_type`==`okta`, oauth_cc_client_secret is RSA private key, of the form "-----BEGIN RSA PRIVATE KEY--...."',
        ),
        v.metadata({ examples: ['akL8Q~5kWFMVFYl4TFZ3fi~7cMdyDONi6cj01cpH'] }),
      ),
    ),
    oauth_discovery_url: v.optional(v.pipe(v.string(), v.description('if `idp_type`==`oauth`'))),
    oauth_ropc_client_id: v.optional(
      v.pipe(
        v.string(),
        v.description('ropc = Resource Owner Password Credentials'),
        v.metadata({ examples: ['9ce04c97-b5b1-4ec8-af17-f5ed42d2daf7'] }),
      ),
    ),
    oauth_ropc_secret: v.optional(
      v.pipe(
        v.string(),
        v.description('oauth_ropc_client_secret can be empty if oauth_type is azure'),
        v.metadata({ examples: ['blM9R~6kWFMVFYl4TFZ3fi~8cMdyDONi6cj01dqI'] }),
      ),
    ),
    oauth_tenant_id: v.optional(
      v.pipe(
        v.string(),
        v.description('if `oauth_type`==`okta`, oauth_tenant_id'),
        v.metadata({ examples: ['dev-88336535'] }),
      ),
    ),
    oauth_type: v.optional(v.picklist(['azure', 'okta']), 'azure'),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    role_attr_extraction: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'optional, custom role attribute parsing scheme\n\nSupported Role Parsing Schemes\n<table><tr><th>Name</th><th>Scheme</th></tr><tr><td>cn</td><td><ul><li>The expected role attribute format in SAML Assertion is “CN=cn,OU=ou1,OU=ou2,…”</li><li>CN (the key) is case insensitive and exactly 1 CN is expected (or the entire entry will be ignored)</li><li>E.g. if role attribute is “CN=cn,OU=ou1,OU=ou2” then parsed role value is “cn”</li></ul></td></tr></table>',
        ),
      ),
    ),
    role_attr_from: v.pipe(
      v.optional(v.string(), 'role'),
      v.description(' name of the attribute in SAML Assertion to extract role from'),
    ),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    type: v.optional(v.string()),
  }),
  v.description('SSO'),
)

export type SsoSchema = v.InferOutput<typeof SsoSchema>

export const SsoroleSchema = v.pipe(
  v.object({
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    msp_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    name: v.string(),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    privileges: v.pipe(
      v.array(PrivilegesSchema),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('SSO Role response'),
)

export type SsoroleSchema = v.InferOutput<typeof SsoroleSchema>

export const SsrUpgradeResponseSchema = v.pipe(
  v.object({
    channel: v.pipe(v.string(), v.minCodePoints(1)),
    counts: v.object({
      failed: v.pipe(v.number(), v.integer()),
      queued: v.pipe(v.number(), v.integer()),
      success: v.pipe(v.number(), v.integer()),
      upgrading: v.pipe(v.number(), v.integer()),
    }),
    device_type: v.string(),
    id: v.pipe(v.string(), v.minCodePoints(1)),
    status: v.pipe(v.string(), v.minCodePoints(1)),
    strategy: v.pipe(v.string(), v.minCodePoints(1)),
    versions: v.object({}),
  }),
  v.description(''),
)

export type SsrUpgradeResponseSchema = v.InferOutput<typeof SsrUpgradeResponseSchema>

export const StatsAssetSchema = v.pipe(
  v.object({
    battery_voltage: v.optional(v.pipe(v.number(), v.description('battery voltage, in mV'))),
    eddystone_uid_instance: v.optional(v.string()),
    eddystone_uid_namespace: v.optional(v.string()),
    eddystone_url_url: v.optional(v.string()),
    ibeacon_major: v.optional(v.pipe(v.number(), v.integer())),
    ibeacon_minor: v.optional(v.pipe(v.number(), v.integer())),
    ibeacon_uuid: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    last_seen: v.optional(v.pipe(v.number(), v.description('last seen timestamp'))),
    mac: v.pipe(v.string(), v.description('bluetooth MAC')),
    map_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('map where the device belongs to'),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('name / label of the device'))),
    rssizones: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              since: v.number(),
            }),
          ),
        ),
        v.description('only send this for individual asset stat'),
      ),
    ),
    x: v.optional(v.pipe(v.number(), v.description('x in pixel'))),
    y: v.optional(v.pipe(v.number(), v.description('y in pixel'))),
    zones: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              since: v.number(),
            }),
          ),
        ),
        v.description('only send this for individual asset stat'),
      ),
    ),
  }),
  v.description('Asset statistics'),
)

export type StatsAssetSchema = v.InferOutput<typeof StatsAssetSchema>

export const StatsBeaconSchema = v.pipe(
  v.pipe(
    v.array(
      v.object({
        battery_voltage: v.optional(v.pipe(v.number(), v.description('battery voltage, in mV'))),
        eddystone_instance: v.optional(v.string()),
        eddystone_namespace: v.optional(v.string()),
        last_seen: v.number(),
        mac: v.string(),
        map_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.string(),
        power: v.pipe(v.number(), v.integer()),
        type: v.string(),
        x: v.number(),
        y: v.number(),
      }),
    ),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description('Beacon statistics'),
)

export type StatsBeaconSchema = v.InferOutput<typeof StatsBeaconSchema>

export const StatsBgpSchema = v.partial(
  v.object({
    for_overlay: v.pipe(v.boolean(), v.description('if this is created for overlay')),
    local_as: v.pipe(v.pipe(v.number(), v.integer()), v.description('AS')),
    mac: v.pipe(v.string(), v.description('router mac address')),
    neighbor: v.string(),
    neighbor_as: v.pipe(v.number(), v.integer()),
    neighbor_mac: v.pipe(v.string(), v.description("if it's another device in the same org")),
    org_id: v.pipe(v.string(), v.description('router org ID')),
    rx_pkts: v.pipe(v.number(), v.integer()),
    rx_routes: v.pipe(v.pipe(v.number(), v.integer()), v.description('number of received routes')),
    site_id: v.pipe(v.string(), v.description('router site ID')),
    state: v.picklist(['idle', 'connect', 'active', 'open_sent', 'open_config', 'established']),
    timestamp: v.number(),
    tx_pkts: v.pipe(v.number(), v.integer()),
    tx_routes: v.pipe(v.number(), v.integer()),
    up: v.boolean(),
    uptime: v.pipe(v.number(), v.integer()),
    vrf_name: v.string(),
  }),
)

export type StatsBgpSchema = v.InferOutput<typeof StatsBgpSchema>

export const StatsCallSchema = v.partial(
  v.object({
    app: v.string(),
    audio_quality: v.pipe(v.number(), v.integer()),
    end_time: v.pipe(v.number(), v.integer()),
    mac: v.string(),
    meeting_id: v.string(),
    org_id: v.string(),
    rating: v.pipe(v.number(), v.integer()),
    screen_share_quality: v.pipe(v.number(), v.integer()),
    site_id: v.string(),
    start_time: v.pipe(v.number(), v.integer()),
    video_quality: v.pipe(v.number(), v.integer()),
  }),
)

export type StatsCallSchema = v.InferOutput<typeof StatsCallSchema>

export const StatsClientSchema = v.pipe(
  v.object({
    _ttl: v.pipe(v.number(), v.description('TTL of the validity of the stat')),
    accuracy: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('estimated clinet location accuracy, in meter'),
      ),
    ),
    airespace_ifname: v.optional(v.string()),
    airwatch: v.optional(
      v.pipe(
        v.object({ authorized: v.boolean() }),
        v.description('information if airwatch enabled'),
      ),
    ),
    ap_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('AP ID the client is connected to'),
    ),
    ap_mac: v.pipe(v.string(), v.description('AP the client is connected to')),
    band: v.picklist(['24', '5']),
    channel: v.pipe(v.pipe(v.number(), v.integer()), v.description('current channel')),
    dual_band: v.pipe(
      v.boolean(),
      v.description(
        'whether the client is dual-band capable (determined by whether we’ve seen probe requests from both bands)',
      ),
    ),
    family: v.pipe(
      v.string(),
      v.description(
        'device family, through fingerprinting. iPod / Nexus Galaxy / Windows Mobile or CE …',
      ),
    ),
    guest: v.optional(
      v.pipe(
        v.object({
          authorized: v.pipe(
            v.optional(v.boolean(), false),
            v.description('whether this guest is authorized'),
          ),
          authorized_expiring_time: v.pipe(
            v.number(),
            v.description('when the guest authorization will expire'),
          ),
          authorized_time: v.pipe(v.number(), v.description('when the guest is authorized')),
          company: v.string(),
          email: v.string(),
          field1: v.string(),
          name: v.string(),
        }),
        v.description('information about this portal'),
      ),
    ),
    hostname: v.pipe(v.string(), v.description('hostname that we learned from sniffing DHCP')),
    idle_time: v.pipe(
      v.number(),
      v.description('how long, in seconds, has the client been idle (since the last RX packet)'),
    ),
    ip: v.pipe(v.string(), v.ipv4()),
    ip6: v.optional(v.pipe(v.string(), v.ipv6())),
    is_guest: v.pipe(v.optional(v.boolean(), false), v.description('whether this is a guest')),
    key_mgmt: v.pipe(v.string(), v.description('e.g. WPA2-PSK/CCMP')),
    last_seen: v.pipe(v.number(), v.description('last seen timestamp')),
    mac: v.pipe(v.string(), v.description('client mac')),
    manufacture: v.pipe(
      v.string(),
      v.description('device manufacture, through fingerprinting or OUI'),
    ),
    map_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('estimated client location - map_id'),
      ),
    ),
    model: v.pipe(
      v.string(),
      v.description('device model, may be available if we can identify them'),
    ),
    num_locating_aps: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of APs used to locate this client'),
      ),
    ),
    os: v.pipe(v.string(), v.description('device os, through fingerprinting')),
    power_saving: v.pipe(v.boolean(), v.description('if it’s currently in power-save mode')),
    proto: v.picklist(['a', 'b', 'g', 'n', 'ac', 'ax']),
    psk_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('PSK id (if multi-psk is used)'),
      ),
    ),
    rssi: v.pipe(v.number(), v.description('signal strength')),
    rx_bps: v.pipe(
      v.number(),
      v.description('rate of receiving traffic from the clients, bits/seconds, last known'),
    ),
    rx_bytes: v.pipe(
      v.number(),
      v.description('amount of traffic received from client since client connects'),
    ),
    rx_packets: v.pipe(
      v.number(),
      v.description('amount of traffic received from client since client connects'),
    ),
    rx_rate: v.pipe(v.number(), v.description('RX Rate, Mbps')),
    rx_retries: v.pipe(v.number(), v.description('amount of rx retries')),
    snr: v.pipe(v.number(), v.description('signal over noise')),
    ssid: v.pipe(v.string(), v.description('SSID the client is connected to')),
    tx_bps: v.pipe(
      v.number(),
      v.description('rate of transmitting traffic to the clients, bits/seconds, last known'),
    ),
    tx_bytes: v.pipe(
      v.number(),
      v.description('amount of traffic sent to client since client connects'),
    ),
    tx_packets: v.pipe(
      v.number(),
      v.description('amount of traffic sent to client since client connects'),
    ),
    tx_rate: v.pipe(v.number(), v.description('TX Rate, Mbps')),
    tx_retries: v.pipe(v.number(), v.description('amount of tx retries')),
    type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'client’s type, regular / vip / resource / blocked (if client object is created)',
        ),
      ),
    ),
    uptime: v.pipe(
      v.number(),
      v.description('how long, in seconds, has the client been connected'),
    ),
    username: v.pipe(
      v.string(),
      v.description('username that we learned from 802.1X exchange or Per-user PSK or User Portal'),
    ),
    vlan_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('vlan id, could be empty (from older AP)'),
      ),
    ),
    wlan_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('WLAN ID the client is connected to'),
    ),
    x: v.optional(v.pipe(v.number(), v.description('estimated client location in pixels'))),
    x_m: v.optional(v.pipe(v.number(), v.description('estimated client location in meter'))),
    y: v.optional(v.pipe(v.number(), v.description('estimated client location in pixels'))),
    y_m: v.optional(v.pipe(v.number(), v.description('estimated client location in meter'))),
  }),
  v.description('Client statistics'),
)

export type StatsClientSchema = v.InferOutput<typeof StatsClientSchema>

export const StatsClientDetailSchema = v.pipe(
  v.pipe(
    v.array(
      v.object({
        _ttl: v.pipe(v.number(), v.description('TTL of the validity of the stat')),
        accuracy: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('estimated client location accuracy, in meter'),
          ),
        ),
        airespace_ifname: v.optional(v.string()),
        airwatch: v.optional(
          v.pipe(
            v.object({ authorized: v.boolean() }),
            v.description('information if airwatch enabled'),
          ),
        ),
        ap_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('AP ID the client is connected to'),
        ),
        ap_mac: v.pipe(v.string(), v.description('AP the client is connected to')),
        band: v.picklist(['24', '5']),
        channel: v.pipe(v.pipe(v.number(), v.integer()), v.description('current channel')),
        dual_band: v.pipe(
          v.boolean(),
          v.description(
            'whether the client is dual-band capable (determined by whether we’ve seen probe requests from both bands)',
          ),
        ),
        family: v.pipe(
          v.string(),
          v.description(
            'device family, through fingerprinting. iPod / Nexus Galaxy / Windows Mobile or CE …',
          ),
        ),
        guest: v.optional(
          v.pipe(
            v.object({
              authorized: v.pipe(
                v.optional(v.boolean(), false),
                v.description('whether this guest is authorized'),
              ),
              authorized_expiring_time: v.pipe(
                v.number(),
                v.description('when the guest authorization will expire'),
              ),
              authorized_time: v.pipe(v.number(), v.description('when the guest is authorized')),
              company: v.string(),
              email: v.string(),
              field1: v.string(),
              name: v.string(),
            }),
            v.description('information about this portal'),
          ),
        ),
        hostname: v.pipe(v.string(), v.description('hostname that we learned from sniffing DHCP')),
        idle_time: v.pipe(
          v.number(),
          v.description(
            'how long, in seconds, has the client been idle (since the last RX packet)',
          ),
        ),
        ip: v.string(),
        is_guest: v.pipe(v.optional(v.boolean(), false), v.description('whether this is a guest')),
        key_mgmt: v.pipe(v.string(), v.description('e.g. WPA2-PSK/CCMP')),
        last_seen: v.pipe(v.number(), v.description('last seen timestamp')),
        mac: v.pipe(v.string(), v.description('client mac')),
        manufacture: v.pipe(
          v.string(),
          v.description('device manufacture, through fingerprinting or OUI'),
        ),
        map_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('estimated client location - map_id'),
          ),
        ),
        model: v.pipe(
          v.string(),
          v.description('device model, may be available if we can identify them'),
        ),
        num_locating_aps: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('number of APs used to locate this client'),
          ),
        ),
        os: v.pipe(v.string(), v.description('device os, through fingerprinting')),
        power_saving: v.pipe(v.boolean(), v.description('if it’s currently in power-save mode')),
        proto: v.picklist(['a', 'b', 'g', 'n', 'ac', 'ax']),
        psk_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('PSK id (if multi-psk is used)'),
          ),
        ),
        rssi: v.pipe(v.number(), v.description('signal strength')),
        rssizones: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  since: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
            v.description('list of rssizone_id’s where client is in and since when (if known)'),
          ),
        ),
        rx_bps: v.pipe(
          v.number(),
          v.description('rate of receiving traffic from the clients, bits/seconds, last known'),
        ),
        rx_bytes: v.pipe(
          v.number(),
          v.description('amount of traffic received from client since client connects'),
        ),
        rx_packets: v.pipe(
          v.number(),
          v.description('amount of traffic received from client since client connects'),
        ),
        rx_rate: v.pipe(v.number(), v.description('RX Rate, Mbps')),
        rx_retries: v.pipe(v.number(), v.description('amount of rx retries')),
        snr: v.pipe(v.number(), v.description('signal over noise')),
        ssid: v.pipe(v.string(), v.description('SSID the client is connected to')),
        tx_bps: v.pipe(
          v.number(),
          v.description('rate of transmitting traffic to the clients, bits/seconds, last known'),
        ),
        tx_bytes: v.pipe(
          v.number(),
          v.description('amount of traffic sent to client since client connects'),
        ),
        tx_packets: v.pipe(
          v.number(),
          v.description('amount of traffic sent to client since client connects'),
        ),
        tx_rate: v.pipe(v.number(), v.description('TX Rate, Mbps')),
        tx_retries: v.pipe(v.number(), v.description('amount of tx retries')),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'client’s type, regular / vip / resource / blocked (if client object is created)',
            ),
          ),
        ),
        uptime: v.pipe(
          v.number(),
          v.description('how long, in seconds, has the client been connected'),
        ),
        username: v.pipe(
          v.string(),
          v.description(
            'username that we learned from 802.1X exchange or Per-user PSK or User Portal',
          ),
        ),
        vbeacons: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  since: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
            v.description('list of beacon_id’s where the client is in and since when (if known)'),
          ),
        ),
        vlan_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('vlan id, could be empty (from older AP)'),
          ),
        ),
        wlan_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('WLAN ID the client is connected to'),
        ),
        wxrule_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'current WxlanRule using for a Client or an authorized Guest (portal user). null if default rule is matched.',
            ),
          ),
        ),
        wxrule_usage: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  tag_id: v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  usage: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
            v.description('current WxlanRule usage per tag_id'),
          ),
        ),
        x: v.optional(v.pipe(v.number(), v.description('estimated clinet location in pixels'))),
        x_m: v.optional(v.pipe(v.number(), v.description('estimated client location in meter'))),
        y: v.optional(v.pipe(v.number(), v.description('estimated clinet location in pixels'))),
        y_m: v.optional(v.pipe(v.number(), v.description('estimated client location in meter'))),
        zones: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  since: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
            v.description('list of zone_id’s where client is in and since when (if known)'),
          ),
        ),
      }),
    ),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description('Client statistics'),
)

export type StatsClientDetailSchema = v.InferOutput<typeof StatsClientDetailSchema>

export const StatsClientWiredSchema = v.pipe(
  v.object({
    _id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    _ttl: v.optional(v.pipe(v.number(), v.description('TTL of the validity of the stat'))),
    auth_state: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('client authorization status')),
    ),
    device_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Device ID the client is connected to'),
      ),
    ),
    eth_port: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('port on AP where the wired client is connected'),
      ),
    ),
    last_seen: v.optional(v.pipe(v.number(), v.description('time when last Tx/Rx observed'))),
    mac: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('client mac')),
    rx_bytes: v.optional(
      v.pipe(v.number(), v.description('amount of traffic sent to client since client connects')),
    ),
    rx_pkts: v.optional(
      v.pipe(v.number(), v.description('amount of traffic sent to client since client connects')),
    ),
    site_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    tx_bytes: v.optional(
      v.pipe(
        v.number(),
        v.description('\tamount of traffic received from client since client connects'),
      ),
    ),
    tx_pkts: v.optional(
      v.pipe(
        v.number(),
        v.description('amount of traffic received from client since client connects'),
      ),
    ),
    uptime: v.optional(
      v.pipe(v.number(), v.description('how long, in seconds, has the client been connected')),
    ),
    vlan_id: v.optional(v.pipe(v.number(), v.description('vlan id, could be empty'))),
  }),
  v.description(''),
)

export type StatsClientWiredSchema = v.InferOutput<typeof StatsClientWiredSchema>

export const StatsDeviceApSchema = v.pipe(
  v.object({
    ble_config: v.optional(
      v.partial(
        v.object({
          beacon_rate: v.pipe(v.number(), v.integer()),
          beacon_rate_model: v.string(),
          beam_disabled: v.array(v.pipe(v.number(), v.integer())),
          power: v.pipe(v.number(), v.integer()),
          power_mode: v.string(),
        }),
      ),
    ),
    ble_stat: v.optional(
      v.partial(
        v.object({
          beacon_rate: v.pipe(v.number(), v.integer()),
          eddystone_uid_enabled: v.boolean(),
          eddystone_uid_freq_msec: v.pipe(v.number(), v.integer()),
          eddystone_uid_instance: v.string(),
          eddystone_uid_namespace: v.string(),
          eddystone_url_enabled: v.boolean(),
          eddystone_url_freq_msec: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Frequency (msec) of data emmit by Eddystone-UID beacon'),
          ),
          eddystone_url_url: v.string(),
          ibeacon_enabled: v.boolean(),
          ibeacon_major: v.pipe(v.number(), v.integer()),
          ibeacon_minor: v.pipe(v.number(), v.integer()),
          ibeacon_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          major: v.pipe(v.number(), v.integer()),
          minors: v.array(v.pipe(v.number(), v.integer())),
          power: v.pipe(v.number(), v.integer()),
          rx_bytes: v.pipe(v.number(), v.integer()),
          rx_pkts: v.pipe(v.number(), v.integer()),
          tx_bytes: v.pipe(v.number(), v.integer()),
          tx_pkts: v.pipe(v.number(), v.integer()),
          tx_resets: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('resets due to tx hung'),
          ),
          uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    cert_expiry: v.optional(v.number()),
    env_stat: v.optional(
      v.pipe(
        v.partial(
          v.object({
            accel_x: v.number(),
            accel_y: v.number(),
            accel_z: v.number(),
            ambient_temp: v.pipe(v.number(), v.integer()),
            attitude: v.pipe(v.number(), v.integer()),
            cpu_temp: v.pipe(v.number(), v.integer()),
            humidity: v.pipe(v.number(), v.integer()),
            magne_x: v.number(),
            magne_y: v.number(),
            magne_z: v.number(),
            pressure: v.pipe(v.number(), v.integer()),
            vcore_voltage: v.number(),
          }),
        ),
        v.description(
          'device environment, including CPU temperature, Ambient temperature, Humidity, Attitude, Pressure, Accelerometers, Magnetometers and vCore Voltage',
        ),
      ),
    ),
    ext_ip: v.optional(v.string()),
    fwupdate: v.optional(
      v.partial(
        v.object({
          progress: v.pipe(v.number(), v.integer()),
          status: v.string(),
          status_id: v.pipe(v.number(), v.integer()),
          timestamp: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
    iot_stat: v.optional(
      v.partial(v.object({ DI2: v.partial(v.object({ value: v.pipe(v.number(), v.integer()) })) })),
    ),
    ip: v.optional(v.string()),
    ip_config: v.optional(
      v.partial(
        v.object({
          dns: v.array(v.string()),
          dns_suffix: v.array(v.string()),
          gateway: v.string(),
          ip: v.string(),
          netmask: v.string(),
          type: v.string(),
        }),
      ),
    ),
    ip_stat: v.optional(
      v.partial(
        v.object({
          dns: v.array(v.string()),
          dns_suffix: v.array(v.string()),
          gateway: v.string(),
          gateway6: v.string(),
          ip: v.string(),
          ip6: v.string(),
          ips: v.record(
            v.string(),
            v.pipe(v.string(), v.description('the property key is the VLAN name')),
          ),
          netmask: v.string(),
          netmask6: v.string(),
        }),
      ),
    ),
    l2tp_stat: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.partial(
              v.object({
                sessions: v.pipe(
                  v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          local_sid: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'remote sessions id (dynamically unless Tunnel is said to be static)',
                            ),
                          ),
                          remote_id: v.pipe(
                            v.string(),
                            v.description('WxlanTunnel Remote ID (user-configured)'),
                          ),
                          remote_sid: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'remote sessions id (dynamically unless Tunnel is said to be static)',
                            ),
                          ),
                          state: v.string(),
                        }),
                      ),
                    ),
                    v.minLength(1),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  v.description('list of sessions'),
                ),
                state: v.pipe(
                  v.string(),
                  v.description(
                    'idle / wait-ctrl-reply / wait-ctrl-conn / established / established_with_sessions',
                  ),
                ),
                uptime: v.pipe(v.pipe(v.number(), v.integer()), v.description('uptime')),
                wxtunnel_id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('WxlanTunnel ID'),
                ),
              }),
            ),
            v.description('the property key is the L2TP tunnel id'),
          ),
        ),
        v.description('l2tp tunnel status (key is the wxtunnel_id)'),
      ),
    ),
    last_seen: v.optional(v.pipe(v.number(), v.description('last seen timestamp'))),
    last_trouble: v.optional(
      v.object({ code: v.string(), timestamp: v.pipe(v.number(), v.integer()) }),
    ),
    led: v.optional(
      v.partial(v.object({ brightness: v.pipe(v.number(), v.integer()), enabled: v.boolean() })),
    ),
    lldp_stat: v.optional(
      v.pipe(
        v.partial(
          v.object({
            chassis_id: v.string(),
            lldp_med_supported: v.pipe(v.boolean(), v.description('whether it support LLDP-MED')),
            mgmt_addr: v.pipe(
              v.string(),
              v.description(
                'switch’s management address (if advertised), can be IPv4, IPv6, or MAC',
              ),
            ),
            port_desc: v.pipe(
              v.string(),
              v.description('port description, e.g. “2/20”, “Port 2 on Switch0”'),
            ),
            power_allocated: v.pipe(v.number(), v.description('in mW, provided/allocated by PSE')),
            power_draw: v.pipe(v.number(), v.description('in mW, total power needed by PD')),
            power_request_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'number of negotiations, if it keeps increasing, we don’t have a stable power',
              ),
            ),
            power_requested: v.pipe(
              v.number(),
              v.description('in mW, the current power requested by PD'),
            ),
            system_desc: v.pipe(
              v.string(),
              v.description(
                'description provided by switch, e.g. “HP J9729A 2920-48G-POE+ Switch”',
              ),
            ),
            system_name: v.pipe(
              v.string(),
              v.description('name of the switch, e.g. “TC2-OWL-Stack-01”'),
            ),
          }),
        ),
        v.description('LLDP Stat (neighbor information, power negotiations)'),
      ),
    ),
    locating: v.optional(v.boolean()),
    locked: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'whether this AP is considered locked (placement / orientation has been vetted)',
        ),
      ),
    ),
    mac: v.pipe(v.string(), v.description('device mac')),
    map_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    mesh_downlinks: v.optional(
      v.record(
        v.string(),
        v.pipe(
          v.partial(
            v.object({
              band: v.string(),
              channel: v.pipe(v.number(), v.integer()),
              idle_time: v.pipe(v.number(), v.integer()),
              last_seen: v.pipe(v.number(), v.integer()),
              proto: v.string(),
              rssi: v.pipe(v.number(), v.integer()),
              rx_bps: v.pipe(v.number(), v.integer()),
              rx_bytes: v.pipe(v.number(), v.integer()),
              rx_packets: v.pipe(v.number(), v.integer()),
              rx_rate: v.pipe(v.number(), v.integer()),
              rx_retries: v.pipe(v.number(), v.integer()),
              site_id: v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              snr: v.pipe(v.number(), v.integer()),
              tx_bps: v.pipe(v.number(), v.integer()),
              tx_bytes: v.pipe(v.number(), v.integer()),
              tx_packets: v.pipe(v.number(), v.integer()),
              tx_rate: v.pipe(v.number(), v.integer()),
              tx_retries: v.pipe(v.number(), v.integer()),
            }),
          ),
          v.description('the property key is the mesh downlink id'),
        ),
      ),
    ),
    mesh_uplink: v.optional(
      v.partial(
        v.object({
          band: v.string(),
          channel: v.pipe(v.number(), v.integer()),
          idle_time: v.pipe(v.number(), v.integer()),
          last_seen: v.pipe(v.number(), v.integer()),
          proto: v.string(),
          rssi: v.pipe(v.number(), v.integer()),
          rx_bps: v.pipe(v.number(), v.integer()),
          rx_bytes: v.pipe(v.number(), v.integer()),
          rx_packets: v.pipe(v.number(), v.integer()),
          rx_rate: v.pipe(v.number(), v.integer()),
          rx_retries: v.pipe(v.number(), v.integer()),
          snr: v.pipe(v.number(), v.integer()),
          tx_bps: v.pipe(v.number(), v.integer()),
          tx_bytes: v.pipe(v.number(), v.integer()),
          tx_packets: v.pipe(v.number(), v.integer()),
          tx_rate: v.pipe(v.number(), v.integer()),
          tx_retries: v.pipe(v.number(), v.integer()),
          uplink_ap_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          uplink_site_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    model: v.pipe(v.string(), v.description('device model')),
    mount: v.optional(v.pipe(v.string(), v.metadata({ examples: ['faceup'] }))),
    name: v.optional(v.string()),
    num_clients: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('how many wireless clients are currently connected'),
      ),
    ),
    port_stat: v.optional(
      v.record(
        v.string(),
        v.partial(
          v.object({
            full_duplex: v.boolean(),
            rx_bytes: v.number(),
            rx_errors: v.number(),
            rx_pkts: v.number(),
            speed: v.pipe(v.number(), v.integer()),
            tx_bytes: v.number(),
            tx_pkts: v.number(),
            up: v.boolean(),
          }),
        ),
      ),
    ),
    power_budget: v.optional(
      v.pipe(v.number(), v.description('in mW, surplus if positie or deficit if negative')),
    ),
    power_src: v.optional(
      v.pipe(
        v.string(),
        v.description('DC Input / PoE 802.3at / PoE 802.3af / LLDP / ? (unknown)'),
      ),
    ),
    radio_config: v.optional(
      v.partial(
        v.object({
          band_24: v.partial(
            v.object({
              bandwidth: v.number(),
              channel: v.pipe(v.number(), v.integer()),
              dynamic_chaining_enabled: v.boolean(),
              power: v.number(),
              rx_chain: v.pipe(v.number(), v.integer()),
              tx_chain: v.pipe(v.number(), v.integer()),
            }),
          ),
          band_5: v.partial(
            v.object({
              bandwidth: v.number(),
              channel: v.pipe(v.number(), v.integer()),
              dynamic_chaining_enabled: v.boolean(),
              power: v.number(),
              rx_chain: v.pipe(v.number(), v.integer()),
              tx_chain: v.pipe(v.number(), v.integer()),
            }),
          ),
          band_6: v.partial(
            v.object({
              bandwidth: v.number(),
              channel: v.pipe(v.number(), v.integer()),
              dynamic_chaining_enabled: v.boolean(),
              power: v.number(),
              rx_chain: v.pipe(v.number(), v.integer()),
              tx_chain: v.pipe(v.number(), v.integer()),
            }),
          ),
          scanning_enabled: v.boolean(),
        }),
      ),
    ),
    radio_stat: v.optional(
      v.pipe(
        v.partial(
          v.object({
            band_24: v.pipe(
              v.partial(
                v.object({
                  bandwidth: v.pipe(
                    v.union([v.literal(20), v.literal(40)]),
                    v.description('current channel bandwidth'),
                  ),
                  channel: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('current channel the radio is running on'),
                  ),
                  dynamic_chaining_enalbed: v.pipe(
                    v.boolean(),
                    v.description('Use dynamic chaining for downlink'),
                  ),
                  mac: v.pipe(
                    v.string(),
                    v.description(
                      'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
                    ),
                  ),
                  num_clients: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('number of clients'),
                  ),
                  power: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('transmit power (in dBm)'),
                  ),
                  rx_bytes: v.number(),
                  rx_pkts: v.number(),
                  tx_bytes: v.number(),
                  tx_pkts: v.number(),
                  util_all: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('all utilization in percentage'),
                  ),
                  util_non_wifi: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
                    ),
                  ),
                  util_rx_in_bss: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
                    ),
                  ),
                  util_rx_other_bss: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
                    ),
                  ),
                  util_tx: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('transmission utilization in percentage'),
                  ),
                  util_unknown_wifi: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
                    ),
                  ),
                }),
              ),
              v.description('radio stat of 2.4G radio'),
            ),
            band_5: v.pipe(
              v.partial(
                v.object({
                  bandwidth: v.pipe(
                    v.union([v.literal(20), v.literal(40), v.literal(80)]),
                    v.description('current channel bandwidth'),
                  ),
                  channel: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('current channel the radio is running on'),
                  ),
                  dynamic_chaining_enalbed: v.pipe(
                    v.boolean(),
                    v.description('Use dynamic chaining for downlink'),
                  ),
                  mac: v.pipe(
                    v.string(),
                    v.description(
                      'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
                    ),
                  ),
                  num_clients: v.number(),
                  power: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('transmit power (in dBm)'),
                  ),
                  rx_bytes: v.number(),
                  rx_pkts: v.number(),
                  tx_bytes: v.number(),
                  tx_pkts: v.number(),
                  util_all: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('all utilization in percentage'),
                  ),
                  util_non_wifi: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
                    ),
                  ),
                  util_rx_in_bss: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
                    ),
                  ),
                  util_rx_other_bss: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
                    ),
                  ),
                  util_tx: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('transmission utilization in percentage'),
                  ),
                  util_unknown_wifi: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
                    ),
                  ),
                }),
              ),
              v.description('radio stat of 5G radio'),
            ),
            band_6: v.pipe(
              v.partial(
                v.object({
                  bandwidth: v.pipe(
                    v.union([v.literal(20), v.literal(40), v.literal(80), v.literal(160)]),
                    v.description('current channel bandwidth'),
                  ),
                  channel: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('current channel the radio is running on'),
                  ),
                  dynamic_chaining_enalbed: v.pipe(
                    v.boolean(),
                    v.description('Use dynamic chaining for downlink'),
                  ),
                  mac: v.pipe(
                    v.string(),
                    v.description(
                      'radio (base) mac, it can have 16 bssids (e.g. 5c5b350001a0-5c5b350001af)',
                    ),
                  ),
                  num_clients: v.number(),
                  power: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('transmit power (in dBm)'),
                  ),
                  rx_bytes: v.number(),
                  rx_pkts: v.number(),
                  tx_bytes: v.number(),
                  tx_pkts: v.number(),
                  util_all: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('all utilization in percentage'),
                  ),
                  util_non_wifi: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'reception of “No Packets” utilization in percentage, received frames with invalid PLCPs and CRS glitches as noise',
                    ),
                  ),
                  util_rx_in_bss: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'reception of “In BSS” utilization in percentage, only frames that are received from AP/STAs within the BSS',
                    ),
                  ),
                  util_rx_other_bss: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'reception of “Other BSS” utilization in percentage, all frames received from AP/STAs that are outside the BSS',
                    ),
                  ),
                  util_tx: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('transmission utilization in percentage'),
                  ),
                  util_unknown_wifi: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'reception of “No Category” utilization in percentage, all 802.11 frames that are corrupted at the receiver',
                    ),
                  ),
                }),
              ),
              v.description('radio stat of 6G radio'),
            ),
          }),
        ),
        v.description('a map of radio stats, key can be band_24 / band_5'),
      ),
    ),
    rx_bps: v.optional(v.number()),
    rx_bytes: v.optional(v.pipe(v.number(), v.integer())),
    rx_pkts: v.optional(v.pipe(v.number(), v.integer())),
    serial: v.optional(v.pipe(v.string(), v.description('serial'))),
    status: v.optional(v.picklist(['connected', 'disconnected', 'restarting', 'upgrading'])),
    tx_bps: v.optional(v.number()),
    tx_bytes: v.optional(v.number()),
    tx_pkts: v.optional(v.number()),
    type: v.optional(v.pipe(v.string(), v.description('device type, ap / ble'))),
    uptime: v.optional(
      v.pipe(
        v.number(),
        v.description('how long, in seconds, has the device been up (or rebooted)'),
      ),
    ),
    usb_stat: v.optional(
      v.partial(
        v.object({
          channel: v.pipe(v.number(), v.integer()),
          connected: v.boolean(),
          last_activity: v.pipe(v.number(), v.integer()),
          type: v.string(),
          up: v.boolean(),
        }),
      ),
    ),
    version: v.optional(v.string()),
    x: v.optional(v.number()),
    y: v.optional(v.number()),
  }),
  v.description('AP statistics'),
)

export type StatsDeviceApSchema = v.InferOutput<typeof StatsDeviceApSchema>

export const StatsDeviceGatewaySchema = v.pipe(
  v.object({
    cluster_stat: v.optional(v.record(v.string(), v.partial(v.object({ status: v.string() })))),
    cpu2_stat: v.optional(v.string()),
    cpu_stat: v.optional(
      v.partial(
        v.object({
          idle: v.number(),
          interrupt: v.number(),
          load_avg: v.array(v.object({})),
          system: v.number(),
          user: v.number(),
        }),
      ),
    ),
    hostname: v.optional(v.string()),
    ip: v.optional(v.pipe(v.string(), v.description('IP address'))),
    ip_stat: v.optional(
      v.partial(
        v.object({
          dns: v.array(v.object({})),
          dns_suffix: v.array(v.object({})),
          gateway: v.string(),
          gateway6: v.string(),
          ip: v.string(),
          ip6: v.string(),
          ips: v.partial(v.object({ '{vlan}': v.string() })),
          netmask: v.string(),
          netmask6: v.string(),
        }),
      ),
    ),
    last_seen: v.optional(v.pipe(v.number(), v.description('last seen timestamp'))),
    mac: v.pipe(v.string(), v.description('device mac')),
    memory_stat: v.optional(v.object({ usage: v.number() })),
    model: v.optional(v.pipe(v.string(), v.description('device model'))),
    module2_stat: v.optional(v.string()),
    module_stat: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              fans: v.pipe(
                v.array(
                  v.partial(
                    v.object({ airflow: v.string(), name: v.string(), status: v.string() }),
                  ),
                ),
                v.minLength(1),
                v.check((input) => new Set(input).size === input.length),
              ),
              model: v.string(),
              poe: v.partial(v.object({ max_power: v.number(), power_draw: v.number() })),
              psus: v.pipe(
                v.array(v.partial(v.object({ name: v.string(), status: v.string() }))),
                v.minLength(1),
                v.check((input) => new Set(input).size === input.length),
              ),
              serial: v.string(),
              temperatures: v.pipe(
                v.array(
                  v.partial(
                    v.object({ celsius: v.number(), name: v.string(), status: v.string() }),
                  ),
                ),
                v.minLength(1),
                v.check((input) => new Set(input).size === input.length),
              ),
              vc_links: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      neighbor_module_idx: v.pipe(v.number(), v.integer()),
                      neighbor_port_id: v.string(),
                      port_id: v.string(),
                    }),
                  ),
                ),
                v.minLength(1),
                v.check((input) => new Set(input).size === input.length),
              ),
              vc_role: v.string(),
            }),
          ),
        ),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    name: v.optional(v.string()),
    serial: v.optional(v.pipe(v.string(), v.description('serial'))),
    spu2_stat: v.optional(v.string()),
    spu_stat: v.optional(
      v.partial(
        v.object({
          cpu: v.number(),
          memory: v.number(),
          sessions: v.partial(
            v.object({
              current: v.number(),
              max: v.number(),
              pending: v.number(),
              valid: v.number(),
            }),
          ),
        }),
      ),
    ),
    status: v.optional(v.string()),
    type: v.optional(v.string()),
    uptime: v.optional(v.number()),
    version: v.optional(v.string()),
  }),
  v.description('Gateway statistics'),
)

export type StatsDeviceGatewaySchema = v.InferOutput<typeof StatsDeviceGatewaySchema>

export const StatsDeviceOtherSchema = v.partial(
  v.object({
    last_config: v.pipe(v.number(), v.integer()),
    last_seen: v.pipe(v.number(), v.integer()),
    mac: v.string(),
    uptime: v.pipe(v.number(), v.integer()),
    vendor: v.string(),
    vendor_specific: v.partial(v.object({})),
    version: v.string(),
  }),
)

export type StatsDeviceOtherSchema = v.InferOutput<typeof StatsDeviceOtherSchema>

export const StatsDeviceSwitchSchema = v.pipe(
  v.partial(
    v.object({
      cpu_stat: v.partial(
        v.object({
          idle: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Percentage of CPU time that is idle'),
          ),
          interrupt: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Percentage of CPU time being used by interrupts'),
          ),
          load_avg: v.pipe(
            v.array(v.object({})),
            v.description('Load averages for the last 1, 5, and 15 minutes'),
          ),
          system: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Percentage of CPU time being used by system processes'),
          ),
          user: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Percentage of CPU time being used by user processe'),
          ),
        }),
      ),
      hostname: v.string(),
      if_stat: v.pipe(
        v.record(
          v.string(),
          v.partial(
            v.object({
              ips: v.array(v.string()),
              port_id: v.string(),
              rx_bytes: v.pipe(v.number(), v.integer()),
              rx_pkts: v.pipe(v.number(), v.integer()),
              tx_bytes: v.pipe(v.number(), v.integer()),
              tx_pkts: v.pipe(v.number(), v.integer()),
              up: v.boolean(),
            }),
          ),
        ),
        v.description('Property key is the interface name'),
      ),
      ip: v.string(),
      ip_stat: v.partial(
        v.object({
          dns: v.array(v.object({})),
          dns_suffix: v.array(v.object({})),
          gateway: v.string(),
          gateway6: v.string(),
          ip: v.string(),
          ip6: v.string(),
          ips: v.partial(
            v.object({ vlan1: v.string(), vlan193: v.string(), vlan3157: v.string() }),
          ),
          netmask: v.string(),
          netmask6: v.string(),
        }),
      ),
      last_seen: v.number(),
      last_trouble: v.pipe(
        v.partial(
          v.object({
            code: v.pipe(
              v.string(),
              v.description(
                'Codes:\n- 102   No DHCP lease received on any interface\n- 103   No default gateway\n- 104   Gateway unreachable\n- 105   No DNS server\n- 106   DNS lookup failed\n- 108   Agent cannot connect to controller\n- 109   Authentication failed\n- 110   Underlying service (i.e. Netconf/SSH/HTTPS) is down\n- 113   DNS failure with Mist cloud\n- 114   Empty DNS response with Mist cloud',
              ),
            ),
            timestamp: v.pipe(v.number(), v.integer()),
          }),
        ),
        v.description('last trouble code of switch'),
      ),
      mac: v.string(),
      memory_stat: v.pipe(
        v.partial(v.object({ usage: v.number() })),
        v.description('memory usage stat (for virtual chassis, memory usage of master RE)'),
      ),
      model: v.string(),
      module_stat: v.pipe(
        v.array(
          v.partial(
            v.object({
              fans: v.pipe(
                v.array(
                  v.partial(
                    v.object({ airflow: v.string(), name: v.string(), status: v.string() }),
                  ),
                ),
                v.minLength(1),
                v.check((input) => new Set(input).size === input.length),
              ),
              model: v.string(),
              pics: v.partial(
                v.object({
                  idx: v.pipe(v.number(), v.integer()),
                  port_groups: v.array(
                    v.partial(
                      v.object({ count: v.pipe(v.number(), v.integer()), type: v.string() }),
                    ),
                  ),
                }),
              ),
              poe: v.partial(v.object({ max_power: v.number(), power_draw: v.number() })),
              psus: v.pipe(
                v.array(v.partial(v.object({ name: v.string(), status: v.string() }))),
                v.minLength(1),
                v.check((input) => new Set(input).size === input.length),
              ),
              serial: v.string(),
              temperatures: v.pipe(
                v.array(
                  v.partial(
                    v.object({ celsius: v.number(), name: v.string(), status: v.string() }),
                  ),
                ),
                v.minLength(1),
                v.check((input) => new Set(input).size === input.length),
              ),
              vc_links: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      neighbor_module_idx: v.pipe(v.number(), v.integer()),
                      neighbor_port_id: v.string(),
                      port_id: v.string(),
                    }),
                  ),
                ),
                v.minLength(1),
                v.check((input) => new Set(input).size === input.length),
              ),
              vc_role: v.string(),
            }),
          ),
        ),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      name: v.string(),
      serial: v.string(),
      status: v.string(),
      type: v.string(),
      uptime: v.number(),
      version: v.string(),
    }),
  ),
  v.description('Switch statistics'),
)

export type StatsDeviceSwitchSchema = v.InferOutput<typeof StatsDeviceSwitchSchema>

export const StatsMxedgeSchema = v.pipe(
  v.partial(
    v.object({
      cpu_stat: v.pipe(
        v.partial(
          v.object({
            cpus: v.record(
              v.string(),
              v.partial(
                v.object({
                  idle: v.pipe(v.number(), v.integer()),
                  interrupt: v.pipe(v.number(), v.integer()),
                  system: v.pipe(v.number(), v.integer()),
                  usage: v.pipe(v.number(), v.integer()),
                  user: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
            idle: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('percentage of Idle, Idle/(Idle + Busy) since last sampling'),
            ),
            interrupt: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'percentage of Interrupt, (Irq + SoftIrq)/(Idle + Busy) since last sampling',
              ),
            ),
            system: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('percentage of System, System/(Idle + Busy) since last sampling'),
            ),
            usage: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('percentage of load, Busy/(Idle + Busy) since last sampling'),
            ),
            user: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('percentage of User, User/(Idle + Busy) since last sampling'),
            ),
          }),
        ),
        v.description('CPU/core stats list'),
      ),
      created_time: v.pipe(v.number(), v.integer()),
      for_site: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ip_stat: v.pipe(
        v.partial(
          v.object({
            ip: v.string(),
            ips: v.pipe(
              v.record(v.string(), v.string()),
              v.description('Property key is the interface name. IPs for each net interface'),
            ),
            macs: v.pipe(
              v.record(
                v.string(),
                v.pipe(v.string(), v.description('MAC addresses for each net interface')),
              ),
              v.description('Property key is the interface name. MAC for each net interface'),
            ),
          }),
        ),
        v.description('OOBM IP stats'),
      ),
      lag_stat: v.pipe(
        v.record(
          v.string(),
          v.partial(
            v.object({
              active_ports: v.pipe(
                v.array(v.string()),
                v.description('list of ports active on the LAG defined by the LACP'),
              ),
            }),
          ),
        ),
        v.description('Stat for LAG (Link Aggregation Group). Property key is the LAG name'),
      ),
      last_seen: v.pipe(v.number(), v.integer()),
      mac: v.string(),
      memory_stat: v.pipe(
        v.partial(
          v.object({
            active: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The amount of memory, in kibibytes, that has been used more recently and is usually not reclaimed unless absolutely necessary.',
              ),
            ),
            available: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'An estimate of how much memory is available for starting new applications, without swapping.',
              ),
            ),
            buffers: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The amount, in kibibytes, of temporary storage for raw disk blocks.'),
            ),
            cached: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The amount of physical RAM, in kibibytes, used as cache memory.'),
            ),
            free: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The amount of physical RAM, in kibibytes, left unused by the system'),
            ),
            inactive: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The amount of memory, in kibibytes, that has been used less recently and is more eligible to be reclaimed for other purposes.',
              ),
            ),
            swap_cached: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The amount of memory, in kibibytes, that has once been moved into swap, then back into the main memory, but still also remains in the swapfile.',
              ),
            ),
            swap_free: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The total amount of swap free, in kibibytes.'),
            ),
            swap_total: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The total amount of swap available, in kibibytes.'),
            ),
            total: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Total amount of usable RAM, in kibibytes, which is physical RAM minus a number of reserved bits and the kernel binary code',
              ),
            ),
            usage: v.pipe(v.number(), v.integer()),
          }),
        ),
        v.description('Memory usage'),
      ),
      model: v.string(),
      modified_time: v.pipe(v.number(), v.integer()),
      mxagent_registered: v.boolean(),
      mxcluster_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the tunnel')),
      num_tunnels: v.pipe(v.number(), v.integer()),
      org_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      port_stat: v.record(
        v.string(),
        v.partial(
          v.object({
            full_duplex: v.boolean(),
            mac: v.string(),
            rx_bytes: v.number(),
            rx_errors: v.pipe(v.number(), v.integer()),
            rx_pkts: v.pipe(v.number(), v.integer()),
            speed: v.pipe(v.number(), v.integer()),
            state: v.string(),
            tx_bytes: v.pipe(v.number(), v.integer()),
            tx_errors: v.pipe(v.number(), v.integer()),
            tx_pkts: v.pipe(v.number(), v.integer()),
            up: v.boolean(),
          }),
        ),
      ),
      sensor_stat: v.object({}),
      service_stat: v.pipe(
        v.partial(
          v.object({
            mxagent: v.partial(
              v.object({
                ext_ip: v.pipe(
                  v.string(),
                  v.description(
                    'external IP from ep-terminator’s point of view. valid only for service having its own cloud connection',
                  ),
                ),
                last_seen: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'timestamp when the last stats is seen (cloud unix time, in second). valid only for service having its own stats or whole system (last among last_seen of all services)',
                  ),
                ),
                package_state: v.pipe(
                  v.string(),
                  v.description('package/service installation state.'),
                ),
                package_version: v.pipe(
                  v.string(),
                  v.description('package/service installation state.'),
                ),
                running_state: v.pipe(v.string(), v.description('service running state.')),
                uptime: v.pipe(v.pipe(v.number(), v.integer()), v.description('service uptime.')),
              }),
            ),
            tunterm: v.partial(
              v.object({
                ext_ip: v.pipe(
                  v.string(),
                  v.description(
                    'external IP from ep-terminator’s point of view. valid only for service having its own cloud connection',
                  ),
                ),
                last_seen: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'timestamp when the last stats is seen (cloud unix time, in second). valid only for service having its own stats or whole system (last among last_seen of all services)',
                  ),
                ),
                package_state: v.pipe(
                  v.string(),
                  v.description('package/service installation state.'),
                ),
                package_version: v.pipe(
                  v.string(),
                  v.description('package/service installation state.'),
                ),
                running_state: v.pipe(v.string(), v.description('service running state.')),
                uptime: v.pipe(v.pipe(v.number(), v.integer()), v.description('service uptime.')),
              }),
            ),
          }),
        ),
        v.description('stat for each services'),
      ),
      services: v.array(v.object({})),
      site_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      status: v.string(),
      tunterm_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tunterm_ip_config: v.partial(
        v.object({ gateway: v.string(), ip: v.string(), netmask: v.string() }),
      ),
      tunterm_port_config: v.partial(
        v.object({
          downstream_ports: v.array(v.object({})),
          separate_upstream_downstream: v.boolean(),
          upstream_ports: v.array(v.object({})),
        }),
      ),
      tunterm_registered: v.boolean(),
      tunterm_stat: v.partial(v.object({ monitoring_failed: v.boolean() })),
      uptime: v.pipe(v.number(), v.integer()),
      virtualization_type: v.pipe(v.string(), v.description('Virtualization environment')),
    }),
  ),
  v.description(''),
)

export type StatsMxedgeSchema = v.InferOutput<typeof StatsMxedgeSchema>

export const StatsMxtunnelSchema = v.pipe(
  v.partial(
    v.object({
      ap: v.pipe(v.string(), v.metadata({ readOnly: true })),
      for_site: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      last_seen: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      mxcluster_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      mxedge_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      mxtunnel_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      org_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      peer_mxedge_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('MxEdge ID of the peer(mist edge to mist edge tunnel)'),
        v.metadata({ readOnly: true }),
      ),
      remote_ip: v.pipe(v.string(), v.metadata({ readOnly: true })),
      remote_port: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      rx_control_pkts: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      sessions: v.pipe(
        v.pipe(
          v.array(
            v.object({
              local_sid: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'remote sessions id (dynamically unless Tunnel is said to be static)',
                ),
              ),
              remote_id: v.pipe(v.string(), v.description('WxlanTunnel Remote ID')),
              remote_sid: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'remote sessions id (dynamically unless Tunnel is said to be static)',
                ),
              ),
              state: v.string(),
            }),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('list of sessions\n'),
        v.metadata({ readOnly: true }),
      ),
      site_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'idle',
          'wait-ctrl-reply',
          'wait-ctrl-conn',
          'established',
          'established_with_session',
        ]),
        v.description(
          'idle / wait-ctrl-reply / wait-ctrl-conn / established / established_with_sessions',
        ),
        v.metadata({ readOnly: true }),
      ),
      tx_control_pkts: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      uptime: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    }),
  ),
  v.description('MxTunnels statistics '),
)

export type StatsMxtunnelSchema = v.InferOutput<typeof StatsMxtunnelSchema>

export const StatsOrgSchema = v.pipe(
  v.object({
    alarmtemplate_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    allow_mist: v.boolean(),
    created_time: v.number(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    modified_time: v.number(),
    msp_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    num_devices: v.pipe(v.number(), v.integer()),
    num_devices_connected: v.pipe(v.number(), v.integer()),
    num_devices_disconnected: v.pipe(v.number(), v.integer()),
    num_inventory: v.pipe(v.number(), v.integer()),
    num_sites: v.pipe(v.number(), v.integer()),
    orggroup_ids: v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    session_expiry: v.pipe(v.number(), v.integer()),
    sle: v.pipe(
      v.array(
        v.object({
          path: v.string(),
          user_minutes: v.optional(v.object({ ok: v.number(), total: v.number() })),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
  v.description('Org statistics'),
)

export type StatsOrgSchema = v.InferOutput<typeof StatsOrgSchema>

export const StatsSdkclientSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    last_seen: v.pipe(v.number(), v.description('last seen timestamp')),
    map_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('map_id of the sdk client (if known), or null'),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('name of the sdk client (if provided)'))),
    network_connection: v.pipe(
      v.object({ mac: v.string(), rssi: v.number(), signal_level: v.number(), type: v.string() }),
      v.description(
        'various network connection info for the SDK client (if known, else omitted), with RSSI in dBm, and signal level as',
      ),
    ),
    uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('uuid of the sdk client'),
    ),
    x: v.optional(
      v.pipe(v.number(), v.description('x (in pixels) of user location on the map (if known)')),
    ),
    y: v.optional(
      v.pipe(v.number(), v.description('y (in pixels) of user location on the map (if known)')),
    ),
  }),
  v.description('SDK Client statistics'),
)

export type StatsSdkclientSchema = v.InferOutput<typeof StatsSdkclientSchema>

export const StatsSdkclientDetailsSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    last_seen: v.pipe(v.number(), v.description('last seen timestamp')),
    map_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('map_id of the sdk client (if known), or null'),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('name of the sdk client (if provided)'))),
    network_connection: v.optional(
      v.pipe(
        v.object({ mac: v.string(), rssi: v.number(), signal_level: v.number(), type: v.string() }),
        v.description(
          'various network connection info for the SDK client (if known, else omitted), with RSSI in dBm, and signal level as',
        ),
      ),
    ),
    uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('uuid of the sdk client'),
    ),
    vbeacons: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              id: v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              since: v.number(),
            }),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('list of beacon_id’s of the sdk client is in and since when (if known)'),
      ),
    ),
    x: v.optional(
      v.pipe(v.number(), v.description('x (in pixels) of user location on the map (if known)')),
    ),
    y: v.optional(
      v.pipe(v.number(), v.description('y (in pixels) of user location on the map (if known)')),
    ),
    zones: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              id: v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              since: v.number(),
            }),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('list of zone_id’s of the sdk client is in and since when (if known)'),
      ),
    ),
  }),
  v.description('SDK Client Details statistics'),
)

export type StatsSdkclientDetailsSchema = v.InferOutput<typeof StatsSdkclientDetailsSchema>

export const StatsSiteSchema = v.pipe(
  v.object({
    address: v.string(),
    alarmtemplate_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    country_code: v.string(),
    created_time: v.number(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    lat: v.number(),
    latlng: v.object({ lat: v.number(), lng: v.number() }),
    lng: v.number(),
    modified_time: v.number(),
    msp_id: v.string(),
    name: v.string(),
    networktemplate_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    num_ap: v.pipe(v.number(), v.integer()),
    num_ap_connected: v.pipe(v.number(), v.integer()),
    num_clients: v.pipe(v.number(), v.integer()),
    num_devices: v.pipe(v.number(), v.integer()),
    num_devices_connected: v.pipe(v.number(), v.integer()),
    num_gateway: v.pipe(v.number(), v.integer()),
    num_gateway_connected: v.pipe(v.number(), v.integer()),
    num_switch: v.pipe(v.number(), v.integer()),
    num_switch_connected: v.pipe(v.number(), v.integer()),
    org_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    rftemplate_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    secpolicy_id: v.optional(v.any()),
    sitegroup_ids: v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    timezone: v.string(),
    tzoffset: v.pipe(v.number(), v.integer()),
  }),
  v.description('Site statistics'),
)

export type StatsSiteSchema = v.InferOutput<typeof StatsSiteSchema>

export const StatsSwitchPortSchema = v.pipe(
  v.object({
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    mac: v.pipe(v.string(), v.metadata({ readOnly: true })),
    neighbor_mac: v.pipe(
      v.string(),
      v.description('chassis identifier of the chassis type listed'),
      v.metadata({ readOnly: true }),
    ),
    neighbor_port_desc: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'description supplied by the system on the interface E.g. “GigabitEthernet2/0/39”',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    neighbor_system_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'name supplied by the system on the interface E.g. neighbor system name E.g. “Kumar-Acc-SW.mist.local”',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    org_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    poe_disabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('is the POE configured not be disabled.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    port_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
    port_mac: v.pipe(
      v.string(),
      v.description('interface mac address'),
      v.metadata({ readOnly: true }),
    ),
    rx_bytes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('rx bytes'),
      v.metadata({ readOnly: true }),
    ),
    rx_pkts: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('rx packets'),
      v.metadata({ readOnly: true }),
    ),
    site_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    speed: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('port speed'),
        v.metadata({ readOnly: true }),
      ),
    ),
    tx_bytes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('tx bytes'),
      v.metadata({ readOnly: true }),
    ),
    tx_pkts: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('tx packets'),
      v.metadata({ readOnly: true }),
    ),
    up: v.optional(
      v.pipe(
        v.boolean(),
        v.description('indicates if interface is up'),
        v.metadata({ readOnly: true }),
      ),
    ),
    xcvr_part_number: v.optional(v.string()),
  }),
  v.description('Switch port statistics'),
)

export type StatsSwitchPortSchema = v.InferOutput<typeof StatsSwitchPortSchema>

export const StatsUnconnectedClientsSchema = v.pipe(
  v.object({
    ap_mac: v.pipe(v.string(), v.description('mac address of the AP that heard the client')),
    last_seen: v.pipe(v.number(), v.description('last seen timestamp')),
    mac: v.pipe(v.string(), v.description('mac address of the (unconnected) client')),
    manufacture: v.pipe(
      v.string(),
      v.description('device manufacture, through fingerprinting or OUI'),
    ),
    map_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('map_id of the client (if known), or null'),
      ),
    ),
    rssi: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('client RSSI observered by the AP that heard the client (in dBm)'),
    ),
    x: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('x (in pixels) of user location on the map (if known)'),
      ),
    ),
    y: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('y (in pixels) of user location on the map (if known)'),
    ),
  }),
  v.description('Unconnected clients statistics'),
)

export type StatsUnconnectedClientsSchema = v.InferOutput<typeof StatsUnconnectedClientsSchema>

export const StatsWantunnelSchema = v.partial(
  v.object({
    auth_algo: v.pipe(v.string(), v.description('authentication algorithm')),
    encrypt_algo: v.pipe(v.string(), v.description('encryption algorithm')),
    ike_version: v.pipe(v.string(), v.description('ike version')),
    ip: v.pipe(v.string(), v.description('ip address')),
    last_event: v.pipe(v.string(), v.description('reason of why the tunnel is down')),
    mac: v.pipe(v.string(), v.description('router mac address')),
    node: v.pipe(v.string(), v.description('node0/node1')),
    org_id: v.string(),
    peer_host: v.pipe(v.string(), v.description('peer host')),
    peer_ip: v.pipe(v.string(), v.description('peer ip address')),
    protocol: v.picklist(['ipsec', 'gre']),
    rx_bytes: v.pipe(v.number(), v.integer()),
    rx_pkts: v.pipe(v.number(), v.integer()),
    site_id: v.string(),
    tunnel_name: v.pipe(v.string(), v.description('Mist Tunnel Name')),
    tx_bytes: v.pipe(v.number(), v.integer()),
    tx_pkts: v.pipe(v.number(), v.integer()),
    up: v.boolean(),
    uptime: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('duration from first (or last) SA was established'),
    ),
  }),
)

export type StatsWantunnelSchema = v.InferOutput<typeof StatsWantunnelSchema>

export const StatsWxruleSchema = v.pipe(
  v.object({
    action: v.string(),
    client_mac: v.array(v.string()),
    dst_allow_wxtags: v.array(v.string()),
    dst_deny_wxtags: v.array(v.string()),
    dst_wxtags: v.array(v.string()),
    name: v.string(),
    order: v.pipe(v.number(), v.integer()),
    src_wxtags: v.array(v.string()),
    usage: v.object({}),
  }),
  v.description('Wxrule statistics'),
)

export type StatsWxruleSchema = v.InferOutput<typeof StatsWxruleSchema>

export const StatsZoneSchema = v.pipe(
  v.object({
    assets_waits: v.optional(
      v.pipe(
        v.object({
          avg: v.pipe(v.number(), v.description('average wait time in seconds')),
          max: v.pipe(v.number(), v.description('longest wait time in seconds')),
          min: v.pipe(v.number(), v.description('shortest wait time in seconds')),
          p95: v.pipe(v.number(), v.description('95th percentile of all the wait time(s)')),
        }),
        v.description('ble asset wait time right now'),
      ),
    ),
    clients_waits: v.optional(
      v.pipe(
        v.object({
          avg: v.pipe(v.number(), v.description('average wait time in seconds')),
          max: v.pipe(v.number(), v.description('longest wait time in seconds')),
          min: v.pipe(v.number(), v.description('shortest wait time in seconds')),
          p95: v.pipe(v.number(), v.description('95th percentile of all the wait time(s)')),
        }),
        v.description('client wait time right now'),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('id of the zone'),
    ),
    map_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('map_id of the zone'),
    ),
    name: v.pipe(v.string(), v.description('name of the zone')),
    num_assets: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('number of assets')),
    ),
    num_clients: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of wifi clients (unconnected + connected)'),
      ),
    ),
    num_sdkclients: v.pipe(v.pipe(v.number(), v.integer()), v.description('number of sdk clients')),
    sdkclients_waits: v.optional(
      v.pipe(
        v.object({
          avg: v.pipe(v.number(), v.description('average wait time in seconds')),
          max: v.pipe(v.number(), v.description('longest wait time in seconds')),
          min: v.pipe(v.number(), v.description('shortest wait time in seconds')),
          p95: v.pipe(v.number(), v.description('95th percentile of all the wait time(s)')),
        }),
        v.description('sdkclient wait time right now'),
      ),
    ),
  }),
  v.description('Zone statistics'),
)

export type StatsZoneSchema = v.InferOutput<typeof StatsZoneSchema>

export const StatsZoneDetailsSchema = v.pipe(
  v.object({
    assets: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('list of ble assets currently in the zone and when they entered'),
      ),
    ),
    client_waits: v.pipe(
      v.object({
        avg: v.pipe(v.pipe(v.number(), v.integer()), v.description('average wait time in seconds')),
        max: v.pipe(v.pipe(v.number(), v.integer()), v.description('longest wait time in seconds')),
        min: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('shortest wait time in seconds'),
        ),
        p95: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('95th percentile of all the wait time(s)'),
        ),
      }),
      v.description('client wait time right now'),
    ),
    clients: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('list of clients currently in the zone and when they entered'),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('id of the zone'),
    ),
    map_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('map_id of the zone'),
    ),
    name: v.pipe(v.string(), v.description('name of the zone')),
    num_clients: v.pipe(v.number(), v.integer()),
    num_sdkclients: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('sdkclient wait time right now'),
    ),
    sdkclients: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('list of sdkclients currently in the zone and when they entered'),
      ),
    ),
  }),
  v.description('Zone details statistics'),
)

export type StatsZoneDetailsSchema = v.InferOutput<typeof StatsZoneDetailsSchema>

export const TemplateSchema = v.pipe(
  v.object({
    applies: v.optional(
      v.pipe(
        v.partial(
          v.object({
            org_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'org id, should be the same as the org, this shadows sitegroup_ids and site_ids',
              ),
            ),
            site_ids: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              v.description('list of site ids'),
            ),
            sitegroup_ids: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              v.description('list of sitegroup ids'),
            ),
          }),
        ),
        v.description(
          'where this template should be applied to, can be org_id, site_ids, sitegroup_ids',
        ),
      ),
    ),
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    deviceprofile_ids: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('list of Device Profile ids'),
      ),
    ),
    exceptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            site_ids: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              v.description('list of site ids'),
            ),
            sitegroup_ids: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              v.description('list of sitegroup ids'),
            ),
          }),
        ),
        v.description('where this template should not be applied to (takes precedence)'),
      ),
    ),
    filter_by_deviceprofile: v.optional(
      v.pipe(v.boolean(), v.description('whether to further filter by Device Profile')),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.string(),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('Template'),
)

export type TemplateSchema = v.InferOutput<typeof TemplateSchema>

export const TicketSchema = v.pipe(
  v.object({
    case_number: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    comments: v.optional(
      v.array(
        v.object({
          attachments: v.optional(
            v.array(
              v.partial(
                v.object({
                  content_type: v.string(),
                  content_url: v.string(),
                  size: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
          ),
          author: v.string(),
          comment: v.string(),
          created_at: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
    created_at: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    requester: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    requester_email: v.optional(
      v.pipe(v.pipe(v.string(), v.email()), v.description('email of the requester')),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['open', 'pending', 'solved', 'closed']),
        v.description(
          'Status open: ticket is open, Mist is working on it \n* pending: ticket is open and Requester attention is needed (e.g. Mist is asking for some more information) \n* solved: ticket is marked as solved / considered by Mist (requester can update it, causing it to re-open; or rate it) \n* closed: ticket is archived and cannot be changed',
        ),
      ),
    ),
    subject: v.string(),
    type: v.pipe(v.string(), v.description('question (default) / bug / critical')),
    updated_at: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  }),
  v.description('Support Ticket'),
)

export type TicketSchema = v.InferOutput<typeof TicketSchema>

export const VbeaconSchema = v.pipe(
  v.object({
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    major: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('bluetooth tag major')),
    ),
    map_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('map where the device belongs to'),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description('a message that can be displayed when the sdkclient gets near the vbeacon'),
      ),
    ),
    minor: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('bluetooth tag minor')),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.optional(v.pipe(v.string(), v.description('name / label of the device'))),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    power: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(-30), v.maxValue(100)), 4),
      v.description(
        'required if `power_mode`==`custom`, -30 - 100, in dBm. For default power_mode, power = 4 dBm.',
      ),
    ),
    power_mode: v.pipe(
      v.optional(v.picklist(['default', 'custom']), 'default'),
      v.description('default / custom'),
    ),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    url: v.optional(v.pipe(v.string(), v.description('URL to show, optional'))),
    uuid: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('bluetooth tag UUID'),
      ),
    ),
    wayfinding_nodename: v.optional(
      v.pipe(
        v.string(),
        v.description('the name to be used in wayfinding_path or wayfinding_grid blob'),
      ),
    ),
    x: v.optional(v.pipe(v.number(), v.description('x in pixel'))),
    y: v.optional(v.pipe(v.number(), v.description('y in pixel'))),
  }),
  v.description('vBeacon'),
)

export type VbeaconSchema = v.InferOutput<typeof VbeaconSchema>

export const VpnSchema = v.pipe(
  v.object({
    created_time: v.optional(v.pipe(v.number(), v.integer())),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    modified_time: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    name: v.pipe(v.string(), v.minCodePoints(1)),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    paths: v.record(
      v.string(),
      v.object({
        bfd_profile: v.optional(v.picklist(['broadband', 'lte']), 'broadband'),
        ip: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('if different from the wan port'),
          ),
        ),
      }),
    ),
  }),
  v.description(''),
)

export type VpnSchema = v.InferOutput<typeof VpnSchema>

export const WebhookSchema = v.object({
  created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  enabled: v.pipe(v.optional(v.boolean(), true), v.description('whether webhook is enabled')),
  for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  headers: v.optional(
    v.pipe(
      v.nullable(v.object({})),
      v.description(
        'custom headers : the headers name and value must be string, total bytes of headers name and value must be less than 1000',
      ),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  name: v.optional(v.pipe(v.nullable(v.string()), v.description('name of the webhook'))),
  org_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  secret: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'only if `type`=`http-post`\nwhen `secret` is provided, two HTTP headers will be added:\n  * X-Mist-Signature-v2: HMAC_SHA256(secret, body)\n  * X-Mist-Signature: HMAC_SHA1(secret, body)',
      ),
    ),
  ),
  site_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  splunk_token: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'splunk token (If splunk_token is not defined for a type Splunk webhook, it will not send, regardless if the webhook receiver is configured to accept it.)',
      ),
    ),
  ),
  topics: v.pipe(
    v.optional(
      v.array(
        v.picklist([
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
      ),
      [],
    ),
    v.description(
      'N.B. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/nac-sessions topics are supported.',
    ),
  ),
  type: v.optional(
    v.pipe(
      v.nullable(v.picklist(['http-post', 'splunk'])),
      v.description('http-post (default) / splunk / google-pubsub / aws-sns'),
    ),
  ),
  url: v.optional(v.nullable(v.string())),
  verify_cert: v.pipe(
    v.optional(v.boolean(), false),
    v.description('when url uses HTTPS, whether to verify the certificate'),
  ),
})

export type WebhookSchema = v.InferOutput<typeof WebhookSchema>

export const WebhookAlarmsSchema = v.pipe(
  v.object({
    events: v.pipe(
      v.pipe(
        v.array(
          v.object({
            aps: v.optional(v.pipe(v.array(v.string()), v.metadata({ readOnly: true }))),
            bssids: v.optional(v.pipe(v.array(v.string()), v.metadata({ readOnly: true }))),
            count: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'If present, represents number of events of given type occurred in current interval, default=1',
                ),
                v.metadata({ readOnly: true }),
              ),
            ),
            event_id: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('event id'),
                v.metadata({ readOnly: true }),
              ),
            ),
            for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ readOnly: true }),
            ),
            last_seen: v.pipe(v.number(), v.metadata({ readOnly: true })),
            org_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('org id'),
              v.metadata({ readOnly: true }),
            ),
            site_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('site id'),
              v.metadata({ readOnly: true }),
            ),
            ssids: v.optional(v.pipe(v.array(v.string()), v.metadata({ readOnly: true }))),
            timestamp: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
            type: v.pipe(v.string(), v.description('event type'), v.metadata({ readOnly: true })),
            update: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If presents, represents that this is an update to event with given id sent earlier. default=false',
                ),
                v.metadata({ readOnly: true }),
              ),
            ),
          }),
        ),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('list of events'),
    ),
    topic: v.pipe(v.optional(v.string(), 'alarms'), v.description('topic subscribed to')),
  }),
  v.description(
    '**N.B.**: Fields like `aps`, `bssids`, `ssids` are event specific. They are relevant to this event type ( rogue-ap-detected). For a different event type, different fields may be sent. These don’t contain all affected entities and are representative samples of entities (capped at 10). For marvis action related events, we expose `details` to include more event specific details.\n\nEvents specific fields for other alarm event type can be found with API https://api.mist.com/api/v1/const/alarm_defs, under “fields” array of /alarm_defs response object.',
  ),
)

export type WebhookAlarmsSchema = v.InferOutput<typeof WebhookAlarmsSchema>

export const WebhookAssetRawSchema = v.pipe(
  v.object({
    events: v.pipe(
      v.pipe(
        v.array(
          v.object({
            asset_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('asset id'),
            ),
            beam: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('antenna index, from 1-8, clock-wise starting from the LED'),
            ),
            device_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('device where the asset reading is from'),
            ),
            ibeacon_major: v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.description('iBeacon major')),
            ),
            ibeacon_minor: v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.description('iBeacon minor')),
            ),
            ibeacon_uuid: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('iBeacon UUID'),
              ),
            ),
            mac: v.pipe(v.string(), v.description('MAC of the beacon')),
            map_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('map id'),
            ),
            mfg_company_id: v.pipe(
              v.number(),
              v.description('optional, BLE manufacturing company ID'),
            ),
            mfg_data: v.pipe(
              v.string(),
              v.description(
                'optional, BLE manufacturing data in hex byte-string format (ie: “112233AABBCC”)',
              ),
            ),
            rssi: v.pipe(v.number(), v.description('signal strength')),
            service_data_data: v.optional(
              v.pipe(v.string(), v.description('optional, data from service data')),
            ),
            service_data_last_rx_time: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('optional, last data transmit time from service data'),
              ),
            ),
            service_data_rx_cnt: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('optional, data transmit count from service data'),
              ),
            ),
            service_data_uuid: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('optional, UUID from service data'),
              ),
            ),
            service_packets: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      service_data: v.pipe(v.string(), v.description('ata from service data')),
                      service_uuid: v.pipe(v.string(), v.description('UUID from service data')),
                    }),
                  ),
                ),
                v.description('list of service data packets heard from the asset/ beacon'),
              ),
            ),
            site_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('site id'),
            ),
            timestamp: v.number(),
          }),
        ),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('list of events'),
    ),
    topic: v.pipe(v.optional(v.string(), 'asset-raw'), v.description('topic subscribed to')),
  }),
  v.description('asset raw webhook'),
)

export type WebhookAssetRawSchema = v.InferOutput<typeof WebhookAssetRawSchema>

export const WebhookAuditsSchema = v.pipe(
  v.object({
    events: v.pipe(
      v.array(
        v.object({
          admin_name: v.string(),
          device_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          message: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          site_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          src_ip: v.string(),
          timestamp: v.number(),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    topic: v.optional(v.string(), 'audits'),
  }),
  v.description('audit webhook'),
)

export type WebhookAuditsSchema = v.InferOutput<typeof WebhookAuditsSchema>

export const WebhookClientJoinSchema = v.pipe(
  v.object({
    events: v.pipe(
      v.array(
        v.object({
          ap: v.pipe(v.string(), v.description('mac address of the AP the client connected to')),
          ap_name: v.pipe(
            v.string(),
            v.description('user-friendly name of the AP the client connected to.'),
          ),
          band: v.pipe(v.string(), v.description('5GHz or 2.4GHz band')),
          bssid: v.string(),
          connect: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('time when the user connects'),
          ),
          connect_float: v.pipe(
            v.number(),
            v.description('floating point connect timestamp with millisecond precision'),
          ),
          mac: v.pipe(v.string(), v.description('the client’s mac')),
          org_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          rssi: v.pipe(v.number(), v.description('RSSI when the client associated')),
          site_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          site_name: v.string(),
          ssid: v.pipe(v.string(), v.description('ESSID')),
          timestamp: v.number(),
          version: v.pipe(v.number(), v.description('schema version of this message')),
          wlan_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    topic: v.optional(v.string(), 'client-join'),
  }),
  v.description('client join webhook'),
)

export type WebhookClientJoinSchema = v.InferOutput<typeof WebhookClientJoinSchema>

export const WebhookClientSessionsSchema = v.pipe(
  v.object({
    events: v.pipe(
      v.array(
        v.object({
          ap: v.pipe(
            v.string(),
            v.description('mac address of the AP the client roamed or disconnected from'),
          ),
          ap_name: v.pipe(
            v.string(),
            v.description('user-friendly name of the AP the client roamed or disconnected from.'),
          ),
          band: v.pipe(v.string(), v.description('5GHz or 2.4GHz band')),
          bssid: v.string(),
          client_family: v.pipe(
            v.string(),
            v.description('device family E.g. “Mac”, “iPhone”, “Apple watch”'),
          ),
          client_manufacture: v.pipe(v.string(), v.description('device manufacturer E.g. “Apple”')),
          client_model: v.pipe(v.string(), v.description('device model E.g. “8+”, “XS”')),
          client_os: v.pipe(
            v.string(),
            v.description('device operating system E.g. “Mojave”, “Windows 10”, “Linux”'),
          ),
          connect: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('time when the user connects'),
          ),
          connect_float: v.pipe(
            v.number(),
            v.description('floating point connect timestamp with millisecond precision'),
          ),
          disconnect: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('time when the user disconnects'),
          ),
          disconnect_float: v.pipe(
            v.number(),
            v.description('floating point disconnect timestamp with millisecond precision'),
          ),
          duration: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'the duration of the roamed or complete session indicated by termination_reason field.',
            ),
          ),
          mac: v.pipe(v.string(), v.description('the client’s mac')),
          next_ap: v.pipe(v.string(), v.description('the AP the client has roamed to.')),
          org_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          rssi: v.pipe(
            v.number(),
            v.description('latest average RSSI before the user disconnects'),
          ),
          site_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          site_name: v.string(),
          ssid: v.string(),
          termination_reason: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '1 disassociate - when the client disassociates. 2 inactive - when the client is timeout. 3 roamed - when the client is roamed between APs',
            ),
          ),
          timestamp: v.number(),
          version: v.pipe(v.number(), v.description('schema version of this message')),
          wlan_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    topic: v.optional(v.string(), 'client-sessions'),
  }),
  v.description('client session webhook'),
)

export type WebhookClientSessionsSchema = v.InferOutput<typeof WebhookClientSessionsSchema>

export const WebhookDeviceEventsSchema = v.pipe(
  v.object({
    events: v.pipe(
      v.pipe(
        v.array(
          v.object({
            ap: v.optional(
              v.pipe(
                v.string(),
                v.description('(will be deprecated soon; please use mac instead) ap mac'),
              ),
            ),
            ap_name: v.optional(
              v.pipe(
                v.string(),
                v.description('(will be deprecated soon; please use device_name instead) ap name'),
              ),
            ),
            audit_id: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('(optional) audit id'),
              ),
            ),
            device_name: v.pipe(v.string(), v.description('device name')),
            device_type: v.pipe(
              v.picklist(['ap', 'switch', 'gateway']),
              v.description('device type (ap/switch/gateway)'),
            ),
            ev_type: v.pipe(
              v.picklist(['notice', 'warn']),
              v.description('(optional) event advisory (notice/warn)'),
            ),
            mac: v.pipe(v.string(), v.description('device mac')),
            org_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('org id'),
            ),
            reason: v.optional(v.pipe(v.string(), v.description('(optional) event reason'))),
            site_id: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('site id'),
              ),
            ),
            site_name: v.optional(v.pipe(v.string(), v.description('site name'))),
            text: v.optional(v.pipe(v.string(), v.description('(optional) event description'))),
            timestamp: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('time the event occurred e.g. 1565987313'),
            ),
            type: v.pipe(v.string(), v.description('event type')),
          }),
        ),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('list of events'),
    ),
    topic: v.pipe(v.optional(v.string(), 'device-events'), v.description('topic subscribed to')),
  }),
  v.description('device event  webhook'),
)

export type WebhookDeviceEventsSchema = v.InferOutput<typeof WebhookDeviceEventsSchema>

export const WebhookDeviceUpdownsSchema = v.pipe(
  v.object({
    events: v.pipe(
      v.array(
        v.object({
          ap: v.pipe(v.string(), v.metadata({ readOnly: true })),
          ap_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
          for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
          org_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
          site_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
          site_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
          timestamp: v.number(),
          type: v.pipe(v.string(), v.metadata({ readOnly: true })),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    topic: v.optional(v.string(), 'device-updowns'),
  }),
  v.description('device up/down webhook'),
)

export type WebhookDeviceUpdownsSchema = v.InferOutput<typeof WebhookDeviceUpdownsSchema>

export const WebhookDiscoveredRawRssiSchema = v.object({
  events: v.optional(
    v.array(
      v.object({
        ap_loc: v.optional(
          v.pipe(
            v.array(v.number()),
            v.description('coordinates (if any) of reporting AP (updated once in 60s per client)'),
          ),
        ),
        beam: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('antenna index, from 1-8, clock-wise starting from the LED'),
        ),
        device_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('device id of the reporting AP'),
        ),
        ibeacon_major: v.optional(v.pipe(v.number(), v.integer())),
        ibeacon_minor: v.optional(v.pipe(v.number(), v.integer())),
        ibeacon_uuid: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        is_asset: v.optional(v.boolean()),
        mac: v.pipe(v.string(), v.description('MAC of the asset/ beacon')),
        map_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        mfg_company_id: v.optional(
          v.pipe(v.string(), v.description('BLE manufacturing company ID')),
        ),
        mfg_data: v.optional(
          v.pipe(
            v.string(),
            v.description('BLE manufacturing data in hex byte-string format (ie: “112233AABBCC”)'),
          ),
        ),
        org_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        rssi: v.pipe(v.number(), v.description('signal strength')),
        service_packets: v.optional(
          v.array(
            v.partial(
              v.object({
                service_data: v.string(),
                service_uuid: v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              }),
            ),
          ),
        ),
        site_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        timestamp: v.optional(v.pipe(v.number(), v.integer())),
      }),
    ),
  ),
  topic: v.string(),
})

export type WebhookDiscoveredRawRssiSchema = v.InferOutput<typeof WebhookDiscoveredRawRssiSchema>

export const WebhookLocationSchema = v.pipe(
  v.object({
    events: v.pipe(
      v.pipe(
        v.array(
          v.object({
            battery_voltage: v.optional(v.pipe(v.number(), v.integer())),
            eddystone_uid_instance: v.optional(v.string()),
            eddystone_uid_namespace: v.optional(v.string()),
            eddystone_url_url: v.optional(v.string()),
            ibeacon_major: v.optional(v.pipe(v.number(), v.integer())),
            ibeacon_minor: v.optional(v.pipe(v.number(), v.integer())),
            ibeacon_uuid: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'unique id of the client (a client would have different id for different org)',
              ),
            ),
            mac: v.optional(v.string()),
            map_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('map id'),
            ),
            mfg_company_id: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('optional, BLE manufacturing company ID'),
              ),
            ),
            mfg_data: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'optional, BLE manufacturing data in hex byte-string format (ie "112233AABBCC")',
                ),
              ),
            ),
            name: v.optional(v.pipe(v.string(), v.description('name of the client, may be empty'))),
            site_id: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            timestamp: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('timestamp of the event, epoch'),
            ),
            type: v.string(),
            wifi_beacon_extended_info: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      frame_ctrl: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('frame control field of 802.11 header'),
                      ),
                      payload: v.pipe(
                        v.string(),
                        v.description('Extended Info Payload associated with frame'),
                      ),
                      seq_ctrl: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('sequence control field of 802.11 header'),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'optional, list of extended beacon info packets heard from the client, frame and sequence control included with the payload',
                ),
              ),
            ),
            x: v.pipe(v.pipe(v.number(), v.integer()), v.description('x, in meter')),
            y: v.pipe(v.pipe(v.number(), v.integer()), v.description('y, in meter')),
          }),
        ),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('list of events'),
    ),
    topic: v.pipe(v.optional(v.string(), 'location'), v.description('topic subscribed to')),
  }),
  v.description('location  webhook'),
)

export type WebhookLocationSchema = v.InferOutput<typeof WebhookLocationSchema>

export const WebhookOccupancyAlertsSchema = v.pipe(
  v.object({
    events: v.pipe(
      v.array(
        v.object({
          alert_events: v.optional(
            v.pipe(
              v.pipe(
                v.array(
                  v.object({
                    current_occupancy: v.pipe(v.number(), v.integer()),
                    map_id: v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    occupancy_limit: v.pipe(v.number(), v.integer()),
                    org_id: v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    timestamp: v.number(),
                    type: v.pipe(
                      v.picklist(['COMPLIANCE-VIOLATION', 'COMPLIANCE-OK']),
                      v.description('event type (COMPLIANCE-VIOLATION / COMPLIANCE-OK)'),
                    ),
                    zone_id: v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    zone_name: v.string(),
                  }),
                ),
                v.minLength(1),
                v.check((input) => new Set(input).size === input.length),
              ),
              v.description(
                'list of occupancy alerts for non-compliance zones within the site detected around the same time',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
          site_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
          site_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    topic: v.optional(v.string(), 'occupancy-alerts'),
  }),
  v.description('occupancy alert  webhook'),
)

export type WebhookOccupancyAlertsSchema = v.InferOutput<typeof WebhookOccupancyAlertsSchema>

export const WebhookPingSchema = v.pipe(
  v.object({
    events: v.pipe(
      v.array(
        v.object({
          id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          name: v.string(),
          site_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          timestamp: v.number(),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    topic: v.optional(v.string(), 'ping'),
  }),
  v.description('ping webhook'),
)

export type WebhookPingSchema = v.InferOutput<typeof WebhookPingSchema>

export const WebhookSdkclientScanDataSchema = v.pipe(
  v.object({
    events: v.pipe(
      v.pipe(
        v.array(
          v.object({
            connection_ap: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.description('mac address of the AP the client is connected to'),
            ),
            connection_band: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.description('5GHz or 2.4GHz band, of the BSSID the client is connected to'),
            ),
            connection_bssid: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.description('BSSID of the AP the client is connected to'),
            ),
            connection_channel: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('channel of the band the client is connected to'),
            ),
            connection_rssi: v.pipe(
              v.number(),
              v.description('RSSI of the client’s connection to the AP/BSSID'),
            ),
            last_seen: v.pipe(v.number(), v.description('time client last seen with scan data')),
            mac: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('the client’s mac')),
            scan_data: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    ap: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.description('mac address of the AP associated with the BSSID scanned'),
                    ),
                    band: v.pipe(
                      v.picklist(['2.4', '5']),
                      v.description('5GHz or 2.4GHz band, associated with the BSSID scanned'),
                    ),
                    bssid: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.description('BSSID found during client’s background scan for wifi'),
                    ),
                    channel: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('channel of the band found in the scan'),
                    ),
                    rssi: v.pipe(
                      v.number(),
                      v.description('client’s RSSI relative to the BSSID scanned'),
                    ),
                    ssid: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.description('ESSID containing the BSSID scanned'),
                    ),
                    timestamp: v.pipe(
                      v.number(),
                      v.description('time the scan of the particular BSSID occurred'),
                    ),
                  }),
                ),
                v.minLength(1),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            site_id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Site ID')),
          }),
        ),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.metadata({ readOnly: true }),
    ),
    topic: v.optional(v.literal('sdkclient-scan-data'), 'sdkclient-scan-data'),
  }),
  v.description(''),
)

export type WebhookSdkclientScanDataSchema = v.InferOutput<typeof WebhookSdkclientScanDataSchema>

export const WebhookZoneSchema = v.pipe(
  v.object({
    events: v.pipe(
      v.pipe(
        v.array(
          v.object({
            asset_id: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('uuid of named asset'),
              ),
            ),
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('uuid of SDK-client'),
            ),
            mac: v.optional(
              v.pipe(v.string(), v.description('mac address of wifi client or asset')),
            ),
            map_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('map id'),
            ),
            name: v.optional(v.pipe(v.string(), v.description('name of the client, may be empty'))),
            site_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('site id'),
            ),
            timestamp: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('timestamp of the event, epoch'),
            ),
            trigger: v.pipe(v.picklist(['enter', 'exit']), v.description('enter / exit')),
            type: v.string(),
            zone_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('zone id'),
            ),
          }),
        ),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('list of events'),
    ),
    topic: v.pipe(v.optional(v.string(), 'zone'), v.description('topic subscribed to')),
  }),
  v.description('zone webhook'),
)

export type WebhookZoneSchema = v.InferOutput<typeof WebhookZoneSchema>

export const WiredClientResponseSchema = v.pipe(
  v.partial(
    v.object({
      device_mac: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        v.metadata({ readOnly: true }),
      ),
      device_mac_port: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  device_mac: v.pipe(v.string(), v.minCodePoints(1)),
                  ip: v.pipe(v.string(), v.metadata({ readOnly: true })),
                  port_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                  port_parent: v.string(),
                  start: v.pipe(v.string(), v.metadata({ readOnly: true })),
                  vlan: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
                  when: v.pipe(v.string(), v.metadata({ readOnly: true })),
                }),
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.metadata({ readOnly: true }),
      ),
      ip: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        v.metadata({ readOnly: true }),
      ),
      mac: v.pipe(v.string(), v.metadata({ readOnly: true })),
      org_id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      port_id: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        v.metadata({ readOnly: true }),
      ),
      site_id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      timestamp: v.pipe(v.number(), v.metadata({ readOnly: true })),
      vlan: v.pipe(
        v.array(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(''),
)

export type WiredClientResponseSchema = v.InferOutput<typeof WiredClientResponseSchema>

export const WlanPortalTemplateSchema = v.pipe(
  v.object({
    accessCodeAlternateEmail: v.optional(
      v.pipe(v.string(), v.description('“Please provide valid alternate email”')),
    ),
    alignment: v.optional(
      v.pipe(v.string(), v.description('defines alignment on portal. “left” is default.')),
    ),
    authButtonAmazon: v.optional(v.pipe(v.string(), v.description('label for Amazon auth button'))),
    authButtonAzure: v.optional(v.pipe(v.string(), v.description('label for Azure auth button'))),
    authButtonEmail: v.optional(v.pipe(v.string(), v.description('label for Email auth button'))),
    authButtonFacebook: v.optional(
      v.pipe(v.string(), v.description('label for Facebook auth button')),
    ),
    authButtonGoogle: v.optional(v.pipe(v.string(), v.description('label for Google auth button'))),
    authButtonMicrosoft: v.optional(
      v.pipe(v.string(), v.description('label for Microsoft auth button')),
    ),
    authButtonPassphrase: v.optional(
      v.pipe(v.string(), v.description('label for passphrase auth button')),
    ),
    authButtonSms: v.optional(v.pipe(v.string(), v.description('label for SMS auth button'))),
    authButtonSponsor: v.optional(
      v.pipe(v.string(), v.description('label for Sponsor auth button')),
    ),
    authLabel: v.optional(v.pipe(v.string(), v.description('“Connect to WiFi with”'))),
    backLink: v.optional(
      v.pipe(v.string(), v.description('label of the link to go back to /logon')),
    ),
    color: v.optional(v.pipe(v.string(), v.description('“#1074bc”'))),
    colorDark: v.optional(v.pipe(v.string(), v.description('“#0b5183”'))),
    colorLight: v.optional(v.pipe(v.string(), v.description('“#3589c6”'))),
    company: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether company field is required'),
    ),
    companyError: v.optional(
      v.pipe(v.string(), v.description('error message when company not provided')),
    ),
    companyLabel: v.optional(v.pipe(v.string(), v.description('label of company field'))),
    email: v.pipe(v.optional(v.boolean(), false), v.description('whether email field is required')),
    emailAccessDomainError: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'error message when a user has valid social login but doesn’t match specified email domains.',
        ),
      ),
    ),
    emailCancel: v.optional(
      v.pipe(
        v.string(),
        v.description('Label for cancel confirmation code submission using email auth'),
      ),
    ),
    emailCodeCancel: v.optional(v.string()),
    emailCodeError: v.optional(
      v.pipe(v.string(), v.description('“Please provide valid alternate email”')),
    ),
    emailCodeFieldLabel: v.optional(v.pipe(v.string(), v.description('“Confirmation Code”'))),
    emailCodeMessage: v.optional(
      v.pipe(
        v.string(),
        v.description('“Enter the access number that was sent to your email address.”'),
      ),
    ),
    emailCodeSubmit: v.optional(v.pipe(v.string(), v.description('“Sign In'))),
    emailCodeTitle: v.optional(v.pipe(v.string(), v.description('“Access Code”'))),
    emailError: v.optional(
      v.pipe(v.string(), v.description('error message when email not provided')),
    ),
    emailFieldLabel: v.optional(v.pipe(v.string(), v.description('“Enter your email address”'))),
    emailLabel: v.optional(v.pipe(v.string(), v.description('label of email field'))),
    emailMessage: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '“We will email you an authentication code which you can use to connect to the WiFi network.”',
        ),
      ),
    ),
    emailSubmit: v.optional(
      v.pipe(
        v.string(),
        v.description('Label for confirmation code submit button using email auth'),
      ),
    ),
    emailTitle: v.optional(v.pipe(v.string(), v.description('“Sign in with Email”'))),
    field1: v.optional(v.pipe(v.boolean(), v.description('whether to ask field1'))),
    field1Error: v.optional(
      v.pipe(v.string(), v.description('error message when field1 not provided')),
    ),
    field1Label: v.optional(v.pipe(v.string(), v.description('label of field1'))),
    field1Required: v.optional(
      v.pipe(v.boolean(), v.description('whether field1 is required field')),
    ),
    field2: v.optional(v.pipe(v.boolean(), v.description('whether to ask field2'))),
    field2Error: v.optional(
      v.pipe(v.string(), v.description('error message when field2 not provided')),
    ),
    field2Label: v.optional(v.pipe(v.string(), v.description('label of field2'))),
    field2Required: v.optional(
      v.pipe(v.boolean(), v.description('whether field2 is required field')),
    ),
    field3: v.optional(v.pipe(v.boolean(), v.description('whether to ask field3'))),
    field3Error: v.optional(
      v.pipe(v.string(), v.description('error message when field3 not provided')),
    ),
    field3Label: v.optional(v.pipe(v.string(), v.description('label of field3'))),
    field3Required: v.optional(
      v.pipe(v.boolean(), v.description('whether field3 is required field')),
    ),
    field4: v.optional(v.pipe(v.boolean(), v.description('whether to ask field4'))),
    field4Error: v.optional(
      v.pipe(v.string(), v.description('error message when field4 not provided')),
    ),
    field4Label: v.optional(v.pipe(v.string(), v.description('label of field4'))),
    field4Required: v.optional(
      v.pipe(v.boolean(), v.description('whether field4 is required field')),
    ),
    message: v.optional(v.pipe(v.string(), v.description('“Please enjoy the complimentary Wifi”'))),
    name: v.pipe(v.optional(v.boolean(), false), v.description('whether name field is required')),
    nameError: v.optional(
      v.pipe(v.string(), v.description('error message when name not provided')),
    ),
    nameLabel: v.optional(v.pipe(v.string(), v.description('label of name field'))),
    optout: v.optional(
      v.pipe(
        v.boolean(),
        v.description('whether to display “Do Not Store My Personal Information”'),
      ),
    ),
    optoutLabel: v.optional(
      v.pipe(v.string(), v.description('label for “Do Not Store My Personal Information”')),
    ),
    pageTitle: v.pipe(v.string(), v.description('“Welcome”')),
    passphraseCancel: v.optional(v.pipe(v.string(), v.description('“Cancel”'))),
    passphraseError: v.optional(
      v.pipe(v.string(), v.description('error message when invalid passphrase is provided')),
    ),
    passphraseLabel: v.optional(v.pipe(v.string(), v.description('Passphrase'))),
    passphraseMessage: v.optional(v.pipe(v.string(), v.description('“Login using passphrase”'))),
    passphraseSubmit: v.optional(v.pipe(v.string(), v.description('“Sign in”'))),
    passphraseTitle: v.optional(
      v.pipe(v.string(), v.description('Title for passphrase details page')),
    ),
    poweredBy: v.pipe(
      v.optional(v.boolean(), true),
      v.description('whether to show “Powered by Mist”'),
    ),
    requiredFieldLabel: v.optional(
      v.pipe(v.string(), v.description('label to denote required field')),
    ),
    signInLabel: v.optional(v.pipe(v.string(), v.description('label of the button to /signin'))),
    smsCarrierDefault: v.optional(v.pipe(v.string(), v.description('“Please Select”'))),
    smsCarrierError: v.optional(
      v.pipe(v.string(), v.description('“Please select a mobile carrier”')),
    ),
    smsCarrierFieldLabel: v.optional(
      v.pipe(v.string(), v.description('label for mobile carrier drop-down list')),
    ),
    smsCodeCancel: v.optional(
      v.pipe(v.string(), v.description('Label for cancel confirmation code submission')),
    ),
    smsCodeError: v.optional(
      v.pipe(v.string(), v.description('error message when confirmation code is invalid')),
    ),
    smsCodeFieldLabel: v.optional(v.pipe(v.string(), v.description('“Confirmation Code”'))),
    smsCodeMessage: v.optional(v.pipe(v.string(), v.description('“Enter the confirmation code”'))),
    smsCodeSubmit: v.optional(
      v.pipe(v.string(), v.description('Label for confirmation code submit button')),
    ),
    smsCodeTitle: v.optional(v.pipe(v.string(), v.description('“Access Code”'))),
    smsCountryFieldLabel: v.optional(v.pipe(v.string(), v.description('“Country Code”'))),
    smsCountryFormat: v.optional(v.pipe(v.string(), v.description('“+1”'))),
    smsHaveAccessCode: v.optional(
      v.pipe(
        v.string(),
        v.description('Label for checkbox to specify that the user has access code'),
      ),
    ),
    smsMessageFormat: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'format of access code sms message. {{code}} and {{duration}} are place holders and should be retained as is.',
        ),
      ),
    ),
    smsNumberCancel: v.optional(
      v.pipe(v.string(), v.description('label for canceling mobile details for SMS auth')),
    ),
    smsNumberError: v.optional(v.pipe(v.string(), v.description('“Invalid Mobile Number”'))),
    smsNumberFieldLabel: v.optional(
      v.pipe(v.string(), v.description('label for field to provide mobile number')),
    ),
    smsNumberFormat: v.optional(v.pipe(v.string(), v.description('“2125551212 (digits only)”'))),
    smsNumberMessage: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
        ),
      ),
    ),
    smsNumberSubmit: v.optional(
      v.pipe(v.string(), v.description('label for submit button for code generation')),
    ),
    smsNumberTitle: v.optional(v.pipe(v.string(), v.description('Title for phone number details'))),
    smsUsernameFormat: v.optional(v.pipe(v.string(), v.description('“username”'))),
    smsValidityDuration: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('how long confirmation code should be considered valid (in minutes)'),
      ),
    ),
    sponsorBackLink: v.optional(
      v.pipe(v.string(), v.description('“Go back and edit request form”')),
    ),
    sponsorCancel: v.optional(v.pipe(v.string(), v.description('“Cancel”'))),
    sponsorEmail: v.optional(v.pipe(v.string(), v.description('label for Sponsor Email'))),
    sponsorEmailError: v.optional(
      v.pipe(v.string(), v.description('“Please provide valid sponsor email”')),
    ),
    sponsorEmailTemplate: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'html template to replace/override default sponsor email template\n\nSponsor Email Template supports following template variables: \n * `approve_url`: Renders URL to approve the request; optionally &minutes=N query param can be appended to change the Authorization period of the guest, where N is a valid integer denoting number of minutes a guest remains authorized\n * `deny_url`: Renders URL to reject the request\n * `guest_email`: Renders Email ID of the guest\n * `guest_name`: Renders Name of the guest\n * `field1`: Renders value of the Custom Field 1\n * `field2`: Renders value of the Custom Field 2\n * `sponsor_link_validity_duration`: Renders validity time of the request (i.e. Approve/Deny URL)\n * `auth_expire_minutes`: Renders Wlan-level configured Guest Authorization Expiration time period (in minutes), If not configured then default (1 day in minutes)\n',
        ),
      ),
    ),
    sponsorInfoApproved: v.optional(
      v.pipe(v.string(), v.description('“Your request was approved by”')),
    ),
    sponsorInfoDenied: v.optional(
      v.pipe(v.string(), v.description('“Your request was denied by”')),
    ),
    sponsorInfoPending: v.optional(
      v.pipe(v.string(), v.description('“Your notification has been sent to”')),
    ),
    sponsorName: v.optional(v.pipe(v.string(), v.description('label for Sponsor Name'))),
    sponsorNameError: v.optional(
      v.pipe(v.string(), v.description('“Please provide sponsor’s name”')),
    ),
    sponsorNotePending: v.optional(
      v.pipe(v.string(), v.description('“Please wait for them to acknowledge.”')),
    ),
    sponsorRequestAccess: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '‘submit button label request Wifi Access and notify sponsor about guest request',
        ),
      ),
    ),
    sponsorSelectEmail: v.optional(v.pipe(v.string(), v.description('“Select Sponsor”'))),
    sponsorStatusApproved: v.optional(
      v.pipe(v.string(), v.description('text to display if sponsor approves request')),
    ),
    sponsorStatusDenied: v.optional(
      v.pipe(v.string(), v.description('text to display when sponsor denies request')),
    ),
    sponsorStatusPending: v.optional(
      v.pipe(v.string(), v.description('text to display if request is still pending')),
    ),
    sponsorSubmit: v.optional(
      v.pipe(
        v.string(),
        v.description('submit button label to notify sponsor about guest request'),
      ),
    ),
    sponsorsError: v.optional(v.pipe(v.string(), v.description('“Please select a sponsor”'))),
    sponsorsInfoApproved: v.optional(
      v.pipe(v.string(), v.description('“Your request was approved”')),
    ),
    sponsorsInfoDenied: v.optional(v.pipe(v.string(), v.description('“Your request was denied”'))),
    sponsorsInfoPending: v.optional(
      v.pipe(v.string(), v.description('“Your notification has been sent to the sponsors”')),
    ),
    tos: v.optional(v.boolean(), true),
    tosAcceptLabel: v.optional(
      v.pipe(v.string(), v.description('prefix of the label of the link to go to /tos')),
    ),
    tosError: v.optional(v.pipe(v.string(), v.description('error message when tos not accepted'))),
    tosLink: v.optional(v.pipe(v.string(), v.description('label of the link to go to /tos'))),
    tosText: v.optional(v.pipe(v.string(), v.description('text of the Terms of Service'))),
  }),
  v.description('portal template wlan settings'),
)

export type WlanPortalTemplateSchema = v.InferOutput<typeof WlanPortalTemplateSchema>

export const WxlanRuleSchema = v.pipe(
  v.object({
    action: v.optional(
      v.pipe(v.picklist(['allow', 'block']), v.description('type of action, allow / block')),
    ),
    blocked_apps: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'blocked apps (always blocking, ignoring action), the key of Get Application List',
        ),
      ),
    ),
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    dst_allow_wxtags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('tag list to indicate these tags are allowed access'),
      ),
    ),
    dst_deny_wxtags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('tag list to indicate these tags are blocked access'),
      ),
    ),
    enabled: v.optional(v.boolean(), true),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    order: v.pipe(
      v.number(),
      v.description(
        'the order how rules would be looked up, > 0 and bigger order got matched first, -1 means LAST, uniqueness not checked',
      ),
    ),
    org_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    src_wxtags: v.pipe(
      v.array(v.string()),
      v.description('tag list to determine if this rule would match'),
    ),
  }),
  v.description('WXlan'),
)

export type WxlanRuleSchema = v.InferOutput<typeof WxlanRuleSchema>

export const WxlanTagSchema = v.pipe(
  v.object({
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    last_ips: v.optional(v.array(v.string())),
    mac: v.optional(v.nullable(v.string())),
    match: v.optional(
      v.nullable(
        v.picklist([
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
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.description('The name')),
    op: v.optional(v.picklist(['in', 'not_in']), 'in'),
    org_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    resource_mac: v.optional(v.nullable(v.string())),
    services: v.optional(v.array(v.string())),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    specs: v.optional(
      v.array(
        v.object({
          port_range: v.pipe(
            v.optional(v.string(), '0'),
            v.description('matched dst port, "0" means any'),
          ),
          protocol: v.pipe(
            v.optional(v.string(), 'any'),
            v.description(
              'tcp / udp / icmp / gre / any / ":protocol_number", `protocol_number` is between 1-254',
            ),
          ),
          subnets: v.pipe(
            v.optional(v.array(v.string()), ['0.0.0.0/0']),
            v.description('matched dst subnet'),
          ),
        }),
      ),
    ),
    subnet: v.optional(v.string()),
    type: v.picklist(['match', 'client', 'resource', 'subnet', 'spec']),
    values: v.optional(v.pipe(v.array(v.string()), v.description('list of values to match'))),
  }),
  v.description(
    'WxLAN Tag\n* type:\n** client: created manually (e.g. on wireless client table, when they spot a device of interest, they can create an wxlan tag for it\n** resource: created automatically when we discover a network resource\n** subnet: create automatically when a subnet is discovered\n\n* match:\n** wlan_id, ap_id: values are a list of Wlan / Device ids\n** client_mac: values are a list of MAC addresses\n\n* radius_group: this is a smart tag that matches RADIUS-Filter-ID, Airespace-ACL-Name (VendorID=14179, VendorType=6) / Aruba-User-Role (VendorID=14823, VendorType=1)\n* radius_username: this matches the ATTR-User-Name(1)\n* radius_class: thie matches the ATTR-Class(25)\n* radius_attr: the values are [ “6=1”, “26=10.2.3.4” ], this support other RADIUS attributes where we know the type\n* radius_vendor: the values are [ “14179.10=1”, “14178.16=1.2.3.4” ], this matches vendor attributes and will be dynamically evaluated',
  ),
)

export type WxlanTagSchema = v.InferOutput<typeof WxlanTagSchema>

export const WxlanTunnelSchema = v.pipe(
  v.object({
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    dmvpn: v.optional(
      v.pipe(
        v.object({
          enabled: v.pipe(
            v.optional(v.boolean(), false),
            v.description('whether DMVPN is enabled'),
          ),
          holding_time: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'optional; the holding time for NHRP ‘registration requests’ and ‘resolution replies’ sent from the Mist AP (in seconds); default 600',
              ),
            ),
          ),
          host_routes: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'optional; list of IPv4 DMVPN peer host ip-addresses to which traffic is forwarded',
              ),
            ),
          ),
        }),
        v.description('Dynamic Multipoint VPN configurations'),
      ),
    ),
    for_mgmt: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'determined during creation time and cannot be toggled. A management tunnel cannot be used by wxlan rule or by wlan',
      ),
    ),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    hello_interval: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(300)), 60),
      v.description(
        'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries.',
      ),
    ),
    hello_retries: v.optional(v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(30)), 7),
    hostname: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'optional, overwrite the hostname in SCCRQ control message, default is “” or null, %H and %M can be used, which will be replace with corresponding values:\n* %H: name of the ap if provided (and will be stripped so it can be used for hostname) and fallbacks to MAC\n* %M: MAC (e.g. 5c5b350e0060)',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    ipsec: v.optional(
      v.pipe(
        v.object({
          enabled: v.pipe(
            v.optional(v.boolean(), false),
            v.description('whether ipsec is enabled, requires DMVPN be enabled'),
          ),
          psk: v.pipe(v.string(), v.description('ipsec pre-shared key')),
        }),
        v.description('IPSec-related configurations; requires DMVPN be enabled'),
      ),
    ),
    is_static: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'whether it’s static/unmanaged (i.e. no control session). As the session configurations are not compatible, cannot be toggled.',
      ),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    mtu: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1500)), 0),
      v.description('0 to enable PMTU, 552-1500 to start PMTU with a lower MTU'),
    ),
    name: v.pipe(v.string(), v.description('The name of the tunnel')),
    org_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    peers: v.optional(
      v.pipe(v.array(v.string()), v.description('list of remote peers’ IP or hostname')),
    ),
    router_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'optional, overwrite the router-id in SCCRQ control message, default is “0” or null, can also be an IPv4 address',
        ),
      ),
    ),
    secret: v.optional(v.pipe(v.string(), v.description('secret, ‘’ if no auth is used'))),
    sessions: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              ap_as_session_id: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'if `use_ap_as_session_ids`==`true`, only apmac is supported right now. This is the name WLAN should use for wxtunnel_remote_id',
                  ),
                ),
              ),
              comment: v.optional(
                v.pipe(
                  v.string(),
                  v.description('optional, user-specified string for display purpose'),
                ),
              ),
              enable_cookie: v.optional(v.boolean()),
              ethertype: v.optional(v.picklist(['ethernet', 'vlan'])),
              local_session_id: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295)),
                  v.description('1-4294967295'),
                ),
              ),
              'pseudo_802.1ad_enabled': v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'optional. Enables the pseudo 802.1ad QinQ mode where the AP device drops the outer vlan tag (QinQ). This mode is useful when tunneling Mist AP’s to some aggregation routers.',
                ),
              ),
              remote_id: v.optional(
                v.pipe(
                  v.string(),
                  v.description('remote-id of the session, has to be unique in the same tunnel'),
                ),
              ),
              remote_session_id: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295)),
                  v.description('1-4294967295'),
                ),
              ),
              use_ap_as_session_ids: v.pipe(
                v.optional(v.boolean(), false),
                v.description('whether to use AP (last 4 bytes of MAC currently) as session ids'),
              ),
            }),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'sessions to be established with the tunnel. Has to be >= 1 in order for this tunnel to be useful. For management tunnel, it can only have 1',
        ),
      ),
    ),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    udp_port: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('udp port if `use_udp`==`true`')),
    ),
    use_udp: v.pipe(
      v.optional(v.boolean(), false),
      v.description('whether to use UDP instead of IP (proto=115, which is default of L2TPv3)'),
    ),
  }),
  v.description('WxLAn Tunnel'),
)

export type WxlanTunnelSchema = v.InferOutput<typeof WxlanTunnelSchema>

export const ZoneSchema = v.pipe(
  v.object({
    created_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    for_site: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    map_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('map where this zone is defined'),
    ),
    modified_time: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.description('The name of the zone')),
    org_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    vertices: v.pipe(
      v.pipe(
        v.array(
          v.object({
            x: v.pipe(v.number(), v.description('x in pixel')),
            y: v.pipe(v.number(), v.description('y in pixel')),
          }),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'vertices used to define an area. It’s assumed that the last point connects to the first point and forms an closed area',
      ),
    ),
  }),
  v.description('Zone'),
)

export type ZoneSchema = v.InferOutput<typeof ZoneSchema>
