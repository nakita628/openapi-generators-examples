import { os } from '@orpc/server'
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

export const getDbaasKafkaName = os
  .route({
    method: 'GET',
    path: '/dbaas-kafka/{name}',
    tags: ['dbaas'],
    summary: 'Get a DBaaS Kafka service',
    successDescription: '200',
  })
  .input(z.object({ name: DbaasServiceNameSchema }))
  .output(DbaasServiceKafkaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasKafkaName = os
  .route({
    method: 'POST',
    path: '/dbaas-kafka/{name}',
    tags: ['dbaas'],
    summary: 'Create a DBaaS Kafka service',
    description: 'Create a DBaaS Kafka service',
    successDescription: '200',
  })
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
      'schema-registry-settings': JsonSchemaSchemaRegistrySchema.exactOptional(),
      'kafka-rest-settings': JsonSchemaKafkaRestSchema.exactOptional(),
      'termination-protection': z
        .boolean()
        .meta({ description: 'Service is protected against termination and powering off' })
        .exactOptional(),
      'kafka-connect-settings': JsonSchemaKafkaConnectSchema.exactOptional(),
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
      'kafka-settings': JsonSchemaKafkaSchema.exactOptional(),
      'schema-registry-enabled': z
        .boolean()
        .meta({ description: 'Enable Schema-Registry service' })
        .exactOptional(),
      version: z.string().min(1).meta({ description: 'Kafka major version' }).exactOptional(),
      plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasKafkaName = os
  .route({
    method: 'PUT',
    path: '/dbaas-kafka/{name}',
    tags: ['dbaas'],
    summary: 'Update a DBaaS Kafka service',
    description: 'Update a DBaaS Kafka service',
    successDescription: '200',
  })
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
      'schema-registry-settings': JsonSchemaSchemaRegistrySchema.exactOptional(),
      'kafka-rest-settings': JsonSchemaKafkaRestSchema.exactOptional(),
      'termination-protection': z
        .boolean()
        .meta({ description: 'Service is protected against termination and powering off' })
        .exactOptional(),
      'kafka-connect-settings': JsonSchemaKafkaConnectSchema.exactOptional(),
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
      'kafka-settings': JsonSchemaKafkaSchema.exactOptional(),
      'schema-registry-enabled': z
        .boolean()
        .meta({ description: 'Enable Schema-Registry service' })
        .exactOptional(),
      version: z.string().min(1).meta({ description: 'Kafka major version' }).exactOptional(),
      plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasKafkaName = os
  .route({
    method: 'DELETE',
    path: '/dbaas-kafka/{name}',
    tags: ['dbaas'],
    summary: 'Delete a Kafka service',
    successDescription: '200',
  })
  .input(z.object({ name: z.string() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasKafkaNameSchemaRegistryAclConfig = os
  .route({
    method: 'POST',
    path: '/dbaas-kafka/{name}/schema-registry/acl-config',
    tags: ['dbaas'],
    summary: 'Add a Kafka Schema Registry ACL entry',
    successDescription: '200',
  })
  .input(
    z.object({
      name: DbaasServiceNameSchema,
      id: DbaasKafkaAclIdSchema.exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasKafkaServiceNameConnectPasswordReveal = os
  .route({
    method: 'GET',
    path: '/dbaas-kafka/{service-name}/connect/password/reveal',
    tags: ['dbaas'],
    summary: 'Reveal the secrets for DBaaS Kafka Connect',
    successDescription: '200',
  })
  .input(z.object({ 'service-name': DbaasServiceNameSchema }))
  .output(DbaasUserKafkaConnectSecretsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasKafkaServiceNameUser = os
  .route({
    method: 'POST',
    path: '/dbaas-kafka/{service-name}/user',
    tags: ['dbaas'],
    summary: 'Create a DBaaS Kafka user',
    successDescription: '200',
  })
  .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasKafkaNameTopicAclConfig = os
  .route({
    method: 'POST',
    path: '/dbaas-kafka/{name}/topic/acl-config',
    tags: ['dbaas'],
    summary: 'Add a Kafka topic ACL entry',
    successDescription: '200',
  })
  .input(
    z.object({
      name: DbaasServiceNameSchema,
      id: DbaasKafkaAclIdSchema.exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasKafkaNameSchemaRegistryAclConfigAclId = os
  .route({
    method: 'DELETE',
    path: '/dbaas-kafka/{name}/schema-registry/acl-config/{acl-id}',
    tags: ['dbaas'],
    summary: 'Delete a Kafka ACL entry',
    successDescription: '200',
  })
  .input(z.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasKafkaServiceNameUserUsername = os
  .route({
    method: 'DELETE',
    path: '/dbaas-kafka/{service-name}/user/{username}',
    tags: ['dbaas'],
    summary: 'Delete a DBaaS kafka user',
    successDescription: '200',
  })
  .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasKafkaServiceNameUserUsernamePasswordReveal = os
  .route({
    method: 'GET',
    path: '/dbaas-kafka/{service-name}/user/{username}/password/reveal',
    tags: ['dbaas'],
    summary: 'Reveal the secrets of a DBaaS Kafka user',
    successDescription: '200',
  })
  .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
  .output(DbaasUserKafkaSecretsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasKafkaNameMaintenanceStart = os
  .route({
    method: 'PUT',
    path: '/dbaas-kafka/{name}/maintenance/start',
    tags: ['dbaas'],
    summary: 'Initiate Kafka maintenance update',
    successDescription: '200',
  })
  .input(z.object({ name: DbaasServiceNameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasKafkaNameAclConfig = os
  .route({
    method: 'GET',
    path: '/dbaas-kafka/{name}/acl-config',
    tags: ['dbaas'],
    summary: 'Get DBaaS kafka ACL configuration',
    successDescription: '200',
  })
  .input(z.object({ name: DbaasServiceNameSchema }))
  .output(DbaasKafkaAclsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasKafkaServiceNameUserUsernamePasswordReset = os
  .route({
    method: 'PUT',
    path: '/dbaas-kafka/{service-name}/user/{username}/password/reset',
    tags: ['dbaas'],
    summary: 'Reset the credentials of a DBaaS Kafka user',
    description: 'If no password is provided one will be generated automatically.',
    successDescription: '200',
  })
  .input(
    z.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      password: DbaasUserPasswordSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasKafkaNameTopicAclConfigAclId = os
  .route({
    method: 'DELETE',
    path: '/dbaas-kafka/{name}/topic/acl-config/{acl-id}',
    tags: ['dbaas'],
    summary: 'Delete a Kafka ACL entry',
    successDescription: '200',
  })
  .input(z.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
