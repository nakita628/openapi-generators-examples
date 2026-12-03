import { type, scope } from 'arktype'

export const JobACLSchema = type({
  'Group?': 'string',
  'JobID?': 'string',
  'Namespace?': 'string',
  'Task?': 'string',
})

export type JobACLSchema = typeof JobACLSchema.infer

export const ACLPolicySchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Description?': 'string',
  'JobACL?': JobACLSchema,
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
  'Rules?': 'string',
})

export type ACLPolicySchema = typeof ACLPolicySchema.infer

export const ACLPolicyListStubSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Description?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
})

export type ACLPolicyListStubSchema = typeof ACLPolicyListStubSchema.infer

export const ACLTokenRoleLinkSchema = type({ 'ID?': 'string', 'Name?': 'string' })

export type ACLTokenRoleLinkSchema = typeof ACLTokenRoleLinkSchema.infer

export const ACLTokenSchema = type({
  'AccessorID?': 'string',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'CreateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ExpirationTTL?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ExpirationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Global?': 'boolean',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
  'Policies?': 'string[]',
  'Roles?': type(ACLTokenRoleLinkSchema).array(),
  'SecretID?': 'string',
  'Type?': 'string',
})

export type ACLTokenSchema = typeof ACLTokenSchema.infer

export const ACLTokenListStubSchema = type({
  'AccessorID?': 'string',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'CreateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Global?': 'boolean',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
  'Policies?': 'string[]',
  'Roles?': type(ACLTokenRoleLinkSchema).array(),
  'Type?': 'string',
  'expiration_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ACLTokenListStubSchema = typeof ACLTokenListStubSchema.infer

export const AffinitySchema = type({
  'LTarget?': 'string',
  'Operand?': 'string',
  'RTarget?': 'string',
  'Weight?': 'number.integer >= -128 & number.integer <= 127',
})

export type AffinitySchema = typeof AffinitySchema.infer

export const AllocDeploymentStatusSchema = type({
  'Canary?': 'boolean',
  'Healthy?': 'boolean',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type AllocDeploymentStatusSchema = typeof AllocDeploymentStatusSchema.infer

export const AllocStopResponseSchema = type({
  'EvalID?': 'string',
  'Index?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type AllocStopResponseSchema = typeof AllocStopResponseSchema.infer

export const AllocatedCpuResourcesSchema = type({
  'CpuShares?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AllocatedCpuResourcesSchema = typeof AllocatedCpuResourcesSchema.infer

export const AllocatedDeviceResourceSchema = type({
  'DeviceIDs?': 'string[]',
  'Name?': 'string',
  'Type?': 'string',
  'Vendor?': 'string',
})

export type AllocatedDeviceResourceSchema = typeof AllocatedDeviceResourceSchema.infer

export const AllocatedMemoryResourcesSchema = type({
  'MemoryMB?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'MemoryMaxMB?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AllocatedMemoryResourcesSchema = typeof AllocatedMemoryResourcesSchema.infer

export const DNSConfigSchema = type({
  'Options?': 'string[]',
  'Searches?': 'string[]',
  'Servers?': 'string[]',
})

export type DNSConfigSchema = typeof DNSConfigSchema.infer

export const PortSchema = type({
  'HostNetwork?': 'string',
  'Label?': 'string',
  'To?': 'number.integer',
  'Value?': 'number.integer',
})

export type PortSchema = typeof PortSchema.infer

export const NetworkResourceSchema = type({
  'CIDR?': 'string',
  'DNS?': DNSConfigSchema,
  'Device?': 'string',
  'DynamicPorts?': type(PortSchema).array(),
  'Hostname?': 'string',
  'IP?': 'string',
  'MBits?': 'number.integer',
  'Mode?': 'string',
  'ReservedPorts?': type(PortSchema).array(),
})

export type NetworkResourceSchema = typeof NetworkResourceSchema.infer

export const PortMappingSchema = type({
  'HostIP?': 'string',
  'Label?': 'string',
  'To?': 'number.integer',
  'Value?': 'number.integer',
})

export type PortMappingSchema = typeof PortMappingSchema.infer

export const AllocatedSharedResourcesSchema = type({
  'DiskMB?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Networks?': type(NetworkResourceSchema).array(),
  'Ports?': type(PortMappingSchema).array(),
})

export type AllocatedSharedResourcesSchema = typeof AllocatedSharedResourcesSchema.infer

export const AllocatedTaskResourcesSchema = type({
  'Cpu?': AllocatedCpuResourcesSchema,
  'Devices?': type(AllocatedDeviceResourceSchema).array(),
  'Memory?': AllocatedMemoryResourcesSchema,
  'Networks?': type(NetworkResourceSchema).array(),
})

export type AllocatedTaskResourcesSchema = typeof AllocatedTaskResourcesSchema.infer

export const AllocatedResourcesSchema = type({
  'Shared?': AllocatedSharedResourcesSchema,
  'Tasks?': type({ '[string]': AllocatedTaskResourcesSchema }),
})

export type AllocatedResourcesSchema = typeof AllocatedResourcesSchema.infer

export const DesiredTransitionSchema = type({ 'Migrate?': 'boolean', 'Reschedule?': 'boolean' })

export type DesiredTransitionSchema = typeof DesiredTransitionSchema.infer

export const ConstraintSchema = type({
  'LTarget?': 'string',
  'Operand?': 'string',
  'RTarget?': 'string',
})

export type ConstraintSchema = typeof ConstraintSchema.infer

export const MigrateStrategySchema = type({
  'HealthCheck?': 'string',
  'HealthyDeadline?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'MaxParallel?': 'number.integer',
  'MinHealthyTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type MigrateStrategySchema = typeof MigrateStrategySchema.infer

export const MultiregionRegionSchema = type({
  'Count?': 'number.integer',
  'Datacenters?': 'string[]',
  'Meta?': type({ '[string]': 'string' }),
  'Name?': 'string',
})

export type MultiregionRegionSchema = typeof MultiregionRegionSchema.infer

export const MultiregionStrategySchema = type({
  'MaxParallel?': 'number.integer',
  'OnFailure?': 'string',
})

export type MultiregionStrategySchema = typeof MultiregionStrategySchema.infer

export const MultiregionSchema = type({
  'Regions?': type(MultiregionRegionSchema).array(),
  'Strategy?': MultiregionStrategySchema,
})

export type MultiregionSchema = typeof MultiregionSchema.infer

export const ParameterizedJobConfigSchema = type({
  'MetaOptional?': 'string[]',
  'MetaRequired?': 'string[]',
  'Payload?': 'string',
})

export type ParameterizedJobConfigSchema = typeof ParameterizedJobConfigSchema.infer

export const PeriodicConfigSchema = type({
  'Enabled?': 'boolean',
  'ProhibitOverlap?': 'boolean',
  'Spec?': 'string',
  'SpecType?': 'string',
  'TimeZone?': 'string',
})

export type PeriodicConfigSchema = typeof PeriodicConfigSchema.infer

export const ReschedulePolicySchema = type({
  'Attempts?': 'number.integer',
  'Delay?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'DelayFunction?': 'string',
  'Interval?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'MaxDelay?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Unlimited?': 'boolean',
})

export type ReschedulePolicySchema = typeof ReschedulePolicySchema.infer

export const SpreadTargetSchema = type({
  'Percent?': 'number.integer >= 0 & number.integer <= 255',
  'Value?': 'string',
})

export type SpreadTargetSchema = typeof SpreadTargetSchema.infer

export const SpreadSchema = type({
  'Attribute?': 'string',
  'SpreadTarget?': type(SpreadTargetSchema).array(),
  'Weight?': 'number.integer >= -128 & number.integer <= 127',
})

export type SpreadSchema = typeof SpreadSchema.infer

export const ConsulSchema = type({ 'Namespace?': 'string' })

export type ConsulSchema = typeof ConsulSchema.infer

export const EphemeralDiskSchema = type({
  'Migrate?': 'boolean',
  'SizeMB?': 'number.integer',
  'Sticky?': 'boolean',
})

export type EphemeralDiskSchema = typeof EphemeralDiskSchema.infer

export const RestartPolicySchema = type({
  'Attempts?': 'number.integer',
  'Delay?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Interval?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Mode?': 'string',
})

export type RestartPolicySchema = typeof RestartPolicySchema.infer

export const ScalingPolicySchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Enabled?': 'boolean',
  'ID?': 'string',
  'Max?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Min?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Namespace?': 'string',
  'Policy?': type({ '[string]': 'unknown' }),
  'Target?': type({ '[string]': 'string' }),
  'Type?': 'string',
})

export type ScalingPolicySchema = typeof ScalingPolicySchema.infer

export const CheckRestartSchema = type({
  'Grace?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'IgnoreWarnings?': 'boolean',
  'Limit?': 'number.integer',
})

export type CheckRestartSchema = typeof CheckRestartSchema.infer

export const ServiceCheckSchema = type({
  'AddressMode?': 'string',
  'Advertise?': 'string',
  'Args?': 'string[]',
  'Body?': 'string',
  'CheckRestart?': CheckRestartSchema,
  'Command?': 'string',
  'Expose?': 'boolean',
  'FailuresBeforeCritical?': 'number.integer',
  'GRPCService?': 'string',
  'GRPCUseTLS?': 'boolean',
  'Header?': type({ '[string]': 'string[]' }),
  'InitialStatus?': 'string',
  'Interval?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Method?': 'string',
  'Name?': 'string',
  'OnUpdate?': 'string',
  'Path?': 'string',
  'PortLabel?': 'string',
  'Protocol?': 'string',
  'SuccessBeforePassing?': 'number.integer',
  'TLSSkipVerify?': 'boolean',
  'TaskName?': 'string',
  'Timeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Type?': 'string',
})

export type ServiceCheckSchema = typeof ServiceCheckSchema.infer

export const ConsulIngressServiceSchema = type({ 'Hosts?': 'string[]', 'Name?': 'string' })

export type ConsulIngressServiceSchema = typeof ConsulIngressServiceSchema.infer

export const ConsulIngressListenerSchema = type({
  'Port?': 'number.integer',
  'Protocol?': 'string',
  'Services?': type(ConsulIngressServiceSchema).array(),
})

export type ConsulIngressListenerSchema = typeof ConsulIngressListenerSchema.infer

export const ConsulGatewayTLSConfigSchema = type({
  'CipherSuites?': 'string[]',
  'Enabled?': 'boolean',
  'TLSMaxVersion?': 'string',
  'TLSMinVersion?': 'string',
})

export type ConsulGatewayTLSConfigSchema = typeof ConsulGatewayTLSConfigSchema.infer

export const ConsulIngressConfigEntrySchema = type({
  'Listeners?': type(ConsulIngressListenerSchema).array(),
  'TLS?': ConsulGatewayTLSConfigSchema,
})

export type ConsulIngressConfigEntrySchema = typeof ConsulIngressConfigEntrySchema.infer

export const ConsulGatewayBindAddressSchema = type({
  'Address?': 'string',
  'Name?': 'string',
  'Port?': 'number.integer',
})

export type ConsulGatewayBindAddressSchema = typeof ConsulGatewayBindAddressSchema.infer

export const ConsulGatewayProxySchema = type({
  'Config?': type({ '[string]': 'unknown' }),
  'ConnectTimeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'EnvoyDNSDiscoveryType?': 'string',
  'EnvoyGatewayBindAddresses?': type({ '[string]': ConsulGatewayBindAddressSchema }),
  'EnvoyGatewayBindTaggedAddresses?': 'boolean',
  'EnvoyGatewayNoDefaultBind?': 'boolean',
})

export type ConsulGatewayProxySchema = typeof ConsulGatewayProxySchema.infer

export const ConsulLinkedServiceSchema = type({
  'CAFile?': 'string',
  'CertFile?': 'string',
  'KeyFile?': 'string',
  'Name?': 'string',
  'SNI?': 'string',
})

export type ConsulLinkedServiceSchema = typeof ConsulLinkedServiceSchema.infer

export const ConsulTerminatingConfigEntrySchema = type({
  'Services?': type(ConsulLinkedServiceSchema).array(),
})

export type ConsulTerminatingConfigEntrySchema = typeof ConsulTerminatingConfigEntrySchema.infer

export const ConsulGatewaySchema = type({
  'Ingress?': ConsulIngressConfigEntrySchema,
  'Mesh?': 'unknown',
  'Proxy?': ConsulGatewayProxySchema,
  'Terminating?': ConsulTerminatingConfigEntrySchema,
})

export type ConsulGatewaySchema = typeof ConsulGatewaySchema.infer

export const ConsulExposePathSchema = type({
  'ListenerPort?': 'string',
  'LocalPathPort?': 'number.integer',
  'Path?': 'string',
  'Protocol?': 'string',
})

export type ConsulExposePathSchema = typeof ConsulExposePathSchema.infer

export const ConsulExposeConfigSchema = type({ 'Path?': type(ConsulExposePathSchema).array() })

export type ConsulExposeConfigSchema = typeof ConsulExposeConfigSchema.infer

export const ConsulMeshGatewaySchema = type({ 'Mode?': 'string' })

export type ConsulMeshGatewaySchema = typeof ConsulMeshGatewaySchema.infer

export const ConsulUpstreamSchema = type({
  'Datacenter?': 'string',
  'DestinationName?': 'string',
  'DestinationNamespace?': 'string',
  'LocalBindAddress?': 'string',
  'LocalBindPort?': 'number.integer',
  'MeshGateway?': ConsulMeshGatewaySchema,
})

export type ConsulUpstreamSchema = typeof ConsulUpstreamSchema.infer

export const ConsulProxySchema = type({
  'Config?': type({ '[string]': 'unknown' }),
  'ExposeConfig?': ConsulExposeConfigSchema,
  'LocalServiceAddress?': 'string',
  'LocalServicePort?': 'number.integer',
  'Upstreams?': type(ConsulUpstreamSchema).array(),
})

export type ConsulProxySchema = typeof ConsulProxySchema.infer

export const ConsulSidecarServiceSchema = type({
  'DisableDefaultTCPCheck?': 'boolean',
  'Port?': 'string',
  'Proxy?': ConsulProxySchema,
  'Tags?': 'string[]',
})

export type ConsulSidecarServiceSchema = typeof ConsulSidecarServiceSchema.infer

export const LogConfigSchema = type({
  'MaxFileSizeMB?': 'number.integer',
  'MaxFiles?': 'number.integer',
})

export type LogConfigSchema = typeof LogConfigSchema.infer

export const RequestedDeviceSchema = type({
  'Affinities?': type(AffinitySchema).array(),
  'Constraints?': type(ConstraintSchema).array(),
  'Count?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
})

export type RequestedDeviceSchema = typeof RequestedDeviceSchema.infer

export const ResourcesSchema = type({
  'CPU?': 'number.integer',
  'Cores?': 'number.integer',
  'Devices?': type(RequestedDeviceSchema).array(),
  'DiskMB?': 'number.integer',
  'IOPS?': 'number.integer',
  'MemoryMB?': 'number.integer',
  'MemoryMaxMB?': 'number.integer',
  'Networks?': type(NetworkResourceSchema).array(),
})

export type ResourcesSchema = typeof ResourcesSchema.infer

export const SidecarTaskSchema = type({
  'Config?': type({ '[string]': 'unknown' }),
  'Driver?': 'string',
  'Env?': type({ '[string]': 'string' }),
  'KillSignal?': 'string',
  'KillTimeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LogConfig?': LogConfigSchema,
  'Meta?': type({ '[string]': 'string' }),
  'Name?': 'string',
  'Resources?': ResourcesSchema,
  'ShutdownDelay?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'User?': 'string',
})

export type SidecarTaskSchema = typeof SidecarTaskSchema.infer

export const ConsulConnectSchema = type({
  'Gateway?': ConsulGatewaySchema,
  'Native?': 'boolean',
  'SidecarService?': ConsulSidecarServiceSchema,
  'SidecarTask?': SidecarTaskSchema,
})

export type ConsulConnectSchema = typeof ConsulConnectSchema.infer

export const ServiceSchema = type({
  'Address?': 'string',
  'AddressMode?': 'string',
  'CanaryMeta?': type({ '[string]': 'string' }),
  'CanaryTags?': 'string[]',
  'CheckRestart?': CheckRestartSchema,
  'Checks?': type(ServiceCheckSchema).array(),
  'Connect?': ConsulConnectSchema,
  'EnableTagOverride?': 'boolean',
  'Meta?': type({ '[string]': 'string' }),
  'Name?': 'string',
  'OnUpdate?': 'string',
  'PortLabel?': 'string',
  'Provider?': 'string',
  'TaggedAddresses?': type({ '[string]': 'string' }),
  'Tags?': 'string[]',
  'TaskName?': 'string',
})

export type ServiceSchema = typeof ServiceSchema.infer

export const TaskArtifactSchema = type({
  'GetterHeaders?': type({ '[string]': 'string' }),
  'GetterMode?': 'string',
  'GetterOptions?': type({ '[string]': 'string' }),
  'GetterSource?': 'string',
  'RelativeDest?': 'string',
})

export type TaskArtifactSchema = typeof TaskArtifactSchema.infer

export const TaskCSIPluginConfigSchema = type({
  'HealthTimeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ID?': 'string',
  'MountDir?': 'string',
  'StagePublishBaseDir?': 'string',
  'Type?': 'string',
})

export type TaskCSIPluginConfigSchema = typeof TaskCSIPluginConfigSchema.infer

export const DispatchPayloadConfigSchema = type({ 'File?': 'string' })

export type DispatchPayloadConfigSchema = typeof DispatchPayloadConfigSchema.infer

export const TaskLifecycleSchema = type({ 'Hook?': 'string', 'Sidecar?': 'boolean' })

export type TaskLifecycleSchema = typeof TaskLifecycleSchema.infer

export const ChangeScriptSchema = type({
  'Args?': 'string[]',
  'Command?': 'string',
  'FailOnError?': 'boolean',
  'Timeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ChangeScriptSchema = typeof ChangeScriptSchema.infer

export const WaitConfigSchema = type({
  'Max?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Min?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type WaitConfigSchema = typeof WaitConfigSchema.infer

export const TemplateSchema = type({
  'ChangeMode?': 'string',
  'ChangeScript?': ChangeScriptSchema,
  'ChangeSignal?': 'string',
  'DestPath?': 'string',
  'EmbeddedTmpl?': 'string',
  'Envvars?': 'boolean',
  'Gid?': 'number.integer',
  'LeftDelim?': 'string',
  'Perms?': 'string',
  'RightDelim?': 'string',
  'SourcePath?': 'string',
  'Splay?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Uid?': 'number.integer',
  'VaultGrace?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Wait?': WaitConfigSchema,
})

export type TemplateSchema = typeof TemplateSchema.infer

export const VaultSchema = type({
  'ChangeMode?': 'string',
  'ChangeSignal?': 'string',
  'Env?': 'boolean',
  'Namespace?': 'string',
  'Policies?': 'string[]',
})

export type VaultSchema = typeof VaultSchema.infer

export const VolumeMountSchema = type({
  'Destination?': 'string',
  'PropagationMode?': 'string',
  'ReadOnly?': 'boolean',
  'Volume?': 'string',
})

export type VolumeMountSchema = typeof VolumeMountSchema.infer

export const TaskSchema = type({
  'Affinities?': type(AffinitySchema).array(),
  'Artifacts?': type(TaskArtifactSchema).array(),
  'CSIPluginConfig?': TaskCSIPluginConfigSchema,
  'Config?': type({ '[string]': 'unknown' }),
  'Constraints?': type(ConstraintSchema).array(),
  'DispatchPayload?': DispatchPayloadConfigSchema,
  'Driver?': 'string',
  'Env?': type({ '[string]': 'string' }),
  'KillSignal?': 'string',
  'KillTimeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Kind?': 'string',
  'Leader?': 'boolean',
  'Lifecycle?': TaskLifecycleSchema,
  'LogConfig?': LogConfigSchema,
  'Meta?': type({ '[string]': 'string' }),
  'Name?': 'string',
  'Resources?': ResourcesSchema,
  'RestartPolicy?': RestartPolicySchema,
  'ScalingPolicies?': type(ScalingPolicySchema).array(),
  'Services?': type(ServiceSchema).array(),
  'ShutdownDelay?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Templates?': type(TemplateSchema).array(),
  'User?': 'string',
  'Vault?': VaultSchema,
  'VolumeMounts?': type(VolumeMountSchema).array(),
})

export type TaskSchema = typeof TaskSchema.infer

export const UpdateStrategySchema = type({
  'AutoPromote?': 'boolean',
  'AutoRevert?': 'boolean',
  'Canary?': 'number.integer',
  'HealthCheck?': 'string',
  'HealthyDeadline?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'MaxParallel?': 'number.integer',
  'MinHealthyTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ProgressDeadline?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Stagger?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type UpdateStrategySchema = typeof UpdateStrategySchema.infer

export const CSIMountOptionsSchema = type({ 'FSType?': 'string', 'MountFlags?': 'string[]' })

export type CSIMountOptionsSchema = typeof CSIMountOptionsSchema.infer

export const VolumeRequestSchema = type({
  'AccessMode?': 'string',
  'AttachmentMode?': 'string',
  'MountOptions?': CSIMountOptionsSchema,
  'Name?': 'string',
  'PerAlloc?': 'boolean',
  'ReadOnly?': 'boolean',
  'Source?': 'string',
  'Type?': 'string',
})

export type VolumeRequestSchema = typeof VolumeRequestSchema.infer

export const TaskGroupSchema = type({
  'Affinities?': type(AffinitySchema).array(),
  'Constraints?': type(ConstraintSchema).array(),
  'Consul?': ConsulSchema,
  'Count?': 'number.integer',
  'EphemeralDisk?': EphemeralDiskSchema,
  'MaxClientDisconnect?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Meta?': type({ '[string]': 'string' }),
  'Migrate?': MigrateStrategySchema,
  'Name?': 'string',
  'Networks?': type(NetworkResourceSchema).array(),
  'ReschedulePolicy?': ReschedulePolicySchema,
  'RestartPolicy?': RestartPolicySchema,
  'Scaling?': ScalingPolicySchema,
  'Services?': type(ServiceSchema).array(),
  'ShutdownDelay?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Spreads?': type(SpreadSchema).array(),
  'StopAfterClientDisconnect?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Tasks?': type(TaskSchema).array(),
  'Update?': UpdateStrategySchema,
  'Volumes?': type({ '[string]': VolumeRequestSchema }),
})

export type TaskGroupSchema = typeof TaskGroupSchema.infer

export const JobSchema = type({
  'Affinities?': type(AffinitySchema).array(),
  'AllAtOnce?': 'boolean',
  'Constraints?': type(ConstraintSchema).array(),
  'ConsulNamespace?': 'string',
  'ConsulToken?': 'string',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Datacenters?': 'string[]',
  'DispatchIdempotencyToken?': 'string',
  'Dispatched?': 'boolean',
  'ID?': 'string',
  'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Meta?': type({ '[string]': 'string' }),
  'Migrate?': MigrateStrategySchema,
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Multiregion?': MultiregionSchema,
  'Name?': 'string',
  'Namespace?': 'string',
  'NomadTokenID?': 'string',
  'ParameterizedJob?': ParameterizedJobConfigSchema,
  'ParentID?': 'string',
  'Payload?': 'string',
  'Periodic?': PeriodicConfigSchema,
  'Priority?': 'number.integer',
  'Region?': 'string',
  'Reschedule?': ReschedulePolicySchema,
  'Spreads?': type(SpreadSchema).array(),
  'Stable?': 'boolean',
  'Status?': 'string',
  'StatusDescription?': 'string',
  'Stop?': 'boolean',
  'SubmitTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'TaskGroups?': type(TaskGroupSchema).array(),
  'Type?': 'string',
  'Update?': UpdateStrategySchema,
  'VaultNamespace?': 'string',
  'VaultToken?': 'string',
  'Version?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type JobSchema = typeof JobSchema.infer

export const NodeScoreMetaSchema = type({
  'NodeID?': 'string',
  'NormScore?': 'number',
  'Scores?': type({ '[string]': 'number' }),
})

export type NodeScoreMetaSchema = typeof NodeScoreMetaSchema.infer

export const AllocationMetricSchema = type({
  'AllocationTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ClassExhausted?': type({ '[string]': 'number.integer' }),
  'ClassFiltered?': type({ '[string]': 'number.integer' }),
  'CoalescedFailures?': 'number.integer',
  'ConstraintFiltered?': type({ '[string]': 'number.integer' }),
  'DimensionExhausted?': type({ '[string]': 'number.integer' }),
  'NodesAvailable?': type({ '[string]': 'number.integer' }),
  'NodesEvaluated?': 'number.integer',
  'NodesExhausted?': 'number.integer',
  'NodesFiltered?': 'number.integer',
  'QuotaExhausted?': 'string[]',
  'ResourcesExhausted?': type({ '[string]': ResourcesSchema }),
  'ScoreMetaData?': type(NodeScoreMetaSchema).array(),
  'Scores?': type({ '[string]': 'number' }),
})

export type AllocationMetricSchema = typeof AllocationMetricSchema.infer

export const RescheduleEventSchema = type({
  'PrevAllocID?': 'string',
  'PrevNodeID?': 'string',
  'RescheduleTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type RescheduleEventSchema = typeof RescheduleEventSchema.infer

export const RescheduleTrackerSchema = type({ 'Events?': type(RescheduleEventSchema).array() })

export type RescheduleTrackerSchema = typeof RescheduleTrackerSchema.infer

export const TaskEventSchema = type({
  'Details?': type({ '[string]': 'string' }),
  'DiskLimit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'DiskSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'DisplayMessage?': 'string',
  'DownloadError?': 'string',
  'DriverError?': 'string',
  'DriverMessage?': 'string',
  'ExitCode?': 'number.integer',
  'FailedSibling?': 'string',
  'FailsTask?': 'boolean',
  'GenericSource?': 'string',
  'KillError?': 'string',
  'KillReason?': 'string',
  'KillTimeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Message?': 'string',
  'RestartReason?': 'string',
  'SetupError?': 'string',
  'Signal?': 'number.integer',
  'StartDelay?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'TaskSignal?': 'string',
  'TaskSignalReason?': 'string',
  'Time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Type?': 'string',
  'ValidationError?': 'string',
  'VaultError?': 'string',
})

export type TaskEventSchema = typeof TaskEventSchema.infer

export const TaskHandleSchema = type({ 'DriverState?': 'string', 'Version?': 'number.integer' })

export type TaskHandleSchema = typeof TaskHandleSchema.infer

export const TaskStateSchema = type({
  'Events?': type(TaskEventSchema).array(),
  'Failed?': 'boolean',
  'FinishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'LastRestart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Restarts?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'StartedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'State?': 'string',
  'TaskHandle?': TaskHandleSchema,
})

export type TaskStateSchema = typeof TaskStateSchema.infer

export const AllocationSchema = type({
  'AllocModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'AllocatedResources?': AllocatedResourcesSchema,
  'ClientDescription?': 'string',
  'ClientStatus?': 'string',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'CreateTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'DeploymentID?': 'string',
  'DeploymentStatus?': AllocDeploymentStatusSchema,
  'DesiredDescription?': 'string',
  'DesiredStatus?': 'string',
  'DesiredTransition?': DesiredTransitionSchema,
  'EvalID?': 'string',
  'FollowupEvalID?': 'string',
  'ID?': 'string',
  'Job?': JobSchema,
  'JobID?': 'string',
  'Metrics?': AllocationMetricSchema,
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ModifyTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Name?': 'string',
  'Namespace?': 'string',
  'NextAllocation?': 'string',
  'NodeID?': 'string',
  'NodeName?': 'string',
  'PreemptedAllocations?': 'string[]',
  'PreemptedByAllocation?': 'string',
  'PreviousAllocation?': 'string',
  'RescheduleTracker?': RescheduleTrackerSchema,
  'Resources?': ResourcesSchema,
  'Services?': type({ '[string]': 'string' }),
  'TaskGroup?': 'string',
  'TaskResources?': type({ '[string]': ResourcesSchema }),
  'TaskStates?': type({ '[string]': TaskStateSchema }),
})

export type AllocationSchema = typeof AllocationSchema.infer

export const AllocationListStubSchema = type({
  'AllocatedResources?': AllocatedResourcesSchema,
  'ClientDescription?': 'string',
  'ClientStatus?': 'string',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'CreateTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'DeploymentStatus?': AllocDeploymentStatusSchema,
  'DesiredDescription?': 'string',
  'DesiredStatus?': 'string',
  'EvalID?': 'string',
  'FollowupEvalID?': 'string',
  'ID?': 'string',
  'JobID?': 'string',
  'JobType?': 'string',
  'JobVersion?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ModifyTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Name?': 'string',
  'Namespace?': 'string',
  'NodeID?': 'string',
  'NodeName?': 'string',
  'PreemptedAllocations?': 'string[]',
  'PreemptedByAllocation?': 'string',
  'RescheduleTracker?': RescheduleTrackerSchema,
  'TaskGroup?': 'string',
  'TaskStates?': type({ '[string]': TaskStateSchema }),
})

export type AllocationListStubSchema = typeof AllocationListStubSchema.infer

export const AttributeSchema = type({
  'Bool?': 'boolean',
  'Float?': 'number',
  'Int?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'String?': 'string',
  'Unit?': 'string',
})

export type AttributeSchema = typeof AttributeSchema.infer

export const AutopilotConfigurationSchema = type({
  'CleanupDeadServers?': 'boolean',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'DisableUpgradeMigration?': 'boolean',
  'EnableCustomUpgrades?': 'boolean',
  'EnableRedundancyZones?': 'boolean',
  'LastContactThreshold?': 'string',
  'MaxTrailingLogs?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'MinQuorum?': 'number.integer >= 0',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ServerStabilizationTime?': 'string',
})

export type AutopilotConfigurationSchema = typeof AutopilotConfigurationSchema.infer

export const CSIControllerInfoSchema = type({
  'SupportsAttachDetach?': 'boolean',
  'SupportsClone?': 'boolean',
  'SupportsCondition?': 'boolean',
  'SupportsCreateDelete?': 'boolean',
  'SupportsCreateDeleteSnapshot?': 'boolean',
  'SupportsExpand?': 'boolean',
  'SupportsGet?': 'boolean',
  'SupportsGetCapacity?': 'boolean',
  'SupportsListSnapshots?': 'boolean',
  'SupportsListVolumes?': 'boolean',
  'SupportsListVolumesAttachedNodes?': 'boolean',
  'SupportsReadOnlyAttach?': 'boolean',
})

export type CSIControllerInfoSchema = typeof CSIControllerInfoSchema.infer

export const CSITopologySchema = type({ 'Segments?': type({ '[string]': 'string' }) })

export type CSITopologySchema = typeof CSITopologySchema.infer

export const CSINodeInfoSchema = type({
  'AccessibleTopology?': CSITopologySchema,
  'ID?': 'string',
  'MaxVolumes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'RequiresNodeStageVolume?': 'boolean',
  'SupportsCondition?': 'boolean',
  'SupportsExpand?': 'boolean',
  'SupportsStats?': 'boolean',
})

export type CSINodeInfoSchema = typeof CSINodeInfoSchema.infer

export const CSIInfoSchema = type({
  'AllocID?': 'string',
  'ControllerInfo?': CSIControllerInfoSchema,
  'HealthDescription?': 'string',
  'Healthy?': 'boolean',
  'NodeInfo?': CSINodeInfoSchema,
  'PluginID?': 'string',
  'RequiresControllerPlugin?': 'boolean',
  'RequiresTopologies?': 'boolean',
  'UpdateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type CSIInfoSchema = typeof CSIInfoSchema.infer

export const CSIPluginSchema = type({
  'Allocations?': type(AllocationListStubSchema).array(),
  'ControllerRequired?': 'boolean',
  'Controllers?': type({ '[string]': CSIInfoSchema }),
  'ControllersExpected?': 'number.integer',
  'ControllersHealthy?': 'number.integer',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ID?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Nodes?': type({ '[string]': CSIInfoSchema }),
  'NodesExpected?': 'number.integer',
  'NodesHealthy?': 'number.integer',
  'Provider?': 'string',
  'Version?': 'string',
})

export type CSIPluginSchema = typeof CSIPluginSchema.infer

export const CSIPluginListStubSchema = type({
  'ControllerRequired?': 'boolean',
  'ControllersExpected?': 'number.integer',
  'ControllersHealthy?': 'number.integer',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ID?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'NodesExpected?': 'number.integer',
  'NodesHealthy?': 'number.integer',
  'Provider?': 'string',
})

export type CSIPluginListStubSchema = typeof CSIPluginListStubSchema.infer

export const CSIPluginTypeSchema = type('string')

export type CSIPluginTypeSchema = typeof CSIPluginTypeSchema.infer

export const CSISecretsSchema = type({ '[string]': 'string' })

export type CSISecretsSchema = typeof CSISecretsSchema.infer

export const CSISnapshotSchema = type({
  'CreateTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ExternalSourceVolumeID?': 'string',
  'ID?': 'string',
  'IsReady?': 'boolean',
  'Name?': 'string',
  'Parameters?': type({ '[string]': 'string' }),
  'PluginID?': 'string',
  'Secrets?': CSISecretsSchema,
  'SizeBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'SourceVolumeID?': 'string',
})

export type CSISnapshotSchema = typeof CSISnapshotSchema.infer

export const CSISnapshotCreateRequestSchema = type({
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
  'Snapshots?': type(CSISnapshotSchema).array(),
})

export type CSISnapshotCreateRequestSchema = typeof CSISnapshotCreateRequestSchema.infer

export const CSISnapshotCreateResponseSchema = type({
  'KnownLeader?': 'boolean',
  'LastContact?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'NextToken?': 'string',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Snapshots?': type(CSISnapshotSchema).array(),
})

export type CSISnapshotCreateResponseSchema = typeof CSISnapshotCreateResponseSchema.infer

export const CSISnapshotListResponseSchema = type({
  'KnownLeader?': 'boolean',
  'LastContact?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'NextToken?': 'string',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Snapshots?': type(CSISnapshotSchema).array(),
})

export type CSISnapshotListResponseSchema = typeof CSISnapshotListResponseSchema.infer

export const CSITopologyRequestSchema = type({
  'Preferred?': type(CSITopologySchema).array(),
  'Required?': type(CSITopologySchema).array(),
})

export type CSITopologyRequestSchema = typeof CSITopologyRequestSchema.infer

export const CSIVolumeCapabilitySchema = type({
  'AccessMode?': 'string',
  'AttachmentMode?': 'string',
})

export type CSIVolumeCapabilitySchema = typeof CSIVolumeCapabilitySchema.infer

export const CSIVolumeSchema = type({
  'AccessMode?': 'string',
  'Allocations?': type(AllocationListStubSchema).array(),
  'AttachmentMode?': 'string',
  'Capacity?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'CloneID?': 'string',
  'Context?': type({ '[string]': 'string' }),
  'ControllerRequired?': 'boolean',
  'ControllersExpected?': 'number.integer',
  'ControllersHealthy?': 'number.integer',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ExternalID?': 'string',
  'ID?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'MountOptions?': CSIMountOptionsSchema,
  'Name?': 'string',
  'Namespace?': 'string',
  'NodesExpected?': 'number.integer',
  'NodesHealthy?': 'number.integer',
  'Parameters?': type({ '[string]': 'string' }),
  'PluginID?': 'string',
  'Provider?': 'string',
  'ProviderVersion?': 'string',
  'ReadAllocs?': type({ '[string]': AllocationSchema }),
  'RequestedCapabilities?': type(CSIVolumeCapabilitySchema).array(),
  'RequestedCapacityMax?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'RequestedCapacityMin?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'RequestedTopologies?': CSITopologyRequestSchema,
  'ResourceExhausted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Schedulable?': 'boolean',
  'Secrets?': CSISecretsSchema,
  'SnapshotID?': 'string',
  'Topologies?': type(CSITopologySchema).array(),
  'WriteAllocs?': type({ '[string]': AllocationSchema }),
})

export type CSIVolumeSchema = typeof CSIVolumeSchema.infer

export const CSIVolumeAccessModeSchema = type('string')

export type CSIVolumeAccessModeSchema = typeof CSIVolumeAccessModeSchema.infer

export const CSIVolumeAttachmentModeSchema = type('string')

export type CSIVolumeAttachmentModeSchema = typeof CSIVolumeAttachmentModeSchema.infer

export const CSIVolumeCreateRequestSchema = type({
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
  'Volumes?': type(CSIVolumeSchema).array(),
})

export type CSIVolumeCreateRequestSchema = typeof CSIVolumeCreateRequestSchema.infer

export const CSIVolumeExternalStubSchema = type({
  'CapacityBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'CloneID?': 'string',
  'ExternalID?': 'string',
  'IsAbnormal?': 'boolean',
  'PublishedExternalNodeIDs?': 'string[]',
  'SnapshotID?': 'string',
  'Status?': 'string',
  'VolumeContext?': type({ '[string]': 'string' }),
})

export type CSIVolumeExternalStubSchema = typeof CSIVolumeExternalStubSchema.infer

export const CSIVolumeListExternalResponseSchema = type({
  'NextToken?': 'string',
  'Volumes?': type(CSIVolumeExternalStubSchema).array(),
})

export type CSIVolumeListExternalResponseSchema = typeof CSIVolumeListExternalResponseSchema.infer

export const CSIVolumeListStubSchema = type({
  'AccessMode?': 'string',
  'AttachmentMode?': 'string',
  'ControllerRequired?': 'boolean',
  'ControllersExpected?': 'number.integer',
  'ControllersHealthy?': 'number.integer',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'CurrentReaders?': 'number.integer',
  'CurrentWriters?': 'number.integer',
  'ExternalID?': 'string',
  'ID?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
  'Namespace?': 'string',
  'NodesExpected?': 'number.integer',
  'NodesHealthy?': 'number.integer',
  'PluginID?': 'string',
  'Provider?': 'string',
  'ResourceExhausted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Schedulable?': 'boolean',
  'Topologies?': type(CSITopologySchema).array(),
})

export type CSIVolumeListStubSchema = typeof CSIVolumeListStubSchema.infer

export const CSIVolumeRegisterRequestSchema = type({
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
  'Volumes?': type(CSIVolumeSchema).array(),
})

export type CSIVolumeRegisterRequestSchema = typeof CSIVolumeRegisterRequestSchema.infer

export const ConsulMeshConfigEntrySchema = type('unknown')

export type ConsulMeshConfigEntrySchema = typeof ConsulMeshConfigEntrySchema.infer

export const ContextSchema = type('string')

export type ContextSchema = typeof ContextSchema.infer

export const DeploymentStateSchema = type({
  'AutoRevert?': 'boolean',
  'DesiredCanaries?': 'number.integer',
  'DesiredTotal?': 'number.integer',
  'HealthyAllocs?': 'number.integer',
  'PlacedAllocs?': 'number.integer',
  'PlacedCanaries?': 'string[]',
  'ProgressDeadline?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Promoted?': 'boolean',
  'RequireProgressBy?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'UnhealthyAllocs?': 'number.integer',
})

export type DeploymentStateSchema = typeof DeploymentStateSchema.infer

export const DeploymentSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ID?': 'string',
  'IsMultiregion?': 'boolean',
  'JobCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'JobID?': 'string',
  'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'JobSpecModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'JobVersion?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Namespace?': 'string',
  'Status?': 'string',
  'StatusDescription?': 'string',
  'TaskGroups?': type({ '[string]': DeploymentStateSchema }),
})

export type DeploymentSchema = typeof DeploymentSchema.infer

export const DeploymentAllocHealthRequestSchema = type({
  'DeploymentID?': 'string',
  'HealthyAllocationIDs?': 'string[]',
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
  'UnhealthyAllocationIDs?': 'string[]',
})

export type DeploymentAllocHealthRequestSchema = typeof DeploymentAllocHealthRequestSchema.infer

export const DeploymentPauseRequestSchema = type({
  'DeploymentID?': 'string',
  'Namespace?': 'string',
  'Pause?': 'boolean',
  'Region?': 'string',
  'SecretID?': 'string',
})

export type DeploymentPauseRequestSchema = typeof DeploymentPauseRequestSchema.infer

export const DeploymentPromoteRequestSchema = type({
  'All?': 'boolean',
  'DeploymentID?': 'string',
  'Groups?': 'string[]',
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
})

export type DeploymentPromoteRequestSchema = typeof DeploymentPromoteRequestSchema.infer

export const DeploymentUnblockRequestSchema = type({
  'DeploymentID?': 'string',
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
})

export type DeploymentUnblockRequestSchema = typeof DeploymentUnblockRequestSchema.infer

export const DeploymentUpdateResponseSchema = type({
  'DeploymentModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'EvalCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'EvalID?': 'string',
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'RevertedJobVersion?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type DeploymentUpdateResponseSchema = typeof DeploymentUpdateResponseSchema.infer

export const DesiredUpdatesSchema = type({
  'Canary?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'DestructiveUpdate?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Ignore?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'InPlaceUpdate?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Migrate?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Place?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Preemptions?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Stop?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type DesiredUpdatesSchema = typeof DesiredUpdatesSchema.infer

export const DrainMetadataSchema = type({
  'AccessorID?': 'string',
  'Meta?': type({ '[string]': 'string' }),
  'StartedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Status?': 'string',
  'UpdatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DrainMetadataSchema = typeof DrainMetadataSchema.infer

export const DrainSpecSchema = type({
  'Deadline?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'IgnoreSystemJobs?': 'boolean',
})

export type DrainSpecSchema = typeof DrainSpecSchema.infer

export const DrainStatusSchema = type('string')

export type DrainStatusSchema = typeof DrainStatusSchema.infer

export const DrainStrategySchema = type({
  'Deadline?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ForceDeadline?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'IgnoreSystemJobs?': 'boolean',
  'StartedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DrainStrategySchema = typeof DrainStrategySchema.infer

export const DriverInfoSchema = type({
  'Attributes?': type({ '[string]': 'string' }),
  'Detected?': 'boolean',
  'HealthDescription?': 'string',
  'Healthy?': 'boolean',
  'UpdateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DriverInfoSchema = typeof DriverInfoSchema.infer

export const DurationSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )

export type DurationSchema = typeof DurationSchema.infer

export const EvalOptionsSchema = type({ 'ForceReschedule?': 'boolean' })

export type EvalOptionsSchema = typeof EvalOptionsSchema.infer

export const EvaluationStubSchema = type({
  'BlockedEval?': 'string',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'CreateTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'DeploymentID?': 'string',
  'ID?': 'string',
  'JobID?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ModifyTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Namespace?': 'string',
  'NextEval?': 'string',
  'NodeID?': 'string',
  'PreviousEval?': 'string',
  'Priority?': 'number.integer',
  'Status?': 'string',
  'StatusDescription?': 'string',
  'TriggeredBy?': 'string',
  'Type?': 'string',
  'WaitUntil?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type EvaluationStubSchema = typeof EvaluationStubSchema.infer

export const EvaluationSchema = type({
  'AnnotatePlan?': 'boolean',
  'BlockedEval?': 'string',
  'ClassEligibility?': type({ '[string]': 'boolean' }),
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'CreateTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'DeploymentID?': 'string',
  'EscapedComputedClass?': 'boolean',
  'FailedTGAllocs?': type({ '[string]': AllocationMetricSchema }),
  'ID?': 'string',
  'JobID?': 'string',
  'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ModifyTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Namespace?': 'string',
  'NextEval?': 'string',
  'NodeID?': 'string',
  'NodeModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'PreviousEval?': 'string',
  'Priority?': 'number.integer',
  'QueuedAllocations?': type({ '[string]': 'number.integer' }),
  'QuotaLimitReached?': 'string',
  'RelatedEvals?': type(EvaluationStubSchema).array(),
  'SnapshotIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Status?': 'string',
  'StatusDescription?': 'string',
  'TriggeredBy?': 'string',
  'Type?': 'string',
  'Wait?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'WaitUntil?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type EvaluationSchema = typeof EvaluationSchema.infer

export const FieldDiffSchema = type({
  'Annotations?': 'string[]',
  'Name?': 'string',
  'New?': 'string',
  'Old?': 'string',
  'Type?': 'string',
})

export type FieldDiffSchema = typeof FieldDiffSchema.infer

export const FuzzyMatchSchema = type({ 'ID?': 'string', 'Scope?': 'string[]' })

export type FuzzyMatchSchema = typeof FuzzyMatchSchema.infer

export const FuzzySearchRequestSchema = type({
  'AllowStale?': 'boolean',
  'AuthToken?': 'string',
  'Context?': 'string',
  'Filter?': 'string',
  'Headers?': type({ '[string]': 'string' }),
  'Namespace?': 'string',
  'NextToken?': 'string',
  'Params?': type({ '[string]': 'string' }),
  'PerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Prefix?': 'string',
  'Region?': 'string',
  'Reverse?': 'boolean',
  'Text?': 'string',
  'WaitIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'WaitTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type FuzzySearchRequestSchema = typeof FuzzySearchRequestSchema.infer

export const FuzzySearchResponseSchema = type({
  'KnownLeader?': 'boolean',
  'LastContact?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Matches?': type({ '[string]': type(FuzzyMatchSchema).array() }),
  'NextToken?': 'string',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Truncations?': type({ '[string]': 'boolean' }),
})

export type FuzzySearchResponseSchema = typeof FuzzySearchResponseSchema.infer

export const GaugeValueSchema = type({
  'Labels?': type({ '[string]': 'string' }),
  'Name?': 'string',
  'Value?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type GaugeValueSchema = typeof GaugeValueSchema.infer

export const HostNetworkInfoSchema = type({
  'CIDR?': 'string',
  'Interface?': 'string',
  'Name?': 'string',
  'ReservedPorts?': 'string',
})

export type HostNetworkInfoSchema = typeof HostNetworkInfoSchema.infer

export const HostVolumeInfoSchema = type({ 'Path?': 'string', 'ReadOnly?': 'boolean' })

export type HostVolumeInfoSchema = typeof HostVolumeInfoSchema.infer

export const JobChildrenSummarySchema = type({
  'Dead?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Pending?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Running?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type JobChildrenSummarySchema = typeof JobChildrenSummarySchema.infer

export const JobDeregisterResponseSchema = type({
  'EvalCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'EvalID?': 'string',
  'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'KnownLeader?': 'boolean',
  'LastContact?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'NextToken?': 'string',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type JobDeregisterResponseSchema = typeof JobDeregisterResponseSchema.infer

export const ObjectDiffSchema = scope({
  FieldDiffSchema: FieldDiffSchema,
  ObjectDiffSchema: {
    'Fields?': 'FieldDiffSchema[]',
    'Name?': 'string',
    'Objects?': 'ObjectDiffSchema[]',
    'Type?': 'string',
  },
}).export().ObjectDiffSchema

export type ObjectDiffSchema = typeof ObjectDiffSchema.infer

export const TaskDiffSchema = type({
  'Annotations?': 'string[]',
  'Fields?': type(FieldDiffSchema).array(),
  'Name?': 'string',
  'Objects?': type(ObjectDiffSchema).array(),
  'Type?': 'string',
})

export type TaskDiffSchema = typeof TaskDiffSchema.infer

export const TaskGroupDiffSchema = type({
  'Fields?': type(FieldDiffSchema).array(),
  'Name?': 'string',
  'Objects?': type(ObjectDiffSchema).array(),
  'Tasks?': type(TaskDiffSchema).array(),
  'Type?': 'string',
  'Updates?': type({ '[string]': 'number.integer >= 0 & number.integer <= 18446744073709552000' }),
})

export type TaskGroupDiffSchema = typeof TaskGroupDiffSchema.infer

export const JobDiffSchema = type({
  'Fields?': type(FieldDiffSchema).array(),
  'ID?': 'string',
  'Objects?': type(ObjectDiffSchema).array(),
  'TaskGroups?': type(TaskGroupDiffSchema).array(),
  'Type?': 'string',
})

export type JobDiffSchema = typeof JobDiffSchema.infer

export const JobDispatchRequestSchema = type({
  'JobID?': 'string',
  'Meta?': type({ '[string]': 'string' }),
  'Payload?': 'string',
})

export type JobDispatchRequestSchema = typeof JobDispatchRequestSchema.infer

export const JobDispatchResponseSchema = type({
  'DispatchedJobID?': 'string',
  'EvalCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'EvalID?': 'string',
  'JobCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type JobDispatchResponseSchema = typeof JobDispatchResponseSchema.infer

export const JobEvaluateRequestSchema = type({
  'EvalOptions?': EvalOptionsSchema,
  'JobID?': 'string',
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
})

export type JobEvaluateRequestSchema = typeof JobEvaluateRequestSchema.infer

export const TaskGroupSummarySchema = type({
  'Complete?': 'number.integer',
  'Failed?': 'number.integer',
  'Lost?': 'number.integer',
  'Queued?': 'number.integer',
  'Running?': 'number.integer',
  'Starting?': 'number.integer',
  'Unknown?': 'number.integer',
})

export type TaskGroupSummarySchema = typeof TaskGroupSummarySchema.infer

export const JobSummarySchema = type({
  'Children?': JobChildrenSummarySchema,
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'JobID?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Namespace?': 'string',
  'Summary?': type({ '[string]': TaskGroupSummarySchema }),
})

export type JobSummarySchema = typeof JobSummarySchema.infer

export const JobListStubSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Datacenters?': 'string[]',
  'ID?': 'string',
  'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'JobSummary?': JobSummarySchema,
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
  'Namespace?': 'string',
  'ParameterizedJob?': 'boolean',
  'ParentID?': 'string',
  'Periodic?': 'boolean',
  'Priority?': 'number.integer',
  'Status?': 'string',
  'StatusDescription?': 'string',
  'Stop?': 'boolean',
  'SubmitTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Type?': 'string',
})

export type JobListStubSchema = typeof JobListStubSchema.infer

export const JobPlanRequestSchema = type({
  'Diff?': 'boolean',
  'Job?': JobSchema,
  'Namespace?': 'string',
  'PolicyOverride?': 'boolean',
  'Region?': 'string',
  'SecretID?': 'string',
})

export type JobPlanRequestSchema = typeof JobPlanRequestSchema.infer

export const PlanAnnotationsSchema = type({
  'DesiredTGUpdates?': type({ '[string]': DesiredUpdatesSchema }),
  'PreemptedAllocs?': type(AllocationListStubSchema).array(),
})

export type PlanAnnotationsSchema = typeof PlanAnnotationsSchema.infer

export const JobPlanResponseSchema = type({
  'Annotations?': PlanAnnotationsSchema,
  'CreatedEvals?': type(EvaluationSchema).array(),
  'Diff?': JobDiffSchema,
  'FailedTGAllocs?': type({ '[string]': AllocationMetricSchema }),
  'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'NextPeriodicLaunch?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Warnings?': 'string',
})

export type JobPlanResponseSchema = typeof JobPlanResponseSchema.infer

export const JobRegisterRequestSchema = type({
  'EnforceIndex?': 'boolean',
  'EvalPriority?': 'number.integer',
  'Job?': JobSchema,
  'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Namespace?': 'string',
  'PolicyOverride?': 'boolean',
  'PreserveCounts?': 'boolean',
  'Region?': 'string',
  'SecretID?': 'string',
})

export type JobRegisterRequestSchema = typeof JobRegisterRequestSchema.infer

export const JobRegisterResponseSchema = type({
  'EvalCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'EvalID?': 'string',
  'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'KnownLeader?': 'boolean',
  'LastContact?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'NextToken?': 'string',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Warnings?': 'string',
})

export type JobRegisterResponseSchema = typeof JobRegisterResponseSchema.infer

export const JobRevertRequestSchema = type({
  'ConsulToken?': 'string',
  'EnforcePriorVersion?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'JobID?': 'string',
  'JobVersion?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
  'VaultToken?': 'string',
})

export type JobRevertRequestSchema = typeof JobRevertRequestSchema.infer

export const ScalingEventSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Error?': 'boolean',
  'EvalID?': 'string',
  'Message?': 'string',
  'Meta?': type({ '[string]': 'unknown' }),
  'PreviousCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Time?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type ScalingEventSchema = typeof ScalingEventSchema.infer

export const TaskGroupScaleStatusSchema = type({
  'Desired?': 'number.integer',
  'Events?': type(ScalingEventSchema).array(),
  'Healthy?': 'number.integer',
  'Placed?': 'number.integer',
  'Running?': 'number.integer',
  'Unhealthy?': 'number.integer',
})

export type TaskGroupScaleStatusSchema = typeof TaskGroupScaleStatusSchema.infer

export const JobScaleStatusResponseSchema = type({
  'JobCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'JobID?': 'string',
  'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'JobStopped?': 'boolean',
  'Namespace?': 'string',
  'TaskGroups?': type({ '[string]': TaskGroupScaleStatusSchema }),
})

export type JobScaleStatusResponseSchema = typeof JobScaleStatusResponseSchema.infer

export const JobStabilityRequestSchema = type({
  'JobID?': 'string',
  'JobVersion?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
  'Stable?': 'boolean',
})

export type JobStabilityRequestSchema = typeof JobStabilityRequestSchema.infer

export const JobStabilityResponseSchema = type({
  'Index?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type JobStabilityResponseSchema = typeof JobStabilityResponseSchema.infer

export const JobValidateRequestSchema = type({
  'Job?': JobSchema,
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
})

export type JobValidateRequestSchema = typeof JobValidateRequestSchema.infer

export const JobValidateResponseSchema = type({
  'DriverConfigValidated?': 'boolean',
  'Error?': 'string',
  'ValidationErrors?': 'string[]',
  'Warnings?': 'string',
})

export type JobValidateResponseSchema = typeof JobValidateResponseSchema.infer

export const JobVersionsResponseSchema = type({
  'Diffs?': type(JobDiffSchema).array(),
  'KnownLeader?': 'boolean',
  'LastContact?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'NextToken?': 'string',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Versions?': type(JobSchema).array(),
})

export type JobVersionsResponseSchema = typeof JobVersionsResponseSchema.infer

export const JobsParseRequestSchema = type({
  'Canonicalize?': 'boolean',
  'JobHCL?': 'string',
  'hclv1?': 'boolean',
})

export type JobsParseRequestSchema = typeof JobsParseRequestSchema.infer

export const SampledValueSchema = type({
  'Count?': 'number.integer',
  'Labels?': type({ '[string]': 'string' }),
  'Max?': 'number',
  'Mean?': 'number',
  'Min?': 'number',
  'Name?': 'string',
  'Rate?': 'number',
  'Stddev?': 'number',
  'Sum?': 'number',
})

export type SampledValueSchema = typeof SampledValueSchema.infer

export const PointValueSchema = type({
  'Name?': 'string',
  'Points?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).array(),
})

export type PointValueSchema = typeof PointValueSchema.infer

export const MetricsSummarySchema = type({
  'Counters?': type(SampledValueSchema).array(),
  'Gauges?': type(GaugeValueSchema).array(),
  'Points?': type(PointValueSchema).array(),
  'Samples?': type(SampledValueSchema).array(),
  'Timestamp?': 'string',
})

export type MetricsSummarySchema = typeof MetricsSummarySchema.infer

export const NamespaceCapabilitiesSchema = type({
  'DisabledTaskDrivers?': 'string[]',
  'EnabledTaskDrivers?': 'string[]',
})

export type NamespaceCapabilitiesSchema = typeof NamespaceCapabilitiesSchema.infer

export const NamespaceSchema = type({
  'Capabilities?': NamespaceCapabilitiesSchema,
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Description?': 'string',
  'Meta?': type({ '[string]': 'string' }),
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
  'Quota?': 'string',
})

export type NamespaceSchema = typeof NamespaceSchema.infer

export const NodeEventSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Details?': type({ '[string]': 'string' }),
  'Message?': 'string',
  'Subsystem?': 'string',
  'Timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type NodeEventSchema = typeof NodeEventSchema.infer

export const NodeCpuResourcesSchema = type({
  'CpuShares?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ReservableCpuCores?': type('number.integer >= 0 & number.integer <= 65535').array(),
  'TotalCpuCores?': 'number.integer >= 0 & number.integer <= 65535',
})

export type NodeCpuResourcesSchema = typeof NodeCpuResourcesSchema.infer

export const NodeDeviceLocalitySchema = type({ 'PciBusID?': 'string' })

export type NodeDeviceLocalitySchema = typeof NodeDeviceLocalitySchema.infer

export const NodeDeviceSchema = type({
  'HealthDescription?': 'string',
  'Healthy?': 'boolean',
  'ID?': 'string',
  'Locality?': NodeDeviceLocalitySchema,
})

export type NodeDeviceSchema = typeof NodeDeviceSchema.infer

export const NodeDeviceResourceSchema = type({
  'Attributes?': type({ '[string]': AttributeSchema }),
  'Instances?': type(NodeDeviceSchema).array(),
  'Name?': 'string',
  'Type?': 'string',
  'Vendor?': 'string',
})

export type NodeDeviceResourceSchema = typeof NodeDeviceResourceSchema.infer

export const NodeDiskResourcesSchema = type({
  'DiskMB?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type NodeDiskResourcesSchema = typeof NodeDiskResourcesSchema.infer

export const NodeMemoryResourcesSchema = type({
  'MemoryMB?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type NodeMemoryResourcesSchema = typeof NodeMemoryResourcesSchema.infer

export const NodeResourcesSchema = type({
  'Cpu?': NodeCpuResourcesSchema,
  'Devices?': type(NodeDeviceResourceSchema).array(),
  'Disk?': NodeDiskResourcesSchema,
  'MaxDynamicPort?': 'number.integer',
  'Memory?': NodeMemoryResourcesSchema,
  'MinDynamicPort?': 'number.integer',
  'Networks?': type(NetworkResourceSchema).array(),
})

export type NodeResourcesSchema = typeof NodeResourcesSchema.infer

export const NodeReservedCpuResourcesSchema = type({
  'CpuShares?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type NodeReservedCpuResourcesSchema = typeof NodeReservedCpuResourcesSchema.infer

export const NodeReservedDiskResourcesSchema = type({
  'DiskMB?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type NodeReservedDiskResourcesSchema = typeof NodeReservedDiskResourcesSchema.infer

export const NodeReservedMemoryResourcesSchema = type({
  'MemoryMB?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type NodeReservedMemoryResourcesSchema = typeof NodeReservedMemoryResourcesSchema.infer

export const NodeReservedNetworkResourcesSchema = type({ 'ReservedHostPorts?': 'string' })

export type NodeReservedNetworkResourcesSchema = typeof NodeReservedNetworkResourcesSchema.infer

export const NodeReservedResourcesSchema = type({
  'Cpu?': NodeReservedCpuResourcesSchema,
  'Disk?': NodeReservedDiskResourcesSchema,
  'Memory?': NodeReservedMemoryResourcesSchema,
  'Networks?': NodeReservedNetworkResourcesSchema,
})

export type NodeReservedResourcesSchema = typeof NodeReservedResourcesSchema.infer

export const NodeSchema = type({
  'Attributes?': type({ '[string]': 'string' }),
  'CSIControllerPlugins?': type({ '[string]': CSIInfoSchema }),
  'CSINodePlugins?': type({ '[string]': CSIInfoSchema }),
  'CgroupParent?': 'string',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Datacenter?': 'string',
  'Drain?': 'boolean',
  'DrainStrategy?': DrainStrategySchema,
  'Drivers?': type({ '[string]': DriverInfoSchema }),
  'Events?': type(NodeEventSchema).array(),
  'HTTPAddr?': 'string',
  'HostNetworks?': type({ '[string]': HostNetworkInfoSchema }),
  'HostVolumes?': type({ '[string]': HostVolumeInfoSchema }),
  'ID?': 'string',
  'LastDrain?': DrainMetadataSchema,
  'Links?': type({ '[string]': 'string' }),
  'Meta?': type({ '[string]': 'string' }),
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
  'NodeClass?': 'string',
  'NodeResources?': NodeResourcesSchema,
  'Reserved?': ResourcesSchema,
  'ReservedResources?': NodeReservedResourcesSchema,
  'Resources?': ResourcesSchema,
  'SchedulingEligibility?': 'string',
  'Status?': 'string',
  'StatusDescription?': 'string',
  'StatusUpdatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'TLSEnabled?': 'boolean',
})

export type NodeSchema = typeof NodeSchema.infer

export const NodeDrainUpdateResponseSchema = type({
  'EvalCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'EvalIDs?': 'string[]',
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'NodeModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type NodeDrainUpdateResponseSchema = typeof NodeDrainUpdateResponseSchema.infer

export const NodeEligibilityUpdateResponseSchema = type({
  'EvalCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'EvalIDs?': 'string[]',
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'NodeModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type NodeEligibilityUpdateResponseSchema = typeof NodeEligibilityUpdateResponseSchema.infer

export const NodeListStubSchema = type({
  'Address?': 'string',
  'Attributes?': type({ '[string]': 'string' }),
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Datacenter?': 'string',
  'Drain?': 'boolean',
  'Drivers?': type({ '[string]': DriverInfoSchema }),
  'ID?': 'string',
  'LastDrain?': DrainMetadataSchema,
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
  'NodeClass?': 'string',
  'NodeResources?': NodeResourcesSchema,
  'ReservedResources?': NodeReservedResourcesSchema,
  'SchedulingEligibility?': 'string',
  'Status?': 'string',
  'StatusDescription?': 'string',
  'Version?': 'string',
})

export type NodeListStubSchema = typeof NodeListStubSchema.infer

export const NodePurgeResponseSchema = type({
  'EvalCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'EvalIDs?': 'string[]',
  'NodeModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type NodePurgeResponseSchema = typeof NodePurgeResponseSchema.infer

export const NodeUpdateDrainRequestSchema = type({
  'DrainSpec?': DrainSpecSchema,
  'MarkEligible?': 'boolean',
  'Meta?': type({ '[string]': 'string' }),
  'NodeID?': 'string',
})

export type NodeUpdateDrainRequestSchema = typeof NodeUpdateDrainRequestSchema.infer

export const NodeUpdateEligibilityRequestSchema = type({
  'Eligibility?': 'string',
  'NodeID?': 'string',
})

export type NodeUpdateEligibilityRequestSchema = typeof NodeUpdateEligibilityRequestSchema.infer

export const OneTimeTokenSchema = type({
  'AccessorID?': 'string',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ExpiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'OneTimeSecretID?': 'string',
})

export type OneTimeTokenSchema = typeof OneTimeTokenSchema.infer

export const OneTimeTokenExchangeRequestSchema = type({ 'OneTimeSecretID?': 'string' })

export type OneTimeTokenExchangeRequestSchema = typeof OneTimeTokenExchangeRequestSchema.infer

export const ServerHealthSchema = type({
  'Address?': 'string',
  'Healthy?': 'boolean',
  'ID?': 'string',
  'LastContact?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'LastTerm?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Leader?': 'boolean',
  'Name?': 'string',
  'SerfStatus?': 'string',
  'StableSince?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Version?': 'string',
  'Voter?': 'boolean',
})

export type ServerHealthSchema = typeof ServerHealthSchema.infer

export const OperatorHealthReplySchema = type({
  'FailureTolerance?': 'number.integer',
  'Healthy?': 'boolean',
  'Servers?': type(ServerHealthSchema).array(),
})

export type OperatorHealthReplySchema = typeof OperatorHealthReplySchema.infer

export const PeriodicForceResponseSchema = type({
  'EvalCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'EvalID?': 'string',
  'Index?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type PeriodicForceResponseSchema = typeof PeriodicForceResponseSchema.infer

export const PreemptionConfigSchema = type({
  'BatchSchedulerEnabled?': 'boolean',
  'ServiceSchedulerEnabled?': 'boolean',
  'SysBatchSchedulerEnabled?': 'boolean',
  'SystemSchedulerEnabled?': 'boolean',
})

export type PreemptionConfigSchema = typeof PreemptionConfigSchema.infer

export const QuotaLimitSchema = type({
  'Hash?': 'string',
  'Region?': 'string',
  'RegionLimit?': ResourcesSchema,
  'VariablesLimit?': 'number.integer',
})

export type QuotaLimitSchema = typeof QuotaLimitSchema.infer

export const QuotaSpecSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Description?': 'string',
  'Limits?': type(QuotaLimitSchema).array(),
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
})

export type QuotaSpecSchema = typeof QuotaSpecSchema.infer

export const QuotasSchema = type('unknown')

export type QuotasSchema = typeof QuotasSchema.infer

export const RaftServerSchema = type({
  'Address?': 'string',
  'ID?': 'string',
  'Leader?': 'boolean',
  'Node?': 'string',
  'RaftProtocol?': 'string',
  'Voter?': 'boolean',
})

export type RaftServerSchema = typeof RaftServerSchema.infer

export const RaftConfigurationSchema = type({
  'Index?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Servers?': type(RaftServerSchema).array(),
})

export type RaftConfigurationSchema = typeof RaftConfigurationSchema.infer

export const ScalingPolicyListStubSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Enabled?': 'boolean',
  'ID?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Target?': type({ '[string]': 'string' }),
  'Type?': 'string',
})

export type ScalingPolicyListStubSchema = typeof ScalingPolicyListStubSchema.infer

export const ScalingRequestSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Error?': 'boolean',
  'Message?': 'string',
  'Meta?': type({ '[string]': 'unknown' }),
  'Namespace?': 'string',
  'PolicyOverride?': 'boolean',
  'Region?': 'string',
  'SecretID?': 'string',
  'Target?': type({ '[string]': 'string' }),
})

export type ScalingRequestSchema = typeof ScalingRequestSchema.infer

export const SchedulerAlgorithmSchema = type('string')

export type SchedulerAlgorithmSchema = typeof SchedulerAlgorithmSchema.infer

export const SchedulerConfigurationSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'MemoryOversubscriptionEnabled?': 'boolean',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'PauseEvalBroker?': 'boolean',
  'PreemptionConfig?': PreemptionConfigSchema,
  'RejectJobRegistration?': 'boolean',
  'SchedulerAlgorithm?': 'string',
})

export type SchedulerConfigurationSchema = typeof SchedulerConfigurationSchema.infer

export const SchedulerConfigurationResponseSchema = type({
  'KnownLeader?': 'boolean',
  'LastContact?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'NextToken?': 'string',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'SchedulerConfig?': SchedulerConfigurationSchema,
})

export type SchedulerConfigurationResponseSchema = typeof SchedulerConfigurationResponseSchema.infer

export const SchedulerSetConfigurationResponseSchema = type({
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Updated?': 'boolean',
})

export type SchedulerSetConfigurationResponseSchema =
  typeof SchedulerSetConfigurationResponseSchema.infer

export const SearchRequestSchema = type({
  'AllowStale?': 'boolean',
  'AuthToken?': 'string',
  'Context?': 'string',
  'Filter?': 'string',
  'Headers?': type({ '[string]': 'string' }),
  'Namespace?': 'string',
  'NextToken?': 'string',
  'Params?': type({ '[string]': 'string' }),
  'PerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Prefix?': 'string',
  'Region?': 'string',
  'Reverse?': 'boolean',
  'WaitIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'WaitTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type SearchRequestSchema = typeof SearchRequestSchema.infer

export const SearchResponseSchema = type({
  'KnownLeader?': 'boolean',
  'LastContact?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Matches?': type({ '[string]': 'string[]' }),
  'NextToken?': 'string',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Truncations?': type({ '[string]': 'boolean' }),
})

export type SearchResponseSchema = typeof SearchResponseSchema.infer

export const ServiceRegistrationSchema = type({
  'Address?': 'string',
  'AllocID?': 'string',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Datacenter?': 'string',
  'ID?': 'string',
  'JobID?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Namespace?': 'string',
  'NodeID?': 'string',
  'Port?': 'number.integer',
  'ServiceName?': 'string',
  'Tags?': 'string[]',
})

export type ServiceRegistrationSchema = typeof ServiceRegistrationSchema.infer

export const TimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimeSchema = typeof TimeSchema.infer

export const VariableItemsSchema = type({ '[string]': 'string' })

export type VariableItemsSchema = typeof VariableItemsSchema.infer

export const VariableSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'CreateTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': VariableItemsSchema,
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ModifyTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Namespace?': 'string',
  'Path?': 'string',
})

export type VariableSchema = typeof VariableSchema.infer

export const VariableMetadataSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'CreateTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ModifyTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Namespace?': 'string',
  'Path?': 'string',
})

export type VariableMetadataSchema = typeof VariableMetadataSchema.infer

export const Float32Schema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)

export type Float32Schema = typeof Float32Schema.infer

export const Float64Schema = type('number')

export type Float64Schema = typeof Float64Schema.infer

export const IntSchema = type('number.integer')

export type IntSchema = typeof IntSchema.infer

export const Int8Schema = type('number.integer >= -128 & number.integer <= 127')

export type Int8Schema = typeof Int8Schema.infer

export const Int32Schema = type('number.integer >= -2147483648 & number.integer <= 2147483647')

export type Int32Schema = typeof Int32Schema.infer

export const Int64Schema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )

export type Int64Schema = typeof Int64Schema.infer

export const UintSchema = type('number.integer >= 0')

export type UintSchema = typeof UintSchema.infer

export const Uint8Schema = type('number.integer >= 0 & number.integer <= 255')

export type Uint8Schema = typeof Uint8Schema.infer

export const Uint16Schema = type('number.integer >= 0 & number.integer <= 65535')

export type Uint16Schema = typeof Uint16Schema.infer

export const Uint64Schema = type('number.integer >= 0 & number.integer <= 18446744073709552000')

export type Uint64Schema = typeof Uint64Schema.infer
