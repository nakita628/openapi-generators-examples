import * as v from 'valibot'

export const JobACLSchema = v.partial(
  v.object({ Group: v.string(), JobID: v.string(), Namespace: v.string(), Task: v.string() }),
)

export type JobACLSchema = v.InferOutput<typeof JobACLSchema>

export const ACLPolicySchema = v.partial(
  v.object({
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Description: v.string(),
    JobACL: JobACLSchema,
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Name: v.string(),
    Rules: v.string(),
  }),
)

export type ACLPolicySchema = v.InferOutput<typeof ACLPolicySchema>

export const ACLPolicyListStubSchema = v.partial(
  v.object({
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Description: v.string(),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Name: v.string(),
  }),
)

export type ACLPolicyListStubSchema = v.InferOutput<typeof ACLPolicyListStubSchema>

export const ACLTokenRoleLinkSchema = v.partial(v.object({ ID: v.string(), Name: v.string() }))

export type ACLTokenRoleLinkSchema = v.InferOutput<typeof ACLTokenRoleLinkSchema>

export const ACLTokenSchema = v.partial(
  v.object({
    AccessorID: v.string(),
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    CreateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    ExpirationTTL: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ExpirationTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Global: v.boolean(),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Name: v.string(),
    Policies: v.array(v.string()),
    Roles: v.array(ACLTokenRoleLinkSchema),
    SecretID: v.string(),
    Type: v.string(),
  }),
)

export type ACLTokenSchema = v.InferOutput<typeof ACLTokenSchema>

