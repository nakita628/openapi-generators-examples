import * as z from 'zod'

export const JobACLSchema = z.object({
  Group: z.string().exactOptional(),
  JobID: z.string().exactOptional(),
  Namespace: z.string().exactOptional(),
  Task: z.string().exactOptional(),
})

export type JobACLSchema = z.infer<typeof JobACLSchema>

export const ACLPolicySchema = z.object({
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Description: z.string().exactOptional(),
  JobACL: JobACLSchema.exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Name: z.string().exactOptional(),
  Rules: z.string().exactOptional(),
})

export type ACLPolicySchema = z.infer<typeof ACLPolicySchema>

export const ACLPolicyListStubSchema = z.object({
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Description: z.string().exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Name: z.string().exactOptional(),
})

export type ACLPolicyListStubSchema = z.infer<typeof ACLPolicyListStubSchema>

export const ACLTokenRoleLinkSchema = z.object({
  ID: z.string().exactOptional(),
  Name: z.string().exactOptional(),
})

export type ACLTokenRoleLinkSchema = z.infer<typeof ACLTokenRoleLinkSchema>

export const ACLTokenSchema = z.object({
  AccessorID: z.string().exactOptional(),
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  CreateTime: z.iso.datetime({ offset: true }).exactOptional(),
  ExpirationTTL: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  ExpirationTime: z.iso.datetime({ offset: true }).exactOptional(),
  Global: z.boolean().exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Name: z.string().exactOptional(),
  Policies: z.array(z.string()).exactOptional(),
  Roles: z.array(ACLTokenRoleLinkSchema).exactOptional(),
  SecretID: z.string().exactOptional(),
  Type: z.string().exactOptional(),
})

export type ACLTokenSchema = z.infer<typeof ACLTokenSchema>

export const ACLTokenListStubSchema = z.object({
  AccessorID: z.string().exactOptional(),
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  CreateTime: z.iso.datetime({ offset: true }).exactOptional(),
  Global: z.boolean().exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Name: z.string().exactOptional(),
  Policies: z.array(z.string()).exactOptional(),
  Roles: z.array(ACLTokenRoleLinkSchema).exactOptional(),
  Type: z.string().exactOptional(),
  expiration_time: z.iso.datetime({ offset: true }).exactOptional(),
})

export type ACLTokenListStubSchema = z.infer<typeof ACLTokenListStubSchema>

export const AffinitySchema = z.object({
  LTarget: z.string().exactOptional(),
  Operand: z.string().exactOptional(),
  RTarget: z.string().exactOptional(),
  Weight: z.int().min(-128).max(127).exactOptional(),
})

export type AffinitySchema = z.infer<typeof AffinitySchema>

export const AllocDeploymentStatusSchema = z.object({
  Canary: z.boolean().exactOptional(),
  Healthy: z.boolean().exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Timestamp: z.iso.datetime({ offset: true }).exactOptional(),
})

export type AllocDeploymentStatusSchema = z.infer<typeof AllocDeploymentStatusSchema>

export const AllocStopResponseSchema = z.object({
  EvalID: z.string().exactOptional(),
  Index: z.int().min(0).max(18446744073709552000).exactOptional(),
})

export type AllocStopResponseSchema = z.infer<typeof AllocStopResponseSchema>

