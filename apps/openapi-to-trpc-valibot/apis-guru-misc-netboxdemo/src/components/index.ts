import * as v from 'valibot'

export const NestedRIRSchema = v.object({
  aggregate_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedRIRSchema = v.InferOutput<typeof NestedRIRSchema>

export const AggregateSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  date_added: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  family: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['IPv4', 'IPv6']),
        value: v.union([v.literal(4), v.literal(6)]),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  prefix: v.string(),
  rir: NestedRIRSchema,
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type AggregateSchema = v.InferOutput<typeof AggregateSchema>

export const NestedVRFSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rd: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(21))),
      v.description('Unique route distinguisher (as defined in RFC 4364)'),
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedVRFSchema = v.InferOutput<typeof NestedVRFSchema>

export const AvailableIPSchema = v.partial(
  v.object({
    address: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    family: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    vrf: NestedVRFSchema,
  }),
)

export type AvailableIPSchema = v.InferOutput<typeof AvailableIPSchema>

export const AvailablePrefixSchema = v.partial(
  v.object({
    family: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    prefix: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    vrf: NestedVRFSchema,
  }),
)

export type AvailablePrefixSchema = v.InferOutput<typeof AvailablePrefixSchema>

export const CableSchema = v.object({
  color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  length: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)))),
  length_unit: v.optional(
    v.object({
      label: v.picklist(['Meters', 'Centimeters', 'Feet', 'Inches']),
      value: v.picklist(['m', 'cm', 'ft', 'in']),
    }),
  ),
  status: v.optional(
    v.object({
      label: v.picklist(['Connected', 'Planned', 'Decommissioning']),
      value: v.picklist(['connected', 'planned', 'decommissioning']),
    }),
  ),
  termination_a: v.optional(
    v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
  ),
  termination_a_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  termination_a_type: v.string(),
  termination_b: v.optional(
    v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
  ),
  termination_b_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  termination_b_type: v.string(),
  type: v.optional(
    v.picklist([
      'cat3',
      'cat5',
      'cat5e',
      'cat6',
      'cat6a',
      'cat7',
      'dac-active',
      'dac-passive',
      'mrj21-trunk',
      'coaxial',
      'mmf',
      'mmf-om1',
      'mmf-om2',
      'mmf-om3',
      'mmf-om4',
      'smf',
      'smf-os1',
      'smf-os2',
      'aoc',
      'power',
    ]),
  ),
})

export type CableSchema = v.InferOutput<typeof CableSchema>