export const ACLTokenListStubSchema = v.partial(
  v.object({
    AccessorID: v.string(),
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    CreateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Global: v.boolean(),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Name: v.string(),
    Policies: v.array(v.string()),
    Roles: v.array(ACLTokenRoleLinkSchema),
    Type: v.string(),
    expiration_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ACLTokenListStubSchema = v.InferOutput<typeof ACLTokenListStubSchema>

export const AffinitySchema = v.partial(
  v.object({
    LTarget: v.string(),
    Operand: v.string(),
    RTarget: v.string(),
    Weight: v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(127)),
  }),
)

export type AffinitySchema = v.InferOutput<typeof AffinitySchema>

export const AllocDeploymentStatusSchema = v.partial(
  v.object({
    Canary: v.boolean(),
    Healthy: v.boolean(),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type AllocDeploymentStatusSchema = v.InferOutput<typeof AllocDeploymentStatusSchema>

export const AllocStopResponseSchema = v.partial(
  v.object({
    EvalID: v.string(),
    Index: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
  }),
)

export type AllocStopResponseSchema = v.InferOutput<typeof AllocStopResponseSchema>

export const AllocatedCpuResourcesSchema = v.partial(
  v.object({
    CpuShares: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type AllocatedCpuResourcesSchema = v.InferOutput<typeof AllocatedCpuResourcesSchema>

export const AllocatedDeviceResourceSchema = v.partial(
  v.object({
    DeviceIDs: v.array(v.string()),
    Name: v.string(),
    Type: v.string(),
    Vendor: v.string(),
  }),
)

export type AllocatedDeviceResourceSchema = v.InferOutput<typeof AllocatedDeviceResourceSchema>

export const AllocatedMemoryResourcesSchema = v.partial(
  v.object({
    MemoryMB: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    MemoryMaxMB: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type AllocatedMemoryResourcesSchema = v.InferOutput<typeof AllocatedMemoryResourcesSchema>

export const DNSConfigSchema = v.partial(
  v.object({
    Options: v.array(v.string()),
    Searches: v.array(v.string()),
    Servers: v.array(v.string()),
  }),
)

export type DNSConfigSchema = v.InferOutput<typeof DNSConfigSchema>

export const PortSchema = v.partial(
  v.object({
    HostNetwork: v.string(),
    Label: v.string(),
    To: v.pipe(v.number(), v.integer()),
    Value: v.pipe(v.number(), v.integer()),
  }),
)

export type PortSchema = v.InferOutput<typeof PortSchema>

export const NetworkResourceSchema = v.partial(
  v.object({
    CIDR: v.string(),
    DNS: DNSConfigSchema,
    Device: v.string(),
    DynamicPorts: v.array(PortSchema),
    Hostname: v.string(),
    IP: v.string(),
    MBits: v.pipe(v.number(), v.integer()),
    Mode: v.string(),
    ReservedPorts: v.array(PortSchema),
  }),
)

export type NetworkResourceSchema = v.InferOutput<typeof NetworkResourceSchema>

export const PortMappingSchema = v.partial(
  v.object({
    HostIP: v.string(),
    Label: v.string(),
    To: v.pipe(v.number(), v.integer()),
    Value: v.pipe(v.number(), v.integer()),
  }),
)

export type PortMappingSchema = v.InferOutput<typeof PortMappingSchema>

export const AllocatedSharedResourcesSchema = v.partial(
  v.object({
    DiskMB: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Networks: v.array(NetworkResourceSchema),
    Ports: v.array(PortMappingSchema),
  }),
)

export type AllocatedSharedResourcesSchema = v.InferOutput<typeof AllocatedSharedResourcesSchema>

export const AllocatedTaskResourcesSchema = v.partial(
  v.object({
    Cpu: AllocatedCpuResourcesSchema,
    Devices: v.array(AllocatedDeviceResourceSchema),
    Memory: AllocatedMemoryResourcesSchema,
    Networks: v.array(NetworkResourceSchema),
  }),
)

export type AllocatedTaskResourcesSchema = v.InferOutput<typeof AllocatedTaskResourcesSchema>

export const AllocatedResourcesSchema = v.partial(
  v.object({
    Shared: AllocatedSharedResourcesSchema,
    Tasks: v.record(v.string(), AllocatedTaskResourcesSchema),
  }),
)

export type AllocatedResourcesSchema = v.InferOutput<typeof AllocatedResourcesSchema>

export const DesiredTransitionSchema = v.partial(
  v.object({ Migrate: v.boolean(), Reschedule: v.boolean() }),
)

export type DesiredTransitionSchema = v.InferOutput<typeof DesiredTransitionSchema>

export const ConstraintSchema = v.partial(
  v.object({ LTarget: v.string(), Operand: v.string(), RTarget: v.string() }),
)

export type ConstraintSchema = v.InferOutput<typeof ConstraintSchema>

export const MigrateStrategySchema = v.partial(
  v.object({
    HealthCheck: v.string(),
    HealthyDeadline: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    MaxParallel: v.pipe(v.number(), v.integer()),
    MinHealthyTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type MigrateStrategySchema = v.InferOutput<typeof MigrateStrategySchema>

export const MultiregionRegionSchema = v.partial(
  v.object({
    Count: v.pipe(v.number(), v.integer()),
    Datacenters: v.array(v.string()),
    Meta: v.record(v.string(), v.string()),
    Name: v.string(),
  }),
)

export type MultiregionRegionSchema = v.InferOutput<typeof MultiregionRegionSchema>

export const MultiregionStrategySchema = v.partial(
  v.object({ MaxParallel: v.pipe(v.number(), v.integer()), OnFailure: v.string() }),
)

export type MultiregionStrategySchema = v.InferOutput<typeof MultiregionStrategySchema>

export const MultiregionSchema = v.partial(
  v.object({ Regions: v.array(MultiregionRegionSchema), Strategy: MultiregionStrategySchema }),
)

export type MultiregionSchema = v.InferOutput<typeof MultiregionSchema>

export const ParameterizedJobConfigSchema = v.partial(
  v.object({
    MetaOptional: v.array(v.string()),
    MetaRequired: v.array(v.string()),
    Payload: v.string(),
  }),
)

export type ParameterizedJobConfigSchema = v.InferOutput<typeof ParameterizedJobConfigSchema>

export const PeriodicConfigSchema = v.partial(
  v.object({
    Enabled: v.boolean(),
    ProhibitOverlap: v.boolean(),
    Spec: v.string(),
    SpecType: v.string(),
    TimeZone: v.string(),
  }),
)

export type PeriodicConfigSchema = v.InferOutput<typeof PeriodicConfigSchema>

export const ReschedulePolicySchema = v.partial(
  v.object({
    Attempts: v.pipe(v.number(), v.integer()),
    Delay: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    DelayFunction: v.string(),
    Interval: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    MaxDelay: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Unlimited: v.boolean(),
  }),
)

export type ReschedulePolicySchema = v.InferOutput<typeof ReschedulePolicySchema>

export const SpreadTargetSchema = v.partial(
  v.object({
    Percent: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
    Value: v.string(),
  }),
)

export type SpreadTargetSchema = v.InferOutput<typeof SpreadTargetSchema>

export const SpreadSchema = v.partial(
  v.object({
    Attribute: v.string(),
    SpreadTarget: v.array(SpreadTargetSchema),
    Weight: v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(127)),
  }),
)

export type SpreadSchema = v.InferOutput<typeof SpreadSchema>

export const ConsulSchema = v.partial(v.object({ Namespace: v.string() }))

export type ConsulSchema = v.InferOutput<typeof ConsulSchema>

export const EphemeralDiskSchema = v.partial(
  v.object({ Migrate: v.boolean(), SizeMB: v.pipe(v.number(), v.integer()), Sticky: v.boolean() }),
)

export type EphemeralDiskSchema = v.InferOutput<typeof EphemeralDiskSchema>

export const RestartPolicySchema = v.partial(
  v.object({
    Attempts: v.pipe(v.number(), v.integer()),
    Delay: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Interval: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Mode: v.string(),
  }),
)

export type RestartPolicySchema = v.InferOutput<typeof RestartPolicySchema>

export const ScalingPolicySchema = v.partial(
  v.object({
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Enabled: v.boolean(),
    ID: v.string(),
    Max: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Min: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Namespace: v.string(),
    Policy: v.record(v.string(), v.any()),
    Target: v.record(v.string(), v.string()),
    Type: v.string(),
  }),
)

export type ScalingPolicySchema = v.InferOutput<typeof ScalingPolicySchema>

export const CheckRestartSchema = v.partial(
  v.object({
    Grace: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    IgnoreWarnings: v.boolean(),
    Limit: v.pipe(v.number(), v.integer()),
  }),
)

export type CheckRestartSchema = v.InferOutput<typeof CheckRestartSchema>

export const ServiceCheckSchema = v.partial(
  v.object({
    AddressMode: v.string(),
    Advertise: v.string(),
    Args: v.array(v.string()),
    Body: v.string(),
    CheckRestart: CheckRestartSchema,
    Command: v.string(),
    Expose: v.boolean(),
    FailuresBeforeCritical: v.pipe(v.number(), v.integer()),
    GRPCService: v.string(),
    GRPCUseTLS: v.boolean(),
    Header: v.record(v.string(), v.array(v.string())),
    InitialStatus: v.string(),
    Interval: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Method: v.string(),
    Name: v.string(),
    OnUpdate: v.string(),
    Path: v.string(),
    PortLabel: v.string(),
    Protocol: v.string(),
    SuccessBeforePassing: v.pipe(v.number(), v.integer()),
    TLSSkipVerify: v.boolean(),
    TaskName: v.string(),
    Timeout: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Type: v.string(),
  }),
)

export type ServiceCheckSchema = v.InferOutput<typeof ServiceCheckSchema>

export const ConsulIngressServiceSchema = v.partial(
  v.object({ Hosts: v.array(v.string()), Name: v.string() }),
)

export type ConsulIngressServiceSchema = v.InferOutput<typeof ConsulIngressServiceSchema>

export const ConsulIngressListenerSchema = v.partial(
  v.object({
    Port: v.pipe(v.number(), v.integer()),
    Protocol: v.string(),
    Services: v.array(ConsulIngressServiceSchema),
  }),
)

export type ConsulIngressListenerSchema = v.InferOutput<typeof ConsulIngressListenerSchema>

export const ConsulGatewayTLSConfigSchema = v.partial(
  v.object({
    CipherSuites: v.array(v.string()),
    Enabled: v.boolean(),
    TLSMaxVersion: v.string(),
    TLSMinVersion: v.string(),
  }),
)

export type ConsulGatewayTLSConfigSchema = v.InferOutput<typeof ConsulGatewayTLSConfigSchema>

export const ConsulIngressConfigEntrySchema = v.partial(
  v.object({ Listeners: v.array(ConsulIngressListenerSchema), TLS: ConsulGatewayTLSConfigSchema }),
)

export type ConsulIngressConfigEntrySchema = v.InferOutput<typeof ConsulIngressConfigEntrySchema>

export const ConsulGatewayBindAddressSchema = v.partial(
  v.object({ Address: v.string(), Name: v.string(), Port: v.pipe(v.number(), v.integer()) }),
)

export type ConsulGatewayBindAddressSchema = v.InferOutput<typeof ConsulGatewayBindAddressSchema>

export const ConsulGatewayProxySchema = v.partial(
  v.object({
    Config: v.record(v.string(), v.any()),
    ConnectTimeout: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    EnvoyDNSDiscoveryType: v.string(),
    EnvoyGatewayBindAddresses: v.record(v.string(), ConsulGatewayBindAddressSchema),
    EnvoyGatewayBindTaggedAddresses: v.boolean(),
    EnvoyGatewayNoDefaultBind: v.boolean(),
  }),
)

export type ConsulGatewayProxySchema = v.InferOutput<typeof ConsulGatewayProxySchema>

export const ConsulLinkedServiceSchema = v.partial(
  v.object({
    CAFile: v.string(),
    CertFile: v.string(),
    KeyFile: v.string(),
    Name: v.string(),
    SNI: v.string(),
  }),
)

export type ConsulLinkedServiceSchema = v.InferOutput<typeof ConsulLinkedServiceSchema>

export const ConsulTerminatingConfigEntrySchema = v.partial(
  v.object({ Services: v.array(ConsulLinkedServiceSchema) }),
)

export type ConsulTerminatingConfigEntrySchema = v.InferOutput<
  typeof ConsulTerminatingConfigEntrySchema
>

export const ConsulGatewaySchema = v.partial(
  v.object({
    Ingress: ConsulIngressConfigEntrySchema,
    Mesh: v.any(),
    Proxy: ConsulGatewayProxySchema,
    Terminating: ConsulTerminatingConfigEntrySchema,
  }),
)

export type ConsulGatewaySchema = v.InferOutput<typeof ConsulGatewaySchema>

export const ConsulExposePathSchema = v.partial(
  v.object({
    ListenerPort: v.string(),
    LocalPathPort: v.pipe(v.number(), v.integer()),
    Path: v.string(),
    Protocol: v.string(),
  }),
)

export type ConsulExposePathSchema = v.InferOutput<typeof ConsulExposePathSchema>

export const ConsulExposeConfigSchema = v.partial(
  v.object({ Path: v.array(ConsulExposePathSchema) }),
)

export type ConsulExposeConfigSchema = v.InferOutput<typeof ConsulExposeConfigSchema>

export const ConsulMeshGatewaySchema = v.partial(v.object({ Mode: v.string() }))

export type ConsulMeshGatewaySchema = v.InferOutput<typeof ConsulMeshGatewaySchema>

export const ConsulUpstreamSchema = v.partial(
  v.object({
    Datacenter: v.string(),
    DestinationName: v.string(),
    DestinationNamespace: v.string(),
    LocalBindAddress: v.string(),
    LocalBindPort: v.pipe(v.number(), v.integer()),
    MeshGateway: ConsulMeshGatewaySchema,
  }),
)

export type ConsulUpstreamSchema = v.InferOutput<typeof ConsulUpstreamSchema>

export const ConsulProxySchema = v.partial(
  v.object({
    Config: v.record(v.string(), v.any()),
    ExposeConfig: ConsulExposeConfigSchema,
    LocalServiceAddress: v.string(),
    LocalServicePort: v.pipe(v.number(), v.integer()),
    Upstreams: v.array(ConsulUpstreamSchema),
  }),
)

export type ConsulProxySchema = v.InferOutput<typeof ConsulProxySchema>

export const ConsulSidecarServiceSchema = v.partial(
  v.object({
    DisableDefaultTCPCheck: v.boolean(),
    Port: v.string(),
    Proxy: ConsulProxySchema,
    Tags: v.array(v.string()),
  }),
)

export type ConsulSidecarServiceSchema = v.InferOutput<typeof ConsulSidecarServiceSchema>

export const LogConfigSchema = v.partial(
  v.object({
    MaxFileSizeMB: v.pipe(v.number(), v.integer()),
    MaxFiles: v.pipe(v.number(), v.integer()),
  }),
)

export type LogConfigSchema = v.InferOutput<typeof LogConfigSchema>

export const RequestedDeviceSchema = v.partial(
  v.object({
    Affinities: v.array(AffinitySchema),
    Constraints: v.array(ConstraintSchema),
    Count: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Name: v.string(),
  }),
)

export type RequestedDeviceSchema = v.InferOutput<typeof RequestedDeviceSchema>

export const ResourcesSchema = v.partial(
  v.object({
    CPU: v.pipe(v.number(), v.integer()),
    Cores: v.pipe(v.number(), v.integer()),
    Devices: v.array(RequestedDeviceSchema),
    DiskMB: v.pipe(v.number(), v.integer()),
    IOPS: v.pipe(v.number(), v.integer()),
    MemoryMB: v.pipe(v.number(), v.integer()),
    MemoryMaxMB: v.pipe(v.number(), v.integer()),
    Networks: v.array(NetworkResourceSchema),
  }),
)

export type ResourcesSchema = v.InferOutput<typeof ResourcesSchema>

export const SidecarTaskSchema = v.partial(
  v.object({
    Config: v.record(v.string(), v.any()),
    Driver: v.string(),
    Env: v.record(v.string(), v.string()),
    KillSignal: v.string(),
    KillTimeout: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    LogConfig: LogConfigSchema,
    Meta: v.record(v.string(), v.string()),
    Name: v.string(),
    Resources: ResourcesSchema,
    ShutdownDelay: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    User: v.string(),
  }),
)

export type SidecarTaskSchema = v.InferOutput<typeof SidecarTaskSchema>

export const ConsulConnectSchema = v.partial(
  v.object({
    Gateway: ConsulGatewaySchema,
    Native: v.boolean(),
    SidecarService: ConsulSidecarServiceSchema,
    SidecarTask: SidecarTaskSchema,
  }),
)

export type ConsulConnectSchema = v.InferOutput<typeof ConsulConnectSchema>

export const ServiceSchema = v.partial(
  v.object({
    Address: v.string(),
    AddressMode: v.string(),
    CanaryMeta: v.record(v.string(), v.string()),
    CanaryTags: v.array(v.string()),
    CheckRestart: CheckRestartSchema,
    Checks: v.array(ServiceCheckSchema),
    Connect: ConsulConnectSchema,
    EnableTagOverride: v.boolean(),
    Meta: v.record(v.string(), v.string()),
    Name: v.string(),
    OnUpdate: v.string(),
    PortLabel: v.string(),
    Provider: v.string(),
    TaggedAddresses: v.record(v.string(), v.string()),
    Tags: v.array(v.string()),
    TaskName: v.string(),
  }),
)

export type ServiceSchema = v.InferOutput<typeof ServiceSchema>

export const TaskArtifactSchema = v.partial(
  v.object({
    GetterHeaders: v.record(v.string(), v.string()),
    GetterMode: v.string(),
    GetterOptions: v.record(v.string(), v.string()),
    GetterSource: v.string(),
    RelativeDest: v.string(),
  }),
)

export type TaskArtifactSchema = v.InferOutput<typeof TaskArtifactSchema>

export const TaskCSIPluginConfigSchema = v.partial(
  v.object({
    HealthTimeout: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ID: v.string(),
    MountDir: v.string(),
    StagePublishBaseDir: v.string(),
    Type: v.string(),
  }),
)

export type TaskCSIPluginConfigSchema = v.InferOutput<typeof TaskCSIPluginConfigSchema>

export const DispatchPayloadConfigSchema = v.partial(v.object({ File: v.string() }))

export type DispatchPayloadConfigSchema = v.InferOutput<typeof DispatchPayloadConfigSchema>

export const TaskLifecycleSchema = v.partial(v.object({ Hook: v.string(), Sidecar: v.boolean() }))

export type TaskLifecycleSchema = v.InferOutput<typeof TaskLifecycleSchema>

export const ChangeScriptSchema = v.partial(
  v.object({
    Args: v.array(v.string()),
    Command: v.string(),
    FailOnError: v.boolean(),
    Timeout: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ChangeScriptSchema = v.InferOutput<typeof ChangeScriptSchema>

export const WaitConfigSchema = v.partial(
  v.object({
    Max: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Min: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type WaitConfigSchema = v.InferOutput<typeof WaitConfigSchema>

export const TemplateSchema = v.partial(
  v.object({
    ChangeMode: v.string(),
    ChangeScript: ChangeScriptSchema,
    ChangeSignal: v.string(),
    DestPath: v.string(),
    EmbeddedTmpl: v.string(),
    Envvars: v.boolean(),
    Gid: v.pipe(v.number(), v.integer()),
    LeftDelim: v.string(),
    Perms: v.string(),
    RightDelim: v.string(),
    SourcePath: v.string(),
    Splay: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Uid: v.pipe(v.number(), v.integer()),
    VaultGrace: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Wait: WaitConfigSchema,
  }),
)

export type TemplateSchema = v.InferOutput<typeof TemplateSchema>

export const VaultSchema = v.partial(
  v.object({
    ChangeMode: v.string(),
    ChangeSignal: v.string(),
    Env: v.boolean(),
    Namespace: v.string(),
    Policies: v.array(v.string()),
  }),
)

export type VaultSchema = v.InferOutput<typeof VaultSchema>

export const VolumeMountSchema = v.partial(
  v.object({
    Destination: v.string(),
    PropagationMode: v.string(),
    ReadOnly: v.boolean(),
    Volume: v.string(),
  }),
)

export type VolumeMountSchema = v.InferOutput<typeof VolumeMountSchema>

export const TaskSchema = v.partial(
  v.object({
    Affinities: v.array(AffinitySchema),
    Artifacts: v.array(TaskArtifactSchema),
    CSIPluginConfig: TaskCSIPluginConfigSchema,
    Config: v.record(v.string(), v.any()),
    Constraints: v.array(ConstraintSchema),
    DispatchPayload: DispatchPayloadConfigSchema,
    Driver: v.string(),
    Env: v.record(v.string(), v.string()),
    KillSignal: v.string(),
    KillTimeout: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Kind: v.string(),
    Leader: v.boolean(),
    Lifecycle: TaskLifecycleSchema,
    LogConfig: LogConfigSchema,
    Meta: v.record(v.string(), v.string()),
    Name: v.string(),
    Resources: ResourcesSchema,
    RestartPolicy: RestartPolicySchema,
    ScalingPolicies: v.array(ScalingPolicySchema),
    Services: v.array(ServiceSchema),
    ShutdownDelay: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Templates: v.array(TemplateSchema),
    User: v.string(),
    Vault: VaultSchema,
    VolumeMounts: v.array(VolumeMountSchema),
  }),
)

export type TaskSchema = v.InferOutput<typeof TaskSchema>

export const UpdateStrategySchema = v.partial(
  v.object({
    AutoPromote: v.boolean(),
    AutoRevert: v.boolean(),
    Canary: v.pipe(v.number(), v.integer()),
    HealthCheck: v.string(),
    HealthyDeadline: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    MaxParallel: v.pipe(v.number(), v.integer()),
    MinHealthyTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ProgressDeadline: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Stagger: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type UpdateStrategySchema = v.InferOutput<typeof UpdateStrategySchema>

export const CSIMountOptionsSchema = v.partial(
  v.object({ FSType: v.string(), MountFlags: v.array(v.string()) }),
)

export type CSIMountOptionsSchema = v.InferOutput<typeof CSIMountOptionsSchema>

export const VolumeRequestSchema = v.partial(
  v.object({
    AccessMode: v.string(),
    AttachmentMode: v.string(),
    MountOptions: CSIMountOptionsSchema,
    Name: v.string(),
    PerAlloc: v.boolean(),
    ReadOnly: v.boolean(),
    Source: v.string(),
    Type: v.string(),
  }),
)

export type VolumeRequestSchema = v.InferOutput<typeof VolumeRequestSchema>

export const TaskGroupSchema = v.partial(
  v.object({
    Affinities: v.array(AffinitySchema),
    Constraints: v.array(ConstraintSchema),
    Consul: ConsulSchema,
    Count: v.pipe(v.number(), v.integer()),
    EphemeralDisk: EphemeralDiskSchema,
    MaxClientDisconnect: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Meta: v.record(v.string(), v.string()),
    Migrate: MigrateStrategySchema,
    Name: v.string(),
    Networks: v.array(NetworkResourceSchema),
    ReschedulePolicy: ReschedulePolicySchema,
    RestartPolicy: RestartPolicySchema,
    Scaling: ScalingPolicySchema,
    Services: v.array(ServiceSchema),
    ShutdownDelay: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Spreads: v.array(SpreadSchema),
    StopAfterClientDisconnect: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Tasks: v.array(TaskSchema),
    Update: UpdateStrategySchema,
    Volumes: v.record(v.string(), VolumeRequestSchema),
  }),
)

export type TaskGroupSchema = v.InferOutput<typeof TaskGroupSchema>

export const JobSchema = v.partial(
  v.object({
    Affinities: v.array(AffinitySchema),
    AllAtOnce: v.boolean(),
    Constraints: v.array(ConstraintSchema),
    ConsulNamespace: v.string(),
    ConsulToken: v.string(),
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Datacenters: v.array(v.string()),
    DispatchIdempotencyToken: v.string(),
    Dispatched: v.boolean(),
    ID: v.string(),
    JobModifyIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    Meta: v.record(v.string(), v.string()),
    Migrate: MigrateStrategySchema,
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Multiregion: MultiregionSchema,
    Name: v.string(),
    Namespace: v.string(),
    NomadTokenID: v.string(),
    ParameterizedJob: ParameterizedJobConfigSchema,
    ParentID: v.string(),
    Payload: v.string(),
    Periodic: PeriodicConfigSchema,
    Priority: v.pipe(v.number(), v.integer()),
    Region: v.string(),
    Reschedule: ReschedulePolicySchema,
    Spreads: v.array(SpreadSchema),
    Stable: v.boolean(),
    Status: v.string(),
    StatusDescription: v.string(),
    Stop: v.boolean(),
    SubmitTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    TaskGroups: v.array(TaskGroupSchema),
    Type: v.string(),
    Update: UpdateStrategySchema,
    VaultNamespace: v.string(),
    VaultToken: v.string(),
    Version: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
  }),
)

export type JobSchema = v.InferOutput<typeof JobSchema>

export const NodeScoreMetaSchema = v.partial(
  v.object({ NodeID: v.string(), NormScore: v.number(), Scores: v.record(v.string(), v.number()) }),
)

export type NodeScoreMetaSchema = v.InferOutput<typeof NodeScoreMetaSchema>

export const AllocationMetricSchema = v.partial(
  v.object({
    AllocationTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ClassExhausted: v.record(v.string(), v.pipe(v.number(), v.integer())),
    ClassFiltered: v.record(v.string(), v.pipe(v.number(), v.integer())),
    CoalescedFailures: v.pipe(v.number(), v.integer()),
    ConstraintFiltered: v.record(v.string(), v.pipe(v.number(), v.integer())),
    DimensionExhausted: v.record(v.string(), v.pipe(v.number(), v.integer())),
    NodesAvailable: v.record(v.string(), v.pipe(v.number(), v.integer())),
    NodesEvaluated: v.pipe(v.number(), v.integer()),
    NodesExhausted: v.pipe(v.number(), v.integer()),
    NodesFiltered: v.pipe(v.number(), v.integer()),
    QuotaExhausted: v.array(v.string()),
    ResourcesExhausted: v.record(v.string(), ResourcesSchema),
    ScoreMetaData: v.array(NodeScoreMetaSchema),
    Scores: v.record(v.string(), v.number()),
  }),
)

export type AllocationMetricSchema = v.InferOutput<typeof AllocationMetricSchema>

export const RescheduleEventSchema = v.partial(
  v.object({
    PrevAllocID: v.string(),
    PrevNodeID: v.string(),
    RescheduleTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type RescheduleEventSchema = v.InferOutput<typeof RescheduleEventSchema>

export const RescheduleTrackerSchema = v.partial(
  v.object({ Events: v.array(RescheduleEventSchema) }),
)

export type RescheduleTrackerSchema = v.InferOutput<typeof RescheduleTrackerSchema>

export const TaskEventSchema = v.partial(
  v.object({
    Details: v.record(v.string(), v.string()),
    DiskLimit: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    DiskSize: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    DisplayMessage: v.string(),
    DownloadError: v.string(),
    DriverError: v.string(),
    DriverMessage: v.string(),
    ExitCode: v.pipe(v.number(), v.integer()),
    FailedSibling: v.string(),
    FailsTask: v.boolean(),
    GenericSource: v.string(),
    KillError: v.string(),
    KillReason: v.string(),
    KillTimeout: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Message: v.string(),
    RestartReason: v.string(),
    SetupError: v.string(),
    Signal: v.pipe(v.number(), v.integer()),
    StartDelay: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    TaskSignal: v.string(),
    TaskSignalReason: v.string(),
    Time: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Type: v.string(),
    ValidationError: v.string(),
    VaultError: v.string(),
  }),
)

export type TaskEventSchema = v.InferOutput<typeof TaskEventSchema>

export const TaskHandleSchema = v.partial(
  v.object({ DriverState: v.string(), Version: v.pipe(v.number(), v.integer()) }),
)

export type TaskHandleSchema = v.InferOutput<typeof TaskHandleSchema>

export const TaskStateSchema = v.partial(
  v.object({
    Events: v.array(TaskEventSchema),
    Failed: v.boolean(),
    FinishedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    LastRestart: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Restarts: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    StartedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    State: v.string(),
    TaskHandle: TaskHandleSchema,
  }),
)

export type TaskStateSchema = v.InferOutput<typeof TaskStateSchema>

export const AllocationSchema = v.partial(
  v.object({
    AllocModifyIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    AllocatedResources: AllocatedResourcesSchema,
    ClientDescription: v.string(),
    ClientStatus: v.string(),
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    CreateTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    DeploymentID: v.string(),
    DeploymentStatus: AllocDeploymentStatusSchema,
    DesiredDescription: v.string(),
    DesiredStatus: v.string(),
    DesiredTransition: DesiredTransitionSchema,
    EvalID: v.string(),
    FollowupEvalID: v.string(),
    ID: v.string(),
    Job: JobSchema,
    JobID: v.string(),
    Metrics: AllocationMetricSchema,
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    ModifyTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Name: v.string(),
    Namespace: v.string(),
    NextAllocation: v.string(),
    NodeID: v.string(),
    NodeName: v.string(),
    PreemptedAllocations: v.array(v.string()),
    PreemptedByAllocation: v.string(),
    PreviousAllocation: v.string(),
    RescheduleTracker: RescheduleTrackerSchema,
    Resources: ResourcesSchema,
    Services: v.record(v.string(), v.string()),
    TaskGroup: v.string(),
    TaskResources: v.record(v.string(), ResourcesSchema),
    TaskStates: v.record(v.string(), TaskStateSchema),
  }),
)

export type AllocationSchema = v.InferOutput<typeof AllocationSchema>

export const AllocationListStubSchema = v.partial(
  v.object({
    AllocatedResources: AllocatedResourcesSchema,
    ClientDescription: v.string(),
    ClientStatus: v.string(),
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    CreateTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    DeploymentStatus: AllocDeploymentStatusSchema,
    DesiredDescription: v.string(),
    DesiredStatus: v.string(),
    EvalID: v.string(),
    FollowupEvalID: v.string(),
    ID: v.string(),
    JobID: v.string(),
    JobType: v.string(),
    JobVersion: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    ModifyTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Name: v.string(),
    Namespace: v.string(),
    NodeID: v.string(),
    NodeName: v.string(),
    PreemptedAllocations: v.array(v.string()),
    PreemptedByAllocation: v.string(),
    RescheduleTracker: RescheduleTrackerSchema,
    TaskGroup: v.string(),
    TaskStates: v.record(v.string(), TaskStateSchema),
  }),
)

export type AllocationListStubSchema = v.InferOutput<typeof AllocationListStubSchema>

export const AttributeSchema = v.partial(
  v.object({
    Bool: v.boolean(),
    Float: v.number(),
    Int: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    String: v.string(),
    Unit: v.string(),
  }),
)

export type AttributeSchema = v.InferOutput<typeof AttributeSchema>

export const AutopilotConfigurationSchema = v.partial(
  v.object({
    CleanupDeadServers: v.boolean(),
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    DisableUpgradeMigration: v.boolean(),
    EnableCustomUpgrades: v.boolean(),
    EnableRedundancyZones: v.boolean(),
    LastContactThreshold: v.string(),
    MaxTrailingLogs: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    MinQuorum: v.pipe(v.number(), v.integer(), v.minValue(0)),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    ServerStabilizationTime: v.string(),
  }),
)

export type AutopilotConfigurationSchema = v.InferOutput<typeof AutopilotConfigurationSchema>

export const CSIControllerInfoSchema = v.partial(
  v.object({
    SupportsAttachDetach: v.boolean(),
    SupportsClone: v.boolean(),
    SupportsCondition: v.boolean(),
    SupportsCreateDelete: v.boolean(),
    SupportsCreateDeleteSnapshot: v.boolean(),
    SupportsExpand: v.boolean(),
    SupportsGet: v.boolean(),
    SupportsGetCapacity: v.boolean(),
    SupportsListSnapshots: v.boolean(),
    SupportsListVolumes: v.boolean(),
    SupportsListVolumesAttachedNodes: v.boolean(),
    SupportsReadOnlyAttach: v.boolean(),
  }),
)

export type CSIControllerInfoSchema = v.InferOutput<typeof CSIControllerInfoSchema>

export const CSITopologySchema = v.partial(v.object({ Segments: v.record(v.string(), v.string()) }))

export type CSITopologySchema = v.InferOutput<typeof CSITopologySchema>

export const CSINodeInfoSchema = v.partial(
  v.object({
    AccessibleTopology: CSITopologySchema,
    ID: v.string(),
    MaxVolumes: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    RequiresNodeStageVolume: v.boolean(),
    SupportsCondition: v.boolean(),
    SupportsExpand: v.boolean(),
    SupportsStats: v.boolean(),
  }),
)

export type CSINodeInfoSchema = v.InferOutput<typeof CSINodeInfoSchema>

export const CSIInfoSchema = v.partial(
  v.object({
    AllocID: v.string(),
    ControllerInfo: CSIControllerInfoSchema,
    HealthDescription: v.string(),
    Healthy: v.boolean(),
    NodeInfo: CSINodeInfoSchema,
    PluginID: v.string(),
    RequiresControllerPlugin: v.boolean(),
    RequiresTopologies: v.boolean(),
    UpdateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type CSIInfoSchema = v.InferOutput<typeof CSIInfoSchema>

export const CSIPluginSchema = v.partial(
  v.object({
    Allocations: v.array(AllocationListStubSchema),
    ControllerRequired: v.boolean(),
    Controllers: v.record(v.string(), CSIInfoSchema),
    ControllersExpected: v.pipe(v.number(), v.integer()),
    ControllersHealthy: v.pipe(v.number(), v.integer()),
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    ID: v.string(),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Nodes: v.record(v.string(), CSIInfoSchema),
    NodesExpected: v.pipe(v.number(), v.integer()),
    NodesHealthy: v.pipe(v.number(), v.integer()),
    Provider: v.string(),
    Version: v.string(),
  }),
)

export type CSIPluginSchema = v.InferOutput<typeof CSIPluginSchema>

export const CSIPluginListStubSchema = v.partial(
  v.object({
    ControllerRequired: v.boolean(),
    ControllersExpected: v.pipe(v.number(), v.integer()),
    ControllersHealthy: v.pipe(v.number(), v.integer()),
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    ID: v.string(),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    NodesExpected: v.pipe(v.number(), v.integer()),
    NodesHealthy: v.pipe(v.number(), v.integer()),
    Provider: v.string(),
  }),
)

export type CSIPluginListStubSchema = v.InferOutput<typeof CSIPluginListStubSchema>

export const CSIPluginTypeSchema = v.string()

export type CSIPluginTypeSchema = v.InferOutput<typeof CSIPluginTypeSchema>

export const CSISecretsSchema = v.record(v.string(), v.string())

export type CSISecretsSchema = v.InferOutput<typeof CSISecretsSchema>

export const CSISnapshotSchema = v.partial(
  v.object({
    CreateTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ExternalSourceVolumeID: v.string(),
    ID: v.string(),
    IsReady: v.boolean(),
    Name: v.string(),
    Parameters: v.record(v.string(), v.string()),
    PluginID: v.string(),
    Secrets: CSISecretsSchema,
    SizeBytes: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    SourceVolumeID: v.string(),
  }),
)

export type CSISnapshotSchema = v.InferOutput<typeof CSISnapshotSchema>

export const CSISnapshotCreateRequestSchema = v.partial(
  v.object({
    Namespace: v.string(),
    Region: v.string(),
    SecretID: v.string(),
    Snapshots: v.array(CSISnapshotSchema),
  }),
)

export type CSISnapshotCreateRequestSchema = v.InferOutput<typeof CSISnapshotCreateRequestSchema>

export const CSISnapshotCreateResponseSchema = v.partial(
  v.object({
    KnownLeader: v.boolean(),
    LastContact: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    NextToken: v.string(),
    RequestTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Snapshots: v.array(CSISnapshotSchema),
  }),
)

export type CSISnapshotCreateResponseSchema = v.InferOutput<typeof CSISnapshotCreateResponseSchema>

export const CSISnapshotListResponseSchema = v.partial(
  v.object({
    KnownLeader: v.boolean(),
    LastContact: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    NextToken: v.string(),
    RequestTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Snapshots: v.array(CSISnapshotSchema),
  }),
)

export type CSISnapshotListResponseSchema = v.InferOutput<typeof CSISnapshotListResponseSchema>

export const CSITopologyRequestSchema = v.partial(
  v.object({ Preferred: v.array(CSITopologySchema), Required: v.array(CSITopologySchema) }),
)

export type CSITopologyRequestSchema = v.InferOutput<typeof CSITopologyRequestSchema>

export const CSIVolumeCapabilitySchema = v.partial(
  v.object({ AccessMode: v.string(), AttachmentMode: v.string() }),
)

export type CSIVolumeCapabilitySchema = v.InferOutput<typeof CSIVolumeCapabilitySchema>

export const CSIVolumeSchema = v.partial(
  v.object({
    AccessMode: v.string(),
    Allocations: v.array(AllocationListStubSchema),
    AttachmentMode: v.string(),
    Capacity: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    CloneID: v.string(),
    Context: v.record(v.string(), v.string()),
    ControllerRequired: v.boolean(),
    ControllersExpected: v.pipe(v.number(), v.integer()),
    ControllersHealthy: v.pipe(v.number(), v.integer()),
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    ExternalID: v.string(),
    ID: v.string(),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    MountOptions: CSIMountOptionsSchema,
    Name: v.string(),
    Namespace: v.string(),
    NodesExpected: v.pipe(v.number(), v.integer()),
    NodesHealthy: v.pipe(v.number(), v.integer()),
    Parameters: v.record(v.string(), v.string()),
    PluginID: v.string(),
    Provider: v.string(),
    ProviderVersion: v.string(),
    ReadAllocs: v.record(v.string(), AllocationSchema),
    RequestedCapabilities: v.array(CSIVolumeCapabilitySchema),
    RequestedCapacityMax: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    RequestedCapacityMin: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    RequestedTopologies: CSITopologyRequestSchema,
    ResourceExhausted: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schedulable: v.boolean(),
    Secrets: CSISecretsSchema,
    SnapshotID: v.string(),
    Topologies: v.array(CSITopologySchema),
    WriteAllocs: v.record(v.string(), AllocationSchema),
  }),
)

export type CSIVolumeSchema = v.InferOutput<typeof CSIVolumeSchema>

export const CSIVolumeAccessModeSchema = v.string()

export type CSIVolumeAccessModeSchema = v.InferOutput<typeof CSIVolumeAccessModeSchema>

export const CSIVolumeAttachmentModeSchema = v.string()

export type CSIVolumeAttachmentModeSchema = v.InferOutput<typeof CSIVolumeAttachmentModeSchema>

export const CSIVolumeCreateRequestSchema = v.partial(
  v.object({
    Namespace: v.string(),
    Region: v.string(),
    SecretID: v.string(),
    Volumes: v.array(CSIVolumeSchema),
  }),
)

export type CSIVolumeCreateRequestSchema = v.InferOutput<typeof CSIVolumeCreateRequestSchema>

export const CSIVolumeExternalStubSchema = v.partial(
  v.object({
    CapacityBytes: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    CloneID: v.string(),
    ExternalID: v.string(),
    IsAbnormal: v.boolean(),
    PublishedExternalNodeIDs: v.array(v.string()),
    SnapshotID: v.string(),
    Status: v.string(),
    VolumeContext: v.record(v.string(), v.string()),
  }),
)

export type CSIVolumeExternalStubSchema = v.InferOutput<typeof CSIVolumeExternalStubSchema>

export const CSIVolumeListExternalResponseSchema = v.partial(
  v.object({ NextToken: v.string(), Volumes: v.array(CSIVolumeExternalStubSchema) }),
)

export type CSIVolumeListExternalResponseSchema = v.InferOutput<
  typeof CSIVolumeListExternalResponseSchema
>

export const CSIVolumeListStubSchema = v.partial(
  v.object({
    AccessMode: v.string(),
    AttachmentMode: v.string(),
    ControllerRequired: v.boolean(),
    ControllersExpected: v.pipe(v.number(), v.integer()),
    ControllersHealthy: v.pipe(v.number(), v.integer()),
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    CurrentReaders: v.pipe(v.number(), v.integer()),
    CurrentWriters: v.pipe(v.number(), v.integer()),
    ExternalID: v.string(),
    ID: v.string(),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Name: v.string(),
    Namespace: v.string(),
    NodesExpected: v.pipe(v.number(), v.integer()),
    NodesHealthy: v.pipe(v.number(), v.integer()),
    PluginID: v.string(),
    Provider: v.string(),
    ResourceExhausted: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schedulable: v.boolean(),
    Topologies: v.array(CSITopologySchema),
  }),
)

export type CSIVolumeListStubSchema = v.InferOutput<typeof CSIVolumeListStubSchema>

export const CSIVolumeRegisterRequestSchema = v.partial(
  v.object({
    Namespace: v.string(),
    Region: v.string(),
    SecretID: v.string(),
    Volumes: v.array(CSIVolumeSchema),
  }),
)

export type CSIVolumeRegisterRequestSchema = v.InferOutput<typeof CSIVolumeRegisterRequestSchema>

export const ConsulMeshConfigEntrySchema = v.any()

export type ConsulMeshConfigEntrySchema = v.InferOutput<typeof ConsulMeshConfigEntrySchema>

export const ContextSchema = v.string()

export type ContextSchema = v.InferOutput<typeof ContextSchema>

export const DeploymentStateSchema = v.partial(
  v.object({
    AutoRevert: v.boolean(),
    DesiredCanaries: v.pipe(v.number(), v.integer()),
    DesiredTotal: v.pipe(v.number(), v.integer()),
    HealthyAllocs: v.pipe(v.number(), v.integer()),
    PlacedAllocs: v.pipe(v.number(), v.integer()),
    PlacedCanaries: v.array(v.string()),
    ProgressDeadline: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Promoted: v.boolean(),
    RequireProgressBy: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    UnhealthyAllocs: v.pipe(v.number(), v.integer()),
  }),
)

export type DeploymentStateSchema = v.InferOutput<typeof DeploymentStateSchema>

export const DeploymentSchema = v.partial(
  v.object({
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    ID: v.string(),
    IsMultiregion: v.boolean(),
    JobCreateIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    JobID: v.string(),
    JobModifyIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    JobSpecModifyIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    JobVersion: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Namespace: v.string(),
    Status: v.string(),
    StatusDescription: v.string(),
    TaskGroups: v.record(v.string(), DeploymentStateSchema),
  }),
)

export type DeploymentSchema = v.InferOutput<typeof DeploymentSchema>

export const DeploymentAllocHealthRequestSchema = v.partial(
  v.object({
    DeploymentID: v.string(),
    HealthyAllocationIDs: v.array(v.string()),
    Namespace: v.string(),
    Region: v.string(),
    SecretID: v.string(),
    UnhealthyAllocationIDs: v.array(v.string()),
  }),
)

export type DeploymentAllocHealthRequestSchema = v.InferOutput<
  typeof DeploymentAllocHealthRequestSchema
>

export const DeploymentPauseRequestSchema = v.partial(
  v.object({
    DeploymentID: v.string(),
    Namespace: v.string(),
    Pause: v.boolean(),
    Region: v.string(),
    SecretID: v.string(),
  }),
)

export type DeploymentPauseRequestSchema = v.InferOutput<typeof DeploymentPauseRequestSchema>

export const DeploymentPromoteRequestSchema = v.partial(
  v.object({
    All: v.boolean(),
    DeploymentID: v.string(),
    Groups: v.array(v.string()),
    Namespace: v.string(),
    Region: v.string(),
    SecretID: v.string(),
  }),
)

export type DeploymentPromoteRequestSchema = v.InferOutput<typeof DeploymentPromoteRequestSchema>

export const DeploymentUnblockRequestSchema = v.partial(
  v.object({
    DeploymentID: v.string(),
    Namespace: v.string(),
    Region: v.string(),
    SecretID: v.string(),
  }),
)

export type DeploymentUnblockRequestSchema = v.InferOutput<typeof DeploymentUnblockRequestSchema>

export const DeploymentUpdateResponseSchema = v.partial(
  v.object({
    DeploymentModifyIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    EvalCreateIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    EvalID: v.string(),
    LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    RequestTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    RevertedJobVersion: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
  }),
)

export type DeploymentUpdateResponseSchema = v.InferOutput<typeof DeploymentUpdateResponseSchema>

export const DesiredUpdatesSchema = v.partial(
  v.object({
    Canary: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    DestructiveUpdate: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    Ignore: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    InPlaceUpdate: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Migrate: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Place: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Preemptions: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Stop: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
  }),
)

export type DesiredUpdatesSchema = v.InferOutput<typeof DesiredUpdatesSchema>

export const DrainMetadataSchema = v.partial(
  v.object({
    AccessorID: v.string(),
    Meta: v.record(v.string(), v.string()),
    StartedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Status: v.string(),
    UpdatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type DrainMetadataSchema = v.InferOutput<typeof DrainMetadataSchema>

export const DrainSpecSchema = v.partial(
  v.object({
    Deadline: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    IgnoreSystemJobs: v.boolean(),
  }),
)

export type DrainSpecSchema = v.InferOutput<typeof DrainSpecSchema>

export const DrainStatusSchema = v.string()

export type DrainStatusSchema = v.InferOutput<typeof DrainStatusSchema>

export const DrainStrategySchema = v.partial(
  v.object({
    Deadline: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ForceDeadline: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    IgnoreSystemJobs: v.boolean(),
    StartedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type DrainStrategySchema = v.InferOutput<typeof DrainStrategySchema>

export const DriverInfoSchema = v.partial(
  v.object({
    Attributes: v.record(v.string(), v.string()),
    Detected: v.boolean(),
    HealthDescription: v.string(),
    Healthy: v.boolean(),
    UpdateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type DriverInfoSchema = v.InferOutput<typeof DriverInfoSchema>

export const DurationSchema = v.pipe(
  v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)

export type DurationSchema = v.InferOutput<typeof DurationSchema>

export const EvalOptionsSchema = v.partial(v.object({ ForceReschedule: v.boolean() }))

export type EvalOptionsSchema = v.InferOutput<typeof EvalOptionsSchema>

export const EvaluationStubSchema = v.partial(
  v.object({
    BlockedEval: v.string(),
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    CreateTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    DeploymentID: v.string(),
    ID: v.string(),
    JobID: v.string(),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    ModifyTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Namespace: v.string(),
    NextEval: v.string(),
    NodeID: v.string(),
    PreviousEval: v.string(),
    Priority: v.pipe(v.number(), v.integer()),
    Status: v.string(),
    StatusDescription: v.string(),
    TriggeredBy: v.string(),
    Type: v.string(),
    WaitUntil: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type EvaluationStubSchema = v.InferOutput<typeof EvaluationStubSchema>

export const EvaluationSchema = v.partial(
  v.object({
    AnnotatePlan: v.boolean(),
    BlockedEval: v.string(),
    ClassEligibility: v.record(v.string(), v.boolean()),
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    CreateTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    DeploymentID: v.string(),
    EscapedComputedClass: v.boolean(),
    FailedTGAllocs: v.record(v.string(), AllocationMetricSchema),
    ID: v.string(),
    JobID: v.string(),
    JobModifyIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    ModifyTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Namespace: v.string(),
    NextEval: v.string(),
    NodeID: v.string(),
    NodeModifyIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    PreviousEval: v.string(),
    Priority: v.pipe(v.number(), v.integer()),
    QueuedAllocations: v.record(v.string(), v.pipe(v.number(), v.integer())),
    QuotaLimitReached: v.string(),
    RelatedEvals: v.array(EvaluationStubSchema),
    SnapshotIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Status: v.string(),
    StatusDescription: v.string(),
    TriggeredBy: v.string(),
    Type: v.string(),
    Wait: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    WaitUntil: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type EvaluationSchema = v.InferOutput<typeof EvaluationSchema>

export const FieldDiffSchema = v.partial(
  v.object({
    Annotations: v.array(v.string()),
    Name: v.string(),
    New: v.string(),
    Old: v.string(),
    Type: v.string(),
  }),
)

export type FieldDiffSchema = v.InferOutput<typeof FieldDiffSchema>

export const FuzzyMatchSchema = v.partial(v.object({ ID: v.string(), Scope: v.array(v.string()) }))

export type FuzzyMatchSchema = v.InferOutput<typeof FuzzyMatchSchema>

export const FuzzySearchRequestSchema = v.partial(
  v.object({
    AllowStale: v.boolean(),
    AuthToken: v.string(),
    Context: v.string(),
    Filter: v.string(),
    Headers: v.record(v.string(), v.string()),
    Namespace: v.string(),
    NextToken: v.string(),
    Params: v.record(v.string(), v.string()),
    PerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Prefix: v.string(),
    Region: v.string(),
    Reverse: v.boolean(),
    Text: v.string(),
    WaitIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    WaitTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type FuzzySearchRequestSchema = v.InferOutput<typeof FuzzySearchRequestSchema>

export const FuzzySearchResponseSchema = v.partial(
  v.object({
    KnownLeader: v.boolean(),
    LastContact: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Matches: v.record(v.string(), v.array(FuzzyMatchSchema)),
    NextToken: v.string(),
    RequestTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Truncations: v.record(v.string(), v.boolean()),
  }),
)

export type FuzzySearchResponseSchema = v.InferOutput<typeof FuzzySearchResponseSchema>

export const GaugeValueSchema = v.partial(
  v.object({
    Labels: v.record(v.string(), v.string()),
    Name: v.string(),
    Value: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type GaugeValueSchema = v.InferOutput<typeof GaugeValueSchema>

export const HostNetworkInfoSchema = v.partial(
  v.object({
    CIDR: v.string(),
    Interface: v.string(),
    Name: v.string(),
    ReservedPorts: v.string(),
  }),
)

export type HostNetworkInfoSchema = v.InferOutput<typeof HostNetworkInfoSchema>

export const HostVolumeInfoSchema = v.partial(v.object({ Path: v.string(), ReadOnly: v.boolean() }))

export type HostVolumeInfoSchema = v.InferOutput<typeof HostVolumeInfoSchema>

export const JobChildrenSummarySchema = v.partial(
  v.object({
    Dead: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Pending: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Running: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type JobChildrenSummarySchema = v.InferOutput<typeof JobChildrenSummarySchema>

export const JobDeregisterResponseSchema = v.partial(
  v.object({
    EvalCreateIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    EvalID: v.string(),
    JobModifyIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    KnownLeader: v.boolean(),
    LastContact: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    NextToken: v.string(),
    RequestTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type JobDeregisterResponseSchema = v.InferOutput<typeof JobDeregisterResponseSchema>

type ObjectDiffType = {
  Fields?: v.InferOutput<typeof FieldDiffSchema>[] | undefined
  Name?: string | undefined
  Objects?: ObjectDiffType[] | undefined
  Type?: string | undefined
}

export const ObjectDiffSchema: v.GenericSchema<ObjectDiffType> = v.partial(
  v.object({
    Fields: v.array(FieldDiffSchema),
    Name: v.string(),
    Objects: v.array(v.lazy(() => ObjectDiffSchema)),
    Type: v.string(),
  }),
)

export type ObjectDiffSchema = v.InferOutput<typeof ObjectDiffSchema>

export const TaskDiffSchema = v.partial(
  v.object({
    Annotations: v.array(v.string()),
    Fields: v.array(FieldDiffSchema),
    Name: v.string(),
    Objects: v.array(ObjectDiffSchema),
    Type: v.string(),
  }),
)

export type TaskDiffSchema = v.InferOutput<typeof TaskDiffSchema>

export const TaskGroupDiffSchema = v.partial(
  v.object({
    Fields: v.array(FieldDiffSchema),
    Name: v.string(),
    Objects: v.array(ObjectDiffSchema),
    Tasks: v.array(TaskDiffSchema),
    Type: v.string(),
    Updates: v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    ),
  }),
)

export type TaskGroupDiffSchema = v.InferOutput<typeof TaskGroupDiffSchema>

export const JobDiffSchema = v.partial(
  v.object({
    Fields: v.array(FieldDiffSchema),
    ID: v.string(),
    Objects: v.array(ObjectDiffSchema),
    TaskGroups: v.array(TaskGroupDiffSchema),
    Type: v.string(),
  }),
)

export type JobDiffSchema = v.InferOutput<typeof JobDiffSchema>

export const JobDispatchRequestSchema = v.partial(
  v.object({ JobID: v.string(), Meta: v.record(v.string(), v.string()), Payload: v.string() }),
)

export type JobDispatchRequestSchema = v.InferOutput<typeof JobDispatchRequestSchema>

export const JobDispatchResponseSchema = v.partial(
  v.object({
    DispatchedJobID: v.string(),
    EvalCreateIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    EvalID: v.string(),
    JobCreateIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    RequestTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type JobDispatchResponseSchema = v.InferOutput<typeof JobDispatchResponseSchema>

export const JobEvaluateRequestSchema = v.partial(
  v.object({
    EvalOptions: EvalOptionsSchema,
    JobID: v.string(),
    Namespace: v.string(),
    Region: v.string(),
    SecretID: v.string(),
  }),
)

export type JobEvaluateRequestSchema = v.InferOutput<typeof JobEvaluateRequestSchema>

export const TaskGroupSummarySchema = v.partial(
  v.object({
    Complete: v.pipe(v.number(), v.integer()),
    Failed: v.pipe(v.number(), v.integer()),
    Lost: v.pipe(v.number(), v.integer()),
    Queued: v.pipe(v.number(), v.integer()),
    Running: v.pipe(v.number(), v.integer()),
    Starting: v.pipe(v.number(), v.integer()),
    Unknown: v.pipe(v.number(), v.integer()),
  }),
)

export type TaskGroupSummarySchema = v.InferOutput<typeof TaskGroupSummarySchema>

export const JobSummarySchema = v.partial(
  v.object({
    Children: JobChildrenSummarySchema,
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    JobID: v.string(),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Namespace: v.string(),
    Summary: v.record(v.string(), TaskGroupSummarySchema),
  }),
)

export type JobSummarySchema = v.InferOutput<typeof JobSummarySchema>

export const JobListStubSchema = v.partial(
  v.object({
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Datacenters: v.array(v.string()),
    ID: v.string(),
    JobModifyIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    JobSummary: JobSummarySchema,
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Name: v.string(),
    Namespace: v.string(),
    ParameterizedJob: v.boolean(),
    ParentID: v.string(),
    Periodic: v.boolean(),
    Priority: v.pipe(v.number(), v.integer()),
    Status: v.string(),
    StatusDescription: v.string(),
    Stop: v.boolean(),
    SubmitTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Type: v.string(),
  }),
)

export type JobListStubSchema = v.InferOutput<typeof JobListStubSchema>

export const JobPlanRequestSchema = v.partial(
  v.object({
    Diff: v.boolean(),
    Job: JobSchema,
    Namespace: v.string(),
    PolicyOverride: v.boolean(),
    Region: v.string(),
    SecretID: v.string(),
  }),
)

export type JobPlanRequestSchema = v.InferOutput<typeof JobPlanRequestSchema>

export const PlanAnnotationsSchema = v.partial(
  v.object({
    DesiredTGUpdates: v.record(v.string(), DesiredUpdatesSchema),
    PreemptedAllocs: v.array(AllocationListStubSchema),
  }),
)

export type PlanAnnotationsSchema = v.InferOutput<typeof PlanAnnotationsSchema>

export const JobPlanResponseSchema = v.partial(
  v.object({
    Annotations: PlanAnnotationsSchema,
    CreatedEvals: v.array(EvaluationSchema),
    Diff: JobDiffSchema,
    FailedTGAllocs: v.record(v.string(), AllocationMetricSchema),
    JobModifyIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    NextPeriodicLaunch: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Warnings: v.string(),
  }),
)

export type JobPlanResponseSchema = v.InferOutput<typeof JobPlanResponseSchema>

export const JobRegisterRequestSchema = v.partial(
  v.object({
    EnforceIndex: v.boolean(),
    EvalPriority: v.pipe(v.number(), v.integer()),
    Job: JobSchema,
    JobModifyIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    Namespace: v.string(),
    PolicyOverride: v.boolean(),
    PreserveCounts: v.boolean(),
    Region: v.string(),
    SecretID: v.string(),
  }),
)

export type JobRegisterRequestSchema = v.InferOutput<typeof JobRegisterRequestSchema>

export const JobRegisterResponseSchema = v.partial(
  v.object({
    EvalCreateIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    EvalID: v.string(),
    JobModifyIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    KnownLeader: v.boolean(),
    LastContact: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    NextToken: v.string(),
    RequestTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Warnings: v.string(),
  }),
)

export type JobRegisterResponseSchema = v.InferOutput<typeof JobRegisterResponseSchema>

export const JobRevertRequestSchema = v.partial(
  v.object({
    ConsulToken: v.string(),
    EnforcePriorVersion: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    JobID: v.string(),
    JobVersion: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Namespace: v.string(),
    Region: v.string(),
    SecretID: v.string(),
    VaultToken: v.string(),
  }),
)

export type JobRevertRequestSchema = v.InferOutput<typeof JobRevertRequestSchema>

export const ScalingEventSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Error: v.boolean(),
    EvalID: v.string(),
    Message: v.string(),
    Meta: v.record(v.string(), v.any()),
    PreviousCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Time: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
  }),
)

export type ScalingEventSchema = v.InferOutput<typeof ScalingEventSchema>

export const TaskGroupScaleStatusSchema = v.partial(
  v.object({
    Desired: v.pipe(v.number(), v.integer()),
    Events: v.array(ScalingEventSchema),
    Healthy: v.pipe(v.number(), v.integer()),
    Placed: v.pipe(v.number(), v.integer()),
    Running: v.pipe(v.number(), v.integer()),
    Unhealthy: v.pipe(v.number(), v.integer()),
  }),
)

export type TaskGroupScaleStatusSchema = v.InferOutput<typeof TaskGroupScaleStatusSchema>

export const JobScaleStatusResponseSchema = v.partial(
  v.object({
    JobCreateIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    JobID: v.string(),
    JobModifyIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    JobStopped: v.boolean(),
    Namespace: v.string(),
    TaskGroups: v.record(v.string(), TaskGroupScaleStatusSchema),
  }),
)

export type JobScaleStatusResponseSchema = v.InferOutput<typeof JobScaleStatusResponseSchema>

export const JobStabilityRequestSchema = v.partial(
  v.object({
    JobID: v.string(),
    JobVersion: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Namespace: v.string(),
    Region: v.string(),
    SecretID: v.string(),
    Stable: v.boolean(),
  }),
)

export type JobStabilityRequestSchema = v.InferOutput<typeof JobStabilityRequestSchema>

export const JobStabilityResponseSchema = v.partial(
  v.object({
    Index: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
  }),
)

export type JobStabilityResponseSchema = v.InferOutput<typeof JobStabilityResponseSchema>

export const JobValidateRequestSchema = v.partial(
  v.object({ Job: JobSchema, Namespace: v.string(), Region: v.string(), SecretID: v.string() }),
)

export type JobValidateRequestSchema = v.InferOutput<typeof JobValidateRequestSchema>

export const JobValidateResponseSchema = v.partial(
  v.object({
    DriverConfigValidated: v.boolean(),
    Error: v.string(),
    ValidationErrors: v.array(v.string()),
    Warnings: v.string(),
  }),
)

export type JobValidateResponseSchema = v.InferOutput<typeof JobValidateResponseSchema>

export const JobVersionsResponseSchema = v.partial(
  v.object({
    Diffs: v.array(JobDiffSchema),
    KnownLeader: v.boolean(),
    LastContact: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    NextToken: v.string(),
    RequestTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Versions: v.array(JobSchema),
  }),
)

export type JobVersionsResponseSchema = v.InferOutput<typeof JobVersionsResponseSchema>

export const JobsParseRequestSchema = v.partial(
  v.object({ Canonicalize: v.boolean(), JobHCL: v.string(), hclv1: v.boolean() }),
)

export type JobsParseRequestSchema = v.InferOutput<typeof JobsParseRequestSchema>

export const SampledValueSchema = v.partial(
  v.object({
    Count: v.pipe(v.number(), v.integer()),
    Labels: v.record(v.string(), v.string()),
    Max: v.number(),
    Mean: v.number(),
    Min: v.number(),
    Name: v.string(),
    Rate: v.number(),
    Stddev: v.number(),
    Sum: v.number(),
  }),
)

export type SampledValueSchema = v.InferOutput<typeof SampledValueSchema>

export const PointValueSchema = v.partial(
  v.object({
    Name: v.string(),
    Points: v.array(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
  }),
)

export type PointValueSchema = v.InferOutput<typeof PointValueSchema>

export const MetricsSummarySchema = v.partial(
  v.object({
    Counters: v.array(SampledValueSchema),
    Gauges: v.array(GaugeValueSchema),
    Points: v.array(PointValueSchema),
    Samples: v.array(SampledValueSchema),
    Timestamp: v.string(),
  }),
)

export type MetricsSummarySchema = v.InferOutput<typeof MetricsSummarySchema>

export const NamespaceCapabilitiesSchema = v.partial(
  v.object({ DisabledTaskDrivers: v.array(v.string()), EnabledTaskDrivers: v.array(v.string()) }),
)

export type NamespaceCapabilitiesSchema = v.InferOutput<typeof NamespaceCapabilitiesSchema>

export const NamespaceSchema = v.partial(
  v.object({
    Capabilities: NamespaceCapabilitiesSchema,
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Description: v.string(),
    Meta: v.record(v.string(), v.string()),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Name: v.string(),
    Quota: v.string(),
  }),
)

export type NamespaceSchema = v.InferOutput<typeof NamespaceSchema>

export const NodeEventSchema = v.partial(
  v.object({
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Details: v.record(v.string(), v.string()),
    Message: v.string(),
    Subsystem: v.string(),
    Timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type NodeEventSchema = v.InferOutput<typeof NodeEventSchema>

export const NodeCpuResourcesSchema = v.partial(
  v.object({
    CpuShares: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ReservableCpuCores: v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535))),
    TotalCpuCores: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
  }),
)

export type NodeCpuResourcesSchema = v.InferOutput<typeof NodeCpuResourcesSchema>

export const NodeDeviceLocalitySchema = v.partial(v.object({ PciBusID: v.string() }))

export type NodeDeviceLocalitySchema = v.InferOutput<typeof NodeDeviceLocalitySchema>

export const NodeDeviceSchema = v.partial(
  v.object({
    HealthDescription: v.string(),
    Healthy: v.boolean(),
    ID: v.string(),
    Locality: NodeDeviceLocalitySchema,
  }),
)

export type NodeDeviceSchema = v.InferOutput<typeof NodeDeviceSchema>

export const NodeDeviceResourceSchema = v.partial(
  v.object({
    Attributes: v.record(v.string(), AttributeSchema),
    Instances: v.array(NodeDeviceSchema),
    Name: v.string(),
    Type: v.string(),
    Vendor: v.string(),
  }),
)

export type NodeDeviceResourceSchema = v.InferOutput<typeof NodeDeviceResourceSchema>

export const NodeDiskResourcesSchema = v.partial(
  v.object({
    DiskMB: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type NodeDiskResourcesSchema = v.InferOutput<typeof NodeDiskResourcesSchema>

export const NodeMemoryResourcesSchema = v.partial(
  v.object({
    MemoryMB: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type NodeMemoryResourcesSchema = v.InferOutput<typeof NodeMemoryResourcesSchema>

export const NodeResourcesSchema = v.partial(
  v.object({
    Cpu: NodeCpuResourcesSchema,
    Devices: v.array(NodeDeviceResourceSchema),
    Disk: NodeDiskResourcesSchema,
    MaxDynamicPort: v.pipe(v.number(), v.integer()),
    Memory: NodeMemoryResourcesSchema,
    MinDynamicPort: v.pipe(v.number(), v.integer()),
    Networks: v.array(NetworkResourceSchema),
  }),
)

export type NodeResourcesSchema = v.InferOutput<typeof NodeResourcesSchema>

export const NodeReservedCpuResourcesSchema = v.partial(
  v.object({
    CpuShares: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
  }),
)

export type NodeReservedCpuResourcesSchema = v.InferOutput<typeof NodeReservedCpuResourcesSchema>

export const NodeReservedDiskResourcesSchema = v.partial(
  v.object({
    DiskMB: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
  }),
)

export type NodeReservedDiskResourcesSchema = v.InferOutput<typeof NodeReservedDiskResourcesSchema>

export const NodeReservedMemoryResourcesSchema = v.partial(
  v.object({
    MemoryMB: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
  }),
)

export type NodeReservedMemoryResourcesSchema = v.InferOutput<
  typeof NodeReservedMemoryResourcesSchema
>

export const NodeReservedNetworkResourcesSchema = v.partial(
  v.object({ ReservedHostPorts: v.string() }),
)

export type NodeReservedNetworkResourcesSchema = v.InferOutput<
  typeof NodeReservedNetworkResourcesSchema
>

export const NodeReservedResourcesSchema = v.partial(
  v.object({
    Cpu: NodeReservedCpuResourcesSchema,
    Disk: NodeReservedDiskResourcesSchema,
    Memory: NodeReservedMemoryResourcesSchema,
    Networks: NodeReservedNetworkResourcesSchema,
  }),
)

export type NodeReservedResourcesSchema = v.InferOutput<typeof NodeReservedResourcesSchema>

export const NodeSchema = v.partial(
  v.object({
    Attributes: v.record(v.string(), v.string()),
    CSIControllerPlugins: v.record(v.string(), CSIInfoSchema),
    CSINodePlugins: v.record(v.string(), CSIInfoSchema),
    CgroupParent: v.string(),
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Datacenter: v.string(),
    Drain: v.boolean(),
    DrainStrategy: DrainStrategySchema,
    Drivers: v.record(v.string(), DriverInfoSchema),
    Events: v.array(NodeEventSchema),
    HTTPAddr: v.string(),
    HostNetworks: v.record(v.string(), HostNetworkInfoSchema),
    HostVolumes: v.record(v.string(), HostVolumeInfoSchema),
    ID: v.string(),
    LastDrain: DrainMetadataSchema,
    Links: v.record(v.string(), v.string()),
    Meta: v.record(v.string(), v.string()),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Name: v.string(),
    NodeClass: v.string(),
    NodeResources: NodeResourcesSchema,
    Reserved: ResourcesSchema,
    ReservedResources: NodeReservedResourcesSchema,
    Resources: ResourcesSchema,
    SchedulingEligibility: v.string(),
    Status: v.string(),
    StatusDescription: v.string(),
    StatusUpdatedAt: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    TLSEnabled: v.boolean(),
  }),
)

export type NodeSchema = v.InferOutput<typeof NodeSchema>

export const NodeDrainUpdateResponseSchema = v.partial(
  v.object({
    EvalCreateIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    EvalIDs: v.array(v.string()),
    LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    NodeModifyIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    RequestTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type NodeDrainUpdateResponseSchema = v.InferOutput<typeof NodeDrainUpdateResponseSchema>

export const NodeEligibilityUpdateResponseSchema = v.partial(
  v.object({
    EvalCreateIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    EvalIDs: v.array(v.string()),
    LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    NodeModifyIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    RequestTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type NodeEligibilityUpdateResponseSchema = v.InferOutput<
  typeof NodeEligibilityUpdateResponseSchema
>

export const NodeListStubSchema = v.partial(
  v.object({
    Address: v.string(),
    Attributes: v.record(v.string(), v.string()),
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Datacenter: v.string(),
    Drain: v.boolean(),
    Drivers: v.record(v.string(), DriverInfoSchema),
    ID: v.string(),
    LastDrain: DrainMetadataSchema,
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Name: v.string(),
    NodeClass: v.string(),
    NodeResources: NodeResourcesSchema,
    ReservedResources: NodeReservedResourcesSchema,
    SchedulingEligibility: v.string(),
    Status: v.string(),
    StatusDescription: v.string(),
    Version: v.string(),
  }),
)

export type NodeListStubSchema = v.InferOutput<typeof NodeListStubSchema>

export const NodePurgeResponseSchema = v.partial(
  v.object({
    EvalCreateIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    EvalIDs: v.array(v.string()),
    NodeModifyIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
  }),
)

export type NodePurgeResponseSchema = v.InferOutput<typeof NodePurgeResponseSchema>

export const NodeUpdateDrainRequestSchema = v.partial(
  v.object({
    DrainSpec: DrainSpecSchema,
    MarkEligible: v.boolean(),
    Meta: v.record(v.string(), v.string()),
    NodeID: v.string(),
  }),
)

export type NodeUpdateDrainRequestSchema = v.InferOutput<typeof NodeUpdateDrainRequestSchema>

export const NodeUpdateEligibilityRequestSchema = v.partial(
  v.object({ Eligibility: v.string(), NodeID: v.string() }),
)

export type NodeUpdateEligibilityRequestSchema = v.InferOutput<
  typeof NodeUpdateEligibilityRequestSchema
>

export const OneTimeTokenSchema = v.partial(
  v.object({
    AccessorID: v.string(),
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    ExpiresAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    OneTimeSecretID: v.string(),
  }),
)

export type OneTimeTokenSchema = v.InferOutput<typeof OneTimeTokenSchema>

export const OneTimeTokenExchangeRequestSchema = v.partial(
  v.object({ OneTimeSecretID: v.string() }),
)

export type OneTimeTokenExchangeRequestSchema = v.InferOutput<
  typeof OneTimeTokenExchangeRequestSchema
>

export const ServerHealthSchema = v.partial(
  v.object({
    Address: v.string(),
    Healthy: v.boolean(),
    ID: v.string(),
    LastContact: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    LastTerm: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Leader: v.boolean(),
    Name: v.string(),
    SerfStatus: v.string(),
    StableSince: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Version: v.string(),
    Voter: v.boolean(),
  }),
)

export type ServerHealthSchema = v.InferOutput<typeof ServerHealthSchema>

export const OperatorHealthReplySchema = v.partial(
  v.object({
    FailureTolerance: v.pipe(v.number(), v.integer()),
    Healthy: v.boolean(),
    Servers: v.array(ServerHealthSchema),
  }),
)

export type OperatorHealthReplySchema = v.InferOutput<typeof OperatorHealthReplySchema>

export const PeriodicForceResponseSchema = v.partial(
  v.object({
    EvalCreateIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    EvalID: v.string(),
    Index: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
  }),
)

export type PeriodicForceResponseSchema = v.InferOutput<typeof PeriodicForceResponseSchema>

export const PreemptionConfigSchema = v.partial(
  v.object({
    BatchSchedulerEnabled: v.boolean(),
    ServiceSchedulerEnabled: v.boolean(),
    SysBatchSchedulerEnabled: v.boolean(),
    SystemSchedulerEnabled: v.boolean(),
  }),
)

export type PreemptionConfigSchema = v.InferOutput<typeof PreemptionConfigSchema>

export const QuotaLimitSchema = v.partial(
  v.object({
    Hash: v.string(),
    Region: v.string(),
    RegionLimit: ResourcesSchema,
    VariablesLimit: v.pipe(v.number(), v.integer()),
  }),
)

export type QuotaLimitSchema = v.InferOutput<typeof QuotaLimitSchema>

export const QuotaSpecSchema = v.partial(
  v.object({
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Description: v.string(),
    Limits: v.array(QuotaLimitSchema),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Name: v.string(),
  }),
)

export type QuotaSpecSchema = v.InferOutput<typeof QuotaSpecSchema>

export const QuotasSchema = v.any()

export type QuotasSchema = v.InferOutput<typeof QuotasSchema>

export const RaftServerSchema = v.partial(
  v.object({
    Address: v.string(),
    ID: v.string(),
    Leader: v.boolean(),
    Node: v.string(),
    RaftProtocol: v.string(),
    Voter: v.boolean(),
  }),
)

export type RaftServerSchema = v.InferOutput<typeof RaftServerSchema>

export const RaftConfigurationSchema = v.partial(
  v.object({
    Index: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Servers: v.array(RaftServerSchema),
  }),
)

export type RaftConfigurationSchema = v.InferOutput<typeof RaftConfigurationSchema>

export const ScalingPolicyListStubSchema = v.partial(
  v.object({
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Enabled: v.boolean(),
    ID: v.string(),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Target: v.record(v.string(), v.string()),
    Type: v.string(),
  }),
)

export type ScalingPolicyListStubSchema = v.InferOutput<typeof ScalingPolicyListStubSchema>

export const ScalingRequestSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Error: v.boolean(),
    Message: v.string(),
    Meta: v.record(v.string(), v.any()),
    Namespace: v.string(),
    PolicyOverride: v.boolean(),
    Region: v.string(),
    SecretID: v.string(),
    Target: v.record(v.string(), v.string()),
  }),
)

export type ScalingRequestSchema = v.InferOutput<typeof ScalingRequestSchema>

export const SchedulerAlgorithmSchema = v.string()

export type SchedulerAlgorithmSchema = v.InferOutput<typeof SchedulerAlgorithmSchema>

export const SchedulerConfigurationSchema = v.partial(
  v.object({
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    MemoryOversubscriptionEnabled: v.boolean(),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    PauseEvalBroker: v.boolean(),
    PreemptionConfig: PreemptionConfigSchema,
    RejectJobRegistration: v.boolean(),
    SchedulerAlgorithm: v.string(),
  }),
)

export type SchedulerConfigurationSchema = v.InferOutput<typeof SchedulerConfigurationSchema>

export const SchedulerConfigurationResponseSchema = v.partial(
  v.object({
    KnownLeader: v.boolean(),
    LastContact: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    NextToken: v.string(),
    RequestTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    SchedulerConfig: SchedulerConfigurationSchema,
  }),
)

export type SchedulerConfigurationResponseSchema = v.InferOutput<
  typeof SchedulerConfigurationResponseSchema
>

export const SchedulerSetConfigurationResponseSchema = v.partial(
  v.object({
    LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    RequestTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Updated: v.boolean(),
  }),
)

export type SchedulerSetConfigurationResponseSchema = v.InferOutput<
  typeof SchedulerSetConfigurationResponseSchema
>

export const SearchRequestSchema = v.partial(
  v.object({
    AllowStale: v.boolean(),
    AuthToken: v.string(),
    Context: v.string(),
    Filter: v.string(),
    Headers: v.record(v.string(), v.string()),
    Namespace: v.string(),
    NextToken: v.string(),
    Params: v.record(v.string(), v.string()),
    PerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Prefix: v.string(),
    Region: v.string(),
    Reverse: v.boolean(),
    WaitIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    WaitTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type SearchRequestSchema = v.InferOutput<typeof SearchRequestSchema>

export const SearchResponseSchema = v.partial(
  v.object({
    KnownLeader: v.boolean(),
    LastContact: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Matches: v.record(v.string(), v.array(v.string())),
    NextToken: v.string(),
    RequestTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Truncations: v.record(v.string(), v.boolean()),
  }),
)

export type SearchResponseSchema = v.InferOutput<typeof SearchResponseSchema>

export const ServiceRegistrationSchema = v.partial(
  v.object({
    Address: v.string(),
    AllocID: v.string(),
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Datacenter: v.string(),
    ID: v.string(),
    JobID: v.string(),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Namespace: v.string(),
    NodeID: v.string(),
    Port: v.pipe(v.number(), v.integer()),
    ServiceName: v.string(),
    Tags: v.array(v.string()),
  }),
)

export type ServiceRegistrationSchema = v.InferOutput<typeof ServiceRegistrationSchema>

export const TimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimeSchema = v.InferOutput<typeof TimeSchema>

export const VariableItemsSchema = v.record(v.string(), v.string())

export type VariableItemsSchema = v.InferOutput<typeof VariableItemsSchema>

export const VariableSchema = v.partial(
  v.object({
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    CreateTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: VariableItemsSchema,
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    ModifyTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Namespace: v.string(),
    Path: v.string(),
  }),
)

export type VariableSchema = v.InferOutput<typeof VariableSchema>

export const VariableMetadataSchema = v.partial(
  v.object({
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    CreateTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    ModifyTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Namespace: v.string(),
    Path: v.string(),
  }),
)

export type VariableMetadataSchema = v.InferOutput<typeof VariableMetadataSchema>

export const Float32Schema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
)

export type Float32Schema = v.InferOutput<typeof Float32Schema>

export const Float64Schema = v.number()

export type Float64Schema = v.InferOutput<typeof Float64Schema>

export const IntSchema = v.pipe(v.number(), v.integer())

export type IntSchema = v.InferOutput<typeof IntSchema>

export const Int8Schema = v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(127))

export type Int8Schema = v.InferOutput<typeof Int8Schema>

export const Int32Schema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
)

export type Int32Schema = v.InferOutput<typeof Int32Schema>

export const Int64Schema = v.pipe(
  v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)

export type Int64Schema = v.InferOutput<typeof Int64Schema>

export const UintSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type UintSchema = v.InferOutput<typeof UintSchema>

export const Uint8Schema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))

export type Uint8Schema = v.InferOutput<typeof Uint8Schema>

export const Uint16Schema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535))

export type Uint16Schema = v.InferOutput<typeof Uint16Schema>

export const Uint64Schema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(18446744073709552000),
)

export type Uint64Schema = v.InferOutput<typeof Uint64Schema>
