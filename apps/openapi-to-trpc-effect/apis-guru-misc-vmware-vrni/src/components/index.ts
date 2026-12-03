import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'

export const AllEntityTypeSchema = Schema.Literals([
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

export type AllEntityTypeSchema = Schema.Schema.Type<typeof AllEntityTypeSchema>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  message: Schema.optionalKey(Schema.String),
  target: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ErrorDetailSchema = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ApiErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  details: Schema.optionalKey(Schema.Array(ErrorDetailSchema)),
  message: Schema.optionalKey(Schema.String),
})

export type ApiErrorSchema = Schema.Schema.Type<typeof ApiErrorSchema>

export const EntityTypeSchema = Schema.Literals([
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

export type EntityTypeSchema = Schema.Schema.Type<typeof EntityTypeSchema>

export const BaseEntitySchema = Schema.Struct({
  entity_id: Schema.optionalKey(Schema.String),
  entity_type: Schema.optionalKey(EntityTypeSchema),
  name: Schema.optionalKey(Schema.String),
})

export type BaseEntitySchema = Schema.Schema.Type<typeof BaseEntitySchema>

export const ApplicationSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    create_time: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    created_by: Schema.optionalKey(Schema.String),
    last_modified_by: Schema.optionalKey(Schema.String),
    last_modified_time: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ApplicationSchema = Schema.Schema.Type<typeof ApplicationSchema>

export const ApplicationRequestSchema = Schema.Struct({ name: Schema.optionalKey(Schema.String) })

export type ApplicationRequestSchema = Schema.Schema.Type<typeof ApplicationRequestSchema>

export const DataSourceTypeSchema = Schema.Literals([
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

export type DataSourceTypeSchema = Schema.Schema.Type<typeof DataSourceTypeSchema>

export const BaseDataSourceSchema = Schema.Struct({
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  entity_id: Schema.optionalKey(Schema.String),
  entity_type: Schema.optionalKey(DataSourceTypeSchema),
  fqdn: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['your.domain.com'] })),
  ip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['192.168.10.1'] })),
  nickname: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['vc1'] })),
  notes: Schema.optionalKey(Schema.String),
  proxy_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'proxy vm which should register this vcenter',
      jsonSchemaExamples: ['1000:104:12313412'],
    }),
  ),
})

export type BaseDataSourceSchema = Schema.Schema.Type<typeof BaseDataSourceSchema>

export const PasswordCredentialsSchema = Schema.Struct({
  password: Schema.String,
  username: Schema.String,
})

export type PasswordCredentialsSchema = Schema.Schema.Type<typeof PasswordCredentialsSchema>

export const SwitchDataSourceSchema = (() => {
  const M0 = BaseDataSourceSchema
  const M1 = Schema.Struct({ credentials: Schema.optionalKey(PasswordCredentialsSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SwitchDataSourceSchema = Schema.Schema.Type<typeof SwitchDataSourceSchema>

export const AristaSwitchDataSourceSchema = SwitchDataSourceSchema

export type AristaSwitchDataSourceSchema = Schema.Schema.Type<typeof AristaSwitchDataSourceSchema>

export const BaseDataSourceRequestSchema = Schema.Struct({
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  fqdn: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['your.domain.com'] })),
  ip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['192.168.10.1'] })),
  nickname: Schema.String.annotate({ jsonSchemaExamples: ['vc1'] }),
  notes: Schema.optionalKey(Schema.String),
  proxy_id: Schema.String.annotate({
    description: 'proxy vm which should register this vcenter',
    jsonSchemaExamples: ['1000:104:12313412'],
  }),
})

export type BaseDataSourceRequestSchema = Schema.Schema.Type<typeof BaseDataSourceRequestSchema>

