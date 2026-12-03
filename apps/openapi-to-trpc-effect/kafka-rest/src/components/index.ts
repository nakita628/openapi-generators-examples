import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'

export const ResourceMetadataSchema = Schema.Struct({
  self: Schema.String,
  resource_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type ResourceMetadataSchema = Schema.Schema.Type<typeof ResourceMetadataSchema>

export const ResourceSchema = Schema.Struct({
  kind: Schema.String,
  metadata: ResourceMetadataSchema,
})

export type ResourceSchema = Schema.Schema.Type<typeof ResourceSchema>

export const ConfigSourceSchema = Schema.String

export type ConfigSourceSchema = Schema.Schema.Type<typeof ConfigSourceSchema>

export const ConfigSynonymDataSchema = Schema.Struct({
  name: Schema.String,
  value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  source: ConfigSourceSchema,
})

export type ConfigSynonymDataSchema = Schema.Schema.Type<typeof ConfigSynonymDataSchema>

export const AbstractConfigDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    name: Schema.String,
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
    is_default: Schema.Boolean,
    is_read_only: Schema.Boolean,
    is_sensitive: Schema.Boolean,
    source: ConfigSourceSchema,
    synonyms: Schema.Array(ConfigSynonymDataSchema),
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

export type AbstractConfigDataSchema = Schema.Schema.Type<typeof AbstractConfigDataSchema>

export const AclResourceTypeSchema = Schema.Literals([
  'UNKNOWN',
  'ANY',
  'TOPIC',
  'GROUP',
  'CLUSTER',
  'TRANSACTIONAL_ID',
  'DELEGATION_TOKEN',
])

export type AclResourceTypeSchema = Schema.Schema.Type<typeof AclResourceTypeSchema>

export const AclPatternTypeSchema = Schema.String

export type AclPatternTypeSchema = Schema.Schema.Type<typeof AclPatternTypeSchema>

export const AclOperationSchema = Schema.String

export type AclOperationSchema = Schema.Schema.Type<typeof AclOperationSchema>

export const AclPermissionSchema = Schema.String

export type AclPermissionSchema = Schema.Schema.Type<typeof AclPermissionSchema>

export const AclDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    resource_type: AclResourceTypeSchema,
    resource_name: Schema.String,
    pattern_type: AclPatternTypeSchema,
    principal: Schema.String,
    host: Schema.String,
    operation: AclOperationSchema,
    permission: AclPermissionSchema,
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

export type AclDataSchema = Schema.Schema.Type<typeof AclDataSchema>

export const ResourceCollectionMetadataSchema = Schema.Struct({
  self: Schema.String,
  next: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type ResourceCollectionMetadataSchema = Schema.Schema.Type<
  typeof ResourceCollectionMetadataSchema
>

export const ResourceCollectionSchema = Schema.Struct({
  kind: Schema.String,
  metadata: ResourceCollectionMetadataSchema,
})

export type ResourceCollectionSchema = Schema.Schema.Type<typeof ResourceCollectionSchema>

export const AclDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(AclDataSchema) })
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

export type AclDataListSchema = Schema.Schema.Type<typeof AclDataListSchema>

export const AlterConfigBatchRequestDataSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      name: Schema.String,
      value: Schema.optionalKey(Schema.NullOr(Schema.String)),
      operation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  validate_only: Schema.optionalKey(Schema.Boolean),
})

export type AlterConfigBatchRequestDataSchema = Schema.Schema.Type<
  typeof AlterConfigBatchRequestDataSchema
>

export const AnyValueSchema = Schema.NullOr(Schema.Unknown)

export type AnyValueSchema = Schema.Schema.Type<typeof AnyValueSchema>

export const AuthorizedOperationsSchema = Schema.Array(Schema.String)

export type AuthorizedOperationsSchema = Schema.Schema.Type<typeof AuthorizedOperationsSchema>

export const BrokerConfigDataSchema = (() => {
  const M0 = AbstractConfigDataSchema
  const M1 = Schema.Struct({ broker_id: Schema.Number.check(Schema.isInt()) })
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

export type BrokerConfigDataSchema = Schema.Schema.Type<typeof BrokerConfigDataSchema>

export const BrokerConfigDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(BrokerConfigDataSchema) })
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

export type BrokerConfigDataListSchema = Schema.Schema.Type<typeof BrokerConfigDataListSchema>

export const RelationshipSchema = Schema.Struct({ related: Schema.String })

export type RelationshipSchema = Schema.Schema.Type<typeof RelationshipSchema>

export const BrokerDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    broker_id: Schema.Number.check(Schema.isInt()),
    host: Schema.optionalKey(Schema.NullOr(Schema.String)),
    port: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    rack: Schema.optionalKey(Schema.NullOr(Schema.String)),
    configs: RelationshipSchema,
    partition_replicas: RelationshipSchema,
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