export const NestedProviderSchema = v.object({
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedProviderSchema = v.InferOutput<typeof NestedProviderSchema>

export const NestedTenantSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedTenantSchema = v.InferOutput<typeof NestedTenantSchema>

export const NestedDeviceSchema = v.partial(
  v.object({
    display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    name: v.nullable(v.pipe(v.string(), v.maxCodePoints(64))),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
)

export type NestedDeviceSchema = v.InferOutput<typeof NestedDeviceSchema>

export const NestedInterfaceSchema = v.object({
  cable: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  connection_status: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['Not Connected', 'Connected']),
        value: v.nullable(v.union([v.literal(false), v.literal(true)])),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  device: v.optional(NestedDeviceSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedInterfaceSchema = v.InferOutput<typeof NestedInterfaceSchema>

export const NestedSiteSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedSiteSchema = v.InferOutput<typeof NestedSiteSchema>

export const CircuitCircuitTerminationSchema = v.object({
  connected_endpoint: NestedInterfaceSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  port_speed: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  site: NestedSiteSchema,
  upstream_speed: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('Upstream speed, if different from port speed'),
    ),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  xconnect_id: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
})

export type CircuitCircuitTerminationSchema = v.InferOutput<typeof CircuitCircuitTerminationSchema>

export const NestedCircuitTypeSchema = v.object({
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedCircuitTypeSchema = v.InferOutput<typeof NestedCircuitTypeSchema>

export const CircuitSchema = v.object({
  cid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  comments: v.optional(v.string()),
  commit_rate: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  install_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  provider: NestedProviderSchema,
  status: v.optional(
    v.object({
      label: v.picklist([
        'Planned',
        'Provisioning',
        'Active',
        'Offline',
        'Deprovisioning',
        'Decommissioned',
      ]),
      value: v.picklist([
        'planned',
        'provisioning',
        'active',
        'offline',
        'deprovisioning',
        'decommissioned',
      ]),
    }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
  termination_a: v.optional(CircuitCircuitTerminationSchema),
  termination_z: v.optional(CircuitCircuitTerminationSchema),
  type: NestedCircuitTypeSchema,
})

export type CircuitSchema = v.InferOutput<typeof CircuitSchema>

export const NestedCableSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    label: v.pipe(v.string(), v.maxCodePoints(100)),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
)

export type NestedCableSchema = v.InferOutput<typeof NestedCableSchema>

export const NestedCircuitSchema = v.object({
  cid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedCircuitSchema = v.InferOutput<typeof NestedCircuitSchema>

export const CircuitTerminationSchema = v.object({
  cable: v.optional(NestedCableSchema),
  circuit: NestedCircuitSchema,
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['Not Connected', 'Connected']),
        value: v.nullable(v.union([v.literal(false), v.literal(true)])),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  port_speed: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  pp_info: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  site: NestedSiteSchema,
  term_side: v.picklist(['A', 'Z']),
  upstream_speed: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('Upstream speed, if different from port speed'),
    ),
  ),
  xconnect_id: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
})

export type CircuitTerminationSchema = v.InferOutput<typeof CircuitTerminationSchema>

export const CircuitTypeSchema = v.object({
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type CircuitTypeSchema = v.InferOutput<typeof CircuitTypeSchema>

export const NestedClusterGroupSchema = v.object({
  cluster_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedClusterGroupSchema = v.InferOutput<typeof NestedClusterGroupSchema>

export const NestedClusterTypeSchema = v.object({
  cluster_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedClusterTypeSchema = v.InferOutput<typeof NestedClusterTypeSchema>

export const ClusterSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  group: v.optional(NestedClusterGroupSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  site: v.optional(NestedSiteSchema),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
  type: NestedClusterTypeSchema,
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type ClusterSchema = v.InferOutput<typeof ClusterSchema>

export const ClusterGroupSchema = v.object({
  cluster_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type ClusterGroupSchema = v.InferOutput<typeof ClusterGroupSchema>

export const ClusterTypeSchema = v.object({
  cluster_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type ClusterTypeSchema = v.InferOutput<typeof ClusterTypeSchema>

export const NestedClusterSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type NestedClusterSchema = v.InferOutput<typeof NestedClusterSchema>

export const NestedPlatformSchema = v.object({
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type NestedPlatformSchema = v.InferOutput<typeof NestedPlatformSchema>

export const NestedRegionSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  site_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedRegionSchema = v.InferOutput<typeof NestedRegionSchema>

export const NestedDeviceRoleSchema = v.object({
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type NestedDeviceRoleSchema = v.InferOutput<typeof NestedDeviceRoleSchema>

export const NestedTenantGroupSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  tenant_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedTenantGroupSchema = v.InferOutput<typeof NestedTenantGroupSchema>

export const ConfigContextSchema = v.object({
  cluster_groups: v.optional(
    v.pipe(
      v.array(NestedClusterGroupSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  clusters: v.optional(
    v.pipe(
      v.array(NestedClusterSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  data: v.string(),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_active: v.optional(v.boolean()),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  platforms: v.optional(
    v.pipe(
      v.array(NestedPlatformSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  regions: v.optional(
    v.pipe(
      v.array(NestedRegionSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  roles: v.optional(
    v.pipe(
      v.array(NestedDeviceRoleSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  sites: v.optional(
    v.pipe(
      v.array(NestedSiteSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/))),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tenant_groups: v.optional(
    v.pipe(
      v.array(NestedTenantGroupSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tenants: v.optional(
    v.pipe(
      v.array(NestedTenantSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
})

export type ConfigContextSchema = v.InferOutput<typeof ConfigContextSchema>

export const ConsolePortSchema = v.object({
  cable: v.optional(NestedCableSchema),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['Not Connected', 'Connected']),
        value: v.nullable(v.union([v.literal(false), v.literal(true)])),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(
    v.object({
      label: v.picklist([
        'DE-9',
        'DB-25',
        'RJ-11',
        'RJ-12',
        'RJ-45',
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'Other',
      ]),
      value: v.picklist([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'other',
      ]),
    }),
  ),
})

export type ConsolePortSchema = v.InferOutput<typeof ConsolePortSchema>

export const NestedManufacturerSchema = v.object({
  devicetype_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedManufacturerSchema = v.InferOutput<typeof NestedManufacturerSchema>

export const NestedDeviceTypeSchema = v.object({
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  manufacturer: v.optional(NestedManufacturerSchema),
  model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedDeviceTypeSchema = v.InferOutput<typeof NestedDeviceTypeSchema>

export const ConsolePortTemplateSchema = v.object({
  device_type: NestedDeviceTypeSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  type: v.optional(
    v.object({
      label: v.picklist([
        'DE-9',
        'DB-25',
        'RJ-11',
        'RJ-12',
        'RJ-45',
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'Other',
      ]),
      value: v.picklist([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'other',
      ]),
    }),
  ),
})

export type ConsolePortTemplateSchema = v.InferOutput<typeof ConsolePortTemplateSchema>

export const ConsoleServerPortSchema = v.object({
  cable: v.optional(NestedCableSchema),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['Not Connected', 'Connected']),
        value: v.nullable(v.union([v.literal(false), v.literal(true)])),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(
    v.object({
      label: v.picklist([
        'DE-9',
        'DB-25',
        'RJ-11',
        'RJ-12',
        'RJ-45',
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'Other',
      ]),
      value: v.picklist([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'other',
      ]),
    }),
  ),
})

export type ConsoleServerPortSchema = v.InferOutput<typeof ConsoleServerPortSchema>

export const ConsoleServerPortTemplateSchema = v.object({
  device_type: NestedDeviceTypeSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  type: v.optional(
    v.object({
      label: v.picklist([
        'DE-9',
        'DB-25',
        'RJ-11',
        'RJ-12',
        'RJ-45',
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'Other',
      ]),
      value: v.picklist([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'other',
      ]),
    }),
  ),
})

export type ConsoleServerPortTemplateSchema = v.InferOutput<typeof ConsoleServerPortTemplateSchema>

export const NestedIPAddressSchema = v.object({
  address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
  family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedIPAddressSchema = v.InferOutput<typeof NestedIPAddressSchema>

export const NestedRackSchema = v.object({
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedRackSchema = v.InferOutput<typeof NestedRackSchema>

export const NestedVirtualChassisSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  master: NestedDeviceSchema,
  member_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedVirtualChassisSchema = v.InferOutput<typeof NestedVirtualChassisSchema>

export const DeviceSchema = v.object({
  asset_tag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('A unique tag used to identify this device'),
    ),
  ),
  cluster: v.optional(NestedClusterSchema),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  face: v.optional(
    v.object({ label: v.picklist(['Front', 'Rear']), value: v.picklist(['front', 'rear']) }),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  local_context_data: v.optional(v.nullable(v.string())),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(64)))),
  parent_device: v.optional(NestedDeviceSchema),
  platform: v.optional(NestedPlatformSchema),
  position: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('The lowest-numbered unit occupied by the device'),
    ),
  ),
  primary_ip: v.optional(NestedIPAddressSchema),
  primary_ip4: v.optional(NestedIPAddressSchema),
  primary_ip6: v.optional(NestedIPAddressSchema),
  rack: v.optional(NestedRackSchema),
  serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  site: NestedSiteSchema,
  status: v.optional(
    v.object({
      label: v.picklist([
        'Offline',
        'Active',
        'Planned',
        'Staged',
        'Failed',
        'Inventory',
        'Decommissioning',
      ]),
      value: v.picklist([
        'offline',
        'active',
        'planned',
        'staged',
        'failed',
        'inventory',
        'decommissioning',
      ]),
    }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
  vc_position: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
  ),
  vc_priority: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
  ),
  virtual_chassis: v.optional(NestedVirtualChassisSchema),
})

export type DeviceSchema = v.InferOutput<typeof DeviceSchema>

export const DeviceBaySchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  installed_device: v.optional(NestedDeviceSchema),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type DeviceBaySchema = v.InferOutput<typeof DeviceBaySchema>

export const DeviceBayTemplateSchema = v.object({
  device_type: NestedDeviceTypeSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type DeviceBayTemplateSchema = v.InferOutput<typeof DeviceBayTemplateSchema>

export const NestedVLANSchema = v.object({
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vid: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
})

export type NestedVLANSchema = v.InferOutput<typeof NestedVLANSchema>

export const DeviceInterfaceSchema = v.object({
  cable: v.optional(NestedCableSchema),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['Not Connected', 'Connected']),
        value: v.nullable(v.union([v.literal(false), v.literal(true)])),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  count_ipaddresses: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  enabled: v.optional(v.boolean()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  lag: v.optional(NestedInterfaceSchema),
  mac_address: v.optional(v.nullable(v.string())),
  mgmt_only: v.optional(
    v.pipe(v.boolean(), v.description('This interface is used only for out-of-band management')),
  ),
  mode: v.optional(
    v.object({
      label: v.picklist(['Access', 'Tagged', 'Tagged (All)']),
      value: v.picklist(['access', 'tagged', 'tagged-all']),
    }),
  ),
  mtu: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536)))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  tagged_vlans: v.optional(
    v.pipe(
      v.array(NestedVLANSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.object({
    label: v.picklist([
      'Virtual',
      'Link Aggregation Group (LAG)',
      '100BASE-TX (10/100ME)',
      '1000BASE-T (1GE)',
      '2.5GBASE-T (2.5GE)',
      '5GBASE-T (5GE)',
      '10GBASE-T (10GE)',
      '10GBASE-CX4 (10GE)',
      'GBIC (1GE)',
      'SFP (1GE)',
      'SFP+ (10GE)',
      'XFP (10GE)',
      'XENPAK (10GE)',
      'X2 (10GE)',
      'SFP28 (25GE)',
      'QSFP+ (40GE)',
      'QSFP28 (50GE)',
      'CFP (100GE)',
      'CFP2 (100GE)',
      'CFP2 (200GE)',
      'CFP4 (100GE)',
      'Cisco CPAK (100GE)',
      'QSFP28 (100GE)',
      'QSFP56 (200GE)',
      'QSFP-DD (400GE)',
      'OSFP (400GE)',
      'IEEE 802.11a',
      'IEEE 802.11b/g',
      'IEEE 802.11n',
      'IEEE 802.11ac',
      'IEEE 802.11ad',
      'IEEE 802.11ax',
      'GSM',
      'CDMA',
      'LTE',
      'OC-3/STM-1',
      'OC-12/STM-4',
      'OC-48/STM-16',
      'OC-192/STM-64',
      'OC-768/STM-256',
      'OC-1920/STM-640',
      'OC-3840/STM-1234',
      'SFP (1GFC)',
      'SFP (2GFC)',
      'SFP (4GFC)',
      'SFP+ (8GFC)',
      'SFP+ (16GFC)',
      'SFP28 (32GFC)',
      'QSFP28 (128GFC)',
      'SDR (2 Gbps)',
      'DDR (4 Gbps)',
      'QDR (8 Gbps)',
      'FDR10 (10 Gbps)',
      'FDR (13.5 Gbps)',
      'EDR (25 Gbps)',
      'HDR (50 Gbps)',
      'NDR (100 Gbps)',
      'XDR (250 Gbps)',
      'T1 (1.544 Mbps)',
      'E1 (2.048 Mbps)',
      'T3 (45 Mbps)',
      'E3 (34 Mbps)',
      'Cisco StackWise',
      'Cisco StackWise Plus',
      'Cisco FlexStack',
      'Cisco FlexStack Plus',
      'Juniper VCP',
      'Extreme SummitStack',
      'Extreme SummitStack-128',
      'Extreme SummitStack-256',
      'Extreme SummitStack-512',
      'Other',
    ]),
    value: v.picklist([
      'virtual',
      'lag',
      '100base-tx',
      '1000base-t',
      '2.5gbase-t',
      '5gbase-t',
      '10gbase-t',
      '10gbase-cx4',
      '1000base-x-gbic',
      '1000base-x-sfp',
      '10gbase-x-sfpp',
      '10gbase-x-xfp',
      '10gbase-x-xenpak',
      '10gbase-x-x2',
      '25gbase-x-sfp28',
      '40gbase-x-qsfpp',
      '50gbase-x-sfp28',
      '100gbase-x-cfp',
      '100gbase-x-cfp2',
      '200gbase-x-cfp2',
      '100gbase-x-cfp4',
      '100gbase-x-cpak',
      '100gbase-x-qsfp28',
      '200gbase-x-qsfp56',
      '400gbase-x-qsfpdd',
      '400gbase-x-osfp',
      'ieee802.11a',
      'ieee802.11g',
      'ieee802.11n',
      'ieee802.11ac',
      'ieee802.11ad',
      'ieee802.11ax',
      'gsm',
      'cdma',
      'lte',
      'sonet-oc3',
      'sonet-oc12',
      'sonet-oc48',
      'sonet-oc192',
      'sonet-oc768',
      'sonet-oc1920',
      'sonet-oc3840',
      '1gfc-sfp',
      '2gfc-sfp',
      '4gfc-sfp',
      '8gfc-sfpp',
      '16gfc-sfpp',
      '32gfc-sfp28',
      '128gfc-sfp28',
      'infiniband-sdr',
      'infiniband-ddr',
      'infiniband-qdr',
      'infiniband-fdr10',
      'infiniband-fdr',
      'infiniband-edr',
      'infiniband-hdr',
      'infiniband-ndr',
      'infiniband-xdr',
      't1',
      'e1',
      't3',
      'e3',
      'cisco-stackwise',
      'cisco-stackwise-plus',
      'cisco-flexstack',
      'cisco-flexstack-plus',
      'juniper-vcp',
      'extreme-summitstack',
      'extreme-summitstack-128',
      'extreme-summitstack-256',
      'extreme-summitstack-512',
      'other',
    ]),
  }),
  untagged_vlan: v.optional(NestedVLANSchema),
})

export type DeviceInterfaceSchema = v.InferOutput<typeof DeviceInterfaceSchema>

export const DeviceNAPALMSchema = v.object({ method: v.record(v.string(), v.string()) })

export type DeviceNAPALMSchema = v.InferOutput<typeof DeviceNAPALMSchema>

export const DeviceRoleSchema = v.object({
  color: v.optional(
    v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  vm_role: v.optional(
    v.pipe(v.boolean(), v.description('Virtual machines may be assigned to this role')),
  ),
})

export type DeviceRoleSchema = v.InferOutput<typeof DeviceRoleSchema>

export const DeviceTypeSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  front_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_full_depth: v.optional(
    v.pipe(v.boolean(), v.description('Device consumes both front and rear rack faces')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  manufacturer: NestedManufacturerSchema,
  model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  part_number: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Discrete part number (optional)'),
    ),
  ),
  rear_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  subdevice_role: v.optional(
    v.object({ label: v.picklist(['Parent', 'Child']), value: v.picklist(['parent', 'child']) }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  u_height: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
})

export type DeviceTypeSchema = v.InferOutput<typeof DeviceTypeSchema>

export const DeviceWithConfigContextSchema = v.object({
  asset_tag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('A unique tag used to identify this device'),
    ),
  ),
  cluster: v.optional(NestedClusterSchema),
  comments: v.optional(v.string()),
  config_context: v.optional(
    v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
  ),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  face: v.optional(
    v.object({ label: v.picklist(['Front', 'Rear']), value: v.picklist(['front', 'rear']) }),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  local_context_data: v.optional(v.nullable(v.string())),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(64)))),
  parent_device: v.optional(NestedDeviceSchema),
  platform: v.optional(NestedPlatformSchema),
  position: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('The lowest-numbered unit occupied by the device'),
    ),
  ),
  primary_ip: v.optional(NestedIPAddressSchema),
  primary_ip4: v.optional(NestedIPAddressSchema),
  primary_ip6: v.optional(NestedIPAddressSchema),
  rack: v.optional(NestedRackSchema),
  serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  site: NestedSiteSchema,
  status: v.optional(
    v.object({
      label: v.picklist([
        'Offline',
        'Active',
        'Planned',
        'Staged',
        'Failed',
        'Inventory',
        'Decommissioning',
      ]),
      value: v.picklist([
        'offline',
        'active',
        'planned',
        'staged',
        'failed',
        'inventory',
        'decommissioning',
      ]),
    }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
  vc_position: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
  ),
  vc_priority: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
  ),
  virtual_chassis: v.optional(NestedVirtualChassisSchema),
})

export type DeviceWithConfigContextSchema = v.InferOutput<typeof DeviceWithConfigContextSchema>

export const ExportTemplateSchema = v.object({
  content_type: v.string(),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  file_extension: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(15)),
      v.description('Extension to append to the rendered filename'),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  mime_type: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Defaults to <code>text/plain</code>'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  template_code: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
    ),
  ),
  template_language: v.optional(
    v.object({ label: v.picklist(['Django', 'Jinja2']), value: v.picklist(['django', 'jinja2']) }),
    { label: 'Jinja2', value: 'jinja2' },
  ),
})

export type ExportTemplateSchema = v.InferOutput<typeof ExportTemplateSchema>

export const FrontPortRearPortSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type FrontPortRearPortSchema = v.InferOutput<typeof FrontPortRearPortSchema>

export const FrontPortSchema = v.object({
  cable: v.optional(NestedCableSchema),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  rear_port: FrontPortRearPortSchema,
  rear_port_position: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)), 1),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.object({
    label: v.picklist([
      '8P8C',
      '110 Punch',
      'BNC',
      'MRJ21',
      'FC',
      'LC',
      'LC/APC',
      'LSH',
      'LSH/APC',
      'MPO',
      'MTRJ',
      'SC',
      'SC/APC',
      'ST',
    ]),
    value: v.picklist([
      '8p8c',
      '110-punch',
      'bnc',
      'mrj21',
      'fc',
      'lc',
      'lc-apc',
      'lsh',
      'lsh-apc',
      'mpo',
      'mtrj',
      'sc',
      'sc-apc',
      'st',
    ]),
  }),
})

export type FrontPortSchema = v.InferOutput<typeof FrontPortSchema>

export const NestedRearPortTemplateSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedRearPortTemplateSchema = v.InferOutput<typeof NestedRearPortTemplateSchema>

export const FrontPortTemplateSchema = v.object({
  device_type: NestedDeviceTypeSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  rear_port: NestedRearPortTemplateSchema,
  rear_port_position: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)), 1),
  type: v.object({
    label: v.picklist([
      '8P8C',
      '110 Punch',
      'BNC',
      'MRJ21',
      'FC',
      'LC',
      'LC/APC',
      'LSH',
      'LSH/APC',
      'MPO',
      'MTRJ',
      'SC',
      'SC/APC',
      'ST',
    ]),
    value: v.picklist([
      '8p8c',
      '110-punch',
      'bnc',
      'mrj21',
      'fc',
      'lc',
      'lc-apc',
      'lsh',
      'lsh-apc',
      'mpo',
      'mtrj',
      'sc',
      'sc-apc',
      'st',
    ]),
  }),
})

export type FrontPortTemplateSchema = v.InferOutput<typeof FrontPortTemplateSchema>

export const GraphSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  link: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  source: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
  template_language: v.optional(v.picklist(['django', 'jinja2'])),
  type: v.string(),
  weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
})

export type GraphSchema = v.InferOutput<typeof GraphSchema>

export const NestedVirtualMachineSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedVirtualMachineSchema = v.InferOutput<typeof NestedVirtualMachineSchema>

export const IPAddressInterfaceSchema = v.object({
  device: v.optional(NestedDeviceSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  url: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  virtual_machine: v.optional(NestedVirtualMachineSchema),
})

export type IPAddressInterfaceSchema = v.InferOutput<typeof IPAddressInterfaceSchema>

export const IPAddressSchema = v.object({
  address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  dns_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9A-Za-z._-]+$/), v.maxCodePoints(255)),
      v.description('Hostname or FQDN (not case-sensitive)'),
    ),
  ),
  family: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['IPv4', 'IPv6']),
        value: v.union([v.literal(4), v.literal(6)]),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  interface: v.optional(IPAddressInterfaceSchema),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  nat_inside: v.optional(NestedIPAddressSchema),
  nat_outside: v.optional(NestedIPAddressSchema),
  role: v.optional(
    v.object({
      label: v.picklist([
        'Loopback',
        'Secondary',
        'Anycast',
        'VIP',
        'VRRP',
        'HSRP',
        'GLBP',
        'CARP',
      ]),
      value: v.picklist([
        'loopback',
        'secondary',
        'anycast',
        'vip',
        'vrrp',
        'hsrp',
        'glbp',
        'carp',
      ]),
    }),
  ),
  status: v.optional(
    v.object({
      label: v.picklist(['Active', 'Reserved', 'Deprecated', 'DHCP']),
      value: v.picklist(['active', 'reserved', 'deprecated', 'dhcp']),
    }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
  vrf: v.optional(NestedVRFSchema),
})

export type IPAddressSchema = v.InferOutput<typeof IPAddressSchema>

export const ImageAttachmentSchema = v.object({
  content_type: v.string(),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  image_height: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
  image_width: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
  name: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  object_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  parent: v.optional(v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true }))),
})

export type ImageAttachmentSchema = v.InferOutput<typeof ImageAttachmentSchema>

export const InterfaceConnectionSchema = v.object({
  connection_status: v.optional(
    v.object({
      label: v.picklist(['Not Connected', 'Connected']),
      value: v.nullable(v.union([v.literal(false), v.literal(true)])),
    }),
  ),
  interface_a: v.optional(NestedInterfaceSchema),
  interface_b: NestedInterfaceSchema,
})

export type InterfaceConnectionSchema = v.InferOutput<typeof InterfaceConnectionSchema>

export const InterfaceTemplateSchema = v.object({
  device_type: NestedDeviceTypeSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  mgmt_only: v.optional(v.boolean()),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  type: v.object({
    label: v.picklist([
      'Virtual',
      'Link Aggregation Group (LAG)',
      '100BASE-TX (10/100ME)',
      '1000BASE-T (1GE)',
      '2.5GBASE-T (2.5GE)',
      '5GBASE-T (5GE)',
      '10GBASE-T (10GE)',
      '10GBASE-CX4 (10GE)',
      'GBIC (1GE)',
      'SFP (1GE)',
      'SFP+ (10GE)',
      'XFP (10GE)',
      'XENPAK (10GE)',
      'X2 (10GE)',
      'SFP28 (25GE)',
      'QSFP+ (40GE)',
      'QSFP28 (50GE)',
      'CFP (100GE)',
      'CFP2 (100GE)',
      'CFP2 (200GE)',
      'CFP4 (100GE)',
      'Cisco CPAK (100GE)',
      'QSFP28 (100GE)',
      'QSFP56 (200GE)',
      'QSFP-DD (400GE)',
      'OSFP (400GE)',
      'IEEE 802.11a',
      'IEEE 802.11b/g',
      'IEEE 802.11n',
      'IEEE 802.11ac',
      'IEEE 802.11ad',
      'IEEE 802.11ax',
      'GSM',
      'CDMA',
      'LTE',
      'OC-3/STM-1',
      'OC-12/STM-4',
      'OC-48/STM-16',
      'OC-192/STM-64',
      'OC-768/STM-256',
      'OC-1920/STM-640',
      'OC-3840/STM-1234',
      'SFP (1GFC)',
      'SFP (2GFC)',
      'SFP (4GFC)',
      'SFP+ (8GFC)',
      'SFP+ (16GFC)',
      'SFP28 (32GFC)',
      'QSFP28 (128GFC)',
      'SDR (2 Gbps)',
      'DDR (4 Gbps)',
      'QDR (8 Gbps)',
      'FDR10 (10 Gbps)',
      'FDR (13.5 Gbps)',
      'EDR (25 Gbps)',
      'HDR (50 Gbps)',
      'NDR (100 Gbps)',
      'XDR (250 Gbps)',
      'T1 (1.544 Mbps)',
      'E1 (2.048 Mbps)',
      'T3 (45 Mbps)',
      'E3 (34 Mbps)',
      'Cisco StackWise',
      'Cisco StackWise Plus',
      'Cisco FlexStack',
      'Cisco FlexStack Plus',
      'Juniper VCP',
      'Extreme SummitStack',
      'Extreme SummitStack-128',
      'Extreme SummitStack-256',
      'Extreme SummitStack-512',
      'Other',
    ]),
    value: v.picklist([
      'virtual',
      'lag',
      '100base-tx',
      '1000base-t',
      '2.5gbase-t',
      '5gbase-t',
      '10gbase-t',
      '10gbase-cx4',
      '1000base-x-gbic',
      '1000base-x-sfp',
      '10gbase-x-sfpp',
      '10gbase-x-xfp',
      '10gbase-x-xenpak',
      '10gbase-x-x2',
      '25gbase-x-sfp28',
      '40gbase-x-qsfpp',
      '50gbase-x-sfp28',
      '100gbase-x-cfp',
      '100gbase-x-cfp2',
      '200gbase-x-cfp2',
      '100gbase-x-cfp4',
      '100gbase-x-cpak',
      '100gbase-x-qsfp28',
      '200gbase-x-qsfp56',
      '400gbase-x-qsfpdd',
      '400gbase-x-osfp',
      'ieee802.11a',
      'ieee802.11g',
      'ieee802.11n',
      'ieee802.11ac',
      'ieee802.11ad',
      'ieee802.11ax',
      'gsm',
      'cdma',
      'lte',
      'sonet-oc3',
      'sonet-oc12',
      'sonet-oc48',
      'sonet-oc192',
      'sonet-oc768',
      'sonet-oc1920',
      'sonet-oc3840',
      '1gfc-sfp',
      '2gfc-sfp',
      '4gfc-sfp',
      '8gfc-sfpp',
      '16gfc-sfpp',
      '32gfc-sfp28',
      '128gfc-sfp28',
      'infiniband-sdr',
      'infiniband-ddr',
      'infiniband-qdr',
      'infiniband-fdr10',
      'infiniband-fdr',
      'infiniband-edr',
      'infiniband-hdr',
      'infiniband-ndr',
      'infiniband-xdr',
      't1',
      'e1',
      't3',
      'e3',
      'cisco-stackwise',
      'cisco-stackwise-plus',
      'cisco-flexstack',
      'cisco-flexstack-plus',
      'juniper-vcp',
      'extreme-summitstack',
      'extreme-summitstack-128',
      'extreme-summitstack-256',
      'extreme-summitstack-512',
      'other',
    ]),
  }),
})

export type InterfaceTemplateSchema = v.InferOutput<typeof InterfaceTemplateSchema>

export const InventoryItemSchema = v.object({
  asset_tag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('A unique tag used to identify this item'),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  discovered: v.optional(
    v.pipe(v.boolean(), v.description('This item was automatically discovered')),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  manufacturer: v.optional(NestedManufacturerSchema),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  part_id: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Manufacturer-assigned part identifier'),
    ),
  ),
  serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type InventoryItemSchema = v.InferOutput<typeof InventoryItemSchema>

export const ManufacturerSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  devicetype_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  inventoryitem_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  platform_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type ManufacturerSchema = v.InferOutput<typeof ManufacturerSchema>

export const NestedPowerPanelSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  powerfeed_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedPowerPanelSchema = v.InferOutput<typeof NestedPowerPanelSchema>

export const NestedPowerPortSchema = v.object({
  cable: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  connection_status: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['Not Connected', 'Connected']),
        value: v.nullable(v.union([v.literal(false), v.literal(true)])),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  device: v.optional(NestedDeviceSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedPowerPortSchema = v.InferOutput<typeof NestedPowerPortSchema>

export const NestedPowerPortTemplateSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedPowerPortTemplateSchema = v.InferOutput<typeof NestedPowerPortTemplateSchema>

export const NestedRackGroupSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedRackGroupSchema = v.InferOutput<typeof NestedRackGroupSchema>

export const NestedRackRoleSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedRackRoleSchema = v.InferOutput<typeof NestedRackRoleSchema>

export const NestedRoleSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type NestedRoleSchema = v.InferOutput<typeof NestedRoleSchema>

export const NestedSecretRoleSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  secret_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type NestedSecretRoleSchema = v.InferOutput<typeof NestedSecretRoleSchema>

export const NestedUserSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  username: v.pipe(
    v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.minCodePoints(1), v.maxCodePoints(150)),
    v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  ),
})

export type NestedUserSchema = v.InferOutput<typeof NestedUserSchema>

export const NestedVLANGroupSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type NestedVLANGroupSchema = v.InferOutput<typeof NestedVLANGroupSchema>

export const ObjectChangeSchema = v.object({
  action: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['Created', 'Updated', 'Deleted']),
        value: v.picklist(['create', 'update', 'delete']),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  changed_object: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nSerialize a nested representation of the changed object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  changed_object_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  changed_object_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  object_data: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  request_id: v.optional(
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
  time: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  user: v.optional(NestedUserSchema),
  user_name: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  ),
})

export type ObjectChangeSchema = v.InferOutput<typeof ObjectChangeSchema>

export const PlatformSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  manufacturer: v.optional(NestedManufacturerSchema),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  napalm_args: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Additional arguments to pass when initiating the NAPALM driver (JSON format)'),
    ),
  ),
  napalm_driver: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('The name of the NAPALM driver to use when interacting with devices'),
    ),
  ),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type PlatformSchema = v.InferOutput<typeof PlatformSchema>

export const PowerFeedSchema = v.object({
  amperage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  max_utilization: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Maximum permissible draw (percentage)'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  phase: v.optional(
    v.object({
      label: v.picklist(['Single phase', 'Three-phase']),
      value: v.picklist(['single-phase', 'three-phase']),
    }),
    { label: 'Single phase', value: 'single-phase' },
  ),
  power_panel: NestedPowerPanelSchema,
  rack: v.optional(NestedRackSchema),
  status: v.optional(
    v.object({
      label: v.picklist(['Offline', 'Active', 'Planned', 'Failed']),
      value: v.picklist(['offline', 'active', 'planned', 'failed']),
    }),
    { label: 'Active', value: 'active' },
  ),
  supply: v.optional(
    v.object({ label: v.picklist(['AC', 'DC']), value: v.picklist(['ac', 'dc']) }),
    { label: 'AC', value: 'ac' },
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(
    v.object({
      label: v.picklist(['Primary', 'Redundant']),
      value: v.picklist(['primary', 'redundant']),
    }),
    { label: 'Primary', value: 'primary' },
  ),
  voltage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-32768), v.maxValue(32767))),
})

export type PowerFeedSchema = v.InferOutput<typeof PowerFeedSchema>

export const PowerOutletSchema = v.object({
  cable: v.optional(NestedCableSchema),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['Not Connected', 'Connected']),
        value: v.nullable(v.union([v.literal(false), v.literal(true)])),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  feed_leg: v.optional(
    v.object({ label: v.picklist(['A', 'B', 'C']), value: v.picklist(['A', 'B', 'C']) }),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  power_port: v.optional(NestedPowerPortSchema),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(
    v.object({
      label: v.picklist([
        'C5',
        'C7',
        'C13',
        'C15',
        'C19',
        'P+N+E 4H',
        'P+N+E 6H',
        'P+N+E 9H',
        '2P+E 4H',
        '2P+E 6H',
        '2P+E 9H',
        '3P+E 4H',
        '3P+E 6H',
        '3P+E 9H',
        '3P+N+E 4H',
        '3P+N+E 6H',
        '3P+N+E 9H',
        'NEMA 1-15R',
        'NEMA 5-15R',
        'NEMA 5-20R',
        'NEMA 5-30R',
        'NEMA 5-50R',
        'NEMA 6-15R',
        'NEMA 6-20R',
        'NEMA 6-30R',
        'NEMA 6-50R',
        'NEMA 10-30R',
        'NEMA 10-50R',
        'NEMA 14-20R',
        'NEMA 14-30R',
        'NEMA 14-50R',
        'NEMA 14-60R',
        'NEMA L1-15R',
        'NEMA L5-15R',
        'NEMA L5-20R',
        'NEMA L5-30R',
        'NEMA L5-50R',
        'NEMA L6-15R',
        'NEMA L6-20R',
        'NEMA L6-30R',
        'NEMA L6-50R',
        'NEMA L10-30R',
        'NEMA L14-20R',
        'NEMA L14-30R',
        'NEMA L14-50R',
        'NEMA L14-60R',
        'NEMA L21-20R',
        'NEMA L21-30R',
        'CS6360C',
        'CS6364C',
        'CS8164C',
        'CS8264C',
        'CS8364C',
        'CS8464C',
        'ITA Type E (CEE7/5)',
        'ITA Type F (CEE7/3)',
        'ITA Type G (BS 1363)',
        'ITA Type H',
        'ITA Type I',
        'ITA Type J',
        'ITA Type K',
        'ITA Type L (CEI 23-50)',
        'ITA Type M (BS 546)',
        'ITA Type N',
        'ITA Type O',
        'HDOT Cx',
      ]),
      value: v.picklist([
        'iec-60320-c5',
        'iec-60320-c7',
        'iec-60320-c13',
        'iec-60320-c15',
        'iec-60320-c19',
        'iec-60309-p-n-e-4h',
        'iec-60309-p-n-e-6h',
        'iec-60309-p-n-e-9h',
        'iec-60309-2p-e-4h',
        'iec-60309-2p-e-6h',
        'iec-60309-2p-e-9h',
        'iec-60309-3p-e-4h',
        'iec-60309-3p-e-6h',
        'iec-60309-3p-e-9h',
        'iec-60309-3p-n-e-4h',
        'iec-60309-3p-n-e-6h',
        'iec-60309-3p-n-e-9h',
        'nema-1-15r',
        'nema-5-15r',
        'nema-5-20r',
        'nema-5-30r',
        'nema-5-50r',
        'nema-6-15r',
        'nema-6-20r',
        'nema-6-30r',
        'nema-6-50r',
        'nema-10-30r',
        'nema-10-50r',
        'nema-14-20r',
        'nema-14-30r',
        'nema-14-50r',
        'nema-14-60r',
        'nema-l1-15r',
        'nema-l5-15r',
        'nema-l5-20r',
        'nema-l5-30r',
        'nema-l5-50r',
        'nema-l6-15r',
        'nema-l6-20r',
        'nema-l6-30r',
        'nema-l6-50r',
        'nema-l10-30r',
        'nema-l14-20r',
        'nema-l14-30r',
        'nema-l14-50r',
        'nema-l14-60r',
        'nema-l21-20r',
        'nema-l21-30r',
        'CS6360C',
        'CS6364C',
        'CS8164C',
        'CS8264C',
        'CS8364C',
        'CS8464C',
        'ita-e',
        'ita-f',
        'ita-g',
        'ita-h',
        'ita-i',
        'ita-j',
        'ita-k',
        'ita-l',
        'ita-m',
        'ita-n',
        'ita-o',
        'hdot-cx',
      ]),
    }),
  ),
})

export type PowerOutletSchema = v.InferOutput<typeof PowerOutletSchema>

export const PowerOutletTemplateSchema = v.object({
  device_type: NestedDeviceTypeSchema,
  feed_leg: v.optional(
    v.object({ label: v.picklist(['A', 'B', 'C']), value: v.picklist(['A', 'B', 'C']) }),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  power_port: v.optional(NestedPowerPortTemplateSchema),
  type: v.optional(
    v.object({
      label: v.picklist([
        'C5',
        'C7',
        'C13',
        'C15',
        'C19',
        'P+N+E 4H',
        'P+N+E 6H',
        'P+N+E 9H',
        '2P+E 4H',
        '2P+E 6H',
        '2P+E 9H',
        '3P+E 4H',
        '3P+E 6H',
        '3P+E 9H',
        '3P+N+E 4H',
        '3P+N+E 6H',
        '3P+N+E 9H',
        'NEMA 1-15R',
        'NEMA 5-15R',
        'NEMA 5-20R',
        'NEMA 5-30R',
        'NEMA 5-50R',
        'NEMA 6-15R',
        'NEMA 6-20R',
        'NEMA 6-30R',
        'NEMA 6-50R',
        'NEMA 10-30R',
        'NEMA 10-50R',
        'NEMA 14-20R',
        'NEMA 14-30R',
        'NEMA 14-50R',
        'NEMA 14-60R',
        'NEMA L1-15R',
        'NEMA L5-15R',
        'NEMA L5-20R',
        'NEMA L5-30R',
        'NEMA L5-50R',
        'NEMA L6-15R',
        'NEMA L6-20R',
        'NEMA L6-30R',
        'NEMA L6-50R',
        'NEMA L10-30R',
        'NEMA L14-20R',
        'NEMA L14-30R',
        'NEMA L14-50R',
        'NEMA L14-60R',
        'NEMA L21-20R',
        'NEMA L21-30R',
        'CS6360C',
        'CS6364C',
        'CS8164C',
        'CS8264C',
        'CS8364C',
        'CS8464C',
        'ITA Type E (CEE7/5)',
        'ITA Type F (CEE7/3)',
        'ITA Type G (BS 1363)',
        'ITA Type H',
        'ITA Type I',
        'ITA Type J',
        'ITA Type K',
        'ITA Type L (CEI 23-50)',
        'ITA Type M (BS 546)',
        'ITA Type N',
        'ITA Type O',
        'HDOT Cx',
      ]),
      value: v.picklist([
        'iec-60320-c5',
        'iec-60320-c7',
        'iec-60320-c13',
        'iec-60320-c15',
        'iec-60320-c19',
        'iec-60309-p-n-e-4h',
        'iec-60309-p-n-e-6h',
        'iec-60309-p-n-e-9h',
        'iec-60309-2p-e-4h',
        'iec-60309-2p-e-6h',
        'iec-60309-2p-e-9h',
        'iec-60309-3p-e-4h',
        'iec-60309-3p-e-6h',
        'iec-60309-3p-e-9h',
        'iec-60309-3p-n-e-4h',
        'iec-60309-3p-n-e-6h',
        'iec-60309-3p-n-e-9h',
        'nema-1-15r',
        'nema-5-15r',
        'nema-5-20r',
        'nema-5-30r',
        'nema-5-50r',
        'nema-6-15r',
        'nema-6-20r',
        'nema-6-30r',
        'nema-6-50r',
        'nema-10-30r',
        'nema-10-50r',
        'nema-14-20r',
        'nema-14-30r',
        'nema-14-50r',
        'nema-14-60r',
        'nema-l1-15r',
        'nema-l5-15r',
        'nema-l5-20r',
        'nema-l5-30r',
        'nema-l5-50r',
        'nema-l6-15r',
        'nema-l6-20r',
        'nema-l6-30r',
        'nema-l6-50r',
        'nema-l10-30r',
        'nema-l14-20r',
        'nema-l14-30r',
        'nema-l14-50r',
        'nema-l14-60r',
        'nema-l21-20r',
        'nema-l21-30r',
        'CS6360C',
        'CS6364C',
        'CS8164C',
        'CS8264C',
        'CS8364C',
        'CS8464C',
        'ita-e',
        'ita-f',
        'ita-g',
        'ita-h',
        'ita-i',
        'ita-j',
        'ita-k',
        'ita-l',
        'ita-m',
        'ita-n',
        'ita-o',
        'hdot-cx',
      ]),
    }),
  ),
})

export type PowerOutletTemplateSchema = v.InferOutput<typeof PowerOutletTemplateSchema>

export const PowerPanelSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  powerfeed_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  rack_group: v.optional(NestedRackGroupSchema),
  site: NestedSiteSchema,
})

export type PowerPanelSchema = v.InferOutput<typeof PowerPanelSchema>

export const PowerPortSchema = v.object({
  allocated_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Allocated power draw (watts)'),
    ),
  ),
  cable: v.optional(NestedCableSchema),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['Not Connected', 'Connected']),
        value: v.nullable(v.union([v.literal(false), v.literal(true)])),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  maximum_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Maximum power draw (watts)'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(
    v.object({
      label: v.picklist([
        'C6',
        'C8',
        'C14',
        'C16',
        'C20',
        'P+N+E 4H',
        'P+N+E 6H',
        'P+N+E 9H',
        '2P+E 4H',
        '2P+E 6H',
        '2P+E 9H',
        '3P+E 4H',
        '3P+E 6H',
        '3P+E 9H',
        '3P+N+E 4H',
        '3P+N+E 6H',
        '3P+N+E 9H',
        'NEMA 1-15P',
        'NEMA 5-15P',
        'NEMA 5-20P',
        'NEMA 5-30P',
        'NEMA 5-50P',
        'NEMA 6-15P',
        'NEMA 6-20P',
        'NEMA 6-30P',
        'NEMA 6-50P',
        'NEMA 10-30P',
        'NEMA 10-50P',
        'NEMA 14-20P',
        'NEMA 14-30P',
        'NEMA 14-50P',
        'NEMA 14-60P',
        'NEMA L1-15P',
        'NEMA L5-15P',
        'NEMA L5-20P',
        'NEMA L5-30P',
        'NEMA L5-50P',
        'NEMA L6-15P',
        'NEMA L6-20P',
        'NEMA L6-30P',
        'NEMA L6-50P',
        'NEMA L10-30P',
        'NEMA L14-20P',
        'NEMA L14-30P',
        'NEMA L14-50P',
        'NEMA L14-60P',
        'NEMA L21-20P',
        'NEMA L21-30P',
        'CS6361C',
        'CS6365C',
        'CS8165C',
        'CS8265C',
        'CS8365C',
        'CS8465C',
        'ITA Type E (CEE 7/5)',
        'ITA Type F (CEE 7/4)',
        'ITA Type E/F (CEE 7/7)',
        'ITA Type G (BS 1363)',
        'ITA Type H',
        'ITA Type I',
        'ITA Type J',
        'ITA Type K',
        'ITA Type L (CEI 23-50)',
        'ITA Type M (BS 546)',
        'ITA Type N',
        'ITA Type O',
      ]),
      value: v.picklist([
        'iec-60320-c6',
        'iec-60320-c8',
        'iec-60320-c14',
        'iec-60320-c16',
        'iec-60320-c20',
        'iec-60309-p-n-e-4h',
        'iec-60309-p-n-e-6h',
        'iec-60309-p-n-e-9h',
        'iec-60309-2p-e-4h',
        'iec-60309-2p-e-6h',
        'iec-60309-2p-e-9h',
        'iec-60309-3p-e-4h',
        'iec-60309-3p-e-6h',
        'iec-60309-3p-e-9h',
        'iec-60309-3p-n-e-4h',
        'iec-60309-3p-n-e-6h',
        'iec-60309-3p-n-e-9h',
        'nema-1-15p',
        'nema-5-15p',
        'nema-5-20p',
        'nema-5-30p',
        'nema-5-50p',
        'nema-6-15p',
        'nema-6-20p',
        'nema-6-30p',
        'nema-6-50p',
        'nema-10-30p',
        'nema-10-50p',
        'nema-14-20p',
        'nema-14-30p',
        'nema-14-50p',
        'nema-14-60p',
        'nema-l1-15p',
        'nema-l5-15p',
        'nema-l5-20p',
        'nema-l5-30p',
        'nema-l5-50p',
        'nema-l6-15p',
        'nema-l6-20p',
        'nema-l6-30p',
        'nema-l6-50p',
        'nema-l10-30p',
        'nema-l14-20p',
        'nema-l14-30p',
        'nema-l14-50p',
        'nema-l14-60p',
        'nema-l21-20p',
        'nema-l21-30p',
        'cs6361c',
        'cs6365c',
        'cs8165c',
        'cs8265c',
        'cs8365c',
        'cs8465c',
        'ita-e',
        'ita-f',
        'ita-ef',
        'ita-g',
        'ita-h',
        'ita-i',
        'ita-j',
        'ita-k',
        'ita-l',
        'ita-m',
        'ita-n',
        'ita-o',
      ]),
    }),
  ),
})

export type PowerPortSchema = v.InferOutput<typeof PowerPortSchema>

export const PowerPortTemplateSchema = v.object({
  allocated_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Allocated power draw (watts)'),
    ),
  ),
  device_type: NestedDeviceTypeSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  maximum_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Maximum power draw (watts)'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  type: v.optional(
    v.object({
      label: v.picklist([
        'C6',
        'C8',
        'C14',
        'C16',
        'C20',
        'P+N+E 4H',
        'P+N+E 6H',
        'P+N+E 9H',
        '2P+E 4H',
        '2P+E 6H',
        '2P+E 9H',
        '3P+E 4H',
        '3P+E 6H',
        '3P+E 9H',
        '3P+N+E 4H',
        '3P+N+E 6H',
        '3P+N+E 9H',
        'NEMA 1-15P',
        'NEMA 5-15P',
        'NEMA 5-20P',
        'NEMA 5-30P',
        'NEMA 5-50P',
        'NEMA 6-15P',
        'NEMA 6-20P',
        'NEMA 6-30P',
        'NEMA 6-50P',
        'NEMA 10-30P',
        'NEMA 10-50P',
        'NEMA 14-20P',
        'NEMA 14-30P',
        'NEMA 14-50P',
        'NEMA 14-60P',
        'NEMA L1-15P',
        'NEMA L5-15P',
        'NEMA L5-20P',
        'NEMA L5-30P',
        'NEMA L5-50P',
        'NEMA L6-15P',
        'NEMA L6-20P',
        'NEMA L6-30P',
        'NEMA L6-50P',
        'NEMA L10-30P',
        'NEMA L14-20P',
        'NEMA L14-30P',
        'NEMA L14-50P',
        'NEMA L14-60P',
        'NEMA L21-20P',
        'NEMA L21-30P',
        'CS6361C',
        'CS6365C',
        'CS8165C',
        'CS8265C',
        'CS8365C',
        'CS8465C',
        'ITA Type E (CEE 7/5)',
        'ITA Type F (CEE 7/4)',
        'ITA Type E/F (CEE 7/7)',
        'ITA Type G (BS 1363)',
        'ITA Type H',
        'ITA Type I',
        'ITA Type J',
        'ITA Type K',
        'ITA Type L (CEI 23-50)',
        'ITA Type M (BS 546)',
        'ITA Type N',
        'ITA Type O',
      ]),
      value: v.picklist([
        'iec-60320-c6',
        'iec-60320-c8',
        'iec-60320-c14',
        'iec-60320-c16',
        'iec-60320-c20',
        'iec-60309-p-n-e-4h',
        'iec-60309-p-n-e-6h',
        'iec-60309-p-n-e-9h',
        'iec-60309-2p-e-4h',
        'iec-60309-2p-e-6h',
        'iec-60309-2p-e-9h',
        'iec-60309-3p-e-4h',
        'iec-60309-3p-e-6h',
        'iec-60309-3p-e-9h',
        'iec-60309-3p-n-e-4h',
        'iec-60309-3p-n-e-6h',
        'iec-60309-3p-n-e-9h',
        'nema-1-15p',
        'nema-5-15p',
        'nema-5-20p',
        'nema-5-30p',
        'nema-5-50p',
        'nema-6-15p',
        'nema-6-20p',
        'nema-6-30p',
        'nema-6-50p',
        'nema-10-30p',
        'nema-10-50p',
        'nema-14-20p',
        'nema-14-30p',
        'nema-14-50p',
        'nema-14-60p',
        'nema-l1-15p',
        'nema-l5-15p',
        'nema-l5-20p',
        'nema-l5-30p',
        'nema-l5-50p',
        'nema-l6-15p',
        'nema-l6-20p',
        'nema-l6-30p',
        'nema-l6-50p',
        'nema-l10-30p',
        'nema-l14-20p',
        'nema-l14-30p',
        'nema-l14-50p',
        'nema-l14-60p',
        'nema-l21-20p',
        'nema-l21-30p',
        'cs6361c',
        'cs6365c',
        'cs8165c',
        'cs8265c',
        'cs8365c',
        'cs8465c',
        'ita-e',
        'ita-f',
        'ita-ef',
        'ita-g',
        'ita-h',
        'ita-i',
        'ita-j',
        'ita-k',
        'ita-l',
        'ita-m',
        'ita-n',
        'ita-o',
      ]),
    }),
  ),
})

export type PowerPortTemplateSchema = v.InferOutput<typeof PowerPortTemplateSchema>

export const PrefixSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  family: v.optional(
    v.pipe(
      v.object({
        label: v.picklist(['IPv4', 'IPv6']),
        value: v.union([v.literal(4), v.literal(6)]),
      }),
      v.metadata({ readOnly: true }),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_pool: v.optional(
    v.pipe(v.boolean(), v.description('All IP addresses within this prefix are considered usable')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  prefix: v.pipe(v.string(), v.description('IPv4 or IPv6 network with mask')),
  role: v.optional(NestedRoleSchema),
  site: v.optional(NestedSiteSchema),
  status: v.optional(
    v.object({
      label: v.picklist(['Container', 'Active', 'Reserved', 'Deprecated']),
      value: v.picklist(['container', 'active', 'reserved', 'deprecated']),
    }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
  vlan: v.optional(NestedVLANSchema),
  vrf: v.optional(NestedVRFSchema),
})

export type PrefixSchema = v.InferOutput<typeof PrefixSchema>

export const ProviderSchema = v.object({
  account: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
  admin_contact: v.optional(v.string()),
  asn: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295))),
      v.description('32-bit autonomous system number'),
    ),
  ),
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  noc_contact: v.optional(v.string()),
  portal_url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type ProviderSchema = v.InferOutput<typeof ProviderSchema>

export const RIRSchema = v.object({
  aggregate_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_private: v.optional(
    v.pipe(v.boolean(), v.description('IP space managed by this RIR is considered private')),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type RIRSchema = v.InferOutput<typeof RIRSchema>

export const RackSchema = v.object({
  asset_tag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('A unique tag used to identify this rack'),
    ),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  desc_units: v.optional(v.pipe(v.boolean(), v.description('Units are numbered top-to-bottom'))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  facility_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('Locally-assigned identifier'),
    ),
  ),
  group: v.optional(NestedRackGroupSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  outer_depth: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description('Outer dimension of rack (depth)'),
    ),
  ),
  outer_unit: v.optional(
    v.object({ label: v.picklist(['Millimeters', 'Inches']), value: v.picklist(['mm', 'in']) }),
  ),
  outer_width: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description('Outer dimension of rack (width)'),
    ),
  ),
  powerfeed_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  role: v.optional(NestedRackRoleSchema),
  serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  site: NestedSiteSchema,
  status: v.optional(
    v.object({
      label: v.picklist(['Reserved', 'Available', 'Planned', 'Active', 'Deprecated']),
      value: v.picklist(['reserved', 'available', 'planned', 'active', 'deprecated']),
    }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
  type: v.optional(
    v.object({
      label: v.picklist([
        '2-post frame',
        '4-post frame',
        '4-post cabinet',
        'Wall-mounted frame',
        'Wall-mounted cabinet',
      ]),
      value: v.picklist([
        '2-post-frame',
        '4-post-frame',
        '4-post-cabinet',
        'wall-frame',
        'wall-cabinet',
      ]),
    }),
  ),
  u_height: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Height in rack units'),
    ),
  ),
  width: v.optional(
    v.object({
      label: v.picklist(['10 inches', '19 inches', '21 inches', '23 inches']),
      value: v.union([v.literal(10), v.literal(19), v.literal(21), v.literal(23)]),
    }),
  ),
})

export type RackSchema = v.InferOutput<typeof RackSchema>

export const RackGroupSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  parent: v.optional(NestedRackGroupSchema),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  site: NestedSiteSchema,
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type RackGroupSchema = v.InferOutput<typeof RackGroupSchema>

export const RackReservationSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rack: NestedRackSchema,
  tenant: v.optional(NestedTenantSchema),
  units: v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
  user: NestedUserSchema,
})

export type RackReservationSchema = v.InferOutput<typeof RackReservationSchema>

export const RackRoleSchema = v.object({
  color: v.optional(
    v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type RackRoleSchema = v.InferOutput<typeof RackRoleSchema>

export const RackUnitSchema = v.partial(
  v.object({
    device: NestedDeviceSchema,
    face: v.pipe(
      v.object({ label: v.picklist(['Front', 'Rear']), value: v.picklist(['front', 'rear']) }),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
  }),
)

export type RackUnitSchema = v.InferOutput<typeof RackUnitSchema>

export const RearPortSchema = v.object({
  cable: v.optional(NestedCableSchema),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: NestedDeviceSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64))),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.object({
    label: v.picklist([
      '8P8C',
      '110 Punch',
      'BNC',
      'MRJ21',
      'FC',
      'LC',
      'LC/APC',
      'LSH',
      'LSH/APC',
      'MPO',
      'MTRJ',
      'SC',
      'SC/APC',
      'ST',
    ]),
    value: v.picklist([
      '8p8c',
      '110-punch',
      'bnc',
      'mrj21',
      'fc',
      'lc',
      'lc-apc',
      'lsh',
      'lsh-apc',
      'mpo',
      'mtrj',
      'sc',
      'sc-apc',
      'st',
    ]),
  }),
})

export type RearPortSchema = v.InferOutput<typeof RearPortSchema>

export const RearPortTemplateSchema = v.object({
  device_type: NestedDeviceTypeSchema,
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64))),
  type: v.object({
    label: v.picklist([
      '8P8C',
      '110 Punch',
      'BNC',
      'MRJ21',
      'FC',
      'LC',
      'LC/APC',
      'LSH',
      'LSH/APC',
      'MPO',
      'MTRJ',
      'SC',
      'SC/APC',
      'ST',
    ]),
    value: v.picklist([
      '8p8c',
      '110-punch',
      'bnc',
      'mrj21',
      'fc',
      'lc',
      'lc-apc',
      'lsh',
      'lsh-apc',
      'mpo',
      'mtrj',
      'sc',
      'sc-apc',
      'st',
    ]),
  }),
})

export type RearPortTemplateSchema = v.InferOutput<typeof RearPortTemplateSchema>

export const RegionSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  parent: v.optional(NestedRegionSchema),
  site_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type RegionSchema = v.InferOutput<typeof RegionSchema>

export const RoleSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
})