export const SwitchDataSourceRequestSchema = (() => {
  const M0 = BaseDataSourceRequestSchema
  const M1 = Schema.Struct({ credentials: Schema.optionalKey(PasswordCredentialsSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SwitchDataSourceRequestSchema = Schema.Schema.Type<typeof SwitchDataSourceRequestSchema>

export const AristaSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type AristaSwitchDataSourceRequestSchema = Schema.Schema.Type<
  typeof AristaSwitchDataSourceRequestSchema
>

export const ReferenceSchema = Schema.Struct({
  entity_id: Schema.optionalKey(Schema.String),
  entity_type: Schema.optionalKey(EntityTypeSchema),
})

export type ReferenceSchema = Schema.Schema.Type<typeof ReferenceSchema>

export const BaseEventSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    admin_state: Schema.optionalKey(Schema.Literals(['ENABLED', 'DISABLED'])),
    anchor_entities: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    archived: Schema.optionalKey(Schema.Boolean),
    event_tags: Schema.optionalKey(Schema.Array(Schema.String)),
    event_time_epoch_ms: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    message: Schema.optionalKey(Schema.String),
    related_entities: Schema.optionalKey(Schema.Array(ReferenceSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BaseEventSchema = Schema.Schema.Type<typeof BaseEventSchema>

export const RuleSetSchema = Schema.Struct({
  firewall: Schema.optionalKey(ReferenceSchema),
  rule_set_type: Schema.optionalKey(
    Schema.Literals(['NSX_STANDARD', 'NSX_REDIRECT', 'AWS_STANDARD']),
  ),
  rules: Schema.optionalKey(Schema.Array(ReferenceSchema)),
})

export type RuleSetSchema = Schema.Schema.Type<typeof RuleSetSchema>

export const BaseFirewallSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    exclusions: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    firewall_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BaseFirewallSchema = Schema.Schema.Type<typeof BaseFirewallSchema>

export const FirewallActionSchema = Schema.Literals([
  'ALLOW',
  'ACCEPT',
  'DENY',
  'DROP',
  'REJECT',
  'REDIRECT',
  'DO_NOT_REDIRECT',
])

export type FirewallActionSchema = Schema.Schema.Type<typeof FirewallActionSchema>

export const PortRangeSchema = Schema.Struct({
  display: Schema.optionalKey(Schema.String),
  end: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  iana_name: Schema.optionalKey(Schema.String),
  iana_port_display: Schema.optionalKey(Schema.String),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PortRangeSchema = Schema.Schema.Type<typeof PortRangeSchema>

export const BaseFirewallRuleSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    action: Schema.optionalKey(FirewallActionSchema),
    destination_any: Schema.optionalKey(Schema.Boolean),
    destination_inversion: Schema.optionalKey(Schema.Boolean),
    destinations: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    disabled: Schema.optionalKey(Schema.Boolean),
    port_ranges: Schema.optionalKey(Schema.Array(PortRangeSchema)),
    rule_id: Schema.optionalKey(Schema.String),
    section_id: Schema.optionalKey(Schema.String),
    section_name: Schema.optionalKey(Schema.String),
    sequence_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    service_any: Schema.optionalKey(Schema.Boolean),
    services: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    source_any: Schema.optionalKey(Schema.Boolean),
    source_inversion: Schema.optionalKey(Schema.Boolean),
    sources: Schema.optionalKey(Schema.Array(ReferenceSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BaseFirewallRuleSchema = Schema.Schema.Type<typeof BaseFirewallRuleSchema>

export const IpV4AddressSchema = Schema.Struct({
  ip_address: Schema.optionalKey(Schema.String),
  netmask: Schema.optionalKey(Schema.String),
  network_address: Schema.optionalKey(Schema.String),
})

export type IpV4AddressSchema = Schema.Schema.Type<typeof IpV4AddressSchema>

export const IpNumericRangeSchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  start: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type IpNumericRangeSchema = Schema.Schema.Type<typeof IpNumericRangeSchema>

export const IpAddressRangeSchema = Schema.Struct({
  end_ip: Schema.optionalKey(Schema.String),
  start_ip: Schema.optionalKey(Schema.String),
})

export type IpAddressRangeSchema = Schema.Schema.Type<typeof IpAddressRangeSchema>

export const BaseIPSetSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    direct_destination_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    direct_source_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    indirect_destination_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    indirect_source_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    ip_addresses: Schema.optionalKey(Schema.Array(IpV4AddressSchema)),
    ip_numeric_ranges: Schema.optionalKey(Schema.Array(IpNumericRangeSchema)),
    ip_ranges: Schema.optionalKey(Schema.Array(IpAddressRangeSchema)),
    parent_security_groups: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    translated_vm_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    vendor: Schema.optionalKey(Schema.String),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BaseIPSetSchema = Schema.Schema.Type<typeof BaseIPSetSchema>

export const BaseL2NetworkSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    gateways: Schema.optionalKey(Schema.Array(Schema.String)),
    network_addresses: Schema.optionalKey(Schema.Array(Schema.String)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BaseL2NetworkSchema = Schema.Schema.Type<typeof BaseL2NetworkSchema>

export const BaseManagerSchema = BaseEntitySchema

export type BaseManagerSchema = Schema.Schema.Type<typeof BaseManagerSchema>

export const BaseNSXManagerSchema = BaseManagerSchema

export type BaseNSXManagerSchema = Schema.Schema.Type<typeof BaseNSXManagerSchema>

export const GroupSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({ members: Schema.optionalKey(Schema.Array(ReferenceSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GroupSchema = Schema.Schema.Type<typeof GroupSchema>

export const BaseSecurityGroupSchema = (() => {
  const M0 = GroupSchema
  const M1 = Schema.Struct({
    direct_destination_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    direct_members: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    direct_source_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    excluded_members: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    indirect_destination_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    indirect_source_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    members: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    parents: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    translated_vm_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BaseSecurityGroupSchema = Schema.Schema.Type<typeof BaseSecurityGroupSchema>

export const BaseServiceSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    port_ranges: Schema.optionalKey(Schema.Array(PortRangeSchema)),
    protocol: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BaseServiceSchema = Schema.Schema.Type<typeof BaseServiceSchema>

export const BaseServiceGroupSchema = GroupSchema

export type BaseServiceGroupSchema = Schema.Schema.Type<typeof BaseServiceGroupSchema>

export const BaseVirtualMachineSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    default_gateway: Schema.optionalKey(Schema.String),
    destination_firewall_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    ip_addresses: Schema.optionalKey(Schema.Array(IpV4AddressSchema)),
    ip_sets: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    security_groups: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    source_firewall_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    vnics: Schema.optionalKey(Schema.Array(ReferenceSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BaseVirtualMachineSchema = Schema.Schema.Type<typeof BaseVirtualMachineSchema>

export const VlanSchema = Schema.Struct({
  begin: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  end: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type VlanSchema = Schema.Schema.Type<typeof VlanSchema>

export const BaseVnicSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    ip_addresses: Schema.optionalKey(Schema.Array(IpV4AddressSchema)),
    layer2_network: Schema.optionalKey(ReferenceSchema),
    vlan: Schema.optionalKey(VlanSchema),
    vm: Schema.optionalKey(ReferenceSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BaseVnicSchema = Schema.Schema.Type<typeof BaseVnicSchema>

export const BrocadeSwitchDataSourceSchema = SwitchDataSourceSchema

export type BrocadeSwitchDataSourceSchema = Schema.Schema.Type<typeof BrocadeSwitchDataSourceSchema>

export const BrocadeSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type BrocadeSwitchDataSourceRequestSchema = Schema.Schema.Type<
  typeof BrocadeSwitchDataSourceRequestSchema
>

export const CheckpointFirewallDataSourceSchema = SwitchDataSourceSchema

export type CheckpointFirewallDataSourceSchema = Schema.Schema.Type<
  typeof CheckpointFirewallDataSourceSchema
>

export const CheckpointFirewallDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type CheckpointFirewallDataSourceRequestSchema = Schema.Schema.Type<
  typeof CheckpointFirewallDataSourceRequestSchema
>

export const CiscoSwitchTypeSchema = Schema.Literals([
  'CATALYST_3000',
  'CATALYST_4500',
  'CATALYST_6500',
  'NEXUS_5K',
  'NEXUS_7K',
  'NEXUS_9K',
])

export type CiscoSwitchTypeSchema = Schema.Schema.Type<typeof CiscoSwitchTypeSchema>

export const CiscoSwitchDataSourceSchema = (() => {
  const M0 = SwitchDataSourceSchema
  const M1 = Schema.Struct({ switch_type: Schema.optionalKey(CiscoSwitchTypeSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CiscoSwitchDataSourceSchema = Schema.Schema.Type<typeof CiscoSwitchDataSourceSchema>

export const CiscoSwitchDataSourceRequestSchema = (() => {
  const M0 = SwitchDataSourceRequestSchema
  const M1 = Schema.Struct({ switch_type: Schema.optionalKey(CiscoSwitchTypeSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CiscoSwitchDataSourceRequestSchema = Schema.Schema.Type<
  typeof CiscoSwitchDataSourceRequestSchema
>

export const ClusterSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    nsx_manager: Schema.optionalKey(ReferenceSchema),
    num_cpu_cores: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    num_datastores: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    num_hosts: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    total_cpus: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    total_memory: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    vcenter_manager: Schema.optionalKey(ReferenceSchema),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClusterSchema = Schema.Schema.Type<typeof ClusterSchema>

export const DataSourceEntityIdSchema = Schema.Struct({
  entity_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Entity Identifier',
      jsonSchemaExamples: ['1000:104:12213212'],
    }),
  ),
  entity_type: Schema.optionalKey(DataSourceTypeSchema),
})

export type DataSourceEntityIdSchema = Schema.Schema.Type<typeof DataSourceEntityIdSchema>

export const DataSourceListResponseSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(DataSourceEntityIdSchema)),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
})

export type DataSourceListResponseSchema = Schema.Schema.Type<typeof DataSourceListResponseSchema>

export const DatasourceHealthSchema = Schema.Struct({
  health_error_code: Schema.optionalKey(Schema.String),
  health_message: Schema.optionalKey(Schema.String),
  health_status: Schema.optionalKey(
    Schema.Literals(['HEALTHY', 'HEALTHY_WITH_WARNINGS', 'UNHEALTHY']),
  ),
}).annotate({ description: 'Datasource Health state' })

export type DatasourceHealthSchema = Schema.Schema.Type<typeof DatasourceHealthSchema>

export const DatastoreSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    vcenter_manager: Schema.optionalKey(ReferenceSchema),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DatastoreSchema = Schema.Schema.Type<typeof DatastoreSchema>

export const DellSwitchTypeSchema = Schema.Literals([
  'FORCE_10_MXL_10',
  'POWERCONNECT_8024',
  'S4048',
  'Z9100',
  'S6000',
])

export type DellSwitchTypeSchema = Schema.Schema.Type<typeof DellSwitchTypeSchema>

export const DellSwitchDataSourceSchema = (() => {
  const M0 = SwitchDataSourceSchema
  const M1 = Schema.Struct({ switch_type: Schema.optionalKey(DellSwitchTypeSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DellSwitchDataSourceSchema = Schema.Schema.Type<typeof DellSwitchDataSourceSchema>

export const DellSwitchDataSourceRequestSchema = (() => {
  const M0 = SwitchDataSourceRequestSchema
  const M1 = Schema.Struct({ switch_type: Schema.optionalKey(DellSwitchTypeSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DellSwitchDataSourceRequestSchema = Schema.Schema.Type<
  typeof DellSwitchDataSourceRequestSchema
>

export const DistributedVirtualPortgroupSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    distributed_virtual_switch: Schema.optionalKey(ReferenceSchema),
    vcenter_manager: Schema.optionalKey(ReferenceSchema),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DistributedVirtualPortgroupSchema = Schema.Schema.Type<
  typeof DistributedVirtualPortgroupSchema
>

export const DistributedVirtualSwitchSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    hosts: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    vcenter_manager: Schema.optionalKey(ReferenceSchema),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DistributedVirtualSwitchSchema = Schema.Schema.Type<
  typeof DistributedVirtualSwitchSchema
>

export const DomainSchema = Schema.Struct({
  domain_type: Schema.optionalKey(
    Schema.Literals(['LDAP', 'LOCAL']).annotate({ jsonSchemaExamples: ['LDAP'] }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'domain value, not required for LOCAL domain',
      jsonSchemaExamples: ['example.com'],
    }),
  ),
})

export type DomainSchema = Schema.Schema.Type<typeof DomainSchema>

export const EC2FirewallSchema = BaseFirewallSchema

export type EC2FirewallSchema = Schema.Schema.Type<typeof EC2FirewallSchema>

export const EC2FirewallDirectionSchema = Schema.Literals(['INBOUND', 'OUTBOUND'])

export type EC2FirewallDirectionSchema = Schema.Schema.Type<typeof EC2FirewallDirectionSchema>

export const EC2IPSetSchema = BaseIPSetSchema

export type EC2IPSetSchema = Schema.Schema.Type<typeof EC2IPSetSchema>

export const EC2InstanceSchema = (() => {
  const M0 = BaseVirtualMachineSchema
  const M1 = Schema.Struct({
    region: Schema.optionalKey(Schema.String),
    vpc: Schema.optionalKey(ReferenceSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EC2InstanceSchema = Schema.Schema.Type<typeof EC2InstanceSchema>

export const EC2NetworkInterfaceSchema = BaseVnicSchema

export type EC2NetworkInterfaceSchema = Schema.Schema.Type<typeof EC2NetworkInterfaceSchema>

export const EC2SGFirewallRuleSchema = (() => {
  const M0 = BaseFirewallRuleSchema
  const M1 = Schema.Struct({
    direction: Schema.optionalKey(EC2FirewallDirectionSchema),
    owner_security_group: Schema.optionalKey(ReferenceSchema),
    vpc: Schema.optionalKey(ReferenceSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EC2SGFirewallRuleSchema = Schema.Schema.Type<typeof EC2SGFirewallRuleSchema>

export const EC2SecurityGroupSchema = (() => {
  const M0 = BaseSecurityGroupSchema
  const M1 = Schema.Struct({
    region: Schema.optionalKey(Schema.String),
    vpc: Schema.optionalKey(ReferenceSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EC2SecurityGroupSchema = Schema.Schema.Type<typeof EC2SecurityGroupSchema>

export const EC2ServiceSchema = BaseServiceSchema

export type EC2ServiceSchema = Schema.Schema.Type<typeof EC2ServiceSchema>

export const EntityIdSchema = Schema.Struct({
  entity_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Entity Identifier',
      jsonSchemaExamples: ['1000:104:12213212'],
    }),
  ),
  entity_type: Schema.optionalKey(EntityTypeSchema),
})

export type EntityIdSchema = Schema.Schema.Type<typeof EntityIdSchema>

export const EntityIdWithTimeSchema = Schema.Struct({
  entity_id: Schema.optionalKey(Schema.String.annotate({ description: 'Entity Identifier' })),
  entity_type: Schema.optionalKey(EntityTypeSchema),
  time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type EntityIdWithTimeSchema = Schema.Schema.Type<typeof EntityIdWithTimeSchema>

export const EntityNameSchema = (() => {
  const M0 = EntityIdWithTimeSchema
  const M1 = Schema.Struct({ name: Schema.optionalKey(Schema.String) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EntityNameSchema = Schema.Schema.Type<typeof EntityNameSchema>

export const FirewallDirectionSchema = Schema.Literals(['IN', 'OUT', 'INOUT'])

export type FirewallDirectionSchema = Schema.Schema.Type<typeof FirewallDirectionSchema>

export const FlowTagSchema = Schema.Literals([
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

export type FlowTagSchema = Schema.Schema.Type<typeof FlowTagSchema>

export const ProtocolSchema = Schema.Literals(['TCP', 'UDP', 'OTHER'])

export type ProtocolSchema = Schema.Schema.Type<typeof ProtocolSchema>

export const FlowTrafficTypeSchema = Schema.Literals(['INTERNET_TRAFFIC', 'EAST_WEST_TRAFFIC'])

export type FlowTrafficTypeSchema = Schema.Schema.Type<typeof FlowTrafficTypeSchema>

export const FlowSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    destination_cluster: Schema.optionalKey(ReferenceSchema),
    destination_datacenter: Schema.optionalKey(ReferenceSchema),
    destination_folders: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    destination_host: Schema.optionalKey(ReferenceSchema),
    destination_ip: Schema.optionalKey(IpV4AddressSchema),
    destination_ip_sets: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    destination_l2_network: Schema.optionalKey(ReferenceSchema),
    destination_resource_pool: Schema.optionalKey(ReferenceSchema),
    destination_security_groups: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    destination_security_tags: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    destination_vm: Schema.optionalKey(ReferenceSchema),
    destination_vm_tags: Schema.optionalKey(Schema.Array(Schema.String)),
    destination_vnic: Schema.optionalKey(ReferenceSchema),
    destination_vpc: Schema.optionalKey(ReferenceSchema),
    firewall_action: Schema.optionalKey(FirewallActionSchema),
    flow_tag: Schema.optionalKey(Schema.Array(FlowTagSchema)),
    port: Schema.optionalKey(PortRangeSchema),
    protocol: Schema.optionalKey(ProtocolSchema),
    source_cluster: Schema.optionalKey(ReferenceSchema),
    source_datacenter: Schema.optionalKey(ReferenceSchema),
    source_folders: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    source_host: Schema.optionalKey(ReferenceSchema),
    source_ip: Schema.optionalKey(IpV4AddressSchema),
    source_ip_sets: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    source_l2_network: Schema.optionalKey(ReferenceSchema),
    source_resource_pool: Schema.optionalKey(ReferenceSchema),
    source_security_groups: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    source_security_tags: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    source_vm: Schema.optionalKey(ReferenceSchema),
    source_vm_tags: Schema.optionalKey(Schema.Array(Schema.String)),
    source_vnic: Schema.optionalKey(ReferenceSchema),
    source_vpc: Schema.optionalKey(ReferenceSchema),
    traffic_type: Schema.optionalKey(FlowTrafficTypeSchema),
    within_host: Schema.optionalKey(Schema.Boolean),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type FlowSchema = Schema.Schema.Type<typeof FlowSchema>

export const FolderSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    vcenter_manager: Schema.optionalKey(ReferenceSchema),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type FolderSchema = Schema.Schema.Type<typeof FolderSchema>

export const IpAddressMembershipCriteriaSchema = Schema.Struct({
  ip_addresses: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ description: 'Ip Address membership definition' })

export type IpAddressMembershipCriteriaSchema = Schema.Schema.Type<
  typeof IpAddressMembershipCriteriaSchema
>

export const SearchMembershipCriteriaSchema = Schema.Struct({
  entity_type: Schema.optionalKey(AllEntityTypeSchema),
  filter: Schema.optionalKey(
    Schema.String.annotate({ description: 'As defined in search end point' }),
  ),
})

export type SearchMembershipCriteriaSchema = Schema.Schema.Type<
  typeof SearchMembershipCriteriaSchema
>

export const GroupMembershipCriteriaSchema = Schema.Struct({
  ip_address_membership_criteria: Schema.optionalKey(IpAddressMembershipCriteriaSchema),
  membership_type: Schema.optionalKey(
    Schema.Literals(['SearchMembershipCriteria', 'IPAddressMembershipCriteria']),
  ),
  search_membership_criteria: Schema.optionalKey(SearchMembershipCriteriaSchema),
}).annotate({ description: 'EntityType currently restricted to VirtualMachine' })

export type GroupMembershipCriteriaSchema = Schema.Schema.Type<typeof GroupMembershipCriteriaSchema>

export const HPOneViewManagerDataSourceSchema = SwitchDataSourceSchema

export type HPOneViewManagerDataSourceSchema = Schema.Schema.Type<
  typeof HPOneViewManagerDataSourceSchema
>

export const HPOneViewManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type HPOneViewManagerDataSourceRequestSchema = Schema.Schema.Type<
  typeof HPOneViewManagerDataSourceRequestSchema
>

export const HPVCManagerDataSourceSchema = SwitchDataSourceSchema

export type HPVCManagerDataSourceSchema = Schema.Schema.Type<typeof HPVCManagerDataSourceSchema>

export const HPVCManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type HPVCManagerDataSourceRequestSchema = Schema.Schema.Type<
  typeof HPVCManagerDataSourceRequestSchema
>

export const HostSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    cluster: Schema.optionalKey(ReferenceSchema),
    connection_state: Schema.optionalKey(Schema.String),
    datastores: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    maintenance_mode: Schema.optionalKey(Schema.String),
    nsx_manager: Schema.optionalKey(ReferenceSchema),
    service_tag: Schema.optionalKey(Schema.String),
    vcenter_manager: Schema.optionalKey(ReferenceSchema),
    vendor_id: Schema.optionalKey(Schema.String),
    vm_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    vmknics: Schema.optionalKey(Schema.Array(ReferenceSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type HostSchema = Schema.Schema.Type<typeof HostSchema>

export const JuniperSwitchDataSourceSchema = SwitchDataSourceSchema

export type JuniperSwitchDataSourceSchema = Schema.Schema.Type<typeof JuniperSwitchDataSourceSchema>

export const JuniperSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type JuniperSwitchDataSourceRequestSchema = Schema.Schema.Type<
  typeof JuniperSwitchDataSourceRequestSchema
>

export const MetaEntityTypeSchema = Schema.Literals([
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

export type MetaEntityTypeSchema = Schema.Schema.Type<typeof MetaEntityTypeSchema>

export const MicroSecGroupSchema = Schema.Struct({ entity: Schema.optionalKey(ReferenceSchema) })

export type MicroSecGroupSchema = Schema.Schema.Type<typeof MicroSecGroupSchema>

export const NSXControllerDataCollectionSchema = Schema.Struct({
  controller_password: Schema.optionalKey(Schema.String),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type NSXControllerDataCollectionSchema = Schema.Schema.Type<
  typeof NSXControllerDataCollectionSchema
>

export const NSXDistributedFirewallSchema = (() => {
  const M0 = BaseFirewallSchema
  const M1 = Schema.Struct({ vendor_id: Schema.optionalKey(Schema.String) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NSXDistributedFirewallSchema = Schema.Schema.Type<typeof NSXDistributedFirewallSchema>

export const ScopeEnumSchema = Schema.Literals(['UNIVERSAL', 'GLOBAL'])

export type ScopeEnumSchema = Schema.Schema.Type<typeof ScopeEnumSchema>

export const NSXFirewallRuleSchema = (() => {
  const M0 = BaseFirewallRuleSchema
  const M1 = Schema.Struct({
    direction: Schema.optionalKey(FirewallDirectionSchema),
    logging_enabled: Schema.optionalKey(Schema.Boolean),
    nsx_managers: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    scope: Schema.optionalKey(ScopeEnumSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NSXFirewallRuleSchema = Schema.Schema.Type<typeof NSXFirewallRuleSchema>

export const NSXIPSetSchema = (() => {
  const M0 = BaseIPSetSchema
  const M1 = Schema.Struct({
    nsx_managers: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    scope: Schema.optionalKey(ScopeEnumSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NSXIPSetSchema = Schema.Schema.Type<typeof NSXIPSetSchema>

export const NSXRedirectRuleSchema = (() => {
  const M0 = BaseFirewallRuleSchema
  const M1 = Schema.Struct({
    direction: Schema.optionalKey(FirewallDirectionSchema),
    logging_enabled: Schema.optionalKey(Schema.Boolean),
    service_profile: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NSXRedirectRuleSchema = Schema.Schema.Type<typeof NSXRedirectRuleSchema>

export const NSXSecurityGroupSchema = (() => {
  const M0 = BaseSecurityGroupSchema
  const M1 = Schema.Struct({
    ip_sets: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    nsx_managers: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    scope: Schema.optionalKey(ScopeEnumSchema),
    security_tags: Schema.optionalKey(Schema.Array(ReferenceSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NSXSecurityGroupSchema = Schema.Schema.Type<typeof NSXSecurityGroupSchema>

export const NSXServiceSchema = (() => {
  const M0 = BaseServiceSchema
  const M1 = Schema.Struct({
    nsx_managers: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    scope: Schema.optionalKey(ScopeEnumSchema),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NSXServiceSchema = Schema.Schema.Type<typeof NSXServiceSchema>

export const NSXServiceGroupSchema = (() => {
  const M0 = BaseServiceGroupSchema
  const M1 = Schema.Struct({
    nsx_managers: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    scope: Schema.optionalKey(ScopeEnumSchema),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NSXServiceGroupSchema = Schema.Schema.Type<typeof NSXServiceGroupSchema>

export const NSXVManagerSchema = (() => {
  const M0 = BaseNSXManagerSchema
  const M1 = Schema.Struct({
    fqdn: Schema.optionalKey(Schema.String),
    ip_address: Schema.optionalKey(IpV4AddressSchema),
    primary_nsx_manager: Schema.optionalKey(ReferenceSchema),
    role: Schema.optionalKey(Schema.String),
    version: Schema.optionalKey(Schema.String),
    vm: Schema.optionalKey(ReferenceSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NSXVManagerSchema = Schema.Schema.Type<typeof NSXVManagerSchema>

export const NSXVManagerDataSourceSchema = (() => {
  const M0 = BaseDataSourceSchema
  const M1 = Schema.Struct({
    central_cli_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    credentials: Schema.optionalKey(PasswordCredentialsSchema),
    ipfix_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    vcenter_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Associated vcenter data source entity Id' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NSXVManagerDataSourceSchema = Schema.Schema.Type<typeof NSXVManagerDataSourceSchema>

export const NSXVManagerDataSourceRequestSchema = (() => {
  const M0 = BaseDataSourceRequestSchema
  const M1 = Schema.Struct({
    central_cli_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    credentials: PasswordCredentialsSchema,
    ipfix_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    vcenter_id: Schema.String.annotate({ description: 'Associated vcenter data source entity Id' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NSXVManagerDataSourceRequestSchema = Schema.Schema.Type<
  typeof NSXVManagerDataSourceRequestSchema
>

export const NameRequestParamSchema = Schema.Struct({
  entity_id: Schema.optionalKey(Schema.String),
  time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type NameRequestParamSchema = Schema.Schema.Type<typeof NameRequestParamSchema>

export const NamesRequestSchema = Schema.Struct({
  entities: Schema.optionalKey(Schema.Array(NameRequestParamSchema)),
})

export type NamesRequestSchema = Schema.Schema.Type<typeof NamesRequestSchema>

export const NamesResponseSchema = Schema.Struct({
  entities: Schema.optionalKey(Schema.Array(EntityNameSchema)),
})

export type NamesResponseSchema = Schema.Schema.Type<typeof NamesResponseSchema>

export const NodeTypeSchema = Schema.Literal('Node')

export type NodeTypeSchema = Schema.Schema.Type<typeof NodeTypeSchema>

export const NodeSchema = Schema.Struct({
  entity_type: Schema.optionalKey(NodeTypeSchema),
  id: Schema.optionalKey(Schema.String),
  ip_address: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  node_id: Schema.optionalKey(Schema.String),
  node_type: Schema.optionalKey(Schema.Literals(['PROXY_VM', 'PLATFORM_VM'])),
})

export type NodeSchema = Schema.Schema.Type<typeof NodeSchema>

export const NodeIdSchema = Schema.Struct({
  entity_type: Schema.optionalKey(NodeTypeSchema),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Entity Identifier',
      jsonSchemaExamples: ['1000:104:12213212'],
    }),
  ),
})

export type NodeIdSchema = Schema.Schema.Type<typeof NodeIdSchema>

export const NodeListResultSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(NodeIdSchema)),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
})

export type NodeListResultSchema = Schema.Schema.Type<typeof NodeListResultSchema>

export const PagedListResponseSchema = Schema.Struct({
  cursor: Schema.optionalKey(Schema.String),
  end_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  results: Schema.optionalKey(Schema.Array(EntityIdSchema)),
  start_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PagedListResponseSchema = Schema.Schema.Type<typeof PagedListResponseSchema>

export const PagedListResponseWithTimeSchema = Schema.Struct({
  cursor: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ML12eu02=='] })),
  end_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1504739809] }),
  ),
  results: Schema.optionalKey(Schema.Array(EntityIdWithTimeSchema)),
  start_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1504739809] }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [100] }),
  ),
})

export type PagedListResponseWithTimeSchema = Schema.Schema.Type<
  typeof PagedListResponseWithTimeSchema
>

export const PanFirewallDataSourceSchema = SwitchDataSourceSchema

export type PanFirewallDataSourceSchema = Schema.Schema.Type<typeof PanFirewallDataSourceSchema>

export const PanFirewallDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type PanFirewallDataSourceRequestSchema = Schema.Schema.Type<
  typeof PanFirewallDataSourceRequestSchema
>

export const ProblemEventSchema = (() => {
  const M0 = BaseEventSchema
  const M1 = Schema.Struct({
    event_close_time_epoch_ms: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    severity: Schema.optionalKey(Schema.Literals(['CRITICAL', 'MODERATE', 'WARNING', 'INFO'])),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProblemEventSchema = Schema.Schema.Type<typeof ProblemEventSchema>

export const SimplePortRangeSchema = Schema.Struct({
  end: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type SimplePortRangeSchema = Schema.Schema.Type<typeof SimplePortRangeSchema>

export const RecommendedRuleSchema = Schema.Struct({
  action: Schema.optionalKey(Schema.Literals(['ALLOW', 'DROP'])),
  destinations: Schema.optionalKey(Schema.Array(ReferenceSchema)),
  port_ranges: Schema.optionalKey(Schema.Array(SimplePortRangeSchema)),
  protocols: Schema.optionalKey(Schema.Array(Schema.String)),
  sources: Schema.optionalKey(Schema.Array(ReferenceSchema)),
})

export type RecommendedRuleSchema = Schema.Schema.Type<typeof RecommendedRuleSchema>

export const TimeRangeSchema = Schema.Struct({
  end_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  start_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type TimeRangeSchema = Schema.Schema.Type<typeof TimeRangeSchema>

export const RecommendedRulesSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(RecommendedRuleSchema)),
  time_range: Schema.optionalKey(TimeRangeSchema),
})

export type RecommendedRulesSchema = Schema.Schema.Type<typeof RecommendedRulesSchema>

export const RecommendedRulesRequestSchema = Schema.Struct({
  group_1: Schema.optionalKey(MicroSecGroupSchema),
  group_2: Schema.optionalKey(MicroSecGroupSchema),
  time_range: Schema.optionalKey(TimeRangeSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      group_1: { entity: { entity_id: '10000:562:1904698621', entity_type: 'Tier' } },
      group_2: { entity: { entity_id: '10000:562:1780351215', entity_type: 'Tier' } },
    },
  ],
})

export type RecommendedRulesRequestSchema = Schema.Schema.Type<typeof RecommendedRulesRequestSchema>

export const ResourcePoolSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    vcenter_manager: Schema.optionalKey(ReferenceSchema),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ResourcePoolSchema = Schema.Schema.Type<typeof ResourcePoolSchema>

export const SNMP2cConfigSchema = Schema.Struct({
  community_string: Schema.optionalKey(Schema.String),
})

export type SNMP2cConfigSchema = Schema.Schema.Type<typeof SNMP2cConfigSchema>

export const SNMP3ConfigSchema = Schema.Struct({
  authentication_password: Schema.optionalKey(Schema.String),
  authentication_type: Schema.optionalKey(Schema.Literals(['NO_AUTH', 'MD5', 'SHA'])),
  context_name: Schema.optionalKey(Schema.String),
  privacy_password: Schema.optionalKey(Schema.String),
  privacy_type: Schema.optionalKey(
    Schema.Literals(['AES', 'DES', 'AES128', 'AES192', 'AES256', '3DES', 'NO_PRIV']),
  ),
  username: Schema.optionalKey(Schema.String),
})

export type SNMP3ConfigSchema = Schema.Schema.Type<typeof SNMP3ConfigSchema>

export const SNMPConfigSchema = Schema.Struct({
  config_snmp_2c: Schema.optionalKey(SNMP2cConfigSchema),
  config_snmp_3: Schema.optionalKey(SNMP3ConfigSchema),
  snmp_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  snmp_version: Schema.optionalKey(Schema.Literals(['v2c', 'v3'])),
})

export type SNMPConfigSchema = Schema.Schema.Type<typeof SNMPConfigSchema>

export const SortByClauseSchema = Schema.Struct({
  field: Schema.optionalKey(Schema.String),
  order: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
})

export type SortByClauseSchema = Schema.Schema.Type<typeof SortByClauseSchema>

export const SearchRequestSchema = Schema.Struct({
  cursor: Schema.optionalKey(Schema.String),
  entity_type: Schema.optionalKey(AllEntityTypeSchema),
  filter: Schema.optionalKey(Schema.String.annotate({ description: 'query filter' })),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sort_by: Schema.optionalKey(SortByClauseSchema),
  time_range: Schema.optionalKey(TimeRangeSchema),
})

export type SearchRequestSchema = Schema.Schema.Type<typeof SearchRequestSchema>

export const SecurityTagSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    description: Schema.optionalKey(Schema.String),
    direct_security_groups: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    nsx_manager: Schema.optionalKey(ReferenceSchema),
    security_groups: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SecurityTagSchema = Schema.Schema.Type<typeof SecurityTagSchema>

export const SimpleListResponseSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(EntityIdSchema)),
  total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type SimpleListResponseSchema = Schema.Schema.Type<typeof SimpleListResponseSchema>

export const TierSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    application: Schema.optionalKey(ReferenceSchema),
    group_membership_criteria: Schema.optionalKey(Schema.Array(GroupMembershipCriteriaSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TierSchema = Schema.Schema.Type<typeof TierSchema>

export const TierListResponseSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(TierSchema)),
})

export type TierListResponseSchema = Schema.Schema.Type<typeof TierListResponseSchema>

export const TierRequestSchema = Schema.Struct({
  group_membership_criteria: Schema.optionalKey(Schema.Array(GroupMembershipCriteriaSchema)),
  name: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type TierRequestSchema = Schema.Schema.Type<typeof TierRequestSchema>

export const TokenSchema = Schema.Struct({
  expiry: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'expiry epoch time in secs.' }),
  ),
  token: Schema.optionalKey(Schema.String),
})

export type TokenSchema = Schema.Schema.Type<typeof TokenSchema>

export const UCSManagerDataSourceSchema = SwitchDataSourceSchema

export type UCSManagerDataSourceSchema = Schema.Schema.Type<typeof UCSManagerDataSourceSchema>

export const UCSManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type UCSManagerDataSourceRequestSchema = Schema.Schema.Type<
  typeof UCSManagerDataSourceRequestSchema
>

export const UserCredentialSchema = Schema.Struct({
  domain: Schema.optionalKey(DomainSchema),
  password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['password'] })),
  username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['admin@vrni.com'] })),
})

export type UserCredentialSchema = Schema.Schema.Type<typeof UserCredentialSchema>

export const VCDatacenterSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    vcenter_manager: Schema.optionalKey(ReferenceSchema),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type VCDatacenterSchema = Schema.Schema.Type<typeof VCDatacenterSchema>

export const VCenterDataSourceSchema = (() => {
  const M0 = BaseDataSourceSchema
  const M1 = Schema.Struct({ credentials: Schema.optionalKey(PasswordCredentialsSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  jsonSchemaExamples: [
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

export type VCenterDataSourceSchema = Schema.Schema.Type<typeof VCenterDataSourceSchema>

export const VCenterDataSourceRequestSchema = (() => {
  const M0 = BaseDataSourceRequestSchema
  const M1 = Schema.Struct({ credentials: Schema.optionalKey(PasswordCredentialsSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type VCenterDataSourceRequestSchema = Schema.Schema.Type<
  typeof VCenterDataSourceRequestSchema
>

export const VCenterManagerSchema = (() => {
  const M0 = BaseManagerSchema
  const M1 = Schema.Struct({
    fqdn: Schema.optionalKey(Schema.String),
    ip_address: Schema.optionalKey(IpV4AddressSchema),
    nsx_manager: Schema.optionalKey(ReferenceSchema),
    vm: Schema.optionalKey(ReferenceSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type VCenterManagerSchema = Schema.Schema.Type<typeof VCenterManagerSchema>

export const VPCSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    cidr_block: Schema.optionalKey(IpV4AddressSchema),
    default_vpc: Schema.optionalKey(Schema.Boolean),
    last_synched_time: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    region: Schema.optionalKey(Schema.String),
    state: Schema.optionalKey(Schema.String),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type VPCSchema = Schema.Schema.Type<typeof VPCSchema>

export const VersionResponseSchema = Schema.Struct({
  api_version: Schema.optionalKey(Schema.String),
})

export type VersionResponseSchema = Schema.Schema.Type<typeof VersionResponseSchema>

export const VirtualMachineSchema = (() => {
  const M0 = BaseVirtualMachineSchema
  const M1 = Schema.Struct({
    applied_to_destination_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    applied_to_source_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    cluster: Schema.optionalKey(ReferenceSchema),
    datacenter: Schema.optionalKey(ReferenceSchema),
    datastores: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    destination_inversion_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    folders: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    host: Schema.optionalKey(ReferenceSchema),
    layer2_networks: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    nsx_manager: Schema.optionalKey(ReferenceSchema),
    resource_pool: Schema.optionalKey(ReferenceSchema),
    security_tags: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    source_inversion_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    vcenter_manager: Schema.optionalKey(ReferenceSchema),
    vendor_id: Schema.optionalKey(Schema.String),
    vlans: Schema.optionalKey(Schema.Array(VlanSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type VirtualMachineSchema = Schema.Schema.Type<typeof VirtualMachineSchema>

export const VlanL2NetworkSchema = (() => {
  const M0 = BaseL2NetworkSchema
  const M1 = Schema.Struct({
    distributed_virtual_portgroups: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    distributed_virtual_switches: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    vlan_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type VlanL2NetworkSchema = Schema.Schema.Type<typeof VlanL2NetworkSchema>

export const VmknicSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    host: Schema.optionalKey(ReferenceSchema),
    ip_addresses: Schema.optionalKey(Schema.Array(IpV4AddressSchema)),
    layer2_network: Schema.optionalKey(ReferenceSchema),
    vlan: Schema.optionalKey(VlanSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type VmknicSchema = Schema.Schema.Type<typeof VmknicSchema>

export const VnicSchema = BaseVnicSchema

export type VnicSchema = Schema.Schema.Type<typeof VnicSchema>

export const VxlanLayer2NetworkSchema = (() => {
  const M0 = BaseL2NetworkSchema
  const M1 = Schema.Struct({
    nsx_managers: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    scope: Schema.optionalKey(ScopeEnumSchema),
    segment_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    vteps: Schema.optionalKey(Schema.Array(ReferenceSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type VxlanLayer2NetworkSchema = Schema.Schema.Type<typeof VxlanLayer2NetworkSchema>
