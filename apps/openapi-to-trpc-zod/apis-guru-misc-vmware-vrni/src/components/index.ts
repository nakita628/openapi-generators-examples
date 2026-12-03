import * as z from 'zod'

export const AllEntityTypeSchema = z.enum([
  'Group',
  'BaseSecurityGroup',
  'BaseEvent',
  'BaseVirtualMachine',
  'BaseFirewallRule',
  'BaseIPSet',
  'BaseL2Network',
  'BaseFirewall',
  'BaseService',
  'BaseServiceGroup',
  'BaseVnic',
  'VirtualMachine',
  'EC2Instance',
  'Host',
  'Vnic',
  'Vmknic',
  'VxlanLayer2Network',
  'VlanL2Network',
  'Cluster',
  'SecurityTag',
  'ResourcePool',
  'NSXIPSet',
  'EC2IPSet',
  'NSXSecurityGroup',
  'EC2SecurityGroup',
  'Flow',
  'ProblemEvent',
  'Application',
  'Tier',
  'NSXFirewallRule',
  'EC2SGFirewallRule',
  'NSXRedirectRule',
  'VCenterManager',
  'NSXVManager',
  'BaseManager',
  'BaseNSXManager',
  'NSXService',
  'EC2Service',
  'VPC',
  'NSXDistributedFirewall',
  'EC2Firewall',
  'NSXServiceGroup',
  'DistributedVirtualSwitch',
  'DistributedVirtualPortgroup',
  'VCDatacenter',
  'Datastore',
  'Folder',
])

export type AllEntityTypeSchema = z.infer<typeof AllEntityTypeSchema>

export const ErrorDetailSchema = z.object({
  code: z.int32().exactOptional(),
  message: z.string().exactOptional(),
  target: z.array(z.string()).exactOptional(),
})

export type ErrorDetailSchema = z.infer<typeof ErrorDetailSchema>

export const ApiErrorSchema = z.object({
  code: z.int32().exactOptional(),
  details: z.array(ErrorDetailSchema).exactOptional(),
  message: z.string().exactOptional(),
})

export type ApiErrorSchema = z.infer<typeof ApiErrorSchema>

export const EntityTypeSchema = z.enum([
  'VirtualMachine',
  'EC2Instance',
  'Host',
  'Vnic',
  'Vmknic',
  'VxlanLayer2Network',
  'VlanL2Network',
  'Cluster',
  'SecurityTag',
  'ResourcePool',
  'NSXIPSet',
  'EC2IPSet',
  'NSXSecurityGroup',
  'EC2SecurityGroup',
  'Flow',
  'ProblemEvent',
  'Application',
  'Tier',
  'NSXFirewallRule',
  'EC2SGFirewallRule',
  'NSXRedirectRule',
  'VCenterManager',
  'NSXVManager',
  'NSXService',
  'EC2Service',
  'VPC',
  'NSXDistributedFirewall',
  'EC2Firewall',
  'NSXServiceGroup',
  'DistributedVirtualSwitch',
  'DistributedVirtualPortgroup',
  'VCDatacenter',
  'Datastore',
  'Folder',
])

export type EntityTypeSchema = z.infer<typeof EntityTypeSchema>

export const BaseEntitySchema = z.object({
  entity_id: z.string().exactOptional(),
  entity_type: EntityTypeSchema.exactOptional(),
  name: z.string().exactOptional(),
})

export type BaseEntitySchema = z.infer<typeof BaseEntitySchema>

export const ApplicationSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    create_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    created_by: z.string().exactOptional(),
    last_modified_by: z.string().exactOptional(),
    last_modified_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  }),
)

export type ApplicationSchema = z.infer<typeof ApplicationSchema>

export const ApplicationRequestSchema = z.object({ name: z.string().exactOptional() })

export type ApplicationRequestSchema = z.infer<typeof ApplicationRequestSchema>

export const DataSourceTypeSchema = z.enum([
  'CiscoSwitchDataSource',
  'DellSwitchDataSource',
  'AristaSwitchDataSource',
  'BrocadeSwitchDataSource',
  'JuniperSwitchDataSource',
  'VCenterDataSource',
  'NSXVManagerDataSource',
  'UCSManagerDataSource',
  'HPVCManagerDataSource',
  'HPOneViewDataSource',
  'PanFirewallDataSource',
  'CheckpointFirewallDataSource',
])

export type DataSourceTypeSchema = z.infer<typeof DataSourceTypeSchema>

export const BaseDataSourceSchema = z.object({
  enabled: z.boolean().default(true).exactOptional(),
  entity_id: z.string().exactOptional(),
  entity_type: DataSourceTypeSchema.exactOptional(),
  fqdn: z
    .string()
    .meta({ examples: ['your.domain.com'] })
    .exactOptional(),
  ip: z
    .string()
    .meta({ examples: ['192.168.10.1'] })
    .exactOptional(),
  nickname: z
    .string()
    .meta({ examples: ['vc1'] })
    .exactOptional(),
  notes: z.string().exactOptional(),
  proxy_id: z
    .string()
    .meta({
      description: 'proxy vm which should register this vcenter',
      examples: ['1000:104:12313412'],
    })
    .exactOptional(),
})

export type BaseDataSourceSchema = z.infer<typeof BaseDataSourceSchema>

export const PasswordCredentialsSchema = z.object({ password: z.string(), username: z.string() })

export type PasswordCredentialsSchema = z.infer<typeof PasswordCredentialsSchema>

export const SwitchDataSourceSchema = z.intersection(
  BaseDataSourceSchema,
  z.object({ credentials: PasswordCredentialsSchema.exactOptional() }),
)

export type SwitchDataSourceSchema = z.infer<typeof SwitchDataSourceSchema>

export const AristaSwitchDataSourceSchema = SwitchDataSourceSchema

export type AristaSwitchDataSourceSchema = z.infer<typeof AristaSwitchDataSourceSchema>

export const BaseDataSourceRequestSchema = z.object({
  enabled: z.boolean().default(true).exactOptional(),
  fqdn: z
    .string()
    .meta({ examples: ['your.domain.com'] })
    .exactOptional(),
  ip: z
    .string()
    .meta({ examples: ['192.168.10.1'] })
    .exactOptional(),
  nickname: z.string().meta({ examples: ['vc1'] }),
  notes: z.string().exactOptional(),
  proxy_id: z
    .string()
    .meta({
      description: 'proxy vm which should register this vcenter',
      examples: ['1000:104:12313412'],
    }),
})