export type RoleSchema = v.InferOutput<typeof RoleSchema>

export const SecretSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  device: NestedDeviceSchema,
  hash: v.optional(v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  plaintext: v.pipe(v.string(), v.minCodePoints(1)),
  role: NestedSecretRoleSchema,
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type SecretSchema = v.InferOutput<typeof SecretSchema>

export const SecretRoleSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  secret_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type SecretRoleSchema = v.InferOutput<typeof SecretRoleSchema>

export const ServiceSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.optional(NestedDeviceSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  ipaddresses: v.optional(
    v.pipe(
      v.array(NestedIPAddressSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
  port: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
  protocol: v.optional(
    v.object({ label: v.picklist(['TCP', 'UDP']), value: v.picklist(['tcp', 'udp']) }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  virtual_machine: v.optional(NestedVirtualMachineSchema),
})

export type ServiceSchema = v.InferOutput<typeof ServiceSchema>

export const SiteSchema = v.object({
  asn: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295))),
      v.description('32-bit autonomous system number'),
    ),
  ),
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  comments: v.optional(v.string()),
  contact_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
  contact_name: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  contact_phone: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  facility: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Local facility ID or description'),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  latitude: v.optional(v.pipe(v.nullable(v.string()), v.description('GPS coordinate (latitude)'))),
  longitude: v.optional(
    v.pipe(v.nullable(v.string()), v.description('GPS coordinate (longitude)')),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  physical_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  region: v.optional(NestedRegionSchema),
  shipping_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  status: v.optional(
    v.object({
      label: v.picklist(['Active', 'Planned', 'Retired']),
      value: v.picklist(['active', 'planned', 'retired']),
    }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
  time_zone: v.optional(v.string()),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type SiteSchema = v.InferOutput<typeof SiteSchema>

export const TagSchema = v.object({
  color: v.optional(
    v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  tagged_items: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type TagSchema = v.InferOutput<typeof TagSchema>

export const TenantSchema = v.object({
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  cluster_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  group: v.optional(NestedTenantGroupSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  ipaddress_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  site_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  vrf_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type TenantSchema = v.InferOutput<typeof TenantSchema>

export const TenantGroupSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  parent: v.optional(NestedTenantGroupSchema),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  tenant_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type TenantGroupSchema = v.InferOutput<typeof TenantGroupSchema>

export const VLANSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  group: v.optional(NestedVLANGroupSchema),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  role: v.optional(NestedRoleSchema),
  site: v.optional(NestedSiteSchema),
  status: v.optional(
    v.object({
      label: v.picklist(['Active', 'Reserved', 'Deprecated']),
      value: v.picklist(['active', 'reserved', 'deprecated']),
    }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
  vid: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
})

export type VLANSchema = v.InferOutput<typeof VLANSchema>

export const VLANGroupSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  site: v.optional(NestedSiteSchema),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type VLANGroupSchema = v.InferOutput<typeof VLANGroupSchema>

export const VRFSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  enforce_unique: v.optional(
    v.pipe(v.boolean(), v.description('Prevent duplicate prefixes/IP addresses within this VRF')),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  ipaddress_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rd: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(21))),
      v.description('Unique route distinguisher (as defined in RFC 4364)'),
    ),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
})

export type VRFSchema = v.InferOutput<typeof VRFSchema>

export const VirtualChassisSchema = v.object({
  domain: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  master: NestedDeviceSchema,
  member_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type VirtualChassisSchema = v.InferOutput<typeof VirtualChassisSchema>

export const VirtualMachineInterfaceSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  enabled: v.optional(v.boolean()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  mac_address: v.optional(v.nullable(v.string())),
  mode: v.optional(
    v.object({
      label: v.picklist(['Access', 'Tagged', 'Tagged (All)']),
      value: v.picklist(['access', 'tagged', 'tagged-all']),
    }),
  ),
  mtu: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536)))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  tagged_vlans: v.optional(
    v.pipe(
      v.array(NestedVLANSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(v.object({ label: v.literal('Virtual'), value: v.literal('virtual') }), {
    label: 'Virtual',
    value: 'virtual',
  }),
  untagged_vlan: v.optional(NestedVLANSchema),
  virtual_machine: NestedVirtualMachineSchema,
})

export type VirtualMachineInterfaceSchema = v.InferOutput<typeof VirtualMachineInterfaceSchema>

export const VirtualMachineWithConfigContextSchema = v.object({
  cluster: NestedClusterSchema,
  comments: v.optional(v.string()),
  config_context: v.optional(
    v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
  ),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  disk: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  local_context_data: v.optional(v.nullable(v.string())),
  memory: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  platform: v.optional(NestedPlatformSchema),
  primary_ip: v.optional(NestedIPAddressSchema),
  primary_ip4: v.optional(NestedIPAddressSchema),
  primary_ip6: v.optional(NestedIPAddressSchema),
  role: v.optional(NestedDeviceRoleSchema),
  site: v.optional(NestedSiteSchema),
  status: v.optional(
    v.object({
      label: v.picklist(['Offline', 'Active', 'Planned', 'Staged', 'Failed', 'Decommissioning']),
      value: v.picklist(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning']),
    }),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(NestedTenantSchema),
  vcpus: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)))),
})

export type VirtualMachineWithConfigContextSchema = v.InferOutput<
  typeof VirtualMachineWithConfigContextSchema
>

export const WritableAggregateSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  date_added: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  prefix: v.string(),
  rir: v.pipe(v.number(), v.integer()),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type WritableAggregateSchema = v.InferOutput<typeof WritableAggregateSchema>

export const WritableAvailableIPSchema = v.partial(
  v.object({
    address: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
    family: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  }),
)

export type WritableAvailableIPSchema = v.InferOutput<typeof WritableAvailableIPSchema>

export const WritableCableSchema = v.object({
  color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  label: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  length: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)))),
  length_unit: v.optional(v.picklist(['m', 'cm', 'ft', 'in'])),
  status: v.optional(v.picklist(['connected', 'planned', 'decommissioning'])),
  termination_a: v.optional(
    v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
  ),
  termination_a_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  termination_a_type: v.string(),
  termination_b: v.optional(
    v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
  ),
  termination_b_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  termination_b_type: v.string(),
  type: v.optional(
    v.picklist([
      'cat3',
      'cat5',
      'cat5e',
      'cat6',
      'cat6a',
      'cat7',
      'dac-active',
      'dac-passive',
      'mrj21-trunk',
      'coaxial',
      'mmf',
      'mmf-om1',
      'mmf-om2',
      'mmf-om3',
      'mmf-om4',
      'smf',
      'smf-os1',
      'smf-os2',
      'aoc',
      'power',
    ]),
  ),
})

export type WritableCableSchema = v.InferOutput<typeof WritableCableSchema>

export const WritableCircuitSchema = v.object({
  cid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  comments: v.optional(v.string()),
  commit_rate: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  install_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  provider: v.pipe(v.number(), v.integer()),
  status: v.optional(
    v.picklist([
      'planned',
      'provisioning',
      'active',
      'offline',
      'deprovisioning',
      'decommissioned',
    ]),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  termination_a: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  termination_z: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  type: v.pipe(v.number(), v.integer()),
})

export type WritableCircuitSchema = v.InferOutput<typeof WritableCircuitSchema>

export const WritableCircuitTerminationSchema = v.object({
  cable: v.optional(NestedCableSchema),
  circuit: v.pipe(v.number(), v.integer()),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  port_speed: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  pp_info: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  site: v.pipe(v.number(), v.integer()),
  term_side: v.picklist(['A', 'Z']),
  upstream_speed: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('Upstream speed, if different from port speed'),
    ),
  ),
  xconnect_id: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
})

export type WritableCircuitTerminationSchema = v.InferOutput<
  typeof WritableCircuitTerminationSchema
>

export const WritableClusterSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  type: v.pipe(v.number(), v.integer()),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type WritableClusterSchema = v.InferOutput<typeof WritableClusterSchema>

export const WritableConfigContextSchema = v.object({
  cluster_groups: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  clusters: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  data: v.string(),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_active: v.optional(v.boolean()),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  platforms: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  regions: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  roles: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  sites: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/))),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tenant_groups: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tenants: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
})

