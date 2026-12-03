import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ name: DbaasServiceNameSchema }))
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
    type({
      name: DbaasServiceNameSchema,
      'acls?': type(
        type({
          'rules?': type(
            type({
              index: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'),
                )
                .describe('OpenSearch index pattern'),
              'permission?': EnumOpensearchRulePermissionSchema.describe('OpenSearch permission'),
            }),
          ).array(),
          'username?': DbaasUserUsernameSchema,
        }),
      )
        .array()
        .describe('List of OpenSearch ACLs'),
      'acl-enabled?': type('boolean').describe(
        'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
      ),
      'extended-acl-enabled?': type('boolean').describe(
        'Enable to enforce index rules in a limited fashion for requests that use the _mget, _msearch, and _bulk APIs',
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
  .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
  .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
    type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      'password?': DbaasUserPasswordSchema,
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
  .input(type({ name: DbaasServiceNameSchema }))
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
  .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
  .input(type({ name: DbaasServiceNameSchema }))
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
    type({
      name: DbaasServiceNameSchema,
      'max-index-count?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      )
        .or('null')
        .describe('Maximum number of indexes to keep before deleting the oldest one'),
      'keep-index-refresh-interval?': type('boolean').describe(
        "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
      ),
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'fork-from-service?': DbaasServiceNameSchema,
      'index-patterns?': type(
        type({
          'max-index-count?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          )
            .or('null')
            .describe('Maximum number of indexes to keep'),
          'sorting-algorithm?': type("'alphabetical' | 'creation_date'").describe(
            'Deletion sorting algorithm',
          ),
          'pattern?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            )
            .describe('fnmatch pattern'),
        }),
      )
        .array()
        .describe(
          "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
        ),
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'index-template?': type({
        'mapping-nested-objects-limit?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 100000n || ctx.mustBe('at most 100000')),
        )
          .or('null')
          .describe(
            'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
          ),
        'number-of-replicas?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 29n || ctx.mustBe('at most 29')),
        )
          .or('null')
          .describe('The number of replicas each primary shard has.'),
        'number-of-shards?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
          .describe('The number of primary shards that an index should have.'),
      }).describe('Template settings for all new indexes'),
      'opensearch-settings?': JsonSchemaOpensearchSchema,
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('OpenSearch major version'),
      'recovery-backup-name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Name of a backup to recover from for services that support backup names'),
      plan: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'opensearch-dashboards?': type({
        'opensearch-request-timeout?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 5000n || ctx.mustBe('at least 5000'))
          .narrow((data, ctx) => data <= 120000n || ctx.mustBe('at most 120000'))
          .describe(
            'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
          ),
        'enabled?': type('boolean').describe(
          'Enable or disable OpenSearch Dashboards (default: true)',
        ),
        'max-old-space-size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 64n || ctx.mustBe('at least 64'))
          .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
          .describe(
            'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
          ),
      }).describe('OpenSearch Dashboards settings'),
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
    type({
      name: DbaasServiceNameSchema,
      'max-index-count?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      )
        .or('null')
        .describe('Maximum number of indexes to keep before deleting the oldest one'),
      'keep-index-refresh-interval?': type('boolean').describe(
        "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
      ),
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'index-patterns?': type(
        type({
          'max-index-count?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          )
            .or('null')
            .describe('Maximum number of indexes to keep'),
          'sorting-algorithm?': type("'alphabetical' | 'creation_date'").describe(
            'Deletion sorting algorithm',
          ),
          'pattern?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            )
            .describe('fnmatch pattern'),
        }),
      )
        .array()
        .describe(
          "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
        ),
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'index-template?': type({
        'mapping-nested-objects-limit?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 100000n || ctx.mustBe('at most 100000')),
        )
          .or('null')
          .describe(
            'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
          ),
        'number-of-replicas?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 29n || ctx.mustBe('at most 29')),
        )
          .or('null')
          .describe('The number of replicas each primary shard has.'),
        'number-of-shards?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
          .describe('The number of primary shards that an index should have.'),
      }).describe('Template settings for all new indexes'),
      'opensearch-settings?': JsonSchemaOpensearchSchema,
      'version?': type('string').describe('Version'),
      'plan?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'opensearch-dashboards?': type({
        'opensearch-request-timeout?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 5000n || ctx.mustBe('at least 5000'))
          .narrow((data, ctx) => data <= 120000n || ctx.mustBe('at most 120000'))
          .describe(
            'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
          ),
        'enabled?': type('boolean').describe(
          'Enable or disable OpenSearch Dashboards (default: true)',
        ),
        'max-old-space-size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 64n || ctx.mustBe('at least 64'))
          .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
          .describe(
            'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
          ),
      }).describe('OpenSearch Dashboards settings'),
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
  .input(type({ name: type('string') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