export type BrokerDataSchema = Schema.Schema.Type<typeof BrokerDataSchema>

export const BrokerDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(BrokerDataSchema) })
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

export type BrokerDataListSchema = Schema.Schema.Type<typeof BrokerDataListSchema>

export const ClusterConfigTypeSchema = Schema.String

export type ClusterConfigTypeSchema = Schema.Schema.Type<typeof ClusterConfigTypeSchema>

export const ClusterConfigDataSchema = (() => {
  const M0 = AbstractConfigDataSchema
  const M1 = Schema.Struct({ config_type: ClusterConfigTypeSchema })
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

export type ClusterConfigDataSchema = Schema.Schema.Type<typeof ClusterConfigDataSchema>

export const ClusterConfigDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(ClusterConfigDataSchema) })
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

export type ClusterConfigDataListSchema = Schema.Schema.Type<typeof ClusterConfigDataListSchema>

export const ClusterDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    controller: Schema.optionalKey(RelationshipSchema),
    acls: RelationshipSchema,
    brokers: RelationshipSchema,
    broker_configs: RelationshipSchema,
    consumer_groups: RelationshipSchema,
    topics: RelationshipSchema,
    partition_reassignments: RelationshipSchema,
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

export type ClusterDataSchema = Schema.Schema.Type<typeof ClusterDataSchema>

export const ClusterDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(ClusterDataSchema) })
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

export type ClusterDataListSchema = Schema.Schema.Type<typeof ClusterDataListSchema>

export const CreateAclRequestDataSchema = Schema.Struct({
  resource_type: AclResourceTypeSchema,
  resource_name: Schema.String,
  pattern_type: AclPatternTypeSchema,
  principal: Schema.String,
  host: Schema.String,
  operation: AclOperationSchema,
  permission: AclPermissionSchema,
})

export type CreateAclRequestDataSchema = Schema.Schema.Type<typeof CreateAclRequestDataSchema>

export const CreateAclRequestDataListSchema = Schema.Struct({
  data: Schema.Array(CreateAclRequestDataSchema),
})

export type CreateAclRequestDataListSchema = Schema.Schema.Type<
  typeof CreateAclRequestDataListSchema
>

export const CreateTopicRequestDataSchema = Schema.Struct({
  topic_name: Schema.String,
  partitions_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  replication_factor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  replicas_assignments: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.Number.check(Schema.isInt()))),
  ),
  configs: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.String,
        value: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }),
    ),
  ),
  validate_only: Schema.optionalKey(Schema.Boolean),
})

export type CreateTopicRequestDataSchema = Schema.Schema.Type<typeof CreateTopicRequestDataSchema>

export const ConsumerAssignmentDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    consumer_group_id: Schema.String,
    consumer_id: Schema.String,
    topic_name: Schema.String,
    partition_id: Schema.Number.check(Schema.isInt()),
    partition: RelationshipSchema,
    lag: RelationshipSchema,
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

export type ConsumerAssignmentDataSchema = Schema.Schema.Type<typeof ConsumerAssignmentDataSchema>

export const ConsumerAssignmentDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(ConsumerAssignmentDataSchema) })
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

export type ConsumerAssignmentDataListSchema = Schema.Schema.Type<
  typeof ConsumerAssignmentDataListSchema
>

export const ConsumerDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    consumer_group_id: Schema.String,
    consumer_id: Schema.String,
    instance_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    client_id: Schema.String,
    assignments: RelationshipSchema,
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

export type ConsumerDataSchema = Schema.Schema.Type<typeof ConsumerDataSchema>

export const ConsumerDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(ConsumerDataSchema) })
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

export type ConsumerDataListSchema = Schema.Schema.Type<typeof ConsumerDataListSchema>

export const ConsumerGroupStateSchema = Schema.String

export type ConsumerGroupStateSchema = Schema.Schema.Type<typeof ConsumerGroupStateSchema>

export const ConsumerGroupTypeSchema = Schema.String

export type ConsumerGroupTypeSchema = Schema.Schema.Type<typeof ConsumerGroupTypeSchema>

export const ConsumerGroupDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    consumer_group_id: Schema.String,
    is_simple: Schema.Boolean,
    partition_assignor: Schema.String,
    state: ConsumerGroupStateSchema,
    type: ConsumerGroupTypeSchema,
    is_mixed_consumer_group: Schema.Boolean,
    coordinator: RelationshipSchema,
    consumers: RelationshipSchema,
    lag_summary: RelationshipSchema,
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

export type ConsumerGroupDataSchema = Schema.Schema.Type<typeof ConsumerGroupDataSchema>

export const ConsumerGroupDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(ConsumerGroupDataSchema) })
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

export type ConsumerGroupDataListSchema = Schema.Schema.Type<typeof ConsumerGroupDataListSchema>

