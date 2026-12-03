import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(DbaasServiceKafkaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasKafkaName: t.procedure
    .input(
      v.object({
        name: DbaasServiceNameSchema,
        'authentication-methods': v.optional(
          v.pipe(
            v.partial(
              v.object({
                certificate: v.pipe(
                  v.boolean(),
                  v.description('Enable certificate/SSL authentication'),
                ),
                sasl: v.pipe(v.boolean(), v.description('Enable SASL authentication')),
              }),
            ),
            v.description('Kafka authentication methods'),
          ),
        ),
        'kafka-rest-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable Kafka-REST service')),
        ),
        'kafka-connect-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
            ),
          ),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'schema-registry-settings': v.optional(
          v.pipe(JsonSchemaSchemaRegistrySchema, v.description('Schema Registry configuration')),
        ),
        'kafka-rest-settings': v.optional(
          v.pipe(JsonSchemaKafkaRestSchema, v.description('Kafka REST configuration')),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'kafka-connect-settings': v.optional(
          v.pipe(JsonSchemaKafkaConnectSchema, v.description('Kafka Connect configuration values')),
        ),
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        'kafka-settings': v.optional(
          v.pipe(JsonSchemaKafkaSchema, v.description('Kafka-specific settings')),
        ),
        'schema-registry-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable Schema-Registry service')),
        ),
        version: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Kafka major version')),
        ),
        plan: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Subscription plan'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasKafkaName: t.procedure
    .input(
      v.object({
        name: DbaasServiceNameSchema,
        'authentication-methods': v.optional(
          v.pipe(
            v.partial(
              v.object({
                certificate: v.pipe(
                  v.boolean(),
                  v.description('Enable certificate/SSL authentication'),
                ),
                sasl: v.pipe(v.boolean(), v.description('Enable SASL authentication')),
              }),
            ),
            v.description('Kafka authentication methods'),
          ),
        ),
        'kafka-rest-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable Kafka-REST service')),
        ),
        'kafka-connect-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
            ),
          ),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'schema-registry-settings': v.optional(
          v.pipe(JsonSchemaSchemaRegistrySchema, v.description('Schema Registry configuration')),
        ),
        'kafka-rest-settings': v.optional(
          v.pipe(JsonSchemaKafkaRestSchema, v.description('Kafka REST configuration')),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'kafka-connect-settings': v.optional(
          v.pipe(JsonSchemaKafkaConnectSchema, v.description('Kafka Connect configuration values')),
        ),
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        'kafka-settings': v.optional(
          v.pipe(JsonSchemaKafkaSchema, v.description('Kafka-specific settings')),
        ),
        'schema-registry-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable Schema-Registry service')),
        ),
        version: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Kafka major version')),
        ),
        plan: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Subscription plan'),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasKafkaName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasKafkaNameSchemaRegistryAclConfig: t.procedure
    .input(
      v.object({
        name: DbaasServiceNameSchema,
        id: v.optional(v.pipe(DbaasKafkaAclIdSchema, v.description('Kafka ACL ID'))),
        username: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('Kafka username or username pattern'),
        ),
        resource: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(249)),
          v.description('Kafka Schema Registry name or pattern'),
        ),
        permission: v.pipe(
          v.picklist(['schema_registry_read', 'schema_registry_write']),
          v.description('Kafka Schema Registry permission'),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasKafkaServiceNameConnectPasswordReveal: t.procedure
    .input(v.object({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasUserKafkaConnectSecretsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasKafkaServiceNameUser: t.procedure
    .input(
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: v.pipe(DbaasUserUsernameSchema, v.description('Username')),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasKafkaNameTopicAclConfig: t.procedure
    .input(
      v.object({
        name: DbaasServiceNameSchema,
        id: v.optional(v.pipe(DbaasKafkaAclIdSchema, v.description('Kafka ACL ID'))),
        username: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('Kafka username or username pattern'),
        ),
        topic: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(249)),
          v.description('Kafka topic name or pattern'),
        ),
        permission: v.pipe(
          v.picklist(['admin', 'read', 'readwrite', 'write']),
          v.description('Kafka permission'),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasKafkaNameSchemaRegistryAclConfigAclId: t.procedure
    .input(v.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasKafkaServiceNameUserUsername: t.procedure
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasKafkaServiceNameUserUsernamePasswordReveal: t.procedure
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserKafkaSecretsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasKafkaNameMaintenanceStart: t.procedure
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasKafkaNameAclConfig: t.procedure
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(DbaasKafkaAclsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasKafkaServiceNameUserUsernamePasswordReset: t.procedure
    .input(
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: v.optional(v.pipe(DbaasUserPasswordSchema, v.description('New password'))),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasKafkaNameTopicAclConfigAclId: t.procedure
    .input(v.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