export type WritableConfigContextSchema = v.InferOutput<typeof WritableConfigContextSchema>

export const WritableConsolePortSchema = v.object({
  cable: v.optional(NestedCableSchema),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(
    v.pipe(
      v.picklist([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'other',
      ]),
      v.description('Physical port type'),
    ),
  ),
})

export type WritableConsolePortSchema = v.InferOutput<typeof WritableConsolePortSchema>

export const WritableConsolePortTemplateSchema = v.object({
  device_type: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  type: v.optional(
    v.picklist([
      'de-9',
      'db-25',
      'rj-11',
      'rj-12',
      'rj-45',
      'usb-a',
      'usb-b',
      'usb-c',
      'usb-mini-a',
      'usb-mini-b',
      'usb-micro-a',
      'usb-micro-b',
      'other',
    ]),
  ),
})

export type WritableConsolePortTemplateSchema = v.InferOutput<
  typeof WritableConsolePortTemplateSchema
>

export const WritableConsoleServerPortSchema = v.object({
  cable: v.optional(NestedCableSchema),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(
    v.pipe(
      v.picklist([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'other',
      ]),
      v.description('Physical port type'),
    ),
  ),
})

export type WritableConsoleServerPortSchema = v.InferOutput<typeof WritableConsoleServerPortSchema>