export const ConsumerLagDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    consumer_group_id: Schema.String,
    topic_name: Schema.String,
    partition_id: Schema.Number.check(Schema.isInt()),
    current_offset: Schema.Union([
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
    log_end_offset: Schema.Union([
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
    lag: Schema.Union([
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
    consumer_id: Schema.String,
    instance_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    client_id: Schema.String,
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

export type ConsumerLagDataSchema = Schema.Schema.Type<typeof ConsumerLagDataSchema>

export const ConsumerLagDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(ConsumerLagDataSchema) })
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

export type ConsumerLagDataListSchema = Schema.Schema.Type<typeof ConsumerLagDataListSchema>

export const ConsumerGroupLagSummaryDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    consumer_group_id: Schema.String,
    max_lag_consumer_id: Schema.String,
    max_lag_instance_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    max_lag_client_id: Schema.String,
    max_lag_topic_name: Schema.String,
    max_lag_partition_id: Schema.Number.check(Schema.isInt()),
    max_lag: Schema.Union([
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
    total_lag: Schema.Union([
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
    max_lag_consumer: RelationshipSchema,
    max_lag_partition: RelationshipSchema,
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

export type ConsumerGroupLagSummaryDataSchema = Schema.Schema.Type<
  typeof ConsumerGroupLagSummaryDataSchema
>

export const ErrorSchema = Schema.Struct({
  error_code: Schema.Number.check(Schema.isInt32()),
  message: Schema.NullOr(Schema.String),
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>

export const PartitionDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    topic_name: Schema.String,
    partition_id: Schema.Number.check(Schema.isInt()),
    leader: Schema.optionalKey(RelationshipSchema),
    replicas: RelationshipSchema,
    reassignment: RelationshipSchema,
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

export type PartitionDataSchema = Schema.Schema.Type<typeof PartitionDataSchema>

export const PartitionDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(PartitionDataSchema) })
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

export type PartitionDataListSchema = Schema.Schema.Type<typeof PartitionDataListSchema>

export const PartitionWithOffsetsDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    topic_name: Schema.String,
    partition_id: Schema.Number.check(Schema.isInt()),
    earliest_offset: Schema.Unknown,
    latest_offset: Schema.Unknown,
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

export type PartitionWithOffsetsDataSchema = Schema.Schema.Type<
  typeof PartitionWithOffsetsDataSchema
>

export const ProduceResponseDataSchema = Schema.NullOr(
  Schema.Struct({
    size: Schema.Union([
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
    type: Schema.NullOr(Schema.String),
    subject: Schema.optionalKey(Schema.NullOr(Schema.String)),
    schema_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    schema_version: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  }),
)

export type ProduceResponseDataSchema = Schema.Schema.Type<typeof ProduceResponseDataSchema>

export const ProduceBatchResponseSuccessEntrySchema = Schema.Struct({
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  ).annotate({ description: 'Batch entry ID.' }),
  cluster_id: Schema.optionalKey(Schema.String),
  topic_name: Schema.optionalKey(Schema.String),
  partition_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  offset: Schema.optionalKey(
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
  timestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  key: Schema.optionalKey(ProduceResponseDataSchema),
  value: Schema.optionalKey(ProduceResponseDataSchema),
})

export type ProduceBatchResponseSuccessEntrySchema = Schema.Schema.Type<
  typeof ProduceBatchResponseSuccessEntrySchema
>

export const ProduceBatchResponseFailureEntrySchema = Schema.Struct({
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  ).annotate({ description: 'Batch entry ID.' }),
  error_code: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Error code.' }),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Error message.' })),
})

export type ProduceBatchResponseFailureEntrySchema = Schema.Schema.Type<
  typeof ProduceBatchResponseFailureEntrySchema
>

export const ProduceBatchResponseSchema = Schema.Struct({
  successes: Schema.optionalKey(
    Schema.Array(ProduceBatchResponseSuccessEntrySchema).annotate({
      description: 'Successful batch results.',
    }),
  ),
  failures: Schema.optionalKey(
    Schema.Array(ProduceBatchResponseFailureEntrySchema).annotate({
      description: 'Failed batch results.',
    }),
  ),
}).annotate({ description: 'Response for producing a batch of records.' })

export type ProduceBatchResponseSchema = Schema.Schema.Type<typeof ProduceBatchResponseSchema>

export const ProduceResponseSchema = Schema.Struct({
  error_code: Schema.Number.check(Schema.isInt32()),
  message: Schema.optionalKey(Schema.String),
  cluster_id: Schema.optionalKey(Schema.String),
  topic_name: Schema.optionalKey(Schema.String),
  partition_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  offset: Schema.optionalKey(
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
  timestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  key: Schema.optionalKey(ProduceResponseDataSchema),
  value: Schema.optionalKey(ProduceResponseDataSchema),
})

export type ProduceResponseSchema = Schema.Schema.Type<typeof ProduceResponseSchema>

export const ProduceRequestHeaderSchema = Schema.Struct({
  name: Schema.String,
  value: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type ProduceRequestHeaderSchema = Schema.Schema.Type<typeof ProduceRequestHeaderSchema>

export const ProduceRequestDataSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(Schema.String),
    subject: Schema.optionalKey(Schema.NullOr(Schema.String)),
    subject_name_strategy: Schema.optionalKey(Schema.NullOr(Schema.String)),
    schema_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    schema_version: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    schema: Schema.optionalKey(Schema.NullOr(Schema.String)),
    data: Schema.optionalKey(AnyValueSchema),
  }),
)

export type ProduceRequestDataSchema = Schema.Schema.Type<typeof ProduceRequestDataSchema>

export const ProduceBatchRequestEntrySchema = Schema.Struct({
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  ).annotate({ description: 'Batch entry ID.' }),
  partition_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  headers: Schema.optionalKey(Schema.Array(ProduceRequestHeaderSchema)),
  key: Schema.optionalKey(ProduceRequestDataSchema),
  value: Schema.optionalKey(ProduceRequestDataSchema),
  timestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type ProduceBatchRequestEntrySchema = Schema.Schema.Type<
  typeof ProduceBatchRequestEntrySchema
>

export const ProduceBatchRequestSchema = Schema.Struct({
  entries: Schema.Array(ProduceBatchRequestEntrySchema),
}).annotate({ description: 'Request for producing a batch of records.' })

export type ProduceBatchRequestSchema = Schema.Schema.Type<typeof ProduceBatchRequestSchema>

export const ProduceRequestSchema = Schema.Struct({
  partition_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  headers: Schema.optionalKey(Schema.Array(ProduceRequestHeaderSchema)),
  key: Schema.optionalKey(ProduceRequestDataSchema),
  value: Schema.optionalKey(ProduceRequestDataSchema),
  timestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type ProduceRequestSchema = Schema.Schema.Type<typeof ProduceRequestSchema>

export const ReassignmentDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    topic_name: Schema.String,
    partition_id: Schema.Number.check(Schema.isInt()),
    adding_replicas: Schema.Array(Schema.Number.check(Schema.isInt())),
    removing_replicas: Schema.Array(Schema.Number.check(Schema.isInt())),
    replicas: RelationshipSchema,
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

export type ReassignmentDataSchema = Schema.Schema.Type<typeof ReassignmentDataSchema>

export const ReassignmentDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(ReassignmentDataSchema) })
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

export type ReassignmentDataListSchema = Schema.Schema.Type<typeof ReassignmentDataListSchema>

export const ReplicaDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    topic_name: Schema.String,
    partition_id: Schema.Number.check(Schema.isInt()),
    broker_id: Schema.Number.check(Schema.isInt()),
    is_leader: Schema.Boolean,
    is_in_sync: Schema.Boolean,
    broker: RelationshipSchema,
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

export type ReplicaDataSchema = Schema.Schema.Type<typeof ReplicaDataSchema>

export const ReplicaDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(ReplicaDataSchema) })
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

export type ReplicaDataListSchema = Schema.Schema.Type<typeof ReplicaDataListSchema>

export const TopicConfigDataSchema = (() => {
  const M0 = AbstractConfigDataSchema
  const M1 = Schema.Struct({ topic_name: Schema.String })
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

export type TopicConfigDataSchema = Schema.Schema.Type<typeof TopicConfigDataSchema>

export const TopicConfigDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(TopicConfigDataSchema) })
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

export type TopicConfigDataListSchema = Schema.Schema.Type<typeof TopicConfigDataListSchema>

export const TopicDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    topic_name: Schema.String,
    is_internal: Schema.Boolean,
    replication_factor: Schema.Number.check(Schema.isInt()),
    partitions_count: Schema.Number.check(Schema.isInt()),
    partitions: RelationshipSchema,
    configs: RelationshipSchema,
    partition_reassignments: RelationshipSchema,
    authorized_operations: Schema.optionalKey(AuthorizedOperationsSchema),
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

export type TopicDataSchema = Schema.Schema.Type<typeof TopicDataSchema>

export const TopicDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(TopicDataSchema) })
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

export type TopicDataListSchema = Schema.Schema.Type<typeof TopicDataListSchema>

export const UpdateConfigRequestDataSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type UpdateConfigRequestDataSchema = Schema.Schema.Type<typeof UpdateConfigRequestDataSchema>

export const UpdatePartitionCountRequestDataSchema = Schema.Struct({
  partitions_count: Schema.Number.check(Schema.isInt32()),
})

export type UpdatePartitionCountRequestDataSchema = Schema.Schema.Type<
  typeof UpdatePartitionCountRequestDataSchema
>
