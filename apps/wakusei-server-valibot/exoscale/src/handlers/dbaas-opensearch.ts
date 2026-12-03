import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DbaasOpensearchAclConfigSchema,
  DbaasServiceNameSchema,
  DbaasServiceOpensearchSchema,
  DbaasUserOpensearchSecretsSchema,
  DbaasUserPasswordSchema,
  DbaasUserUsernameSchema,
  EnumOpensearchRulePermissionSchema,
  JsonSchemaOpensearchSchema,
  OperationSchema,
} from '../components'

export const getDbaasOpensearchNameAclConfig = os
  .route({
    method: 'GET',
    path: '/dbaas-opensearch/{name}/acl-config',
    tags: ['dbaas'],
    summary: 'Get DBaaS OpenSearch ACL configuration',
    successDescription: '200',
  })
  .input(v.object({ name: DbaasServiceNameSchema }))
  .output(DbaasOpensearchAclConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasOpensearchNameAclConfig = os
  .route({
    method: 'PUT',
    path: '/dbaas-opensearch/{name}/acl-config',
    tags: ['dbaas'],
    summary: 'Create a DBaaS OpenSearch ACL configuration',
    successDescription: '200',
  })
  .input(
    v.object({
      name: DbaasServiceNameSchema,
      acls: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                rules: v.array(
                  v.object({
                    index: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(249)),
                      v.description('OpenSearch index pattern'),
                    ),
                    permission: v.optional(
                      v.pipe(
                        EnumOpensearchRulePermissionSchema,
                        v.description('OpenSearch permission'),
                      ),
                    ),
                  }),
                ),
                username: DbaasUserUsernameSchema,
              }),
            ),
          ),
          v.description('List of OpenSearch ACLs'),
        ),
      ),
      'acl-enabled': v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
          ),
        ),
      ),
      'extended-acl-enabled': v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Enable to enforce index rules in a limited fashion for requests that use the _mget, _msearch, and _bulk APIs',
          ),
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasOpensearchServiceNameUserUsername = os
  .route({
    method: 'DELETE',
    path: '/dbaas-opensearch/{service-name}/user/{username}',
    tags: ['dbaas'],
    summary: 'Delete a DBaaS OpenSearch user',
    successDescription: '200',
  })
  .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasOpensearchServiceNameUser = os
  .route({
    method: 'POST',
    path: '/dbaas-opensearch/{service-name}/user',
    tags: ['dbaas'],
    summary: 'Create a DBaaS OpenSearch user',
    successDescription: '200',
  })
  .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasOpensearchServiceNameUserUsernamePasswordReset = os
  .route({
    method: 'PUT',
    path: '/dbaas-opensearch/{service-name}/user/{username}/password/reset',
    tags: ['dbaas'],
    summary: 'Reset the credentials of a DBaaS OpenSearch user',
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

export const putDbaasOpensearchNameMaintenanceStart = os
  .route({
    method: 'PUT',
    path: '/dbaas-opensearch/{name}/maintenance/start',
    tags: ['dbaas'],
    summary: 'Initiate OpenSearch maintenance update',
    successDescription: '200',
  })
  .input(v.object({ name: DbaasServiceNameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasOpensearchServiceNameUserUsernamePasswordReveal = os
  .route({
    method: 'GET',
    path: '/dbaas-opensearch/{service-name}/user/{username}/password/reveal',
    tags: ['dbaas'],
    summary: 'Reveal the secrets of a DBaaS OpenSearch user',
    successDescription: '200',
  })
  .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
  .output(DbaasUserOpensearchSecretsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasOpensearchName = os
  .route({
    method: 'GET',
    path: '/dbaas-opensearch/{name}',
    tags: ['dbaas'],
    summary: 'Get a DBaaS OpenSearch service',
    description: 'Get a DBaaS OpenSearch service',
    successDescription: '200',
  })
  .input(v.object({ name: DbaasServiceNameSchema }))
  .output(DbaasServiceOpensearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasOpensearchName = os
  .route({
    method: 'POST',
    path: '/dbaas-opensearch/{name}',
    tags: ['dbaas'],
    summary: 'Create a DBaaS OpenSearch service',
    description: 'Create a DBaaS OpenSearch service',
    successDescription: '200',
  })
  .input(
    v.object({
      name: DbaasServiceNameSchema,
      'max-index-count': v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
          ),
          v.description('Maximum number of indexes to keep before deleting the oldest one'),
        ),
      ),
      'keep-index-refresh-interval': v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
          ),
        ),
      ),
      'ip-filter': v.optional(
        v.pipe(
          v.array(v.string()),
          v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
        ),
      ),
      'termination-protection': v.optional(
        v.pipe(
          v.boolean(),
          v.description('Service is protected against termination and powering off'),
        ),
      ),
      'fork-from-service': v.optional(DbaasServiceNameSchema),
      'index-patterns': v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                'max-index-count': v.pipe(
                  v.nullable(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                    ),
                  ),
                  v.description('Maximum number of indexes to keep'),
                ),
                'sorting-algorithm': v.pipe(
                  v.picklist(['alphabetical', 'creation_date']),
                  v.description('Deletion sorting algorithm'),
                ),
                pattern: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description('fnmatch pattern'),
                ),
              }),
            ),
          ),
          v.description(
            "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
          ),
        ),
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
      'index-template': v.optional(
        v.pipe(
          v.partial(
            v.object({
              'mapping-nested-objects-limit': v.pipe(
                v.nullable(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                    v.maxValue(100000n),
                  ),
                ),
                v.description(
                  'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
                ),
              ),
              'number-of-replicas': v.pipe(
                v.nullable(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                    v.maxValue(29n),
                  ),
                ),
                v.description('The number of replicas each primary shard has.'),
              ),
              'number-of-shards': v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(1024n),
                ),
                v.description('The number of primary shards that an index should have.'),
              ),
            }),
          ),
          v.description('Template settings for all new indexes'),
        ),
      ),
      'opensearch-settings': v.optional(JsonSchemaOpensearchSchema),
      version: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('OpenSearch major version')),
      ),
      'recovery-backup-name': v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Name of a backup to recover from for services that support backup names'),
        ),
      ),
      plan: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Subscription plan'),
      ),
      'opensearch-dashboards': v.optional(
        v.pipe(
          v.partial(
            v.object({
              'opensearch-request-timeout': v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(5000n),
                  v.maxValue(120000n),
                ),
                v.description(
                  'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
                ),
              ),
              enabled: v.pipe(
                v.boolean(),
                v.description('Enable or disable OpenSearch Dashboards (default: true)'),
              ),
              'max-old-space-size': v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(64n),
                  v.maxValue(1024n),
                ),
                v.description(
                  'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
                ),
              ),
            }),
          ),
          v.description('OpenSearch Dashboards settings'),
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasOpensearchName = os
  .route({
    method: 'PUT',
    path: '/dbaas-opensearch/{name}',
    tags: ['dbaas'],
    summary: 'Update a DBaaS OpenSearch service',
    description: 'Update a DBaaS OpenSearch service',
    successDescription: '200',
  })
  .input(
    v.object({
      name: DbaasServiceNameSchema,
      'max-index-count': v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
          ),
          v.description('Maximum number of indexes to keep before deleting the oldest one'),
        ),
      ),
      'keep-index-refresh-interval': v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
          ),
        ),
      ),
      'ip-filter': v.optional(
        v.pipe(
          v.array(v.string()),
          v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
        ),
      ),
      'termination-protection': v.optional(
        v.pipe(
          v.boolean(),
          v.description('Service is protected against termination and powering off'),
        ),
      ),
      'index-patterns': v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                'max-index-count': v.pipe(
                  v.nullable(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                    ),
                  ),
                  v.description('Maximum number of indexes to keep'),
                ),
                'sorting-algorithm': v.pipe(
                  v.picklist(['alphabetical', 'creation_date']),
                  v.description('Deletion sorting algorithm'),
                ),
                pattern: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description('fnmatch pattern'),
                ),
              }),
            ),
          ),
          v.description(
            "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
          ),
        ),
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
      'index-template': v.optional(
        v.pipe(
          v.partial(
            v.object({
              'mapping-nested-objects-limit': v.pipe(
                v.nullable(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                    v.maxValue(100000n),
                  ),
                ),
                v.description(
                  'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
                ),
              ),
              'number-of-replicas': v.pipe(
                v.nullable(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                    v.maxValue(29n),
                  ),
                ),
                v.description('The number of replicas each primary shard has.'),
              ),
              'number-of-shards': v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(1024n),
                ),
                v.description('The number of primary shards that an index should have.'),
              ),
            }),
          ),
          v.description('Template settings for all new indexes'),
        ),
      ),
      'opensearch-settings': v.optional(JsonSchemaOpensearchSchema),
      version: v.optional(v.pipe(v.string(), v.description('Version'))),
      plan: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Subscription plan'),
        ),
      ),
      'opensearch-dashboards': v.optional(
        v.pipe(
          v.partial(
            v.object({
              'opensearch-request-timeout': v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(5000n),
                  v.maxValue(120000n),
                ),
                v.description(
                  'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
                ),
              ),
              enabled: v.pipe(
                v.boolean(),
                v.description('Enable or disable OpenSearch Dashboards (default: true)'),
              ),
              'max-old-space-size': v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(64n),
                  v.maxValue(1024n),
                ),
                v.description(
                  'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
                ),
              ),
            }),
          ),
          v.description('OpenSearch Dashboards settings'),
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasOpensearchName = os
  .route({
    method: 'DELETE',
    path: '/dbaas-opensearch/{name}',
    tags: ['dbaas'],
    summary: 'Delete a OpenSearch service',
    successDescription: '200',
  })
  .input(v.object({ name: v.string() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