export const WritableConsoleServerPortTemplateSchema = v.object({
  device_type: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  type: v.optional(
    v.picklist([
      'de-9',
      'db-25',
      'rj-11',
      'rj-12',
      'rj-45',
      'usb-a',
      'usb-b',
      'usb-c',
      'usb-mini-a',
      'usb-mini-b',
      'usb-micro-a',
      'usb-micro-b',
      'other',
    ]),
  ),
})

export type WritableConsoleServerPortTemplateSchema = v.InferOutput<
  typeof WritableConsoleServerPortTemplateSchema
>

export const WritableDeviceBaySchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  installed_device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type WritableDeviceBaySchema = v.InferOutput<typeof WritableDeviceBaySchema>

export const WritableDeviceBayTemplateSchema = v.object({
  device_type: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type WritableDeviceBayTemplateSchema = v.InferOutput<typeof WritableDeviceBayTemplateSchema>

export const WritableDeviceInterfaceSchema = v.object({
  cable: v.optional(NestedCableSchema),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
  count_ipaddresses: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  enabled: v.optional(v.boolean()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  lag: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  mac_address: v.optional(v.nullable(v.string())),
  mgmt_only: v.optional(
    v.pipe(v.boolean(), v.description('This interface is used only for out-of-band management')),
  ),
  mode: v.optional(v.picklist(['access', 'tagged', 'tagged-all'])),
  mtu: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536)))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  tagged_vlans: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.picklist([
    'virtual',
    'lag',
    '100base-tx',
    '1000base-t',
    '2.5gbase-t',
    '5gbase-t',
    '10gbase-t',
    '10gbase-cx4',
    '1000base-x-gbic',
    '1000base-x-sfp',
    '10gbase-x-sfpp',
    '10gbase-x-xfp',
    '10gbase-x-xenpak',
    '10gbase-x-x2',
    '25gbase-x-sfp28',
    '40gbase-x-qsfpp',
    '50gbase-x-sfp28',
    '100gbase-x-cfp',
    '100gbase-x-cfp2',
    '200gbase-x-cfp2',
    '100gbase-x-cfp4',
    '100gbase-x-cpak',
    '100gbase-x-qsfp28',
    '200gbase-x-qsfp56',
    '400gbase-x-qsfpdd',
    '400gbase-x-osfp',
    'ieee802.11a',
    'ieee802.11g',
    'ieee802.11n',
    'ieee802.11ac',
    'ieee802.11ad',
    'ieee802.11ax',
    'gsm',
    'cdma',
    'lte',
    'sonet-oc3',
    'sonet-oc12',
    'sonet-oc48',
    'sonet-oc192',
    'sonet-oc768',
    'sonet-oc1920',
    'sonet-oc3840',
    '1gfc-sfp',
    '2gfc-sfp',
    '4gfc-sfp',
    '8gfc-sfpp',
    '16gfc-sfpp',
    '32gfc-sfp28',
    '128gfc-sfp28',
    'infiniband-sdr',
    'infiniband-ddr',
    'infiniband-qdr',
    'infiniband-fdr10',
    'infiniband-fdr',
    'infiniband-edr',
    'infiniband-hdr',
    'infiniband-ndr',
    'infiniband-xdr',
    't1',
    'e1',
    't3',
    'e3',
    'cisco-stackwise',
    'cisco-stackwise-plus',
    'cisco-flexstack',
    'cisco-flexstack-plus',
    'juniper-vcp',
    'extreme-summitstack',
    'extreme-summitstack-128',
    'extreme-summitstack-256',
    'extreme-summitstack-512',
    'other',
  ]),
  untagged_vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritableDeviceInterfaceSchema = v.InferOutput<typeof WritableDeviceInterfaceSchema>

export const WritableDeviceTypeSchema = v.object({
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  front_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_full_depth: v.optional(
    v.pipe(v.boolean(), v.description('Device consumes both front and rear rack faces')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  manufacturer: v.pipe(v.number(), v.integer()),
  model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  part_number: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Discrete part number (optional)'),
    ),
  ),
  rear_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  subdevice_role: v.optional(
    v.pipe(
      v.picklist(['parent', 'child']),
      v.description(
        'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
      ),
    ),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  u_height: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
})

export type WritableDeviceTypeSchema = v.InferOutput<typeof WritableDeviceTypeSchema>

export const WritableDeviceWithConfigContextSchema = v.object({
  asset_tag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('A unique tag used to identify this device'),
    ),
  ),
  cluster: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  comments: v.optional(v.string()),
  config_context: v.optional(
    v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
  ),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  device_role: v.pipe(v.number(), v.integer()),
  device_type: v.pipe(v.number(), v.integer()),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  face: v.optional(v.picklist(['front', 'rear'])),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  local_context_data: v.optional(v.nullable(v.string())),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(64)))),
  parent_device: v.optional(NestedDeviceSchema),
  platform: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  position: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('The lowest-numbered unit occupied by the device'),
    ),
  ),
  primary_ip: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  primary_ip4: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  primary_ip6: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  rack: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  site: v.pipe(v.number(), v.integer()),
  status: v.optional(
    v.picklist([
      'offline',
      'active',
      'planned',
      'staged',
      'failed',
      'inventory',
      'decommissioning',
    ]),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  vc_position: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
  ),
  vc_priority: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
  ),
  virtual_chassis: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritableDeviceWithConfigContextSchema = v.InferOutput<
  typeof WritableDeviceWithConfigContextSchema