export type BaseDataSourceRequestSchema = z.infer<typeof BaseDataSourceRequestSchema>

export const SwitchDataSourceRequestSchema = z.intersection(
  BaseDataSourceRequestSchema,
  z.object({ credentials: PasswordCredentialsSchema.exactOptional() }),
)

export type SwitchDataSourceRequestSchema = z.infer<typeof SwitchDataSourceRequestSchema>

export const AristaSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type AristaSwitchDataSourceRequestSchema = z.infer<
  typeof AristaSwitchDataSourceRequestSchema
>

export const ReferenceSchema = z.object({
  entity_id: z.string().exactOptional(),
  entity_type: EntityTypeSchema.exactOptional(),
})

export type ReferenceSchema = z.infer<typeof ReferenceSchema>

export const BaseEventSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    admin_state: z.enum(['ENABLED', 'DISABLED']).exactOptional(),
    anchor_entities: z.array(ReferenceSchema).exactOptional(),
    archived: z.boolean().exactOptional(),
    event_tags: z.array(z.string()).exactOptional(),
    event_time_epoch_ms: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    message: z.string().exactOptional(),
    related_entities: z.array(ReferenceSchema).exactOptional(),
  }),
)

export type BaseEventSchema = z.infer<typeof BaseEventSchema>

export const RuleSetSchema = z.object({
  firewall: ReferenceSchema.exactOptional(),
  rule_set_type: z.enum(['NSX_STANDARD', 'NSX_REDIRECT', 'AWS_STANDARD']).exactOptional(),
  rules: z.array(ReferenceSchema).exactOptional(),
})

export type RuleSetSchema = z.infer<typeof RuleSetSchema>

export const BaseFirewallSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    exclusions: z.array(ReferenceSchema).exactOptional(),
    firewall_rules: z.array(RuleSetSchema).exactOptional(),
  }),
)

export type BaseFirewallSchema = z.infer<typeof BaseFirewallSchema>

export const FirewallActionSchema = z.enum([
  'ALLOW',
  'ACCEPT',
  'DENY',
  'DROP',
  'REJECT',
  'REDIRECT',
  'DO_NOT_REDIRECT',
])

export type FirewallActionSchema = z.infer<typeof FirewallActionSchema>

export const PortRangeSchema = z.object({
  display: z.string().exactOptional(),
  end: z.int32().exactOptional(),
  iana_name: z.string().exactOptional(),
  iana_port_display: z.string().exactOptional(),
  start: z.int32().exactOptional(),
})

export type PortRangeSchema = z.infer<typeof PortRangeSchema>

export const BaseFirewallRuleSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    action: FirewallActionSchema.exactOptional(),
    destination_any: z.boolean().exactOptional(),
    destination_inversion: z.boolean().exactOptional(),
    destinations: z.array(ReferenceSchema).exactOptional(),
    disabled: z.boolean().exactOptional(),
    port_ranges: z.array(PortRangeSchema).exactOptional(),
    rule_id: z.string().exactOptional(),
    section_id: z.string().exactOptional(),
    section_name: z.string().exactOptional(),
    sequence_number: z.int().exactOptional(),
    service_any: z.boolean().exactOptional(),
    services: z.array(ReferenceSchema).exactOptional(),
    source_any: z.boolean().exactOptional(),
    source_inversion: z.boolean().exactOptional(),
    sources: z.array(ReferenceSchema).exactOptional(),
  }),
)

export type BaseFirewallRuleSchema = z.infer<typeof BaseFirewallRuleSchema>

export const IpV4AddressSchema = z.object({
  ip_address: z.string().exactOptional(),
  netmask: z.string().exactOptional(),
  network_address: z.string().exactOptional(),
})

export type IpV4AddressSchema = z.infer<typeof IpV4AddressSchema>

export const IpNumericRangeSchema = z.object({
  end: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  start: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type IpNumericRangeSchema = z.infer<typeof IpNumericRangeSchema>

export const IpAddressRangeSchema = z.object({
  end_ip: z.string().exactOptional(),
  start_ip: z.string().exactOptional(),
})

export type IpAddressRangeSchema = z.infer<typeof IpAddressRangeSchema>

export const BaseIPSetSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    direct_destination_rules: z.array(RuleSetSchema).exactOptional(),
    direct_source_rules: z.array(RuleSetSchema).exactOptional(),
    indirect_destination_rules: z.array(RuleSetSchema).exactOptional(),
    indirect_source_rules: z.array(RuleSetSchema).exactOptional(),
    ip_addresses: z.array(IpV4AddressSchema).exactOptional(),
    ip_numeric_ranges: z.array(IpNumericRangeSchema).exactOptional(),
    ip_ranges: z.array(IpAddressRangeSchema).exactOptional(),
    parent_security_groups: z.array(ReferenceSchema).exactOptional(),
    translated_vm_count: z.int32().exactOptional(),
    vendor: z.string().exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type BaseIPSetSchema = z.infer<typeof BaseIPSetSchema>

export const BaseL2NetworkSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    gateways: z.array(z.string()).exactOptional(),
    network_addresses: z.array(z.string()).exactOptional(),
  }),
)

export type BaseL2NetworkSchema = z.infer<typeof BaseL2NetworkSchema>

export const BaseManagerSchema = BaseEntitySchema

export type BaseManagerSchema = z.infer<typeof BaseManagerSchema>

export const BaseNSXManagerSchema = BaseManagerSchema

export type BaseNSXManagerSchema = z.infer<typeof BaseNSXManagerSchema>

export const GroupSchema = z.intersection(
  BaseEntitySchema,
  z.object({ members: z.array(ReferenceSchema).exactOptional() }),
)

export type GroupSchema = z.infer<typeof GroupSchema>