export const AllocatedCpuResourcesSchema = z.object({
  CpuShares: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type AllocatedCpuResourcesSchema = z.infer<typeof AllocatedCpuResourcesSchema>

export const AllocatedDeviceResourceSchema = z.object({
  DeviceIDs: z.array(z.string()).exactOptional(),
  Name: z.string().exactOptional(),
  Type: z.string().exactOptional(),
  Vendor: z.string().exactOptional(),
})

export type AllocatedDeviceResourceSchema = z.infer<typeof AllocatedDeviceResourceSchema>

export const AllocatedMemoryResourcesSchema = z.object({
  MemoryMB: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  MemoryMaxMB: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type AllocatedMemoryResourcesSchema = z.infer<typeof AllocatedMemoryResourcesSchema>

export const DNSConfigSchema = z.object({
  Options: z.array(z.string()).exactOptional(),
  Searches: z.array(z.string()).exactOptional(),
  Servers: z.array(z.string()).exactOptional(),
})

export type DNSConfigSchema = z.infer<typeof DNSConfigSchema>

export const PortSchema = z.object({
  HostNetwork: z.string().exactOptional(),
  Label: z.string().exactOptional(),
  To: z.int().exactOptional(),
  Value: z.int().exactOptional(),
})

export type PortSchema = z.infer<typeof PortSchema>

export const NetworkResourceSchema = z.object({
  CIDR: z.string().exactOptional(),
  DNS: DNSConfigSchema.exactOptional(),
  Device: z.string().exactOptional(),
  DynamicPorts: z.array(PortSchema).exactOptional(),
  Hostname: z.string().exactOptional(),
  IP: z.string().exactOptional(),
  MBits: z.int().exactOptional(),
  Mode: z.string().exactOptional(),
  ReservedPorts: z.array(PortSchema).exactOptional(),
})

export type NetworkResourceSchema = z.infer<typeof NetworkResourceSchema>

export const PortMappingSchema = z.object({
  HostIP: z.string().exactOptional(),
  Label: z.string().exactOptional(),
  To: z.int().exactOptional(),
  Value: z.int().exactOptional(),
})

export type PortMappingSchema = z.infer<typeof PortMappingSchema>

export const AllocatedSharedResourcesSchema = z.object({
  DiskMB: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Networks: z.array(NetworkResourceSchema).exactOptional(),
  Ports: z.array(PortMappingSchema).exactOptional(),
})

export type AllocatedSharedResourcesSchema = z.infer<typeof AllocatedSharedResourcesSchema>

export const AllocatedTaskResourcesSchema = z.object({
  Cpu: AllocatedCpuResourcesSchema.exactOptional(),
  Devices: z.array(AllocatedDeviceResourceSchema).exactOptional(),
  Memory: AllocatedMemoryResourcesSchema.exactOptional(),
  Networks: z.array(NetworkResourceSchema).exactOptional(),
})

export type AllocatedTaskResourcesSchema = z.infer<typeof AllocatedTaskResourcesSchema>

export const AllocatedResourcesSchema = z.object({
  Shared: AllocatedSharedResourcesSchema.exactOptional(),
  Tasks: z.record(z.string(), AllocatedTaskResourcesSchema).exactOptional(),
})

export type AllocatedResourcesSchema = z.infer<typeof AllocatedResourcesSchema>

export const DesiredTransitionSchema = z.object({
  Migrate: z.boolean().exactOptional(),
  Reschedule: z.boolean().exactOptional(),
})

export type DesiredTransitionSchema = z.infer<typeof DesiredTransitionSchema>

export const ConstraintSchema = z.object({
  LTarget: z.string().exactOptional(),
  Operand: z.string().exactOptional(),
  RTarget: z.string().exactOptional(),
})

export type ConstraintSchema = z.infer<typeof ConstraintSchema>

export const MigrateStrategySchema = z.object({
  HealthCheck: z.string().exactOptional(),
  HealthyDeadline: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  MaxParallel: z.int().exactOptional(),
  MinHealthyTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type MigrateStrategySchema = z.infer<typeof MigrateStrategySchema>

export const MultiregionRegionSchema = z.object({
  Count: z.int().exactOptional(),
  Datacenters: z.array(z.string()).exactOptional(),
  Meta: z.record(z.string(), z.string()).exactOptional(),
  Name: z.string().exactOptional(),
})

export type MultiregionRegionSchema = z.infer<typeof MultiregionRegionSchema>

export const MultiregionStrategySchema = z.object({
  MaxParallel: z.int().exactOptional(),
  OnFailure: z.string().exactOptional(),
})

export type MultiregionStrategySchema = z.infer<typeof MultiregionStrategySchema>

export const MultiregionSchema = z.object({
  Regions: z.array(MultiregionRegionSchema).exactOptional(),
  Strategy: MultiregionStrategySchema.exactOptional(),
})

export type MultiregionSchema = z.infer<typeof MultiregionSchema>

export const ParameterizedJobConfigSchema = z.object({
  MetaOptional: z.array(z.string()).exactOptional(),
  MetaRequired: z.array(z.string()).exactOptional(),
  Payload: z.string().exactOptional(),
})

export type ParameterizedJobConfigSchema = z.infer<typeof ParameterizedJobConfigSchema>

export const PeriodicConfigSchema = z.object({
  Enabled: z.boolean().exactOptional(),
  ProhibitOverlap: z.boolean().exactOptional(),
  Spec: z.string().exactOptional(),
  SpecType: z.string().exactOptional(),
  TimeZone: z.string().exactOptional(),
})

export type PeriodicConfigSchema = z.infer<typeof PeriodicConfigSchema>

export const ReschedulePolicySchema = z.object({
  Attempts: z.int().exactOptional(),
  Delay: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  DelayFunction: z.string().exactOptional(),
  Interval: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  MaxDelay: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Unlimited: z.boolean().exactOptional(),
})

export type ReschedulePolicySchema = z.infer<typeof ReschedulePolicySchema>

export const SpreadTargetSchema = z.object({
  Percent: z.int().min(0).max(255).exactOptional(),
  Value: z.string().exactOptional(),
})

export type SpreadTargetSchema = z.infer<typeof SpreadTargetSchema>

export const SpreadSchema = z.object({
  Attribute: z.string().exactOptional(),
  SpreadTarget: z.array(SpreadTargetSchema).exactOptional(),
  Weight: z.int().min(-128).max(127).exactOptional(),
})

export type SpreadSchema = z.infer<typeof SpreadSchema>

export const ConsulSchema = z.object({ Namespace: z.string().exactOptional() })

export type ConsulSchema = z.infer<typeof ConsulSchema>

export const EphemeralDiskSchema = z.object({
  Migrate: z.boolean().exactOptional(),
  SizeMB: z.int().exactOptional(),
  Sticky: z.boolean().exactOptional(),
})

export type EphemeralDiskSchema = z.infer<typeof EphemeralDiskSchema>

export const RestartPolicySchema = z.object({
  Attempts: z.int().exactOptional(),
  Delay: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Interval: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Mode: z.string().exactOptional(),
})

export type RestartPolicySchema = z.infer<typeof RestartPolicySchema>

export const ScalingPolicySchema = z.object({
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Enabled: z.boolean().exactOptional(),
  ID: z.string().exactOptional(),
  Max: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Min: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Namespace: z.string().exactOptional(),
  Policy: z.record(z.string(), z.any()).exactOptional(),
  Target: z.record(z.string(), z.string()).exactOptional(),
  Type: z.string().exactOptional(),
})

export type ScalingPolicySchema = z.infer<typeof ScalingPolicySchema>

export const CheckRestartSchema = z.object({
  Grace: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  IgnoreWarnings: z.boolean().exactOptional(),
  Limit: z.int().exactOptional(),
})

export type CheckRestartSchema = z.infer<typeof CheckRestartSchema>

export const ServiceCheckSchema = z.object({
  AddressMode: z.string().exactOptional(),
  Advertise: z.string().exactOptional(),
  Args: z.array(z.string()).exactOptional(),
  Body: z.string().exactOptional(),
  CheckRestart: CheckRestartSchema.exactOptional(),
  Command: z.string().exactOptional(),
  Expose: z.boolean().exactOptional(),
  FailuresBeforeCritical: z.int().exactOptional(),
  GRPCService: z.string().exactOptional(),
  GRPCUseTLS: z.boolean().exactOptional(),
  Header: z.record(z.string(), z.array(z.string())).exactOptional(),
  InitialStatus: z.string().exactOptional(),
  Interval: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Method: z.string().exactOptional(),
  Name: z.string().exactOptional(),
  OnUpdate: z.string().exactOptional(),
  Path: z.string().exactOptional(),
  PortLabel: z.string().exactOptional(),
  Protocol: z.string().exactOptional(),
  SuccessBeforePassing: z.int().exactOptional(),
  TLSSkipVerify: z.boolean().exactOptional(),
  TaskName: z.string().exactOptional(),
  Timeout: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Type: z.string().exactOptional(),
})

export type ServiceCheckSchema = z.infer<typeof ServiceCheckSchema>

export const ConsulIngressServiceSchema = z.object({
  Hosts: z.array(z.string()).exactOptional(),
  Name: z.string().exactOptional(),
})

export type ConsulIngressServiceSchema = z.infer<typeof ConsulIngressServiceSchema>

export const ConsulIngressListenerSchema = z.object({
  Port: z.int().exactOptional(),
  Protocol: z.string().exactOptional(),
  Services: z.array(ConsulIngressServiceSchema).exactOptional(),
})

export type ConsulIngressListenerSchema = z.infer<typeof ConsulIngressListenerSchema>

export const ConsulGatewayTLSConfigSchema = z.object({
  CipherSuites: z.array(z.string()).exactOptional(),
  Enabled: z.boolean().exactOptional(),
  TLSMaxVersion: z.string().exactOptional(),
  TLSMinVersion: z.string().exactOptional(),
})

export type ConsulGatewayTLSConfigSchema = z.infer<typeof ConsulGatewayTLSConfigSchema>

export const ConsulIngressConfigEntrySchema = z.object({
  Listeners: z.array(ConsulIngressListenerSchema).exactOptional(),
  TLS: ConsulGatewayTLSConfigSchema.exactOptional(),
})

export type ConsulIngressConfigEntrySchema = z.infer<typeof ConsulIngressConfigEntrySchema>

export const ConsulGatewayBindAddressSchema = z.object({
  Address: z.string().exactOptional(),
  Name: z.string().exactOptional(),
  Port: z.int().exactOptional(),
})

export type ConsulGatewayBindAddressSchema = z.infer<typeof ConsulGatewayBindAddressSchema>

export const ConsulGatewayProxySchema = z.object({
  Config: z.record(z.string(), z.any()).exactOptional(),
  ConnectTimeout: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  EnvoyDNSDiscoveryType: z.string().exactOptional(),
  EnvoyGatewayBindAddresses: z.record(z.string(), ConsulGatewayBindAddressSchema).exactOptional(),
  EnvoyGatewayBindTaggedAddresses: z.boolean().exactOptional(),
  EnvoyGatewayNoDefaultBind: z.boolean().exactOptional(),
})

export type ConsulGatewayProxySchema = z.infer<typeof ConsulGatewayProxySchema>

export const ConsulLinkedServiceSchema = z.object({
  CAFile: z.string().exactOptional(),
  CertFile: z.string().exactOptional(),
  KeyFile: z.string().exactOptional(),
  Name: z.string().exactOptional(),
  SNI: z.string().exactOptional(),
})

export type ConsulLinkedServiceSchema = z.infer<typeof ConsulLinkedServiceSchema>

export const ConsulTerminatingConfigEntrySchema = z.object({
  Services: z.array(ConsulLinkedServiceSchema).exactOptional(),
})

export type ConsulTerminatingConfigEntrySchema = z.infer<typeof ConsulTerminatingConfigEntrySchema>

export const ConsulGatewaySchema = z.object({
  Ingress: ConsulIngressConfigEntrySchema.exactOptional(),
  Mesh: z.any().exactOptional(),
  Proxy: ConsulGatewayProxySchema.exactOptional(),
  Terminating: ConsulTerminatingConfigEntrySchema.exactOptional(),
})

export type ConsulGatewaySchema = z.infer<typeof ConsulGatewaySchema>

export const ConsulExposePathSchema = z.object({
  ListenerPort: z.string().exactOptional(),
  LocalPathPort: z.int().exactOptional(),
  Path: z.string().exactOptional(),
  Protocol: z.string().exactOptional(),
})

export type ConsulExposePathSchema = z.infer<typeof ConsulExposePathSchema>

export const ConsulExposeConfigSchema = z.object({
  Path: z.array(ConsulExposePathSchema).exactOptional(),
})

export type ConsulExposeConfigSchema = z.infer<typeof ConsulExposeConfigSchema>

export const ConsulMeshGatewaySchema = z.object({ Mode: z.string().exactOptional() })

export type ConsulMeshGatewaySchema = z.infer<typeof ConsulMeshGatewaySchema>

export const ConsulUpstreamSchema = z.object({
  Datacenter: z.string().exactOptional(),
  DestinationName: z.string().exactOptional(),
  DestinationNamespace: z.string().exactOptional(),
  LocalBindAddress: z.string().exactOptional(),
  LocalBindPort: z.int().exactOptional(),
  MeshGateway: ConsulMeshGatewaySchema.exactOptional(),
})

export type ConsulUpstreamSchema = z.infer<typeof ConsulUpstreamSchema>

export const ConsulProxySchema = z.object({
  Config: z.record(z.string(), z.any()).exactOptional(),
  ExposeConfig: ConsulExposeConfigSchema.exactOptional(),
  LocalServiceAddress: z.string().exactOptional(),
  LocalServicePort: z.int().exactOptional(),
  Upstreams: z.array(ConsulUpstreamSchema).exactOptional(),
})

export type ConsulProxySchema = z.infer<typeof ConsulProxySchema>

export const ConsulSidecarServiceSchema = z.object({
  DisableDefaultTCPCheck: z.boolean().exactOptional(),
  Port: z.string().exactOptional(),
  Proxy: ConsulProxySchema.exactOptional(),
  Tags: z.array(z.string()).exactOptional(),
})

export type ConsulSidecarServiceSchema = z.infer<typeof ConsulSidecarServiceSchema>

export const LogConfigSchema = z.object({
  MaxFileSizeMB: z.int().exactOptional(),
  MaxFiles: z.int().exactOptional(),
})

export type LogConfigSchema = z.infer<typeof LogConfigSchema>

export const RequestedDeviceSchema = z.object({
  Affinities: z.array(AffinitySchema).exactOptional(),
  Constraints: z.array(ConstraintSchema).exactOptional(),
  Count: z.int().min(0).max(18446744073709552000).exactOptional(),
  Name: z.string().exactOptional(),
})

export type RequestedDeviceSchema = z.infer<typeof RequestedDeviceSchema>

export const ResourcesSchema = z.object({
  CPU: z.int().exactOptional(),
  Cores: z.int().exactOptional(),
  Devices: z.array(RequestedDeviceSchema).exactOptional(),
  DiskMB: z.int().exactOptional(),
  IOPS: z.int().exactOptional(),
  MemoryMB: z.int().exactOptional(),
  MemoryMaxMB: z.int().exactOptional(),
  Networks: z.array(NetworkResourceSchema).exactOptional(),
})

export type ResourcesSchema = z.infer<typeof ResourcesSchema>

export const SidecarTaskSchema = z.object({
  Config: z.record(z.string(), z.any()).exactOptional(),
  Driver: z.string().exactOptional(),
  Env: z.record(z.string(), z.string()).exactOptional(),
  KillSignal: z.string().exactOptional(),
  KillTimeout: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  LogConfig: LogConfigSchema.exactOptional(),
  Meta: z.record(z.string(), z.string()).exactOptional(),
  Name: z.string().exactOptional(),
  Resources: ResourcesSchema.exactOptional(),
  ShutdownDelay: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  User: z.string().exactOptional(),
})

export type SidecarTaskSchema = z.infer<typeof SidecarTaskSchema>

export const ConsulConnectSchema = z.object({
  Gateway: ConsulGatewaySchema.exactOptional(),
  Native: z.boolean().exactOptional(),
  SidecarService: ConsulSidecarServiceSchema.exactOptional(),
  SidecarTask: SidecarTaskSchema.exactOptional(),
})

export type ConsulConnectSchema = z.infer<typeof ConsulConnectSchema>

export const ServiceSchema = z.object({
  Address: z.string().exactOptional(),
  AddressMode: z.string().exactOptional(),
  CanaryMeta: z.record(z.string(), z.string()).exactOptional(),
  CanaryTags: z.array(z.string()).exactOptional(),
  CheckRestart: CheckRestartSchema.exactOptional(),
  Checks: z.array(ServiceCheckSchema).exactOptional(),
  Connect: ConsulConnectSchema.exactOptional(),
  EnableTagOverride: z.boolean().exactOptional(),
  Meta: z.record(z.string(), z.string()).exactOptional(),
  Name: z.string().exactOptional(),
  OnUpdate: z.string().exactOptional(),
  PortLabel: z.string().exactOptional(),
  Provider: z.string().exactOptional(),
  TaggedAddresses: z.record(z.string(), z.string()).exactOptional(),
  Tags: z.array(z.string()).exactOptional(),
  TaskName: z.string().exactOptional(),
})

export type ServiceSchema = z.infer<typeof ServiceSchema>

export const TaskArtifactSchema = z.object({
  GetterHeaders: z.record(z.string(), z.string()).exactOptional(),
  GetterMode: z.string().exactOptional(),
  GetterOptions: z.record(z.string(), z.string()).exactOptional(),
  GetterSource: z.string().exactOptional(),
  RelativeDest: z.string().exactOptional(),
})

export type TaskArtifactSchema = z.infer<typeof TaskArtifactSchema>

export const TaskCSIPluginConfigSchema = z.object({
  HealthTimeout: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  ID: z.string().exactOptional(),
  MountDir: z.string().exactOptional(),
  StagePublishBaseDir: z.string().exactOptional(),
  Type: z.string().exactOptional(),
})

export type TaskCSIPluginConfigSchema = z.infer<typeof TaskCSIPluginConfigSchema>

export const DispatchPayloadConfigSchema = z.object({ File: z.string().exactOptional() })

export type DispatchPayloadConfigSchema = z.infer<typeof DispatchPayloadConfigSchema>

export const TaskLifecycleSchema = z.object({
  Hook: z.string().exactOptional(),
  Sidecar: z.boolean().exactOptional(),
})

export type TaskLifecycleSchema = z.infer<typeof TaskLifecycleSchema>

export const ChangeScriptSchema = z.object({
  Args: z.array(z.string()).exactOptional(),
  Command: z.string().exactOptional(),
  FailOnError: z.boolean().exactOptional(),
  Timeout: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ChangeScriptSchema = z.infer<typeof ChangeScriptSchema>

export const WaitConfigSchema = z.object({
  Max: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Min: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type WaitConfigSchema = z.infer<typeof WaitConfigSchema>

export const TemplateSchema = z.object({
  ChangeMode: z.string().exactOptional(),
  ChangeScript: ChangeScriptSchema.exactOptional(),
  ChangeSignal: z.string().exactOptional(),
  DestPath: z.string().exactOptional(),
  EmbeddedTmpl: z.string().exactOptional(),
  Envvars: z.boolean().exactOptional(),
  Gid: z.int().exactOptional(),
  LeftDelim: z.string().exactOptional(),
  Perms: z.string().exactOptional(),
  RightDelim: z.string().exactOptional(),
  SourcePath: z.string().exactOptional(),
  Splay: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Uid: z.int().exactOptional(),
  VaultGrace: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Wait: WaitConfigSchema.exactOptional(),
})

export type TemplateSchema = z.infer<typeof TemplateSchema>

export const VaultSchema = z.object({
  ChangeMode: z.string().exactOptional(),
  ChangeSignal: z.string().exactOptional(),
  Env: z.boolean().exactOptional(),
  Namespace: z.string().exactOptional(),
  Policies: z.array(z.string()).exactOptional(),
})

export type VaultSchema = z.infer<typeof VaultSchema>

export const VolumeMountSchema = z.object({
  Destination: z.string().exactOptional(),
  PropagationMode: z.string().exactOptional(),
  ReadOnly: z.boolean().exactOptional(),
  Volume: z.string().exactOptional(),
})

export type VolumeMountSchema = z.infer<typeof VolumeMountSchema>

export const TaskSchema = z.object({
  Affinities: z.array(AffinitySchema).exactOptional(),
  Artifacts: z.array(TaskArtifactSchema).exactOptional(),
  CSIPluginConfig: TaskCSIPluginConfigSchema.exactOptional(),
  Config: z.record(z.string(), z.any()).exactOptional(),
  Constraints: z.array(ConstraintSchema).exactOptional(),
  DispatchPayload: DispatchPayloadConfigSchema.exactOptional(),
  Driver: z.string().exactOptional(),
  Env: z.record(z.string(), z.string()).exactOptional(),
  KillSignal: z.string().exactOptional(),
  KillTimeout: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Kind: z.string().exactOptional(),
  Leader: z.boolean().exactOptional(),
  Lifecycle: TaskLifecycleSchema.exactOptional(),
  LogConfig: LogConfigSchema.exactOptional(),
  Meta: z.record(z.string(), z.string()).exactOptional(),
  Name: z.string().exactOptional(),
  Resources: ResourcesSchema.exactOptional(),
  RestartPolicy: RestartPolicySchema.exactOptional(),
  ScalingPolicies: z.array(ScalingPolicySchema).exactOptional(),
  Services: z.array(ServiceSchema).exactOptional(),
  ShutdownDelay: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Templates: z.array(TemplateSchema).exactOptional(),
  User: z.string().exactOptional(),
  Vault: VaultSchema.exactOptional(),
  VolumeMounts: z.array(VolumeMountSchema).exactOptional(),
})

export type TaskSchema = z.infer<typeof TaskSchema>

export const UpdateStrategySchema = z.object({
  AutoPromote: z.boolean().exactOptional(),
  AutoRevert: z.boolean().exactOptional(),
  Canary: z.int().exactOptional(),
  HealthCheck: z.string().exactOptional(),
  HealthyDeadline: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  MaxParallel: z.int().exactOptional(),
  MinHealthyTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  ProgressDeadline: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Stagger: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type UpdateStrategySchema = z.infer<typeof UpdateStrategySchema>

export const CSIMountOptionsSchema = z.object({
  FSType: z.string().exactOptional(),
  MountFlags: z.array(z.string()).exactOptional(),
})

export type CSIMountOptionsSchema = z.infer<typeof CSIMountOptionsSchema>

export const VolumeRequestSchema = z.object({
  AccessMode: z.string().exactOptional(),
  AttachmentMode: z.string().exactOptional(),
  MountOptions: CSIMountOptionsSchema.exactOptional(),
  Name: z.string().exactOptional(),
  PerAlloc: z.boolean().exactOptional(),
  ReadOnly: z.boolean().exactOptional(),
  Source: z.string().exactOptional(),
  Type: z.string().exactOptional(),
})

export type VolumeRequestSchema = z.infer<typeof VolumeRequestSchema>

export const TaskGroupSchema = z.object({
  Affinities: z.array(AffinitySchema).exactOptional(),
  Constraints: z.array(ConstraintSchema).exactOptional(),
  Consul: ConsulSchema.exactOptional(),
  Count: z.int().exactOptional(),
  EphemeralDisk: EphemeralDiskSchema.exactOptional(),
  MaxClientDisconnect: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Meta: z.record(z.string(), z.string()).exactOptional(),
  Migrate: MigrateStrategySchema.exactOptional(),
  Name: z.string().exactOptional(),
  Networks: z.array(NetworkResourceSchema).exactOptional(),
  ReschedulePolicy: ReschedulePolicySchema.exactOptional(),
  RestartPolicy: RestartPolicySchema.exactOptional(),
  Scaling: ScalingPolicySchema.exactOptional(),
  Services: z.array(ServiceSchema).exactOptional(),
  ShutdownDelay: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Spreads: z.array(SpreadSchema).exactOptional(),
  StopAfterClientDisconnect: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Tasks: z.array(TaskSchema).exactOptional(),
  Update: UpdateStrategySchema.exactOptional(),
  Volumes: z.record(z.string(), VolumeRequestSchema).exactOptional(),
})

export type TaskGroupSchema = z.infer<typeof TaskGroupSchema>

export const JobSchema = z.object({
  Affinities: z.array(AffinitySchema).exactOptional(),
  AllAtOnce: z.boolean().exactOptional(),
  Constraints: z.array(ConstraintSchema).exactOptional(),
  ConsulNamespace: z.string().exactOptional(),
  ConsulToken: z.string().exactOptional(),
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Datacenters: z.array(z.string()).exactOptional(),
  DispatchIdempotencyToken: z.string().exactOptional(),
  Dispatched: z.boolean().exactOptional(),
  ID: z.string().exactOptional(),
  JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Meta: z.record(z.string(), z.string()).exactOptional(),
  Migrate: MigrateStrategySchema.exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Multiregion: MultiregionSchema.exactOptional(),
  Name: z.string().exactOptional(),
  Namespace: z.string().exactOptional(),
  NomadTokenID: z.string().exactOptional(),
  ParameterizedJob: ParameterizedJobConfigSchema.exactOptional(),
  ParentID: z.string().exactOptional(),
  Payload: z.string().exactOptional(),
  Periodic: PeriodicConfigSchema.exactOptional(),
  Priority: z.int().exactOptional(),
  Region: z.string().exactOptional(),
  Reschedule: ReschedulePolicySchema.exactOptional(),
  Spreads: z.array(SpreadSchema).exactOptional(),
  Stable: z.boolean().exactOptional(),
  Status: z.string().exactOptional(),
  StatusDescription: z.string().exactOptional(),
  Stop: z.boolean().exactOptional(),
  SubmitTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  TaskGroups: z.array(TaskGroupSchema).exactOptional(),
  Type: z.string().exactOptional(),
  Update: UpdateStrategySchema.exactOptional(),
  VaultNamespace: z.string().exactOptional(),
  VaultToken: z.string().exactOptional(),
  Version: z.int().min(0).max(18446744073709552000).exactOptional(),
})

export type JobSchema = z.infer<typeof JobSchema>

export const NodeScoreMetaSchema = z.object({
  NodeID: z.string().exactOptional(),
  NormScore: z.number().exactOptional(),
  Scores: z.record(z.string(), z.number()).exactOptional(),
})

export type NodeScoreMetaSchema = z.infer<typeof NodeScoreMetaSchema>

export const AllocationMetricSchema = z.object({
  AllocationTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  ClassExhausted: z.record(z.string(), z.int()).exactOptional(),
  ClassFiltered: z.record(z.string(), z.int()).exactOptional(),
  CoalescedFailures: z.int().exactOptional(),
  ConstraintFiltered: z.record(z.string(), z.int()).exactOptional(),
  DimensionExhausted: z.record(z.string(), z.int()).exactOptional(),
  NodesAvailable: z.record(z.string(), z.int()).exactOptional(),
  NodesEvaluated: z.int().exactOptional(),
  NodesExhausted: z.int().exactOptional(),
  NodesFiltered: z.int().exactOptional(),
  QuotaExhausted: z.array(z.string()).exactOptional(),
  ResourcesExhausted: z.record(z.string(), ResourcesSchema).exactOptional(),
  ScoreMetaData: z.array(NodeScoreMetaSchema).exactOptional(),
  Scores: z.record(z.string(), z.number()).exactOptional(),
})

export type AllocationMetricSchema = z.infer<typeof AllocationMetricSchema>

export const RescheduleEventSchema = z.object({
  PrevAllocID: z.string().exactOptional(),
  PrevNodeID: z.string().exactOptional(),
  RescheduleTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type RescheduleEventSchema = z.infer<typeof RescheduleEventSchema>

export const RescheduleTrackerSchema = z.object({
  Events: z.array(RescheduleEventSchema).exactOptional(),
})

export type RescheduleTrackerSchema = z.infer<typeof RescheduleTrackerSchema>

export const TaskEventSchema = z.object({
  Details: z.record(z.string(), z.string()).exactOptional(),
  DiskLimit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  DiskSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  DisplayMessage: z.string().exactOptional(),
  DownloadError: z.string().exactOptional(),
  DriverError: z.string().exactOptional(),
  DriverMessage: z.string().exactOptional(),
  ExitCode: z.int().exactOptional(),
  FailedSibling: z.string().exactOptional(),
  FailsTask: z.boolean().exactOptional(),
  GenericSource: z.string().exactOptional(),
  KillError: z.string().exactOptional(),
  KillReason: z.string().exactOptional(),
  KillTimeout: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Message: z.string().exactOptional(),
  RestartReason: z.string().exactOptional(),
  SetupError: z.string().exactOptional(),
  Signal: z.int().exactOptional(),
  StartDelay: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  TaskSignal: z.string().exactOptional(),
  TaskSignalReason: z.string().exactOptional(),
  Time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Type: z.string().exactOptional(),
  ValidationError: z.string().exactOptional(),
  VaultError: z.string().exactOptional(),
})

export type TaskEventSchema = z.infer<typeof TaskEventSchema>

export const TaskHandleSchema = z.object({
  DriverState: z.string().exactOptional(),
  Version: z.int().exactOptional(),
})

export type TaskHandleSchema = z.infer<typeof TaskHandleSchema>

export const TaskStateSchema = z.object({
  Events: z.array(TaskEventSchema).exactOptional(),
  Failed: z.boolean().exactOptional(),
  FinishedAt: z.iso.datetime({ offset: true }).exactOptional(),
  LastRestart: z.iso.datetime({ offset: true }).exactOptional(),
  Restarts: z.int().min(0).max(18446744073709552000).exactOptional(),
  StartedAt: z.iso.datetime({ offset: true }).exactOptional(),
  State: z.string().exactOptional(),
  TaskHandle: TaskHandleSchema.exactOptional(),
})

export type TaskStateSchema = z.infer<typeof TaskStateSchema>

export const AllocationSchema = z.object({
  AllocModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  AllocatedResources: AllocatedResourcesSchema.exactOptional(),
  ClientDescription: z.string().exactOptional(),
  ClientStatus: z.string().exactOptional(),
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  CreateTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  DeploymentID: z.string().exactOptional(),
  DeploymentStatus: AllocDeploymentStatusSchema.exactOptional(),
  DesiredDescription: z.string().exactOptional(),
  DesiredStatus: z.string().exactOptional(),
  DesiredTransition: DesiredTransitionSchema.exactOptional(),
  EvalID: z.string().exactOptional(),
  FollowupEvalID: z.string().exactOptional(),
  ID: z.string().exactOptional(),
  Job: JobSchema.exactOptional(),
  JobID: z.string().exactOptional(),
  Metrics: AllocationMetricSchema.exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  ModifyTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Name: z.string().exactOptional(),
  Namespace: z.string().exactOptional(),
  NextAllocation: z.string().exactOptional(),
  NodeID: z.string().exactOptional(),
  NodeName: z.string().exactOptional(),
  PreemptedAllocations: z.array(z.string()).exactOptional(),
  PreemptedByAllocation: z.string().exactOptional(),
  PreviousAllocation: z.string().exactOptional(),
  RescheduleTracker: RescheduleTrackerSchema.exactOptional(),
  Resources: ResourcesSchema.exactOptional(),
  Services: z.record(z.string(), z.string()).exactOptional(),
  TaskGroup: z.string().exactOptional(),
  TaskResources: z.record(z.string(), ResourcesSchema).exactOptional(),
  TaskStates: z.record(z.string(), TaskStateSchema).exactOptional(),
})

export type AllocationSchema = z.infer<typeof AllocationSchema>

export const AllocationListStubSchema = z.object({
  AllocatedResources: AllocatedResourcesSchema.exactOptional(),
  ClientDescription: z.string().exactOptional(),
  ClientStatus: z.string().exactOptional(),
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  CreateTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  DeploymentStatus: AllocDeploymentStatusSchema.exactOptional(),
  DesiredDescription: z.string().exactOptional(),
  DesiredStatus: z.string().exactOptional(),
  EvalID: z.string().exactOptional(),
  FollowupEvalID: z.string().exactOptional(),
  ID: z.string().exactOptional(),
  JobID: z.string().exactOptional(),
  JobType: z.string().exactOptional(),
  JobVersion: z.int().min(0).max(18446744073709552000).exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  ModifyTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Name: z.string().exactOptional(),
  Namespace: z.string().exactOptional(),
  NodeID: z.string().exactOptional(),
  NodeName: z.string().exactOptional(),
  PreemptedAllocations: z.array(z.string()).exactOptional(),
  PreemptedByAllocation: z.string().exactOptional(),
  RescheduleTracker: RescheduleTrackerSchema.exactOptional(),
  TaskGroup: z.string().exactOptional(),
  TaskStates: z.record(z.string(), TaskStateSchema).exactOptional(),
})

export type AllocationListStubSchema = z.infer<typeof AllocationListStubSchema>

export const AttributeSchema = z.object({
  Bool: z.boolean().exactOptional(),
  Float: z.number().exactOptional(),
  Int: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  String: z.string().exactOptional(),
  Unit: z.string().exactOptional(),
})

export type AttributeSchema = z.infer<typeof AttributeSchema>

export const AutopilotConfigurationSchema = z.object({
  CleanupDeadServers: z.boolean().exactOptional(),
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  DisableUpgradeMigration: z.boolean().exactOptional(),
  EnableCustomUpgrades: z.boolean().exactOptional(),
  EnableRedundancyZones: z.boolean().exactOptional(),
  LastContactThreshold: z.string().exactOptional(),
  MaxTrailingLogs: z.int().min(0).max(18446744073709552000).exactOptional(),
  MinQuorum: z.int().min(0).exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  ServerStabilizationTime: z.string().exactOptional(),
})

export type AutopilotConfigurationSchema = z.infer<typeof AutopilotConfigurationSchema>

export const CSIControllerInfoSchema = z.object({
  SupportsAttachDetach: z.boolean().exactOptional(),
  SupportsClone: z.boolean().exactOptional(),
  SupportsCondition: z.boolean().exactOptional(),
  SupportsCreateDelete: z.boolean().exactOptional(),
  SupportsCreateDeleteSnapshot: z.boolean().exactOptional(),
  SupportsExpand: z.boolean().exactOptional(),
  SupportsGet: z.boolean().exactOptional(),
  SupportsGetCapacity: z.boolean().exactOptional(),
  SupportsListSnapshots: z.boolean().exactOptional(),
  SupportsListVolumes: z.boolean().exactOptional(),
  SupportsListVolumesAttachedNodes: z.boolean().exactOptional(),
  SupportsReadOnlyAttach: z.boolean().exactOptional(),
})

export type CSIControllerInfoSchema = z.infer<typeof CSIControllerInfoSchema>

export const CSITopologySchema = z.object({
  Segments: z.record(z.string(), z.string()).exactOptional(),
})

export type CSITopologySchema = z.infer<typeof CSITopologySchema>

export const CSINodeInfoSchema = z.object({
  AccessibleTopology: CSITopologySchema.exactOptional(),
  ID: z.string().exactOptional(),
  MaxVolumes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  RequiresNodeStageVolume: z.boolean().exactOptional(),
  SupportsCondition: z.boolean().exactOptional(),
  SupportsExpand: z.boolean().exactOptional(),
  SupportsStats: z.boolean().exactOptional(),
})

export type CSINodeInfoSchema = z.infer<typeof CSINodeInfoSchema>

export const CSIInfoSchema = z.object({
  AllocID: z.string().exactOptional(),
  ControllerInfo: CSIControllerInfoSchema.exactOptional(),
  HealthDescription: z.string().exactOptional(),
  Healthy: z.boolean().exactOptional(),
  NodeInfo: CSINodeInfoSchema.exactOptional(),
  PluginID: z.string().exactOptional(),
  RequiresControllerPlugin: z.boolean().exactOptional(),
  RequiresTopologies: z.boolean().exactOptional(),
  UpdateTime: z.iso.datetime({ offset: true }).exactOptional(),
})

export type CSIInfoSchema = z.infer<typeof CSIInfoSchema>

export const CSIPluginSchema = z.object({
  Allocations: z.array(AllocationListStubSchema).exactOptional(),
  ControllerRequired: z.boolean().exactOptional(),
  Controllers: z.record(z.string(), CSIInfoSchema).exactOptional(),
  ControllersExpected: z.int().exactOptional(),
  ControllersHealthy: z.int().exactOptional(),
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  ID: z.string().exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Nodes: z.record(z.string(), CSIInfoSchema).exactOptional(),
  NodesExpected: z.int().exactOptional(),
  NodesHealthy: z.int().exactOptional(),
  Provider: z.string().exactOptional(),
  Version: z.string().exactOptional(),
})

export type CSIPluginSchema = z.infer<typeof CSIPluginSchema>

export const CSIPluginListStubSchema = z.object({
  ControllerRequired: z.boolean().exactOptional(),
  ControllersExpected: z.int().exactOptional(),
  ControllersHealthy: z.int().exactOptional(),
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  ID: z.string().exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  NodesExpected: z.int().exactOptional(),
  NodesHealthy: z.int().exactOptional(),
  Provider: z.string().exactOptional(),
})

export type CSIPluginListStubSchema = z.infer<typeof CSIPluginListStubSchema>

export const CSIPluginTypeSchema = z.string()

export type CSIPluginTypeSchema = z.infer<typeof CSIPluginTypeSchema>

export const CSISecretsSchema = z.record(z.string(), z.string())

export type CSISecretsSchema = z.infer<typeof CSISecretsSchema>

export const CSISnapshotSchema = z.object({
  CreateTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  ExternalSourceVolumeID: z.string().exactOptional(),
  ID: z.string().exactOptional(),
  IsReady: z.boolean().exactOptional(),
  Name: z.string().exactOptional(),
  Parameters: z.record(z.string(), z.string()).exactOptional(),
  PluginID: z.string().exactOptional(),
  Secrets: CSISecretsSchema.exactOptional(),
  SizeBytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  SourceVolumeID: z.string().exactOptional(),
})

export type CSISnapshotSchema = z.infer<typeof CSISnapshotSchema>

export const CSISnapshotCreateRequestSchema = z.object({
  Namespace: z.string().exactOptional(),
  Region: z.string().exactOptional(),
  SecretID: z.string().exactOptional(),
  Snapshots: z.array(CSISnapshotSchema).exactOptional(),
})

export type CSISnapshotCreateRequestSchema = z.infer<typeof CSISnapshotCreateRequestSchema>

export const CSISnapshotCreateResponseSchema = z.object({
  KnownLeader: z.boolean().exactOptional(),
  LastContact: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  NextToken: z.string().exactOptional(),
  RequestTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Snapshots: z.array(CSISnapshotSchema).exactOptional(),
})

export type CSISnapshotCreateResponseSchema = z.infer<typeof CSISnapshotCreateResponseSchema>

export const CSISnapshotListResponseSchema = z.object({
  KnownLeader: z.boolean().exactOptional(),
  LastContact: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  NextToken: z.string().exactOptional(),
  RequestTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Snapshots: z.array(CSISnapshotSchema).exactOptional(),
})

export type CSISnapshotListResponseSchema = z.infer<typeof CSISnapshotListResponseSchema>

export const CSITopologyRequestSchema = z.object({
  Preferred: z.array(CSITopologySchema).exactOptional(),
  Required: z.array(CSITopologySchema).exactOptional(),
})

export type CSITopologyRequestSchema = z.infer<typeof CSITopologyRequestSchema>

export const CSIVolumeCapabilitySchema = z.object({
  AccessMode: z.string().exactOptional(),
  AttachmentMode: z.string().exactOptional(),
})

export type CSIVolumeCapabilitySchema = z.infer<typeof CSIVolumeCapabilitySchema>

export const CSIVolumeSchema = z.object({
  AccessMode: z.string().exactOptional(),
  Allocations: z.array(AllocationListStubSchema).exactOptional(),
  AttachmentMode: z.string().exactOptional(),
  Capacity: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  CloneID: z.string().exactOptional(),
  Context: z.record(z.string(), z.string()).exactOptional(),
  ControllerRequired: z.boolean().exactOptional(),
  ControllersExpected: z.int().exactOptional(),
  ControllersHealthy: z.int().exactOptional(),
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  ExternalID: z.string().exactOptional(),
  ID: z.string().exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  MountOptions: CSIMountOptionsSchema.exactOptional(),
  Name: z.string().exactOptional(),
  Namespace: z.string().exactOptional(),
  NodesExpected: z.int().exactOptional(),
  NodesHealthy: z.int().exactOptional(),
  Parameters: z.record(z.string(), z.string()).exactOptional(),
  PluginID: z.string().exactOptional(),
  Provider: z.string().exactOptional(),
  ProviderVersion: z.string().exactOptional(),
  ReadAllocs: z.record(z.string(), AllocationSchema).exactOptional(),
  RequestedCapabilities: z.array(CSIVolumeCapabilitySchema).exactOptional(),
  RequestedCapacityMax: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  RequestedCapacityMin: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  RequestedTopologies: CSITopologyRequestSchema.exactOptional(),
  ResourceExhausted: z.iso.datetime({ offset: true }).exactOptional(),
  Schedulable: z.boolean().exactOptional(),
  Secrets: CSISecretsSchema.exactOptional(),
  SnapshotID: z.string().exactOptional(),
  Topologies: z.array(CSITopologySchema).exactOptional(),
  WriteAllocs: z.record(z.string(), AllocationSchema).exactOptional(),
})

export type CSIVolumeSchema = z.infer<typeof CSIVolumeSchema>

export const CSIVolumeAccessModeSchema = z.string()

export type CSIVolumeAccessModeSchema = z.infer<typeof CSIVolumeAccessModeSchema>

export const CSIVolumeAttachmentModeSchema = z.string()

export type CSIVolumeAttachmentModeSchema = z.infer<typeof CSIVolumeAttachmentModeSchema>

export const CSIVolumeCreateRequestSchema = z.object({
  Namespace: z.string().exactOptional(),
  Region: z.string().exactOptional(),
  SecretID: z.string().exactOptional(),
  Volumes: z.array(CSIVolumeSchema).exactOptional(),
})

export type CSIVolumeCreateRequestSchema = z.infer<typeof CSIVolumeCreateRequestSchema>

export const CSIVolumeExternalStubSchema = z.object({
  CapacityBytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  CloneID: z.string().exactOptional(),
  ExternalID: z.string().exactOptional(),
  IsAbnormal: z.boolean().exactOptional(),
  PublishedExternalNodeIDs: z.array(z.string()).exactOptional(),
  SnapshotID: z.string().exactOptional(),
  Status: z.string().exactOptional(),
  VolumeContext: z.record(z.string(), z.string()).exactOptional(),
})

export type CSIVolumeExternalStubSchema = z.infer<typeof CSIVolumeExternalStubSchema>

export const CSIVolumeListExternalResponseSchema = z.object({
  NextToken: z.string().exactOptional(),
  Volumes: z.array(CSIVolumeExternalStubSchema).exactOptional(),
})

export type CSIVolumeListExternalResponseSchema = z.infer<
  typeof CSIVolumeListExternalResponseSchema
>

export const CSIVolumeListStubSchema = z.object({
  AccessMode: z.string().exactOptional(),
  AttachmentMode: z.string().exactOptional(),
  ControllerRequired: z.boolean().exactOptional(),
  ControllersExpected: z.int().exactOptional(),
  ControllersHealthy: z.int().exactOptional(),
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  CurrentReaders: z.int().exactOptional(),
  CurrentWriters: z.int().exactOptional(),
  ExternalID: z.string().exactOptional(),
  ID: z.string().exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Name: z.string().exactOptional(),
  Namespace: z.string().exactOptional(),
  NodesExpected: z.int().exactOptional(),
  NodesHealthy: z.int().exactOptional(),
  PluginID: z.string().exactOptional(),
  Provider: z.string().exactOptional(),
  ResourceExhausted: z.iso.datetime({ offset: true }).exactOptional(),
  Schedulable: z.boolean().exactOptional(),
  Topologies: z.array(CSITopologySchema).exactOptional(),
})

export type CSIVolumeListStubSchema = z.infer<typeof CSIVolumeListStubSchema>

export const CSIVolumeRegisterRequestSchema = z.object({
  Namespace: z.string().exactOptional(),
  Region: z.string().exactOptional(),
  SecretID: z.string().exactOptional(),
  Volumes: z.array(CSIVolumeSchema).exactOptional(),
})

export type CSIVolumeRegisterRequestSchema = z.infer<typeof CSIVolumeRegisterRequestSchema>

export const ConsulMeshConfigEntrySchema = z.any()

export type ConsulMeshConfigEntrySchema = z.infer<typeof ConsulMeshConfigEntrySchema>

export const ContextSchema = z.string()

export type ContextSchema = z.infer<typeof ContextSchema>

export const DeploymentStateSchema = z.object({
  AutoRevert: z.boolean().exactOptional(),
  DesiredCanaries: z.int().exactOptional(),
  DesiredTotal: z.int().exactOptional(),
  HealthyAllocs: z.int().exactOptional(),
  PlacedAllocs: z.int().exactOptional(),
  PlacedCanaries: z.array(z.string()).exactOptional(),
  ProgressDeadline: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Promoted: z.boolean().exactOptional(),
  RequireProgressBy: z.iso.datetime({ offset: true }).exactOptional(),
  UnhealthyAllocs: z.int().exactOptional(),
})

export type DeploymentStateSchema = z.infer<typeof DeploymentStateSchema>

export const DeploymentSchema = z.object({
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  ID: z.string().exactOptional(),
  IsMultiregion: z.boolean().exactOptional(),
  JobCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  JobID: z.string().exactOptional(),
  JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  JobSpecModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  JobVersion: z.int().min(0).max(18446744073709552000).exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Namespace: z.string().exactOptional(),
  Status: z.string().exactOptional(),
  StatusDescription: z.string().exactOptional(),
  TaskGroups: z.record(z.string(), DeploymentStateSchema).exactOptional(),
})

export type DeploymentSchema = z.infer<typeof DeploymentSchema>

export const DeploymentAllocHealthRequestSchema = z.object({
  DeploymentID: z.string().exactOptional(),
  HealthyAllocationIDs: z.array(z.string()).exactOptional(),
  Namespace: z.string().exactOptional(),
  Region: z.string().exactOptional(),
  SecretID: z.string().exactOptional(),
  UnhealthyAllocationIDs: z.array(z.string()).exactOptional(),
})

export type DeploymentAllocHealthRequestSchema = z.infer<typeof DeploymentAllocHealthRequestSchema>

export const DeploymentPauseRequestSchema = z.object({
  DeploymentID: z.string().exactOptional(),
  Namespace: z.string().exactOptional(),
  Pause: z.boolean().exactOptional(),
  Region: z.string().exactOptional(),
  SecretID: z.string().exactOptional(),
})

export type DeploymentPauseRequestSchema = z.infer<typeof DeploymentPauseRequestSchema>

export const DeploymentPromoteRequestSchema = z.object({
  All: z.boolean().exactOptional(),
  DeploymentID: z.string().exactOptional(),
  Groups: z.array(z.string()).exactOptional(),
  Namespace: z.string().exactOptional(),
  Region: z.string().exactOptional(),
  SecretID: z.string().exactOptional(),
})

export type DeploymentPromoteRequestSchema = z.infer<typeof DeploymentPromoteRequestSchema>

export const DeploymentUnblockRequestSchema = z.object({
  DeploymentID: z.string().exactOptional(),
  Namespace: z.string().exactOptional(),
  Region: z.string().exactOptional(),
  SecretID: z.string().exactOptional(),
})

export type DeploymentUnblockRequestSchema = z.infer<typeof DeploymentUnblockRequestSchema>

export const DeploymentUpdateResponseSchema = z.object({
  DeploymentModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  EvalCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  EvalID: z.string().exactOptional(),
  LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  RequestTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  RevertedJobVersion: z.int().min(0).max(18446744073709552000).exactOptional(),
})

export type DeploymentUpdateResponseSchema = z.infer<typeof DeploymentUpdateResponseSchema>

export const DesiredUpdatesSchema = z.object({
  Canary: z.int().min(0).max(18446744073709552000).exactOptional(),
  DestructiveUpdate: z.int().min(0).max(18446744073709552000).exactOptional(),
  Ignore: z.int().min(0).max(18446744073709552000).exactOptional(),
  InPlaceUpdate: z.int().min(0).max(18446744073709552000).exactOptional(),
  Migrate: z.int().min(0).max(18446744073709552000).exactOptional(),
  Place: z.int().min(0).max(18446744073709552000).exactOptional(),
  Preemptions: z.int().min(0).max(18446744073709552000).exactOptional(),
  Stop: z.int().min(0).max(18446744073709552000).exactOptional(),
})

export type DesiredUpdatesSchema = z.infer<typeof DesiredUpdatesSchema>

export const DrainMetadataSchema = z.object({
  AccessorID: z.string().exactOptional(),
  Meta: z.record(z.string(), z.string()).exactOptional(),
  StartedAt: z.iso.datetime({ offset: true }).exactOptional(),
  Status: z.string().exactOptional(),
  UpdatedAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type DrainMetadataSchema = z.infer<typeof DrainMetadataSchema>

export const DrainSpecSchema = z.object({
  Deadline: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  IgnoreSystemJobs: z.boolean().exactOptional(),
})

export type DrainSpecSchema = z.infer<typeof DrainSpecSchema>

export const DrainStatusSchema = z.string()

export type DrainStatusSchema = z.infer<typeof DrainStatusSchema>

export const DrainStrategySchema = z.object({
  Deadline: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  ForceDeadline: z.iso.datetime({ offset: true }).exactOptional(),
  IgnoreSystemJobs: z.boolean().exactOptional(),
  StartedAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type DrainStrategySchema = z.infer<typeof DrainStrategySchema>

export const DriverInfoSchema = z.object({
  Attributes: z.record(z.string(), z.string()).exactOptional(),
  Detected: z.boolean().exactOptional(),
  HealthDescription: z.string().exactOptional(),
  Healthy: z.boolean().exactOptional(),
  UpdateTime: z.iso.datetime({ offset: true }).exactOptional(),
})

export type DriverInfoSchema = z.infer<typeof DriverInfoSchema>

export const DurationSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())

export type DurationSchema = z.infer<typeof DurationSchema>

export const EvalOptionsSchema = z.object({ ForceReschedule: z.boolean().exactOptional() })

export type EvalOptionsSchema = z.infer<typeof EvalOptionsSchema>

export const EvaluationStubSchema = z.object({
  BlockedEval: z.string().exactOptional(),
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  CreateTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  DeploymentID: z.string().exactOptional(),
  ID: z.string().exactOptional(),
  JobID: z.string().exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  ModifyTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Namespace: z.string().exactOptional(),
  NextEval: z.string().exactOptional(),
  NodeID: z.string().exactOptional(),
  PreviousEval: z.string().exactOptional(),
  Priority: z.int().exactOptional(),
  Status: z.string().exactOptional(),
  StatusDescription: z.string().exactOptional(),
  TriggeredBy: z.string().exactOptional(),
  Type: z.string().exactOptional(),
  WaitUntil: z.iso.datetime({ offset: true }).exactOptional(),
})

export type EvaluationStubSchema = z.infer<typeof EvaluationStubSchema>

export const EvaluationSchema = z.object({
  AnnotatePlan: z.boolean().exactOptional(),
  BlockedEval: z.string().exactOptional(),
  ClassEligibility: z.record(z.string(), z.boolean()).exactOptional(),
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  CreateTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  DeploymentID: z.string().exactOptional(),
  EscapedComputedClass: z.boolean().exactOptional(),
  FailedTGAllocs: z.record(z.string(), AllocationMetricSchema).exactOptional(),
  ID: z.string().exactOptional(),
  JobID: z.string().exactOptional(),
  JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  ModifyTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Namespace: z.string().exactOptional(),
  NextEval: z.string().exactOptional(),
  NodeID: z.string().exactOptional(),
  NodeModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  PreviousEval: z.string().exactOptional(),
  Priority: z.int().exactOptional(),
  QueuedAllocations: z.record(z.string(), z.int()).exactOptional(),
  QuotaLimitReached: z.string().exactOptional(),
  RelatedEvals: z.array(EvaluationStubSchema).exactOptional(),
  SnapshotIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Status: z.string().exactOptional(),
  StatusDescription: z.string().exactOptional(),
  TriggeredBy: z.string().exactOptional(),
  Type: z.string().exactOptional(),
  Wait: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  WaitUntil: z.iso.datetime({ offset: true }).exactOptional(),
})

export type EvaluationSchema = z.infer<typeof EvaluationSchema>

export const FieldDiffSchema = z.object({
  Annotations: z.array(z.string()).exactOptional(),
  Name: z.string().exactOptional(),
  New: z.string().exactOptional(),
  Old: z.string().exactOptional(),
  Type: z.string().exactOptional(),
})

export type FieldDiffSchema = z.infer<typeof FieldDiffSchema>

export const FuzzyMatchSchema = z.object({
  ID: z.string().exactOptional(),
  Scope: z.array(z.string()).exactOptional(),
})

export type FuzzyMatchSchema = z.infer<typeof FuzzyMatchSchema>

export const FuzzySearchRequestSchema = z.object({
  AllowStale: z.boolean().exactOptional(),
  AuthToken: z.string().exactOptional(),
  Context: z.string().exactOptional(),
  Filter: z.string().exactOptional(),
  Headers: z.record(z.string(), z.string()).exactOptional(),
  Namespace: z.string().exactOptional(),
  NextToken: z.string().exactOptional(),
  Params: z.record(z.string(), z.string()).exactOptional(),
  PerPage: z.int32().exactOptional(),
  Prefix: z.string().exactOptional(),
  Region: z.string().exactOptional(),
  Reverse: z.boolean().exactOptional(),
  Text: z.string().exactOptional(),
  WaitIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  WaitTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type FuzzySearchRequestSchema = z.infer<typeof FuzzySearchRequestSchema>

export const FuzzySearchResponseSchema = z.object({
  KnownLeader: z.boolean().exactOptional(),
  LastContact: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Matches: z.record(z.string(), z.array(FuzzyMatchSchema)).exactOptional(),
  NextToken: z.string().exactOptional(),
  RequestTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Truncations: z.record(z.string(), z.boolean()).exactOptional(),
})

export type FuzzySearchResponseSchema = z.infer<typeof FuzzySearchResponseSchema>

export const GaugeValueSchema = z.object({
  Labels: z.record(z.string(), z.string()).exactOptional(),
  Name: z.string().exactOptional(),
  Value: z.float32().exactOptional(),
})

export type GaugeValueSchema = z.infer<typeof GaugeValueSchema>

export const HostNetworkInfoSchema = z.object({
  CIDR: z.string().exactOptional(),
  Interface: z.string().exactOptional(),
  Name: z.string().exactOptional(),
  ReservedPorts: z.string().exactOptional(),
})

export type HostNetworkInfoSchema = z.infer<typeof HostNetworkInfoSchema>

export const HostVolumeInfoSchema = z.object({
  Path: z.string().exactOptional(),
  ReadOnly: z.boolean().exactOptional(),
})

export type HostVolumeInfoSchema = z.infer<typeof HostVolumeInfoSchema>

export const JobChildrenSummarySchema = z.object({
  Dead: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Pending: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Running: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type JobChildrenSummarySchema = z.infer<typeof JobChildrenSummarySchema>

export const JobDeregisterResponseSchema = z.object({
  EvalCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  EvalID: z.string().exactOptional(),
  JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  KnownLeader: z.boolean().exactOptional(),
  LastContact: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  NextToken: z.string().exactOptional(),
  RequestTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type JobDeregisterResponseSchema = z.infer<typeof JobDeregisterResponseSchema>

type ObjectDiffType = {
  Fields?: z.infer<typeof FieldDiffSchema>[]
  Name?: string
  Objects?: ObjectDiffType[]
  Type?: string
}

export const ObjectDiffSchema: z.ZodType<ObjectDiffType> = z.object({
  Fields: z.array(FieldDiffSchema).exactOptional(),
  Name: z.string().exactOptional(),
  Objects: z.array(z.lazy(() => ObjectDiffSchema)).exactOptional(),
  Type: z.string().exactOptional(),
})

export type ObjectDiffSchema = z.infer<typeof ObjectDiffSchema>

export const TaskDiffSchema = z.object({
  Annotations: z.array(z.string()).exactOptional(),
  Fields: z.array(FieldDiffSchema).exactOptional(),
  Name: z.string().exactOptional(),
  Objects: z.array(ObjectDiffSchema).exactOptional(),
  Type: z.string().exactOptional(),
})

export type TaskDiffSchema = z.infer<typeof TaskDiffSchema>

export const TaskGroupDiffSchema = z.object({
  Fields: z.array(FieldDiffSchema).exactOptional(),
  Name: z.string().exactOptional(),
  Objects: z.array(ObjectDiffSchema).exactOptional(),
  Tasks: z.array(TaskDiffSchema).exactOptional(),
  Type: z.string().exactOptional(),
  Updates: z.record(z.string(), z.int().min(0).max(18446744073709552000)).exactOptional(),
})

export type TaskGroupDiffSchema = z.infer<typeof TaskGroupDiffSchema>

export const JobDiffSchema = z.object({
  Fields: z.array(FieldDiffSchema).exactOptional(),
  ID: z.string().exactOptional(),
  Objects: z.array(ObjectDiffSchema).exactOptional(),
  TaskGroups: z.array(TaskGroupDiffSchema).exactOptional(),
  Type: z.string().exactOptional(),
})

export type JobDiffSchema = z.infer<typeof JobDiffSchema>

export const JobDispatchRequestSchema = z.object({
  JobID: z.string().exactOptional(),
  Meta: z.record(z.string(), z.string()).exactOptional(),
  Payload: z.string().exactOptional(),
})

export type JobDispatchRequestSchema = z.infer<typeof JobDispatchRequestSchema>

export const JobDispatchResponseSchema = z.object({
  DispatchedJobID: z.string().exactOptional(),
  EvalCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  EvalID: z.string().exactOptional(),
  JobCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  RequestTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type JobDispatchResponseSchema = z.infer<typeof JobDispatchResponseSchema>

export const JobEvaluateRequestSchema = z.object({
  EvalOptions: EvalOptionsSchema.exactOptional(),
  JobID: z.string().exactOptional(),
  Namespace: z.string().exactOptional(),
  Region: z.string().exactOptional(),
  SecretID: z.string().exactOptional(),
})

export type JobEvaluateRequestSchema = z.infer<typeof JobEvaluateRequestSchema>

export const TaskGroupSummarySchema = z.object({
  Complete: z.int().exactOptional(),
  Failed: z.int().exactOptional(),
  Lost: z.int().exactOptional(),
  Queued: z.int().exactOptional(),
  Running: z.int().exactOptional(),
  Starting: z.int().exactOptional(),
  Unknown: z.int().exactOptional(),
})

export type TaskGroupSummarySchema = z.infer<typeof TaskGroupSummarySchema>

export const JobSummarySchema = z.object({
  Children: JobChildrenSummarySchema.exactOptional(),
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  JobID: z.string().exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Namespace: z.string().exactOptional(),
  Summary: z.record(z.string(), TaskGroupSummarySchema).exactOptional(),
})

export type JobSummarySchema = z.infer<typeof JobSummarySchema>

export const JobListStubSchema = z.object({
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Datacenters: z.array(z.string()).exactOptional(),
  ID: z.string().exactOptional(),
  JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  JobSummary: JobSummarySchema.exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Name: z.string().exactOptional(),
  Namespace: z.string().exactOptional(),
  ParameterizedJob: z.boolean().exactOptional(),
  ParentID: z.string().exactOptional(),
  Periodic: z.boolean().exactOptional(),
  Priority: z.int().exactOptional(),
  Status: z.string().exactOptional(),
  StatusDescription: z.string().exactOptional(),
  Stop: z.boolean().exactOptional(),
  SubmitTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Type: z.string().exactOptional(),
})

export type JobListStubSchema = z.infer<typeof JobListStubSchema>

export const JobPlanRequestSchema = z.object({
  Diff: z.boolean().exactOptional(),
  Job: JobSchema.exactOptional(),
  Namespace: z.string().exactOptional(),
  PolicyOverride: z.boolean().exactOptional(),
  Region: z.string().exactOptional(),
  SecretID: z.string().exactOptional(),
})

export type JobPlanRequestSchema = z.infer<typeof JobPlanRequestSchema>

export const PlanAnnotationsSchema = z.object({
  DesiredTGUpdates: z.record(z.string(), DesiredUpdatesSchema).exactOptional(),
  PreemptedAllocs: z.array(AllocationListStubSchema).exactOptional(),
})

export type PlanAnnotationsSchema = z.infer<typeof PlanAnnotationsSchema>

export const JobPlanResponseSchema = z.object({
  Annotations: PlanAnnotationsSchema.exactOptional(),
  CreatedEvals: z.array(EvaluationSchema).exactOptional(),
  Diff: JobDiffSchema.exactOptional(),
  FailedTGAllocs: z.record(z.string(), AllocationMetricSchema).exactOptional(),
  JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  NextPeriodicLaunch: z.iso.datetime({ offset: true }).exactOptional(),
  Warnings: z.string().exactOptional(),
})

export type JobPlanResponseSchema = z.infer<typeof JobPlanResponseSchema>

export const JobRegisterRequestSchema = z.object({
  EnforceIndex: z.boolean().exactOptional(),
  EvalPriority: z.int().exactOptional(),
  Job: JobSchema.exactOptional(),
  JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Namespace: z.string().exactOptional(),
  PolicyOverride: z.boolean().exactOptional(),
  PreserveCounts: z.boolean().exactOptional(),
  Region: z.string().exactOptional(),
  SecretID: z.string().exactOptional(),
})

export type JobRegisterRequestSchema = z.infer<typeof JobRegisterRequestSchema>

export const JobRegisterResponseSchema = z.object({
  EvalCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  EvalID: z.string().exactOptional(),
  JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  KnownLeader: z.boolean().exactOptional(),
  LastContact: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  NextToken: z.string().exactOptional(),
  RequestTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Warnings: z.string().exactOptional(),
})

export type JobRegisterResponseSchema = z.infer<typeof JobRegisterResponseSchema>

export const JobRevertRequestSchema = z.object({
  ConsulToken: z.string().exactOptional(),
  EnforcePriorVersion: z.int().min(0).max(18446744073709552000).exactOptional(),
  JobID: z.string().exactOptional(),
  JobVersion: z.int().min(0).max(18446744073709552000).exactOptional(),
  Namespace: z.string().exactOptional(),
  Region: z.string().exactOptional(),
  SecretID: z.string().exactOptional(),
  VaultToken: z.string().exactOptional(),
})

export type JobRevertRequestSchema = z.infer<typeof JobRevertRequestSchema>

export const ScalingEventSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Error: z.boolean().exactOptional(),
  EvalID: z.string().exactOptional(),
  Message: z.string().exactOptional(),
  Meta: z.record(z.string(), z.any()).exactOptional(),
  PreviousCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Time: z.int().min(0).max(18446744073709552000).exactOptional(),
})

export type ScalingEventSchema = z.infer<typeof ScalingEventSchema>

export const TaskGroupScaleStatusSchema = z.object({
  Desired: z.int().exactOptional(),
  Events: z.array(ScalingEventSchema).exactOptional(),
  Healthy: z.int().exactOptional(),
  Placed: z.int().exactOptional(),
  Running: z.int().exactOptional(),
  Unhealthy: z.int().exactOptional(),
})

export type TaskGroupScaleStatusSchema = z.infer<typeof TaskGroupScaleStatusSchema>

export const JobScaleStatusResponseSchema = z.object({
  JobCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  JobID: z.string().exactOptional(),
  JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  JobStopped: z.boolean().exactOptional(),
  Namespace: z.string().exactOptional(),
  TaskGroups: z.record(z.string(), TaskGroupScaleStatusSchema).exactOptional(),
})

export type JobScaleStatusResponseSchema = z.infer<typeof JobScaleStatusResponseSchema>

export const JobStabilityRequestSchema = z.object({
  JobID: z.string().exactOptional(),
  JobVersion: z.int().min(0).max(18446744073709552000).exactOptional(),
  Namespace: z.string().exactOptional(),
  Region: z.string().exactOptional(),
  SecretID: z.string().exactOptional(),
  Stable: z.boolean().exactOptional(),
})

export type JobStabilityRequestSchema = z.infer<typeof JobStabilityRequestSchema>

export const JobStabilityResponseSchema = z.object({
  Index: z.int().min(0).max(18446744073709552000).exactOptional(),
})

export type JobStabilityResponseSchema = z.infer<typeof JobStabilityResponseSchema>

export const JobValidateRequestSchema = z.object({
  Job: JobSchema.exactOptional(),
  Namespace: z.string().exactOptional(),
  Region: z.string().exactOptional(),
  SecretID: z.string().exactOptional(),
})

export type JobValidateRequestSchema = z.infer<typeof JobValidateRequestSchema>

export const JobValidateResponseSchema = z.object({
  DriverConfigValidated: z.boolean().exactOptional(),
  Error: z.string().exactOptional(),
  ValidationErrors: z.array(z.string()).exactOptional(),
  Warnings: z.string().exactOptional(),
})

export type JobValidateResponseSchema = z.infer<typeof JobValidateResponseSchema>

export const JobVersionsResponseSchema = z.object({
  Diffs: z.array(JobDiffSchema).exactOptional(),
  KnownLeader: z.boolean().exactOptional(),
  LastContact: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  NextToken: z.string().exactOptional(),
  RequestTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Versions: z.array(JobSchema).exactOptional(),
})

export type JobVersionsResponseSchema = z.infer<typeof JobVersionsResponseSchema>

export const JobsParseRequestSchema = z.object({
  Canonicalize: z.boolean().exactOptional(),
  JobHCL: z.string().exactOptional(),
  hclv1: z.boolean().exactOptional(),
})

export type JobsParseRequestSchema = z.infer<typeof JobsParseRequestSchema>

export const SampledValueSchema = z.object({
  Count: z.int().exactOptional(),
  Labels: z.record(z.string(), z.string()).exactOptional(),
  Max: z.number().exactOptional(),
  Mean: z.number().exactOptional(),
  Min: z.number().exactOptional(),
  Name: z.string().exactOptional(),
  Rate: z.number().exactOptional(),
  Stddev: z.number().exactOptional(),
  Sum: z.number().exactOptional(),
})

export type SampledValueSchema = z.infer<typeof SampledValueSchema>

export const PointValueSchema = z.object({
  Name: z.string().exactOptional(),
  Points: z.array(z.float32()).exactOptional(),
})

export type PointValueSchema = z.infer<typeof PointValueSchema>

export const MetricsSummarySchema = z.object({
  Counters: z.array(SampledValueSchema).exactOptional(),
  Gauges: z.array(GaugeValueSchema).exactOptional(),
  Points: z.array(PointValueSchema).exactOptional(),
  Samples: z.array(SampledValueSchema).exactOptional(),
  Timestamp: z.string().exactOptional(),
})

export type MetricsSummarySchema = z.infer<typeof MetricsSummarySchema>

export const NamespaceCapabilitiesSchema = z.object({
  DisabledTaskDrivers: z.array(z.string()).exactOptional(),
  EnabledTaskDrivers: z.array(z.string()).exactOptional(),
})

export type NamespaceCapabilitiesSchema = z.infer<typeof NamespaceCapabilitiesSchema>

export const NamespaceSchema = z.object({
  Capabilities: NamespaceCapabilitiesSchema.exactOptional(),
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Description: z.string().exactOptional(),
  Meta: z.record(z.string(), z.string()).exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Name: z.string().exactOptional(),
  Quota: z.string().exactOptional(),
})

export type NamespaceSchema = z.infer<typeof NamespaceSchema>

export const NodeEventSchema = z.object({
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Details: z.record(z.string(), z.string()).exactOptional(),
  Message: z.string().exactOptional(),
  Subsystem: z.string().exactOptional(),
  Timestamp: z.iso.datetime({ offset: true }).exactOptional(),
})

export type NodeEventSchema = z.infer<typeof NodeEventSchema>

export const NodeCpuResourcesSchema = z.object({
  CpuShares: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  ReservableCpuCores: z.array(z.int().min(0).max(65535)).exactOptional(),
  TotalCpuCores: z.int().min(0).max(65535).exactOptional(),
})

export type NodeCpuResourcesSchema = z.infer<typeof NodeCpuResourcesSchema>

export const NodeDeviceLocalitySchema = z.object({ PciBusID: z.string().exactOptional() })

export type NodeDeviceLocalitySchema = z.infer<typeof NodeDeviceLocalitySchema>

export const NodeDeviceSchema = z.object({
  HealthDescription: z.string().exactOptional(),
  Healthy: z.boolean().exactOptional(),
  ID: z.string().exactOptional(),
  Locality: NodeDeviceLocalitySchema.exactOptional(),
})

export type NodeDeviceSchema = z.infer<typeof NodeDeviceSchema>

export const NodeDeviceResourceSchema = z.object({
  Attributes: z.record(z.string(), AttributeSchema).exactOptional(),
  Instances: z.array(NodeDeviceSchema).exactOptional(),
  Name: z.string().exactOptional(),
  Type: z.string().exactOptional(),
  Vendor: z.string().exactOptional(),
})

export type NodeDeviceResourceSchema = z.infer<typeof NodeDeviceResourceSchema>

export const NodeDiskResourcesSchema = z.object({
  DiskMB: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type NodeDiskResourcesSchema = z.infer<typeof NodeDiskResourcesSchema>

export const NodeMemoryResourcesSchema = z.object({
  MemoryMB: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type NodeMemoryResourcesSchema = z.infer<typeof NodeMemoryResourcesSchema>

export const NodeResourcesSchema = z.object({
  Cpu: NodeCpuResourcesSchema.exactOptional(),
  Devices: z.array(NodeDeviceResourceSchema).exactOptional(),
  Disk: NodeDiskResourcesSchema.exactOptional(),
  MaxDynamicPort: z.int().exactOptional(),
  Memory: NodeMemoryResourcesSchema.exactOptional(),
  MinDynamicPort: z.int().exactOptional(),
  Networks: z.array(NetworkResourceSchema).exactOptional(),
})

export type NodeResourcesSchema = z.infer<typeof NodeResourcesSchema>

export const NodeReservedCpuResourcesSchema = z.object({
  CpuShares: z.int().min(0).max(18446744073709552000).exactOptional(),
})

export type NodeReservedCpuResourcesSchema = z.infer<typeof NodeReservedCpuResourcesSchema>

export const NodeReservedDiskResourcesSchema = z.object({
  DiskMB: z.int().min(0).max(18446744073709552000).exactOptional(),
})

export type NodeReservedDiskResourcesSchema = z.infer<typeof NodeReservedDiskResourcesSchema>

export const NodeReservedMemoryResourcesSchema = z.object({
  MemoryMB: z.int().min(0).max(18446744073709552000).exactOptional(),
})

export type NodeReservedMemoryResourcesSchema = z.infer<typeof NodeReservedMemoryResourcesSchema>

export const NodeReservedNetworkResourcesSchema = z.object({
  ReservedHostPorts: z.string().exactOptional(),
})

export type NodeReservedNetworkResourcesSchema = z.infer<typeof NodeReservedNetworkResourcesSchema>

export const NodeReservedResourcesSchema = z.object({
  Cpu: NodeReservedCpuResourcesSchema.exactOptional(),
  Disk: NodeReservedDiskResourcesSchema.exactOptional(),
  Memory: NodeReservedMemoryResourcesSchema.exactOptional(),
  Networks: NodeReservedNetworkResourcesSchema.exactOptional(),
})

export type NodeReservedResourcesSchema = z.infer<typeof NodeReservedResourcesSchema>

export const NodeSchema = z.object({
  Attributes: z.record(z.string(), z.string()).exactOptional(),
  CSIControllerPlugins: z.record(z.string(), CSIInfoSchema).exactOptional(),
  CSINodePlugins: z.record(z.string(), CSIInfoSchema).exactOptional(),
  CgroupParent: z.string().exactOptional(),
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Datacenter: z.string().exactOptional(),
  Drain: z.boolean().exactOptional(),
  DrainStrategy: DrainStrategySchema.exactOptional(),
  Drivers: z.record(z.string(), DriverInfoSchema).exactOptional(),
  Events: z.array(NodeEventSchema).exactOptional(),
  HTTPAddr: z.string().exactOptional(),
  HostNetworks: z.record(z.string(), HostNetworkInfoSchema).exactOptional(),
  HostVolumes: z.record(z.string(), HostVolumeInfoSchema).exactOptional(),
  ID: z.string().exactOptional(),
  LastDrain: DrainMetadataSchema.exactOptional(),
  Links: z.record(z.string(), z.string()).exactOptional(),
  Meta: z.record(z.string(), z.string()).exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Name: z.string().exactOptional(),
  NodeClass: z.string().exactOptional(),
  NodeResources: NodeResourcesSchema.exactOptional(),
  Reserved: ResourcesSchema.exactOptional(),
  ReservedResources: NodeReservedResourcesSchema.exactOptional(),
  Resources: ResourcesSchema.exactOptional(),
  SchedulingEligibility: z.string().exactOptional(),
  Status: z.string().exactOptional(),
  StatusDescription: z.string().exactOptional(),
  StatusUpdatedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  TLSEnabled: z.boolean().exactOptional(),
})

export type NodeSchema = z.infer<typeof NodeSchema>

export const NodeDrainUpdateResponseSchema = z.object({
  EvalCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  EvalIDs: z.array(z.string()).exactOptional(),
  LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  NodeModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  RequestTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type NodeDrainUpdateResponseSchema = z.infer<typeof NodeDrainUpdateResponseSchema>

export const NodeEligibilityUpdateResponseSchema = z.object({
  EvalCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  EvalIDs: z.array(z.string()).exactOptional(),
  LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  NodeModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  RequestTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type NodeEligibilityUpdateResponseSchema = z.infer<
  typeof NodeEligibilityUpdateResponseSchema
>

export const NodeListStubSchema = z.object({
  Address: z.string().exactOptional(),
  Attributes: z.record(z.string(), z.string()).exactOptional(),
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Datacenter: z.string().exactOptional(),
  Drain: z.boolean().exactOptional(),
  Drivers: z.record(z.string(), DriverInfoSchema).exactOptional(),
  ID: z.string().exactOptional(),
  LastDrain: DrainMetadataSchema.exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Name: z.string().exactOptional(),
  NodeClass: z.string().exactOptional(),
  NodeResources: NodeResourcesSchema.exactOptional(),
  ReservedResources: NodeReservedResourcesSchema.exactOptional(),
  SchedulingEligibility: z.string().exactOptional(),
  Status: z.string().exactOptional(),
  StatusDescription: z.string().exactOptional(),
  Version: z.string().exactOptional(),
})

export type NodeListStubSchema = z.infer<typeof NodeListStubSchema>

export const NodePurgeResponseSchema = z.object({
  EvalCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  EvalIDs: z.array(z.string()).exactOptional(),
  NodeModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
})

export type NodePurgeResponseSchema = z.infer<typeof NodePurgeResponseSchema>

export const NodeUpdateDrainRequestSchema = z.object({
  DrainSpec: DrainSpecSchema.exactOptional(),
  MarkEligible: z.boolean().exactOptional(),
  Meta: z.record(z.string(), z.string()).exactOptional(),
  NodeID: z.string().exactOptional(),
})

export type NodeUpdateDrainRequestSchema = z.infer<typeof NodeUpdateDrainRequestSchema>

export const NodeUpdateEligibilityRequestSchema = z.object({
  Eligibility: z.string().exactOptional(),
  NodeID: z.string().exactOptional(),
})

export type NodeUpdateEligibilityRequestSchema = z.infer<typeof NodeUpdateEligibilityRequestSchema>

export const OneTimeTokenSchema = z.object({
  AccessorID: z.string().exactOptional(),
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  ExpiresAt: z.iso.datetime({ offset: true }).exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  OneTimeSecretID: z.string().exactOptional(),
})

export type OneTimeTokenSchema = z.infer<typeof OneTimeTokenSchema>

export const OneTimeTokenExchangeRequestSchema = z.object({
  OneTimeSecretID: z.string().exactOptional(),
})

export type OneTimeTokenExchangeRequestSchema = z.infer<typeof OneTimeTokenExchangeRequestSchema>

export const ServerHealthSchema = z.object({
  Address: z.string().exactOptional(),
  Healthy: z.boolean().exactOptional(),
  ID: z.string().exactOptional(),
  LastContact: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  LastTerm: z.int().min(0).max(18446744073709552000).exactOptional(),
  Leader: z.boolean().exactOptional(),
  Name: z.string().exactOptional(),
  SerfStatus: z.string().exactOptional(),
  StableSince: z.iso.datetime({ offset: true }).exactOptional(),
  Version: z.string().exactOptional(),
  Voter: z.boolean().exactOptional(),
})

export type ServerHealthSchema = z.infer<typeof ServerHealthSchema>

export const OperatorHealthReplySchema = z.object({
  FailureTolerance: z.int().exactOptional(),
  Healthy: z.boolean().exactOptional(),
  Servers: z.array(ServerHealthSchema).exactOptional(),
})

export type OperatorHealthReplySchema = z.infer<typeof OperatorHealthReplySchema>

export const PeriodicForceResponseSchema = z.object({
  EvalCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  EvalID: z.string().exactOptional(),
  Index: z.int().min(0).max(18446744073709552000).exactOptional(),
})

export type PeriodicForceResponseSchema = z.infer<typeof PeriodicForceResponseSchema>

export const PreemptionConfigSchema = z.object({
  BatchSchedulerEnabled: z.boolean().exactOptional(),
  ServiceSchedulerEnabled: z.boolean().exactOptional(),
  SysBatchSchedulerEnabled: z.boolean().exactOptional(),
  SystemSchedulerEnabled: z.boolean().exactOptional(),
})

export type PreemptionConfigSchema = z.infer<typeof PreemptionConfigSchema>

export const QuotaLimitSchema = z.object({
  Hash: z.string().exactOptional(),
  Region: z.string().exactOptional(),
  RegionLimit: ResourcesSchema.exactOptional(),
  VariablesLimit: z.int().exactOptional(),
})

export type QuotaLimitSchema = z.infer<typeof QuotaLimitSchema>

export const QuotaSpecSchema = z.object({
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Description: z.string().exactOptional(),
  Limits: z.array(QuotaLimitSchema).exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Name: z.string().exactOptional(),
})

export type QuotaSpecSchema = z.infer<typeof QuotaSpecSchema>

export const QuotasSchema = z.any()

export type QuotasSchema = z.infer<typeof QuotasSchema>

export const RaftServerSchema = z.object({
  Address: z.string().exactOptional(),
  ID: z.string().exactOptional(),
  Leader: z.boolean().exactOptional(),
  Node: z.string().exactOptional(),
  RaftProtocol: z.string().exactOptional(),
  Voter: z.boolean().exactOptional(),
})

export type RaftServerSchema = z.infer<typeof RaftServerSchema>

export const RaftConfigurationSchema = z.object({
  Index: z.int().min(0).max(18446744073709552000).exactOptional(),
  Servers: z.array(RaftServerSchema).exactOptional(),
})

export type RaftConfigurationSchema = z.infer<typeof RaftConfigurationSchema>

export const ScalingPolicyListStubSchema = z.object({
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Enabled: z.boolean().exactOptional(),
  ID: z.string().exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Target: z.record(z.string(), z.string()).exactOptional(),
  Type: z.string().exactOptional(),
})

export type ScalingPolicyListStubSchema = z.infer<typeof ScalingPolicyListStubSchema>

export const ScalingRequestSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Error: z.boolean().exactOptional(),
  Message: z.string().exactOptional(),
  Meta: z.record(z.string(), z.any()).exactOptional(),
  Namespace: z.string().exactOptional(),
  PolicyOverride: z.boolean().exactOptional(),
  Region: z.string().exactOptional(),
  SecretID: z.string().exactOptional(),
  Target: z.record(z.string(), z.string()).exactOptional(),
})

export type ScalingRequestSchema = z.infer<typeof ScalingRequestSchema>

export const SchedulerAlgorithmSchema = z.string()

export type SchedulerAlgorithmSchema = z.infer<typeof SchedulerAlgorithmSchema>

export const SchedulerConfigurationSchema = z.object({
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  MemoryOversubscriptionEnabled: z.boolean().exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  PauseEvalBroker: z.boolean().exactOptional(),
  PreemptionConfig: PreemptionConfigSchema.exactOptional(),
  RejectJobRegistration: z.boolean().exactOptional(),
  SchedulerAlgorithm: z.string().exactOptional(),
})

export type SchedulerConfigurationSchema = z.infer<typeof SchedulerConfigurationSchema>

export const SchedulerConfigurationResponseSchema = z.object({
  KnownLeader: z.boolean().exactOptional(),
  LastContact: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  NextToken: z.string().exactOptional(),
  RequestTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  SchedulerConfig: SchedulerConfigurationSchema.exactOptional(),
})

export type SchedulerConfigurationResponseSchema = z.infer<
  typeof SchedulerConfigurationResponseSchema
>

export const SchedulerSetConfigurationResponseSchema = z.object({
  LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  RequestTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Updated: z.boolean().exactOptional(),
})

export type SchedulerSetConfigurationResponseSchema = z.infer<
  typeof SchedulerSetConfigurationResponseSchema
>

export const SearchRequestSchema = z.object({
  AllowStale: z.boolean().exactOptional(),
  AuthToken: z.string().exactOptional(),
  Context: z.string().exactOptional(),
  Filter: z.string().exactOptional(),
  Headers: z.record(z.string(), z.string()).exactOptional(),
  Namespace: z.string().exactOptional(),
  NextToken: z.string().exactOptional(),
  Params: z.record(z.string(), z.string()).exactOptional(),
  PerPage: z.int32().exactOptional(),
  Prefix: z.string().exactOptional(),
  Region: z.string().exactOptional(),
  Reverse: z.boolean().exactOptional(),
  WaitIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  WaitTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type SearchRequestSchema = z.infer<typeof SearchRequestSchema>

export const SearchResponseSchema = z.object({
  KnownLeader: z.boolean().exactOptional(),
  LastContact: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Matches: z.record(z.string(), z.array(z.string())).exactOptional(),
  NextToken: z.string().exactOptional(),
  RequestTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Truncations: z.record(z.string(), z.boolean()).exactOptional(),
})

export type SearchResponseSchema = z.infer<typeof SearchResponseSchema>

export const ServiceRegistrationSchema = z.object({
  Address: z.string().exactOptional(),
  AllocID: z.string().exactOptional(),
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Datacenter: z.string().exactOptional(),
  ID: z.string().exactOptional(),
  JobID: z.string().exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  Namespace: z.string().exactOptional(),
  NodeID: z.string().exactOptional(),
  Port: z.int().exactOptional(),
  ServiceName: z.string().exactOptional(),
  Tags: z.array(z.string()).exactOptional(),
})

export type ServiceRegistrationSchema = z.infer<typeof ServiceRegistrationSchema>

export const TimeSchema = z.iso.datetime({ offset: true })

export type TimeSchema = z.infer<typeof TimeSchema>

export const VariableItemsSchema = z.record(z.string(), z.string())

export type VariableItemsSchema = z.infer<typeof VariableItemsSchema>

export const VariableSchema = z.object({
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  CreateTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: VariableItemsSchema.exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  ModifyTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Namespace: z.string().exactOptional(),
  Path: z.string().exactOptional(),
})

export type VariableSchema = z.infer<typeof VariableSchema>

export const VariableMetadataSchema = z.object({
  CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  CreateTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  ModifyTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Namespace: z.string().exactOptional(),
  Path: z.string().exactOptional(),
})

export type VariableMetadataSchema = z.infer<typeof VariableMetadataSchema>

export const Float32Schema = z.float32()

export type Float32Schema = z.infer<typeof Float32Schema>

export const Float64Schema = z.number()

export type Float64Schema = z.infer<typeof Float64Schema>

export const IntSchema = z.int()

export type IntSchema = z.infer<typeof IntSchema>

export const Int8Schema = z.int().min(-128).max(127)

export type Int8Schema = z.infer<typeof Int8Schema>

export const Int32Schema = z.int32()

export type Int32Schema = z.infer<typeof Int32Schema>

export const Int64Schema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())

export type Int64Schema = z.infer<typeof Int64Schema>

export const UintSchema = z.int().min(0)

export type UintSchema = z.infer<typeof UintSchema>

export const Uint8Schema = z.int().min(0).max(255)

export type Uint8Schema = z.infer<typeof Uint8Schema>

export const Uint16Schema = z.int().min(0).max(65535)

export type Uint16Schema = z.infer<typeof Uint16Schema>

export const Uint64Schema = z.int().min(0).max(18446744073709552000)

export type Uint64Schema = z.infer<typeof Uint64Schema>