>

export const WritableExportTemplateSchema = v.object({
  content_type: v.string(),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  file_extension: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(15)),
      v.description('Extension to append to the rendered filename'),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  mime_type: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Defaults to <code>text/plain</code>'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  template_code: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
    ),
  ),
  template_language: v.optional(v.picklist(['django', 'jinja2'])),
})

export type WritableExportTemplateSchema = v.InferOutput<typeof WritableExportTemplateSchema>

export const WritableFrontPortSchema = v.object({
  cable: v.optional(NestedCableSchema),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  rear_port: v.pipe(v.number(), v.integer()),
  rear_port_position: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)), 1),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.picklist([
    '8p8c',
    '110-punch',
    'bnc',
    'mrj21',
    'fc',
    'lc',
    'lc-apc',
    'lsh',
    'lsh-apc',
    'mpo',
    'mtrj',
    'sc',
    'sc-apc',
    'st',
  ]),
})

export type WritableFrontPortSchema = v.InferOutput<typeof WritableFrontPortSchema>

export const WritableFrontPortTemplateSchema = v.object({
  device_type: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  rear_port: v.pipe(v.number(), v.integer()),
  rear_port_position: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)), 1),
  type: v.picklist([
    '8p8c',
    '110-punch',
    'bnc',
    'mrj21',
    'fc',
    'lc',
    'lc-apc',
    'lsh',
    'lsh-apc',
    'mpo',
    'mtrj',
    'sc',
    'sc-apc',
    'st',
  ]),
})