export const BaseSecurityGroupSchema = z.intersection(
  GroupSchema,
  z.object({
    direct_destination_rules: z.array(RuleSetSchema).exactOptional(),
    direct_members: z.array(ReferenceSchema).exactOptional(),
    direct_source_rules: z.array(RuleSetSchema).exactOptional(),
    excluded_members: z.array(ReferenceSchema).exactOptional(),
    indirect_destination_rules: z.array(RuleSetSchema).exactOptional(),
    indirect_source_rules: z.array(RuleSetSchema).exactOptional(),
    members: z.array(ReferenceSchema).exactOptional(),
    parents: z.array(ReferenceSchema).exactOptional(),
    translated_vm_count: z.int().exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type BaseSecurityGroupSchema = z.infer<typeof BaseSecurityGroupSchema>

export const BaseServiceSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    port_ranges: z.array(PortRangeSchema).exactOptional(),
    protocol: z.string().exactOptional(),
  }),
)

export type BaseServiceSchema = z.infer<typeof BaseServiceSchema>

export const BaseServiceGroupSchema = GroupSchema

export type BaseServiceGroupSchema = z.infer<typeof BaseServiceGroupSchema>

export const BaseVirtualMachineSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    default_gateway: z.string().exactOptional(),
    destination_firewall_rules: z.array(RuleSetSchema).exactOptional(),
    ip_addresses: z.array(IpV4AddressSchema).exactOptional(),
    ip_sets: z.array(ReferenceSchema).exactOptional(),
    security_groups: z.array(ReferenceSchema).exactOptional(),
    source_firewall_rules: z.array(RuleSetSchema).exactOptional(),
    vnics: z.array(ReferenceSchema).exactOptional(),
  }),
)

export type BaseVirtualMachineSchema = z.infer<typeof BaseVirtualMachineSchema>

export const VlanSchema = z.object({ begin: z.int().exactOptional(), end: z.int().exactOptional() })

export type VlanSchema = z.infer<typeof VlanSchema>

export const BaseVnicSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    ip_addresses: z.array(IpV4AddressSchema).exactOptional(),
    layer2_network: ReferenceSchema.exactOptional(),
    vlan: VlanSchema.exactOptional(),
    vm: ReferenceSchema.exactOptional(),
  }),
)

export type BaseVnicSchema = z.infer<typeof BaseVnicSchema>

export const BrocadeSwitchDataSourceSchema = SwitchDataSourceSchema

export type BrocadeSwitchDataSourceSchema = z.infer<typeof BrocadeSwitchDataSourceSchema>

export const BrocadeSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type BrocadeSwitchDataSourceRequestSchema = z.infer<
  typeof BrocadeSwitchDataSourceRequestSchema
>

export const CheckpointFirewallDataSourceSchema = SwitchDataSourceSchema

export type CheckpointFirewallDataSourceSchema = z.infer<typeof CheckpointFirewallDataSourceSchema>

export const CheckpointFirewallDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type CheckpointFirewallDataSourceRequestSchema = z.infer<
  typeof CheckpointFirewallDataSourceRequestSchema
>

export const CiscoSwitchTypeSchema = z.enum([
  'CATALYST_3000',
  'CATALYST_4500',
  'CATALYST_6500',
  'NEXUS_5K',
  'NEXUS_7K',
  'NEXUS_9K',
])

export type CiscoSwitchTypeSchema = z.infer<typeof CiscoSwitchTypeSchema>

export const CiscoSwitchDataSourceSchema = z.intersection(
  SwitchDataSourceSchema,
  z.object({ switch_type: CiscoSwitchTypeSchema.exactOptional() }),
)

export type CiscoSwitchDataSourceSchema = z.infer<typeof CiscoSwitchDataSourceSchema>

export const CiscoSwitchDataSourceRequestSchema = z.intersection(
  SwitchDataSourceRequestSchema,
  z.object({ switch_type: CiscoSwitchTypeSchema.exactOptional() }),
)

export type CiscoSwitchDataSourceRequestSchema = z.infer<typeof CiscoSwitchDataSourceRequestSchema>

export const ClusterSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    nsx_manager: ReferenceSchema.exactOptional(),
    num_cpu_cores: z.int32().exactOptional(),
    num_datastores: z.int32().exactOptional(),
    num_hosts: z.int32().exactOptional(),
    total_cpus: z.int32().exactOptional(),
    total_memory: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    vcenter_manager: ReferenceSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type ClusterSchema = z.infer<typeof ClusterSchema>

export const DataSourceEntityIdSchema = z.object({
  entity_id: z
    .string()
    .meta({ description: 'Entity Identifier', examples: ['1000:104:12213212'] })
    .exactOptional(),
  entity_type: DataSourceTypeSchema.exactOptional(),
})

export type DataSourceEntityIdSchema = z.infer<typeof DataSourceEntityIdSchema>

export const DataSourceListResponseSchema = z.object({
  results: z.array(DataSourceEntityIdSchema).exactOptional(),
  total_count: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
})

export type DataSourceListResponseSchema = z.infer<typeof DataSourceListResponseSchema>

export const DatasourceHealthSchema = z
  .object({
    health_error_code: z.string().exactOptional(),
    health_message: z.string().exactOptional(),
    health_status: z.enum(['HEALTHY', 'HEALTHY_WITH_WARNINGS', 'UNHEALTHY']).exactOptional(),
  })
  .meta({ description: 'Datasource Health state' })

export type DatasourceHealthSchema = z.infer<typeof DatasourceHealthSchema>

export const DatastoreSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    vcenter_manager: ReferenceSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type DatastoreSchema = z.infer<typeof DatastoreSchema>

export const DellSwitchTypeSchema = z.enum([
  'FORCE_10_MXL_10',
  'POWERCONNECT_8024',
  'S4048',
  'Z9100',
  'S6000',
])

export type DellSwitchTypeSchema = z.infer<typeof DellSwitchTypeSchema>

export const DellSwitchDataSourceSchema = z.intersection(
  SwitchDataSourceSchema,
  z.object({ switch_type: DellSwitchTypeSchema.exactOptional() }),
)

export type DellSwitchDataSourceSchema = z.infer<typeof DellSwitchDataSourceSchema>

export const DellSwitchDataSourceRequestSchema = z.intersection(
  SwitchDataSourceRequestSchema,
  z.object({ switch_type: DellSwitchTypeSchema.exactOptional() }),
)

