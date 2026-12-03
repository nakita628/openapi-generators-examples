import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(DbaasServiceKafkaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasKafkaName: t.procedure
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        'authentication-methods': z
          .object({
            certificate: z
              .boolean()
              .meta({ description: 'Enable certificate/SSL authentication' })
              .exactOptional(),
            sasl: z.boolean().meta({ description: 'Enable SASL authentication' }).exactOptional(),
          })
          .meta({ description: 'Kafka authentication methods' })
          .exactOptional(),
        'kafka-rest-enabled': z
          .boolean()
          .meta({ description: 'Enable Kafka-REST service' })
          .exactOptional(),
        'kafka-connect-enabled': z
          .boolean()
          .meta({
            description:
              'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
          })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'schema-registry-settings': JsonSchemaSchemaRegistrySchema.meta({
          description: 'Schema Registry configuration',
        }).exactOptional(),
        'kafka-rest-settings': JsonSchemaKafkaRestSchema.meta({
          description: 'Kafka REST configuration',
        }).exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'kafka-connect-settings': JsonSchemaKafkaConnectSchema.meta({
          description: 'Kafka Connect configuration values',
        }).exactOptional(),
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        'kafka-settings': JsonSchemaKafkaSchema.meta({
          description: 'Kafka-specific settings',
        }).exactOptional(),
        'schema-registry-enabled': z
          .boolean()
          .meta({ description: 'Enable Schema-Registry service' })
          .exactOptional(),
        version: z.string().min(1).meta({ description: 'Kafka major version' }).exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasKafkaName: t.procedure
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        'authentication-methods': z
          .object({
            certificate: z
              .boolean()
              .meta({ description: 'Enable certificate/SSL authentication' })
              .exactOptional(),
            sasl: z.boolean().meta({ description: 'Enable SASL authentication' }).exactOptional(),
          })
          .meta({ description: 'Kafka authentication methods' })
          .exactOptional(),
        'kafka-rest-enabled': z
          .boolean()
          .meta({ description: 'Enable Kafka-REST service' })
          .exactOptional(),
        'kafka-connect-enabled': z
          .boolean()
          .meta({
            description:
              'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
          })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'schema-registry-settings': JsonSchemaSchemaRegistrySchema.meta({
          description: 'Schema Registry configuration',
        }).exactOptional(),
        'kafka-rest-settings': JsonSchemaKafkaRestSchema.meta({
          description: 'Kafka REST configuration',
        }).exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'kafka-connect-settings': JsonSchemaKafkaConnectSchema.meta({
          description: 'Kafka Connect configuration values',
        }).exactOptional(),
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        'kafka-settings': JsonSchemaKafkaSchema.meta({
          description: 'Kafka-specific settings',
        }).exactOptional(),
        'schema-registry-enabled': z
          .boolean()
          .meta({ description: 'Enable Schema-Registry service' })
          .exactOptional(),
        version: z.string().min(1).meta({ description: 'Kafka major version' }).exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasKafkaName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasKafkaNameSchemaRegistryAclConfig: t.procedure
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        id: DbaasKafkaAclIdSchema.meta({ description: 'Kafka ACL ID' }).exactOptional(),
        username: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'Kafka username or username pattern' }),
        resource: z
          .string()
          .min(1)
          .max(249)
          .meta({ description: 'Kafka Schema Registry name or pattern' }),
        permission: z
          .enum(['schema_registry_read', 'schema_registry_write'])
          .meta({ description: 'Kafka Schema Registry permission' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasKafkaServiceNameConnectPasswordReveal: t.procedure
    .input(z.object({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasUserKafkaConnectSecretsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasKafkaServiceNameUser: t.procedure
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema.meta({ description: 'Username' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasKafkaNameTopicAclConfig: t.procedure
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        id: DbaasKafkaAclIdSchema.meta({ description: 'Kafka ACL ID' }).exactOptional(),
        username: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'Kafka username or username pattern' }),
        topic: z.string().min(1).max(249).meta({ description: 'Kafka topic name or pattern' }),
        permission: z
          .enum(['admin', 'read', 'readwrite', 'write'])
          .meta({ description: 'Kafka permission' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasKafkaNameSchemaRegistryAclConfigAclId: t.procedure
    .input(z.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasKafkaServiceNameUserUsername: t.procedure
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasKafkaServiceNameUserUsernamePasswordReveal: t.procedure
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserKafkaSecretsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasKafkaNameMaintenanceStart: t.procedure
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasKafkaNameAclConfig: t.procedure
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(DbaasKafkaAclsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasKafkaServiceNameUserUsernamePasswordReset: t.procedure
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: DbaasUserPasswordSchema.meta({ description: 'New password' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasKafkaNameTopicAclConfigAclId: t.procedure
    .input(z.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