export type WritableFrontPortTemplateSchema = v.InferOutput<typeof WritableFrontPortTemplateSchema>

export const WritableIPAddressSchema = v.object({
  address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  dns_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9A-Za-z._-]+$/), v.maxCodePoints(255)),
      v.description('Hostname or FQDN (not case-sensitive)'),
    ),
  ),
  family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  interface: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  nat_inside: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The IP for which this address is the "outside" IP'),
    ),
  ),
  nat_outside: v.pipe(v.number(), v.integer()),
  role: v.optional(
    v.pipe(
      v.picklist(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp']),
      v.description('The functional role of this IP'),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'reserved', 'deprecated', 'dhcp']),
      v.description('The operational status of this IP'),
    ),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritableIPAddressSchema = v.InferOutput<typeof WritableIPAddressSchema>

export const WritableInterfaceTemplateSchema = v.object({
  device_type: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  mgmt_only: v.optional(v.boolean()),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  type: v.picklist([
    'virtual',
    'lag',
    '100base-tx',
    '1000base-t',
    '2.5gbase-t',
    '5gbase-t',
    '10gbase-t',
    '10gbase-cx4',
    '1000base-x-gbic',
    '1000base-x-sfp',
    '10gbase-x-sfpp',
    '10gbase-x-xfp',
    '10gbase-x-xenpak',
    '10gbase-x-x2',
    '25gbase-x-sfp28',
    '40gbase-x-qsfpp',
    '50gbase-x-sfp28',
    '100gbase-x-cfp',
    '100gbase-x-cfp2',
    '200gbase-x-cfp2',
    '100gbase-x-cfp4',
    '100gbase-x-cpak',
    '100gbase-x-qsfp28',
    '200gbase-x-qsfp56',
    '400gbase-x-qsfpdd',
    '400gbase-x-osfp',
    'ieee802.11a',
    'ieee802.11g',
    'ieee802.11n',
    'ieee802.11ac',
    'ieee802.11ad',
    'ieee802.11ax',
    'gsm',
    'cdma',
    'lte',
    'sonet-oc3',
    'sonet-oc12',
    'sonet-oc48',
    'sonet-oc192',
    'sonet-oc768',
    'sonet-oc1920',
    'sonet-oc3840',
    '1gfc-sfp',
    '2gfc-sfp',
    '4gfc-sfp',
    '8gfc-sfpp',
    '16gfc-sfpp',
    '32gfc-sfp28',
    '128gfc-sfp28',
    'infiniband-sdr',
    'infiniband-ddr',
    'infiniband-qdr',
    'infiniband-fdr10',
    'infiniband-fdr',
    'infiniband-edr',
    'infiniband-hdr',
    'infiniband-ndr',
    'infiniband-xdr',
    't1',
    'e1',
    't3',
    'e3',
    'cisco-stackwise',
    'cisco-stackwise-plus',
    'cisco-flexstack',
    'cisco-flexstack-plus',
    'juniper-vcp',
    'extreme-summitstack',
    'extreme-summitstack-128',
    'extreme-summitstack-256',
    'extreme-summitstack-512',
    'other',
  ]),
})

export type WritableInterfaceTemplateSchema = v.InferOutput<typeof WritableInterfaceTemplateSchema>

export const WritableInventoryItemSchema = v.object({
  asset_tag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('A unique tag used to identify this item'),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  discovered: v.optional(
    v.pipe(v.boolean(), v.description('This item was automatically discovered')),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  manufacturer: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  part_id: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Manufacturer-assigned part identifier'),
    ),
  ),
  serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type WritableInventoryItemSchema = v.InferOutput<typeof WritableInventoryItemSchema>

export const WritablePlatformSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  manufacturer: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Optionally limit this platform to devices of a certain manufacturer'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  napalm_args: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Additional arguments to pass when initiating the NAPALM driver (JSON format)'),
    ),
  ),
  napalm_driver: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('The name of the NAPALM driver to use when interacting with devices'),
    ),
  ),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type WritablePlatformSchema = v.InferOutput<typeof WritablePlatformSchema>

export const WritablePowerFeedSchema = v.object({
  amperage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  max_utilization: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Maximum permissible draw (percentage)'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  phase: v.optional(v.picklist(['single-phase', 'three-phase'])),
  power_panel: v.pipe(v.number(), v.integer()),
  rack: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  status: v.optional(v.picklist(['offline', 'active', 'planned', 'failed'])),
  supply: v.optional(v.picklist(['ac', 'dc'])),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(v.picklist(['primary', 'redundant'])),
  voltage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-32768), v.maxValue(32767))),
})

export type WritablePowerFeedSchema = v.InferOutput<typeof WritablePowerFeedSchema>

export const WritablePowerOutletSchema = v.object({
  cable: v.optional(NestedCableSchema),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  feed_leg: v.optional(
    v.pipe(v.picklist(['A', 'B', 'C']), v.description('Phase (for three-phase feeds)')),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  power_port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(
    v.pipe(
      v.picklist([
        'iec-60320-c5',
        'iec-60320-c7',
        'iec-60320-c13',
        'iec-60320-c15',
        'iec-60320-c19',
        'iec-60309-p-n-e-4h',
        'iec-60309-p-n-e-6h',
        'iec-60309-p-n-e-9h',
        'iec-60309-2p-e-4h',
        'iec-60309-2p-e-6h',
        'iec-60309-2p-e-9h',
        'iec-60309-3p-e-4h',
        'iec-60309-3p-e-6h',
        'iec-60309-3p-e-9h',
        'iec-60309-3p-n-e-4h',
        'iec-60309-3p-n-e-6h',
        'iec-60309-3p-n-e-9h',
        'nema-1-15r',
        'nema-5-15r',
        'nema-5-20r',
        'nema-5-30r',
        'nema-5-50r',
        'nema-6-15r',
        'nema-6-20r',
        'nema-6-30r',
        'nema-6-50r',
        'nema-10-30r',
        'nema-10-50r',
        'nema-14-20r',
        'nema-14-30r',
        'nema-14-50r',
        'nema-14-60r',
        'nema-l1-15r',
        'nema-l5-15r',
        'nema-l5-20r',
        'nema-l5-30r',
        'nema-l5-50r',
        'nema-l6-15r',
        'nema-l6-20r',
        'nema-l6-30r',
        'nema-l6-50r',
        'nema-l10-30r',
        'nema-l14-20r',
        'nema-l14-30r',
        'nema-l14-50r',
        'nema-l14-60r',
        'nema-l21-20r',
        'nema-l21-30r',
        'CS6360C',
        'CS6364C',
        'CS8164C',
        'CS8264C',
        'CS8364C',
        'CS8464C',
        'ita-e',
        'ita-f',
        'ita-g',
        'ita-h',
        'ita-i',
        'ita-j',
        'ita-k',
        'ita-l',
        'ita-m',
        'ita-n',
        'ita-o',
        'hdot-cx',
      ]),
      v.description('Physical port type'),
    ),
  ),
})

export type WritablePowerOutletSchema = v.InferOutput<typeof WritablePowerOutletSchema>

export const WritablePowerOutletTemplateSchema = v.object({
  device_type: v.pipe(v.number(), v.integer()),
  feed_leg: v.optional(
    v.pipe(v.picklist(['A', 'B', 'C']), v.description('Phase (for three-phase feeds)')),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  power_port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  type: v.optional(
    v.picklist([
      'iec-60320-c5',
      'iec-60320-c7',
      'iec-60320-c13',
      'iec-60320-c15',
      'iec-60320-c19',
      'iec-60309-p-n-e-4h',
      'iec-60309-p-n-e-6h',
      'iec-60309-p-n-e-9h',
      'iec-60309-2p-e-4h',
      'iec-60309-2p-e-6h',
      'iec-60309-2p-e-9h',
      'iec-60309-3p-e-4h',
      'iec-60309-3p-e-6h',
      'iec-60309-3p-e-9h',
      'iec-60309-3p-n-e-4h',
      'iec-60309-3p-n-e-6h',
      'iec-60309-3p-n-e-9h',
      'nema-1-15r',
      'nema-5-15r',
      'nema-5-20r',
      'nema-5-30r',
      'nema-5-50r',
      'nema-6-15r',
      'nema-6-20r',
      'nema-6-30r',
      'nema-6-50r',
      'nema-10-30r',
      'nema-10-50r',
      'nema-14-20r',
      'nema-14-30r',
      'nema-14-50r',
      'nema-14-60r',
      'nema-l1-15r',
      'nema-l5-15r',
      'nema-l5-20r',
      'nema-l5-30r',
      'nema-l5-50r',
      'nema-l6-15r',
      'nema-l6-20r',
      'nema-l6-30r',
      'nema-l6-50r',
      'nema-l10-30r',
      'nema-l14-20r',
      'nema-l14-30r',
      'nema-l14-50r',
      'nema-l14-60r',
      'nema-l21-20r',
      'nema-l21-30r',
      'CS6360C',
      'CS6364C',
      'CS8164C',
      'CS8264C',
      'CS8364C',
      'CS8464C',
      'ita-e',
      'ita-f',
      'ita-g',
      'ita-h',
      'ita-i',
      'ita-j',
      'ita-k',
      'ita-l',
      'ita-m',
      'ita-n',
      'ita-o',
      'hdot-cx',
    ]),
  ),
})

export type WritablePowerOutletTemplateSchema = v.InferOutput<
  typeof WritablePowerOutletTemplateSchema
>

export const WritablePowerPanelSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  powerfeed_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  rack_group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  site: v.pipe(v.number(), v.integer()),
})

export type WritablePowerPanelSchema = v.InferOutput<typeof WritablePowerPanelSchema>

export const WritablePowerPortSchema = v.object({
  allocated_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Allocated power draw (watts)'),
    ),
  ),
  cable: v.optional(NestedCableSchema),
  connected_endpoint: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('\nReturn the appropriate serializer for the type of connected object.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  maximum_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Maximum power draw (watts)'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.optional(
    v.pipe(
      v.picklist([
        'iec-60320-c6',
        'iec-60320-c8',
        'iec-60320-c14',
        'iec-60320-c16',
        'iec-60320-c20',
        'iec-60309-p-n-e-4h',
        'iec-60309-p-n-e-6h',
        'iec-60309-p-n-e-9h',
        'iec-60309-2p-e-4h',
        'iec-60309-2p-e-6h',
        'iec-60309-2p-e-9h',
        'iec-60309-3p-e-4h',
        'iec-60309-3p-e-6h',
        'iec-60309-3p-e-9h',
        'iec-60309-3p-n-e-4h',
        'iec-60309-3p-n-e-6h',
        'iec-60309-3p-n-e-9h',
        'nema-1-15p',
        'nema-5-15p',
        'nema-5-20p',
        'nema-5-30p',
        'nema-5-50p',
        'nema-6-15p',
        'nema-6-20p',
        'nema-6-30p',
        'nema-6-50p',
        'nema-10-30p',
        'nema-10-50p',
        'nema-14-20p',
        'nema-14-30p',
        'nema-14-50p',
        'nema-14-60p',
        'nema-l1-15p',
        'nema-l5-15p',
        'nema-l5-20p',
        'nema-l5-30p',
        'nema-l5-50p',
        'nema-l6-15p',
        'nema-l6-20p',
        'nema-l6-30p',
        'nema-l6-50p',
        'nema-l10-30p',
        'nema-l14-20p',
        'nema-l14-30p',
        'nema-l14-50p',
        'nema-l14-60p',
        'nema-l21-20p',
        'nema-l21-30p',
        'cs6361c',
        'cs6365c',
        'cs8165c',
        'cs8265c',
        'cs8365c',
        'cs8465c',
        'ita-e',
        'ita-f',
        'ita-ef',
        'ita-g',
        'ita-h',
        'ita-i',
        'ita-j',
        'ita-k',
        'ita-l',
        'ita-m',
        'ita-n',
        'ita-o',
      ]),
      v.description('Physical port type'),
    ),
  ),
})