export type DellSwitchDataSourceRequestSchema = z.infer<typeof DellSwitchDataSourceRequestSchema>

export const DistributedVirtualPortgroupSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    distributed_virtual_switch: ReferenceSchema.exactOptional(),
    vcenter_manager: ReferenceSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type DistributedVirtualPortgroupSchema = z.infer<typeof DistributedVirtualPortgroupSchema>

export const DistributedVirtualSwitchSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    hosts: z.array(ReferenceSchema).exactOptional(),
    vcenter_manager: ReferenceSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type DistributedVirtualSwitchSchema = z.infer<typeof DistributedVirtualSwitchSchema>

export const DomainSchema = z.object({
  domain_type: z
    .enum(['LDAP', 'LOCAL'])
    .meta({ examples: ['LDAP'] })
    .exactOptional(),
  value: z
    .string()
    .meta({ description: 'domain value, not required for LOCAL domain', examples: ['example.com'] })
    .exactOptional(),
})

export type DomainSchema = z.infer<typeof DomainSchema>

export const EC2FirewallSchema = BaseFirewallSchema

export type EC2FirewallSchema = z.infer<typeof EC2FirewallSchema>

export const EC2FirewallDirectionSchema = z.enum(['INBOUND', 'OUTBOUND'])

export type EC2FirewallDirectionSchema = z.infer<typeof EC2FirewallDirectionSchema>

export const EC2IPSetSchema = BaseIPSetSchema

export type EC2IPSetSchema = z.infer<typeof EC2IPSetSchema>

export const EC2InstanceSchema = z.intersection(
  BaseVirtualMachineSchema,
  z.object({ region: z.string().exactOptional(), vpc: ReferenceSchema.exactOptional() }),
)

export type EC2InstanceSchema = z.infer<typeof EC2InstanceSchema>

export const EC2NetworkInterfaceSchema = BaseVnicSchema

export type EC2NetworkInterfaceSchema = z.infer<typeof EC2NetworkInterfaceSchema>

export const EC2SGFirewallRuleSchema = z.intersection(
  BaseFirewallRuleSchema,
  z.object({
    direction: EC2FirewallDirectionSchema.exactOptional(),
    owner_security_group: ReferenceSchema.exactOptional(),
    vpc: ReferenceSchema.exactOptional(),
  }),
)

export type EC2SGFirewallRuleSchema = z.infer<typeof EC2SGFirewallRuleSchema>

export const EC2SecurityGroupSchema = z.intersection(
  BaseSecurityGroupSchema,
  z.object({ region: z.string().exactOptional(), vpc: ReferenceSchema.exactOptional() }),
)

export type EC2SecurityGroupSchema = z.infer<typeof EC2SecurityGroupSchema>

export const EC2ServiceSchema = BaseServiceSchema

export type EC2ServiceSchema = z.infer<typeof EC2ServiceSchema>

export const EntityIdSchema = z.object({
  entity_id: z
    .string()
    .meta({ description: 'Entity Identifier', examples: ['1000:104:12213212'] })
    .exactOptional(),
  entity_type: EntityTypeSchema.exactOptional(),
})

export type EntityIdSchema = z.infer<typeof EntityIdSchema>

export const EntityIdWithTimeSchema = z.object({
  entity_id: z.string().meta({ description: 'Entity Identifier' }).exactOptional(),
  entity_type: EntityTypeSchema.exactOptional(),
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type EntityIdWithTimeSchema = z.infer<typeof EntityIdWithTimeSchema>

export const EntityNameSchema = z.intersection(
  EntityIdWithTimeSchema,
  z.object({ name: z.string().exactOptional() }),
)

export type EntityNameSchema = z.infer<typeof EntityNameSchema>

export const FirewallDirectionSchema = z.enum(['IN', 'OUT', 'INOUT'])

export type FirewallDirectionSchema = z.infer<typeof FirewallDirectionSchema>

export const FlowTagSchema = z.enum([
  'TAG_TRAFFIC_TYPE_UNKNOWN',
  'TAG_INTERNET_TRAFFIC',
  'TAG_EAST_WEST_TRAFFIC',
  'TAG_VM_VM_TRAFFIC',
  'TAG_VM_PHY_TRAFFIC',
  'TAG_PHY_PHY_TRAFFIC',
  'TAG_SRC_IP_VMKNIC',
  'TAG_DST_IP_VMKNIC',
  'TAG_SRC_IP_VM',
  'TAG_DST_IP_VM',
  'TAG_SRC_IP_INTERNET',
  'TAG_DST_IP_INTERNET',
  'TAG_SRC_IP_PHYSICAL',
  'TAG_DST_IP_PHYSICAL',
  'TAG_SAME_HOST',
  'TAG_DIFF_HOST',
  'TAG_SHARED_SERVICE',
  'TAG_NOT_SHARED_SERVICE',
  'TAG_NETWORK_SWITCHED',
  'TAG_NETWORK_ROUTED',
  'TAG_NETWORK_UNKNOWN',
  'TAG_SRC_IP_VTEP',
  'TAG_DST_IP_VTEP',
  'TAG_UNICAST',
  'TAG_BROADCAST',
  'TAG_MULTICAST',
  'TAG_SRC_IP_LINK_LOCAL',
  'TAG_DST_IP_LINK_LOCAL',
  'TAG_SRC_IP_CLASS_E',
  'TAG_DST_IP_CLASS_E',
  'TAG_SRC_IP_CLASS_A_RESERVED',
  'TAG_DST_IP_CLASS_A_RESERVED',
  'TAG_INVALID_IP_PACKETS',
  'TAG_NOT_ANALYZED',
  'TAG_GENERIC_INTERNET_SRC_IP',
  'TAG_SNAT_DNAT_FLOW',
  'TAG_MULTINICS',
  'TAG_SRC_VC',
  'TAG_DST_VC',
  'TAG_SRC_AWS',
  'TAG_DST_AWS',
  'TAG_WITHIN_DC',
  'TAG_DIFF_DC',
  'TAG_WITHIN_VPC',
  'TAG_DIFF_VPC',
])

export type FlowTagSchema = z.infer<typeof FlowTagSchema>

export const ProtocolSchema = z.enum(['TCP', 'UDP', 'OTHER'])

export type ProtocolSchema = z.infer<typeof ProtocolSchema>

export const FlowTrafficTypeSchema = z.enum(['INTERNET_TRAFFIC', 'EAST_WEST_TRAFFIC'])

export type FlowTrafficTypeSchema = z.infer<typeof FlowTrafficTypeSchema>

export const FlowSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    destination_cluster: ReferenceSchema.exactOptional(),
    destination_datacenter: ReferenceSchema.exactOptional(),
    destination_folders: z.array(ReferenceSchema).exactOptional(),
    destination_host: ReferenceSchema.exactOptional(),
    destination_ip: IpV4AddressSchema.exactOptional(),
    destination_ip_sets: z.array(ReferenceSchema).exactOptional(),
    destination_l2_network: ReferenceSchema.exactOptional(),
    destination_resource_pool: ReferenceSchema.exactOptional(),
    destination_security_groups: z.array(ReferenceSchema).exactOptional(),
    destination_security_tags: z.array(ReferenceSchema).exactOptional(),
    destination_vm: ReferenceSchema.exactOptional(),
    destination_vm_tags: z.array(z.string()).exactOptional(),
    destination_vnic: ReferenceSchema.exactOptional(),
    destination_vpc: ReferenceSchema.exactOptional(),
    firewall_action: FirewallActionSchema.exactOptional(),
    flow_tag: z.array(FlowTagSchema).exactOptional(),
    port: PortRangeSchema.exactOptional(),
    protocol: ProtocolSchema.exactOptional(),
    source_cluster: ReferenceSchema.exactOptional(),
    source_datacenter: ReferenceSchema.exactOptional(),
    source_folders: z.array(ReferenceSchema).exactOptional(),
    source_host: ReferenceSchema.exactOptional(),
    source_ip: IpV4AddressSchema.exactOptional(),
    source_ip_sets: z.array(ReferenceSchema).exactOptional(),
    source_l2_network: ReferenceSchema.exactOptional(),
    source_resource_pool: ReferenceSchema.exactOptional(),
    source_security_groups: z.array(ReferenceSchema).exactOptional(),
    source_security_tags: z.array(ReferenceSchema).exactOptional(),
    source_vm: ReferenceSchema.exactOptional(),
    source_vm_tags: z.array(z.string()).exactOptional(),
    source_vnic: ReferenceSchema.exactOptional(),
    source_vpc: ReferenceSchema.exactOptional(),
    traffic_type: FlowTrafficTypeSchema.exactOptional(),
    within_host: z.boolean().exactOptional(),
  }),
)

