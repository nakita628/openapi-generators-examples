import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DbaasKafkaAclIdSchema,
  DbaasKafkaAclsSchema,
  DbaasServiceKafkaSchema,
  DbaasServiceNameSchema,
  DbaasUserKafkaConnectSecretsSchema,
  DbaasUserKafkaSecretsSchema,
  DbaasUserPasswordSchema,
  DbaasUserUsernameSchema,
  JsonSchemaKafkaConnectSchema,
  JsonSchemaKafkaRestSchema,
  JsonSchemaKafkaSchema,
  JsonSchemaSchemaRegistrySchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const dbaasKafkaRouter = t.router({
  getDbaasKafkaName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })))
    .output(Schema.toStandardSchemaV1(DbaasServiceKafkaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasKafkaName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: DbaasServiceNameSchema,
          'authentication-methods': Schema.optionalKey(
            Schema.Struct({
              certificate: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Enable certificate/SSL authentication' }),
              ),
              sasl: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Enable SASL authentication' }),
              ),
            }).annotate({ description: 'Kafka authentication methods' }),
          ),
          'kafka-rest-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable Kafka-REST service' }),
          ),
          'kafka-connect-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
            }),
          ),
          'ip-filter': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            }),
          ),
          'schema-registry-settings': Schema.optionalKey(
            JsonSchemaSchemaRegistrySchema.annotate({
              description: 'Schema Registry configuration',
            }),
          ),
          'kafka-rest-settings': Schema.optionalKey(
            JsonSchemaKafkaRestSchema.annotate({ description: 'Kafka REST configuration' }),
          ),
          'termination-protection': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'kafka-connect-settings': Schema.optionalKey(
            JsonSchemaKafkaConnectSchema.annotate({
              description: 'Kafka Connect configuration values',
            }),
          ),
          maintenance: Schema.optionalKey(
            Schema.Struct({
              dow: Schema.Literals([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ]).annotate({ description: 'Day of week for installing updates' }),
              time: Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 8, {
                  expected: 'a string of 8 characters',
                }),
              ).annotate({ description: 'Time for installing updates, UTC' }),
            }).annotate({ description: 'Automatic maintenance settings' }),
          ),
          'kafka-settings': Schema.optionalKey(
            JsonSchemaKafkaSchema.annotate({ description: 'Kafka-specific settings' }),
          ),
          'schema-registry-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable Schema-Registry service' }),
          ),
          version: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Kafka major version' }),
          ),
          plan: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Subscription plan' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasKafkaName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: DbaasServiceNameSchema,
          'authentication-methods': Schema.optionalKey(
            Schema.Struct({
              certificate: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Enable certificate/SSL authentication' }),
              ),
              sasl: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Enable SASL authentication' }),
              ),
            }).annotate({ description: 'Kafka authentication methods' }),
          ),
          'kafka-rest-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable Kafka-REST service' }),
          ),
          'kafka-connect-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
            }),
          ),
          'ip-filter': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            }),
          ),
          'schema-registry-settings': Schema.optionalKey(
            JsonSchemaSchemaRegistrySchema.annotate({
              description: 'Schema Registry configuration',
            }),
          ),
          'kafka-rest-settings': Schema.optionalKey(
            JsonSchemaKafkaRestSchema.annotate({ description: 'Kafka REST configuration' }),
          ),
          'termination-protection': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'kafka-connect-settings': Schema.optionalKey(
            JsonSchemaKafkaConnectSchema.annotate({
              description: 'Kafka Connect configuration values',
            }),
          ),
          maintenance: Schema.optionalKey(
            Schema.Struct({
              dow: Schema.Literals([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ]).annotate({ description: 'Day of week for installing updates' }),
              time: Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 8, {
                  expected: 'a string of 8 characters',
                }),
              ).annotate({ description: 'Time for installing updates, UTC' }),
            }).annotate({ description: 'Automatic maintenance settings' }),
          ),
          'kafka-settings': Schema.optionalKey(
            JsonSchemaKafkaSchema.annotate({ description: 'Kafka-specific settings' }),
          ),
          'schema-registry-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable Schema-Registry service' }),
          ),
          version: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Kafka major version' }),
          ),
          plan: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Subscription plan' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasKafkaName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasKafkaNameSchemaRegistryAclConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: DbaasServiceNameSchema,
          id: Schema.optionalKey(DbaasKafkaAclIdSchema.annotate({ description: 'Kafka ACL ID' })),
          username: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Kafka username or username pattern' }),
          resource: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 249, {
              expected: 'a string of at most 249 characters',
            }),
          ).annotate({ description: 'Kafka Schema Registry name or pattern' }),
          permission: Schema.Literals(['schema_registry_read', 'schema_registry_write']).annotate({
            description: 'Kafka Schema Registry permission',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasKafkaServiceNameConnectPasswordReveal: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })))
    .output(Schema.toStandardSchemaV1(DbaasUserKafkaConnectSecretsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasKafkaServiceNameUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema.annotate({ description: 'Username' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasKafkaNameTopicAclConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: DbaasServiceNameSchema,
          id: Schema.optionalKey(DbaasKafkaAclIdSchema.annotate({ description: 'Kafka ACL ID' })),
          username: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Kafka username or username pattern' }),
          topic: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 249, {
              expected: 'a string of at most 249 characters',
            }),
          ).annotate({ description: 'Kafka topic name or pattern' }),
          permission: Schema.Literals(['admin', 'read', 'readwrite', 'write']).annotate({
            description: 'Kafka permission',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasKafkaNameSchemaRegistryAclConfigAclId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasKafkaServiceNameUserUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasKafkaServiceNameUserUsernamePasswordReveal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DbaasUserKafkaSecretsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasKafkaNameMaintenanceStart: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasKafkaNameAclConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })))
    .output(Schema.toStandardSchemaV1(DbaasKafkaAclsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasKafkaServiceNameUserUsernamePasswordReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema,
          password: Schema.optionalKey(
            DbaasUserPasswordSchema.annotate({ description: 'New password' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasKafkaNameTopicAclConfigAclId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