export type WritablePowerPortSchema = v.InferOutput<typeof WritablePowerPortSchema>

export const WritablePowerPortTemplateSchema = v.object({
  allocated_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Allocated power draw (watts)'),
    ),
  ),
  device_type: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  maximum_draw: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
      v.description('Maximum power draw (watts)'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  type: v.optional(
    v.picklist([
      'iec-60320-c6',
      'iec-60320-c8',
      'iec-60320-c14',
      'iec-60320-c16',
      'iec-60320-c20',
      'iec-60309-p-n-e-4h',
      'iec-60309-p-n-e-6h',
      'iec-60309-p-n-e-9h',
      'iec-60309-2p-e-4h',
      'iec-60309-2p-e-6h',
      'iec-60309-2p-e-9h',
      'iec-60309-3p-e-4h',
      'iec-60309-3p-e-6h',
      'iec-60309-3p-e-9h',
      'iec-60309-3p-n-e-4h',
      'iec-60309-3p-n-e-6h',
      'iec-60309-3p-n-e-9h',
      'nema-1-15p',
      'nema-5-15p',
      'nema-5-20p',
      'nema-5-30p',
      'nema-5-50p',
      'nema-6-15p',
      'nema-6-20p',
      'nema-6-30p',
      'nema-6-50p',
      'nema-10-30p',
      'nema-10-50p',
      'nema-14-20p',
      'nema-14-30p',
      'nema-14-50p',
      'nema-14-60p',
      'nema-l1-15p',
      'nema-l5-15p',
      'nema-l5-20p',
      'nema-l5-30p',
      'nema-l5-50p',
      'nema-l6-15p',
      'nema-l6-20p',
      'nema-l6-30p',
      'nema-l6-50p',
      'nema-l10-30p',
      'nema-l14-20p',
      'nema-l14-30p',
      'nema-l14-50p',
      'nema-l14-60p',
      'nema-l21-20p',
      'nema-l21-30p',
      'cs6361c',
      'cs6365c',
      'cs8165c',
      'cs8265c',
      'cs8365c',
      'cs8465c',
      'ita-e',
      'ita-f',
      'ita-ef',
      'ita-g',
      'ita-h',
      'ita-i',
      'ita-j',
      'ita-k',
      'ita-l',
      'ita-m',
      'ita-n',
      'ita-o',
    ]),
  ),
})

export type WritablePowerPortTemplateSchema = v.InferOutput<typeof WritablePowerPortTemplateSchema>

export const WritablePrefixSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_pool: v.optional(
    v.pipe(v.boolean(), v.description('All IP addresses within this prefix are considered usable')),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  prefix: v.pipe(v.string(), v.description('IPv4 or IPv6 network with mask')),
  role: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The primary function of this prefix'),
    ),
  ),
  site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  status: v.optional(
    v.pipe(
      v.picklist(['container', 'active', 'reserved', 'deprecated']),
      v.description('Operational status of this prefix'),
    ),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritablePrefixSchema = v.InferOutput<typeof WritablePrefixSchema>

export const WritableRackSchema = v.object({
  asset_tag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('A unique tag used to identify this rack'),
    ),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  desc_units: v.optional(v.pipe(v.boolean(), v.description('Units are numbered top-to-bottom'))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  facility_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('Locally-assigned identifier'),
    ),
  ),
  group: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Assigned group')),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  outer_depth: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description('Outer dimension of rack (depth)'),
    ),
  ),
  outer_unit: v.optional(v.picklist(['mm', 'in'])),
  outer_width: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description('Outer dimension of rack (width)'),
    ),
  ),
  powerfeed_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  role: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Functional role')),
  ),
  serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  site: v.pipe(v.number(), v.integer()),
  status: v.optional(v.picklist(['reserved', 'available', 'planned', 'active', 'deprecated'])),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  type: v.optional(
    v.picklist(['2-post-frame', '4-post-frame', '4-post-cabinet', 'wall-frame', 'wall-cabinet']),
  ),
  u_height: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Height in rack units'),
    ),
  ),
  width: v.optional(
    v.pipe(
      v.union([v.literal(10), v.literal(19), v.literal(21), v.literal(23)]),
      v.description('Rail-to-rail width'),
    ),
  ),
})

export type WritableRackSchema = v.InferOutput<typeof WritableRackSchema>

export const WritableRackGroupSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  site: v.pipe(v.number(), v.integer()),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type WritableRackGroupSchema = v.InferOutput<typeof WritableRackGroupSchema>

export const WritableRackReservationSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rack: v.pipe(v.number(), v.integer()),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  units: v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
  user: v.pipe(v.number(), v.integer()),
})

export type WritableRackReservationSchema = v.InferOutput<typeof WritableRackReservationSchema>

export const WritableRearPortSchema = v.object({
  cable: v.optional(NestedCableSchema),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64))),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.picklist([
    '8p8c',
    '110-punch',
    'bnc',
    'mrj21',
    'fc',
    'lc',
    'lc-apc',
    'lsh',
    'lsh-apc',
    'mpo',
    'mtrj',
    'sc',
    'sc-apc',
    'st',
  ]),
})

export type WritableRearPortSchema = v.InferOutput<typeof WritableRearPortSchema>

export const WritableRearPortTemplateSchema = v.object({
  device_type: v.pipe(v.number(), v.integer()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64))),
  type: v.picklist([
    '8p8c',
    '110-punch',
    'bnc',
    'mrj21',
    'fc',
    'lc',
    'lc-apc',
    'lsh',
    'lsh-apc',
    'mpo',
    'mtrj',
    'sc',
    'sc-apc',
    'st',
  ]),
})

export type WritableRearPortTemplateSchema = v.InferOutput<typeof WritableRearPortTemplateSchema>

export const WritableRegionSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  site_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type WritableRegionSchema = v.InferOutput<typeof WritableRegionSchema>

export const WritableSecretSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  device: v.pipe(v.number(), v.integer()),
  hash: v.optional(v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  plaintext: v.pipe(v.string(), v.minCodePoints(1)),
  role: v.pipe(v.number(), v.integer()),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type WritableSecretSchema = v.InferOutput<typeof WritableSecretSchema>

export const WritableServiceSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  ipaddresses: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
  port: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
  protocol: v.picklist(['tcp', 'udp']),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  virtual_machine: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritableServiceSchema = v.InferOutput<typeof WritableServiceSchema>

export const WritableSiteSchema = v.object({
  asn: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295))),
      v.description('32-bit autonomous system number'),
    ),
  ),
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  comments: v.optional(v.string()),
  contact_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
  contact_name: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
  contact_phone: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  facility: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Local facility ID or description'),
    ),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  latitude: v.optional(v.pipe(v.nullable(v.string()), v.description('GPS coordinate (latitude)'))),
  longitude: v.optional(
    v.pipe(v.nullable(v.string()), v.description('GPS coordinate (longitude)')),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  physical_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  region: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  shipping_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  status: v.optional(v.picklist(['active', 'planned', 'retired'])),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  time_zone: v.optional(v.string()),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type WritableSiteSchema = v.InferOutput<typeof WritableSiteSchema>

export const WritableTenantSchema = v.object({
  circuit_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  cluster_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  comments: v.optional(v.string()),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  device_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  ipaddress_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rack_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  site_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  virtualmachine_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  vrf_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type WritableTenantSchema = v.InferOutput<typeof WritableTenantSchema>

export const WritableTenantGroupSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  tenant_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type WritableTenantGroupSchema = v.InferOutput<typeof WritableTenantGroupSchema>

export const WritableVLANSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  status: v.optional(v.picklist(['active', 'reserved', 'deprecated'])),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  vid: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
})

export type WritableVLANSchema = v.InferOutput<typeof WritableVLANSchema>

export const WritableVLANGroupSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  vlan_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type WritableVLANGroupSchema = v.InferOutput<typeof WritableVLANGroupSchema>

export const WritableVRFSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  enforce_unique: v.optional(
    v.pipe(v.boolean(), v.description('Prevent duplicate prefixes/IP addresses within this VRF')),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  ipaddress_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  prefix_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  rd: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(21))),
      v.description('Unique route distinguisher (as defined in RFC 4364)'),
    ),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritableVRFSchema = v.InferOutput<typeof WritableVRFSchema>

export const WritableVirtualChassisSchema = v.object({
  domain: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  master: v.pipe(v.number(), v.integer()),
  member_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type WritableVirtualChassisSchema = v.InferOutput<typeof WritableVirtualChassisSchema>

export const WritableVirtualMachineInterfaceSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  enabled: v.optional(v.boolean()),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  mac_address: v.optional(v.nullable(v.string())),
  mode: v.optional(v.picklist(['access', 'tagged', 'tagged-all'])),
  mtu: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536)))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  tagged_vlans: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  type: v.picklist([
    'virtual',
    'lag',
    '100base-tx',
    '1000base-t',
    '2.5gbase-t',
    '5gbase-t',
    '10gbase-t',
    '10gbase-cx4',
    '1000base-x-gbic',
    '1000base-x-sfp',
    '10gbase-x-sfpp',
    '10gbase-x-xfp',
    '10gbase-x-xenpak',
    '10gbase-x-x2',
    '25gbase-x-sfp28',
    '40gbase-x-qsfpp',
    '50gbase-x-sfp28',
    '100gbase-x-cfp',
    '100gbase-x-cfp2',
    '200gbase-x-cfp2',
    '100gbase-x-cfp4',
    '100gbase-x-cpak',
    '100gbase-x-qsfp28',
    '200gbase-x-qsfp56',
    '400gbase-x-qsfpdd',
    '400gbase-x-osfp',
    'ieee802.11a',
    'ieee802.11g',
    'ieee802.11n',
    'ieee802.11ac',
    'ieee802.11ad',
    'ieee802.11ax',
    'gsm',
    'cdma',
    'lte',
    'sonet-oc3',
    'sonet-oc12',
    'sonet-oc48',
    'sonet-oc192',
    'sonet-oc768',
    'sonet-oc1920',
    'sonet-oc3840',
    '1gfc-sfp',
    '2gfc-sfp',
    '4gfc-sfp',
    '8gfc-sfpp',
    '16gfc-sfpp',
    '32gfc-sfp28',
    '128gfc-sfp28',
    'infiniband-sdr',
    'infiniband-ddr',
    'infiniband-qdr',
    'infiniband-fdr10',
    'infiniband-fdr',
    'infiniband-edr',
    'infiniband-hdr',
    'infiniband-ndr',
    'infiniband-xdr',
    't1',
    'e1',
    't3',
    'e3',
    'cisco-stackwise',
    'cisco-stackwise-plus',
    'cisco-flexstack',
    'cisco-flexstack-plus',
    'juniper-vcp',
    'extreme-summitstack',
    'extreme-summitstack-128',
    'extreme-summitstack-256',
    'extreme-summitstack-512',
    'other',
  ]),
  untagged_vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  virtual_machine: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type WritableVirtualMachineInterfaceSchema = v.InferOutput<
  typeof WritableVirtualMachineInterfaceSchema
>

export const WritableVirtualMachineWithConfigContextSchema = v.object({
  cluster: v.pipe(v.number(), v.integer()),
  comments: v.optional(v.string()),
  config_context: v.optional(
    v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
  ),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  custom_fields: v.optional(v.object({}), {}),
  disk: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  local_context_data: v.optional(v.nullable(v.string())),
  memory: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  platform: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  primary_ip: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  primary_ip4: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  primary_ip6: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  site: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  status: v.optional(
    v.picklist(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning']),
  ),
  tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
  tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  vcpus: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)))),
})

export type WritableVirtualMachineWithConfigContextSchema = v.InferOutput<
  typeof WritableVirtualMachineWithConfigContextSchema
>