export type FlowSchema = z.infer<typeof FlowSchema>

export const FolderSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    vcenter_manager: ReferenceSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type FolderSchema = z.infer<typeof FolderSchema>

export const IpAddressMembershipCriteriaSchema = z
  .object({ ip_addresses: z.array(z.string()).exactOptional() })
  .meta({ description: 'Ip Address membership definition' })

export type IpAddressMembershipCriteriaSchema = z.infer<typeof IpAddressMembershipCriteriaSchema>

export const SearchMembershipCriteriaSchema = z.object({
  entity_type: AllEntityTypeSchema.exactOptional(),
  filter: z.string().meta({ description: 'As defined in search end point' }).exactOptional(),
})

export type SearchMembershipCriteriaSchema = z.infer<typeof SearchMembershipCriteriaSchema>

export const GroupMembershipCriteriaSchema = z
  .object({
    ip_address_membership_criteria: IpAddressMembershipCriteriaSchema.exactOptional(),
    membership_type: z
      .enum(['SearchMembershipCriteria', 'IPAddressMembershipCriteria'])
      .exactOptional(),
    search_membership_criteria: SearchMembershipCriteriaSchema.exactOptional(),
  })
  .meta({ description: 'EntityType currently restricted to VirtualMachine' })

export type GroupMembershipCriteriaSchema = z.infer<typeof GroupMembershipCriteriaSchema>

export const HPOneViewManagerDataSourceSchema = SwitchDataSourceSchema

export type HPOneViewManagerDataSourceSchema = z.infer<typeof HPOneViewManagerDataSourceSchema>

export const HPOneViewManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type HPOneViewManagerDataSourceRequestSchema = z.infer<
  typeof HPOneViewManagerDataSourceRequestSchema
>

export const HPVCManagerDataSourceSchema = SwitchDataSourceSchema

export type HPVCManagerDataSourceSchema = z.infer<typeof HPVCManagerDataSourceSchema>

export const HPVCManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type HPVCManagerDataSourceRequestSchema = z.infer<typeof HPVCManagerDataSourceRequestSchema>

export const HostSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    cluster: ReferenceSchema.exactOptional(),
    connection_state: z.string().exactOptional(),
    datastores: z.array(ReferenceSchema).exactOptional(),
    maintenance_mode: z.string().exactOptional(),
    nsx_manager: ReferenceSchema.exactOptional(),
    service_tag: z.string().exactOptional(),
    vcenter_manager: ReferenceSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
    vm_count: z.int32().exactOptional(),
    vmknics: z.array(ReferenceSchema).exactOptional(),
  }),
)

export type HostSchema = z.infer<typeof HostSchema>

export const JuniperSwitchDataSourceSchema = SwitchDataSourceSchema

export type JuniperSwitchDataSourceSchema = z.infer<typeof JuniperSwitchDataSourceSchema>

export const JuniperSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type JuniperSwitchDataSourceRequestSchema = z.infer<
  typeof JuniperSwitchDataSourceRequestSchema
>

export const MetaEntityTypeSchema = z.enum([
  'Group',
  'BaseSecurityGroup',
  'BaseEvent',
  'BaseVirtualMachine',
  'BaseFirewallRule',
  'BaseIPSet',
  'BaseL2Network',
  'BaseManager',
  'BaseNSXManager',
  'BaseFirewall',
  'BaseService',
  'BaseServiceGroup',
  'BaseVnic',
])

export type MetaEntityTypeSchema = z.infer<typeof MetaEntityTypeSchema>

export const MicroSecGroupSchema = z.object({ entity: ReferenceSchema.exactOptional() })

