import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ACLActionSchema,
  AuthTokenSchema,
  AuthUserLimitedSchema,
  AuthUserSchema,
  EdgeConfigItemSchema,
  EdgeConfigTokenSchema,
  FileTreeSchema,
  PaginationSchema,
  TeamLimitedSchema,
  TeamSchema,
  UserEventSchema,
} from './components'

export const contract = {
  getEdgeConfig: oc
    .route({
      method: 'GET',
      path: '/edge-config',
      tags: ['edge-config'],
      summary: 'Get Edge Configs',
      description: 'Returns all Edge Configs.',
      successDescription: 'List of all edge configs.',
    })
    .input(type({ 'teamId?': type('string') }))
    .output(
      type({
        'createdAt?': 'number | null',
        'creator?': 'string',
        'domain?': 'string',
        'id?': 'string',
        itemCount: 'number',
        'name?': 'string',
        'recordType?': "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
        sizeInBytes: 'number',
        'ttl?': 'number',
        'type?': "'record' | 'record-sys'",
        'value?': 'string',
      }).describe('List of all edge configs.'),
    ),
  postEdgeConfig: oc
    .route({
      method: 'POST',
      path: '/edge-config',
      tags: ['edge-config'],
      summary: 'Create an Edge Config',
      description: 'Creates an Edge Config.',
      successStatus: 201,
    })
    .input(
      type({
        'teamId?': type('string'),
        'items?': type({
          '[string]': type(
            type(type(type(type('string').or('number')).or('boolean')).or('null')).or(type({})),
          ).or(
            type(
              type(type(type(type('string').or('number')).or('boolean')).or('null')).or(type({})),
            ).array(),
          ),
        }).narrow((data) => Object.keys(data).every((key) => new RegExp('^[\\\\w-]+$').test(key))),
        slug: type('string')
          .and(/^[\\w-]+$/)
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      }),
    )
    .output(
      type({
        'blocking?': 'boolean',
        'completedAt?': 'number',
        'conclusion?': "'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped' | 'stale'",
        'createdAt?': 'number',
        'deploymentId?': 'string',
        'detailsUrl?': 'string',
        'externalId?': 'string',
        'id?': 'string',
        'integrationId?': 'string',
        itemCount: 'number',
        'name?': 'string',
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
        'rerequestable?': 'boolean',
        sizeInBytes: 'number',
        'startedAt?': 'number',
        'status?': "'registered' | 'running' | 'completed'",
        'updatedAt?': 'number',
      }).describe('An Edge Config'),
    ),
  getEdgeConfigEdgeConfigId: oc
    .route({
      method: 'GET',
      path: '/edge-config/{edgeConfigId}',
      tags: ['edge-config'],
      summary: 'Get an Edge Config',
      description: 'Returns an Edge Config.',
      successDescription: 'The EdgeConfig.',
    })
    .input(type({ edgeConfigId: type('string'), 'teamId?': type('string') }))
    .output(
      type({
        'createdAt?': 'number | null',
        'creator?': 'string',
        'domain?': 'string',
        'id?': 'string',
        itemCount: 'number',
        'name?': 'string',
        'recordType?': "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
        sizeInBytes: 'number',
        'ttl?': 'number',
        'type?': "'record' | 'record-sys'",
        'value?': 'string',
      }).describe('The EdgeConfig.'),
    ),
  putEdgeConfigEdgeConfigId: oc
    .route({
      method: 'PUT',
      path: '/edge-config/{edgeConfigId}',
      tags: ['edge-config'],
      summary: 'Update an Edge Config',
      description: 'Updates an Edge Config.',
    })
    .input(
      type({
        edgeConfigId: type('string'),
        'teamId?': type('string'),
        slug: type('string')
          .and(/^[\\w-]+$/)
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      }),
    )
    .output(
      type({
        'blocking?': 'boolean',
        'completedAt?': 'number',
        'conclusion?': "'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped' | 'stale'",
        'createdAt?': 'number',
        'deploymentId?': 'string',
        'detailsUrl?': 'string',
        'externalId?': 'string',
        'id?': 'string',
        'integrationId?': 'string',
        itemCount: 'number',
        'name?': 'string',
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
        'rerequestable?': 'boolean',
        sizeInBytes: 'number',
        'startedAt?': 'number',
        'status?': "'registered' | 'running' | 'completed'",
        'updatedAt?': 'number',
      }).describe('An Edge Config'),
    ),
  deleteEdgeConfigEdgeConfigId: oc
    .route({
      method: 'DELETE',
      path: '/edge-config/{edgeConfigId}',
      tags: ['edge-config'],
      summary: 'Delete an Edge Config',
      description: 'Delete an Edge Config by id.',
      successStatus: 204,
    })
    .input(type({ edgeConfigId: type('string'), 'teamId?': type('string') })),
  getEdgeConfigEdgeConfigIdItemEdgeConfigItemKey: oc
    .route({
      method: 'GET',
      path: '/edge-config/{edgeConfigId}/item/{edgeConfigItemKey}',
      tags: ['edge-config'],
      summary: 'Get an Edge Config item',
      description: 'Returns a specific Edge Config Item.',
      successDescription: 'The EdgeConfig.',
    })
    .input(
      type({
        edgeConfigId: type('string'),
        edgeConfigItemKey: type('string'),
        'teamId?': type('string'),
      }),
    )
    .output(EdgeConfigItemSchema),
  getEdgeConfigEdgeConfigIdItems: oc
    .route({
      method: 'GET',
      path: '/edge-config/{edgeConfigId}/items',
      tags: ['edge-config'],
      summary: 'Get Edge Config items',
      description: 'Returns all items of an Edge Config.',
      successDescription: 'The EdgeConfig.',
    })
    .input(type({ edgeConfigId: type('string'), 'teamId?': type('string') }))
    .output(EdgeConfigItemSchema),
  patchEdgeConfigEdgeConfigIdItems: oc
    .route({
      method: 'PATCH',
      path: '/edge-config/{edgeConfigId}/items',
      tags: ['edge-config'],
      summary: 'Update Edge Config items in batch',
      description: 'Update multiple Edge Config Items in batch.',
    })
    .input(
      type({
        edgeConfigId: type('string'),
        'teamId?': type('string'),
        items: type(
          type(
            type({
              key: type('string')
                .and(/^[\\w-]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
              operation: "'create' | 'update' | 'upsert'",
              value: type(
                type(type(type(type('string').or('number')).or('boolean')).or('null')).or(type({})),
              ).or(
                type(
                  type(type(type(type('string').or('number')).or('boolean')).or('null')).or(
                    type({}),
                  ),
                ).array(),
              ),
            }),
          ).or(
            type({
              key: type('string')
                .and(/^[\\w-]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
              operation: "'delete'",
            }),
          ),
        ).array(),
      }),
    )
    .output(type({ status: 'string' })),
  postEdgeConfigEdgeConfigIdToken: oc
    .route({
      method: 'POST',
      path: '/edge-config/{edgeConfigId}/token',
      tags: ['edge-config'],
      summary: 'Create an Edge Config token',
      description: 'Adds a token to an existing Edge Config.',
      successStatus: 201,
    })
    .input(
      type({
        edgeConfigId: type('string'),
        'teamId?': type('string'),
        label: type('string').narrow(
          (data, ctx) => [...data].length <= 52 || ctx.mustBe('at most 52 characters'),
        ),
      }),
    )
    .output(type({ id: 'string', token: 'string' })),
  getEdgeConfigEdgeConfigIdTokenToken: oc
    .route({
      method: 'GET',
      path: '/edge-config/{edgeConfigId}/token/{token}',
      tags: ['edge-config'],
      summary: 'Get Edge Config token meta data',
      description: 'Return meta data about an Edge Config token.',
      successDescription: 'The EdgeConfig.',
    })
    .input(type({ edgeConfigId: type('string'), token: type('string'), 'teamId?': type('string') }))
    .output(EdgeConfigTokenSchema),
  getEdgeConfigEdgeConfigIdTokens: oc
    .route({
      method: 'GET',
      path: '/edge-config/{edgeConfigId}/tokens',
      tags: ['edge-config'],
      summary: 'Get all tokens of an Edge Config',
      description: 'Returns all tokens of an Edge Config.',
      successDescription: 'The EdgeConfig.',
    })
    .input(type({ edgeConfigId: type('string'), 'teamId?': type('string') }))
    .output(EdgeConfigTokenSchema),
  deleteEdgeConfigEdgeConfigIdTokens: oc
    .route({
      method: 'DELETE',
      path: '/edge-config/{edgeConfigId}/tokens',
      tags: ['edge-config'],
      summary: 'Delete one or more Edge Config tokens',
      description: 'Deletes one or more tokens of an existing Edge Config.',
      successStatus: 204,
    })
    .input(
      type({ edgeConfigId: type('string'), 'teamId?': type('string'), tokens: type('string[]') }),
    ),
  postRegistration: oc
    .route({
      method: 'POST',
      path: '/registration',
      tags: ['authentication'],
      summary: 'Login with email',
      description:
        'Request a new login for a user to get a token. This will respond with a verification token and send an email to confirm the request. Once confirmed you can use the verification token to get an authentication token.',
      successDescription: 'The request was successful and an email was sent',
    })
    .input(
      type({
        email: type('string').describe('The user email.'),
        'tokenName?': type('string').describe(
          'The desired name for the token. It will be displayed on the user account details.',
        ),
      }),
    )
    .output(
      type({
        securityCode: type('string').describe(
          'The code the user is going to receive on the email. **Must** be displayed to the user so they can verify the request is the correct.',
        ),
        token: type('string').describe(
          'The token used to verify the user accepted the login request',
        ),
      }),
    ),
  getRegistrationVerify: oc
    .route({
      method: 'GET',
      path: '/registration/verify',
      tags: ['authentication'],
      summary: 'Verify a login request to get an authentication token',
      description:
        'Verify the user accepted the login request and get a authentication token. The user email address and the token received after requesting the login must be added to the URL as a query string with the names `email` and `token`.',
      successDescription: 'The verification was successful.',
    })
    .input(
      type({
        'email?': type('string').describe('Email to verify the login.'),
        token: type('string').describe('The token returned when the login was requested.'),
        'tokenName?': type('string').describe(
          'The desired name for the token. It will be displayed on the user account details.',
        ),
        'ssoUserId?': type('string').describe(
          'The SAML Profile ID, when connecting a SAML Profile to a Team member for the first time.',
        ),
      }),
    )
    .output(
      type({
        email: type('string').describe('Email address of the authenticated user.'),
        'teamId?': type('string').describe(
          'When completing SAML Single Sign-On authentication, this will be the ID of the Team that was authenticated for.',
        ),
        token: type('string').describe(
          'The user authentication token that can be used to perform API requests.',
        ),
      }),
    ),
  getV1DeploymentsDeploymentIdChecks: oc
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
    ),
  postV1DeploymentsDeploymentIdChecks: oc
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
        'rerequestable?': 'boolean',
        'startedAt?': 'number',
        status: "'registered' | 'running' | 'completed'",
        updatedAt: 'number',
      }).describe('From T, pick a set of properties whose keys are in the union K'),
    ),
  getV1DeploymentsDeploymentIdChecksCheckId: oc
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
    ),
  patchV1DeploymentsDeploymentIdChecksCheckId: oc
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
        'rerequestable?': 'boolean',
        'startedAt?': 'number',
        status: "'registered' | 'running' | 'completed'",
        updatedAt: 'number',
      }).describe('From T, pick a set of properties whose keys are in the union K'),
    ),
  postV1DeploymentsDeploymentIdChecksCheckIdRerequest: oc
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
    .output(type({})),
  patchV1DomainsRecordsRecordId: oc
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
    ),
  getV1IntegrationsConfigurationId: oc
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
    ),
  deleteV1IntegrationsConfigurationId: oc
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
    .input(type({ id: type('string'), 'teamId?': type('string') })),
  getV1IntegrationsConfigurations: oc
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
    ),
  getV1IntegrationsGitNamespaces: oc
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
    ),
  deleteV1IntegrationsLogDrainsId: oc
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
    ),
  getV1IntegrationsSearchRepo: oc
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
    ),
  getV1LogDrains: oc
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
    ),
  postV1LogDrains: oc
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
        type: type("'json' | 'ndjson' | 'syslog'").describe(
          'The log-drain defined delivery format',
        ),
        url: type('string').describe('A string with the URL of the log-drain'),
      }),
    ),
  getV1LogDrainsId: oc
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
        type: type("'json' | 'ndjson' | 'syslog'").describe(
          'The log-drain defined delivery format',
        ),
        url: type('string').describe('A string with the URL of the log-drain'),
      }),
    ),
  deleteV1LogDrainsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/log-drains/{id}',
      tags: ['logDrains'],
      summary: 'Deletes a Configurable Log Drain',
      description:
        'Deletes a Configurable Log Drain. This endpoint must be called with a team AccessToken (integration OAuth2 clients are not allowed). Only log drains owned by the authenticated team can be deleted.',
      successStatus: 204,
    })
    .input(type({ id: type('string'), 'teamId?': type('string') })),
  getV1ProjectsIdOrNameEnvId: oc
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
    ),
  postV1Teams: oc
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
    ),
  deleteV1TeamsTeamId: oc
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
    ),
  deleteV1TeamsTeamIdInvitesInviteId: oc
    .route({
      method: 'DELETE',
      path: '/v1/teams/{teamId}/invites/{inviteId}',
      tags: ['teams'],
      summary: 'Delete a Team invite code',
      description: 'Delete an active Team invite code.',
      successDescription: 'Successfully deleted Team invite code.',
    })
    .input(
      type({
        inviteId: type('string').describe('The Team invite code ID.'),
        teamId: type('string'),
      }),
    )
    .output(type({ id: type('string').describe('ID of the team.') })),
  postV1TeamsTeamIdMembers: oc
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
    ),
  postV1TeamsTeamIdMembersTeamsJoin: oc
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
    ),
  deleteV1TeamsTeamIdMembersUid: oc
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
    .output(type({ id: type('string').describe('ID of the team.') })),
  patchV1TeamsTeamIdMembersUid: oc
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
    .output(type({ id: type('string').describe('ID of the team.') })),
  postV1TeamsTeamIdRequest: oc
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
          'repoId?': type('string').describe(
            'The ID of the repository for the given Git provider.',
          ),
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
    ),
  getV1TeamsTeamIdRequestUserId: oc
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
    ),
  deleteV1User: oc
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
    ),
  getV1Webhooks: oc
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
    ),
  postV1Webhooks: oc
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
    ),
  getV1WebhooksId: oc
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
    ),
  deleteV1WebhooksId: oc
    .route({
      method: 'DELETE',
      path: '/v1/webhooks/{id}',
      tags: ['webhooks'],
      summary: 'Deletes a webhook',
      description: 'Deletes a webhook',
      successStatus: 204,
    })
    .input(type({ id: type('string'), 'teamId?': type('string') })),
  postV10ProjectsIdOrNameEnv: oc
    .route({
      method: 'POST',
      path: '/v10/projects/{idOrName}/env',
      tags: ['projects'],
      summary: 'Create one or more environment variables',
      description:
        'Create one ore more environment variables for a project by passing its `key`, `value`, `type` and `target` and by specifying the project by either passing the project `id` or `name` in the URL.',
      successDescription: 'The environment variable was created successfully',
    })
    .input(
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        'teamId?': type('string'),
      }),
    )
    .output(
      type(
        type(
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
              type(
                "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
              ).array(),
            ).or(
              "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
            ),
            type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
            'updatedAt?': 'number',
            'updatedBy?': 'string | null',
            value: 'string',
          }),
        ).array(),
      ).or(
        type({
          'configurationId?': 'string | null',
          'createdAt?': 'number',
          'createdBy?': 'string | null',
          'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
          'edgeConfigId?': 'string | null',
          'edgeConfigTokenId?': 'string | null',
          'gitBranch?': 'string',
          'id?': 'string',
          'key?': 'string',
          'system?': 'boolean',
          'target?': type(
            type(
              "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
            ).array(),
          ).or(
            "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
          ),
          'type?': "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
          'updatedAt?': 'number',
          'updatedBy?': 'string | null',
          'value?': 'string',
        }),
      ),
    ),
  getV11DeploymentsDeploymentIdBuilds: oc
    .route({
      method: 'GET',
      path: '/v11/deployments/{deploymentId}/builds',
      tags: ['deployments'],
      summary: 'List Deployment Builds',
      description: "Retrieves the list of builds given their deployment's unique identifier.",
    })
    .input(
      type({
        deploymentId: type('string').describe('The deployment unique identifier'),
        'teamId?': type('string'),
      }),
    )
    .output(
      type({
        builds: type(
          type({
            'config?': type({
              'distDir?': 'string',
              'forceBuildIn?': 'string',
              'reuseWorkPathFrom?': 'string',
              'zeroConfig?': 'boolean',
            }).describe("An object that contains the Build's configuration"),
            'copiedFrom?': 'string',
            'createdAt?': type('number').describe('The time at which the Build was created'),
            'createdIn?': type('string').describe('The region where the Build was first created'),
            'deployedAt?': type('number').describe('The time at which the Build was deployed'),
            deploymentId: type('string').describe('The unique identifier of the deployment'),
            entrypoint: type('string').describe('The entrypoint of the deployment'),
            'fingerprint?': type('string | null').describe(
              'If the Build uses the `@vercel/static` Runtime, it contains a hashed string of all outputs',
            ),
            id: type('string').describe('The unique identifier of the Build'),
            output: type(
              type({
                digest: type('string').describe('The SHA1 of the file'),
                'edge?': type(
                  type({
                    regions: type('string[] | null').describe(
                      'The regions where the edge function will be invoked. Only exists if the edge function as a regional edge function, see: https://vercel.com/docs/concepts/edge-network/regions#setting-edge-function-regions',
                    ),
                  }),
                )
                  .or('null')
                  .describe('Exists if the output is an edge function.'),
                'lambda?': type(
                  type({
                    deployedTo: 'string[]',
                    functionName: 'string',
                    'layers?': 'string[]',
                    'memorySize?': 'number',
                    'timeout?': 'number',
                  }),
                )
                  .or('null')
                  .describe(
                    'If the output is a Serverless Function, an object containing the name, location and memory size of the function',
                  ),
                mode: type('number').describe('The POSIX file permissions'),
                path: type('string').describe(
                  'The absolute path of the file or Serverless Function',
                ),
                'size?': type('number').describe('The size of the file in bytes'),
                'type?': type("'lambda' | 'file' | 'edge'").describe('The type of the output'),
              }).describe(
                'A list of outputs for the Build that can be either Serverless Functions or static files',
              ),
            )
              .array()
              .describe(
                'A list of outputs for the Build that can be either Serverless Functions or static files',
              ),
            readyState: type(
              "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'QUEUED' | 'READY' | 'CANCELED' | 'UPLOADING' | 'DEPLOYING' | 'ARCHIVED'",
            ).describe(
              'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
            ),
            'readyStateAt?': type('number').describe(
              'The time at which the Build state was last modified',
            ),
            'scheduledAt?': type('number | null').describe(
              'The time at which the Build was scheduled to be built',
            ),
            'use?': type('string').describe('The Runtime the Build used to generate the output'),
          }).describe('An object representing a Build on Vercel'),
        ).array(),
      }),
    ),
  patchV12DeploymentsIdCancel: oc
    .route({
      method: 'PATCH',
      path: '/v12/deployments/{id}/cancel',
      tags: ['deployments'],
      summary: 'Cancel a deployment',
      description:
        'This endpoint allows you to cancel a deployment which is currently building, by supplying its `id` in the URL.',
    })
    .input(
      type({
        id: type('string').describe('The unique identifier of the deployment.'),
        'teamId?': type('string'),
      }),
    )
    .output(
      type({
        alias: type('string[]').describe(
          'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
        ),
        aliasAssigned: type('boolean').describe(
          'A boolean that will be true when the aliases from the alias property were assigned successfully',
        ),
        'aliasAssignedAt?': 'number | boolean | null',
        'aliasError?': type(type({ code: 'string', message: 'string' }))
          .or('null')
          .describe(
            'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
          ),
        'aliasFinal?': 'string | null',
        'aliasWarning?': type(
          type({ 'action?': 'string', code: 'string', 'link?': 'string', message: 'string' }),
        ).or('null'),
        'automaticAliases?': 'string[]',
        bootedAt: 'number',
        build: type({
          env: type('string[]').describe(
            'The keys of the environment variables that were assigned during the build phase.',
          ),
        }),
        'buildErrorAt?': 'number',
        buildingAt: 'number',
        'builds?': type(
          type({
            'config?': type({
              '[string]': type('string').describe("An object containing the deployment's metadata"),
            }).describe("An object containing the deployment's metadata"),
            'src?': 'string',
            use: 'string',
          }),
        ).array(),
        'canceledAt?': 'number',
        'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
        'checksState?': "'registered' | 'running' | 'completed'",
        createdAt: type('number').describe(
          'A number containing the date when the deployment was created in milliseconds',
        ),
        createdIn: type('string').describe('The region where the deployment was first created'),
        creator: type({
          uid: type('string').describe('The ID of the user that created the deployment'),
          'username?': type('string').describe(
            'The username of the user that created the deployment',
          ),
        }).describe('Information about the deployment creator'),
        env: type('string[]').describe(
          'The keys of the environment variables that were assigned during runtime',
        ),
        'errorCode?': 'string',
        'errorLink?': 'string',
        'errorMessage?': 'string | null',
        'errorStep?': 'string',
        'functions?': type(
          type({
            '[string]': type({
              'excludeFiles?': 'string',
              'includeFiles?': 'string',
              'maxDuration?': 'number',
              'memory?': 'number',
              'runtime?': 'string',
            }).describe('An object used to configure your Serverless Functions'),
          }),
        )
          .or('null')
          .describe('An object used to configure your Serverless Functions'),
        'gitRepo?': type(
          type(
            type(
              type({
                defaultBranch: 'string',
                name: 'string',
                namespace: 'string',
                ownerType: "'user' | 'team'",
                path: 'string',
                private: 'boolean',
                projectId: 'number',
                type: "'gitlab'",
                url: 'string',
              }),
            ).or(
              type({
                defaultBranch: 'string',
                name: 'string',
                org: 'string',
                ownerType: "'user' | 'team'",
                path: 'string',
                private: 'boolean',
                repo: 'string',
                repoId: 'number',
                repoOwnerId: 'string',
                type: "'github'",
              }),
            ),
          ).or(
            type({
              defaultBranch: 'string',
              name: 'string',
              owner: 'string',
              ownerType: "'user' | 'team'",
              path: 'string',
              private: 'boolean',
              repoUuid: 'string',
              slug: 'string',
              type: "'bitbucket'",
              workspaceUuid: 'string',
            }),
          ),
        ).or('null'),
        'gitSource?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type({
                          'prId?': 'number | null',
                          'ref?': 'string | null',
                          repoId: 'string | number',
                          'sha?': 'string',
                          type: "'github'",
                        }),
                      ).or(
                        type({
                          org: 'string',
                          'prId?': 'number | null',
                          'ref?': 'string | null',
                          repo: 'string',
                          'sha?': 'string',
                          type: "'github'",
                        }),
                      ),
                    ).or(
                      type({
                        'prId?': 'number | null',
                        projectId: 'string | number',
                        'ref?': 'string | null',
                        'sha?': 'string',
                        type: "'gitlab'",
                      }),
                    ),
                  ).or(
                    type({
                      'prId?': 'number | null',
                      'ref?': 'string | null',
                      repoUuid: 'string',
                      'sha?': 'string',
                      type: "'bitbucket'",
                      'workspaceUuid?': 'string',
                    }),
                  ),
                ).or(
                  type({
                    owner: 'string',
                    'prId?': 'number | null',
                    'ref?': 'string | null',
                    'sha?': 'string',
                    slug: 'string',
                    type: "'bitbucket'",
                  }),
                ),
              ).or(type({ gitUrl: 'string', ref: 'string', sha: 'string', type: "'custom'" })),
            ).or(
              type({
                'org?': 'string',
                ref: 'string',
                'repo?': 'string',
                repoId: 'number',
                sha: 'string',
                type: "'github'",
              }),
            ),
          ).or(type({ projectId: 'number', ref: 'string', sha: 'string', type: "'gitlab'" })),
        ).or(
          type({
            'owner?': 'string',
            ref: 'string',
            repoUuid: 'string',
            sha: 'string',
            'slug?': 'string',
            type: "'bitbucket'",
            workspaceUuid: 'string',
          }),
        ),
        id: type('string').describe('A string holding the unique ID of the deployment'),
        inspectorUrl: type('string | null').describe('Vercel URL to inspect the deployment.'),
        isInConcurrentBuildsQueue: type('boolean').describe(
          'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
        ),
        'lambdas?': type(
          type({
            'createdAt?': 'number',
            'entrypoint?': 'string | null',
            id: 'string',
            output: type(type({ functionName: 'string', path: 'string' })).array(),
            'readyState?': "'INITIALIZING' | 'BUILDING' | 'READY' | 'ERROR'",
            'readyStateAt?': 'number',
          }),
        ).array(),
        meta: type({
          '[string]': type('string').describe("An object containing the deployment's metadata"),
        }).describe("An object containing the deployment's metadata"),
        'monorepoManager?': type('string | null').describe(
          'An monorepo manager that was used for the deployment',
        ),
        name: type('string').describe(
          'The name of the project associated with the deployment at the time that the deployment was created',
        ),
        ownerId: type('string').describe(
          'The unique ID of the user or team the deployment belongs to',
        ),
        plan: type("'hobby' | 'enterprise' | 'pro' | 'oss'").describe(
          'The pricing plan the deployment was made under',
        ),
        'previewCommentsEnabled?': type('boolean').describe(
          'Whether or not preview comments are enabled for the deployment',
        ),
        projectId: type('string').describe(
          'The ID of the project the deployment is associated with',
        ),
        public: type('boolean').describe(
          'A boolean representing if the deployment is public or not. By default this is `false`',
        ),
        readyState: type(
          "'INITIALIZING' | 'BUILDING' | 'READY' | 'ERROR' | 'QUEUED' | 'CANCELED'",
        ).describe(
          'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
        ),
        regions: type('string[]').describe('The regions the deployment exists in'),
        routes: type(
          type(
            type(
              type(
                type({
                  'caseSensitive?': 'boolean',
                  'check?': 'boolean',
                  'continue?': 'boolean',
                  'dest?': 'string',
                  'has?': type(
                    type(type({ type: "'host'", value: 'string' })).or(
                      type({
                        key: 'string',
                        type: "'header' | 'cookie' | 'query'",
                        'value?': 'string',
                      }),
                    ),
                  ).array(),
                  'headers?': type({ '[string]': 'string' }),
                  'important?': 'boolean',
                  'locale?': type({
                    'cookie?': 'string',
                    'redirect?': type({ '[string]': 'string' }).describe(
                      'Construct a type with a set of properties K of type T',
                    ),
                  }),
                  'methods?': 'string[]',
                  'middleware?': type('number').describe(
                    'A middleware index in the `middleware` key under the build result',
                  ),
                  'middlewarePath?': type('string').describe(
                    'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                  ),
                  'middlewareRawSrc?': type('string[]').describe(
                    'The original middleware matchers.',
                  ),
                  'missing?': type(
                    type(type({ type: "'host'", value: 'string' })).or(
                      type({
                        key: 'string',
                        type: "'header' | 'cookie' | 'query'",
                        'value?': 'string',
                      }),
                    ),
                  ).array(),
                  'override?': 'boolean',
                  src: 'string',
                  'status?': 'number',
                }).describe(
                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                ),
              ).or(
                type({
                  'dest?': 'string',
                  handle: "'filesystem' | 'hit' | 'miss' | 'rewrite' | 'error' | 'resource'",
                  'src?': 'string',
                  'status?': 'number',
                }).describe(
                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                ),
              ),
            ).or(
              type({ continue: 'boolean', middleware: '0', src: 'string' }).describe(
                'A list of routes objects used to rewrite paths to point towards other internal or external paths',
              ),
            ),
          ).array(),
        )
          .or('null')
          .describe(
            'A list of routes objects used to rewrite paths to point towards other internal or external paths',
          ),
        'source?': type("'cli' | 'git' | 'import' | 'import/repo' | 'clone/repo'").describe(
          'Where was the deployment created from',
        ),
        'target?': type("'staging' | 'production' | null").describe(
          'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
        ),
        'team?': type({
          id: type('string').describe('The ID of the team owner'),
          name: type('string').describe('The name of the team owner'),
          slug: type('string').describe('The slug of the team owner'),
        }).describe('The team that owns the deployment if any'),
        type: "'LAMBDAS'",
        url: type('string').describe('A string with the unique URL of the deployment'),
        'userAliases?': type('string[]').describe(
          'An array of domains that were provided by the user when creating the Deployment.',
        ),
        version: type('2').describe('The platform version that was used to create the deployment.'),
      }),
    ),
  postV13Deployments: oc
    .route({
      method: 'POST',
      path: '/v13/deployments',
      tags: ['deployments'],
      summary: 'Create a new deployment',
      description:
        'Create a new deployment with all the required and intended data. If the deployment is not a git deployment, all files must be provided with the request, either referenced or inlined. Additionally, a deployment id can be specified to redeploy a previous deployment.',
      successDescription: 'The successfully created deployment',
    })
    .input(
      type({
        'forceNew?': type("'0' | '1'").describe(
          'Forces a new deployment even if there is a previous similar deployment',
        ),
        'skipAutoDetectionConfirmation?': type("'0' | '1'").describe(
          'Allows to skip framework detection so the API would not fail to ask for confirmation',
        ),
        'teamId?': type('string'),
        '$schema?': type('string').describe(
          'Ignored. Can be set to get completions, validations and documentation in some editors.',
        ),
        'alias?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'),
            ),
          ).array(),
        )
          .and(type('unknown[] <= 50'))
          .describe(
            'Aliases that will get assigned when the deployment is `READY` and the target is `production`. The client needs to make a `GET` request to its API to ensure the assignment',
          ),
        'build?': type({
          'env?': type({
            '[string]': type('string').narrow(
              (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
            ),
          }).describe(
            "An object containing the deployment's environment variable names and values to be passed to Builds. Secrets can be referenced by prefixing the value with `@`",
          ),
          '+': 'reject',
        }).describe(
          'An object containing another object with information to be passed to the Build Process',
        ),
        'buildCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The build command for this project. When `null` is used this value will be automatically detected',
          ),
        'builds?': type(
          type(
            type({
              'config?': type({}).describe(
                'Optionally, an object including arbitrary metadata to be passed to the Builder',
              ),
              'src?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe(
                  'A glob expression or pathname. If more than one file is resolved, one build will be created per matched file. It can include `*` and `**`',
                ),
              use: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                )
                .describe(
                  'An npm module to be installed by the build process. It can include a semver compatible version (e.g.: `@org/proj@1`)',
                ),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 128'))
          .describe('A list of build descriptions whose src references valid source files.'),
        'cleanUrls?': type('boolean').describe(
          'When set to `true`, all HTML files and Serverless Functions will have their extension removed. When visiting a path that ends with the extension, a 308 response will redirect the client to the extensionless path.',
        ),
        'crons?': type(
          type(
            type({
              path: type('string')
                .and(/^\/.*/)
                .narrow(
                  (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                ),
              schedule: type('string').narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 20'))
          .describe('An array of cron jobs that should be created for production Deployments.'),
        'deploymentId?': type('string').describe(
          'An deployment id for an existing deployment to redeploy',
        ),
        'devCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The dev command for this project. When `null` is used this value will be automatically detected',
          ),
        'env?': type({
          '[string]': type('string').narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
        }).describe(
          "An object containing the deployment's environment variable names and values. Secrets can be referenced by prefixing the value with `@`",
        ),
        'files?': type(
          type(
            type({
              data: type('string').describe(
                'The file content, it could be either a `base64` (useful for images, etc.) of the files or the plain content for source code',
              ),
              'encoding?': type("'base64' | 'utf-8'").describe(
                'The file content encoding, it could be either a base64 (useful for images, etc.) of the files or the plain text for source code.',
              ),
              file: type('string').describe('The file name including the whole path'),
              '+': 'reject',
            }).describe('Used in the case you want to inline a file inside the request'),
          ).or(
            type({
              file: type('string').describe('The file path relative to the project root'),
              'sha?': type('string').describe(
                'The file contents hashed with SHA1, used to check the integrity',
              ),
              'size?': type('number.integer').describe('The file size in bytes'),
              '+': 'reject',
            }).describe('Used in the case you want to reference a file that was already uploaded'),
          ),
        )
          .array()
          .describe('A list of objects with the files to be deployed'),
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
        )
          .or('null')
          .describe(
            'The framework that is being used for this project. When `null` is used no framework is selected',
          ),
        'functions?': type({
          '[string]': type({
            'excludeFiles?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe(
                'A glob pattern to match files that should be excluded from your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
              ),
            'includeFiles?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe(
                'A glob pattern to match files that should be included in your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
              ),
            'maxDuration?': type('number >= 1 & number <= 900').describe(
              'An integer defining how long your Serverless Function should be allowed to run on every request in seconds (between 1 and the maximum limit of your plan).',
            ),
            'memory?': type('number >= 128 & number <= 3008').describe(
              'An integer defining the memory your Serverless Function should be provided with (between 128 and 3008).',
            ),
            'runtime?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe('The npm package name of a Runtime, including its version'),
            '+': 'reject',
          }),
        }).describe(
          'An object describing custom options for your Serverless Functions. Each key must be glob pattern that matches the paths of the Serverless Functions you would like to customize (like `api/*.js` or `api/test.js`).',
        ),
        'git?': type({
          'deploymentEnabled?': type('boolean')
            .or(type({ '[string]': 'boolean' }))
            .describe(
              'Specifies the branches that will not trigger an auto-deployment when committing to them. Any non specified branch is `true` by default.',
            ),
        }),
        'gitMetadata?': type({
          'commitAuthorName?': type('string').describe('The name of the author of the commit'),
          'commitMessage?': type('string').describe('The commit message'),
          'commitRef?': type('string').describe('The branch on which the commit was made'),
          'commitSha?': type('string').describe('The hash of the commit'),
          'dirty?': type('boolean').describe(
            'Whether or not there have been modifications to the working tree since the latest commit',
          ),
          remoteUrl: type('string').describe("The git repository's remote origin url"),
          '+': 'reject',
        }).describe('Populates initial git metadata for different git providers.'),
        'gitSource?': type(
          type(
            type(
              type(
                type({
                  ref: 'string',
                  repoId: 'number | string',
                  'sha?': 'string',
                  type: "'github'",
                }),
              ).or(
                type({
                  org: 'string',
                  ref: 'string',
                  repo: 'string',
                  'sha?': 'string',
                  type: "'github'",
                }),
              ),
            ).or(
              type({
                projectId: 'number | string',
                ref: 'string',
                'sha?': 'string',
                type: "'gitlab'",
              }),
            ),
          ).or(
            type({
              ref: 'string',
              repoUuid: 'string',
              'sha?': 'string',
              type: "'bitbucket'",
              'workspaceUuid?': 'string',
            }),
          ),
        )
          .or(
            type({
              owner: 'string',
              ref: 'string',
              'sha?': 'string',
              slug: 'string',
              type: "'bitbucket'",
            }),
          )
          .describe(
            'Defines the Git Repository source to be deployed. This property can not be used in combination with `files`.',
          ),
        'headers?': type(
          type(
            type({
              'has?': type(
                type(
                  type(
                    type({
                      type: type("'host'").describe('The type of request element to check'),
                      value: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      key: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe('The name of the element contained in the particular type'),
                      type: type("'header' | 'cookie' | 'query'").describe(
                        'The type of request element to check',
                      ),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('An array of requirements that are needed to match'),
              headers: type(
                type(
                  type({
                    key: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                    '+': 'reject',
                  }),
                ).array(),
              )
                .and(type('unknown[] <= 1024'))
                .describe('An array of key/value pairs representing each response header.'),
              'missing?': type(
                type(
                  type(
                    type({
                      type: type("'host'").describe('The type of request element to check'),
                      value: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      key: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe('The name of the element contained in the particular type'),
                      type: type("'header' | 'cookie' | 'query'").describe(
                        'The type of request element to check',
                      ),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('An array of requirements that are needed to match'),
              source: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe('A pattern that matches each incoming pathname (excluding querystring)'),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('unknown[] <= 1024'))
          .describe('A list of header definitions.'),
        'ignoreCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        ).or('null'),
        'installCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The install command for this project. When `null` is used this value will be automatically detected',
          ),
        'meta?': type({
          '[string]': type('string').narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
        }).describe(
          "An object containing the deployment's metadata. Multiple key-value pairs can be attached to a deployment",
        ),
        'monorepoManager?': type('string | null').describe(
          'The monorepo manager that is being used for this deployment. When `null` is used no monorepo manager is selected',
        ),
        name: type('string').describe('A string with the project name used in the deployment URL'),
        'outputDirectory?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The output directory of the project. When `null` is used this value will be automatically detected',
          ),
        'project?': type('string').describe(
          'The target project identifier in which the deployment will be created. When defined, this parameter overrides name',
        ),
        'projectSettings?': type({
          'buildCommand?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
            ),
          )
            .or('null')
            .describe(
              'The build command for this project. When `null` is used this value will be automatically detected',
            ),
          'commandForIgnoringBuildStep?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
            ),
          ).or('null'),
          'devCommand?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
            ),
          )
            .or('null')
            .describe(
              'The dev command for this project. When `null` is used this value will be automatically detected',
            ),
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
          )
            .or('null')
            .describe(
              'The framework that is being used for this project. When `null` is used no framework is selected',
            ),
          'installCommand?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
            ),
          )
            .or('null')
            .describe(
              'The install command for this project. When `null` is used this value will be automatically detected',
            ),
          'outputDirectory?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
            ),
          )
            .or('null')
            .describe(
              'The output directory of the project. When `null` is used this value will be automatically detected',
            ),
          'rootDirectory?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
            ),
          )
            .or('null')
            .describe(
              'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
            ),
          'serverlessFunctionRegion?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
            ),
          )
            .or('null')
            .describe('The region to deploy Serverless Functions in this project'),
          'skipGitConnectDuringLink?': type('boolean').describe(
            'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
          ),
          'sourceFilesOutsideRootDirectory?': type('boolean').describe(
            'Indicates if there are source files outside of the root directory, typically used for monorepos',
          ),
          '+': 'reject',
        }).describe(
          'Project settings that will be applied to the deployment. It is required for the first deployment of a project and will be saved for any following deployments',
        ),
        'public?': type('boolean').describe(
          "Whether a deployment's source and logs are available publicly",
        ),
        'redirects?': type(
          type(
            type({
              destination: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe(
                  'A location destination defined as an absolute pathname or external URL.',
                ),
              'has?': type(
                type(
                  type(
                    type({
                      type: type("'host'").describe('The type of request element to check'),
                      value: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      key: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe('The name of the element contained in the particular type'),
                      type: type("'header' | 'cookie' | 'query'").describe(
                        'The type of request element to check',
                      ),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('An array of requirements that are needed to match'),
              'missing?': type(
                type(
                  type(
                    type({
                      type: type("'host'").describe('The type of request element to check'),
                      value: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      key: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe('The name of the element contained in the particular type'),
                      type: type("'header' | 'cookie' | 'query'").describe(
                        'The type of request element to check',
                      ),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('An array of requirements that are needed to match'),
              'permanent?': type('boolean').describe(
                'A boolean to toggle between permanent and temporary redirect. When `true`, the status code is `308`. When `false` the status code is `307`.',
              ),
              source: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe('A pattern that matches each incoming pathname (excluding querystring).'),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('unknown[] <= 1024'))
          .describe('A list of redirect definitions.'),
        'regions?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
            ),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 1000'))
          .describe(
            "An array of the regions the deployment's Serverless Functions should be deployed to",
          ),
        'rewrites?': type(
          type(
            type({
              destination: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe('An absolute pathname to an existing resource or an external URL.'),
              'has?': type(
                type(
                  type(
                    type({
                      type: type("'host'").describe('The type of request element to check'),
                      value: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      key: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe('The name of the element contained in the particular type'),
                      type: type("'header' | 'cookie' | 'query'").describe(
                        'The type of request element to check',
                      ),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('An array of requirements that are needed to match'),
              'missing?': type(
                type(
                  type(
                    type({
                      type: type("'host'").describe('The type of request element to check'),
                      value: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      key: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe('The name of the element contained in the particular type'),
                      type: type("'header' | 'cookie' | 'query'").describe(
                        'The type of request element to check',
                      ),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('An array of requirements that are needed to match'),
              source: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe('A pattern that matches each incoming pathname (excluding querystring).'),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('unknown[] <= 1024'))
          .describe('A list of rewrite definitions.'),
        'routes?': type(
          type(
            type(
              type({
                'caseSensitive?': 'boolean',
                'check?': 'boolean',
                'continue?': 'boolean',
                'dest?': type('string').narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                ),
                'has?': type(
                  type(
                    type(
                      type({
                        type: type("'host'").describe('The type of request element to check'),
                        value: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          )
                          .describe(
                            'A regular expression used to match the value. Named groups can be used in the destination',
                          ),
                        '+': 'reject',
                      }),
                    ).or(
                      type({
                        key: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          )
                          .describe('The name of the element contained in the particular type'),
                        type: type("'header' | 'cookie' | 'query'").describe(
                          'The type of request element to check',
                        ),
                        'value?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          )
                          .describe(
                            'A regular expression used to match the value. Named groups can be used in the destination',
                          ),
                        '+': 'reject',
                      }),
                    ),
                  ).array(),
                )
                  .and(type('unknown[] <= 16'))
                  .describe('An array of requirements that are needed to match'),
                'headers?': type({
                  '[string]': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                }),
                'important?': 'boolean',
                'locale?': type({
                  'cookie?': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                  'default?': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                  'path?': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                  'redirect?': type({
                    '[string]': type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                  'value?': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                  '+': 'reject',
                }).narrow((data) => Object.keys(data).length >= 1),
                'methods?': type(
                  type(
                    type('string').narrow(
                      (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
                    ),
                  ).array(),
                ).and(type('unknown[] <= 10')),
                'middleware?': 'number',
                'middlewarePath?': 'string',
                'middlewareRawSrc?': 'string[]',
                'missing?': type(
                  type(
                    type(
                      type({
                        type: type("'host'").describe('The type of request element to check'),
                        value: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          )
                          .describe(
                            'A regular expression used to match the value. Named groups can be used in the destination',
                          ),
                        '+': 'reject',
                      }),
                    ).or(
                      type({
                        key: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          )
                          .describe('The name of the element contained in the particular type'),
                        type: type("'header' | 'cookie' | 'query'").describe(
                          'The type of request element to check',
                        ),
                        'value?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          )
                          .describe(
                            'A regular expression used to match the value. Named groups can be used in the destination',
                          ),
                        '+': 'reject',
                      }),
                    ),
                  ).array(),
                )
                  .and(type('unknown[] <= 16'))
                  .describe('An array of requirements that are needed to match'),
                'override?': 'boolean',
                src: type('string').narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                ),
                'status?': 'number.integer >= 100 & number.integer <= 999',
                'user?': 'boolean',
                '+': 'reject',
              }),
            ).or(
              type({
                handle: "'error' | 'filesystem' | 'hit' | 'miss' | 'resource' | 'rewrite'",
                '+': 'reject',
              }),
            ),
          ).array(),
        )
          .and(type('unknown[] <= 1024'))
          .describe(
            'A list of routes objects used to rewrite paths to point towards other internal or external paths',
          ),
        'target?': type("'staging' | 'production'").describe(
          'Either not defined, `staging`, or `production`. If `staging`, a staging alias in the format `<project>.<team>.now.sh` will be assigned. If `production`, any aliases defined in `alias` will be assigned',
        ),
        'trailingSlash?': type('boolean').describe(
          'When `false`, visiting a path that ends with a forward slash will respond with a `308` status code and redirect to the path without the trailing slash.',
        ),
        'withLatestCommit?': type('boolean').describe(
          "When `true` and `deploymentId` is passed in, the sha from the previous deployment's `gitSource` is removed forcing the latest commit to be used.",
        ),
      }),
    )
    .output(
      type({
        alias: type('string[]').describe(
          'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
        ),
        aliasAssigned: type('boolean').describe(
          'A boolean that will be true when the aliases from the alias property were assigned successfully',
        ),
        'aliasAssignedAt?': 'number | boolean | null',
        'aliasError?': type(type({ code: 'string', message: 'string' }))
          .or('null')
          .describe(
            'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
          ),
        'aliasFinal?': 'string | null',
        'aliasWarning?': type(
          type({ 'action?': 'string', code: 'string', 'link?': 'string', message: 'string' }),
        ).or('null'),
        'automaticAliases?': 'string[]',
        bootedAt: 'number',
        build: type({
          env: type('string[]').describe(
            'The keys of the environment variables that were assigned during the build phase.',
          ),
        }),
        'buildErrorAt?': 'number',
        buildingAt: 'number',
        'builds?': type(type({})).array(),
        'canceledAt?': 'number',
        'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
        'checksState?': "'registered' | 'running' | 'completed'",
        createdAt: type('number').describe(
          'A number containing the date when the deployment was created in milliseconds',
        ),
        createdIn: type('string').describe('The region where the deployment was first created'),
        creator: type({
          uid: type('string').describe('The ID of the user that created the deployment'),
          'username?': type('string').describe(
            'The username of the user that created the deployment',
          ),
        }).describe('Information about the deployment creator'),
        env: type('string[]').describe(
          'The keys of the environment variables that were assigned during runtime',
        ),
        'errorCode?': 'string',
        'errorLink?': 'string',
        'errorMessage?': 'string | null',
        'errorStep?': 'string',
        'functions?': type(
          type({
            '[string]': type({
              'excludeFiles?': 'string',
              'includeFiles?': 'string',
              'maxDuration?': 'number',
              'memory?': 'number',
              'runtime?': 'string',
            }).describe('An object used to configure your Serverless Functions'),
          }),
        )
          .or('null')
          .describe('An object used to configure your Serverless Functions'),
        'gitRepo?': type(
          type(
            type(
              type({
                defaultBranch: 'string',
                name: 'string',
                namespace: 'string',
                ownerType: "'team' | 'user'",
                path: 'string',
                private: 'boolean',
                projectId: 'number',
                type: "'gitlab'",
                url: 'string',
              }),
            ).or(
              type({
                defaultBranch: 'string',
                name: 'string',
                org: 'string',
                ownerType: "'team' | 'user'",
                path: 'string',
                private: 'boolean',
                repo: 'string',
                repoId: 'number',
                repoOwnerId: 'string',
                type: "'github'",
              }),
            ),
          ).or(
            type({
              defaultBranch: 'string',
              name: 'string',
              owner: 'string',
              ownerType: "'team' | 'user'",
              path: 'string',
              private: 'boolean',
              repoUuid: 'string',
              slug: 'string',
              type: "'bitbucket'",
              workspaceUuid: 'string',
            }),
          ),
        ).or('null'),
        'gitSource?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type({
                          'prId?': 'number | null',
                          'ref?': 'string | null',
                          repoId: 'string | number',
                          'sha?': 'string',
                          type: "'github'",
                        }),
                      ).or(
                        type({
                          org: 'string',
                          'prId?': 'number | null',
                          'ref?': 'string | null',
                          repo: 'string',
                          'sha?': 'string',
                          type: "'github'",
                        }),
                      ),
                    ).or(
                      type({
                        'prId?': 'number | null',
                        projectId: 'string | number',
                        'ref?': 'string | null',
                        'sha?': 'string',
                        type: "'gitlab'",
                      }),
                    ),
                  ).or(
                    type({
                      'prId?': 'number | null',
                      'ref?': 'string | null',
                      repoUuid: 'string',
                      'sha?': 'string',
                      type: "'bitbucket'",
                      'workspaceUuid?': 'string',
                    }),
                  ),
                ).or(
                  type({
                    owner: 'string',
                    'prId?': 'number | null',
                    'ref?': 'string | null',
                    'sha?': 'string',
                    slug: 'string',
                    type: "'bitbucket'",
                  }),
                ),
              ).or(type({ gitUrl: 'string', ref: 'string', sha: 'string', type: "'custom'" })),
            ).or(
              type({
                'org?': 'string',
                ref: 'string',
                'repo?': 'string',
                repoId: 'number',
                sha: 'string',
                type: "'github'",
              }),
            ),
          ).or(type({ projectId: 'number', ref: 'string', sha: 'string', type: "'gitlab'" })),
        ).or(
          type({
            'owner?': 'string',
            ref: 'string',
            repoUuid: 'string',
            sha: 'string',
            'slug?': 'string',
            type: "'bitbucket'",
            workspaceUuid: 'string',
          }),
        ),
        id: type('string').describe('A string holding the unique ID of the deployment'),
        inspectorUrl: type('string | null').describe('Vercel URL to inspect the deployment.'),
        isInConcurrentBuildsQueue: type('boolean').describe(
          'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
        ),
        'lambdas?': type(
          type({
            'createdAt?': 'number',
            'entrypoint?': 'string | null',
            id: 'string',
            output: type(type({ functionName: 'string', path: 'string' })).array(),
            'readyState?': "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'READY'",
            'readyStateAt?': 'number',
          }),
        ).array(),
        meta: type({
          '[string]': type('string').describe("An object containing the deployment's metadata"),
        }).describe("An object containing the deployment's metadata"),
        'monorepoManager?': type('string | null').describe(
          'An monorepo manager that was used for the deployment',
        ),
        name: type('string').describe(
          'The name of the project associated with the deployment at the time that the deployment was created',
        ),
        ownerId: type('string').describe(
          'The unique ID of the user or team the deployment belongs to',
        ),
        plan: type("'hobby' | 'enterprise' | 'pro' | 'oss'").describe(
          'The pricing plan the deployment was made under',
        ),
        'previewCommentsEnabled?': type('boolean').describe(
          'Whether or not preview comments are enabled for the deployment',
        ),
        projectId: type('string').describe(
          'The ID of the project the deployment is associated with',
        ),
        public: type('boolean').describe(
          'A boolean representing if the deployment is public or not. By default this is `false`',
        ),
        readyState: type(
          "'QUEUED' | 'BUILDING' | 'ERROR' | 'INITIALIZING' | 'READY' | 'CANCELED'",
        ).describe(
          'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
        ),
        regions: type('string[]').describe('The regions the deployment exists in'),
        routes: type(
          type(
            type(
              type(
                type({
                  'caseSensitive?': 'boolean',
                  'check?': 'boolean',
                  'continue?': 'boolean',
                  'dest?': 'string',
                  'has?': type(
                    type(type({ type: "'host'", value: 'string' })).or(
                      type({
                        key: 'string',
                        type: "'header' | 'cookie' | 'query'",
                        'value?': 'string',
                      }),
                    ),
                  ).array(),
                  'headers?': type({ '[string]': 'string' }),
                  'important?': 'boolean',
                  'locale?': type({
                    'cookie?': 'string',
                    'redirect?': type({ '[string]': 'string' }).describe(
                      'Construct a type with a set of properties K of type T',
                    ),
                  }),
                  'methods?': 'string[]',
                  'middleware?': type('number').describe(
                    'A middleware index in the `middleware` key under the build result',
                  ),
                  'middlewarePath?': type('string').describe(
                    'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                  ),
                  'middlewareRawSrc?': type('string[]').describe(
                    'The original middleware matchers.',
                  ),
                  'missing?': type(
                    type(type({ type: "'host'", value: 'string' })).or(
                      type({
                        key: 'string',
                        type: "'header' | 'cookie' | 'query'",
                        'value?': 'string',
                      }),
                    ),
                  ).array(),
                  'override?': 'boolean',
                  src: 'string',
                  'status?': 'number',
                }).describe(
                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                ),
              ).or(
                type({
                  'dest?': 'string',
                  handle: "'filesystem' | 'hit' | 'miss' | 'rewrite' | 'error' | 'resource'",
                  'src?': 'string',
                  'status?': 'number',
                }).describe(
                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                ),
              ),
            ).or(
              type({ continue: 'boolean', middleware: '0', src: 'string' }).describe(
                'A list of routes objects used to rewrite paths to point towards other internal or external paths',
              ),
            ),
          ).array(),
        )
          .or('null')
          .describe(
            'A list of routes objects used to rewrite paths to point towards other internal or external paths',
          ),
        'source?': type("'cli' | 'git' | 'import' | 'import/repo' | 'clone/repo'").describe(
          'Where was the deployment created from',
        ),
        'target?': type("'production' | 'staging' | null").describe(
          'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
        ),
        'team?': type({
          id: type('string').describe('The ID of the team owner'),
          name: type('string').describe('The name of the team owner'),
          slug: type('string').describe('The slug of the team owner'),
        }).describe('The team that owns the deployment if any'),
        type: "'LAMBDAS'",
        url: type('string').describe('A string with the unique URL of the deployment'),
        'userAliases?': type('string[]').describe(
          'An array of domains that were provided by the user when creating the Deployment.',
        ),
        version: type('2').describe('The platform version that was used to create the deployment.'),
      }).describe('The successfully created deployment'),
    ),
  getV13DeploymentsIdOrUrl: oc
    .route({
      method: 'GET',
      path: '/v13/deployments/{idOrUrl}',
      tags: ['deployments'],
      summary: 'Get a deployment by ID or URL',
      description:
        'Retrieves information for a deployment either by supplying its ID (`id` property) or Hostname (`url` property). Additional details will be included when the authenticated user is an owner of the deployment.',
      successDescription:
        'The deployment including only public information\nThe deployment including both public and private information',
    })
    .input(
      type({
        idOrUrl: type('string').describe('The unique identifier or hostname of the deployment.'),
        'withGitRepoInfo?': type('string').describe('Whether to add in gitRepo information.'),
        'teamId?': type('string'),
      }),
    )
    .output(
      type(
        type({
          alias: type('string[]').describe(
            'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
          ),
          aliasAssigned: type('boolean').describe(
            'A boolean that will be true when the aliases from the alias property were assigned successfully',
          ),
          'aliasAssignedAt?': 'number | boolean | null',
          'aliasError?': type(type({ code: 'string', message: 'string' }))
            .or('null')
            .describe(
              'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
            ),
          'aliasFinal?': 'string | null',
          'aliasWarning?': type(
            type({ 'action?': 'string', code: 'string', 'link?': 'string', message: 'string' }),
          ).or('null'),
          'automaticAliases?': 'string[]',
          bootedAt: 'number',
          build: type({
            env: type('string[]').describe(
              'The keys of the environment variables that were assigned during the build phase.',
            ),
          }),
          'buildErrorAt?': 'number',
          buildingAt: 'number',
          'builds?': type(type({})).array(),
          'canceledAt?': 'number',
          'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
          'checksState?': "'registered' | 'running' | 'completed'",
          createdAt: type('number').describe(
            'A number containing the date when the deployment was created in milliseconds',
          ),
          createdIn: type('string').describe('The region where the deployment was first created'),
          creator: type({
            uid: type('string').describe('The ID of the user that created the deployment'),
            'username?': type('string').describe(
              'The username of the user that created the deployment',
            ),
          }).describe('Information about the deployment creator'),
          env: type('string[]').describe(
            'The keys of the environment variables that were assigned during runtime',
          ),
          'errorCode?': 'string',
          'errorLink?': 'string',
          'errorMessage?': 'string | null',
          'errorStep?': 'string',
          'functions?': type(
            type({
              '[string]': type({
                'excludeFiles?': 'string',
                'includeFiles?': 'string',
                'maxDuration?': 'number',
                'memory?': 'number',
                'runtime?': 'string',
              }).describe('An object used to configure your Serverless Functions'),
            }),
          )
            .or('null')
            .describe('An object used to configure your Serverless Functions'),
          'gitRepo?': type(
            type(
              type(
                type({
                  defaultBranch: 'string',
                  name: 'string',
                  namespace: 'string',
                  ownerType: "'team' | 'user'",
                  path: 'string',
                  private: 'boolean',
                  projectId: 'number',
                  type: "'gitlab'",
                  url: 'string',
                }),
              ).or(
                type({
                  defaultBranch: 'string',
                  name: 'string',
                  org: 'string',
                  ownerType: "'team' | 'user'",
                  path: 'string',
                  private: 'boolean',
                  repo: 'string',
                  repoId: 'number',
                  repoOwnerId: 'string',
                  type: "'github'",
                }),
              ),
            ).or(
              type({
                defaultBranch: 'string',
                name: 'string',
                owner: 'string',
                ownerType: "'team' | 'user'",
                path: 'string',
                private: 'boolean',
                repoUuid: 'string',
                slug: 'string',
                type: "'bitbucket'",
                workspaceUuid: 'string',
              }),
            ),
          ).or('null'),
          'gitSource?': type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type({
                            'prId?': 'number | null',
                            'ref?': 'string | null',
                            repoId: 'string | number',
                            'sha?': 'string',
                            type: "'github'",
                          }),
                        ).or(
                          type({
                            org: 'string',
                            'prId?': 'number | null',
                            'ref?': 'string | null',
                            repo: 'string',
                            'sha?': 'string',
                            type: "'github'",
                          }),
                        ),
                      ).or(
                        type({
                          'prId?': 'number | null',
                          projectId: 'string | number',
                          'ref?': 'string | null',
                          'sha?': 'string',
                          type: "'gitlab'",
                        }),
                      ),
                    ).or(
                      type({
                        'prId?': 'number | null',
                        'ref?': 'string | null',
                        repoUuid: 'string',
                        'sha?': 'string',
                        type: "'bitbucket'",
                        'workspaceUuid?': 'string',
                      }),
                    ),
                  ).or(
                    type({
                      owner: 'string',
                      'prId?': 'number | null',
                      'ref?': 'string | null',
                      'sha?': 'string',
                      slug: 'string',
                      type: "'bitbucket'",
                    }),
                  ),
                ).or(type({ gitUrl: 'string', ref: 'string', sha: 'string', type: "'custom'" })),
              ).or(
                type({
                  'org?': 'string',
                  ref: 'string',
                  'repo?': 'string',
                  repoId: 'number',
                  sha: 'string',
                  type: "'github'",
                }),
              ),
            ).or(type({ projectId: 'number', ref: 'string', sha: 'string', type: "'gitlab'" })),
          ).or(
            type({
              'owner?': 'string',
              ref: 'string',
              repoUuid: 'string',
              sha: 'string',
              'slug?': 'string',
              type: "'bitbucket'",
              workspaceUuid: 'string',
            }),
          ),
          id: type('string').describe('A string holding the unique ID of the deployment'),
          inspectorUrl: type('string | null').describe('Vercel URL to inspect the deployment.'),
          isInConcurrentBuildsQueue: type('boolean').describe(
            'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
          ),
          'lambdas?': type(
            type({
              'createdAt?': 'number',
              'entrypoint?': 'string | null',
              id: 'string',
              output: type(type({ functionName: 'string', path: 'string' })).array(),
              'readyState?': "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'READY'",
              'readyStateAt?': 'number',
            }),
          ).array(),
          meta: type({
            '[string]': type('string').describe("An object containing the deployment's metadata"),
          }).describe("An object containing the deployment's metadata"),
          'monorepoManager?': type('string | null').describe(
            'An monorepo manager that was used for the deployment',
          ),
          name: type('string').describe(
            'The name of the project associated with the deployment at the time that the deployment was created',
          ),
          ownerId: type('string').describe(
            'The unique ID of the user or team the deployment belongs to',
          ),
          plan: type("'hobby' | 'enterprise' | 'pro' | 'oss'").describe(
            'The pricing plan the deployment was made under',
          ),
          'previewCommentsEnabled?': type('boolean').describe(
            'Whether or not preview comments are enabled for the deployment',
          ),
          projectId: type('string').describe(
            'The ID of the project the deployment is associated with',
          ),
          public: type('boolean').describe(
            'A boolean representing if the deployment is public or not. By default this is `false`',
          ),
          readyState: type(
            "'QUEUED' | 'BUILDING' | 'ERROR' | 'INITIALIZING' | 'READY' | 'CANCELED'",
          ).describe(
            'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
          ),
          regions: type('string[]').describe('The regions the deployment exists in'),
          routes: type(
            type(
              type(
                type(
                  type({
                    'caseSensitive?': 'boolean',
                    'check?': 'boolean',
                    'continue?': 'boolean',
                    'dest?': 'string',
                    'has?': type(
                      type(type({ type: "'host'", value: 'string' })).or(
                        type({
                          key: 'string',
                          type: "'header' | 'cookie' | 'query'",
                          'value?': 'string',
                        }),
                      ),
                    ).array(),
                    'headers?': type({ '[string]': 'string' }),
                    'important?': 'boolean',
                    'locale?': type({
                      'cookie?': 'string',
                      'redirect?': type({ '[string]': 'string' }).describe(
                        'Construct a type with a set of properties K of type T',
                      ),
                    }),
                    'methods?': 'string[]',
                    'middleware?': type('number').describe(
                      'A middleware index in the `middleware` key under the build result',
                    ),
                    'middlewarePath?': type('string').describe(
                      'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                    ),
                    'middlewareRawSrc?': type('string[]').describe(
                      'The original middleware matchers.',
                    ),
                    'missing?': type(
                      type(type({ type: "'host'", value: 'string' })).or(
                        type({
                          key: 'string',
                          type: "'header' | 'cookie' | 'query'",
                          'value?': 'string',
                        }),
                      ),
                    ).array(),
                    'override?': 'boolean',
                    src: 'string',
                    'status?': 'number',
                  }).describe(
                    'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                  ),
                ).or(
                  type({
                    'dest?': 'string',
                    handle: "'filesystem' | 'hit' | 'miss' | 'rewrite' | 'error' | 'resource'",
                    'src?': 'string',
                    'status?': 'number',
                  }).describe(
                    'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                  ),
                ),
              ).or(
                type({ continue: 'boolean', middleware: '0', src: 'string' }).describe(
                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                ),
              ),
            ).array(),
          )
            .or('null')
            .describe(
              'A list of routes objects used to rewrite paths to point towards other internal or external paths',
            ),
          'source?': type("'cli' | 'git' | 'import' | 'import/repo' | 'clone/repo'").describe(
            'Where was the deployment created from',
          ),
          'target?': type("'production' | 'staging' | null").describe(
            'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
          ),
          'team?': type({
            id: type('string').describe('The ID of the team owner'),
            name: type('string').describe('The name of the team owner'),
            slug: type('string').describe('The slug of the team owner'),
          }).describe('The team that owns the deployment if any'),
          type: "'LAMBDAS'",
          url: type('string').describe('A string with the unique URL of the deployment'),
          'userAliases?': type('string[]').describe(
            'An array of domains that were provided by the user when creating the Deployment.',
          ),
          version: type('2').describe(
            'The platform version that was used to create the deployment.',
          ),
        }).describe('The deployment including both public and private information'),
      ).or(
        type({
          alias: type('string[]').describe(
            'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
          ),
          aliasAssigned: type('boolean').describe(
            'A boolean that will be true when the aliases from the alias property were assigned successfully',
          ),
          'aliasError?': type(type({ code: 'string', message: 'string' }))
            .or('null')
            .describe(
              'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
            ),
          'aliasFinal?': 'string | null',
          'aliasWarning?': type(
            type({ 'action?': 'string', code: 'string', 'link?': 'string', message: 'string' }),
          ).or('null'),
          'automaticAliases?': 'string[]',
          bootedAt: 'number',
          'buildErrorAt?': 'number',
          buildingAt: 'number',
          'canceledAt?': 'number',
          'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
          'checksState?': "'registered' | 'running' | 'completed'",
          createdAt: type('number').describe(
            'A number containing the date when the deployment was created in milliseconds',
          ),
          creator: type({
            uid: type('string').describe('The ID of the user that created the deployment'),
            'username?': type('string').describe(
              'The username of the user that created the deployment',
            ),
          }).describe('Information about the deployment creator'),
          'errorCode?': 'string',
          'errorLink?': 'string',
          'errorMessage?': 'string | null',
          'errorStep?': 'string',
          'gitSource?': type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type({
                            'prId?': 'number | null',
                            'ref?': 'string | null',
                            repoId: 'string | number',
                            'sha?': 'string',
                            type: "'github'",
                          }),
                        ).or(
                          type({
                            org: 'string',
                            'prId?': 'number | null',
                            'ref?': 'string | null',
                            repo: 'string',
                            'sha?': 'string',
                            type: "'github'",
                          }),
                        ),
                      ).or(
                        type({
                          'prId?': 'number | null',
                          projectId: 'string | number',
                          'ref?': 'string | null',
                          'sha?': 'string',
                          type: "'gitlab'",
                        }),
                      ),
                    ).or(
                      type({
                        'prId?': 'number | null',
                        'ref?': 'string | null',
                        repoUuid: 'string',
                        'sha?': 'string',
                        type: "'bitbucket'",
                        'workspaceUuid?': 'string',
                      }),
                    ),
                  ).or(
                    type({
                      owner: 'string',
                      'prId?': 'number | null',
                      'ref?': 'string | null',
                      'sha?': 'string',
                      slug: 'string',
                      type: "'bitbucket'",
                    }),
                  ),
                ).or(type({ gitUrl: 'string', ref: 'string', sha: 'string', type: "'custom'" })),
              ).or(
                type({
                  'org?': 'string',
                  ref: 'string',
                  'repo?': 'string',
                  repoId: 'number',
                  sha: 'string',
                  type: "'github'",
                }),
              ),
            ).or(type({ projectId: 'number', ref: 'string', sha: 'string', type: "'gitlab'" })),
          ).or(
            type({
              'owner?': 'string',
              ref: 'string',
              repoUuid: 'string',
              sha: 'string',
              'slug?': 'string',
              type: "'bitbucket'",
              workspaceUuid: 'string',
            }),
          ),
          id: type('string').describe('A string holding the unique ID of the deployment'),
          'lambdas?': type(
            type({
              'createdAt?': 'number',
              'entrypoint?': 'string | null',
              id: 'string',
              output: type(type({ functionName: 'string', path: 'string' })).array(),
              'readyState?': "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'READY'",
              'readyStateAt?': 'number',
            }),
          ).array(),
          meta: type({
            '[string]': type('string').describe("An object containing the deployment's metadata"),
          }).describe("An object containing the deployment's metadata"),
          name: type('string').describe(
            'The name of the project associated with the deployment at the time that the deployment was created',
          ),
          'previewCommentsEnabled?': type('boolean').describe(
            'Whether or not preview comments are enabled for the deployment',
          ),
          public: type('boolean').describe(
            'A boolean representing if the deployment is public or not. By default this is `false`',
          ),
          readyState: type(
            "'QUEUED' | 'BUILDING' | 'ERROR' | 'INITIALIZING' | 'READY' | 'CANCELED'",
          ).describe(
            'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
          ),
          regions: type('string[]').describe('The regions the deployment exists in'),
          'source?': type("'cli' | 'git' | 'import' | 'import/repo' | 'clone/repo'").describe(
            'Where was the deployment created from',
          ),
          'target?': type("'production' | 'staging' | null").describe(
            'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
          ),
          'team?': type({
            id: type('string').describe('The ID of the team owner'),
            name: type('string').describe('The name of the team owner'),
            slug: type('string').describe('The slug of the team owner'),
          }).describe('The team that owns the deployment if any'),
          type: "'LAMBDAS'",
          url: type('string').describe('A string with the unique URL of the deployment'),
          'userAliases?': type('string[]').describe(
            'An array of domains that were provided by the user when creating the Deployment.',
          ),
          version: type('2').describe(
            'The platform version that was used to create the deployment.',
          ),
        }).describe('The deployment including only public information'),
      ),
    ),
  deleteV13DeploymentsId: oc
    .route({
      method: 'DELETE',
      path: '/v13/deployments/{id}',
      tags: ['deployments'],
      summary: 'Delete a Deployment',
      description:
        'This API allows you to delete a deployment, either by supplying its `id` in the URL or the `url` of the deployment as a query parameter. You can obtain the ID, for example, by listing all deployments.',
      successDescription: 'The deployment was successfully deleted',
    })
    .input(
      type({
        id: type('string').describe('The ID of the deployment to be deleted'),
        'url?': type('string').describe(
          'A Deployment or Alias URL. In case it is passed, the ID will be ignored',
        ),
        'teamId?': type('string'),
      }),
    )
    .output(
      type({
        state: type("'DELETED'").describe('A constant with the final state of the deployment.'),
        uid: type('string').describe('The removed deployment ID.'),
      }),
    ),
  deleteV2AliasesAliasId: oc
    .route({
      method: 'DELETE',
      path: '/v2/aliases/{aliasId}',
      tags: ['aliases'],
      summary: 'Delete an Alias',
      description: 'Delete an Alias with the specified ID.',
      successDescription: 'The alias was successfully removed',
    })
    .input(
      type({
        aliasId: type('string').describe('The ID or alias that will be removed'),
        'teamId?': type('string'),
      }),
    )
    .output(type({ status: "'SUCCESS'" })),
  getV2DeploymentsIdOrUrlEvents: oc
    .route({
      method: 'GET',
      path: '/v2/deployments/{idOrUrl}/events',
      tags: ['deployments'],
      summary: 'Get deployment events',
      description:
        'Get the build logs of a deployment by deployment ID and build ID. It can work as an infinite stream of logs or as a JSON endpoint depending on the input parameters.',
      successDescription:
        'A stream of jsonlines where each line is a deployment log item.\nArray of deployment logs for the provided query.',
    })
    .input(
      type({
        idOrUrl: type('string').describe('The unique identifier or hostname of the deployment.'),
        'direction?': type("'backward' | 'forward'").describe(
          'Order of the returned events based on the timestamp.',
        ),
        'follow?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1')
          .describe('When enabled, this endpoint will return live events as they happen.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe(
            'Maximum number of events to return. Provide `-1` to return all available logs.',
          ),
        'name?': type('string').describe('Deployment build ID.'),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Timestamp for when build logs should be pulled from.'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Timestamp for when the build logs should be pulled up until.'),
        'statusCode?': type('unknown')
          .pipe((data, ctx) => {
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
          })
          .describe('HTTP status code range to filter events by.'),
        'delimiter?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1'),
        'builds?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1'),
        'teamId?': type('string'),
      }),
    )
    .output(
      type(
        type(
          type(
            type(
              type(
                type(
                  type({
                    created: 'number',
                    payload: type({
                      date: 'number',
                      deploymentId: 'string',
                      id: 'string',
                      serial: 'string',
                      'text?': 'string',
                    }),
                    type: "'command'",
                  }),
                ).or(
                  type({
                    created: 'number',
                    payload: type({
                      date: 'number',
                      deploymentId: 'string',
                      id: 'string',
                      info: type({
                        'entrypoint?': 'string',
                        name: 'string',
                        'path?': 'string',
                        'step?': 'string',
                        type: 'string',
                      }),
                      serial: 'string',
                    }),
                    type: "'deployment-state'",
                  }),
                ),
              ).or(
                type({
                  created: 'number',
                  payload: type({
                    date: 'number',
                    deploymentId: 'string',
                    id: 'string',
                    info: type({
                      'entrypoint?': 'string',
                      name: 'string',
                      'path?': 'string',
                      'step?': 'string',
                      type: 'string',
                    }),
                    serial: 'string',
                  }),
                  type: "'delimiter'",
                }),
              ),
            ).or(
              type({
                created: 'number',
                payload: type({
                  created: 'number',
                  date: 'number',
                  deploymentId: 'string',
                  id: 'string',
                  serial: 'string',
                  'text?': 'string',
                }),
                type: "'exit'",
              }),
            ),
          ).or(
            type({
              created: 'number',
              payload: type({
                date: 'number',
                deploymentId: 'string',
                id: 'string',
                info: type({
                  'entrypoint?': 'string',
                  name: 'string',
                  'path?': 'string',
                  'step?': 'string',
                  type: 'string',
                }),
                'requestId?': 'string',
                serial: 'string',
                'text?': 'string',
              }),
              type: "'middleware'",
            }),
          ),
        ).or(
          type({
            created: 'number',
            payload: type({
              date: 'number',
              deploymentId: 'string',
              id: 'string',
              info: type({
                'entrypoint?': 'string',
                name: 'string',
                'path?': 'string',
                'step?': 'string',
                type: 'string',
              }),
              'requestId?': 'string',
              serial: 'string',
              'statusCode?': 'number',
              'text?': 'string',
            }),
            type: "'delimiter' | 'command' | 'stdout' | 'stderr' | 'exit' | 'deployment-state' | 'middleware' | 'middleware-invocation' | 'edge-function-invocation' | 'fatal'",
          }),
        ),
      ).array(),
    ),
  getV2DeploymentsIdAliases: oc
    .route({
      method: 'GET',
      path: '/v2/deployments/{id}/aliases',
      tags: ['aliases'],
      summary: 'List Deployment Aliases',
      description:
        'Retrieves all Aliases for the Deployment with the given ID. The authenticated User must own the deployment.',
      successDescription: 'The list of aliases assigned to the deployment',
    })
    .input(
      type({
        id: type('string').describe('The ID of the deployment the aliases should be listed for'),
        'teamId?': type('string'),
      }),
    )
    .output(
      type({
        aliases: type(
          type({
            alias: type('string').describe(
              'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
            ),
            created: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date when the alias was created'),
            'protectionBypass?': type({ '[string]': 'string' }).describe(
              'Construct a type with a set of properties K of type T',
            ),
            'redirect?': type('string | null').describe(
              'Target destination domain for redirect when the alias is a redirect',
            ),
            uid: type('string').describe('The unique identifier of the alias'),
          }).describe('A list of the aliases assigned to the deployment'),
        )
          .array()
          .describe('A list of the aliases assigned to the deployment'),
      }),
    ),
  postV2DeploymentsIdAliases: oc
    .route({
      method: 'POST',
      path: '/v2/deployments/{id}/aliases',
      tags: ['aliases'],
      summary: 'Assign an Alias',
      description:
        'Creates a new alias for the deployment with the given deployment ID. The authenticated user must own this deployment. If the desired alias is already assigned to another deployment, then it will be removed from the old deployment and assigned to the new one.',
      successDescription: 'The alias was successfully assigned to the deployment',
    })
    .input(
      type({
        id: type('string').describe('The ID of the deployment the aliases should be listed for'),
        'teamId?': type('string'),
        'alias?': type('string').describe(
          'The alias we want to assign to the deployment defined in the URL',
        ),
        'redirect?': type('string | null').describe(
          'The redirect property will take precedence over the deployment id from the URL and consists of a hostname (like test.com) to which the alias should redirect using status code 307',
        ),
      }),
    )
    .output(
      type({
        alias: type('string').describe('The assigned alias name'),
        created: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date when the alias was created'),
        'oldDeploymentId?': type('string | null').describe(
          'The unique identifier of the previously aliased deployment, only received when the alias was used before',
        ),
        uid: type('string').describe('The unique identifier of the alias'),
      }),
    ),
  postV2DomainsDomainRecords: oc
    .route({
      method: 'POST',
      path: '/v2/domains/{domain}/records',
      tags: ['dns'],
      summary: 'Create a DNS record',
      description: 'Creates a DNS record for a domain.',
      successDescription: 'Successful response showing the uid of the newly created DNS record.',
    })
    .input(
      type({
        domain: type('string').describe('The domain used to create the DNS record.'),
        'teamId?': type('string'),
        type: type(
          "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
        ).describe('The type of record, it could be one of the valid DNS records.'),
      }),
    )
    .output(
      type(type({ uid: 'string', updated: 'number' })).or(
        type({ uid: type('string').describe('The id of the newly created DNS record') }),
      ),
    ),
  deleteV2DomainsDomainRecordsRecordId: oc
    .route({
      method: 'DELETE',
      path: '/v2/domains/{domain}/records/{recordId}',
      tags: ['dns'],
      summary: 'Delete a DNS record',
      description: 'Removes an existing DNS record from a domain name.',
      successDescription: 'Successful response by removing the specified DNS record.',
    })
    .input(type({ domain: type('string'), recordId: type('string'), 'teamId?': type('string') }))
    .output(type({})),
  postV2Files: oc
    .route({
      method: 'POST',
      path: '/v2/files',
      tags: ['deployments'],
      summary: 'Upload Deployment Files',
      description:
        "Before you create a deployment you need to upload the required files for that deployment. To do it, you need to first upload each file to this endpoint. Once that's completed, you can create a new deployment with the uploaded files. The file content must be placed inside the body of the request. In the case of a successful response you'll receive a status code 200 with an empty body.",
      successDescription: 'File already uploaded\nFile successfully uploaded',
    })
    .input(type({ 'teamId?': type('string') }))
    .output(
      type(
        type({ urls: type('string[]').describe('Array of URLs where the file was updated') }),
      ).or(type({})),
    ),
  getV2IntegrationsLogDrains: oc
    .route({
      method: 'GET',
      path: '/v2/integrations/log-drains',
      tags: ['logDrains'],
      summary: 'Retrieves a list of Integration log drains',
      description:
        'Retrieves a list of all Integration log drains that are defined for the authorized account. When using an OAuth2 token, the list is limited to log drains created by the authenticated integration.',
      successDescription: 'A list of log drains',
    })
    .input(type({ 'teamId?': type('string') }))
    .output(
      type(
        type({
          'branch?': type('string').describe('The branch regexp of log drain'),
          'clientId?': type('string').describe(
            'The oauth2 client application id that created this log drain',
          ),
          'configurationId?': type('string').describe(
            'The client configuration this log drain was created with',
          ),
          createdAt: type('number').describe(
            'A timestamp that tells you when the log drain was created',
          ),
          'createdFrom?': type("'self-served' | 'integration'").describe(
            'Whether the log drain was created by an integration or by a user',
          ),
          'deliveryFormat?': type("'json' | 'ndjson' | 'syslog'").describe(
            'The delivery log format',
          ),
          'environment?': type("'production' | 'preview'").describe('The environment of log drain'),
          'headers?': type({ '[string]': 'string' }).describe(
            'Construct a type with a set of properties K of type T',
          ),
          id: type('string').describe(
            'The unique identifier of the log drain. Always prefixed with `ld_`',
          ),
          name: type('string').describe('The name of the log drain'),
          ownerId: type('string').describe(
            'The identifier of the team or user whose events will trigger the log drain',
          ),
          'projectId?': 'string | null',
          'projectIds?': type('string[]').describe(
            'The identifier of the projects this log drain is associated with',
          ),
          'sources?': type(
            type("'static' | 'lambda' | 'build' | 'edge' | 'external'").describe(
              'The sources from which logs are currently being delivered to this log drain.',
            ),
          )
            .array()
            .describe(
              'The sources from which logs are currently being delivered to this log drain.',
            ),
          type: type("'json' | 'ndjson' | 'syslog'").describe('The type of log format'),
          url: type('string').describe('The URL to call when logs are generated'),
        }),
      ).array(),
    ),
  postV2IntegrationsLogDrains: oc
    .route({
      method: 'POST',
      path: '/v2/integrations/log-drains',
      tags: ['logDrains'],
      summary: 'Creates a new Integration Log Drain',
      description:
        'Creates an Integration log drain. This endpoint must be called with an OAuth2 client (integration), since log drains are tied to integrations. If it is called with a different token type it will produce a 400 error.',
      successDescription: 'The log drain was successfully created',
    })
    .input(
      type({
        'teamId?': type('string'),
        'branch?': type('string').describe('The branch regexp of log drain'),
        'deliveryFormat?': type("'json' | 'ndjson' | 'syslog'").describe('The delivery log format'),
        'environment?': type("'preview' | 'production'").describe('The environment of log drain'),
        'headers?': type({ '[string]': 'string' }).describe(
          'Headers to be sent together with the request',
        ),
        name: type('string')
          .and(/^[A-z0-9_ -]+$/)
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the log drain'),
        'projectIds?': type(type(type('string').and(/^[a-zA-z0-9_]+$/)).array()).and(
          type('1 <= unknown[] <= 50'),
        ),
        'secret?': type('string')
          .and(/^[A-z0-9_ -]+$/)
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'A secret to sign log drain notification headers so a consumer can verify their authenticity',
          ),
        'sources?': type(type("'static' | 'lambda' | 'build' | 'edge' | 'external'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        url: type('string.url')
          .and(/^(https?|syslog\\+tls|syslog):\/\//)
          .describe(
            'The url where you will receive logs. The protocol must be `https://` or `http://` when type is `json` and `ndjson`, and `syslog+tls:` or `syslog:` when the type is `syslog`.',
          ),
      }),
    )
    .output(
      type({
        'branch?': type('string').describe('The branch regexp of log drain'),
        'clientId?': type('string').describe(
          'The oauth2 client application id that created this log drain',
        ),
        'configurationId?': type('string').describe(
          'The client configuration this log drain was created with',
        ),
        createdAt: type('number').describe(
          'A timestamp that tells you when the log drain was created',
        ),
        'createdFrom?': type("'self-served' | 'integration'").describe(
          'Whether the log drain was created by an integration or by a user',
        ),
        'deliveryFormat?': type("'json' | 'ndjson' | 'syslog'").describe('The delivery log format'),
        'environment?': type("'preview' | 'production'").describe('The environment of log drain'),
        'headers?': type({ '[string]': 'string' }).describe(
          'Construct a type with a set of properties K of type T',
        ),
        id: type('string').describe(
          'The unique identifier of the log drain. Always prefixed with `ld_`',
        ),
        name: type('string').describe('The name of the log drain'),
        ownerId: type('string').describe(
          'The identifier of the team or user whose events will trigger the log drain',
        ),
        'projectId?': 'string | null',
        'projectIds?': type('string[]').describe(
          'The identifier of the projects this log drain is associated with',
        ),
        'sources?': type(
          type("'static' | 'lambda' | 'build' | 'edge' | 'external'").describe(
            'The sources from which logs are currently being delivered to this log drain.',
          ),
        )
          .array()
          .describe('The sources from which logs are currently being delivered to this log drain.'),
        type: type("'json' | 'ndjson' | 'syslog'").describe('The type of log format'),
        url: type('string').describe('The URL to call when logs are generated'),
      }),
    ),
  deleteV2SecretsIdOrName: oc
    .route({
      method: 'DELETE',
      path: '/v2/secrets/{idOrName}',
      tags: ['secrets'],
      summary: 'Delete a secret',
      description: "This deletes the user's secret defined in the URL.",
    })
    .input(
      type({
        idOrName: type('string').describe(
          'The name or the unique identifier to which the secret belongs to.',
        ),
        'teamId?': type('string'),
      }),
    )
    .output(
      type({
        created: type('number').describe('The date when the secret was created.'),
        name: type('string').describe('The name of the deleted secret.'),
        uid: type('string').describe('The unique identifier of the deleted secret.'),
      }),
    ),
  postV2SecretsName: oc
    .route({
      method: 'POST',
      path: '/v2/secrets/{name}',
      tags: ['secrets'],
      summary: 'Create a new secret',
      description: 'Allows to create a new secret.',
      successDescription: 'Successful response showing the created secret.',
    })
    .input(
      type({
        name: type('string'),
        'teamId?': type('string'),
        'decryptable?': type('boolean').describe(
          'Whether the secret value can be decrypted after it has been created.',
        ),
        'projectId?': type('string').describe('Associate a secret to a project.'),
        value: type('string').describe('The value of the new secret.'),
      }),
    )
    .output(
      type({
        created: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date when the secret was created.'),
        'createdAt?': type('number').describe('Timestamp for when the secret was created.'),
        'decryptable?': type('boolean').describe(
          'Indicates whether the secret value can be decrypted after it has been created.',
        ),
        name: type('string').describe('The name of the secret.'),
        'projectId?': type('string').describe(
          'The unique identifier of the project which the secret belongs to.',
        ),
        'teamId?': type('string | null').describe(
          'The unique identifier of the team the secret was created for.',
        ),
        uid: type('string').describe('The unique identifier of the secret.'),
        'userId?': type('string').describe(
          'The unique identifier of the user who created the secret.',
        ),
        value: type({ 'data?': 'number[]', 'type?': "'Buffer'" }),
      }),
    ),
  patchV2SecretsName: oc
    .route({
      method: 'PATCH',
      path: '/v2/secrets/{name}',
      tags: ['secrets'],
      summary: 'Change secret name',
      description:
        "Enables to edit the name of a user's secret. The name has to be unique to that user's secrets.",
    })
    .input(
      type({ name: type('string').describe('The name of the secret.'), 'teamId?': type('string') }),
    )
    .output(
      type({
        created: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Enables basic storage and retrieval of dates and times.'),
        name: 'string',
        oldName: 'string',
        uid: 'string',
      }),
    ),
  getV2Teams: oc
    .route({
      method: 'GET',
      path: '/v2/teams',
      tags: ['teams'],
      summary: 'List all teams',
      description: 'Get a paginated list of all the Teams the authenticated User is a member of.',
      successDescription: 'A paginated list of teams.',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of Teams which may be returned.'),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Timestamp (in milliseconds) to only include Teams created since then.'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Timestamp (in milliseconds) to only include Teams created until then.'),
      }),
    )
    .output(
      type({
        pagination: PaginationSchema,
        teams: type(type(TeamSchema).or(TeamLimitedSchema)).array(),
      }).describe('A paginated list of teams.'),
    ),
  getV2TeamsTeamId: oc
    .route({
      method: 'GET',
      path: '/v2/teams/{teamId}',
      tags: ['teams'],
      summary: 'Get a Team',
      description: 'Get information for the Team specified by the `teamId` parameter.',
      successDescription: 'The requested team',
    })
    .input(type({ teamId: type('string'), 'slug?': type('string') }))
    .output(TeamSchema),
  patchV2TeamsTeamId: oc
    .route({
      method: 'PATCH',
      path: '/v2/teams/{teamId}',
      tags: ['teams'],
      summary: 'Update a Team',
      description:
        'Update the information of a Team specified by the `teamId` parameter. The request body should contain the information that will be updated on the Team.',
    })
    .input(
      type({
        teamId: type('string'),
        'avatar?': type('string').describe('The hash value of an uploaded image.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe('A short text that describes the team.'),
        'emailDomain?': type('string | null'),
        'enablePreviewFeedback?': type('string').describe(
          'Enable preview comments: one of on, off or default.',
        ),
        'migrateExistingEnvVariablesToSensitive?': type('boolean').describe(
          'Runs a task that migrates all existing environment variables to sensitive environment variables.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the team.'),
        'previewDeploymentSuffix?': type(
          type(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        )
          .or('null')
          .describe('Suffix that will be used for all preview deployments.'),
        'regenerateInviteCode?': type('boolean').describe(
          'Create a new invite code and replace the current one.',
        ),
        'remoteCaching?': type({
          'enabled?': type('boolean').describe('Enable or disable remote caching for the team.'),
          '+': 'reject',
        }).describe('Whether or not remote caching is enabled for the team'),
        'saml?': type({
          'enforced?': type('boolean').describe(
            'Require that members of the team use SAML Single Sign-On.',
          ),
          'roles?': type({ '[string]': "'OWNER' | 'MEMBER' | 'VIEWER' | 'DEVELOPER' | 'BILLING'" }),
          '+': 'reject',
        }),
        'sensitiveEnvironmentVariablePolicy?': type('string').describe(
          'Sensitive environment variable policy: one of on, off or default.',
        ),
        'slug?': type('string').describe('A new slug for the team.'),
      }),
    )
    .output(TeamSchema),
  getV2TeamsTeamIdMembers: oc
    .route({
      method: 'GET',
      path: '/v2/teams/{teamId}/members',
      tags: ['teams'],
      summary: 'List team members',
      description: 'Get a paginated list of team members for the provided team.',
      successDescription: 'Paginated list of members for the team.',
    })
    .input(
      type({
        teamId: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit how many teams should be returned'),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Timestamp in milliseconds to only include members added since then.'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Timestamp in milliseconds to only include members added until then.'),
        'search?': type('string').describe(
          'Search team members by their name, username, and email.',
        ),
        'role?': type("'OWNER' | 'MEMBER' | 'DEVELOPER' | 'VIEWER'").describe(
          'Only return members with the specified team role.',
        ),
        'excludeProject?': type('string').describe(
          'Exclude members who belong to the specified project.',
        ),
      }),
    )
    .output(
      type({
        'emailInviteCodes?': type(
          type({
            'createdAt?': 'number',
            'email?': 'string',
            id: 'string',
            isDSyncUser: 'boolean',
            role: "'MEMBER' | 'OWNER' | 'VIEWER' | 'DEVELOPER' | 'BILLING'",
          }),
        ).array(),
        members: type(
          type({
            'accessRequestedAt?': type('number').describe(
              'Timestamp in milliseconds for when this team member was accepted by an owner.',
            ),
            'avatar?': type('string').describe('ID of the file for the Avatar of this member.'),
            'bitbucket?': type({
              'accountId?': 'string',
              'email?': 'string',
              'login?': 'string',
              'userId?': 'number',
            }).describe('Information about the Bitbucket account of this user.'),
            confirmed: type('boolean').describe(
              'Boolean that indicates if this member was confirmed by an owner.',
            ),
            createdAt: type('number').describe(
              'Timestamp in milliseconds when this member was added.',
            ),
            email: type('string').describe('The email of this member.'),
            'github?': type({
              'accountId?': 'string',
              'email?': 'string',
              'login?': 'string',
              'userId?': 'number',
            }).describe('Information about the GitHub account for this user.'),
            'gitlab?': type({
              'accountId?': 'string',
              'email?': 'string',
              'login?': 'string',
              'userId?': 'number',
            }).describe('Information about the GitLab account of this user.'),
            'joinedFrom?': type({
              'commitId?': 'string',
              'dsyncConnectedAt?': 'number',
              'dsyncUserId?': 'string',
              'gitUserId?': 'string | number',
              'gitUserLogin?': 'string',
              'idpUserId?': 'string',
              origin:
                "'import' | 'gitlab' | 'bitbucket' | 'github' | 'mail' | 'link' | 'teams' | 'saml' | 'dsync' | 'feedback'",
              'repoId?': 'string',
              'repoPath?': 'string',
              'ssoConnectedAt?': 'number',
              'ssoUserId?': 'string',
            }).describe(
              'Map with information about the members origin if they joined by requesting access.',
            ),
            'name?': type('string').describe('The name of this user.'),
            role: type("'MEMBER' | 'OWNER' | 'VIEWER' | 'DEVELOPER' | 'BILLING'").describe(
              'Role of this user in the team.',
            ),
            uid: type('string').describe('The ID of this user.'),
            username: type('string').describe('The unique username of this user.'),
          }),
        ).array(),
        pagination: type({
          count: type('number').describe('Amount of items in the current page.'),
          hasNext: 'boolean',
          next: type('number | null').describe(
            'Timestamp that must be used to request the next page.',
          ),
          prev: type('number | null').describe(
            'Timestamp that must be used to request the previous page.',
          ),
        }),
      }).describe('Paginated list of members for the team.'),
    ),
  getV2User: oc
    .route({
      method: 'GET',
      path: '/v2/user',
      tags: ['user'],
      summary: 'Get the User',
      description: 'Retrieves information related to the currently authenticated User.',
      successDescription: 'Successful response.',
    })
    .output(
      type({ user: type(AuthUserSchema).or(AuthUserLimitedSchema) }).describe(
        'Successful response.',
      ),
    ),
  getV3Events: oc
    .route({
      method: 'GET',
      path: '/v3/events',
      tags: ['user'],
      summary: 'List User Events',
      description:
        'Retrieves a list of "events" generated by the User on Vercel. Events are generated when the User performs a particular action, such as logging in, creating a deployment, and joining a Team (just to name a few). When the `teamId` parameter is supplied, then the events that are returned will be in relation to the Team that was specified.',
      successDescription: 'Successful response.',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of items which may be returned.'),
        'since?': type('string').describe('Timestamp to only include items created since then.'),
        'until?': type('string').describe('Timestamp to only include items created until then.'),
        'types?': type('string').describe(
          'Comma-delimited list of event \\"types\\" to filter the results by.',
        ),
        'userId?': type('string').describe(
          'When retrieving events for a Team, the `userId` parameter may be specified to filter events generated by a specific member of the Team.',
        ),
        'teamId?': type('string'),
      }),
    )
    .output(
      type({
        events: type(UserEventSchema).array().describe('Array of events generated by the User.'),
      }).describe('Successful response.'),
    ),
  getV3Secrets: oc
    .route({
      method: 'GET',
      path: '/v3/secrets',
      tags: ['secrets'],
      summary: 'List secrets',
      description:
        'Retrieves the active Vercel secrets for the authenticated user. By default it returns 20 secrets. The rest can be retrieved using the pagination options. The body will contain an entry for each secret.',
      successDescription: 'Successful response retrieving a list of secrets.',
    })
    .input(
      type({
        'id?': type('string').describe('Filter out secrets based on comma separated secret ids.'),
        'projectId?': type('string').describe('Filter out secrets that belong to a project.'),
        'teamId?': type('string'),
      }),
    )
    .output(
      type({
        pagination: PaginationSchema,
        secrets: type(
          type({
            created: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date when the secret was created.'),
            'createdAt?': type('number').describe('Timestamp for when the secret was created.'),
            'decryptable?': type('boolean').describe(
              'Indicates whether the secret value can be decrypted after it has been created.',
            ),
            name: type('string').describe('The name of the secret.'),
            'projectId?': type('string').describe(
              'The unique identifier of the project which the secret belongs to.',
            ),
            'teamId?': type('string | null').describe(
              'The unique identifier of the team the secret was created for.',
            ),
            uid: type('string').describe('The unique identifier of the secret.'),
            'userId?': type('string').describe(
              'The unique identifier of the user who created the secret.',
            ),
            'value?': type('string').describe('The value of the secret.'),
          }).describe('Data representing a secret.'),
        ).array(),
      }),
    ),
  getV3SecretsIdOrName: oc
    .route({
      method: 'GET',
      path: '/v3/secrets/{idOrName}',
      tags: ['secrets'],
      summary: 'Get a single secret',
      description:
        'Retrieves the information for a specific secret by passing either the secret id or name in the URL.',
      successDescription: 'Successful response retrieving a secret.',
    })
    .input(
      type({
        idOrName: type('string').describe(
          'The name or the unique identifier to which the secret belongs to.',
        ),
        'decrypt?': type("'true' | 'false'").describe(
          'Whether to try to decrypt the value of the secret. Only works if `decryptable` has been set to `true` when the secret was created.',
        ),
        'teamId?': type('string'),
      }),
    )
    .output(
      type({
        created: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date when the secret was created.'),
        'createdAt?': type('number').describe('Timestamp for when the secret was created.'),
        'decryptable?': type('boolean').describe(
          'Indicates whether the secret value can be decrypted after it has been created.',
        ),
        name: type('string').describe('The name of the secret.'),
        'projectId?': type('string').describe(
          'The unique identifier of the project which the secret belongs to.',
        ),
        'teamId?': type('string | null').describe(
          'The unique identifier of the team the secret was created for.',
        ),
        uid: type('string').describe('The unique identifier of the secret.'),
        'userId?': type('string').describe(
          'The unique identifier of the user who created the secret.',
        ),
        'value?': type('string').describe('The value of the secret.'),
      }).describe('Data representing a secret.'),
    ),
  postV3UserTokens: oc
    .route({
      method: 'POST',
      path: '/v3/user/tokens',
      tags: ['authentication'],
      summary: 'Create an Auth Token',
      description:
        'Creates and returns a new authentication token for the currently authenticated User. The `bearerToken` property is only provided once, in the response body, so be sure to save it on the client for use with API requests.',
      successDescription: 'Successful response.',
    })
    .input(type({ 'teamId?': type('string') }))
    .output(
      type({
        bearerToken: type('string').describe(
          "The authentication token's actual value. This token is only provided in this response, and can never be retrieved again in the future. Be sure to save it somewhere safe!",
        ),
        token: AuthTokenSchema,
      }).describe('Successful response.'),
    ),
  deleteV3UserTokensTokenId: oc
    .route({
      method: 'DELETE',
      path: '/v3/user/tokens/{tokenId}',
      tags: ['authentication'],
      summary: 'Delete an authentication token',
      description:
        'Invalidate an authentication token, such that it will no longer be valid for future HTTP requests.',
      successDescription: 'Authentication token successfully deleted.',
    })
    .input(
      type({
        tokenId: type('string').describe(
          'The identifier of the token to invalidate. The special value \\"current\\" may be supplied, which invalidates the token that the HTTP request was authenticated with.',
        ),
      }),
    )
    .output(
      type({
        tokenId: type('string').describe('The unique identifier of the token that was deleted.'),
      }).describe('Authentication token successfully deleted.'),
    ),
  getV4Aliases: oc
    .route({
      method: 'GET',
      path: '/v4/aliases',
      tags: ['aliases'],
      summary: 'List aliases',
      description:
        'Retrieves a list of aliases for the authenticated User or Team. When `domain` is provided, only aliases for that domain will be returned. When `projectId` is provided, it will only return the given project aliases.',
      successDescription: 'The paginated list of aliases',
    })
    .input(
      type({
        'domain?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('unknown[]'),
              type('string'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Get only aliases of the given domain name'),
        'from?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get only aliases created after the provided timestamp'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of aliases to list from a request'),
        'projectId?': type('string').describe('Filter aliases from the given `projectId`'),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get aliases created after this JavaScript timestamp'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get aliases created before this JavaScript timestamp'),
        'rollbackDeploymentId?': type('string').describe(
          'Get aliases that would be rolled back for the given deployment',
        ),
        'teamId?': type('string'),
      }),
    )
    .output(
      type({
        aliases: type(
          type({
            alias: type('string').describe(
              'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
            ),
            created: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date when the alias was created'),
            'createdAt?': type('number').describe(
              'The date when the alias was created in milliseconds since the UNIX epoch',
            ),
            'creator?': type({
              email: type('string').describe('Email of the user who created the alias'),
              uid: type('string').describe('ID of the user who created the alias'),
              username: type('string').describe('Username of the user who created the alias'),
            }).describe('Information of the user who created the alias'),
            'deletedAt?': type('number').describe(
              'The date when the alias was deleted in milliseconds since the UNIX epoch',
            ),
            'deployment?': type({
              id: type('string').describe('The deployment unique identifier'),
              'meta?': type('string').describe('The deployment metadata'),
              url: type('string').describe('The deployment unique URL'),
            }).describe('A map with the deployment ID, URL and metadata'),
            deploymentId: type('string | null').describe('The deployment ID'),
            projectId: type('string | null').describe('The unique identifier of the project'),
            'protectionBypass?': type({ '[string]': 'string' }).describe(
              'Construct a type with a set of properties K of type T',
            ),
            'redirect?': type('string | null').describe(
              'Target destination domain for redirect when the alias is a redirect',
            ),
            'redirectStatusCode?': type('301 | 302 | 307 | 308 | null').describe(
              'Status code to be used on redirect',
            ),
            uid: type('string').describe('The unique identifier of the alias'),
            'updatedAt?': type('number').describe(
              'The date when the alias was updated in milliseconds since the UNIX epoch',
            ),
          }),
        ).array(),
        pagination: PaginationSchema,
      }),
    ),
  getV4AliasesIdOrAlias: oc
    .route({
      method: 'GET',
      path: '/v4/aliases/{idOrAlias}',
      tags: ['aliases'],
      summary: 'Get an Alias',
      description: 'Retrieves an Alias for the given host name or alias ID.',
      successDescription: 'The alias information',
    })
    .input(
      type({
        idOrAlias: type('string').describe('The alias or alias ID to be retrieved'),
        'from?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get the alias only if it was created after the provided timestamp'),
        'projectId?': type('string').describe(
          'Get the alias only if it is assigned to the provided project ID',
        ),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get the alias only if it was created after this JavaScript timestamp'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get the alias only if it was created before this JavaScript timestamp'),
        'teamId?': type('string'),
      }),
    )
    .output(
      type({
        alias: type('string').describe(
          'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
        ),
        created: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date when the alias was created'),
        'createdAt?': type('number').describe(
          'The date when the alias was created in milliseconds since the UNIX epoch',
        ),
        'creator?': type({
          email: type('string').describe('Email of the user who created the alias'),
          uid: type('string').describe('ID of the user who created the alias'),
          username: type('string').describe('Username of the user who created the alias'),
        }).describe('Information of the user who created the alias'),
        'deletedAt?': type('number').describe(
          'The date when the alias was deleted in milliseconds since the UNIX epoch',
        ),
        'deployment?': type({
          id: type('string').describe('The deployment unique identifier'),
          'meta?': type('string').describe('The deployment metadata'),
          url: type('string').describe('The deployment unique URL'),
        }).describe('A map with the deployment ID, URL and metadata'),
        deploymentId: type('string | null').describe('The deployment ID'),
        projectId: type('string | null').describe('The unique identifier of the project'),
        'protectionBypass?': type({ '[string]': 'string' }).describe(
          'Construct a type with a set of properties K of type T',
        ),
        'redirect?': type('string | null').describe(
          'Target destination domain for redirect when the alias is a redirect',
        ),
        'redirectStatusCode?': type('301 | 302 | 307 | 308 | null').describe(
          'Status code to be used on redirect',
        ),
        uid: type('string').describe('The unique identifier of the alias'),
        'updatedAt?': type('number').describe(
          'The date when the alias was updated in milliseconds since the UNIX epoch',
        ),
      }),
    ),
  postV4Domains: oc
    .route({
      method: 'POST',
      path: '/v4/domains',
      tags: ['domains'],
      summary: 'Register or transfer-in a new Domain',
      description:
        'This endpoint is used for registering a new domain name with Vercel for the authenticating user, and also for initiating a domain transfer request from an external Registrar to Vercel.',
    })
    .input(
      type({
        'teamId?': type('string'),
        'method?': type('string').describe(
          'The domain operation to perform. It can be either `add` or `transfer-in`.',
        ),
      }),
    )
    .output(
      type({
        domain: type({
          boughtAt: type('number | null').describe(
            'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
          ),
          createdAt: type('number').describe(
            'Timestamp in milliseconds when the domain was created in the registry.',
          ),
          creator: type({
            'customerId?': 'string | null',
            email: 'string',
            id: 'string',
            'isDomainReseller?': 'boolean',
            username: 'string',
          }).describe(
            "An object containing information of the domain creator, including the user's id, username, and email.",
          ),
          'customNameservers?': type('string[]').describe(
            'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
          ),
          expiresAt: type('number | null').describe(
            'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
          ),
          id: type('string').describe('The unique identifier of the domain.'),
          intendedNameservers: type('string[]').describe(
            'A list of the intended nameservers for the domain to point to Vercel DNS.',
          ),
          name: type('string').describe('The domain name.'),
          nameservers: type('string[]').describe(
            'A list of the current nameservers of the domain.',
          ),
          'orderedAt?': type('number').describe(
            'Timestamp in milliseconds at which the domain was ordered.',
          ),
          'renew?': type('boolean').describe(
            'Indicates whether the domain is set to automatically renew.',
          ),
          serviceType: type("'zeit.world' | 'external' | 'na'").describe(
            'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
          ),
          'transferStartedAt?': type('number').describe(
            'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
          ),
          'transferredAt?': type('number | null').describe(
            'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
          ),
          verified: type('boolean').describe('If the domain has the ownership verified.'),
        }),
      }),
    ),
  postV4DomainsBuy: oc
    .route({
      method: 'POST',
      path: '/v4/domains/buy',
      tags: ['domains'],
      summary: 'Purchase a domain',
      description: 'Allows to purchase the specified domain.',
      successStatus: 201,
      successDescription: 'Successful response for purchasing a Domain.',
    })
    .input(
      type({
        'teamId?': type('string'),
        'expectedPrice?': type('number').describe(
          'The price you expect to be charged for the purchase.',
        ),
        name: type('string').describe('The domain name to purchase.'),
        'renew?': type('boolean').describe(
          'Indicates whether the domain should be automatically renewed.',
        ),
      }),
    )
    .output(
      type({
        domain: type({
          created: 'number',
          ns: 'string[]',
          pending: 'boolean',
          uid: 'string',
          verified: 'boolean',
        }),
      }),
    ),
  getV4DomainsPrice: oc
    .route({
      method: 'GET',
      path: '/v4/domains/price',
      tags: ['domains'],
      summary: 'Check the price for a domain',
      description: 'Check the price to purchase a domain and how long a single purchase period is.',
      successDescription:
        'Successful response which returns the price of the domain and the period.',
    })
    .input(
      type({
        name: type('string').describe(
          'The name of the domain for which the price needs to be checked.',
        ),
        'type?': type("'new' | 'renewal'").describe(
          'In which status of the domain the price needs to be checked.',
        ),
        'teamId?': type('string'),
      }),
    )
    .output(
      type({
        period: type('number').describe(
          'The number of years the domain could be held before paying again.',
        ),
        price: type('number').describe('The domain price in USD.'),
      }).describe('Successful response which returns the price of the domain and the period.'),
    ),
  getV4DomainsStatus: oc
    .route({
      method: 'GET',
      path: '/v4/domains/status',
      tags: ['domains'],
      summary: 'Check a Domain Availability',
      description: 'Check if a domain name is available for purchase.',
      successDescription: "Successful response checking if a Domain's name is available.",
    })
    .input(
      type({
        name: type('string').describe(
          'The name of the domain for which we would like to check the status.',
        ),
        'teamId?': type('string'),
      }),
    )
    .output(type({ available: 'boolean' })),
  getV4DomainsDomainRecords: oc
    .route({
      method: 'GET',
      path: '/v4/domains/{domain}/records',
      tags: ['dns'],
      summary: 'List existing DNS records',
      description:
        'Retrieves a list of DNS records created for a domain name. By default it returns 20 records if no limit is provided. The rest can be retrieved using the pagination options.',
      successDescription: 'Successful response retrieving a list of paginated DNS records.',
    })
    .input(
      type({
        domain: type('string'),
        'limit?': type('string').describe('Maximum number of records to list from a request.'),
        'since?': type('string').describe('Get records created after this JavaScript timestamp.'),
        'until?': type('string').describe('Get records created before this JavaScript timestamp.'),
        'teamId?': type('string'),
      }),
    )
    .output(
      type(
        type('string').or(
          type({
            records: type(
              type({
                created: 'number | null',
                createdAt: 'number | null',
                creator: 'string',
                id: 'string',
                'mxPriority?': 'number',
                name: 'string',
                'priority?': 'number',
                slug: 'string',
                type: "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
                updated: 'number | null',
                updatedAt: 'number | null',
                value: 'string',
              }),
            ).array(),
          }),
        ),
      ).or(
        type({
          pagination: PaginationSchema,
          records: type(
            type({
              created: 'number | null',
              createdAt: 'number | null',
              creator: 'string',
              id: 'string',
              'mxPriority?': 'number',
              name: 'string',
              'priority?': 'number',
              slug: 'string',
              type: "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
              updated: 'number | null',
              updatedAt: 'number | null',
              value: 'string',
            }),
          ).array(),
        }).describe('Successful response retrieving a list of paginated DNS records.'),
      ),
    ),
  getV5Domains: oc
    .route({
      method: 'GET',
      path: '/v5/domains',
      tags: ['domains'],
      summary: 'List all the domains',
      description:
        'Retrieves a list of domains registered for the authenticating user. By default it returns the last 20 domains if no limit is provided.',
      successDescription: 'Successful response retrieving a list of domains.',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of domains to list from a request.'),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get domains created after this JavaScript timestamp.'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get domains created before this JavaScript timestamp.'),
        'teamId?': type('string'),
      }),
    )
    .output(
      type({
        domains: type(
          type({
            boughtAt: type('number | null').describe(
              'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
            ),
            createdAt: type('number').describe(
              'Timestamp in milliseconds when the domain was created in the registry.',
            ),
            creator: type({
              'customerId?': 'string | null',
              email: 'string',
              id: 'string',
              'isDomainReseller?': 'boolean',
              username: 'string',
            }).describe(
              "An object containing information of the domain creator, including the user's id, username, and email.",
            ),
            'customNameservers?': type('string[]').describe(
              'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
            ),
            expiresAt: type('number | null').describe(
              'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
            ),
            id: type('string').describe('The unique identifier of the domain.'),
            intendedNameservers: type('string[]').describe(
              'A list of the intended nameservers for the domain to point to Vercel DNS.',
            ),
            name: type('string').describe('The domain name.'),
            nameservers: type('string[]').describe(
              'A list of the current nameservers of the domain.',
            ),
            'orderedAt?': type('number').describe(
              'Timestamp in milliseconds at which the domain was ordered.',
            ),
            'renew?': type('boolean').describe(
              'Indicates whether the domain is set to automatically renew.',
            ),
            serviceType: type("'zeit.world' | 'external' | 'na'").describe(
              'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
            ),
            'transferStartedAt?': type('number').describe(
              'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
            ),
            'transferredAt?': type('number | null').describe(
              'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
            ),
            verified: type('boolean').describe('If the domain has the ownership verified.'),
          }),
        ).array(),
        pagination: PaginationSchema,
      }),
    ),
  getV5DomainsDomain: oc
    .route({
      method: 'GET',
      path: '/v5/domains/{domain}',
      tags: ['domains'],
      summary: 'Get Information for a Single Domain',
      description: 'Get information for a single domain in an account or team.',
      successDescription: 'Successful response retrieving an information for a specific domains.',
    })
    .input(
      type({
        domain: type('string').describe('The name of the domain.'),
        'teamId?': type('string'),
      }),
    )
    .output(
      type({
        domain: type({
          boughtAt: type('number | null').describe(
            'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
          ),
          createdAt: type('number').describe(
            'Timestamp in milliseconds when the domain was created in the registry.',
          ),
          creator: type({
            'customerId?': 'string | null',
            email: 'string',
            id: 'string',
            'isDomainReseller?': 'boolean',
            username: 'string',
          }).describe(
            "An object containing information of the domain creator, including the user's id, username, and email.",
          ),
          'customNameservers?': type('string[]').describe(
            'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
          ),
          expiresAt: type('number | null').describe(
            'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
          ),
          id: type('string').describe('The unique identifier of the domain.'),
          intendedNameservers: type('string[]').describe(
            'A list of the intended nameservers for the domain to point to Vercel DNS.',
          ),
          name: type('string').describe('The domain name.'),
          nameservers: type('string[]').describe(
            'A list of the current nameservers of the domain.',
          ),
          'orderedAt?': type('number').describe(
            'Timestamp in milliseconds at which the domain was ordered.',
          ),
          'renew?': type('boolean').describe(
            'Indicates whether the domain is set to automatically renew.',
          ),
          serviceType: type("'zeit.world' | 'external' | 'na'").describe(
            'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
          ),
          suffix: 'boolean',
          'transferStartedAt?': type('number').describe(
            'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
          ),
          'transferredAt?': type('number | null').describe(
            'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
          ),
          verified: type('boolean').describe('If the domain has the ownership verified.'),
        }),
      }),
    ),
  getV5UserTokens: oc
    .route({
      method: 'GET',
      path: '/v5/user/tokens',
      tags: ['authentication'],
      summary: 'List Auth Tokens',
      description: "Retrieve a list of the current User's authentication tokens.",
    })
    .output(
      type({
        pagination: PaginationSchema,
        testingToken: AuthTokenSchema,
        tokens: type(AuthTokenSchema).array(),
      }),
    ),
  getV5UserTokensTokenId: oc
    .route({
      method: 'GET',
      path: '/v5/user/tokens/{tokenId}',
      tags: ['authentication'],
      summary: 'Get Auth Token Metadata',
      description:
        'Retrieve metadata about an authentication token belonging to the currently authenticated User.',
      successDescription: 'Successful response.',
    })
    .input(
      type({
        tokenId: type('string').describe(
          'The identifier of the token to retrieve. The special value \\"current\\" may be supplied, which returns the metadata for the token that the current HTTP request is authenticated with.',
        ),
      }),
    )
    .output(type({ token: AuthTokenSchema }).describe('Successful response.')),
  getV6Deployments: oc
    .route({
      method: 'GET',
      path: '/v6/deployments',
      tags: ['deployments'],
      summary: 'List deployments',
      description:
        "List deployments under the account corresponding to the API token. If a deployment hasn't finished uploading (is incomplete), the `url` property will have a value of `null`.",
    })
    .input(
      type({
        'app?': type('string').describe('Name of the deployment.'),
        'from?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe(
            'Gets the deployment created after this Date timestamp. (default: current time)',
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of deployments to list from a request.'),
        'projectId?': type('string').describe('Filter deployments from the given `projectId`.'),
        'target?': type("'production' | 'preview'").describe(
          'Filter deployments based on the environment.',
        ),
        'to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe(
            'Gets the deployment created before this Date timestamp. (default: current time)',
          ),
        'users?': type('string').describe(
          'Filter out deployments based on users who have created the deployment.',
        ),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get Deployments created after this JavaScript timestamp.'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get Deployments created before this JavaScript timestamp.'),
        'state?': type('string').describe(
          'Filter deployments based on their state (`BUILDING`, `ERROR`, `INITIALIZING`, `QUEUED`, `READY`, `CANCELED`)',
        ),
        'rollbackCandidate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Filter deployments based on their rollback candidacy'),
        'teamId?': type('string'),
      }),
    )
    .output(
      type({
        deployments: type(
          type({
            'aliasAssigned?': 'number | boolean | null',
            'aliasError?': type(type({ code: 'string', message: 'string' }))
              .or('null')
              .describe('An error object in case aliasing of the deployment failed.'),
            'buildingAt?': type('number').describe(
              'Timestamp of when the deployment started building at.',
            ),
            'checksConclusion?': type("'succeeded' | 'failed' | 'skipped' | 'canceled'").describe(
              'Conclusion for checks',
            ),
            'checksState?': type("'registered' | 'running' | 'completed'").describe(
              'State of all registered checks',
            ),
            created: type('number').describe('Timestamp of when the deployment got created.'),
            'createdAt?': type('number').describe('Timestamp of when the deployment got created.'),
            creator: type({
              'email?': type('string').describe('The email address of the user.'),
              'githubLogin?': type('string').describe('The GitHub login of the user.'),
              'gitlabLogin?': type('string').describe('The GitLab login of the user.'),
              uid: type('string').describe('The unique identifier of the user.'),
              'username?': type('string').describe('The username of the user.'),
            }).describe('Metadata information of the user who created the deployment.'),
            inspectorUrl: type('string | null').describe('Vercel URL to inspect the deployment.'),
            'isRollbackCandidate?': type('boolean | null').describe(
              'Deployment can be used for instant rollback',
            ),
            'meta?': type({
              '[string]': type('string').describe("An object containing the deployment's metadata"),
            }).describe("An object containing the deployment's metadata"),
            name: type('string').describe('The name of the deployment.'),
            'ready?': type('number').describe('Timestamp of when the deployment got ready.'),
            'source?': type("'cli' | 'git' | 'import' | 'import/repo' | 'clone/repo'").describe(
              'The source of the deployment.',
            ),
            'state?': type(
              "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'QUEUED' | 'READY' | 'CANCELED'",
            ).describe('In which state is the deployment.'),
            'target?': type("'production' | 'staging' | null").describe(
              'On which environment has the deployment been deployed to.',
            ),
            type: type("'LAMBDAS'").describe('The type of the deployment.'),
            uid: type('string').describe('The unique identifier of the deployment.'),
            url: type('string').describe('The URL of the deployment.'),
          }),
        ).array(),
        pagination: PaginationSchema,
      }),
    ),
  getV6DeploymentsIdFiles: oc
    .route({
      method: 'GET',
      path: '/v6/deployments/{id}/files',
      tags: ['deployments'],
      summary: 'List Deployment Files',
      description:
        'Allows to retrieve the file structure of a deployment by supplying the deployment unique identifier.',
      successDescription: 'Retrieved the file tree successfully',
    })
    .input(
      type({
        id: type('string').describe('The unique deployment identifier'),
        'teamId?': type('string'),
      }),
    )
    .output(type(FileTreeSchema).array()),
  getV6DeploymentsIdFilesFileId: oc
    .route({
      method: 'GET',
      path: '/v6/deployments/{id}/files/{fileId}',
      tags: ['deployments'],
      summary: 'Get Deployment File Contents',
      description:
        'Allows to retrieve the content of a file by supplying the file identifier and the deployment unique identifier. The response body will contain the raw content of the file.',
    })
    .input(
      type({
        id: type('string').describe('The unique deployment identifier'),
        fileId: type('string').describe('The unique file identifier'),
        'teamId?': type('string'),
      }),
    ),
  deleteV6DomainsDomain: oc
    .route({
      method: 'DELETE',
      path: '/v6/domains/{domain}',
      tags: ['domains'],
      summary: 'Remove a domain by name',
      description:
        'Delete a previously registered domain name from Vercel. Deleting a domain will automatically remove any associated aliases.',
      successDescription: 'Successful response removing a domain.',
    })
    .input(
      type({
        domain: type('string').describe('The name of the domain.'),
        'teamId?': type('string'),
      }),
    )
    .output(type({ uid: 'string' })),
  getV6DomainsDomainConfig: oc
    .route({
      method: 'GET',
      path: '/v6/domains/{domain}/config',
      tags: ['domains'],
      summary: "Get a Domain's configuration",
      description: "Get a Domain's configuration.",
    })
    .input(
      type({
        domain: type('string').describe('The name of the domain.'),
        'teamId?': type('string'),
      }),
    )
    .output(
      type({
        'acceptedChallenges?': type(
          type("'dns-01' | 'http-01'").describe(
            'Which challenge types the domain can use for issuing certs.',
          ),
        )
          .array()
          .describe('Which challenge types the domain can use for issuing certs.'),
        'configuredBy?': type("'CNAME' | 'A' | 'http' | null").describe(
          "How we see the domain's configuration. - `CNAME`: Domain has a CNAME pointing to Vercel. - `A`: Domain's A record is resolving to Vercel. - `http`: Domain is resolving to Vercel but may be behind a Proxy. - `null`: Domain is not resolving to Vercel.",
        ),
        misconfigured: type('boolean').describe(
          'Whether or not the domain is configured AND we can automatically generate a TLS certificate.',
        ),
      }),
    ),
  postV7Certs: oc
    .route({
      method: 'POST',
      path: '/v7/certs',
      tags: ['certs'],
      summary: 'Issue a new cert',
      description: 'Issue a new cert',
    })
    .input(
      type({
        'teamId?': type('string'),
        'cns?': type('string[]').describe('The common names the cert should be issued for'),
      }),
    )
    .output(
      type({
        autoRenew: 'boolean',
        cns: 'string[]',
        createdAt: 'number',
        expiresAt: 'number',
        id: 'string',
      }),
    ),
  putV7Certs: oc
    .route({
      method: 'PUT',
      path: '/v7/certs',
      tags: ['certs'],
      summary: 'Upload a cert',
      description: 'Upload a cert',
    })
    .input(
      type({
        'teamId?': type('string'),
        ca: type('string').describe('The certificate authority'),
        cert: type('string').describe('The certificate'),
        key: type('string').describe('The certificate key'),
        'skipValidation?': type('boolean').describe('Skip validation of the certificate'),
      }),
    )
    .output(
      type({
        autoRenew: 'boolean',
        cns: 'string[]',
        createdAt: 'number',
        expiresAt: 'number',
        id: 'string',
      }),
    ),
  getV7CertsId: oc
    .route({
      method: 'GET',
      path: '/v7/certs/{id}',
      tags: ['certs'],
      summary: 'Get cert by id',
      description: 'Get cert by id',
    })
    .input(type({ id: type('string').describe('The cert id'), 'teamId?': type('string') }))
    .output(
      type({
        autoRenew: 'boolean',
        cns: 'string[]',
        createdAt: 'number',
        expiresAt: 'number',
        id: 'string',
      }),
    ),
  deleteV7CertsId: oc
    .route({
      method: 'DELETE',
      path: '/v7/certs/{id}',
      tags: ['certs'],
      summary: 'Remove cert',
      description: 'Remove cert',
    })
    .input(
      type({ id: type('string').describe('The cert id to remove'), 'teamId?': type('string') }),
    )
    .output(type({})),
  postV8Artifacts: oc
    .route({
      method: 'POST',
      path: '/v8/artifacts',
      tags: ['artifacts'],
      summary: 'Query information about an artifact',
      description: 'Query information about an array of artifacts.',
    })
    .input(
      type({ 'teamId?': type('string'), hashes: type('string[]').describe('artifact hashes') }),
    )
    .output(
      type({
        '[string]': type(
          type(type({ size: 'number', 'tag?': 'string', taskDurationMs: 'number' })).or(
            type({ message: 'string', name: 'string', 'stack?': 'string' }),
          ),
        ).or('null'),
      }),
    ),
  postV8ArtifactsEvents: oc
    .route({
      method: 'POST',
      path: '/v8/artifacts/events',
      tags: ['artifacts'],
      summary: 'Record an artifacts cache usage event',
      description:
        'Records an artifacts cache usage event. The body of this request is an array of cache usage events. The supported event types are `HIT` and `MISS`. The source is either `LOCAL` the cache event was on the users filesystem cache or `REMOTE` if the cache event is for a remote cache. When the event is a `HIT` the request also accepts a number `duration` which is the time taken to generate the artifact in the cache.',
      successDescription: 'Success. Event recorded.',
    })
    .input(type({ 'teamId?': type('string') })),
  getV8ArtifactsStatus: oc
    .route({
      method: 'GET',
      path: '/v8/artifacts/status',
      tags: ['artifacts'],
      summary: 'Get status of Remote Caching for this principal',
      description:
        'Check the status of Remote Caching for this principal. Returns a JSON-encoded status indicating if Remote Caching is enabled, disabled, or disabled due to usage limits.',
    })
    .input(type({ 'teamId?': type('string') }))
    .output(type({ status: "'disabled' | 'enabled' | 'over_limit' | 'paused'" })),
  getV8ArtifactsHash: oc
    .route({
      method: 'GET',
      path: '/v8/artifacts/{hash}',
      tags: ['artifacts'],
      summary: 'Download a cache artifact',
      description:
        'Downloads a cache artifact indentified by its `hash` specified on the request path. The artifact is downloaded as an octet-stream. The client should verify the content-length header and response body.',
      successDescription:
        'The artifact was found and is downloaded as a stream. Content-Length should be verified.',
    })
    .input(type({ hash: type('string').describe('The artifact hash'), 'teamId?': type('string') }))
    .output(
      type('unknown').describe(
        'An octet stream response that will be piped to the response stream.',
      ),
    ),
  putV8ArtifactsHash: oc
    .route({
      method: 'PUT',
      path: '/v8/artifacts/{hash}',
      tags: ['artifacts'],
      summary: 'Upload a cache artifact',
      description:
        'Uploads a cache artifact identified by the `hash` specified on the path. The cache artifact can then be downloaded with the provided `hash`.',
      successStatus: 202,
      successDescription: 'File successfully uploaded',
    })
    .input(type({ hash: type('string').describe('The artifact hash'), 'teamId?': type('string') }))
    .output(
      type({ urls: type('string[]').describe('Array of URLs where the artifact was updated') }),
    ),
  getV9Projects: oc
    .route({
      method: 'GET',
      path: '/v9/projects',
      tags: ['projects'],
      summary: 'Retrieve a list of projects',
      description:
        'Allows to retrieve the list of projects of the authenticated user. The list will be paginated and the provided query parameters allow filtering the returned projects.',
      successDescription: 'The paginated list of projects',
    })
    .input(
      type({
        'from?': type('string').describe('Query only projects updated after the given timestamp'),
        'gitForkProtection?': type("'1' | '0'").describe(
          "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
        ),
        'limit?': type('string').describe('Limit the number of projects returned'),
        'search?': type('string').describe('Search projects by the name field'),
        'repo?': type('string').describe('Filter results by repo. Also used for project count'),
        'repoId?': type('string').describe('Filter results by Repository ID.'),
        'repoUrl?': type('string').describe('Filter results by Repository URL.'),
        'excludeRepos?': type('string').describe(
          'Filter results by excluding those projects that belong to a repo',
        ),
        'edgeConfigId?': type('string').describe('Filter results by connected Edge Config ID'),
        'edgeConfigTokenId?': type('string').describe(
          'Filter results by connected Edge Config Token ID',
        ),
        'connectConfigurationId?': type('string').describe(
          'Filter results by linked Connect configuration ID',
        ),
        'teamId?': type('string'),
      }),
    )
    .output(
      type({
        pagination: PaginationSchema,
        projects: type(
          type({
            accountId: 'string',
            'analytics?': type({
              canceledAt: 'number | null',
              disabledAt: 'number',
              enabledAt: 'number',
              id: 'string',
              'paidAt?': 'number',
              'sampleRatePercent?': 'number | null',
              'spendLimitInDollars?': 'number | null',
            }),
            'autoExposeSystemEnvs?': 'boolean',
            'buildCommand?': 'string | null',
            'commandForIgnoringBuildStep?': 'string | null',
            'connectConfigurationId?': 'string | null',
            'createdAt?': 'number',
            'devCommand?': 'string | null',
            directoryListing: 'boolean',
            'enablePreviewFeedback?': 'boolean | null',
            'env?': type(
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
                  type(
                    "'production' | 'preview' | 'development' | 'preview' | 'development'",
                  ).array(),
                ).or("'production' | 'preview' | 'development' | 'preview' | 'development'"),
                type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
                'updatedAt?': 'number',
                'updatedBy?': 'string | null',
                value: 'string',
              }),
            ).array(),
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
            'gitForkProtection?': 'boolean',
            'hasFloatingAliases?': 'boolean',
            id: 'string',
            'installCommand?': 'string | null',
            'lastRollbackTarget?': type(
              type({
                fromDeploymentId: 'string',
                jobStatus: "'succeeded' | 'failed' | 'skipped' | 'pending' | 'in-progress'",
                requestedAt: 'number',
                toDeploymentId: 'string',
              }),
            ).or('null'),
            'latestDeployments?': type(
              type({
                'alias?': 'string[]',
                'aliasAssigned?': 'number | boolean | null',
                'aliasError?': type(type({ code: 'string', message: 'string' })).or('null'),
                'aliasFinal?': 'string | null',
                'automaticAliases?': 'string[]',
                'buildingAt?': 'number',
                'builds?': type(
                  type({ 'dest?': 'string', 'src?': 'string', use: 'string' }),
                ).array(),
                'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
                'checksState?': "'registered' | 'running' | 'completed'",
                createdAt: 'number',
                createdIn: 'string',
                creator: type(
                  type({
                    email: 'string',
                    'githubLogin?': 'string',
                    'gitlabLogin?': 'string',
                    uid: 'string',
                    username: 'string',
                  }),
                ).or('null'),
                deploymentHostname: 'string',
                'forced?': 'boolean',
                id: 'string',
                'meta?': type({ '[string]': 'string' }).describe(
                  'Construct a type with a set of properties K of type T',
                ),
                'monorepoManager?': 'string | null',
                name: 'string',
                plan: "'hobby' | 'enterprise' | 'pro' | 'oss'",
                'previewCommentsEnabled?': type('boolean').describe(
                  'Whether or not preview comments are enabled for the deployment',
                ),
                private: 'boolean',
                'readyAt?': 'number',
                readyState:
                  "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'QUEUED' | 'READY' | 'CANCELED'",
                'requestedAt?': 'number',
                'target?': 'string | null',
                'teamId?': 'string | null',
                type: "'LAMBDAS'",
                url: 'string',
                userId: 'string',
                'withCache?': 'boolean',
              }),
            ).array(),
            'link?': type(
              type(
                type({
                  'createdAt?': 'number',
                  deployHooks: type(
                    type({
                      'createdAt?': 'number',
                      id: 'string',
                      name: 'string',
                      ref: 'string',
                      url: 'string',
                    }),
                  ).array(),
                  'gitCredentialId?': 'string',
                  'org?': 'string',
                  'productionBranch?': 'string',
                  'repo?': 'string',
                  'repoId?': 'number',
                  'sourceless?': 'boolean',
                  'type?': "'github'",
                  'updatedAt?': 'number',
                }),
              ).or(
                type({
                  'createdAt?': 'number',
                  deployHooks: type(
                    type({
                      'createdAt?': 'number',
                      id: 'string',
                      name: 'string',
                      ref: 'string',
                      url: 'string',
                    }),
                  ).array(),
                  'gitCredentialId?': 'string',
                  'productionBranch?': 'string',
                  'projectId?': 'string',
                  'projectName?': 'string',
                  'projectNameWithNamespace?': 'string',
                  'projectNamespace?': 'string',
                  'projectUrl?': 'string',
                  'sourceless?': 'boolean',
                  'type?': "'gitlab'",
                  'updatedAt?': 'number',
                }),
              ),
            ).or(
              type({
                'createdAt?': 'number',
                deployHooks: type(
                  type({
                    'createdAt?': 'number',
                    id: 'string',
                    name: 'string',
                    ref: 'string',
                    url: 'string',
                  }),
                ).array(),
                'gitCredentialId?': 'string',
                'name?': 'string',
                'owner?': 'string',
                'productionBranch?': 'string',
                'slug?': 'string',
                'sourceless?': 'boolean',
                'type?': "'bitbucket'",
                'updatedAt?': 'number',
                'uuid?': 'string',
                'workspaceUuid?': 'string',
              }),
            ),
            'live?': 'boolean',
            name: 'string',
            nodeVersion: "'18.x' | '16.x' | '14.x' | '12.x' | '10.x'",
            'outputDirectory?': 'string | null',
            'passwordProtection?': type(type({ deploymentType: "'preview' | 'all'" })).or('null'),
            'permissions?': type({
              'Monitoring?': type(ACLActionSchema).array(),
              'aliasGlobal?': type(ACLActionSchema).array(),
              'aliasProject?': type(ACLActionSchema).array(),
              'aliasProtectionBypass?': type(ACLActionSchema).array(),
              'analytics?': type(ACLActionSchema).array(),
              'analyticsSampling?': type(ACLActionSchema).array(),
              'analyticsUsage?': type(ACLActionSchema).array(),
              'auditLog?': type(ACLActionSchema).array(),
              'awsBillingIntegration?': type(ACLActionSchema).array(),
              'billingAddress?': type(ACLActionSchema).array(),
              'billingInformation?': type(ACLActionSchema).array(),
              'billingInvoice?': type(ACLActionSchema).array(),
              'billingInvoiceEmailRecipient?': type(ACLActionSchema).array(),
              'billingInvoiceLanguage?': type(ACLActionSchema).array(),
              'billingPlan?': type(ACLActionSchema).array(),
              'billingPurchaseOrder?': type(ACLActionSchema).array(),
              'billingTaxId?': type(ACLActionSchema).array(),
              'cacheArtifact?': type(ACLActionSchema).array(),
              'cacheArtifactUsageEvent?': type(ACLActionSchema).array(),
              'concurrentBuilds?': type(ACLActionSchema).array(),
              'connect?': type(ACLActionSchema).array(),
              'connectConfiguration?': type(ACLActionSchema).array(),
              'connectConfigurationLink?': type(ACLActionSchema).array(),
              'deployment?': type(ACLActionSchema).array(),
              'deploymentCheck?': type(ACLActionSchema).array(),
              'deploymentCheckPreview?': type(ACLActionSchema).array(),
              'deploymentPreview?': type(ACLActionSchema).array(),
              'deploymentPrivate?': type(ACLActionSchema).array(),
              'deploymentProductionGit?': type(ACLActionSchema).array(),
              'deploymentRollback?': type(ACLActionSchema).array(),
              'domain?': type(ACLActionSchema).array(),
              'domainAcceptDelegation?': type(ACLActionSchema).array(),
              'domainAuthCodes?': type(ACLActionSchema).array(),
              'domainCertificate?': type(ACLActionSchema).array(),
              'domainCheckConfig?': type(ACLActionSchema).array(),
              'domainMove?': type(ACLActionSchema).array(),
              'domainPurchase?': type(ACLActionSchema).array(),
              'domainRecord?': type(ACLActionSchema).array(),
              'domainTransferIn?': type(ACLActionSchema).array(),
              'edgeConfig?': type(ACLActionSchema).array(),
              'edgeConfigItem?': type(ACLActionSchema).array(),
              'edgeConfigToken?': type(ACLActionSchema).array(),
              'endpointVerification?': type(ACLActionSchema).array(),
              'event?': type(ACLActionSchema).array(),
              'fileUpload?': type(ACLActionSchema).array(),
              'gitRepository?': type(ACLActionSchema).array(),
              'integration?': type(ACLActionSchema).array(),
              'integrationConfiguration?': type(ACLActionSchema).array(),
              'integrationConfigurationProjects?': type(ACLActionSchema).array(),
              'integrationConfigurationTransfer?': type(ACLActionSchema).array(),
              'integrationVercelConfigurationOverride?': type(ACLActionSchema).array(),
              'job?': type(ACLActionSchema).array(),
              'logDrain?': type(ACLActionSchema).array(),
              'monitoringChart?': type(ACLActionSchema).array(),
              'monitoringQuery?': type(ACLActionSchema).array(),
              'notificationDomainConfiguration?': type(ACLActionSchema).array(),
              'notificationDomainExpire?': type(ACLActionSchema).array(),
              'notificationDomainMoved?': type(ACLActionSchema).array(),
              'notificationDomainPurchase?': type(ACLActionSchema).array(),
              'notificationDomainRenewal?': type(ACLActionSchema).array(),
              'notificationDomainTransfer?': type(ACLActionSchema).array(),
              'notificationDomainUnverified?': type(ACLActionSchema).array(),
              'notificationPaymentFailed?': type(ACLActionSchema).array(),
              'notificationSpendCap?': type(ACLActionSchema).array(),
              'notificationUsageAlert?': type(ACLActionSchema).array(),
              'openTelemetryEndpoint?': type(ACLActionSchema).array(),
              'passwordProtection?': type(ACLActionSchema).array(),
              'paymentMethod?': type(ACLActionSchema).array(),
              'permissions?': type(ACLActionSchema).array(),
              'previewDeploymentSuffix?': type(ACLActionSchema).array(),
              'proTrialOnboarding?': type(ACLActionSchema).array(),
              'project?': type(ACLActionSchema).array(),
              'projectDeploymentHook?': type(ACLActionSchema).array(),
              'projectDomain?': type(ACLActionSchema).array(),
              'projectDomainMove?': type(ACLActionSchema).array(),
              'projectEnvVars?': type(ACLActionSchema).array(),
              'projectEnvVarsProduction?': type(ACLActionSchema).array(),
              'projectEnvVarsUnownedByIntegration?': type(ACLActionSchema).array(),
              'projectIntegrationConfiguration?': type(ACLActionSchema).array(),
              'projectLink?': type(ACLActionSchema).array(),
              'projectMember?': type(ACLActionSchema).array(),
              'projectProductionBranch?': type(ACLActionSchema).array(),
              'projectProtectionBypass?': type(ACLActionSchema).array(),
              'projectTransfer?': type(ACLActionSchema).array(),
              'rateLimit?': type(ACLActionSchema).array(),
              'redis?': type(ACLActionSchema).array(),
              'remoteCaching?': type(ACLActionSchema).array(),
              'samlConfig?': type(ACLActionSchema).array(),
              'secret?': type(ACLActionSchema).array(),
              'sensitiveEnvironmentVariablePolicy?': type(ACLActionSchema).array(),
              'sharedEnvVars?': type(ACLActionSchema).array(),
              'sharedEnvVarsProduction?': type(ACLActionSchema).array(),
              'spendCapConfiguration?': type(ACLActionSchema).array(),
              'spendCapState?': type(ACLActionSchema).array(),
              'supportCase?': type(ACLActionSchema).array(),
              'supportCaseComment?': type(ACLActionSchema).array(),
              'team?': type(ACLActionSchema).array(),
              'teamAccessRequest?': type(ACLActionSchema).array(),
              'teamFellowMembership?': type(ACLActionSchema).array(),
              'teamInvite?': type(ACLActionSchema).array(),
              'teamInviteCode?': type(ACLActionSchema).array(),
              'teamJoin?': type(ACLActionSchema).array(),
              'teamOwnMembership?': type(ACLActionSchema).array(),
              'teamOwnMembershipDisconnectSAML?': type(ACLActionSchema).array(),
              'token?': type(ACLActionSchema).array(),
              'usage?': type(ACLActionSchema).array(),
              'user?': type(ACLActionSchema).array(),
              'userConnection?': type(ACLActionSchema).array(),
              'webAnalytics?': type(ACLActionSchema).array(),
              'webhook?': type(ACLActionSchema).array(),
              'webhook-event?': type(ACLActionSchema).array(),
            }),
            'protectionBypass?': type({ '[string]': 'string' }).describe(
              'Construct a type with a set of properties K of type T',
            ),
            'publicSource?': 'boolean | null',
            'rootDirectory?': 'string | null',
            'serverlessFunctionRegion?': 'string | null',
            'skipGitConnectDuringLink?': 'boolean',
            'sourceFilesOutsideRootDirectory?': 'boolean',
            'ssoProtection?': type(type({ deploymentType: "'preview' | 'all'" })).or('null'),
            'targets?': type({
              '[string]': type('string').describe("An object containing the deployment's metadata"),
            }).describe("An object containing the deployment's metadata"),
            'transferCompletedAt?': 'number',
            'transferStartedAt?': 'number',
            'transferToAccountId?': 'string',
            'transferredFromAccountId?': 'string',
            'updatedAt?': 'number',
          }),
        ).array(),
      }),
    ),
  postV9Projects: oc
    .route({
      method: 'POST',
      path: '/v9/projects',
      tags: ['projects'],
      summary: 'Create a new project',
      description:
        'Allows to create a new project with the provided configuration. It only requires the project `name` but more configuration can be provided to override the defaults.',
      successDescription: 'The project was successfuly created',
    })
    .input(
      type({
        'teamId?': type('string'),
        'buildCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The build command for this project. When `null` is used this value will be automatically detected',
          ),
        'commandForIgnoringBuildStep?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        ).or('null'),
        'devCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The dev command for this project. When `null` is used this value will be automatically detected',
          ),
        'environmentVariables?': type(
          type({
            'gitBranch?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              )
              .describe('The git branch of the environment variable'),
            key: type('string').describe('Name of the ENV variable'),
            target: type(
              type.enumerated(
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
              ),
            )
              .or(
                type(
                  type.enumerated(
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                  ),
                ).array(),
              )
              .describe('Deployment Target or Targets in which the ENV variable will be used'),
            'type?': type("'system' | 'secret' | 'encrypted' | 'plain'").describe(
              'Type of the ENV variable',
            ),
            value: type('string').describe('Value for the ENV variable'),
          }),
        )
          .array()
          .describe('Collection of ENV Variables the Project will use'),
        'framework?': type
          .enumerated(
            null,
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
          )
          .describe(
            'The framework that is being used for this project. When `null` is used no framework is selected',
          ),
        'gitRepository?': type({
          repo: type('string').describe(
            'The name of the git repository. For example: \\"vercel/next.js\\"',
          ),
          type: type("'github' | 'gitlab' | 'bitbucket'").describe(
            'The Git Provider of the repository',
          ),
        }).describe(
          'The Git Repository that will be connected to the project. When this is defined, any pushes to the specified connected Git Repository will be automatically deployed',
        ),
        'installCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The install command for this project. When `null` is used this value will be automatically detected',
          ),
        name: type('string')
          .and(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/)
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The desired name for the project'),
        'outputDirectory?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The output directory of the project. When `null` is used this value will be automatically detected',
          ),
        'publicSource?': type('boolean | null').describe(
          'Specifies whether the source code and logs of the deployments for this project should be public or not',
        ),
        'rootDirectory?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
          ),
        'serverlessFunctionRegion?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
          ),
        )
          .or('null')
          .describe('The region to deploy Serverless Functions in this project'),
        'skipGitConnectDuringLink?': type('boolean').describe(
          'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
        ),
      }),
    )
    .output(
      type({
        accountId: 'string',
        'analytics?': type({
          canceledAt: 'number | null',
          disabledAt: 'number',
          enabledAt: 'number',
          id: 'string',
          'paidAt?': 'number',
          'sampleRatePercent?': 'number | null',
          'spendLimitInDollars?': 'number | null',
        }),
        'autoExposeSystemEnvs?': 'boolean',
        'buildCommand?': 'string | null',
        'commandForIgnoringBuildStep?': 'string | null',
        'connectConfigurationId?': 'string | null',
        'createdAt?': 'number',
        'devCommand?': 'string | null',
        directoryListing: 'boolean',
        'enablePreviewFeedback?': 'boolean | null',
        'env?': type(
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
        ).array(),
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
        'gitForkProtection?': 'boolean',
        'hasFloatingAliases?': 'boolean',
        id: 'string',
        'installCommand?': 'string | null',
        'lastRollbackTarget?': type(
          type({
            fromDeploymentId: 'string',
            jobStatus: "'succeeded' | 'failed' | 'skipped' | 'pending' | 'in-progress'",
            requestedAt: 'number',
            toDeploymentId: 'string',
          }),
        ).or('null'),
        'latestDeployments?': type(
          type({
            'alias?': 'string[]',
            'aliasAssigned?': 'number | boolean | null',
            'aliasError?': type(type({ code: 'string', message: 'string' })).or('null'),
            'aliasFinal?': 'string | null',
            'automaticAliases?': 'string[]',
            'buildingAt?': 'number',
            'builds?': type(type({ 'dest?': 'string', 'src?': 'string', use: 'string' })).array(),
            'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
            'checksState?': "'registered' | 'running' | 'completed'",
            createdAt: 'number',
            createdIn: 'string',
            creator: type(
              type({
                email: 'string',
                'githubLogin?': 'string',
                'gitlabLogin?': 'string',
                uid: 'string',
                username: 'string',
              }),
            ).or('null'),
            deploymentHostname: 'string',
            'forced?': 'boolean',
            id: 'string',
            'meta?': type({ '[string]': 'string' }).describe(
              'Construct a type with a set of properties K of type T',
            ),
            'monorepoManager?': 'string | null',
            name: 'string',
            plan: "'hobby' | 'enterprise' | 'pro' | 'oss'",
            'previewCommentsEnabled?': type('boolean').describe(
              'Whether or not preview comments are enabled for the deployment',
            ),
            private: 'boolean',
            'readyAt?': 'number',
            readyState: "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'QUEUED' | 'READY' | 'CANCELED'",
            'requestedAt?': 'number',
            'target?': 'string | null',
            'teamId?': 'string | null',
            type: "'LAMBDAS'",
            url: 'string',
            userId: 'string',
            'withCache?': 'boolean',
          }),
        ).array(),
        'link?': type(
          type(
            type({
              'createdAt?': 'number',
              deployHooks: type(
                type({
                  'createdAt?': 'number',
                  id: 'string',
                  name: 'string',
                  ref: 'string',
                  url: 'string',
                }),
              ).array(),
              'gitCredentialId?': 'string',
              'org?': 'string',
              'productionBranch?': 'string',
              'repo?': 'string',
              'repoId?': 'number',
              'sourceless?': 'boolean',
              'type?': "'github'",
              'updatedAt?': 'number',
            }),
          ).or(
            type({
              'createdAt?': 'number',
              deployHooks: type(
                type({
                  'createdAt?': 'number',
                  id: 'string',
                  name: 'string',
                  ref: 'string',
                  url: 'string',
                }),
              ).array(),
              'gitCredentialId?': 'string',
              'productionBranch?': 'string',
              'projectId?': 'string',
              'projectName?': 'string',
              'projectNameWithNamespace?': 'string',
              'projectNamespace?': 'string',
              'projectUrl?': 'string',
              'sourceless?': 'boolean',
              'type?': "'gitlab'",
              'updatedAt?': 'number',
            }),
          ),
        ).or(
          type({
            'createdAt?': 'number',
            deployHooks: type(
              type({
                'createdAt?': 'number',
                id: 'string',
                name: 'string',
                ref: 'string',
                url: 'string',
              }),
            ).array(),
            'gitCredentialId?': 'string',
            'name?': 'string',
            'owner?': 'string',
            'productionBranch?': 'string',
            'slug?': 'string',
            'sourceless?': 'boolean',
            'type?': "'bitbucket'",
            'updatedAt?': 'number',
            'uuid?': 'string',
            'workspaceUuid?': 'string',
          }),
        ),
        'live?': 'boolean',
        name: 'string',
        nodeVersion: "'18.x' | '16.x' | '14.x' | '12.x' | '10.x'",
        'outputDirectory?': 'string | null',
        'passwordProtection?': type(type({ deploymentType: "'preview' | 'all'" })).or('null'),
        'permissions?': type({
          'Monitoring?': type(ACLActionSchema).array(),
          'aliasGlobal?': type(ACLActionSchema).array(),
          'aliasProject?': type(ACLActionSchema).array(),
          'aliasProtectionBypass?': type(ACLActionSchema).array(),
          'analytics?': type(ACLActionSchema).array(),
          'analyticsSampling?': type(ACLActionSchema).array(),
          'analyticsUsage?': type(ACLActionSchema).array(),
          'auditLog?': type(ACLActionSchema).array(),
          'awsBillingIntegration?': type(ACLActionSchema).array(),
          'billingAddress?': type(ACLActionSchema).array(),
          'billingInformation?': type(ACLActionSchema).array(),
          'billingInvoice?': type(ACLActionSchema).array(),
          'billingInvoiceEmailRecipient?': type(ACLActionSchema).array(),
          'billingInvoiceLanguage?': type(ACLActionSchema).array(),
          'billingPlan?': type(ACLActionSchema).array(),
          'billingPurchaseOrder?': type(ACLActionSchema).array(),
          'billingTaxId?': type(ACLActionSchema).array(),
          'cacheArtifact?': type(ACLActionSchema).array(),
          'cacheArtifactUsageEvent?': type(ACLActionSchema).array(),
          'concurrentBuilds?': type(ACLActionSchema).array(),
          'connect?': type(ACLActionSchema).array(),
          'connectConfiguration?': type(ACLActionSchema).array(),
          'connectConfigurationLink?': type(ACLActionSchema).array(),
          'deployment?': type(ACLActionSchema).array(),
          'deploymentCheck?': type(ACLActionSchema).array(),
          'deploymentCheckPreview?': type(ACLActionSchema).array(),
          'deploymentPreview?': type(ACLActionSchema).array(),
          'deploymentPrivate?': type(ACLActionSchema).array(),
          'deploymentProductionGit?': type(ACLActionSchema).array(),
          'deploymentRollback?': type(ACLActionSchema).array(),
          'domain?': type(ACLActionSchema).array(),
          'domainAcceptDelegation?': type(ACLActionSchema).array(),
          'domainAuthCodes?': type(ACLActionSchema).array(),
          'domainCertificate?': type(ACLActionSchema).array(),
          'domainCheckConfig?': type(ACLActionSchema).array(),
          'domainMove?': type(ACLActionSchema).array(),
          'domainPurchase?': type(ACLActionSchema).array(),
          'domainRecord?': type(ACLActionSchema).array(),
          'domainTransferIn?': type(ACLActionSchema).array(),
          'edgeConfig?': type(ACLActionSchema).array(),
          'edgeConfigItem?': type(ACLActionSchema).array(),
          'edgeConfigToken?': type(ACLActionSchema).array(),
          'endpointVerification?': type(ACLActionSchema).array(),
          'event?': type(ACLActionSchema).array(),
          'fileUpload?': type(ACLActionSchema).array(),
          'gitRepository?': type(ACLActionSchema).array(),
          'integration?': type(ACLActionSchema).array(),
          'integrationConfiguration?': type(ACLActionSchema).array(),
          'integrationConfigurationProjects?': type(ACLActionSchema).array(),
          'integrationConfigurationTransfer?': type(ACLActionSchema).array(),
          'integrationVercelConfigurationOverride?': type(ACLActionSchema).array(),
          'job?': type(ACLActionSchema).array(),
          'logDrain?': type(ACLActionSchema).array(),
          'monitoringChart?': type(ACLActionSchema).array(),
          'monitoringQuery?': type(ACLActionSchema).array(),
          'notificationDomainConfiguration?': type(ACLActionSchema).array(),
          'notificationDomainExpire?': type(ACLActionSchema).array(),
          'notificationDomainMoved?': type(ACLActionSchema).array(),
          'notificationDomainPurchase?': type(ACLActionSchema).array(),
          'notificationDomainRenewal?': type(ACLActionSchema).array(),
          'notificationDomainTransfer?': type(ACLActionSchema).array(),
          'notificationDomainUnverified?': type(ACLActionSchema).array(),
          'notificationPaymentFailed?': type(ACLActionSchema).array(),
          'notificationSpendCap?': type(ACLActionSchema).array(),
          'notificationUsageAlert?': type(ACLActionSchema).array(),
          'openTelemetryEndpoint?': type(ACLActionSchema).array(),
          'passwordProtection?': type(ACLActionSchema).array(),
          'paymentMethod?': type(ACLActionSchema).array(),
          'permissions?': type(ACLActionSchema).array(),
          'previewDeploymentSuffix?': type(ACLActionSchema).array(),
          'proTrialOnboarding?': type(ACLActionSchema).array(),
          'project?': type(ACLActionSchema).array(),
          'projectDeploymentHook?': type(ACLActionSchema).array(),
          'projectDomain?': type(ACLActionSchema).array(),
          'projectDomainMove?': type(ACLActionSchema).array(),
          'projectEnvVars?': type(ACLActionSchema).array(),
          'projectEnvVarsProduction?': type(ACLActionSchema).array(),
          'projectEnvVarsUnownedByIntegration?': type(ACLActionSchema).array(),
          'projectIntegrationConfiguration?': type(ACLActionSchema).array(),
          'projectLink?': type(ACLActionSchema).array(),
          'projectMember?': type(ACLActionSchema).array(),
          'projectProductionBranch?': type(ACLActionSchema).array(),
          'projectProtectionBypass?': type(ACLActionSchema).array(),
          'projectTransfer?': type(ACLActionSchema).array(),
          'rateLimit?': type(ACLActionSchema).array(),
          'redis?': type(ACLActionSchema).array(),
          'remoteCaching?': type(ACLActionSchema).array(),
          'samlConfig?': type(ACLActionSchema).array(),
          'secret?': type(ACLActionSchema).array(),
          'sensitiveEnvironmentVariablePolicy?': type(ACLActionSchema).array(),
          'sharedEnvVars?': type(ACLActionSchema).array(),
          'sharedEnvVarsProduction?': type(ACLActionSchema).array(),
          'spendCapConfiguration?': type(ACLActionSchema).array(),
          'spendCapState?': type(ACLActionSchema).array(),
          'supportCase?': type(ACLActionSchema).array(),
          'supportCaseComment?': type(ACLActionSchema).array(),
          'team?': type(ACLActionSchema).array(),
          'teamAccessRequest?': type(ACLActionSchema).array(),
          'teamFellowMembership?': type(ACLActionSchema).array(),
          'teamInvite?': type(ACLActionSchema).array(),
          'teamInviteCode?': type(ACLActionSchema).array(),
          'teamJoin?': type(ACLActionSchema).array(),
          'teamOwnMembership?': type(ACLActionSchema).array(),
          'teamOwnMembershipDisconnectSAML?': type(ACLActionSchema).array(),
          'token?': type(ACLActionSchema).array(),
          'usage?': type(ACLActionSchema).array(),
          'user?': type(ACLActionSchema).array(),
          'userConnection?': type(ACLActionSchema).array(),
          'webAnalytics?': type(ACLActionSchema).array(),
          'webhook?': type(ACLActionSchema).array(),
          'webhook-event?': type(ACLActionSchema).array(),
        }),
        'protectionBypass?': type({ '[string]': 'string' }).describe(
          'Construct a type with a set of properties K of type T',
        ),
        'publicSource?': 'boolean | null',
        'rootDirectory?': 'string | null',
        'serverlessFunctionRegion?': 'string | null',
        'skipGitConnectDuringLink?': 'boolean',
        'sourceFilesOutsideRootDirectory?': 'boolean',
        'ssoProtection?': type(type({ deploymentType: "'preview' | 'all'" })).or('null'),
        'targets?': type({
          '[string]': type('string').describe("An object containing the deployment's metadata"),
        }).describe("An object containing the deployment's metadata"),
        'transferCompletedAt?': 'number',
        'transferStartedAt?': 'number',
        'transferToAccountId?': 'string',
        'transferredFromAccountId?': 'string',
        'updatedAt?': 'number',
      }),
    ),
  getV9ProjectsIdOrName: oc
    .route({
      method: 'GET',
      path: '/v9/projects/{idOrName}',
      tags: ['projects'],
      summary: 'Find a project by id or name',
      description:
        'Get the information for a specific project by passing either the project `id` or `name` in the URL.',
      successDescription: 'The project information',
    })
    .input(
      type({
        idOrName: type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('The unique project identifier or the project name'),
        'teamId?': type('string'),
      }),
    )
    .output(
      type({
        accountId: 'string',
        'analytics?': type({
          canceledAt: 'number | null',
          disabledAt: 'number',
          enabledAt: 'number',
          id: 'string',
          'paidAt?': 'number',
          'sampleRatePercent?': 'number | null',
          'spendLimitInDollars?': 'number | null',
        }),
        'autoExposeSystemEnvs?': 'boolean',
        'buildCommand?': 'string | null',
        'commandForIgnoringBuildStep?': 'string | null',
        'connectConfigurationId?': 'string | null',
        'createdAt?': 'number',
        'devCommand?': 'string | null',
        directoryListing: 'boolean',
        'enablePreviewFeedback?': 'boolean | null',
        'env?': type(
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
        ).array(),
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
        'gitForkProtection?': 'boolean',
        'hasFloatingAliases?': 'boolean',
        id: 'string',
        'installCommand?': 'string | null',
        'lastRollbackTarget?': type(
          type({
            fromDeploymentId: 'string',
            jobStatus: "'succeeded' | 'failed' | 'skipped' | 'pending' | 'in-progress'",
            requestedAt: 'number',
            toDeploymentId: 'string',
          }),
        ).or('null'),
        'latestDeployments?': type(
          type({
            'alias?': 'string[]',
            'aliasAssigned?': 'number | boolean | null',
            'aliasError?': type(type({ code: 'string', message: 'string' })).or('null'),
            'aliasFinal?': 'string | null',
            'automaticAliases?': 'string[]',
            'buildingAt?': 'number',
            'builds?': type(type({ 'dest?': 'string', 'src?': 'string', use: 'string' })).array(),
            'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
            'checksState?': "'registered' | 'running' | 'completed'",
            createdAt: 'number',
            createdIn: 'string',
            creator: type(
              type({
                email: 'string',
                'githubLogin?': 'string',
                'gitlabLogin?': 'string',
                uid: 'string',
                username: 'string',
              }),
            ).or('null'),
            deploymentHostname: 'string',
            'forced?': 'boolean',
            id: 'string',
            'meta?': type({ '[string]': 'string' }).describe(
              'Construct a type with a set of properties K of type T',
            ),
            'monorepoManager?': 'string | null',
            name: 'string',
            plan: "'hobby' | 'enterprise' | 'pro' | 'oss'",
            'previewCommentsEnabled?': type('boolean').describe(
              'Whether or not preview comments are enabled for the deployment',
            ),
            private: 'boolean',
            'readyAt?': 'number',
            readyState: "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'QUEUED' | 'READY' | 'CANCELED'",
            'requestedAt?': 'number',
            'target?': 'string | null',
            'teamId?': 'string | null',
            type: "'LAMBDAS'",
            url: 'string',
            userId: 'string',
            'withCache?': 'boolean',
          }),
        ).array(),
        'link?': type(
          type(
            type({
              'createdAt?': 'number',
              deployHooks: type(
                type({
                  'createdAt?': 'number',
                  id: 'string',
                  name: 'string',
                  ref: 'string',
                  url: 'string',
                }),
              ).array(),
              'gitCredentialId?': 'string',
              'org?': 'string',
              'productionBranch?': 'string',
              'repo?': 'string',
              'repoId?': 'number',
              'sourceless?': 'boolean',
              'type?': "'github'",
              'updatedAt?': 'number',
            }),
          ).or(
            type({
              'createdAt?': 'number',
              deployHooks: type(
                type({
                  'createdAt?': 'number',
                  id: 'string',
                  name: 'string',
                  ref: 'string',
                  url: 'string',
                }),
              ).array(),
              'gitCredentialId?': 'string',
              'productionBranch?': 'string',
              'projectId?': 'string',
              'projectName?': 'string',
              'projectNameWithNamespace?': 'string',
              'projectNamespace?': 'string',
              'projectUrl?': 'string',
              'sourceless?': 'boolean',
              'type?': "'gitlab'",
              'updatedAt?': 'number',
            }),
          ),
        ).or(
          type({
            'createdAt?': 'number',
            deployHooks: type(
              type({
                'createdAt?': 'number',
                id: 'string',
                name: 'string',
                ref: 'string',
                url: 'string',
              }),
            ).array(),
            'gitCredentialId?': 'string',
            'name?': 'string',
            'owner?': 'string',
            'productionBranch?': 'string',
            'slug?': 'string',
            'sourceless?': 'boolean',
            'type?': "'bitbucket'",
            'updatedAt?': 'number',
            'uuid?': 'string',
            'workspaceUuid?': 'string',
          }),
        ),
        'live?': 'boolean',
        name: 'string',
        nodeVersion: "'18.x' | '16.x' | '14.x' | '12.x' | '10.x'",
        'outputDirectory?': 'string | null',
        'passwordProtection?': type(type({ deploymentType: "'preview' | 'all'" })).or('null'),
        'permissions?': type({
          'Monitoring?': type(ACLActionSchema).array(),
          'aliasGlobal?': type(ACLActionSchema).array(),
          'aliasProject?': type(ACLActionSchema).array(),
          'aliasProtectionBypass?': type(ACLActionSchema).array(),
          'analytics?': type(ACLActionSchema).array(),
          'analyticsSampling?': type(ACLActionSchema).array(),
          'analyticsUsage?': type(ACLActionSchema).array(),
          'auditLog?': type(ACLActionSchema).array(),
          'awsBillingIntegration?': type(ACLActionSchema).array(),
          'billingAddress?': type(ACLActionSchema).array(),
          'billingInformation?': type(ACLActionSchema).array(),
          'billingInvoice?': type(ACLActionSchema).array(),
          'billingInvoiceEmailRecipient?': type(ACLActionSchema).array(),
          'billingInvoiceLanguage?': type(ACLActionSchema).array(),
          'billingPlan?': type(ACLActionSchema).array(),
          'billingPurchaseOrder?': type(ACLActionSchema).array(),
          'billingTaxId?': type(ACLActionSchema).array(),
          'cacheArtifact?': type(ACLActionSchema).array(),
          'cacheArtifactUsageEvent?': type(ACLActionSchema).array(),
          'concurrentBuilds?': type(ACLActionSchema).array(),
          'connect?': type(ACLActionSchema).array(),
          'connectConfiguration?': type(ACLActionSchema).array(),
          'connectConfigurationLink?': type(ACLActionSchema).array(),
          'deployment?': type(ACLActionSchema).array(),
          'deploymentCheck?': type(ACLActionSchema).array(),
          'deploymentCheckPreview?': type(ACLActionSchema).array(),
          'deploymentPreview?': type(ACLActionSchema).array(),
          'deploymentPrivate?': type(ACLActionSchema).array(),
          'deploymentProductionGit?': type(ACLActionSchema).array(),
          'deploymentRollback?': type(ACLActionSchema).array(),
          'domain?': type(ACLActionSchema).array(),
          'domainAcceptDelegation?': type(ACLActionSchema).array(),
          'domainAuthCodes?': type(ACLActionSchema).array(),
          'domainCertificate?': type(ACLActionSchema).array(),
          'domainCheckConfig?': type(ACLActionSchema).array(),
          'domainMove?': type(ACLActionSchema).array(),
          'domainPurchase?': type(ACLActionSchema).array(),
          'domainRecord?': type(ACLActionSchema).array(),
          'domainTransferIn?': type(ACLActionSchema).array(),
          'edgeConfig?': type(ACLActionSchema).array(),
          'edgeConfigItem?': type(ACLActionSchema).array(),
          'edgeConfigToken?': type(ACLActionSchema).array(),
          'endpointVerification?': type(ACLActionSchema).array(),
          'event?': type(ACLActionSchema).array(),
          'fileUpload?': type(ACLActionSchema).array(),
          'gitRepository?': type(ACLActionSchema).array(),
          'integration?': type(ACLActionSchema).array(),
          'integrationConfiguration?': type(ACLActionSchema).array(),
          'integrationConfigurationProjects?': type(ACLActionSchema).array(),
          'integrationConfigurationTransfer?': type(ACLActionSchema).array(),
          'integrationVercelConfigurationOverride?': type(ACLActionSchema).array(),
          'job?': type(ACLActionSchema).array(),
          'logDrain?': type(ACLActionSchema).array(),
          'monitoringChart?': type(ACLActionSchema).array(),
          'monitoringQuery?': type(ACLActionSchema).array(),
          'notificationDomainConfiguration?': type(ACLActionSchema).array(),
          'notificationDomainExpire?': type(ACLActionSchema).array(),
          'notificationDomainMoved?': type(ACLActionSchema).array(),
          'notificationDomainPurchase?': type(ACLActionSchema).array(),
          'notificationDomainRenewal?': type(ACLActionSchema).array(),
          'notificationDomainTransfer?': type(ACLActionSchema).array(),
          'notificationDomainUnverified?': type(ACLActionSchema).array(),
          'notificationPaymentFailed?': type(ACLActionSchema).array(),
          'notificationSpendCap?': type(ACLActionSchema).array(),
          'notificationUsageAlert?': type(ACLActionSchema).array(),
          'openTelemetryEndpoint?': type(ACLActionSchema).array(),
          'passwordProtection?': type(ACLActionSchema).array(),
          'paymentMethod?': type(ACLActionSchema).array(),
          'permissions?': type(ACLActionSchema).array(),
          'previewDeploymentSuffix?': type(ACLActionSchema).array(),
          'proTrialOnboarding?': type(ACLActionSchema).array(),
          'project?': type(ACLActionSchema).array(),
          'projectDeploymentHook?': type(ACLActionSchema).array(),
          'projectDomain?': type(ACLActionSchema).array(),
          'projectDomainMove?': type(ACLActionSchema).array(),
          'projectEnvVars?': type(ACLActionSchema).array(),
          'projectEnvVarsProduction?': type(ACLActionSchema).array(),
          'projectEnvVarsUnownedByIntegration?': type(ACLActionSchema).array(),
          'projectIntegrationConfiguration?': type(ACLActionSchema).array(),
          'projectLink?': type(ACLActionSchema).array(),
          'projectMember?': type(ACLActionSchema).array(),
          'projectProductionBranch?': type(ACLActionSchema).array(),
          'projectProtectionBypass?': type(ACLActionSchema).array(),
          'projectTransfer?': type(ACLActionSchema).array(),
          'rateLimit?': type(ACLActionSchema).array(),
          'redis?': type(ACLActionSchema).array(),
          'remoteCaching?': type(ACLActionSchema).array(),
          'samlConfig?': type(ACLActionSchema).array(),
          'secret?': type(ACLActionSchema).array(),
          'sensitiveEnvironmentVariablePolicy?': type(ACLActionSchema).array(),
          'sharedEnvVars?': type(ACLActionSchema).array(),
          'sharedEnvVarsProduction?': type(ACLActionSchema).array(),
          'spendCapConfiguration?': type(ACLActionSchema).array(),
          'spendCapState?': type(ACLActionSchema).array(),
          'supportCase?': type(ACLActionSchema).array(),
          'supportCaseComment?': type(ACLActionSchema).array(),
          'team?': type(ACLActionSchema).array(),
          'teamAccessRequest?': type(ACLActionSchema).array(),
          'teamFellowMembership?': type(ACLActionSchema).array(),
          'teamInvite?': type(ACLActionSchema).array(),
          'teamInviteCode?': type(ACLActionSchema).array(),
          'teamJoin?': type(ACLActionSchema).array(),
          'teamOwnMembership?': type(ACLActionSchema).array(),
          'teamOwnMembershipDisconnectSAML?': type(ACLActionSchema).array(),
          'token?': type(ACLActionSchema).array(),
          'usage?': type(ACLActionSchema).array(),
          'user?': type(ACLActionSchema).array(),
          'userConnection?': type(ACLActionSchema).array(),
          'webAnalytics?': type(ACLActionSchema).array(),
          'webhook?': type(ACLActionSchema).array(),
          'webhook-event?': type(ACLActionSchema).array(),
        }),
        'protectionBypass?': type({ '[string]': 'string' }).describe(
          'Construct a type with a set of properties K of type T',
        ),
        'publicSource?': 'boolean | null',
        'rootDirectory?': 'string | null',
        'serverlessFunctionRegion?': 'string | null',
        'skipGitConnectDuringLink?': 'boolean',
        'sourceFilesOutsideRootDirectory?': 'boolean',
        'ssoProtection?': type(type({ deploymentType: "'preview' | 'all'" })).or('null'),
        'targets?': type({
          '[string]': type('string').describe("An object containing the deployment's metadata"),
        }).describe("An object containing the deployment's metadata"),
        'transferCompletedAt?': 'number',
        'transferStartedAt?': 'number',
        'transferToAccountId?': 'string',
        'transferredFromAccountId?': 'string',
        'updatedAt?': 'number',
      }),
    ),
  deleteV9ProjectsIdOrName: oc
    .route({
      method: 'DELETE',
      path: '/v9/projects/{idOrName}',
      tags: ['projects'],
      summary: 'Delete a Project',
      description:
        'Delete a specific project by passing either the project `id` or `name` in the URL.',
      successStatus: 204,
      successDescription: 'The project was successfuly removed',
    })
    .input(
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        'teamId?': type('string'),
      }),
    ),
  patchV9ProjectsIdOrName: oc
    .route({
      method: 'PATCH',
      path: '/v9/projects/{idOrName}',
      tags: ['projects'],
      summary: 'Update an existing project',
      description: 'Update the fields of a project using either its `name` or `id`.',
      successDescription: 'The project was succesfuly updated',
    })
    .input(
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        'teamId?': type('string'),
        'autoExposeSystemEnvs?': type('boolean'),
        'buildCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The build command for this project. When `null` is used this value will be automatically detected',
          ),
        'commandForIgnoringBuildStep?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        ).or('null'),
        'devCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The dev command for this project. When `null` is used this value will be automatically detected',
          ),
        'directoryListing?': type('boolean'),
        'enablePreviewFeedback?': type('boolean | null').describe(
          'Opt-in to Preview comments on the project level',
        ),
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
        )
          .or('null')
          .describe(
            'The framework that is being used for this project. When `null` is used no framework is selected',
          ),
        'gitForkProtection?': type('boolean').describe(
          "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
        ),
        'installCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The install command for this project. When `null` is used this value will be automatically detected',
          ),
        'name?': type('string')
          .and(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/)
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The desired name for the project'),
        'nodeVersion?': type("'18.x' | '16.x' | '14.x' | '12.x' | '10.x'"),
        'outputDirectory?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The output directory of the project. When `null` is used this value will be automatically detected',
          ),
        'passwordProtection?': type(
          type({
            deploymentType: type("'all' | 'preview'").describe(
              'Specify if the password will apply to every Deployment Target or just Preview',
            ),
            'password?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 72 || ctx.mustBe('at most 72 characters'),
              ),
            )
              .or('null')
              .describe('The password that will be used to protect Project Deployments'),
            '+': 'reject',
          }),
        )
          .or('null')
          .describe('Allows to protect project deployments with a password'),
        'publicSource?': type('boolean | null').describe(
          'Specifies whether the source code and logs of the deployments for this project should be public or not',
        ),
        'rootDirectory?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
          ),
        'serverlessFunctionRegion?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
          ),
        )
          .or('null')
          .describe('The region to deploy Serverless Functions in this project'),
        'skipGitConnectDuringLink?': type('boolean').describe(
          'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
        ),
        'sourceFilesOutsideRootDirectory?': type('boolean').describe(
          'Indicates if there are source files outside of the root directory',
        ),
        'ssoProtection?': type(
          type({
            deploymentType: type("'all' | 'preview'").describe(
              'Specify if the Vercel Authentication (SSO Protection) will apply to every Deployment Target or just Preview',
            ),
            '+': 'reject',
          }),
        )
          .or('null')
          .describe(
            'Ensures visitors to your Preview Deployments are logged into Vercel and have a minimum of Viewer access on your team',
          ),
      }),
    )
    .output(
      type({
        accountId: 'string',
        'analytics?': type({
          canceledAt: 'number | null',
          disabledAt: 'number',
          enabledAt: 'number',
          id: 'string',
          'paidAt?': 'number',
          'sampleRatePercent?': 'number | null',
          'spendLimitInDollars?': 'number | null',
        }),
        'autoExposeSystemEnvs?': 'boolean',
        'buildCommand?': 'string | null',
        'commandForIgnoringBuildStep?': 'string | null',
        'connectConfigurationId?': 'string | null',
        'createdAt?': 'number',
        'devCommand?': 'string | null',
        directoryListing: 'boolean',
        'enablePreviewFeedback?': 'boolean | null',
        'env?': type(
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
        ).array(),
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
        'gitForkProtection?': 'boolean',
        'hasFloatingAliases?': 'boolean',
        id: 'string',
        'installCommand?': 'string | null',
        'lastRollbackTarget?': type(
          type({
            fromDeploymentId: 'string',
            jobStatus: "'succeeded' | 'failed' | 'skipped' | 'pending' | 'in-progress'",
            requestedAt: 'number',
            toDeploymentId: 'string',
          }),
        ).or('null'),
        'latestDeployments?': type(
          type({
            'alias?': 'string[]',
            'aliasAssigned?': 'number | boolean | null',
            'aliasError?': type(type({ code: 'string', message: 'string' })).or('null'),
            'aliasFinal?': 'string | null',
            'automaticAliases?': 'string[]',
            'buildingAt?': 'number',
            'builds?': type(type({ 'dest?': 'string', 'src?': 'string', use: 'string' })).array(),
            'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
            'checksState?': "'registered' | 'running' | 'completed'",
            createdAt: 'number',
            createdIn: 'string',
            creator: type(
              type({
                email: 'string',
                'githubLogin?': 'string',
                'gitlabLogin?': 'string',
                uid: 'string',
                username: 'string',
              }),
            ).or('null'),
            deploymentHostname: 'string',
            'forced?': 'boolean',
            id: 'string',
            'meta?': type({ '[string]': 'string' }).describe(
              'Construct a type with a set of properties K of type T',
            ),
            'monorepoManager?': 'string | null',
            name: 'string',
            plan: "'hobby' | 'enterprise' | 'pro' | 'oss'",
            'previewCommentsEnabled?': type('boolean').describe(
              'Whether or not preview comments are enabled for the deployment',
            ),
            private: 'boolean',
            'readyAt?': 'number',
            readyState: "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'QUEUED' | 'READY' | 'CANCELED'",
            'requestedAt?': 'number',
            'target?': 'string | null',
            'teamId?': 'string | null',
            type: "'LAMBDAS'",
            url: 'string',
            userId: 'string',
            'withCache?': 'boolean',
          }),
        ).array(),
        'link?': type(
          type(
            type({
              'createdAt?': 'number',
              deployHooks: type(
                type({
                  'createdAt?': 'number',
                  id: 'string',
                  name: 'string',
                  ref: 'string',
                  url: 'string',
                }),
              ).array(),
              'gitCredentialId?': 'string',
              'org?': 'string',
              'productionBranch?': 'string',
              'repo?': 'string',
              'repoId?': 'number',
              'sourceless?': 'boolean',
              'type?': "'github'",
              'updatedAt?': 'number',
            }),
          ).or(
            type({
              'createdAt?': 'number',
              deployHooks: type(
                type({
                  'createdAt?': 'number',
                  id: 'string',
                  name: 'string',
                  ref: 'string',
                  url: 'string',
                }),
              ).array(),
              'gitCredentialId?': 'string',
              'productionBranch?': 'string',
              'projectId?': 'string',
              'projectName?': 'string',
              'projectNameWithNamespace?': 'string',
              'projectNamespace?': 'string',
              'projectUrl?': 'string',
              'sourceless?': 'boolean',
              'type?': "'gitlab'",
              'updatedAt?': 'number',
            }),
          ),
        ).or(
          type({
            'createdAt?': 'number',
            deployHooks: type(
              type({
                'createdAt?': 'number',
                id: 'string',
                name: 'string',
                ref: 'string',
                url: 'string',
              }),
            ).array(),
            'gitCredentialId?': 'string',
            'name?': 'string',
            'owner?': 'string',
            'productionBranch?': 'string',
            'slug?': 'string',
            'sourceless?': 'boolean',
            'type?': "'bitbucket'",
            'updatedAt?': 'number',
            'uuid?': 'string',
            'workspaceUuid?': 'string',
          }),
        ),
        'live?': 'boolean',
        name: 'string',
        nodeVersion: "'18.x' | '16.x' | '14.x' | '12.x' | '10.x'",
        'outputDirectory?': 'string | null',
        'passwordProtection?': type(type({ deploymentType: "'all' | 'preview'" })).or('null'),
        'permissions?': type({
          'Monitoring?': type(ACLActionSchema).array(),
          'aliasGlobal?': type(ACLActionSchema).array(),
          'aliasProject?': type(ACLActionSchema).array(),
          'aliasProtectionBypass?': type(ACLActionSchema).array(),
          'analytics?': type(ACLActionSchema).array(),
          'analyticsSampling?': type(ACLActionSchema).array(),
          'analyticsUsage?': type(ACLActionSchema).array(),
          'auditLog?': type(ACLActionSchema).array(),
          'awsBillingIntegration?': type(ACLActionSchema).array(),
          'billingAddress?': type(ACLActionSchema).array(),
          'billingInformation?': type(ACLActionSchema).array(),
          'billingInvoice?': type(ACLActionSchema).array(),
          'billingInvoiceEmailRecipient?': type(ACLActionSchema).array(),
          'billingInvoiceLanguage?': type(ACLActionSchema).array(),
          'billingPlan?': type(ACLActionSchema).array(),
          'billingPurchaseOrder?': type(ACLActionSchema).array(),
          'billingTaxId?': type(ACLActionSchema).array(),
          'cacheArtifact?': type(ACLActionSchema).array(),
          'cacheArtifactUsageEvent?': type(ACLActionSchema).array(),
          'concurrentBuilds?': type(ACLActionSchema).array(),
          'connect?': type(ACLActionSchema).array(),
          'connectConfiguration?': type(ACLActionSchema).array(),
          'connectConfigurationLink?': type(ACLActionSchema).array(),
          'deployment?': type(ACLActionSchema).array(),
          'deploymentCheck?': type(ACLActionSchema).array(),
          'deploymentCheckPreview?': type(ACLActionSchema).array(),
          'deploymentPreview?': type(ACLActionSchema).array(),
          'deploymentPrivate?': type(ACLActionSchema).array(),
          'deploymentProductionGit?': type(ACLActionSchema).array(),
          'deploymentRollback?': type(ACLActionSchema).array(),
          'domain?': type(ACLActionSchema).array(),
          'domainAcceptDelegation?': type(ACLActionSchema).array(),
          'domainAuthCodes?': type(ACLActionSchema).array(),
          'domainCertificate?': type(ACLActionSchema).array(),
          'domainCheckConfig?': type(ACLActionSchema).array(),
          'domainMove?': type(ACLActionSchema).array(),
          'domainPurchase?': type(ACLActionSchema).array(),
          'domainRecord?': type(ACLActionSchema).array(),
          'domainTransferIn?': type(ACLActionSchema).array(),
          'edgeConfig?': type(ACLActionSchema).array(),
          'edgeConfigItem?': type(ACLActionSchema).array(),
          'edgeConfigToken?': type(ACLActionSchema).array(),
          'endpointVerification?': type(ACLActionSchema).array(),
          'event?': type(ACLActionSchema).array(),
          'fileUpload?': type(ACLActionSchema).array(),
          'gitRepository?': type(ACLActionSchema).array(),
          'integration?': type(ACLActionSchema).array(),
          'integrationConfiguration?': type(ACLActionSchema).array(),
          'integrationConfigurationProjects?': type(ACLActionSchema).array(),
          'integrationConfigurationTransfer?': type(ACLActionSchema).array(),
          'integrationVercelConfigurationOverride?': type(ACLActionSchema).array(),
          'job?': type(ACLActionSchema).array(),
          'logDrain?': type(ACLActionSchema).array(),
          'monitoringChart?': type(ACLActionSchema).array(),
          'monitoringQuery?': type(ACLActionSchema).array(),
          'notificationDomainConfiguration?': type(ACLActionSchema).array(),
          'notificationDomainExpire?': type(ACLActionSchema).array(),
          'notificationDomainMoved?': type(ACLActionSchema).array(),
          'notificationDomainPurchase?': type(ACLActionSchema).array(),
          'notificationDomainRenewal?': type(ACLActionSchema).array(),
          'notificationDomainTransfer?': type(ACLActionSchema).array(),
          'notificationDomainUnverified?': type(ACLActionSchema).array(),
          'notificationPaymentFailed?': type(ACLActionSchema).array(),
          'notificationSpendCap?': type(ACLActionSchema).array(),
          'notificationUsageAlert?': type(ACLActionSchema).array(),
          'openTelemetryEndpoint?': type(ACLActionSchema).array(),
          'passwordProtection?': type(ACLActionSchema).array(),
          'paymentMethod?': type(ACLActionSchema).array(),
          'permissions?': type(ACLActionSchema).array(),
          'previewDeploymentSuffix?': type(ACLActionSchema).array(),
          'proTrialOnboarding?': type(ACLActionSchema).array(),
          'project?': type(ACLActionSchema).array(),
          'projectDeploymentHook?': type(ACLActionSchema).array(),
          'projectDomain?': type(ACLActionSchema).array(),
          'projectDomainMove?': type(ACLActionSchema).array(),
          'projectEnvVars?': type(ACLActionSchema).array(),
          'projectEnvVarsProduction?': type(ACLActionSchema).array(),
          'projectEnvVarsUnownedByIntegration?': type(ACLActionSchema).array(),
          'projectIntegrationConfiguration?': type(ACLActionSchema).array(),
          'projectLink?': type(ACLActionSchema).array(),
          'projectMember?': type(ACLActionSchema).array(),
          'projectProductionBranch?': type(ACLActionSchema).array(),
          'projectProtectionBypass?': type(ACLActionSchema).array(),
          'projectTransfer?': type(ACLActionSchema).array(),
          'rateLimit?': type(ACLActionSchema).array(),
          'redis?': type(ACLActionSchema).array(),
          'remoteCaching?': type(ACLActionSchema).array(),
          'samlConfig?': type(ACLActionSchema).array(),
          'secret?': type(ACLActionSchema).array(),
          'sensitiveEnvironmentVariablePolicy?': type(ACLActionSchema).array(),
          'sharedEnvVars?': type(ACLActionSchema).array(),
          'sharedEnvVarsProduction?': type(ACLActionSchema).array(),
          'spendCapConfiguration?': type(ACLActionSchema).array(),
          'spendCapState?': type(ACLActionSchema).array(),
          'supportCase?': type(ACLActionSchema).array(),
          'supportCaseComment?': type(ACLActionSchema).array(),
          'team?': type(ACLActionSchema).array(),
          'teamAccessRequest?': type(ACLActionSchema).array(),
          'teamFellowMembership?': type(ACLActionSchema).array(),
          'teamInvite?': type(ACLActionSchema).array(),
          'teamInviteCode?': type(ACLActionSchema).array(),
          'teamJoin?': type(ACLActionSchema).array(),
          'teamOwnMembership?': type(ACLActionSchema).array(),
          'teamOwnMembershipDisconnectSAML?': type(ACLActionSchema).array(),
          'token?': type(ACLActionSchema).array(),
          'usage?': type(ACLActionSchema).array(),
          'user?': type(ACLActionSchema).array(),
          'userConnection?': type(ACLActionSchema).array(),
          'webAnalytics?': type(ACLActionSchema).array(),
          'webhook?': type(ACLActionSchema).array(),
          'webhook-event?': type(ACLActionSchema).array(),
        }),
        'protectionBypass?': type({ '[string]': 'string' }).describe(
          'Construct a type with a set of properties K of type T',
        ),
        'publicSource?': 'boolean | null',
        'rootDirectory?': 'string | null',
        'serverlessFunctionRegion?': 'string | null',
        'skipGitConnectDuringLink?': 'boolean',
        'sourceFilesOutsideRootDirectory?': 'boolean',
        'ssoProtection?': type(type({ deploymentType: "'all' | 'preview'" })).or('null'),
        'targets?': type({
          '[string]': type('string').describe("An object containing the deployment's metadata"),
        }).describe("An object containing the deployment's metadata"),
        'transferCompletedAt?': 'number',
        'transferStartedAt?': 'number',
        'transferToAccountId?': 'string',
        'transferredFromAccountId?': 'string',
        'updatedAt?': 'number',
      }),
    ),
  getV9ProjectsIdOrNameDomains: oc
    .route({
      method: 'GET',
      path: '/v9/projects/{idOrName}/domains',
      tags: ['projects'],
      summary: 'Retrieve project domains by project by id or name',
      description:
        'Retrieve the domains associated with a given project by passing either the project `id` or `name` in the URL.',
      successDescription: 'Successful response retrieving a list of domains',
    })
    .input(
      type({
        idOrName: type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('The unique project identifier or the project name'),
        'production?': type("'true' | 'false'").describe(
          'Filters only production domains when set to `true`.',
        ),
        'gitBranch?': type('string').describe('Filters domains based on specific branch.'),
        'redirects?': type("'true' | 'false'").describe(
          'Excludes redirect project domains when \\"false\\". Includes redirect project domains when \\"true\\" (default).',
        ),
        'redirect?': type('string').describe('Filters domains based on their redirect target.'),
        'verified?': type("'true' | 'false'").describe(
          'Filters domains based on their verification status.',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of domains to list from a request (max 100).'),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get domains created after this JavaScript timestamp.'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get domains created before this JavaScript timestamp.'),
        'order?': type("'ASC' | 'DESC'").describe('Domains sort order by createdAt'),
        'teamId?': type('string'),
      }),
    )
    .output(
      type({
        domains: type(
          type({
            apexName: 'string',
            'createdAt?': 'number',
            'gitBranch?': 'string | null',
            name: 'string',
            projectId: 'string',
            'redirect?': 'string | null',
            'redirectStatusCode?': '307 | 301 | 302 | 308 | null',
            'updatedAt?': 'number',
            'verification?': type(
              type({
                domain: 'string',
                reason: 'string',
                type: 'string',
                value: 'string',
              }).describe(
                'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
              ),
            )
              .array()
              .describe(
                'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
              ),
            verified: type('boolean').describe(
              '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
            ),
          }),
        ).array(),
        pagination: PaginationSchema,
      }),
    ),
  postV9ProjectsIdOrNameDomains: oc
    .route({
      method: 'POST',
      path: '/v9/projects/{idOrName}/domains',
      tags: ['projects'],
      summary: 'Add a domain to a project',
      description:
        'Add a domain to the project by passing its domain name and by specifying the project by either passing the project `id` or `name` in the URL. If the domain is not yet verified to be used on this project, the request will return `verified = false`, and the domain will need to be verified according to the `verification` challenge via `POST /projects/:idOrName/domains/:domain/verify`. If the domain already exists on the project, the request will fail with a `400` status code.',
      successDescription: 'The domain was successfully added to the project',
    })
    .input(
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        'teamId?': type('string'),
        'gitBranch?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
        )
          .or('null')
          .describe('Git branch to link the project domain'),
        name: type('string').describe('The project domain name'),
        'redirect?': type('string | null').describe('Target destination domain for redirect'),
        'redirectStatusCode?': type('301 | 302 | 307 | 308 | null').describe(
          'Status code for domain redirect',
        ),
      }),
    )
    .output(
      type({
        apexName: 'string',
        'createdAt?': 'number',
        'gitBranch?': 'string | null',
        name: 'string',
        projectId: 'string',
        'redirect?': 'string | null',
        'redirectStatusCode?': '307 | 301 | 302 | 308 | null',
        'updatedAt?': 'number',
        'verification?': type(
          type({ domain: 'string', reason: 'string', type: 'string', value: 'string' }).describe(
            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          ),
        )
          .array()
          .describe(
            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          ),
        verified: type('boolean').describe(
          '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
        ),
      }),
    ),
  getV9ProjectsIdOrNameDomainsDomain: oc
    .route({
      method: 'GET',
      path: '/v9/projects/{idOrName}/domains/{domain}',
      tags: ['projects'],
      summary: 'Get a project domain',
      description: 'Get project domain by project id/name and domain name.',
    })
    .input(
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        domain: type('string').describe('The project domain name'),
        'teamId?': type('string'),
      }),
    )
    .output(
      type({
        apexName: 'string',
        'createdAt?': 'number',
        'gitBranch?': 'string | null',
        name: 'string',
        projectId: 'string',
        'redirect?': 'string | null',
        'redirectStatusCode?': '307 | 301 | 302 | 308 | null',
        'updatedAt?': 'number',
        'verification?': type(
          type({ domain: 'string', reason: 'string', type: 'string', value: 'string' }).describe(
            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          ),
        )
          .array()
          .describe(
            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          ),
        verified: type('boolean').describe(
          '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
        ),
      }),
    ),
  deleteV9ProjectsIdOrNameDomainsDomain: oc
    .route({
      method: 'DELETE',
      path: '/v9/projects/{idOrName}/domains/{domain}',
      tags: ['projects'],
      summary: 'Remove a domain from a project',
      description:
        'Remove a domain from a project by passing the domain name and by specifying the project by either passing the project `id` or `name` in the URL.',
      successDescription: 'The domain was succesfully removed from the project',
    })
    .input(
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        domain: type('string').describe('The project domain name'),
        'teamId?': type('string'),
      }),
    )
    .output(type({})),
  patchV9ProjectsIdOrNameDomainsDomain: oc
    .route({
      method: 'PATCH',
      path: '/v9/projects/{idOrName}/domains/{domain}',
      tags: ['projects'],
      summary: 'Update a project domain',
      description:
        "Update a project domain's configuration, including the name, git branch and redirect of the domain.",
      successDescription: 'The domain was updated successfuly',
    })
    .input(
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        domain: type('string').describe('The project domain name'),
        'teamId?': type('string'),
        'gitBranch?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
        )
          .or('null')
          .describe('Git branch to link the project domain'),
        'redirect?': type('string | null').describe('Target destination domain for redirect'),
        'redirectStatusCode?': type('301 | 302 | 307 | 308 | null').describe(
          'Status code for domain redirect',
        ),
      }),
    )
    .output(
      type({
        apexName: 'string',
        'createdAt?': 'number',
        'gitBranch?': 'string | null',
        name: 'string',
        projectId: 'string',
        'redirect?': 'string | null',
        'redirectStatusCode?': '307 | 301 | 302 | 308 | null',
        'updatedAt?': 'number',
        'verification?': type(
          type({ domain: 'string', reason: 'string', type: 'string', value: 'string' }).describe(
            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          ),
        )
          .array()
          .describe(
            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          ),
        verified: type('boolean').describe(
          '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
        ),
      }),
    ),
  postV9ProjectsIdOrNameDomainsDomainVerify: oc
    .route({
      method: 'POST',
      path: '/v9/projects/{idOrName}/domains/{domain}/verify',
      tags: ['projects'],
      summary: 'Verify project domain',
      description:
        "Attempts to verify a project domain with `verified = false` by checking the correctness of the project domain's `verification` challenge.",
      successDescription:
        'The project domain was verified successfully\nDomain is already verified',
    })
    .input(
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        domain: type('string').describe('The domain name you want to verify'),
        'teamId?': type('string'),
      }),
    )
    .output(
      type({
        apexName: 'string',
        'createdAt?': 'number',
        'gitBranch?': 'string | null',
        name: 'string',
        projectId: 'string',
        'redirect?': 'string | null',
        'redirectStatusCode?': '307 | 301 | 302 | 308 | null',
        'updatedAt?': 'number',
        'verification?': type(
          type({ domain: 'string', reason: 'string', type: 'string', value: 'string' }).describe(
            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          ),
        )
          .array()
          .describe(
            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          ),
        verified: type('boolean').describe(
          '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
        ),
      }),
    ),
  getV9ProjectsIdOrNameEnv: oc
    .route({
      method: 'GET',
      path: '/v9/projects/{idOrName}/env',
      tags: ['projects'],
      summary: 'Retrieve the environment variables of a project by id or name',
      description:
        'Retrieve the environment variables for a given project by passing either the project `id` or `name` in the URL.',
      successDescription: 'The list of environment variables for the given project',
    })
    .input(
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        'gitBranch?': type('string')
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('If defined, the git branch of the environment variable to filter the results'),
        'decrypt?': type("'true' | 'false'").describe(
          'If true, the environment variable value will be decrypted',
        ),
        'source?': type('string').describe('The source that is calling the endpoint.'),
        'teamId?': type('string'),
      }),
    )
    .output(
      type(
        type(
          type({
            'configurationId?': 'string | null',
            'createdAt?': 'number',
            'createdBy?': 'string | null',
            'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
            'edgeConfigId?': 'string | null',
            'edgeConfigTokenId?': 'string | null',
            'gitBranch?': 'string',
            'id?': 'string',
            'key?': 'string',
            'system?': 'boolean',
            'target?': type(
              type("'production' | 'preview' | 'development' | 'preview' | 'development'").array(),
            ).or("'production' | 'preview' | 'development' | 'preview' | 'development'"),
            'type?': "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
            'updatedAt?': 'number',
            'updatedBy?': 'string | null',
            'value?': 'string',
          }),
        ).or(
          type({
            envs: type(
              type({
                'configurationId?': 'string | null',
                'createdAt?': 'number',
                'createdBy?': 'string | null',
                'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
                'edgeConfigId?': 'string | null',
                'edgeConfigTokenId?': 'string | null',
                'gitBranch?': 'string',
                'id?': 'string',
                'key?': 'string',
                'system?': 'boolean',
                'target?': type(
                  type(
                    "'production' | 'preview' | 'development' | 'preview' | 'development'",
                  ).array(),
                ).or("'production' | 'preview' | 'development' | 'preview' | 'development'"),
                'type?': "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
                'updatedAt?': 'number',
                'updatedBy?': 'string | null',
                'value?': 'string',
              }),
            ).array(),
            pagination: PaginationSchema,
          }),
        ),
      ).or(
        type({
          envs: type(
            type({
              'configurationId?': 'string | null',
              'createdAt?': 'number',
              'createdBy?': 'string | null',
              'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
              'edgeConfigId?': 'string | null',
              'edgeConfigTokenId?': 'string | null',
              'gitBranch?': 'string',
              'id?': 'string',
              'key?': 'string',
              'system?': 'boolean',
              'target?': type(
                type(
                  "'production' | 'preview' | 'development' | 'preview' | 'development'",
                ).array(),
              ).or("'production' | 'preview' | 'development' | 'preview' | 'development'"),
              'type?': "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
              'updatedAt?': 'number',
              'updatedBy?': 'string | null',
              'value?': 'string',
            }),
          ).array(),
        }).describe('The list of environment variables for the given project'),
      ),
    ),
  deleteV9ProjectsIdOrNameEnvId: oc
    .route({
      method: 'DELETE',
      path: '/v9/projects/{idOrName}/env/{id}',
      tags: ['projects'],
      summary: 'Remove an environment variable',
      description:
        'Delete a specific environment variable for a given project by passing the environment variable identifier and either passing the project `id` or `name` in the URL.',
      successDescription: 'The environment variable was successfully removed',
    })
    .input(
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        id: type('string').describe('The unique environment variable identifier'),
        'teamId?': type('string'),
      }),
    )
    .output(
      type(
        type(
          type(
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
                type(
                  "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                ).array(),
              ).or(
                "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
              ),
              type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
              'updatedAt?': 'number',
              'updatedBy?': 'string | null',
              value: 'string',
            }),
          ).array(),
        ).or(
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
            'system?': 'boolean',
            'target?': type(
              type(
                "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
              ).array(),
            ).or(
              "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
            ),
            type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
            'updatedAt?': 'number',
            'updatedBy?': 'string | null',
            value: 'string',
          }),
        ),
      ).or(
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
            type(
              "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
            ).array(),
          ).or(
            "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
          ),
          type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
          'updatedAt?': 'number',
          'updatedBy?': 'string | null',
          value: 'string',
        }),
      ),
    ),
  patchV9ProjectsIdOrNameEnvId: oc
    .route({
      method: 'PATCH',
      path: '/v9/projects/{idOrName}/env/{id}',
      tags: ['projects'],
      summary: 'Edit an environment variable',
      description:
        'Edit a specific environment variable for a given project by passing the environment variable identifier and either passing the project `id` or `name` in the URL.',
      successDescription: 'The environment variable was successfully edited',
    })
    .input(
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        id: type('string').describe('The unique environment variable identifier'),
        'teamId?': type('string'),
        'gitBranch?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
        )
          .or('null')
          .describe('The git branch of the environment variable'),
        'key?': type('string').describe('The name of the environment variable'),
        'target?': type(
          type.enumerated(
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
          ),
        )
          .array()
          .describe('The target environment of the environment variable'),
        'type?': type("'system' | 'secret' | 'encrypted' | 'plain' | 'sensitive'").describe(
          'The type of environment variable',
        ),
        'value?': type('string').describe('The value of the environment variable'),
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
        type: "'system' | 'encrypted' | 'plain' | 'sensitive' | 'secret'",
        'updatedAt?': 'number',
        'updatedBy?': 'string | null',
        value: 'string',
      }),
    ),
}
