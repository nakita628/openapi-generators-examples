import { os } from '@orpc/server'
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

export const getDbaasKafkaName = os
  .route({
    method: 'GET',
    path: '/dbaas-kafka/{name}',
    tags: ['dbaas'],
    summary: 'Get a DBaaS Kafka service',
    successDescription: '200',
  })
  .input(v.object({ name: DbaasServiceNameSchema }))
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
          v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
        ),
      ),
      'schema-registry-settings': v.optional(JsonSchemaSchemaRegistrySchema),
      'kafka-rest-settings': v.optional(JsonSchemaKafkaRestSchema),
      'termination-protection': v.optional(
        v.pipe(
          v.boolean(),
          v.description('Service is protected against termination and powering off'),
        ),
      ),
      'kafka-connect-settings': v.optional(JsonSchemaKafkaConnectSchema),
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
      'kafka-settings': v.optional(JsonSchemaKafkaSchema),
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
          v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
        ),
      ),
      'schema-registry-settings': v.optional(JsonSchemaSchemaRegistrySchema),
      'kafka-rest-settings': v.optional(JsonSchemaKafkaRestSchema),
      'termination-protection': v.optional(
        v.pipe(
          v.boolean(),
          v.description('Service is protected against termination and powering off'),
        ),
      ),
      'kafka-connect-settings': v.optional(JsonSchemaKafkaConnectSchema),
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
      'kafka-settings': v.optional(JsonSchemaKafkaSchema),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasKafkaName = os
  .route({
    method: 'DELETE',
    path: '/dbaas-kafka/{name}',
    tags: ['dbaas'],
    summary: 'Delete a Kafka service',
    successDescription: '200',
  })
  .input(v.object({ name: v.string() }))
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
    v.object({
      name: DbaasServiceNameSchema,
      id: v.optional(DbaasKafkaAclIdSchema),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasKafkaServiceNameConnectPasswordReveal = os
  .route({
    method: 'GET',
    path: '/dbaas-kafka/{service-name}/connect/password/reveal',
    tags: ['dbaas'],
    summary: 'Reveal the secrets for DBaaS Kafka Connect',
    successDescription: '200',
  })
  .input(v.object({ 'service-name': DbaasServiceNameSchema }))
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
  .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
    v.object({
      name: DbaasServiceNameSchema,
      id: v.optional(DbaasKafkaAclIdSchema),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasKafkaNameSchemaRegistryAclConfigAclId = os
  .route({
    method: 'DELETE',
    path: '/dbaas-kafka/{name}/schema-registry/acl-config/{acl-id}',
    tags: ['dbaas'],
    summary: 'Delete a Kafka ACL entry',
    successDescription: '200',
  })
  .input(v.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }))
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
  .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
  .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
  .input(v.object({ name: DbaasServiceNameSchema }))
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
  .input(v.object({ name: DbaasServiceNameSchema }))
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
    v.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      password: v.optional(DbaasUserPasswordSchema),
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
  .input(v.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