export type MicroSecGroupSchema = z.infer<typeof MicroSecGroupSchema>

export const NSXControllerDataCollectionSchema = z.object({
  controller_password: z.string().exactOptional(),
  enabled: z.boolean().default(false).exactOptional(),
})

export type NSXControllerDataCollectionSchema = z.infer<typeof NSXControllerDataCollectionSchema>

export const NSXDistributedFirewallSchema = z.intersection(
  BaseFirewallSchema,
  z.object({ vendor_id: z.string().exactOptional() }),
)

export type NSXDistributedFirewallSchema = z.infer<typeof NSXDistributedFirewallSchema>

export const ScopeEnumSchema = z.enum(['UNIVERSAL', 'GLOBAL'])

export type ScopeEnumSchema = z.infer<typeof ScopeEnumSchema>

export const NSXFirewallRuleSchema = z.intersection(
  BaseFirewallRuleSchema,
  z.object({
    direction: FirewallDirectionSchema.exactOptional(),
    logging_enabled: z.boolean().exactOptional(),
    nsx_managers: z.array(ReferenceSchema).exactOptional(),
    scope: ScopeEnumSchema.exactOptional(),
  }),
)

export type NSXFirewallRuleSchema = z.infer<typeof NSXFirewallRuleSchema>

export const NSXIPSetSchema = z.intersection(
  BaseIPSetSchema,
  z.object({
    nsx_managers: z.array(ReferenceSchema).exactOptional(),
    scope: ScopeEnumSchema.exactOptional(),
  }),
)

export type NSXIPSetSchema = z.infer<typeof NSXIPSetSchema>

export const NSXRedirectRuleSchema = z.intersection(
  BaseFirewallRuleSchema,
  z.object({
    direction: FirewallDirectionSchema.exactOptional(),
    logging_enabled: z.boolean().exactOptional(),
    service_profile: z.string().exactOptional(),
  }),
)

export type NSXRedirectRuleSchema = z.infer<typeof NSXRedirectRuleSchema>

export const NSXSecurityGroupSchema = z.intersection(
  BaseSecurityGroupSchema,
  z.object({
    ip_sets: z.array(ReferenceSchema).exactOptional(),
    nsx_managers: z.array(ReferenceSchema).exactOptional(),
    scope: ScopeEnumSchema.exactOptional(),
    security_tags: z.array(ReferenceSchema).exactOptional(),
  }),
)

export type NSXSecurityGroupSchema = z.infer<typeof NSXSecurityGroupSchema>

