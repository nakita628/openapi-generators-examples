import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ name: DbaasServiceNameSchema }))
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
    type({
      name: DbaasServiceNameSchema,
      'authentication-methods?': type({
        'certificate?': type('boolean').describe('Enable certificate/SSL authentication'),
        'sasl?': type('boolean').describe('Enable SASL authentication'),
      }).describe('Kafka authentication methods'),
      'kafka-rest-enabled?': type('boolean').describe('Enable Kafka-REST service'),
      'kafka-connect-enabled?': type('boolean').describe(
        'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
      ),
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'schema-registry-settings?': JsonSchemaSchemaRegistrySchema,
      'kafka-rest-settings?': JsonSchemaKafkaRestSchema,
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'kafka-connect-settings?': JsonSchemaKafkaConnectSchema,
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'kafka-settings?': JsonSchemaKafkaSchema,
      'schema-registry-enabled?': type('boolean').describe('Enable Schema-Registry service'),
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Kafka major version'),
      plan: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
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
    type({
      name: DbaasServiceNameSchema,
      'authentication-methods?': type({
        'certificate?': type('boolean').describe('Enable certificate/SSL authentication'),
        'sasl?': type('boolean').describe('Enable SASL authentication'),
      }).describe('Kafka authentication methods'),
      'kafka-rest-enabled?': type('boolean').describe('Enable Kafka-REST service'),
      'kafka-connect-enabled?': type('boolean').describe(
        'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
      ),
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'schema-registry-settings?': JsonSchemaSchemaRegistrySchema,
      'kafka-rest-settings?': JsonSchemaKafkaRestSchema,
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'kafka-connect-settings?': JsonSchemaKafkaConnectSchema,
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'kafka-settings?': JsonSchemaKafkaSchema,
      'schema-registry-enabled?': type('boolean').describe('Enable Schema-Registry service'),
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Kafka major version'),
      'plan?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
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
  .input(type({ name: type('string') }))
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
    type({
      name: DbaasServiceNameSchema,
      'id?': DbaasKafkaAclIdSchema,
      username: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Kafka username or username pattern'),
      resource: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))
        .describe('Kafka Schema Registry name or pattern'),
      permission: type("'schema_registry_read' | 'schema_registry_write'").describe(
        'Kafka Schema Registry permission',
      ),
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
  .input(type({ 'service-name': DbaasServiceNameSchema }))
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
  .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
    type({
      name: DbaasServiceNameSchema,
      'id?': DbaasKafkaAclIdSchema,
      username: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Kafka username or username pattern'),
      topic: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))
        .describe('Kafka topic name or pattern'),
      permission: type("'admin' | 'read' | 'readwrite' | 'write'").describe('Kafka permission'),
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
  .input(type({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }))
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
  .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
  .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
  .input(type({ name: DbaasServiceNameSchema }))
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
  .input(type({ name: DbaasServiceNameSchema }))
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
    type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      'password?': DbaasUserPasswordSchema,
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
  .input(type({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
