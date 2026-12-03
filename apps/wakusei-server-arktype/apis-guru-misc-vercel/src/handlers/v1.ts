import { os } from '@orpc/server'
import { type } from 'arktype'

export const getV1DeploymentsDeploymentIdChecks = os
  .route({
    method: 'GET',
    path: '/v1/deployments/{deploymentId}/checks',
    tags: ['checks'],
    summary: 'Retrieve a list of all checks',
    description: 'List all of the checks created for a deployment.',
  })
  .input(
    type({
      deploymentId: type('string').describe('The deployment to get all checks for'),
      'teamId?': type('string'),
    }),
  )
  .output(
    type({
      checks: type(
        type({
          'completedAt?': 'number',
          'conclusion?': "'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped' | 'stale'",
          createdAt: 'number',
          'detailsUrl?': 'string',
          id: 'string',
          integrationId: 'string',
          name: 'string',
          'output?': type({
            'metrics?': type({
              CLS: type({
                'previousValue?': 'number',
                source: "'web-vitals'",
                value: 'number | null',
              }),
              FCP: type({
                'previousValue?': 'number',
                source: "'web-vitals'",
                value: 'number | null',
              }),
              LCP: type({
                'previousValue?': 'number',
                source: "'web-vitals'",
                value: 'number | null',
              }),
              TBT: type({
                'previousValue?': 'number',
                source: "'web-vitals'",
                value: 'number | null',
              }),
              'virtualExperienceScore?': type({
                'previousValue?': 'number',
                source: "'web-vitals'",
                value: 'number | null',
              }),
            }),
          }),
          'path?': 'string',
          rerequestable: 'boolean',
          'startedAt?': 'number',
          status: "'registered' | 'running' | 'completed'",
          updatedAt: 'number',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DeploymentsDeploymentIdChecks = os
  .route({
    method: 'POST',
    path: '/v1/deployments/{deploymentId}/checks',
    tags: ['checks'],
    summary: 'Creates a new Check',
    description:
      'Creates a new check. This endpoint must be called with an OAuth2 or it will produce a 400 error.',
  })
  .input(
    type({
      deploymentId: type('string').describe('The deployment to create the check for.'),
      'teamId?': type('string'),
      blocking: type('boolean').describe(
        'Whether the check should block a deployment from succeeding',
      ),
      'detailsUrl?': type('string').describe('URL to display for further details'),
      'externalId?': type('string').describe(
        'An identifier that can be used as an external reference',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the check being created'),
      'path?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Path of the page that is being checked'),
      'rerequestable?': type('boolean').describe(
        'Whether a user should be able to request for the check to be rerun if it fails',
      ),
    }),
  )
  .output(
    type({
      blocking: 'boolean',
      'completedAt?': 'number',
      'conclusion?': "'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped' | 'stale'",
      createdAt: 'number',
      deploymentId: 'string',
      'detailsUrl?': 'string',
      'externalId?': 'string',
      id: 'string',
      integrationId: 'string',
      name: 'string',
      'output?': type({
        'metrics?': type({
          CLS: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          FCP: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          LCP: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          TBT: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          'virtualExperienceScore?': type({
            'previousValue?': 'number',
            source: "'web-vitals'",
            value: 'number | null',
          }),
        }),
      }),
      'path?': 'string',
      'rerequestable?': 'boolean',
      'startedAt?': 'number',
      status: "'registered' | 'running' | 'completed'",
      updatedAt: 'number',
    }).describe('From T, pick a set of properties whose keys are in the union K'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DeploymentsDeploymentIdChecksCheckId = os
  .route({
    method: 'GET',
    path: '/v1/deployments/{deploymentId}/checks/{checkId}',
    tags: ['checks'],
    summary: 'Get a single check',
    description: 'Return a detailed response for a single check.',
  })
  .input(
    type({
      deploymentId: type('string').describe('The deployment to get the check for.'),
      checkId: type('string').describe('The check to fetch'),
      'teamId?': type('string'),
    }),
  )
  .output(
    type({
      'createdAt?': 'number | null',
      creator: 'string',
      domain: 'string',
      id: 'string',
      name: 'string',
      recordType: "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
      'ttl?': 'number',
      type: "'record' | 'record-sys'",
      value: 'string',
    }).describe('From T, pick a set of properties whose keys are in the union K'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1DeploymentsDeploymentIdChecksCheckId = os
  .route({
    method: 'PATCH',
    path: '/v1/deployments/{deploymentId}/checks/{checkId}',
    tags: ['checks'],
    summary: 'Update a check',
    description:
      'Update an existing check. This endpoint must be called with an OAuth2 or it will produce a 400 error.',
  })
  .input(
    type({
      deploymentId: type('string').describe('The deployment to update the check for.'),
      checkId: type('string').describe('The check being updated'),
      'teamId?': type('string'),
      'conclusion?': type("'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped'").describe(
        'The result of the check being run',
      ),
      'detailsUrl?': type('string').describe(
        'A URL a user may visit to see more information about the check',
      ),
      'externalId?': type('string').describe(
        'An identifier that can be used as an external reference',
      ),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the check being created'),
      'output?': type({
        'metrics?': type({
          CLS: type({
            'previousValue?': type('number').describe(
              'Previous Cumulative Layout Shift value to display a delta',
            ),
            source: "'web-vitals'",
            value: type('number | null').describe('Cumulative Layout Shift value'),
          }),
          FCP: type({
            'previousValue?': type('number').describe(
              'Previous First Contentful Paint value to display a delta',
            ),
            source: "'web-vitals'",
            value: type('number | null').describe('First Contentful Paint value'),
          }),
          LCP: type({
            'previousValue?': type('number').describe(
              'Previous Largest Contentful Paint value to display a delta',
            ),
            source: "'web-vitals'",
            value: type('number | null').describe('Largest Contentful Paint value'),
          }),
          TBT: type({
            'previousValue?': type('number').describe(
              'Previous Total Blocking Time value to display a delta',
            ),
            source: "'web-vitals'",
            value: type('number | null').describe('Total Blocking Time value'),
          }),
          'virtualExperienceScore?': type({
            'previousValue?': type('number.integer >= 0 & number.integer <= 100').describe(
              'A previous Virtual Experience Score value to display a delta, between 0 and 100',
            ),
            source: "'web-vitals'",
            value: type('number.integer >= 0 & number.integer <= 100 | null').describe(
              'The calculated Virtual Experience Score value, between 0 and 100',
            ),
          }),
          '+': 'reject',
        }).describe('Metrics about the page'),
      }).describe('The results of the check Run'),
      'path?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Path of the page that is being checked'),
      'status?': type("'running' | 'completed'").describe('The current status of the check'),
    }),
  )
  .output(
    type({
      blocking: 'boolean',
      'completedAt?': 'number',
      'conclusion?': "'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped' | 'stale'",
      createdAt: 'number',
      deploymentId: 'string',
      'detailsUrl?': 'string',
      'externalId?': 'string',
      id: 'string',
      integrationId: 'string',
      name: 'string',
      'output?': type({
        'metrics?': type({
          CLS: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          FCP: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          LCP: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          TBT: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          'virtualExperienceScore?': type({
            'previousValue?': 'number',
            source: "'web-vitals'",
            value: 'number | null',
          }),
        }),
      }),
      'path?': 'string',
      'rerequestable?': 'boolean',
      'startedAt?': 'number',
      status: "'registered' | 'running' | 'completed'",
      updatedAt: 'number',
    }).describe('From T, pick a set of properties whose keys are in the union K'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DeploymentsDeploymentIdChecksCheckIdRerequest = os
  .route({
    method: 'POST',
    path: '/v1/deployments/{deploymentId}/checks/{checkId}/rerequest',
    tags: ['checks'],
    summary: 'Rerequest a check',
    description: 'Rerequest a selected check that has failed.',
  })
  .input(
    type({
      deploymentId: type('string').describe('The deployment to rerun the check for.'),
      checkId: type('string').describe('The check to rerun'),
      'teamId?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1DomainsRecordsRecordId = os
  .route({
    method: 'PATCH',
    path: '/v1/domains/records/{recordId}',
    tags: ['dns'],
    summary: 'Update an existing DNS record',
    description: 'Updates an existing DNS record for a domain name.',
  })
  .input(
    type({
      recordId: type('string').describe('The id of the DNS record'),
      'teamId?': type('string'),
      'mxPriority?': type('number.integer | null').describe(
        'The MX priority value of the DNS record',
      ),
      'name?': type('string | null').describe('The name of the DNS record'),
      'srv?': type(
        type({
          port: type('number.integer | null').describe(''),
          priority: type('number.integer | null').describe(''),
          target: type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          )
            .or('null')
            .describe(''),
          weight: type('number.integer | null').describe(''),
          '+': 'reject',
        }),
      ).or('null'),
      'ttl?': type('number.integer >= 60 & number.integer <= 2147483647 | null').describe(
        'The Time to live (TTL) value of the DNS record',
      ),
      'type?': type(
        "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS' | null",
      ).describe('The type of the DNS record'),
      'value?': type('string | null').describe('The value of the DNS record'),
    }),
  )
  .output(
    type({
      'createdAt?': 'number | null',
      creator: 'string',
      domain: 'string',
      id: 'string',
      name: 'string',
      recordType: "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
      'ttl?': 'number',
      type: "'record' | 'record-sys'",
      value: 'string',
    }).describe('From T, pick a set of properties whose keys are in the union K'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IntegrationsConfigurationId = os
  .route({
    method: 'GET',
    path: '/v1/integrations/configuration/{id}',
    tags: ['integrations'],
    summary: 'Retrieve an integration configuration',
    description:
      'Allows to retrieve a the configuration with the provided id in case it exists. The authenticated user or team must be the owner of the config in order to access it.',
  })
  .input(
    type({
      id: type('string').describe('ID of the configuration to check'),
      'teamId?': type('string'),
    }),
  )
  .output(
    type(
      type({
        'completedAt?': type('number').describe(
          'A timestamp that tells you when the configuration was installed successfully',
        ),
        createdAt: type('number').describe(
          'A timestamp that tells you when the configuration was created',
        ),
        'deletedAt?': type('number | null').describe(
          'A timestamp that tells you when the configuration was updated.',
        ),
        'disabledAt?': type('number').describe(
          "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
        ),
        id: type('string').describe('The unique identifier of the configuration'),
        integrationId: type('string').describe(
          'The unique identifier of the app the configuration was created for',
        ),
        'oauthConfiguration?': type('boolean').describe(
          'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
        ),
        ownerId: type('string').describe('The user or team ID that owns the configuration'),
        'projects?': type('string[]').describe(
          'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
        ),
        'removedLogDrainsAt?': 'number',
        'removedProjectEnvsAt?': 'number',
        'removedTokensAt?': 'number',
        'removedWebhooksAt?': 'number',
        scopes: type('string[]').describe(
          'The resources that are allowed to be accessed by the configuration.',
        ),
        'scopesQueue?': type(
          type({
            'confirmedAt?': 'number',
            note: 'string',
            requestedAt: 'number',
            scopes: type({
              added: type(
                type.enumerated(
                  'read:integration-configuration',
                  'read-write:integration-configuration',
                  'read:deployment',
                  'read-write:deployment',
                  'read-write:deployment-check',
                  'read:project',
                  'read-write:project',
                  'read-write:project-env-vars',
                  'read-write:global-project-env-vars',
                  'read:team',
                  'read:user',
                  'read-write:log-drain',
                  'read:domain',
                  'read-write:domain',
                  'read-write:edge-config',
                  'read-write:otel-endpoint',
                  'read:monitoring',
                ),
              ).array(),
              upgraded: type(
                type.enumerated(
                  'read:integration-configuration',
                  'read-write:integration-configuration',
                  'read:deployment',
                  'read-write:deployment',
                  'read-write:deployment-check',
                  'read:project',
                  'read-write:project',
                  'read-write:project-env-vars',
                  'read-write:global-project-env-vars',
                  'read:team',
                  'read:user',
                  'read-write:log-drain',
                  'read:domain',
                  'read-write:domain',
                  'read-write:edge-config',
                  'read-write:otel-endpoint',
                  'read:monitoring',
                ),
              ).array(),
            }),
          }),
        ).array(),
        slug: type('string').describe(
          'The slug of the integration the configuration is created for.',
        ),
        'source?': type("'marketplace' | 'deploy-button' | 'oauth' | 'external'").describe(
          'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
        ),
        'teamId?': type('string | null').describe(
          'When the configuration was created for a team, this will show the ID of the team.',
        ),
        type: "'integration-configuration'",
        updatedAt: type('number').describe(
          'A timestamp that tells you when the configuration was updated.',
        ),
        userId: type('string').describe('The ID of the user that created the configuration.'),
      }).describe('Make all properties in T optional'),
    ).or(
      type({
        'canConfigureOpenTelemetry?': 'boolean',
        'completedAt?': type('number').describe(
          'A timestamp that tells you when the configuration was installed successfully',
        ),
        createdAt: type('number').describe(
          'A timestamp that tells you when the configuration was created',
        ),
        'disabledAt?': type('number').describe(
          "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
        ),
        id: type('string').describe('The unique identifier of the configuration'),
        integrationId: type('string').describe(
          'The unique identifier of the app the configuration was created for',
        ),
        'oauthConfiguration?': type('boolean').describe(
          'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
        ),
        ownerId: type('string').describe('The user or team ID that owns the configuration'),
        projectSelection: type("'selected' | 'all'").describe(
          'A string representing the permission for projects. Possible values are `all` or `selected`.',
        ),
        'projects?': type('string[]').describe(
          'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
        ),
        scopes: type('string[]').describe(
          'The resources that are allowed to be accessed by the configuration.',
        ),
        slug: type('string').describe(
          'The slug of the integration the configuration is created for.',
        ),
        'source?': type("'marketplace' | 'deploy-button' | 'oauth' | 'external'").describe(
          'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
        ),
        'teamId?': type('string | null').describe(
          'When the configuration was created for a team, this will show the ID of the team.',
        ),
        updatedAt: type('number').describe(
          'A timestamp that tells you when the configuration was updated.',
        ),
        userId: type('string').describe('The ID of the user that created the configuration.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1IntegrationsConfigurationId = os
  .route({
    method: 'DELETE',
    path: '/v1/integrations/configuration/{id}',
    tags: ['integrations'],
    summary: 'Delete an integration configuration',
    description:
      'Allows to remove the configuration with the `id` provided in the parameters. The configuration and all of its resources will be removed. This includes Webhooks, LogDrains and Project Env variables.',
    successStatus: 204,
    successDescription: 'The configuration was successfully removed',
  })
  .input(type({ id: type('string'), 'teamId?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IntegrationsConfigurations = os
  .route({
    method: 'GET',
    path: '/v1/integrations/configurations',
    tags: ['integrations'],
    summary: 'Get configurations for the authenticated user or team',
    description:
      'Allows to retrieve all configurations for an authenticated integration. When the `project` view is used, configurations generated for the authorization flow will be filtered out of the results.',
    successDescription: 'The list of configurations for the authenticated user',
  })
  .input(type({ view: type("'account' | 'project'"), 'teamId?': type('string') }))
  .output(
    type(
      type(
        type({
          'completedAt?': type('number').describe(
            'A timestamp that tells you when the configuration was installed successfully',
          ),
          createdAt: type('number').describe(
            'A timestamp that tells you when the configuration was created',
          ),
          'deletedAt?': type('number | null').describe(
            'A timestamp that tells you when the configuration was updated.',
          ),
          'disabledAt?': type('number').describe(
            "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
          ),
          id: type('string').describe('The unique identifier of the configuration'),
          integrationId: type('string').describe(
            'The unique identifier of the app the configuration was created for',
          ),
          'oauthConfiguration?': type('boolean').describe(
            'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
          ),
          ownerId: type('string').describe('The user or team ID that owns the configuration'),
          'projects?': type('string[]').describe(
            'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
          ),
          'removedLogDrainsAt?': 'number',
          'removedProjectEnvsAt?': 'number',
          'removedTokensAt?': 'number',
          'removedWebhooksAt?': 'number',
          scopes: type('string[]').describe(
            'The resources that are allowed to be accessed by the configuration.',
          ),
          'scopesQueue?': type(
            type({
              'confirmedAt?': 'number',
              note: 'string',
              requestedAt: 'number',
              scopes: type({
                added: type(
                  type.enumerated(
                    'read:integration-configuration',
                    'read-write:integration-configuration',
                    'read:deployment',
                    'read-write:deployment',
                    'read-write:deployment-check',
                    'read:project',
                    'read-write:project',
                    'read-write:project-env-vars',
                    'read-write:global-project-env-vars',
                    'read:team',
                    'read:user',
                    'read-write:log-drain',
                    'read:domain',
                    'read-write:domain',
                    'read-write:edge-config',
                    'read-write:otel-endpoint',
                    'read:monitoring',
                  ),
                ).array(),
                upgraded: type(
                  type.enumerated(
                    'read:integration-configuration',
                    'read-write:integration-configuration',
                    'read:deployment',
                    'read-write:deployment',
                    'read-write:deployment-check',
                    'read:project',
                    'read-write:project',
                    'read-write:project-env-vars',
                    'read-write:global-project-env-vars',
                    'read:team',
                    'read:user',
                    'read-write:log-drain',
                    'read:domain',
                    'read-write:domain',
                    'read-write:edge-config',
                    'read-write:otel-endpoint',
                    'read:monitoring',
                  ),
                ).array(),
              }),
            }),
          ).array(),
          slug: type('string').describe(
            'The slug of the integration the configuration is created for.',
          ),
          'source?': type("'marketplace' | 'deploy-button' | 'oauth' | 'external'").describe(
            'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
          ),
          'teamId?': type('string | null').describe(
            'When the configuration was created for a team, this will show the ID of the team.',
          ),
          type: "'integration-configuration'",
          updatedAt: type('number').describe(
            'A timestamp that tells you when the configuration was updated.',
          ),
          userId: type('string').describe('The ID of the user that created the configuration.'),
        }).describe('Make all properties in T optional'),
      ).array(),
    ).or(
      type(
        type({
          'completedAt?': type('number').describe(
            'A timestamp that tells you when the configuration was installed successfully',
          ),
          createdAt: type('number').describe(
            'A timestamp that tells you when the configuration was created',
          ),
          'deletedAt?': type('number | null').describe(
            'A timestamp that tells you when the configuration was updated.',
          ),
          'disabledAt?': type('number').describe(
            "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
          ),
          id: type('string').describe('The unique identifier of the configuration'),
          integration: type({
            'assignedBetaLabelAt?': 'number',
            category: 'string',
            'flags?': 'string[]',
            icon: 'string',
            isLegacy: 'boolean',
            name: 'string',
          }),
          integrationId: type('string').describe(
            'The unique identifier of the app the configuration was created for',
          ),
          'oauthConfiguration?': type('boolean').describe(
            'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
          ),
          ownerId: type('string').describe('The user or team ID that owns the configuration'),
          'projects?': type('string[]').describe(
            'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
          ),
          'removedLogDrainsAt?': 'number',
          'removedProjectEnvsAt?': 'number',
          'removedTokensAt?': 'number',
          'removedWebhooksAt?': 'number',
          scopes: type('string[]').describe(
            'The resources that are allowed to be accessed by the configuration.',
          ),
          'scopesQueue?': type(
            type({
              'confirmedAt?': 'number',
              note: 'string',
              requestedAt: 'number',
              scopes: type({
                added: type(
                  type.enumerated(
                    'read:integration-configuration',
                    'read-write:integration-configuration',
                    'read:deployment',
                    'read-write:deployment',
                    'read-write:deployment-check',
                    'read:project',
                    'read-write:project',
                    'read-write:project-env-vars',
                    'read-write:global-project-env-vars',
                    'read:team',
                    'read:user',
                    'read-write:log-drain',
                    'read:domain',
                    'read-write:domain',
                    'read-write:edge-config',
                    'read-write:otel-endpoint',
                    'read:monitoring',
                  ),
                ).array(),
                upgraded: type(
                  type.enumerated(
                    'read:integration-configuration',
                    'read-write:integration-configuration',
                    'read:deployment',
                    'read-write:deployment',
                    'read-write:deployment-check',
                    'read:project',
                    'read-write:project',
                    'read-write:project-env-vars',
                    'read-write:global-project-env-vars',
                    'read:team',
                    'read:user',
                    'read-write:log-drain',
                    'read:domain',
                    'read-write:domain',
                    'read-write:edge-config',
                    'read-write:otel-endpoint',
                    'read:monitoring',
                  ),
                ).array(),
              }),
            }),
          ).array(),
          slug: type('string').describe(
            'The slug of the integration the configuration is created for.',
          ),
          'source?': type("'marketplace' | 'deploy-button' | 'oauth' | 'external'").describe(
            'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
          ),
          'teamId?': type('string | null').describe(
            'When the configuration was created for a team, this will show the ID of the team.',
          ),
          type: "'integration-configuration'",
          updatedAt: type('number').describe(
            'A timestamp that tells you when the configuration was updated.',
          ),
          userId: type('string').describe('The ID of the user that created the configuration.'),
        }),
      ).array(),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IntegrationsGitNamespaces = os
  .route({
    method: 'GET',
    path: '/v1/integrations/git-namespaces',
    tags: ['integrations'],
    summary: 'List git namespaces by provider',
    description:
      'Lists git namespaces for a supported provider. Supported providers are `github`, `gitlab` and `bitbucket`. If the provider is not provided, it will try to obtain it from the user that authenticated the request.',
  })
  .input(
    type({ 'provider?': type("'github' | 'gitlab' | 'bitbucket'"), 'teamId?': type('string') }),
  )
  .output(
    type(
      type({
        id: 'string | number',
        'name?': 'string',
        ownerType: 'string',
        provider: 'string',
        slug: 'string',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1IntegrationsLogDrainsId = os
  .route({
    method: 'DELETE',
    path: '/v1/integrations/log-drains/{id}',
    tags: ['logDrains'],
    summary: 'Deletes the Integration log drain with the provided `id`',
    description:
      'Deletes the Integration log drain with the provided `id`. When using an OAuth2 Token, the log drain can be deleted only if the integration owns it.',
    successStatus: 204,
    successDescription: 'The log drain was successfully deleted',
  })
  .input(
    type({
      id: type('string').describe('ID of the log drain to be deleted'),
      'teamId?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IntegrationsSearchRepo = os
  .route({
    method: 'GET',
    path: '/v1/integrations/search-repo',
    tags: ['integrations'],
    summary: 'List git repositories linked to namespace by provider',
    description:
      'Lists git repositories linked to a namespace `id` for a supported provider. A specific namespace `id` can be obtained via the `git-namespaces`  endpoint. Supported providers are `github`, `gitlab` and `bitbucket`. If the provider or namespace is not provided, it will try to obtain it from the user that authenticated the request.',
  })
  .input(
    type({
      'query?': type('string'),
      'namespaceId?': type(
        type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      ).or('null'),
      'provider?': type("'github' | 'gitlab' | 'bitbucket'"),
      'installationId?': type('string'),
      'teamId?': type('string'),
    }),
  )
  .output(
    type({
      gitAccount: type({
        namespaceId: 'string | number | null',
        provider: "'github' | 'gitlab' | 'bitbucket'",
      }),
      repos: type(
        type({
          defaultBranch: 'string',
          id: 'string | number',
          name: 'string',
          namespace: 'string',
          ownerType: "'team' | 'user'",
          private: 'boolean',
          slug: 'string',
          updatedAt: 'number',
          url: 'string',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LogDrains = os
  .route({
    method: 'GET',
    path: '/v1/log-drains',
    tags: ['logDrains'],
    summary: 'Retrieves a list of Configurable Log Drains',
    description:
      'Retrieves a list of Configurable Log Drains. This endpoint must be called with a team AccessToken (integration OAuth2 clients are not allowed). Only log drains owned by the authenticated team can be accessed.',
  })
  .input(type({ 'projectId?': type('string').and(/^[a-zA-z0-9_]+$/), 'teamId?': type('string') }))
  .output(
    type(
      type({
        'branch?': type('string').describe('The branch to filter logs by'),
        'configurationId?': type('string').describe(
          'The ID of the related integration configuration',
        ),
        createdAt: type('number').describe(
          'A number containing the date when the log-drain was created in in milliseconds',
        ),
        deliveryFormat: type("'json' | 'ndjson' | 'syslog'").describe(
          'The log-drain defined delivery format',
        ),
        'environment?': type("'preview' | 'production'").describe(
          'The environment to filter logs by',
        ),
        'headers?': type({ '[string]': 'string' }).describe(
          'Construct a type with a set of properties K of type T',
        ),
        id: type('string').describe('The log-drain id'),
        ownerId: type('string').describe('The unique ID of the team the deployment belongs to'),
        'projectIds?': type('string[]').describe(
          'The ID of the projects the deployment is associated with',
        ),
        'sources?': type(
          type("'static' | 'lambda' | 'build' | 'edge' | 'external'").describe(
            'The log-drain defined sources',
          ),
        )
          .array()
          .describe('The log-drain defined sources'),
        type: type("'json' | 'ndjson' | 'syslog'").describe(
          'The log-drain defined delivery format',
        ),
        url: type('string').describe('A string with the URL of the log-drain'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1LogDrains = os
  .route({
    method: 'POST',
    path: '/v1/log-drains',
    tags: ['logDrains'],
    summary: 'Creates a Configurable Log Drain',
    description:
      'Creates a configurable log drain. This endpoint must be called with a team AccessToken (integration OAuth2 clients are not allowed)',
  })
  .input(
    type({
      'teamId?': type('string'),
      'branch?': type('string').describe('The branch regexp of log drain'),
      deliveryFormat: type("'json' | 'ndjson'").describe('The delivery log format'),
      'environment?': type("'preview' | 'production'").describe('The environment of log drain'),
      'headers?': type({ '[string]': 'string' }).describe(
        'Headers to be sent together with the request',
      ),
      'projectIds?': type(type(type('string').and(/^[a-zA-z0-9_]+$/)).array()).and(
        type('1 <= unknown[] <= 50'),
      ),
      sources: type(type("'static' | 'lambda' | 'build' | 'edge' | 'external'").array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      url: type('string.url')
        .and(/^(http|https)?:\/\//)
        .describe('The log drain url'),
    }),
  )
  .output(
    type({
      'branch?': type('string').describe('The branch to filter logs by'),
      'configurationId?': type('string').describe(
        'The ID of the related integration configuration',
      ),
      createdAt: type('number').describe(
        'A number containing the date when the log-drain was created in in milliseconds',
      ),
      deliveryFormat: type("'json' | 'ndjson' | 'syslog'").describe(
        'The log-drain defined delivery format',
      ),
      'environment?': type("'preview' | 'production'").describe(
        'The environment to filter logs by',
      ),
      'headers?': type({ '[string]': 'string' }).describe(
        'The key/value pairs that will be sent as headers to the log-drain',
      ),
      id: type('string').describe('The log-drain id'),
      ownerId: type('string').describe('The unique ID of the team the deployment belongs to'),
      'projectIds?': type('string[]').describe(
        'The ID of the projects the deployment is associated with',
      ),
      'secret?': type('string').describe('The secret to validate the log-drain payload'),
      'sources?': type(
        type("'static' | 'lambda' | 'build' | 'edge' | 'external'").describe(
          'The log-drain defined sources',
        ),
      )
        .array()
        .describe('The log-drain defined sources'),
      type: type("'json' | 'ndjson' | 'syslog'").describe('The log-drain defined delivery format'),
      url: type('string').describe('A string with the URL of the log-drain'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LogDrainsId = os
  .route({
    method: 'GET',
    path: '/v1/log-drains/{id}',
    tags: ['logDrains'],
    summary: 'Retrieves a Configurable Log Drain',
    description:
      'Retrieves a Configurable Log Drain. This endpoint must be called with a team AccessToken (integration OAuth2 clients are not allowed). Only log drains owned by the authenticated team can be accessed.',
  })
  .input(type({ id: type('string'), 'teamId?': type('string') }))
  .output(
    type({
      'branch?': type('string').describe('The branch to filter logs by'),
      'configurationId?': type('string').describe(
        'The ID of the related integration configuration',
      ),
      createdAt: type('number').describe(
        'A number containing the date when the log-drain was created in in milliseconds',
      ),
      deliveryFormat: type("'json' | 'ndjson' | 'syslog'").describe(
        'The log-drain defined delivery format',
      ),
      'environment?': type("'preview' | 'production'").describe(
        'The environment to filter logs by',
      ),
      'headers?': type({ '[string]': 'string' }).describe(
        'Construct a type with a set of properties K of type T',
      ),
      id: type('string').describe('The log-drain id'),
      ownerId: type('string').describe('The unique ID of the team the deployment belongs to'),
      'projectIds?': type('string[]').describe(
        'The ID of the projects the deployment is associated with',
      ),
      'sources?': type(
        type("'static' | 'lambda' | 'build' | 'edge' | 'external'").describe(
          'The log-drain defined sources',
        ),
      )
        .array()
        .describe('The log-drain defined sources'),
      type: type("'json' | 'ndjson' | 'syslog'").describe('The log-drain defined delivery format'),
      url: type('string').describe('A string with the URL of the log-drain'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1LogDrainsId = os
  .route({
    method: 'DELETE',
    path: '/v1/log-drains/{id}',
    tags: ['logDrains'],
    summary: 'Deletes a Configurable Log Drain',
    description:
      'Deletes a Configurable Log Drain. This endpoint must be called with a team AccessToken (integration OAuth2 clients are not allowed). Only log drains owned by the authenticated team can be deleted.',
    successStatus: 204,
  })
  .input(type({ id: type('string'), 'teamId?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsIdOrNameEnvId = os
  .route({
    method: 'GET',
    path: '/v1/projects/{idOrName}/env/{id}',
    tags: ['projects'],
    summary: 'Retrieve the decrypted value of an environment variable of a project by id',
    description: 'Retrieve the environment variable for a given project.',
  })
  .input(
    type({
      idOrName: type('string').describe('The unique project identifier or the project name'),
      id: type('string').describe(
        'The unique ID for the environment variable to get the decrypted value.',
      ),
      'teamId?': type('string'),
    }),
  )
  .output(
    type({
      'configurationId?': 'string | null',
      'createdAt?': 'number',
      'createdBy?': 'string | null',
      'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
      'edgeConfigId?': 'string | null',
      'edgeConfigTokenId?': 'string | null',
      'gitBranch?': 'string',
      'id?': 'string',
      key: 'string',
      'target?': type(
        type("'production' | 'preview' | 'development' | 'preview' | 'development'").array(),
      ).or("'production' | 'preview' | 'development' | 'preview' | 'development'"),
      type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
      'updatedAt?': 'number',
      'updatedBy?': 'string | null',
      value: 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Teams = os
  .route({
    method: 'POST',
    path: '/v1/teams',
    tags: ['teams'],
    summary: 'Create a Team',
    description:
      'Create a new Team under your account. You need to send a POST request with the desired Team slug, and optionally the Team name.',
    successDescription: 'The team was created successfuly',
  })
  .input(
    type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The desired name for the Team. It will be generated from the provided slug if nothing is provided',
        ),
      slug: type('string')
        .narrow((data, ctx) => [...data].length <= 48 || ctx.mustBe('at most 48 characters'))
        .describe('The desired slug for the Team'),
      '+': 'reject',
    }),
  )
  .output(
    type({ id: type('string').describe('Id of the created team') }).describe(
      'The team was created successfuly',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TeamsTeamId = os
  .route({
    method: 'DELETE',
    path: '/v1/teams/{teamId}',
    tags: ['teams'],
    summary: 'Delete a Team',
    description:
      'Delete a team under your account. You need to send a `DELETE` request with the desired team `id`. An optional array of reasons for deletion may also be sent.',
    successDescription: 'The Team was successfuly deleted',
  })
  .input(
    type({
      teamId: type('string'),
      'reasons?': type(
        type({
          description: type('string').describe(
            'Description of the reason why the team is being deleted.',
          ),
          slug: type('string').describe(
            'Idenitifier slug of the reason why the team is being deleted.',
          ),
          '+': 'reject',
        }).describe('An object describing the reason why the team is being deleted.'),
      )
        .array()
        .describe(
          'Optional array of objects that describe the reason why the team is being deleted.',
        ),
    }),
  )
  .output(
    type({ id: type('string').describe('The ID of the deleted Team') }).describe(
      'The Team was successfuly deleted',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TeamsTeamIdInvitesInviteId = os
  .route({
    method: 'DELETE',
    path: '/v1/teams/{teamId}/invites/{inviteId}',
    tags: ['teams'],
    summary: 'Delete a Team invite code',
    description: 'Delete an active Team invite code.',
    successDescription: 'Successfully deleted Team invite code.',
  })
  .input(
    type({ inviteId: type('string').describe('The Team invite code ID.'), teamId: type('string') }),
  )
  .output(type({ id: type('string').describe('ID of the team.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TeamsTeamIdMembers = os
  .route({
    method: 'POST',
    path: '/v1/teams/{teamId}/members',
    tags: ['teams'],
    summary: 'Invite a user',
    description:
      'Invite a user to join the team specified in the URL. The authenticated user needs to be an `OWNER` in order to successfully invoke this endpoint. The user can be specified with an email or an ID. If both email and ID are provided, ID will take priority.',
    successDescription: 'The member was successfully added to the team',
  })
  .input(
    type({
      teamId: type('string'),
      'email?': type('string.email').describe('The email address of the user to invite'),
      'role?': type('unknown'),
      'uid?': type('string').describe('The id of the user to invite'),
    }),
  )
  .output(
    type({
      email: type('string').describe('The email of the invited user'),
      role: type('string').describe('The role used for the invitation'),
      uid: type('string').describe('The ID of the invited user'),
      username: type('string').describe('The username of the invited user'),
    }).describe('The member was successfully added to the team'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TeamsTeamIdMembersTeamsJoin = os
  .route({
    method: 'POST',
    path: '/v1/teams/{teamId}/members/teams/join',
    tags: ['teams'],
    summary: 'Join a team',
    description: 'Join a team with a provided invite code or team ID.',
    successDescription: 'Successfully joined a team.',
  })
  .input(
    type({
      teamId: type('string'),
      'inviteCode?': type('string').describe('The invite code to join the team.'),
    }),
  )
  .output(
    type({
      from: type('string').describe('The origin of how the user joined.'),
      name: type('string').describe('The name of the team the user joined.'),
      slug: type('string').describe('The slug of the team the user joined.'),
      teamId: type('string').describe('The ID of the team the user joined.'),
    }).describe('Successfully joined a team.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TeamsTeamIdMembersUid = os
  .route({
    method: 'DELETE',
    path: '/v1/teams/{teamId}/members/{uid}',
    tags: ['teams'],
    summary: 'Remove a Team Member',
    description:
      'Remove a Team Member from the Team, or dismiss a user that requested access, or leave a team.',
    successDescription: 'Successfully removed a member of the team.',
  })
  .input(
    type({ uid: type('string').describe('The user ID of the member.'), teamId: type('string') }),
  )
  .output(type({ id: type('string').describe('ID of the team.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1TeamsTeamIdMembersUid = os
  .route({
    method: 'PATCH',
    path: '/v1/teams/{teamId}/members/{uid}',
    tags: ['teams'],
    summary: 'Update a Team Member',
    description:
      'Update the membership of a Team Member on the Team specified by `teamId`, such as changing the _role_ of the member, or confirming a request to join the Team for an unconfirmed member. The authenticated user must be an `OWNER` of the Team.',
    successDescription: 'Successfully updated the membership.',
  })
  .input(
    type({
      uid: type('string').describe('The ID of the member.'),
      teamId: type('string'),
      'confirmed?': type('true').describe('Accept a user who requested access to the team.'),
      'joinedFrom?': type({ 'ssoUserId?': 'null', '+': 'reject' }),
      'role?': type('string').describe('The role in the team of the member.'),
    }),
  )
  .output(type({ id: type('string').describe('ID of the team.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TeamsTeamIdRequest = os
  .route({
    method: 'POST',
    path: '/v1/teams/{teamId}/request',
    tags: ['teams'],
    summary: 'Request access to a team',
    description:
      'Request access to a team as a member. An owner has to approve the request. Only 10 users can request access to a team at the same time.',
    successDescription: 'Successfuly requested access to the team.',
  })
  .input(
    type({
      teamId: type('string'),
      joinedFrom: type({
        'commitId?': type('string').describe('The commit sha if the origin is a git provider.'),
        'gitUserId?': type('string | number').describe(
          'The ID of the Git account of the user who requests access.',
        ),
        'gitUserLogin?': type('string').describe(
          'The login name for the Git account of the user who requests access.',
        ),
        origin: type(
          "'import' | 'teams' | 'github' | 'gitlab' | 'bitbucket' | 'feedback'",
        ).describe('The origin of the request.'),
        'repoId?': type('string').describe('The ID of the repository for the given Git provider.'),
        'repoPath?': type('string').describe(
          'The path to the repository for the given Git provider.',
        ),
        '+': 'reject',
      }),
    }),
  )
  .output(
    type({
      'accessRequestedAt?': 'number',
      bitbucket: type(type({ 'login?': 'string' })).or('null'),
      'confirmed?': 'boolean',
      github: type(type({ 'login?': 'string' })).or('null'),
      gitlab: type(type({ 'login?': 'string' })).or('null'),
      'joinedFrom?': type({
        'commitId?': 'string',
        'dsyncConnectedAt?': 'number',
        'dsyncUserId?': 'string',
        'gitUserId?': 'string | number',
        'gitUserLogin?': 'string',
        'idpUserId?': 'string',
        origin:
          "'import' | 'teams' | 'github' | 'gitlab' | 'bitbucket' | 'feedback' | 'mail' | 'link' | 'saml' | 'dsync'",
        'repoId?': 'string',
        'repoPath?': 'string',
        'ssoConnectedAt?': 'number',
        'ssoUserId?': 'string',
      }),
      teamName: 'string',
      teamSlug: 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TeamsTeamIdRequestUserId = os
  .route({
    method: 'GET',
    path: '/v1/teams/{teamId}/request/{userId}',
    tags: ['teams'],
    summary: 'Get access request status',
    description:
      "Check the status of a join request. It'll respond with a 404 if the request has been declined. If no `userId` path segment was provided, this endpoint will instead return the status of the authenticated user.",
    successDescription: 'Successfully',
  })
  .input(type({ userId: type('string'), teamId: type('string') }))
  .output(
    type({
      accessRequestedAt: type('number').describe(
        'Timestamp in milliseconds when the user requested access to the team.',
      ),
      bitbucket: type(type({ 'login?': 'string' }))
        .or('null')
        .describe('Map of the connected Bitbucket account.'),
      confirmed: type('boolean').describe(
        "Current status of the membership. Will be `true` if confirmed, if pending it'll be `false`.",
      ),
      github: type(type({ 'login?': 'string' }))
        .or('null')
        .describe('Map of the connected GitHub account.'),
      gitlab: type(type({ 'login?': 'string' }))
        .or('null')
        .describe('Map of the connected GitLab account.'),
      joinedFrom: type({
        'commitId?': 'string',
        'dsyncConnectedAt?': 'number',
        'dsyncUserId?': 'string',
        'gitUserId?': 'string | number',
        'gitUserLogin?': 'string',
        'idpUserId?': 'string',
        origin:
          "'import' | 'mail' | 'link' | 'teams' | 'github' | 'gitlab' | 'bitbucket' | 'saml' | 'dsync' | 'feedback'",
        'repoId?': 'string',
        'repoPath?': 'string',
        'ssoConnectedAt?': 'number',
        'ssoUserId?': 'string',
      }).describe('A map that describes the origin from where the user joined.'),
      teamName: type('string').describe('The name of the team.'),
      teamSlug: type('string').describe('The slug of the team.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1User = os
  .route({
    method: 'DELETE',
    path: '/v1/user',
    tags: ['user'],
    summary: 'Delete User Account',
    description:
      'Initiates the deletion process for the currently authenticated User, by sending a deletion confirmation email. The email contains a link that the user needs to visit in order to proceed with the deletion process.',
    successStatus: 202,
    successDescription:
      'Response indicating that the User deletion process has been initiated, and a confirmation email has been sent.',
  })
  .input(
    type({
      'reasons?': type(
        type({
          description: type('string').describe(
            'Description of the reason why the User account is being deleted.',
          ),
          slug: type('string').describe(
            'Idenitifier slug of the reason why the User account is being deleted.',
          ),
          '+': 'reject',
        }).describe('An object describing the reason why the User account is being deleted.'),
      )
        .array()
        .describe(
          'Optional array of objects that describe the reason why the User account is being deleted.',
        ),
      '+': 'reject',
    }),
  )
  .output(
    type({
      email: type('string').describe('Email address of the User who has initiated deletion.'),
      id: type('string').describe('Unique identifier of the User who has initiated deletion.'),
      message: type('string').describe('User deletion progress status.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Webhooks = os
  .route({
    method: 'GET',
    path: '/v1/webhooks',
    tags: ['webhooks'],
    summary: 'Get a list of webhooks',
    description: 'Get a list of webhooks',
  })
  .input(type({ 'projectId?': type('string').and(/^[a-zA-z0-9_]+$/), 'teamId?': type('string') }))
  .output(
    type(
      type(
        type({
          createdAt: type('number').describe(
            'A number containing the date when the webhook was created in in milliseconds',
          ),
          events: type(
            type
              .enumerated(
                'domain.created',
                'deployment.created',
                'deployment.error',
                'deployment.canceled',
                'deployment.succeeded',
                'deployment.ready',
                'deployment.check-rerequested',
                'integration-configuration.permission-upgraded',
                'integration-configuration.removed',
                'integration-configuration.scope-change-confirmed',
                'project.created',
                'project.removed',
                'deployment-checks-completed',
                'deployment-ready',
                'deployment-prepared',
                'deployment-error',
                'deployment-check-rerequested',
                'deployment-canceled',
                'project-created',
                'project-removed',
                'domain-created',
                'deployment',
                'integration-configuration-permission-updated',
                'integration-configuration-removed',
                'integration-configuration-scope-change-confirmed',
              )
              .describe('The webhooks events'),
          )
            .array()
            .describe('The webhooks events'),
          id: type('string').describe('The webhook id'),
          ownerId: type('string').describe('The unique ID of the team the webhook belongs to'),
          'projectIds?': type('string[]').describe(
            'The ID of the projects the webhook is associated with',
          ),
          projectsMetadata: type(
            type(
              type({
                'framework?': type(
                  type.enumerated(
                    'blitzjs',
                    'nextjs',
                    'gatsby',
                    'remix',
                    'astro',
                    'hexo',
                    'eleventy',
                    'docusaurus-2',
                    'docusaurus',
                    'preact',
                    'solidstart',
                    'dojo',
                    'ember',
                    'vue',
                    'scully',
                    'ionic-angular',
                    'angular',
                    'polymer',
                    'svelte',
                    'sveltekit',
                    'sveltekit-1',
                    'ionic-react',
                    'create-react-app',
                    'gridsome',
                    'umijs',
                    'sapper',
                    'saber',
                    'stencil',
                    'nuxtjs',
                    'redwoodjs',
                    'hugo',
                    'jekyll',
                    'brunch',
                    'middleman',
                    'zola',
                    'hydrogen',
                    'vite',
                    'vitepress',
                    'vuepress',
                    'parcel',
                    'sanity',
                  ),
                ).or('null'),
                id: 'string',
                'latestDeployment?': 'string',
                name: 'string',
              }),
            ).array(),
          ).or('null'),
          updatedAt: type('number').describe(
            'A number containing the date when the webhook was updated in in milliseconds',
          ),
          url: type('string').describe('A string with the URL of the webhook'),
        }),
      ).array(),
    ).or(
      type(
        type({
          createdAt: type('number').describe(
            'A number containing the date when the webhook was created in in milliseconds',
          ),
          events: type(
            type
              .enumerated(
                'domain.created',
                'deployment.created',
                'deployment.error',
                'deployment.canceled',
                'deployment.succeeded',
                'deployment.ready',
                'deployment.check-rerequested',
                'integration-configuration.permission-upgraded',
                'integration-configuration.removed',
                'integration-configuration.scope-change-confirmed',
                'project.created',
                'project.removed',
                'deployment-checks-completed',
                'deployment-ready',
                'deployment-prepared',
                'deployment-error',
                'deployment-check-rerequested',
                'deployment-canceled',
                'project-created',
                'project-removed',
                'domain-created',
                'deployment',
                'integration-configuration-permission-updated',
                'integration-configuration-removed',
                'integration-configuration-scope-change-confirmed',
              )
              .describe('The webhooks events'),
          )
            .array()
            .describe('The webhooks events'),
          id: type('string').describe('The webhook id'),
          ownerId: type('string').describe('The unique ID of the team the webhook belongs to'),
          'projectIds?': type('string[]').describe(
            'The ID of the projects the webhook is associated with',
          ),
          updatedAt: type('number').describe(
            'A number containing the date when the webhook was updated in in milliseconds',
          ),
          url: type('string').describe('A string with the URL of the webhook'),
        }),
      ).array(),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Webhooks = os
  .route({
    method: 'POST',
    path: '/v1/webhooks',
    tags: ['webhooks'],
    summary: 'Creates a webhook',
    description: 'Creates a webhook',
  })
  .input(
    type({
      'teamId?': type('string'),
      events: type(
        type(
          type.enumerated(
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DomainCreate',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentCreate',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentErro',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentCancele',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentSucceede',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentRead',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentCheckRerequeste',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.IntegrationConfigurationPermissionUpgrade',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.IntegrationConfigurationRemove',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.IntegrationConfigurationScopeChangeConfirme',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.ProjectCreate',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.ProjectRemove',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentChecksComplete',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentRead',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentPrepare',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentErro',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentCheckRerequeste',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentCancele',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyProjectCreate',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyProjectRemove',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDomainCreate',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymen',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyIntegrationConfigurationPermissionUpdate',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyIntegrationConfigurationRemove',
            'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyIntegrationConfigurationScopeChangeConfirme',
          ),
        ).array(),
      ).and(type('unknown[] >= 1')),
      'projectIds?': type(type(type('string').and(/^[a-zA-z0-9_]+$/)).array()).and(
        type('1 <= unknown[] <= 50'),
      ),
      url: type('string.url').and(/^https?:\/\//),
    }),
  )
  .output(
    type({
      createdAt: type('number').describe(
        'A number containing the date when the webhook was created in in milliseconds',
      ),
      events: type(
        type
          .enumerated(
            'domain.created',
            'deployment.created',
            'deployment.error',
            'deployment.canceled',
            'deployment.succeeded',
            'deployment.ready',
            'deployment.check-rerequested',
            'integration-configuration.permission-upgraded',
            'integration-configuration.removed',
            'integration-configuration.scope-change-confirmed',
            'project.created',
            'project.removed',
            'deployment-checks-completed',
            'deployment-ready',
            'deployment-prepared',
            'deployment-error',
            'deployment-check-rerequested',
            'deployment-canceled',
            'project-created',
            'project-removed',
            'domain-created',
            'deployment',
            'integration-configuration-permission-updated',
            'integration-configuration-removed',
            'integration-configuration-scope-change-confirmed',
          )
          .describe('The webhooks events'),
      )
        .array()
        .describe('The webhooks events'),
      id: type('string').describe('The webhook id'),
      ownerId: type('string').describe('The unique ID of the team the webhook belongs to'),
      'projectIds?': type('string[]').describe(
        'The ID of the projects the webhook is associated with',
      ),
      secret: type('string').describe('The webhook secret used to sign the payload'),
      updatedAt: type('number').describe(
        'A number containing the date when the webhook was updated in in milliseconds',
      ),
      url: type('string').describe('A string with the URL of the webhook'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WebhooksId = os
  .route({
    method: 'GET',
    path: '/v1/webhooks/{id}',
    tags: ['webhooks'],
    summary: 'Get a webhook',
    description: 'Get a webhook',
  })
  .input(type({ id: type('string'), 'teamId?': type('string') }))
  .output(
    type({
      createdAt: type('number').describe(
        'A number containing the date when the webhook was created in in milliseconds',
      ),
      events: type(
        type
          .enumerated(
            'domain.created',
            'deployment.created',
            'deployment.error',
            'deployment.canceled',
            'deployment.succeeded',
            'deployment.ready',
            'deployment.check-rerequested',
            'integration-configuration.permission-upgraded',
            'integration-configuration.removed',
            'integration-configuration.scope-change-confirmed',
            'project.created',
            'project.removed',
            'deployment-checks-completed',
            'deployment-ready',
            'deployment-prepared',
            'deployment-error',
            'deployment-check-rerequested',
            'deployment-canceled',
            'project-created',
            'project-removed',
            'domain-created',
            'deployment',
            'integration-configuration-permission-updated',
            'integration-configuration-removed',
            'integration-configuration-scope-change-confirmed',
          )
          .describe('The webhooks events'),
      )
        .array()
        .describe('The webhooks events'),
      id: type('string').describe('The webhook id'),
      ownerId: type('string').describe('The unique ID of the team the webhook belongs to'),
      'projectIds?': type('string[]').describe(
        'The ID of the projects the webhook is associated with',
      ),
      updatedAt: type('number').describe(
        'A number containing the date when the webhook was updated in in milliseconds',
      ),
      url: type('string').describe('A string with the URL of the webhook'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1WebhooksId = os
  .route({
    method: 'DELETE',
    path: '/v1/webhooks/{id}',
    tags: ['webhooks'],
    summary: 'Deletes a webhook',
    description: 'Deletes a webhook',
    successStatus: 204,
  })
  .input(type({ id: type('string'), 'teamId?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