export const NSXServiceSchema = z.intersection(
  BaseServiceSchema,
  z.object({
    nsx_managers: z.array(ReferenceSchema).exactOptional(),
    scope: ScopeEnumSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type NSXServiceSchema = z.infer<typeof NSXServiceSchema>

export const NSXServiceGroupSchema = z.intersection(
  BaseServiceGroupSchema,
  z.object({
    nsx_managers: z.array(ReferenceSchema).exactOptional(),
    scope: ScopeEnumSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type NSXServiceGroupSchema = z.infer<typeof NSXServiceGroupSchema>

export const NSXVManagerSchema = z.intersection(
  BaseNSXManagerSchema,
  z.object({
    fqdn: z.string().exactOptional(),
    ip_address: IpV4AddressSchema.exactOptional(),
    primary_nsx_manager: ReferenceSchema.exactOptional(),
    role: z.string().exactOptional(),
    version: z.string().exactOptional(),
    vm: ReferenceSchema.exactOptional(),
  }),
)

export type NSXVManagerSchema = z.infer<typeof NSXVManagerSchema>

export const NSXVManagerDataSourceSchema = z.intersection(
  BaseDataSourceSchema,
  z.object({
    central_cli_enabled: z.boolean().default(false).exactOptional(),
    credentials: PasswordCredentialsSchema.exactOptional(),
    ipfix_enabled: z.boolean().default(false).exactOptional(),
    vcenter_id: z
      .string()
      .meta({ description: 'Associated vcenter data source entity Id' })
      .exactOptional(),
  }),
)

export type NSXVManagerDataSourceSchema = z.infer<typeof NSXVManagerDataSourceSchema>

export const NSXVManagerDataSourceRequestSchema = z.intersection(
  BaseDataSourceRequestSchema,
  z.object({
    central_cli_enabled: z.boolean().default(false).exactOptional(),
    credentials: PasswordCredentialsSchema,
    ipfix_enabled: z.boolean().default(false).exactOptional(),
    vcenter_id: z.string().meta({ description: 'Associated vcenter data source entity Id' }),
  }),
)

export type NSXVManagerDataSourceRequestSchema = z.infer<typeof NSXVManagerDataSourceRequestSchema>

export const NameRequestParamSchema = z.object({
  entity_id: z.string().exactOptional(),
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type NameRequestParamSchema = z.infer<typeof NameRequestParamSchema>

export const NamesRequestSchema = z.object({
  entities: z.array(NameRequestParamSchema).exactOptional(),
})

export type NamesRequestSchema = z.infer<typeof NamesRequestSchema>

export const NamesResponseSchema = z.object({ entities: z.array(EntityNameSchema).exactOptional() })

export type NamesResponseSchema = z.infer<typeof NamesResponseSchema>

export const NodeTypeSchema = z.literal('Node')

export type NodeTypeSchema = z.infer<typeof NodeTypeSchema>

export const NodeSchema = z.object({
  entity_type: NodeTypeSchema.exactOptional(),
  id: z.string().exactOptional(),
  ip_address: z.string().exactOptional(),
  name: z.string().exactOptional(),
  node_id: z.string().exactOptional(),
  node_type: z.enum(['PROXY_VM', 'PLATFORM_VM']).exactOptional(),
})

export type NodeSchema = z.infer<typeof NodeSchema>

export const NodeIdSchema = z.object({
  entity_type: NodeTypeSchema.exactOptional(),
  id: z
    .string()
    .meta({ description: 'Entity Identifier', examples: ['1000:104:12213212'] })
    .exactOptional(),
})

export type NodeIdSchema = z.infer<typeof NodeIdSchema>

export const NodeListResultSchema = z.object({
  results: z.array(NodeIdSchema).exactOptional(),
  total_count: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
})

export type NodeListResultSchema = z.infer<typeof NodeListResultSchema>

export const PagedListResponseSchema = z.object({
  cursor: z.string().exactOptional(),
  end_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  results: z.array(EntityIdSchema).exactOptional(),
  start_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  total_count: z.int().exactOptional(),
})

export type PagedListResponseSchema = z.infer<typeof PagedListResponseSchema>

export const PagedListResponseWithTimeSchema = z.object({
  cursor: z
    .string()
    .meta({ examples: ['ML12eu02=='] })
    .exactOptional(),
  end_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1504739809] })
    .exactOptional(),
  results: z.array(EntityIdWithTimeSchema).exactOptional(),
  start_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1504739809] })
    .exactOptional(),
  total_count: z
    .int()
    .meta({ examples: [100] })
    .exactOptional(),
})

export type PagedListResponseWithTimeSchema = z.infer<typeof PagedListResponseWithTimeSchema>

export const PanFirewallDataSourceSchema = SwitchDataSourceSchema

export type PanFirewallDataSourceSchema = z.infer<typeof PanFirewallDataSourceSchema>

export const PanFirewallDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type PanFirewallDataSourceRequestSchema = z.infer<typeof PanFirewallDataSourceRequestSchema>

export const ProblemEventSchema = z.intersection(
  BaseEventSchema,
  z.object({
    event_close_time_epoch_ms: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    severity: z.enum(['CRITICAL', 'MODERATE', 'WARNING', 'INFO']).exactOptional(),
  }),
)

export type ProblemEventSchema = z.infer<typeof ProblemEventSchema>

export const SimplePortRangeSchema = z.object({
  end: z.int32().exactOptional(),
  start: z.int32().exactOptional(),
})

export type SimplePortRangeSchema = z.infer<typeof SimplePortRangeSchema>

export const RecommendedRuleSchema = z.object({
  action: z.enum(['ALLOW', 'DROP']).exactOptional(),
  destinations: z.array(ReferenceSchema).exactOptional(),
  port_ranges: z.array(SimplePortRangeSchema).exactOptional(),
  protocols: z.array(z.string()).exactOptional(),
  sources: z.array(ReferenceSchema).exactOptional(),
})

export type RecommendedRuleSchema = z.infer<typeof RecommendedRuleSchema>

export const TimeRangeSchema = z.object({
  end_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  start_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type TimeRangeSchema = z.infer<typeof TimeRangeSchema>

export const RecommendedRulesSchema = z.object({
  results: z.array(RecommendedRuleSchema).exactOptional(),
  time_range: TimeRangeSchema.exactOptional(),
})

export type RecommendedRulesSchema = z.infer<typeof RecommendedRulesSchema>

export const RecommendedRulesRequestSchema = z
  .object({
    group_1: MicroSecGroupSchema.exactOptional(),
    group_2: MicroSecGroupSchema.exactOptional(),
    time_range: TimeRangeSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        group_1: { entity: { entity_id: '10000:562:1904698621', entity_type: 'Tier' } },
        group_2: { entity: { entity_id: '10000:562:1780351215', entity_type: 'Tier' } },
      },
    ],
  })

export type RecommendedRulesRequestSchema = z.infer<typeof RecommendedRulesRequestSchema>

export const ResourcePoolSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    vcenter_manager: ReferenceSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type ResourcePoolSchema = z.infer<typeof ResourcePoolSchema>

export const SNMP2cConfigSchema = z.object({ community_string: z.string().exactOptional() })

export type SNMP2cConfigSchema = z.infer<typeof SNMP2cConfigSchema>

export const SNMP3ConfigSchema = z.object({
  authentication_password: z.string().exactOptional(),
  authentication_type: z.enum(['NO_AUTH', 'MD5', 'SHA']).exactOptional(),
  context_name: z.string().exactOptional(),
  privacy_password: z.string().exactOptional(),
  privacy_type: z
    .enum(['AES', 'DES', 'AES128', 'AES192', 'AES256', '3DES', 'NO_PRIV'])
    .exactOptional(),
  username: z.string().exactOptional(),
})

export type SNMP3ConfigSchema = z.infer<typeof SNMP3ConfigSchema>

export const SNMPConfigSchema = z.object({
  config_snmp_2c: SNMP2cConfigSchema.exactOptional(),
  config_snmp_3: SNMP3ConfigSchema.exactOptional(),
  snmp_enabled: z.boolean().default(false).exactOptional(),
  snmp_version: z.enum(['v2c', 'v3']).exactOptional(),
})

export type SNMPConfigSchema = z.infer<typeof SNMPConfigSchema>

export const SortByClauseSchema = z.object({
  field: z.string().exactOptional(),
  order: z.enum(['ASC', 'DESC']).exactOptional(),
})

export type SortByClauseSchema = z.infer<typeof SortByClauseSchema>

export const SearchRequestSchema = z.object({
  cursor: z.string().exactOptional(),
  entity_type: AllEntityTypeSchema.exactOptional(),
  filter: z.string().meta({ description: 'query filter' }).exactOptional(),
  size: z.int32().exactOptional(),
  sort_by: SortByClauseSchema.exactOptional(),
  time_range: TimeRangeSchema.exactOptional(),
})

export type SearchRequestSchema = z.infer<typeof SearchRequestSchema>

export const SecurityTagSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    description: z.string().exactOptional(),
    direct_security_groups: z.array(ReferenceSchema).exactOptional(),
    nsx_manager: ReferenceSchema.exactOptional(),
    security_groups: z.array(ReferenceSchema).exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type SecurityTagSchema = z.infer<typeof SecurityTagSchema>

export const SimpleListResponseSchema = z.object({
  results: z.array(EntityIdSchema).exactOptional(),
  total_count: z.int().exactOptional(),
})

export type SimpleListResponseSchema = z.infer<typeof SimpleListResponseSchema>

export const TierSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    application: ReferenceSchema.exactOptional(),
    group_membership_criteria: z.array(GroupMembershipCriteriaSchema).exactOptional(),
  }),
)

export type TierSchema = z.infer<typeof TierSchema>

export const TierListResponseSchema = z.object({ results: z.array(TierSchema).exactOptional() })

export type TierListResponseSchema = z.infer<typeof TierListResponseSchema>

export const TierRequestSchema = z
  .object({
    group_membership_criteria: z.array(GroupMembershipCriteriaSchema).exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        group_membership_criteria: [
          {
            membership_type: 'SearchMembershipCriteria',
            search_membership_criteria: {
              entity_type: 'VirtualMachine',
              filter: "security_groups.entity_id = '18230:82:604573173'",
            },
          },
        ],
        name: 'tier-1',
      },
    ],
  })

export type TierRequestSchema = z.infer<typeof TierRequestSchema>

export const TokenSchema = z.object({
  expiry: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'expiry epoch time in secs.' })
    .exactOptional(),
  token: z.string().exactOptional(),
})

export type TokenSchema = z.infer<typeof TokenSchema>

export const UCSManagerDataSourceSchema = SwitchDataSourceSchema

export type UCSManagerDataSourceSchema = z.infer<typeof UCSManagerDataSourceSchema>

export const UCSManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type UCSManagerDataSourceRequestSchema = z.infer<typeof UCSManagerDataSourceRequestSchema>

export const UserCredentialSchema = z.object({
  domain: DomainSchema.exactOptional(),
  password: z
    .string()
    .meta({ examples: ['password'] })
    .exactOptional(),
  username: z
    .string()
    .meta({ examples: ['admin@vrni.com'] })
    .exactOptional(),
})

export type UserCredentialSchema = z.infer<typeof UserCredentialSchema>

export const VCDatacenterSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    vcenter_manager: ReferenceSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type VCDatacenterSchema = z.infer<typeof VCDatacenterSchema>

export const VCenterDataSourceSchema = z
  .intersection(
    BaseDataSourceSchema,
    z.object({ credentials: PasswordCredentialsSchema.exactOptional() }),
  )
  .meta({
    examples: [
      {
        credentials: { password: 'thePassword', username: 'admin@vsphere.local' },
        enabled: true,
        entity_type: 'VCenterDataSource',
        fqdn: 'go.vc.org',
        id: '1000:33:12890123',
        ip: '192.168.10.1',
        nickname: 'vc1',
        notes: 'VC 1',
        proxy_id: '1000:104:12313412',
      },
    ],
  })

export type VCenterDataSourceSchema = z.infer<typeof VCenterDataSourceSchema>

export const VCenterDataSourceRequestSchema = z.intersection(
  BaseDataSourceRequestSchema,
  z.object({ credentials: PasswordCredentialsSchema.exactOptional() }),
)

export type VCenterDataSourceRequestSchema = z.infer<typeof VCenterDataSourceRequestSchema>

export const VCenterManagerSchema = z.intersection(
  BaseManagerSchema,
  z.object({
    fqdn: z.string().exactOptional(),
    ip_address: IpV4AddressSchema.exactOptional(),
    nsx_manager: ReferenceSchema.exactOptional(),
    vm: ReferenceSchema.exactOptional(),
  }),
)

export type VCenterManagerSchema = z.infer<typeof VCenterManagerSchema>

export const VPCSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    cidr_block: IpV4AddressSchema.exactOptional(),
    default_vpc: z.boolean().exactOptional(),
    last_synched_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    region: z.string().exactOptional(),
    state: z.string().exactOptional(),
    vendor_id: z.string().exactOptional(),
  }),
)

export type VPCSchema = z.infer<typeof VPCSchema>

export const VersionResponseSchema = z.object({ api_version: z.string().exactOptional() })

export type VersionResponseSchema = z.infer<typeof VersionResponseSchema>

export const VirtualMachineSchema = z.intersection(
  BaseVirtualMachineSchema,
  z.object({
    applied_to_destination_rules: z.array(RuleSetSchema).exactOptional(),
    applied_to_source_rules: z.array(RuleSetSchema).exactOptional(),
    cluster: ReferenceSchema.exactOptional(),
    datacenter: ReferenceSchema.exactOptional(),
    datastores: z.array(ReferenceSchema).exactOptional(),
    destination_inversion_rules: z.array(RuleSetSchema).exactOptional(),
    folders: z.array(ReferenceSchema).exactOptional(),
    host: ReferenceSchema.exactOptional(),
    layer2_networks: z.array(ReferenceSchema).exactOptional(),
    nsx_manager: ReferenceSchema.exactOptional(),
    resource_pool: ReferenceSchema.exactOptional(),
    security_tags: z.array(ReferenceSchema).exactOptional(),
    source_inversion_rules: z.array(RuleSetSchema).exactOptional(),
    vcenter_manager: ReferenceSchema.exactOptional(),
    vendor_id: z.string().exactOptional(),
    vlans: z.array(VlanSchema).exactOptional(),
  }),
)

export type VirtualMachineSchema = z.infer<typeof VirtualMachineSchema>

export const VlanL2NetworkSchema = z.intersection(
  BaseL2NetworkSchema,
  z.object({
    distributed_virtual_portgroups: z.array(ReferenceSchema).exactOptional(),
    distributed_virtual_switches: z.array(ReferenceSchema).exactOptional(),
    vlan_id: z.string().exactOptional(),
  }),
)

export type VlanL2NetworkSchema = z.infer<typeof VlanL2NetworkSchema>

export const VmknicSchema = z.intersection(
  BaseEntitySchema,
  z.object({
    host: ReferenceSchema.exactOptional(),
    ip_addresses: z.array(IpV4AddressSchema).exactOptional(),
    layer2_network: ReferenceSchema.exactOptional(),
    vlan: VlanSchema.exactOptional(),
  }),
)

export type VmknicSchema = z.infer<typeof VmknicSchema>

export const VnicSchema = BaseVnicSchema

export type VnicSchema = z.infer<typeof VnicSchema>

export const VxlanLayer2NetworkSchema = z.intersection(
  BaseL2NetworkSchema,
  z.object({
    nsx_managers: z.array(ReferenceSchema).exactOptional(),
    scope: ScopeEnumSchema.exactOptional(),
    segment_id: z.int32().exactOptional(),
    vteps: z.array(ReferenceSchema).exactOptional(),
  }),
)

export type VxlanLayer2NetworkSchema = z.infer<typeof VxlanLayer2NetworkSchema>
